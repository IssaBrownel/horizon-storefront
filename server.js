require("dotenv").config();

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const express = require("express");
const Database = require("better-sqlite3");
const nodemailer = require("nodemailer");
const Stripe = require("stripe");
const { SignJWT, importPKCS8, createRemoteJWKSet, jwtVerify } = require("jose");

const app = express();
const port = Number(process.env.PORT || 3000);
const baseUrl = String(process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL || `http://localhost:${port}`).replace(/\/+$/, "");
const sessionCookie = "horizon_session";
const sessionLifetimeMs = 7 * 24 * 60 * 60 * 1000;
const codeLifetimeMs = 10 * 60 * 1000;
const resendDelayMs = 42 * 1000;
const maxCodeAttempts = 5;
const requestLimits = new Map();
let mailTransport;
let stripeClient;

const storefrontCatalog = {
  northbound: { title: "Northbound", physical: 4900, digital: 3900 },
  "the-last-harbor": { title: "The Last Harbor", physical: 5900, digital: 4400 },
  "rally-24": { title: "Rally 24", physical: 6900, digital: 5900 },
  "stone-and-sky": { title: "Stone & Sky", physical: null, digital: 2900 },
  "red-current": { title: "Red Current", physical: 5900, digital: 4900 },
  "field-notes": { title: "Field Notes", physical: null, digital: 1900 },
  crownfall: { title: "Crownfall", physical: 6900, digital: 5900 },
  "grand-theft-auto-vi": { title: "Grand Theft Auto VI", physical: 6900, digital: 5900 }
};

const databasePath = process.env.DATABASE_PATH || path.join(__dirname, "data", "horizon.sqlite");
fs.mkdirSync(path.dirname(databasePath), { recursive: true });
const database = new Database(databasePath);
database.pragma("journal_mode = WAL");
database.pragma("foreign_keys = ON");
database.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    name TEXT NOT NULL,
    password_hash TEXT,
    profile_json TEXT,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS oauth_identities (
    provider TEXT NOT NULL,
    subject TEXT NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (provider, subject)
  );
  CREATE TABLE IF NOT EXISTS pending_auth (
    id TEXT PRIMARY KEY,
    intent TEXT NOT NULL,
    email TEXT NOT NULL COLLATE NOCASE,
    name TEXT NOT NULL,
    password_hash TEXT,
    provider TEXT,
    provider_subject TEXT,
    user_id TEXT,
    code_hash TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    resend_after INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS oauth_states (
    state TEXT PRIMARY KEY,
    provider TEXT NOT NULL,
    intent TEXT NOT NULL,
    nonce TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS paid_orders (
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL UNIQUE,
    payment_intent_id TEXT,
    user_id TEXT,
    status TEXT NOT NULL,
    amount_total INTEGER NOT NULL,
    currency TEXT NOT NULL,
    items_json TEXT NOT NULL,
    customer_email TEXT,
    created_at INTEGER NOT NULL
  );
`);

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function enforceRateLimit(key, limit = 12, windowMs = 60 * 1000) {
  const now = Date.now();
  const current = requestLimits.get(key);
  if (!current || current.resetAt <= now) {
    requestLimits.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }
  if (current.count >= limit) throw httpError(429, "Too many requests. Please wait and try again.");
  current.count += 1;
}

function passwordHash(password) {
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(password, salt, 64);
  return `${salt.toString("hex")}.${derived.toString("hex")}`;
}

function passwordMatches(password, storedHash) {
  if (!storedHash || typeof storedHash !== "string") return false;
  const [saltHex, hashHex] = storedHash.split(".");
  if (!saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = crypto.scryptSync(password, Buffer.from(saltHex, "hex"), expected.length);
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

function hashOpaqueToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function codeDigest(pendingId, code) {
  const secret = process.env.AUTH_CODE_SECRET;
  if (!secret || secret.length < 32) throw httpError(503, "Email verification is not configured on the server.");
  return crypto.createHmac("sha256", secret).update(`${pendingId}:${code}`).digest("hex");
}

function maskEmail(email) {
  const [local = "", domain = ""] = email.split("@");
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}${"*".repeat(Math.max(3, local.length - visible.length))}@${domain}`;
}

function getMailer() {
  if (mailTransport) return mailTransport;
  if (!process.env.SMTP_HOST || !process.env.EMAIL_FROM) {
    throw httpError(503, "Email delivery is not configured on the server.");
  }
  const options = {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || "false").toLowerCase() === "true"
  };
  if (process.env.SMTP_USER || process.env.SMTP_PASSWORD) {
    options.auth = { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD };
  }
  mailTransport = nodemailer.createTransport(options);
  return mailTransport;
}

async function deliverCode(email, code, intent) {
  const purpose = intent === "signup" ? "finish creating your Horizon account"
    : intent === "email-change" ? "confirm your new Horizon email address"
      : "sign in to Horizon";
  await getMailer().sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Your Horizon verification code",
    text: `Use ${code} to ${purpose}. The code expires in 10 minutes. If you did not request it, you can ignore this email.`,
    html: `<div style="font-family:Arial,sans-serif;color:#111"><h2>Verify your Horizon account</h2><p>Use this eight-digit code to ${purpose}:</p><p style="font-size:28px;font-weight:bold;letter-spacing:8px">${code}</p><p>This code expires in 10 minutes. If you did not request it, you can ignore this email.</p></div>`
  });
}

async function createChallenge(challenge, { allowResend = false } = {}) {
  const now = Date.now();
  const previous = database.prepare("SELECT id, resend_after FROM pending_auth WHERE email = ? ORDER BY created_at DESC LIMIT 1").get(challenge.email);
  if (previous && previous.resend_after > now && !allowResend) {
    throw httpError(429, "Please wait before requesting another code.");
  }
  if (allowResend && (!previous || previous.id !== challenge.id)) {
    throw httpError(404, "That verification request has expired. Start again.");
  }

  const id = challenge.id || crypto.randomUUID();
  const code = String(crypto.randomInt(0, 100000000)).padStart(8, "0");
  const expiresAt = now + codeLifetimeMs;
  const resendAfter = now + resendDelayMs;
  const values = {
    ...challenge,
    id,
    codeHash: codeDigest(id, code),
    expiresAt,
    resendAfter,
    createdAt: now
  };
  if (allowResend) {
    if (previous.resend_after > now) throw httpError(429, "Please wait before requesting another code.");
    database.prepare(`
      UPDATE pending_auth
      SET code_hash = ?, expires_at = ?, attempts = 0, resend_after = ?, created_at = ?
      WHERE id = ?
    `).run(values.codeHash, expiresAt, resendAfter, now, id);
  } else {
    database.prepare("DELETE FROM pending_auth WHERE email = ?").run(challenge.email);
    database.prepare(`
      INSERT INTO pending_auth
      (id,intent,email,name,password_hash,provider,provider_subject,user_id,code_hash,expires_at,attempts,resend_after,created_at)
      VALUES (@id,@intent,@email,@name,@passwordHash,@provider,@providerSubject,@userId,@codeHash,@expiresAt,0,@resendAfter,@createdAt)
    `).run({
      ...values,
      passwordHash: challenge.passwordHash || null,
      provider: challenge.provider || null,
      providerSubject: challenge.providerSubject || null,
      userId: challenge.userId || null
    });
  }

  try {
    await deliverCode(challenge.email, code, challenge.intent);
  } catch (error) {
    if (!allowResend) database.prepare("DELETE FROM pending_auth WHERE id = ?").run(id);
    throw httpError(503, "We couldn't send an email code. Check the mail service configuration and try again.");
  }
  return { pendingId: id, email: maskEmail(challenge.email), resendAfter };
}

function parseCookie(req, name) {
  const cookie = (req.headers.cookie || "").split(";").map(part => part.trim()).find(part => part.startsWith(`${name}=`));
  if (!cookie) return "";
  return decodeURIComponent(cookie.slice(name.length + 1));
}

function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: String(process.env.COOKIE_SECURE || "").toLowerCase() === "true" || process.env.NODE_ENV === "production",
    path: "/"
  };
}

function publicUser(user) {
  let profile = null;
  try {
    profile = user.profile_json ? JSON.parse(user.profile_json) : null;
  } catch (error) {
    console.error("Could not read the saved Horizon profile JSON.");
  }
  return { id: user.id, email: user.email, name: user.name, profile };
}

function currentUser(req) {
  const token = parseCookie(req, sessionCookie);
  if (!token) return null;
  const now = Date.now();
  const session = database.prepare(`
    SELECT users.* FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?
  `).get(hashOpaqueToken(token), now);
  return session || null;
}

function requireUser(req, res, next) {
  req.authUser = currentUser(req);
  if (!req.authUser) {
    res.status(401).json({ error: "Sign in to continue." });
    return;
  }
  next();
}

function issueSession(user, res) {
  const token = crypto.randomBytes(32).toString("hex");
  const now = Date.now();
  database.prepare("INSERT INTO sessions (token_hash,user_id,expires_at,created_at) VALUES (?,?,?,?)")
    .run(hashOpaqueToken(token), user.id, now + sessionLifetimeMs, now);
  res.cookie(sessionCookie, token, { ...sessionCookieOptions(), maxAge: sessionLifetimeMs });
}

function validatePassword(password) {
  return password.length >= 8 && /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password);
}

function validateSignupBody(body) {
  const name = String(body.name || "").trim();
  const email = normalizeEmail(body.email);
  const password = String(body.password || "");
  if (!name || name.length > 60) throw httpError(400, "Enter your name (up to 60 characters).");
  if (!isValidEmail(email)) throw httpError(400, "Enter a valid email address.");
  if (!validatePassword(password)) throw httpError(400, "Password must be at least 8 characters and include uppercase, lowercase, and a number.");
  return { name, email, password };
}

app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  next();
});

function getStripeClient() {
  if (!process.env.STRIPE_SECRET_KEY) throw httpError(503, "Stripe payments are not configured.");
  if (!stripeClient) stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY);
  return stripeClient;
}

app.post("/api/payments/webhook", express.raw({ type: "application/json" }), asyncRoute(async (req, res) => {
  const stripe = getStripeClient();
  const signature = req.headers["stripe-signature"];
  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) throw httpError(400, "Invalid Stripe webhook configuration.");
  const event = stripe.webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const items = JSON.parse(session.metadata?.items_json || "[]");
    database.prepare(`
      INSERT INTO paid_orders
      (id,session_id,payment_intent_id,user_id,status,amount_total,currency,items_json,customer_email,created_at)
      VALUES (?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(session_id) DO UPDATE SET
        payment_intent_id=excluded.payment_intent_id,
        status=excluded.status,
        amount_total=excluded.amount_total,
        customer_email=excluded.customer_email
    `).run(
      session.metadata?.order_id || crypto.randomUUID(),
      session.id,
      typeof session.payment_intent === "string" ? session.payment_intent : null,
      session.metadata?.user_id || null,
      session.payment_status === "paid" ? "paid" : "processing",
      Number(session.amount_total || 0),
      String(session.currency || "usd"),
      JSON.stringify(items),
      session.customer_details?.email || session.customer_email || null,
      Date.now()
    );
  }
  res.json({ received: true });
}));

app.use(express.json({ limit: "32kb" }));
app.use(express.urlencoded({ extended: false, limit: "32kb" }));

app.post("/api/auth/signup/code", asyncRoute(async (req, res) => {
  enforceRateLimit(`signup:${req.ip}`);
  const account = validateSignupBody(req.body || {});
  if (database.prepare("SELECT id FROM users WHERE email = ?").get(account.email)) {
    throw httpError(409, "An account already uses this email. Try signing in instead.");
  }
  const challenge = await createChallenge({
    intent: "signup",
    email: account.email,
    name: account.name,
    passwordHash: passwordHash(account.password)
  });
  res.json(challenge);
}));

app.post("/api/auth/login/code", asyncRoute(async (req, res) => {
  enforceRateLimit(`login:${req.ip}`);
  const email = normalizeEmail(req.body && req.body.email);
  const password = String(req.body && req.body.password || "");
  if (!isValidEmail(email)) throw httpError(400, "Enter a valid email address.");
  const user = database.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !passwordMatches(password, user.password_hash)) {
    throw httpError(401, "Email or password is incorrect.");
  }
  const challenge = await createChallenge({
    intent: "login",
    email: user.email,
    name: user.name,
    userId: user.id
  });
  res.json(challenge);
}));

app.get("/api/auth/pending/:id", (req, res) => {
  const pending = database.prepare("SELECT id,intent,email,resend_after,expires_at FROM pending_auth WHERE id = ?").get(req.params.id);
  if (!pending) {
    res.status(404).json({ error: "That verification request has expired. Start again." });
    return;
  }
  res.json({
    pendingId: pending.id,
    intent: pending.intent,
    email: maskEmail(pending.email),
    resendAfter: pending.resend_after,
    expired: pending.expires_at <= Date.now()
  });
});

app.post("/api/auth/resend", asyncRoute(async (req, res) => {
  enforceRateLimit(`resend:${req.ip}`);
  const id = String(req.body && req.body.pendingId || "");
  const pending = database.prepare("SELECT * FROM pending_auth WHERE id = ?").get(id);
  if (!pending) throw httpError(404, "That verification request has expired. Start again.");
  if (pending.resend_after > Date.now()) throw httpError(429, "Please wait before requesting another code.");
  const result = await createChallenge({
    ...pending,
    passwordHash: pending.password_hash,
    providerSubject: pending.provider_subject,
    userId: pending.user_id
  }, { allowResend: true });
  res.json(result);
}));

app.post("/api/auth/verify", asyncRoute(async (req, res) => {
  const pendingId = String(req.body && req.body.pendingId || "");
  const code = String(req.body && req.body.code || "");
  const pending = database.prepare("SELECT * FROM pending_auth WHERE id = ?").get(pendingId);
  if (!pending || pending.expires_at <= Date.now()) throw httpError(410, "That code has expired. Request a new one.");
  if (pending.attempts >= maxCodeAttempts) {
    database.prepare("DELETE FROM pending_auth WHERE id = ?").run(pendingId);
    throw httpError(429, "Too many incorrect codes. Start the sign-in process again.");
  }
  database.prepare("UPDATE pending_auth SET attempts = attempts + 1 WHERE id = ?").run(pendingId);
  const expected = Buffer.from(pending.code_hash, "hex");
  const actual = Buffer.from(codeDigest(pending.id, code), "hex");
  if (!/^\d{8}$/.test(code) || expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
    throw httpError(400, "That code is incorrect. Check it and try again.");
  }

  let user;
  if (pending.intent === "signup") {
    if (database.prepare("SELECT id FROM users WHERE email = ?").get(pending.email)) {
      throw httpError(409, "An account already uses this email. Sign in instead.");
    }
    const userId = crypto.randomUUID();
    database.prepare("INSERT INTO users (id,email,name,password_hash,profile_json,created_at) VALUES (?,?,?,?,NULL,?)")
      .run(userId, pending.email, pending.name, pending.password_hash, Date.now());
    user = database.prepare("SELECT * FROM users WHERE id = ?").get(userId);
  } else if (pending.intent === "email-change") {
    const userId = pending.user_id;
    if (!userId) throw httpError(401, "Sign in again before changing your email.");
    const profileOwner = database.prepare("SELECT * FROM users WHERE id = ?").get(userId);
    if (!profileOwner) throw httpError(401, "Sign in again before changing your email.");
    const existing = database.prepare("SELECT id FROM users WHERE email = ? AND id != ?").get(pending.email, userId);
    if (existing) throw httpError(409, "That email is already connected to another account.");
    let profile = null;
    try { profile = profileOwner.profile_json ? JSON.parse(profileOwner.profile_json) : null; } catch (error) { profile = null; }
    if (profile) profile.email = pending.email;
    database.prepare("UPDATE users SET email = ?, profile_json = ? WHERE id = ?")
      .run(pending.email, profile ? JSON.stringify(profile) : null, userId);
    user = database.prepare("SELECT * FROM users WHERE id = ?").get(userId);
  } else {
    user = pending.user_id
      ? database.prepare("SELECT * FROM users WHERE id = ?").get(pending.user_id)
      : database.prepare("SELECT * FROM users WHERE email = ?").get(pending.email);
    if (!user) throw httpError(401, "That account could not be found. Try signing up.");
  }

  if (pending.provider && pending.provider_subject) {
    database.prepare("INSERT OR IGNORE INTO oauth_identities (provider,subject,user_id) VALUES (?,?,?)")
      .run(pending.provider, pending.provider_subject, user.id);
  }
  database.prepare("DELETE FROM pending_auth WHERE id = ?").run(pendingId);
  issueSession(user, res);
  res.json({ user: publicUser(user) });
}));

app.get("/api/auth/session", (req, res) => {
  const user = currentUser(req);
  if (!user) {
    res.status(401).json({ error: "No active sign-in." });
    return;
  }
  res.json({ user: publicUser(user) });
});

app.post("/api/auth/logout", (req, res) => {
  const token = parseCookie(req, sessionCookie);
  if (token) database.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashOpaqueToken(token));
  res.clearCookie(sessionCookie, sessionCookieOptions());
  res.status(204).end();
});

app.put("/api/profile", requireUser, (req, res) => {
  const profile = req.body && req.body.profile;
  if (!profile || typeof profile !== "object" || typeof profile.username !== "string" || profile.username.length < 3 || profile.username.length > 20) {
    res.status(400).json({ error: "The profile details are invalid." });
    return;
  }
  if (Buffer.byteLength(JSON.stringify(profile)) > 16000) {
    res.status(413).json({ error: "The profile is too large to save." });
    return;
  }
  database.prepare("UPDATE users SET profile_json = ? WHERE id = ?").run(JSON.stringify(profile), req.authUser.id);
  res.json({ profile });
});

app.post("/api/account/email/code", requireUser, asyncRoute(async (req, res) => {
  enforceRateLimit(`email-change:${req.ip}`);
  const email = normalizeEmail(req.body && req.body.email);
  if (!isValidEmail(email)) throw httpError(400, "Enter a valid email address.");
  if (email === req.authUser.email.toLowerCase()) throw httpError(400, "Enter a different email address.");
  if (database.prepare("SELECT id FROM users WHERE email = ?").get(email)) {
    throw httpError(409, "That email is already connected to another account.");
  }
  const challenge = await createChallenge({
    intent: "email-change",
    email,
    name: req.authUser.name,
    userId: req.authUser.id
  });
  res.json(challenge);
}));

function appleClientSecret() {
  const required = ["APPLE_CLIENT_ID", "APPLE_TEAM_ID", "APPLE_KEY_ID", "APPLE_PRIVATE_KEY"];
  if (required.some(name => !process.env[name])) throw httpError(503, "Apple sign-in is not configured on the server.");
  return importPKCS8(process.env.APPLE_PRIVATE_KEY.replace(/\\n/g, "\n"), "ES256")
    .then(key => new SignJWT({}).setProtectedHeader({ alg: "ES256", kid: process.env.APPLE_KEY_ID })
      .setIssuer(process.env.APPLE_TEAM_ID)
      .setSubject(process.env.APPLE_CLIENT_ID)
      .setAudience("https://appleid.apple.com")
      .setIssuedAt()
      .setExpirationTime("5m")
      .sign(key));
}

app.get("/api/auth/oauth/:provider", asyncRoute(async (req, res) => {
  const provider = String(req.params.provider || "").toLowerCase();
  const intent = String(req.query.intent || "");
  if (!["google", "apple"].includes(provider) || !["signup", "login"].includes(intent)) {
    throw httpError(400, "That social sign-in request is invalid.");
  }
  const state = crypto.randomBytes(32).toString("base64url");
  const nonce = crypto.createHash("sha256").update(crypto.randomBytes(32)).digest("base64url");
  const createdAt = Date.now();
  database.prepare("INSERT INTO oauth_states (state,provider,intent,nonce,created_at) VALUES (?,?,?,?,?)")
    .run(state, provider, intent, nonce, createdAt);
  const callback = `${baseUrl}/api/auth/oauth/${provider}/callback`;
  let authorizationUrl;
  if (provider === "google") {
    if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
      throw httpError(503, "Google sign-in is not configured on the server.");
    }
    const params = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      redirect_uri: callback,
      response_type: "code",
      scope: "openid email profile",
      state,
      nonce
    });
    authorizationUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
  } else {
    if (!process.env.APPLE_CLIENT_ID) throw httpError(503, "Apple sign-in is not configured on the server.");
    const params = new URLSearchParams({
      client_id: process.env.APPLE_CLIENT_ID,
      redirect_uri: callback,
      response_type: "code",
      response_mode: "form_post",
      scope: "name email",
      state,
      nonce
    });
    authorizationUrl = `https://appleid.apple.com/auth/authorize?${params}`;
  }
  res.redirect(302, authorizationUrl);
}));

async function finishOAuth(req, res) {
  const provider = String(req.params.provider || "").toLowerCase();
  const code = String((req.method === "POST" ? req.body.code : req.query.code) || "");
  const state = String((req.method === "POST" ? req.body.state : req.query.state) || "");
  if (!code || !state) throw httpError(400, "The social sign-in response was incomplete.");
  const savedState = database.prepare("SELECT * FROM oauth_states WHERE state = ? AND provider = ?").get(state, provider);
  database.prepare("DELETE FROM oauth_states WHERE state = ?").run(state);
  if (!savedState || Date.now() - savedState.created_at > 5 * 60 * 1000) {
    throw httpError(400, "The social sign-in request expired. Please try again.");
  }

  const callback = `${baseUrl}/api/auth/oauth/${provider}/callback`;
  let email = "";
  let name = "";
  let subject = "";
  let verifiedEmail = false;
  if (provider === "google") {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID || "",
        client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
        redirect_uri: callback,
        grant_type: "authorization_code"
      })
    });
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok || !tokenData.id_token) throw httpError(401, "Google could not verify this sign-in.");
    const googleKeys = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
    const verified = await jwtVerify(tokenData.id_token, googleKeys, {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: process.env.GOOGLE_CLIENT_ID,
      nonce: savedState.nonce
    });
    email = normalizeEmail(verified.payload.email);
    name = String(verified.payload.name || "");
    subject = String(verified.payload.sub || "");
    verifiedEmail = verified.payload.email_verified === true;
  } else if (provider === "apple") {
    const clientSecret = await appleClientSecret();
    const tokenResponse = await fetch("https://appleid.apple.com/auth/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.APPLE_CLIENT_ID || "",
        client_secret: clientSecret,
        redirect_uri: callback,
        grant_type: "authorization_code"
      })
    });
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok || !tokenData.id_token) throw httpError(401, "Apple could not verify this sign-in.");
    const appleKeys = createRemoteJWKSet(new URL("https://appleid.apple.com/auth/keys"));
    const verified = await jwtVerify(tokenData.id_token, appleKeys, {
      issuer: "https://appleid.apple.com",
      audience: process.env.APPLE_CLIENT_ID,
      nonce: savedState.nonce
    });
    subject = String(verified.payload.sub || "");
    email = normalizeEmail(verified.payload.email);
    verifiedEmail = verified.payload.email_verified === true || verified.payload.email_verified === "true";
    if (req.body.user) {
      try {
        const appleUser = typeof req.body.user === "string" ? JSON.parse(req.body.user) : req.body.user;
        name = `${appleUser.name && appleUser.name.firstName || ""} ${appleUser.name && appleUser.name.lastName || ""}`.trim();
        if (!email && appleUser.email) email = normalizeEmail(appleUser.email);
      } catch (error) {
        console.error("Apple returned an unreadable user profile.");
      }
    }
  } else {
    throw httpError(400, "That social provider is not supported.");
  }

  if (!subject) throw httpError(401, "The social account could not be identified.");
  const identity = database.prepare(`
    SELECT users.* FROM oauth_identities
    JOIN users ON users.id = oauth_identities.user_id
    WHERE oauth_identities.provider = ? AND oauth_identities.subject = ?
  `).get(provider, subject);
  if (!email && identity) email = identity.email.toLowerCase();
  if (!isValidEmail(email) || (!verifiedEmail && !identity)) {
    throw httpError(401, "A verified email address is required for Horizon sign-in.");
  }
  const existingUser = identity || database.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (savedState.intent === "login" && !existingUser) throw httpError(401, "No Horizon account is linked to that social sign-in.");
  const challenge = await createChallenge({
    intent: existingUser ? "login" : "signup",
    email: existingUser ? existingUser.email : email,
    name: existingUser ? existingUser.name : (name || email.split("@")[0]),
    userId: existingUser ? existingUser.id : null,
    provider,
    providerSubject: subject
  });
  res.redirect(302, `/?page=email-code&pending=${encodeURIComponent(challenge.pendingId)}`);
}

app.get("/api/auth/oauth/:provider/callback", asyncRoute(finishOAuth));
app.post("/api/auth/oauth/:provider/callback", asyncRoute(finishOAuth));

app.post("/api/payments/checkout", requireUser, asyncRoute(async (req, res) => {
  const stripe = getStripeClient();
  const submittedItems = Array.isArray(req.body && req.body.items) ? req.body.items.slice(0, 50) : [];
  if (!submittedItems.length) throw httpError(400, "Your cart is empty.");

  const lineItems = [];
  const verifiedItems = [];
  for (const submitted of submittedItems) {
    const gameId = String(submitted.gameId || "");
    const format = String(submitted.format || "");
    const quantity = Number(submitted.quantity);
    const game = storefrontCatalog[gameId];
    if (!game || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      throw httpError(400, "The cart contains an invalid item.");
    }
    if (format !== "digital" && format !== "physical") throw httpError(400, "The cart contains an invalid format.");
    const unitAmount = format === "digital" ? game.digital : game.physical;
    if (!unitAmount) throw httpError(400, `${game.title} is not available in that format.`);
    lineItems.push({
      quantity,
      price_data: {
        currency: "usd",
        unit_amount: unitAmount,
        product_data: { name: `${game.title} - ${format === "digital" ? "Digital Download" : "Physical Disc"}` }
      }
    });
    verifiedItems.push({ gameId, format, quantity, unitAmount });
  }

  const orderId = `HZ-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;
  const successUrl = new URL("/?page=payment-success", baseUrl);
  successUrl.searchParams.set("session_id", "{CHECKOUT_SESSION_ID}");
  const cancelUrl = new URL("/?page=cart&payment=cancelled", baseUrl);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: lineItems,
    success_url: successUrl.toString(),
    cancel_url: cancelUrl.toString(),
    customer_email: req.authUser.email,
    metadata: {
      order_id: orderId,
      user_id: req.authUser.id,
      items_json: JSON.stringify(verifiedItems)
    }
  });
  res.json({ url: session.url, sessionId: session.id });
}));

app.get("/api/payments/session/:id", requireUser, asyncRoute(async (req, res) => {
  const stripe = getStripeClient();
  const session = await stripe.checkout.sessions.retrieve(req.params.id);
  if (session.metadata?.user_id !== req.authUser.id) throw httpError(403, "That payment session does not belong to this account.");
  const items = JSON.parse(session.metadata?.items_json || "[]");
  if (session.payment_status === "paid") {
    database.prepare(`
      INSERT INTO paid_orders
      (id,session_id,payment_intent_id,user_id,status,amount_total,currency,items_json,customer_email,created_at)
      VALUES (?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(session_id) DO UPDATE SET status=excluded.status, amount_total=excluded.amount_total
    `).run(
      session.metadata?.order_id || crypto.randomUUID(),
      session.id,
      typeof session.payment_intent === "string" ? session.payment_intent : null,
      req.authUser.id,
      "paid",
      Number(session.amount_total || 0),
      String(session.currency || "usd"),
      JSON.stringify(items),
      session.customer_details?.email || session.customer_email || req.authUser.email,
      Date.now()
    );
  }
  res.json({
    paid: session.payment_status === "paid",
    status: session.payment_status,
    orderId: session.metadata?.order_id || null,
    items
  });
}));

app.get(["/", "/index.html"], (req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/styles.css", (req, res) => res.sendFile(path.join(__dirname, "styles.css")));
app.get("/script.js", (req, res) => res.sendFile(path.join(__dirname, "script.js")));
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use((req, res) => res.status(404).end());

app.use((error, req, res, next) => {
  const status = Number(error.status || 500);
  if (status >= 500) console.error("Horizon server request failed:", error.message);
  if (res.headersSent) return next(error);
  res.status(status).json({ error: status >= 500 ? "The server couldn't complete the request." : error.message });
});

app.listen(port, () => {
  console.log(`Horizon is ready at ${baseUrl}`);
});
