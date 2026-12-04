# Horizon authentication setup

This project now includes a Node.js backend scaffold. The browser never stores passwords or email-code secrets. Email codes are eight digits, expire after 10 minutes, allow five attempts, and can be resent after 42 seconds.

## Run locally

1. Install Node.js 22.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Configure SMTP and `AUTH_CODE_SECRET` in `.env`. Use a long random secret for `AUTH_CODE_SECRET`.
5. Run `npm start` and open `http://localhost:3000`.

Do not open `index.html` directly with a `file://` URL. The frontend and authentication API must share the same HTTPS origin in production.

## Email delivery

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, and `EMAIL_FROM` using your mail provider's private credentials. Never commit `.env` or paste these values into chat.

## Google and Apple sign-in

Register OAuth applications with Google and Apple and set their client credentials in the server environment. Set each provider's callback URL to:

- `https://YOUR-HOST/api/auth/oauth/google/callback`
- `https://YOUR-HOST/api/auth/oauth/apple/callback`

Set `BASE_URL` to the public HTTPS origin. Apple also requires a Services ID, Team ID, Key ID, and private key. Social sign-in still requires Horizon's email verification code before a session is created.

## Important

The backend is a scaffold and must be deployed behind HTTPS with persistent storage before real users rely on it. Google/Apple sign-in and email delivery will not work until valid provider and SMTP settings are configured. Dashboard metrics and game uploads remain demo-only.

Storefront checkout is also demo-only: no payment processor, shipping carrier, or game installer is connected. Physical orders show a simulated confirmation and tracking number; digital downloads show library and progress notifications, but do not deliver game files.

## Deploy to Render

See [DEPLOY_RENDER.md](./DEPLOY_RENDER.md) for the Render Blueprint and publishing steps. The app requires a paid web service with a persistent disk for its SQLite account database. Configure SMTP credentials in Render's environment settings before enabling email sign-up.
