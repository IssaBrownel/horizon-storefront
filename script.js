const games = [
  {
    id: "northbound",
    title: "Northbound",
    genre: "Adventure",
    price: 49,
    digital: 39,
    format: "Physical",
    image: "assets/game-images/northbound.png",
    openImage: "assets/game-images/open-1.png",
    cover: "linear-gradient(145deg, #9da58f 0%, #4e5b4d 55%, #242d29 100%)",
    description: "A quiet journey across a changing wilderness. Travel between remote towns, follow forgotten trails, and decide what you leave behind."
  },
  {
    id: "the-last-harbor",
    title: "The Last Harbor",
    genre: "Narrative",
    price: 59,
    digital: 44,
    format: "Physical",
    image: "assets/game-images/last-harbor.png",
    openImage: "assets/game-images/open-2.png",
    cover: "linear-gradient(145deg, #aeb4b2 0%, #68777a 52%, #26373a 100%)",
    description: "Return to the coastal town you once called home and uncover why the harbor has fallen silent."
  },
  {
    id: "rally-24",
    title: "Rally 24",
    genre: "Racing",
    price: 69,
    digital: 59,
    format: "Both",
    image: "assets/game-images/rally-24.png",
    openImage: "assets/game-images/open-3.png",
    cover: "linear-gradient(145deg, #c6bcad 0%, #756d62 55%, #343330 100%)",
    description: "Precision racing across winding roads and dramatic landscapes. Tune your car, master every stage, and chase the clock."
  },
  {
    id: "stone-and-sky",
    title: "Stone & Sky",
    genre: "Strategy",
    price: 39,
    digital: 29,
    format: "Digital",
    image: "assets/game-images/stone-and-sky.png",
    openImage: "assets/game-images/open-4.png",
    cover: "linear-gradient(145deg, #c7bfa6 0%, #8b8168 50%, #4f4a3d 100%)",
    description: "Build a resilient mountain settlement where every choice shapes the people and the landscape."
  },
  {
    id: "red-current",
    title: "Red Current",
    genre: "Action",
    price: 59,
    digital: 49,
    format: "Physical",
    image: "assets/game-images/red-current.png",
    openImage: "assets/game-images/open-1.png",
    cover: "linear-gradient(145deg, #bc9e91 0%, #76584e 52%, #332927 100%)",
    description: "Move through a city of shifting loyalties in a focused action story about speed, timing, and trust."
  },
  {
    id: "field-notes",
    title: "Field Notes",
    genre: "Simulation",
    price: 29,
    digital: 19,
    format: "Digital",
    image: "assets/game-images/field-notes.png",
    openImage: "assets/game-images/open-2.png",
    cover: "linear-gradient(145deg, #d3cfae 0%, #99956d 52%, #575640 100%)",
    description: "Restore an old countryside record shop, catalog your finds, and build a local community around great music."
  },
  {
    id: "crownfall",
    title: "Crownfall",
    genre: "Fantasy",
    price: 69,
    digital: 59,
    format: "Physical",
    image: "assets/game-images/crownfall.png",
    openImage: "assets/game-images/open-3.png",
    cover: "linear-gradient(145deg, #b8a174 0%, #79694c 50%, #2d2a24 100%)",
    description: "Cross a fractured kingdom where ancient power, political alliances, and a fading crown decide the fate of every realm."
  },
  {
    id: "grand-theft-auto-vi",
    title: "Grand Theft Auto VI",
    genre: "Action",
    price: 69,
    digital: 59,
    format: "Both",
    image: "assets/gta-vi-case.webp",
    openImage: "assets/gta-vi-case-open.png",
    cover: "linear-gradient(145deg, #bd8f80 0%, #614b70 52%, #18212b 100%)",
    description: "Explore a sprawling modern city, follow a new criminal story, and shape your own path through the world of Vice City."
  }
];

const productDetailTrailer = "assets/horizon-product-trailer.mp4";
const profileStorageKey = "horizon-profile-v1";
const gameReviewsStorageKey = "horizon-game-reviews-v1";
const purchasedGamesStorageKey = "horizon-purchased-games-v1";
const digitalGamesStorageKey = "horizon-digital-games-v1";
const downloadStatesStorageKey = "horizon-download-states-v1";
const orderRecordsStorageKey = "horizon-order-records-v1";
const notificationsStorageKey = "horizon-notifications-v1";
const profilePlatforms = ["PlayStation", "Xbox", "Nintendo Switch", "PC", "Steam", "Epic Games", "Other"];
const profileAvatars = [
  { icon: "P", name: "Player", category: "Action / Adventure" },
  { icon: "D", name: "Dragon", category: "Creatures" },
  { icon: "A", name: "Arcade", category: "Characters" },
  { icon: "V", name: "Volt", category: "Action / Adventure" },
  { icon: "L", name: "Lunar", category: "Characters" },
  { icon: "F", name: "Fox", category: "Creatures" },
  { icon: "C", name: "Cosmic", category: "Characters" },
  { icon: "B", name: "Blaze", category: "Action / Adventure" }
];
const avatarCategories = ["All", "Action / Adventure", "Characters", "Creatures"];
const profileInterests = [
  "Action", "Adventure", "Anime", "Arcade", "Fighting", "Gore", "Horror", "Puzzle",
  "Racing", "Role-playing", "Shooting", "Simulation", "Sports", "Story mode", "Strategy", "Survival"
];
const profileBadgeRewards = [
  { badge: "Horizon Pioneer", game: "Crownfall" },
  { badge: "Profile Builder", game: "Stone & Sky" }
];
const gameDeals = [
  { gameId: "northbound", discount: 50, sale: "Featured" },
  { gameId: "the-last-harbor", discount: 40, sale: "Weekend" },
  { gameId: "rally-24", discount: 60, sale: "Flash" },
  { gameId: "stone-and-sky", discount: 50, sale: "Featured" },
  { gameId: "red-current", discount: 35, sale: "Weekend" },
  { gameId: "field-notes", discount: 45, sale: "Flash" },
  { gameId: "crownfall", discount: 40, sale: "Weekend" },
  { gameId: "grand-theft-auto-vi", discount: 25, sale: "Featured" }
];

const grid = document.getElementById("gameGrid");
const modal = document.getElementById("gameModal");
const modalArt = document.getElementById("modalArt");
const routePage = document.getElementById("routePage");
const signupDownloadDialog = document.getElementById("signupDownloadDialog");
const signupDownloadGameTitle = document.getElementById("signupDownloadGameTitle");
const searchInput = document.getElementById("gameSearch");
const notificationBell = document.getElementById("notificationBell");
const notificationDot = document.getElementById("notificationDot");
const notificationPanel = document.getElementById("notificationPanel");
const notificationList = document.getElementById("notificationList");
const toastRegion = document.getElementById("toastRegion");
const gameTrailerPreview = document.createElement("aside");
gameTrailerPreview.className = "game-trailer-preview";
gameTrailerPreview.hidden = true;
gameTrailerPreview.setAttribute("aria-hidden", "true");
gameTrailerPreview.setAttribute("aria-label", "GTA VI Launch Trailer preview");
gameTrailerPreview.innerHTML = `
  <div class="game-trailer-preview-heading">GTA VI Launch Trailer</div>
  <video muted playsinline preload="none" aria-label="GTA VI Launch Trailer preview">
    <source src="assets/gta-vi-launch-trailer.mp4" type="video/mp4" />
  </video>
  <p class="game-trailer-preview-status" role="status" hidden></p>
`;
document.body.append(gameTrailerPreview);
const gameTrailerVideo = gameTrailerPreview.querySelector("video");
const gameTrailerStatus = gameTrailerPreview.querySelector(".game-trailer-preview-status");
gameTrailerVideo.addEventListener("error", () => {
  if (gameTrailerPreview.hidden) return;
  gameTrailerStatus.textContent = "The trailer preview couldn't be loaded.";
  gameTrailerStatus.hidden = false;
  console.error("Could not load the Horizon game-card trailer preview.", gameTrailerVideo.error);
});
const cartItems = [];
let selectedGame = null;
let modalOpener = null;
let activeFilter = "all";
let searchQuery = "";
let activeCategory = "";
let authSessionReady = location.protocol === "file:";
let signupDownloadOpener = null;
let signupDraft = null;
let profileDraft = null;
let profileSetupStep = 0;
let profileSetupStartStep = 0;
let profileEditing = false;
let avatarCategory = "All";
let authPendingIntent = "";
let authPendingId = "";
let authPendingEmail = "";
let authCodeNotice = "";
let authResendAfter = 0;
let authCountdownInterval = null;
let activeDealCategory = "All Deals";
let dealsCountdownInterval = null;
let activeSettingsTab = "Account";
let settingsEditingEmail = false;
let studioUploadOpen = false;
let studioDrafts = [];
let activeGameDetail = null;
let activeGameDetailMedia = [];
let activeGameDetailMediaIndex = 0;
let detailMediaViewerOpener = null;
let detailMediaPreviousOverflow = "";
let notificationItems = [];
let notificationPanelOpen = false;
let downloadTimers = new Map();

function loadPurchasedGameIds() {
  try {
    const savedIds = JSON.parse(localStorage.getItem(purchasedGamesStorageKey) || "[]");
    if (!Array.isArray(savedIds)) return [];
    return [...new Set(savedIds.filter(id => games.some(game => game.id === id)))];
  } catch (error) {
    console.error("Could not load Horizon game purchases.", error);
    return [];
  }
}

function savePurchasedGameIds() {
  try {
    localStorage.setItem(purchasedGamesStorageKey, JSON.stringify(purchasedGameIds));
    return true;
  } catch (error) {
    console.error("Could not save Horizon game purchases on this device.", error);
    return false;
  }
}

function badgesForPurchases(gameIds) {
  return profileBadgeRewards.slice(0, new Set(gameIds).size).map(reward => reward.badge);
}

function titlesForPurchases(gameIds) {
  return gameIds.map(id => games.find(game => game.id === id)).filter(Boolean).map(game => game.title);
}

let purchasedGameIds = loadPurchasedGameIds();

function readStoredArray(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error(`Could not read Horizon data from ${key}.`, error);
    return [];
  }
}

function saveStoredArray(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save Horizon data to ${key}.`, error);
    return false;
  }
}

let digitalGameIds = [...new Set(readStoredArray(digitalGamesStorageKey)
  .filter(id => games.some(game => game.id === id)))];
let orderRecords = readStoredArray(orderRecordsStorageKey)
  .filter(order => order && typeof order.id === "string" && Array.isArray(order.items));
let downloadStates = readStoredArray(downloadStatesStorageKey)
  .filter(state => state && games.some(game => game.id === state.gameId))
  .map(state => state.status === "downloading" ? { ...state, status: "paused" } : state);
notificationItems = readStoredArray(notificationsStorageKey)
  .filter(item => item && typeof item.id === "string" && typeof item.title === "string")
  .slice(0, 50);

function saveDigitalGameIds() {
  return saveStoredArray(digitalGamesStorageKey, digitalGameIds);
}

function saveOrderRecords() {
  return saveStoredArray(orderRecordsStorageKey, orderRecords);
}

function saveDownloadStates() {
  return saveStoredArray(downloadStatesStorageKey, downloadStates);
}

function saveNotifications() {
  return saveStoredArray(notificationsStorageKey, notificationItems);
}

function renderNotificationList() {
  if (!notificationItems.length) {
    notificationList.innerHTML = '<p class="notification-empty">You’re all caught up.</p>';
    return;
  }
  notificationList.innerHTML = notificationItems.map(item => `
    <button class="notification-entry${item.read ? "" : " unread"}" type="button" data-notification-id="${escapeHtml(item.id)}" data-notification-route="${escapeHtml(item.route || "")}">
      <span class="notification-entry-dot" aria-hidden="true"></span>
      <span class="notification-entry-copy"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.message)}</span><time>${new Date(item.createdAt).toLocaleString()}</time></span>
    </button>
  `).join("");
}

function updateNotificationBell() {
  const unreadCount = notificationItems.filter(item => !item.read).length;
  notificationDot.hidden = unreadCount === 0;
  notificationBell.setAttribute("aria-label", unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications");
  notificationBell.classList.toggle("has-unread", unreadCount > 0);
  renderNotificationList();
}

function openNotificationDestination(route) {
  if (!route) return;
  const url = new URL(route, location.href);
  const page = url.searchParams.get("page") || "home";
  history.pushState({ page }, "", url);
  renderRoute();
  window.scrollTo(0, 0);
}

function showNotificationToast(item) {
  const toast = document.createElement("article");
  toast.className = "notification-toast";
  const copy = document.createElement("div");
  copy.className = "notification-toast-copy";
  const title = document.createElement("strong");
  title.textContent = item.title;
  const message = document.createElement("span");
  message.textContent = item.message;
  copy.append(title, message);
  toast.append(copy);
  if (item.route) {
    const action = document.createElement("button");
    action.className = "notification-toast-action";
    action.type = "button";
    action.textContent = item.route.includes("order-confirmation") ? "View order" : "Open library";
    action.addEventListener("click", () => {
      markNotificationRead(item.id);
      openNotificationDestination(item.route);
      toast.remove();
    });
    toast.append(action);
  }
  toastRegion.append(toast);
  window.setTimeout(() => toast.remove(), 6500);
}

function addNotification(title, message, route = "") {
  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    title,
    message,
    route,
    createdAt: Date.now(),
    read: false
  };
  notificationItems = [item, ...notificationItems].slice(0, 50);
  if (!saveNotifications()) {
    const status = routePage.querySelector(".form-status");
    if (status) status.textContent = "The purchase completed, but notifications could not be saved in this browser.";
  }
  updateNotificationBell();
  showNotificationToast(item);
  return item;
}

function markNotificationRead(id) {
  notificationItems = notificationItems.map(item => item.id === id ? { ...item, read: true } : item);
  saveNotifications();
  updateNotificationBell();
}

function setNotificationPanelOpen(open) {
  notificationPanelOpen = open;
  notificationPanel.hidden = !open;
  notificationBell.setAttribute("aria-expanded", String(open));
}

function startGameDownload(gameId) {
  const game = games.find(candidate => candidate.id === gameId);
  if (!authSession || !game || !digitalGameIds.includes(gameId) || downloadTimers.has(gameId)) return false;
  const state = { gameId, status: "downloading", progress: 0 };
  downloadStates = [...downloadStates.filter(item => item.gameId !== gameId), state];
  if (!saveDownloadStates()) {
    downloadStates = downloadStates.filter(item => item.gameId !== gameId);
    return false;
  }
  addNotification("Download started", `${game.title} is downloading to your library.`, "?page=collection");
  if (new URLSearchParams(location.search).get("page") === "collection") renderRoute();
  const timer = window.setInterval(() => {
    const current = downloadStates.find(item => item.gameId === gameId);
    if (!current) {
      window.clearInterval(timer);
      downloadTimers.delete(gameId);
      return;
    }
    const progress = Math.min(100, Number(current.progress || 0) + 20);
    downloadStates = downloadStates.map(item => item.gameId === gameId
      ? { ...item, progress, status: progress === 100 ? "ready" : "downloading" }
      : item);
    saveDownloadStates();
    if (new URLSearchParams(location.search).get("page") === "collection") renderRoute();
    if (progress === 100) {
      window.clearInterval(timer);
      downloadTimers.delete(gameId);
      addNotification("Download ready", `${game.title} finished its demo download.`, "?page=collection");
    }
  }, 700);
  downloadTimers.set(gameId, timer);
  return true;
}

function openSignupDownloadDialog(game) {
  if (!game || signupDownloadDialog.open) return;
  signupDownloadOpener = document.activeElement;
  signupDownloadGameTitle.textContent = game.title;
  signupDownloadDialog.showModal();
  signupDownloadDialog.querySelector("[data-download-signup-no]").focus();
}

signupDownloadDialog.addEventListener("click", event => {
  if (event.target === signupDownloadDialog) signupDownloadDialog.close();
  if (event.target.closest("[data-download-signup-no]")) signupDownloadDialog.close();
  if (event.target.closest("[data-download-signup-yes]")) {
    signupDownloadDialog.close();
    navigateTo("signup");
  }
});
signupDownloadDialog.addEventListener("close", () => {
  if (signupDownloadOpener && signupDownloadOpener.isConnected) signupDownloadOpener.focus();
  signupDownloadOpener = null;
});

notificationBell.addEventListener("click", () => setNotificationPanelOpen(!notificationPanelOpen));
notificationList.addEventListener("click", event => {
  const entry = event.target.closest("[data-notification-id]");
  if (!entry) return;
  const item = notificationItems.find(candidate => candidate.id === entry.dataset.notificationId);
  if (!item) return;
  markNotificationRead(item.id);
  setNotificationPanelOpen(false);
  openNotificationDestination(item.route);
});
notificationPanel.addEventListener("click", event => {
  if (!event.target.closest("[data-mark-notifications-read]")) return;
  notificationItems = notificationItems.map(item => ({ ...item, read: true }));
  saveNotifications();
  updateNotificationBell();
});
document.addEventListener("click", event => {
  if (notificationPanelOpen && !event.target.closest(".notification-wrap")) setNotificationPanelOpen(false);
});

function loadProfile() {
  try {
    const savedProfile = localStorage.getItem(profileStorageKey);
    if (!savedProfile) return null;
    const parsedProfile = JSON.parse(savedProfile);
    if (!parsedProfile || typeof parsedProfile !== "object") return null;
    const purchasedTitles = titlesForPurchases(purchasedGameIds);
    return {
      ...parsedProfile,
      purchasedGameIds: [...purchasedGameIds],
      badges: badgesForPurchases(purchasedGameIds),
      unlockedGames: [...new Set([...(parsedProfile.unlockedGames || []), ...purchasedTitles])]
    };
  } catch (error) {
    console.error("Could not load the saved Horizon profile.", error);
    return null;
  }
}

let authSession = null;
let profile = null;

function saveProfile() {
  try {
    localStorage.setItem(profileStorageKey, JSON.stringify(profile));
    return true;
  } catch (error) {
    console.error("Could not save the Horizon profile on this device.", error);
    return false;
  }
}

async function authRequest(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(path, {
      method,
      credentials: "same-origin",
      headers: body === undefined ? {} : { "Content-Type": "application/json" },
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    });
  } catch (error) {
    throw new Error("Horizon's authentication server is unavailable. Run npm install and npm start, then open http://localhost:3000.");
  }
  const text = await response.text();
  let result = {};
  if (text) {
    try {
      result = JSON.parse(text);
    } catch (error) {
      throw new Error("Horizon received an unreadable response from its authentication server.");
    }
  }
  if (!response.ok) {
    const authError = new Error(result.error || "Horizon couldn't complete that authentication request.");
    authError.status = response.status;
    throw authError;
  }
  return result;
}

function storeAuthSession(user) {
  if (!user || !user.id || !user.email) throw new Error("The authentication server returned an incomplete account.");
  authSession = { user };
}

function clearAuthSession() {
  authSession = null;
}

async function requestEmailCode(email, intent, name = "", password = "") {
  const endpoint = intent === "signup" ? "/api/auth/signup/code" : "/api/auth/login/code";
  return authRequest(endpoint, {
    method: "POST",
    body: { email, ...(intent === "signup" ? { name, password } : { password }) }
  });
}

async function verifyEmailCode(pendingId, code) {
  const result = await authRequest("/api/auth/verify", {
    method: "POST",
    body: { pendingId, code }
  });
  storeAuthSession(result.user);
  return result.user;
}

async function requestPendingEmailCode() {
  if (!authPendingId) throw new Error("That verification request has expired. Start again.");
  return authRequest("/api/auth/resend", { method: "POST", body: { pendingId: authPendingId } });
}

function setPendingChallenge(challenge, intent) {
  authPendingId = challenge.pendingId;
  authPendingEmail = challenge.email;
  authPendingIntent = intent || challenge.intent;
  authResendAfter = Number(challenge.resendAfter || 0);
  authCodeNotice = "";
  window.clearInterval(authCountdownInterval);
}

function navigateToEmailCode(challenge, intent) {
  setPendingChallenge(challenge, intent);
  const url = new URL(location.href);
  url.searchParams.set("page", "email-code");
  url.searchParams.set("pending", authPendingId);
  url.hash = "";
  history.pushState({}, "", url);
  renderRoute();
  startResendCountdown(authResendAfter);
  window.scrollTo(0, 0);
}

function startResendCountdown(resendAfter) {
  authResendAfter = Number(resendAfter || 0);
  window.clearInterval(authCountdownInterval);
  const update = () => {
    const button = routePage.querySelector("[data-resend-code]");
    const timer = routePage.querySelector("#resendCodeCountdown");
    if (!button || !timer) {
      window.clearInterval(authCountdownInterval);
      return;
    }
    const seconds = Math.max(0, Math.ceil((authResendAfter - Date.now()) / 1000));
    button.disabled = seconds > 0;
    timer.textContent = seconds > 0
      ? `Resend Code in 00:${String(seconds).padStart(2, "0")}`
      : "Resend code";
    if (!seconds) window.clearInterval(authCountdownInterval);
  };
  update();
  if (authResendAfter > Date.now()) authCountdownInterval = window.setInterval(update, 1000);
}

async function restorePendingChallenge(pendingId) {
  try {
    const challenge = await authRequest(`/api/auth/pending/${encodeURIComponent(pendingId)}`);
    setPendingChallenge(challenge, challenge.intent);
    if (challenge.expired) authCodeNotice = "This code has expired. Request a new one to continue.";
    renderRoute();
    startResendCountdown(authResendAfter);
  } catch (error) {
    console.error("Could not restore the pending Horizon verification.", error);
    navigateTo("login", true);
  }
}

function profileFromAuthUser(user) {
  if (!user || !user.email) return null;
  let savedProfile = user.profile;
  if (!savedProfile || typeof savedProfile !== "object") {
    const legacyProfile = loadProfile();
    if (legacyProfile && String(legacyProfile.email || "").toLowerCase() === user.email.toLowerCase()) {
      savedProfile = legacyProfile;
    }
  }
  if (!savedProfile || typeof savedProfile.username !== "string") return null;
  const purchasedTitles = titlesForPurchases(purchasedGameIds);
  return {
    ...savedProfile,
    accountName: user.name || savedProfile.accountName || "",
    email: user.email,
    purchasedGameIds: [...purchasedGameIds],
    badges: badgesForPurchases(purchasedGameIds),
    unlockedGames: [...new Set([...(savedProfile.unlockedGames || []), ...purchasedTitles])]
  };
}

async function saveProfileToAuth() {
  if (!authSession || !profile) throw new Error("Sign in again before saving profile changes.");
  await authRequest("/api/profile", { method: "PUT", body: { profile } });
}

async function restoreAuthSession() {
  try {
    const result = await authRequest("/api/auth/session");
    storeAuthSession(result.user);
    authSessionReady = true;
    profile = profileFromAuthUser(result.user);
    if (profile) saveProfile();
    updateAccountLink();
    const requestedPage = new URLSearchParams(location.search).get("page");
    if (!profile && ["profile", "profile-setup", "settings", "studio"].includes(requestedPage)) {
      startProfileSetup(result.user);
      navigateTo("profile-setup", true);
      return;
    }
    if (profile && requestedPage === "profile-setup") {
      navigateTo("profile", true);
      return;
    }
    renderRoute();
  } catch (error) {
    clearAuthSession();
    authSessionReady = true;
    profile = null;
    updateAccountLink();
    if (error.status !== 401) console.error("Could not restore the Horizon sign-in session.", error);
    if (["profile", "profile-setup", "settings", "studio"].includes(new URLSearchParams(location.search).get("page"))) {
      navigateTo("login", true);
      return;
    }
    renderRoute();
  }
}

async function signOut() {
  let signOutWarning = "";
  try {
    await authRequest("/api/auth/logout", { method: "POST" });
  } catch (error) {
    console.error("Could not revoke the Horizon sign-in session.", error);
    signOutWarning = "You were signed out locally, but the server session could not be revoked.";
  }
  clearAuthSession();
  profile = null;
  profileDraft = null;
  signupDraft = null;
  profileEditing = false;
  updateAccountLink();
  navigateTo("login", true);
  if (signOutWarning) {
    const status = routePage.querySelector(".form-status");
    if (status) status.textContent = signOutWarning;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function currentMonthKey() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function nextNameChangeResetDate() {
  const date = new Date();
  return new Date(date.getFullYear(), date.getMonth() + 1, 1)
    .toLocaleDateString(undefined, { month: "long", day: "numeric" });
}

function updateAccountLink() {
  const link = document.getElementById("accountLink");
  link.textContent = profile ? "Profile" : "Sign Up";
  link.href = profile ? "?page=profile" : "?page=signup";
  link.setAttribute("aria-label", profile ? "Your profile" : "Sign up");
}

function renderAvatarChoices(selectedAvatar) {
  return profileAvatars.filter(avatar => avatarCategory === "All" || avatar.category === avatarCategory).map(avatar => `
    <label class="avatar-choice">
      <input type="radio" name="avatar" value="${avatar.name}" ${selectedAvatar === avatar.name ? "checked" : ""} />
      <span class="avatar-icon" aria-hidden="true">${avatar.icon}</span>
      <span class="avatar-name">${avatar.name}</span>
    </label>
  `).join("");
}

function renderAvatarCategories() {
  return avatarCategories.map(category => `
    <button class="avatar-category${avatarCategory === category ? " active" : ""}" type="button" data-avatar-filter="${category}">${category}</button>
  `).join("");
}

function renderPlatformChoices(selectedPlatform) {
  return profilePlatforms.map(platform => `
    <label class="platform-choice">
      <input type="radio" name="platform" value="${platform}" ${selectedPlatform === platform ? "checked" : ""} required />
      <span>${platform}</span>
    </label>
  `).join("");
}

function renderInterestChoices(selectedInterests) {
  return profileInterests.map(interest => `
    <label class="interest-choice">
      <input type="checkbox" name="interests" value="${interest}" ${selectedInterests.includes(interest) ? "checked" : ""} />
      <span>#${interest}</span>
    </label>
  `).join("");
}

function isGameUnlocked(game) {
  return purchasedGameIds.includes(game.id)
    || digitalGameIds.includes(game.id)
    || Boolean(profile && profile.unlockedGames && profile.unlockedGames.includes(game.title));
}

function getOwnedGames() {
  return games.filter(isGameUnlocked);
}

function renderHomeCollectionPreview() {
  const covers = document.getElementById("homeCollectionCovers");
  const summary = document.getElementById("homeCollectionSummary");
  if (!covers || !summary) return;
  const ownedGames = getOwnedGames();
  covers.innerHTML = ownedGames.length
    ? ownedGames.slice(0, 4).map(game => `
        <div class="collection-cover">
          <img src="${game.image}" alt="${escapeHtml(game.title)} game case" />
          <span>${escapeHtml(game.title)}</span>
        </div>
      `).join("")
    : '<p class="collection-empty">Your purchased or unlocked games will appear here.</p>';
  summary.textContent = `${ownedGames.length} game${ownedGames.length === 1 ? "" : "s"} owned`;
}

function caseMarkup(game) {
  return `
    <img class="game-product-image game-product-closed" src="${game.image}" alt="${escapeHtml(game.title)} game case" />
    <img class="game-product-image game-product-open" src="${game.openImage}" alt="" aria-hidden="true" />
    <span class="game-product-prompt" aria-hidden="true">Hover to open</span>
  `;
}

function renderGames() {
  hideGameTrailerPreview();
  const query = searchQuery.trim().toLowerCase();
  const filtered = games.filter(game => {
    const matchesFormat = activeFilter === "all"
      || (activeFilter === "physical" && (game.format === "Physical" || game.format === "Both"))
      || (activeFilter === "digital" && (game.format === "Digital" || game.format === "Both"));
    const matchesText = !query || `${game.title} ${game.genre} ${game.format}`.toLowerCase().includes(query);
    const matchesCategory = !activeCategory || game.genre === activeCategory;
    return matchesFormat && matchesText && matchesCategory;
  });

  if (!filtered.length) {
    grid.innerHTML = '<p class="empty-state">No games match your search. Try another title or genre.</p>';
    return;
  }

  grid.innerHTML = filtered.map(game => {
    const gameIndex = games.indexOf(game);
    const owned = isGameUnlocked(game);
    return `
    <article class="game-card${owned ? " is-owned" : ""}" data-index="${gameIndex}" tabindex="0" aria-label="${owned ? `${game.title}, in your library` : `View ${game.title}`}">
      <div class="game-product-stage">
        ${caseMarkup(game)}
      </div>
      <div class="card-info">
        <h3>${game.title}</h3>
        <div class="card-price">
          <strong>$${game.price}</strong>
          <button class="buy-now" type="button" data-buy="${gameIndex}" ${owned ? "disabled" : ""}>
            ${owned ? "In Library" : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H7" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg> Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  `;
  }).join("");
}

function getGameReviews(game) {
  try {
    const savedReviews = JSON.parse(localStorage.getItem(gameReviewsStorageKey) || "{}");
    const reviews = savedReviews[game.id];
    if (!Array.isArray(reviews)) return [];
    return reviews.filter(review =>
      review
      && typeof review.text === "string"
      && Number.isInteger(Number(review.rating))
      && Number(review.rating) >= 1
      && Number(review.rating) <= 5
    );
  } catch (error) {
    console.error("Could not load Horizon game reviews.", error);
    return [];
  }
}

function renderGameDetail(game, announcement = "") {
  activeGameDetail = game;
  activeGameDetailMediaIndex = 0;
  activeGameDetailMedia = [
    { type: "video", src: productDetailTrailer, poster: game.image, label: "Featured trailer" },
    { type: "image", src: game.image, label: "Case front", alt: `${game.title} case front` },
    { type: "image", src: game.openImage, label: "Open case", alt: `${game.title} open case` },
    { type: "image", src: game.image, label: "Cover detail", alt: `${game.title} cover detail`, zoom: true },
    { type: "image", src: game.openImage, label: "Case detail", alt: `${game.title} case detail`, zoom: true }
  ];

  const reviews = getGameReviews(game);
  const averageRating = reviews.length
    ? (reviews.reduce((total, review) => total + Number(review.rating), 0) / reviews.length).toFixed(1)
    : null;
  const recommendations = [
    ...games.filter(candidate => candidate.id !== game.id && candidate.genre === game.genre),
    ...games.filter(candidate => candidate.id !== game.id && candidate.genre !== game.genre)
  ].slice(0, 4);
  const owned = isGameUnlocked(game);
  const gameFormat = game.format === "Both" ? "Disc + Digital" : game.format;
  const reviewCards = reviews.length
    ? reviews.slice().reverse().map(review => `
        <article class="detail-review-card">
          <div class="detail-review-heading">
            <strong>${escapeHtml(review.author || "Player")}</strong>
            <span class="detail-review-stars" aria-label="${Number(review.rating)} out of 5 stars">${"★".repeat(Number(review.rating))}</span>
          </div>
          <p>${escapeHtml(review.text)}</p>
        </article>
      `).join("")
    : '<p class="detail-empty-reviews">No reviews yet. Be the first to share what you think.</p>';

  routePage.innerHTML = `
    <div class="game-detail">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="?page=home">Home</a><span aria-hidden="true">›</span>
        <a href="?page=home#games">Games</a><span aria-hidden="true">›</span>
        <span aria-current="page">${escapeHtml(game.title)}</span>
      </nav>
      <div class="detail-overview">
        <section class="detail-gallery" aria-label="${escapeHtml(game.title)} media gallery">
          <div class="detail-gallery-frame">
            <button class="detail-gallery-arrow detail-gallery-previous" type="button" data-gallery-step="-1" aria-label="Previous image">‹</button>
            <div class="detail-gallery-stage" id="detailGalleryStage"></div>
            <button class="detail-gallery-arrow detail-gallery-next" type="button" data-gallery-step="1" aria-label="Next image">›</button>
            <p class="detail-gallery-caption" id="detailGalleryCaption"></p>
            <button class="detail-gallery-expand" type="button" data-open-media aria-label="Open current media in the full-size viewer">⤢</button>
          </div>
          <div class="detail-gallery-thumbnails" role="group" aria-label="Choose gallery media">
            ${activeGameDetailMedia.map((media, index) => `
              <button class="detail-gallery-thumbnail${index === 0 ? " active" : ""}" type="button" data-gallery-index="${index}" aria-label="${escapeHtml(media.label)}" aria-pressed="${index === 0}">
                ${media.type === "video"
                  ? `<span class="detail-thumbnail-play" aria-hidden="true">▶</span><img src="${media.poster}" alt="" />`
                  : `<img class="${media.zoom ? "detail-thumbnail-zoom" : ""}" src="${media.src}" alt="" />`}
                <span>${escapeHtml(media.label)}</span>
              </button>
            `).join("")}
          </div>
          <div class="detail-media-viewer" id="detailMediaViewer" role="dialog" aria-modal="true" aria-labelledby="detailViewerCaption" aria-hidden="true" hidden>
            <button class="detail-viewer-close" type="button" data-viewer-close aria-label="Close media viewer">×</button>
            <button class="detail-viewer-arrow" type="button" data-viewer-step="-1" aria-label="Previous media">‹</button>
            <div class="detail-media-viewer-content">
              <div class="detail-media-viewer-stage" id="detailViewerStage"></div>
              <p id="detailViewerCaption"></p>
            </div>
            <button class="detail-viewer-arrow" type="button" data-viewer-step="1" aria-label="Next media">›</button>
          </div>
        </section>

        <aside class="detail-info-panel" aria-label="Game information and purchase options">
          <div class="detail-product-heading">
            <div><p class="eyebrow">Horizon game collection</p><h1>${escapeHtml(game.title)}</h1></div>
            <a class="detail-community-link" href="#detail-reviews">Reviews</a>
          </div>
          <div class="detail-rating-summary">
            <span class="detail-rating-stars" aria-hidden="true">${averageRating ? "★★★★★" : "☆☆☆☆☆"}</span>
            <span>${averageRating ? `${averageRating} / 5 · ${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}` : "Not rated yet"}</span>
          </div>
          <p class="detail-summary">${escapeHtml(game.genre)} game · PlayStation 5 · ${escapeHtml(gameFormat)}</p>
          <div class="detail-tags" aria-label="Game tags">
            <span>${escapeHtml(game.genre)}</span><span>PlayStation 5</span><span>Horizon collection</span>
          </div>
          <div class="detail-price-block"><span>Starting at</span><strong>$${game.price.toFixed(2)}</strong></div>
          <div class="detail-purchase">
            ${owned
              ? '<a class="detail-library-link" href="?page=collection">In your collection · View library →</a>'
              : `<button class="detail-buy-button" type="button" data-detail-buy="disc">Add to Cart <strong>$${game.price}</strong></button>
                 <button class="detail-buy-button secondary" type="button" data-detail-buy="digital">Add Digital to Cart <strong>$${game.digital}</strong></button>`}
          </div>
          <hr class="detail-info-divider" />
          <h2>About This Game</h2>
          <p class="detail-description">${escapeHtml(game.description)}</p>
          <dl class="detail-facts">
            <div><dt>Category</dt><dd>${escapeHtml(game.genre)}</dd></div>
            <div><dt>Platform</dt><dd>PlayStation 5</dd></div>
            <div><dt>Available as</dt><dd>${escapeHtml(gameFormat)}</dd></div>
          </dl>
        </aside>
      </div>

      <section class="detail-recommendations" id="detail-recommendations" aria-labelledby="detail-recommendations-title">
        <div class="detail-section-heading">
          <div><p class="eyebrow">Keep exploring</p><h2 id="detail-recommendations-title">Recommended for you</h2></div>
          <a href="?page=home#games">Browse all games <span aria-hidden="true">→</span></a>
        </div>
        <div class="detail-recommendation-grid">
          ${recommendations.map(recommended => `
            <a class="detail-recommendation-card" href="?page=game&amp;game=${encodeURIComponent(recommended.id)}">
              <img src="${recommended.image}" alt="${escapeHtml(recommended.title)} case art" />
              <span><strong>${escapeHtml(recommended.title)}</strong><small>${escapeHtml(recommended.genre)} · $${recommended.price}</small></span>
              <span class="detail-recommendation-arrow" aria-hidden="true">→</span>
            </a>
          `).join("")}
        </div>
      </section>

      <section class="detail-reviews" id="detail-reviews" aria-labelledby="detail-reviews-title">
        <div class="detail-section-heading">
          <div><p class="eyebrow">From the community</p><h2 id="detail-reviews-title">Player reviews</h2></div>
          <span class="detail-review-count">${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}</span>
        </div>
        <div class="detail-review-layout">
          <div class="detail-review-list">${reviewCards}</div>
          <form class="detail-review-form" id="gameReviewForm">
            <h3>Write a review</h3>
            <label for="gameReviewRating">Your rating</label>
            <select id="gameReviewRating" name="rating" required>
              <option value="">Choose a rating</option>
              <option value="5">5 — Loved it</option>
              <option value="4">4 — Really liked it</option>
              <option value="3">3 — It was good</option>
              <option value="2">2 — Not for me</option>
              <option value="1">1 — Disappointed</option>
            </select>
            <label for="gameReviewText">Your review</label>
            <textarea id="gameReviewText" name="review" rows="4" maxlength="500" required placeholder="Share what you thought of the game."></textarea>
            <button class="detail-review-submit" type="submit">Post review</button>
            <p class="detail-review-status" role="status" aria-live="polite">${escapeHtml(announcement)}</p>
          </form>
        </div>
      </section>
    </div>
  `;

  renderGameDetailMedia(0);
}

function renderGameDetailMedia(index) {
  if (!activeGameDetailMedia.length) return;
  activeGameDetailMediaIndex = (index + activeGameDetailMedia.length) % activeGameDetailMedia.length;
  const media = activeGameDetailMedia[activeGameDetailMediaIndex];
  const stage = routePage.querySelector("#detailGalleryStage");
  if (media.type === "video") {
    stage.innerHTML = `
      <video class="detail-gallery-video" controls playsinline preload="metadata" poster="${media.poster}" aria-label="${escapeHtml(activeGameDetail.title)} featured trailer">
        <source src="${media.src}" type="video/mp4" />
      </video>
    `;
    stage.querySelector("video").addEventListener("error", event => {
      console.error("Could not load the game detail trailer.", event.currentTarget.error);
    });
  } else {
    stage.innerHTML = `
      <button class="detail-gallery-image-button" type="button" data-open-media aria-label="View ${escapeHtml(media.label)} larger">
        <img class="detail-gallery-image${media.zoom ? " zoomed" : ""}" src="${media.src}" alt="${escapeHtml(media.alt)}" />
      </button>
    `;
  }
  routePage.querySelector("#detailGalleryCaption").textContent = media.label;
  routePage.querySelectorAll("[data-gallery-index]").forEach((button, buttonIndex) => {
    const active = buttonIndex === activeGameDetailMediaIndex;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderGameDetailViewer();
}

function renderGameDetailViewer() {
  const viewer = routePage.querySelector("#detailMediaViewer");
  if (!viewer || viewer.hidden || !activeGameDetailMedia.length) return;
  const media = activeGameDetailMedia[activeGameDetailMediaIndex];
  const stage = viewer.querySelector("#detailViewerStage");
  if (media.type === "video") {
    stage.innerHTML = `
      <video controls playsinline preload="metadata" poster="${media.poster}" aria-label="${escapeHtml(activeGameDetail.title)} ${escapeHtml(media.label)}">
        <source src="${media.src}" type="video/mp4" />
      </video>
    `;
  } else {
    stage.innerHTML = `<img src="${media.src}" alt="${escapeHtml(media.alt)}" />`;
  }
  viewer.querySelector("#detailViewerCaption").textContent = media.label;
}

function openGameDetailViewer() {
  const viewer = routePage.querySelector("#detailMediaViewer");
  if (!viewer || !activeGameDetailMedia.length) return;
  detailMediaViewerOpener = document.activeElement;
  detailMediaPreviousOverflow = document.body.style.overflow;
  viewer.hidden = false;
  viewer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderGameDetailViewer();
  viewer.querySelector("[data-viewer-close]").focus();
}

function closeGameDetailViewer() {
  const viewer = routePage.querySelector("#detailMediaViewer");
  if (!viewer || viewer.hidden) return false;
  const video = viewer.querySelector("video");
  if (video) video.pause();
  viewer.hidden = true;
  viewer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = detailMediaPreviousOverflow;
  detailMediaPreviousOverflow = "";
  if (detailMediaViewerOpener && detailMediaViewerOpener.isConnected) detailMediaViewerOpener.focus();
  detailMediaViewerOpener = null;
  return true;
}

function openGame(game) {
  if (isGameUnlocked(game)) return;
  modalOpener = document.activeElement;
  selectedGame = game;
  document.getElementById("modalGenre").textContent = `${game.genre} · ${game.format}`;
  document.getElementById("modalTitle").textContent = game.title;
  document.getElementById("modalDescription").textContent = game.description;
  document.getElementById("modalPrice").textContent = `$${game.price}`;
  document.getElementById("digitalPrice").textContent = `$${game.digital}`;
  modalArt.innerHTML = caseMarkup(game);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector(".modal-close").focus();
}

let gameTrailerTimer = null;
let gameTrailerCard = null;

function hideGameTrailerPreview() {
  window.clearTimeout(gameTrailerTimer);
  gameTrailerTimer = null;
  gameTrailerPreview.hidden = true;
  gameTrailerPreview.setAttribute("aria-hidden", "true");
  gameTrailerVideo.pause();
  if (gameTrailerVideo.readyState > 0) gameTrailerVideo.currentTime = 0;
  gameTrailerCard = null;
}

function scheduleGameTrailerPreview(card) {
  if (gameTrailerCard === card) return;
  hideGameTrailerPreview();
  gameTrailerCard = card;
  gameTrailerTimer = window.setTimeout(() => {
    if (!card.isConnected || gameTrailerCard !== card) return;
    const bounds = card.getBoundingClientRect();
    const width = Math.min(320, window.innerWidth - 24);
    const height = width * 9 / 16 + 38;
    const left = Math.max(12, Math.min(window.innerWidth - width - 12, bounds.left + bounds.width / 2 - width / 2));
    let top = bounds.bottom + 10;
    if (top + height > window.innerHeight - 12) top = Math.max(12, bounds.top - height - 10);
    gameTrailerPreview.style.width = `${width}px`;
    gameTrailerPreview.style.left = `${left}px`;
    gameTrailerPreview.style.top = `${top}px`;
    gameTrailerPreview.hidden = false;
    gameTrailerPreview.setAttribute("aria-hidden", "false");
    gameTrailerStatus.hidden = true;
    const playback = gameTrailerVideo.play();
    if (playback) playback.catch(error => {
      if (gameTrailerPreview.hidden && error.name === "AbortError") return;
      gameTrailerStatus.textContent = "The trailer preview couldn't be played.";
      gameTrailerStatus.hidden = false;
      console.error("Could not play the Horizon game-card trailer preview.", error);
    });
  }, 5000);
}

function closeModal() {
  if (modalOpener && modalOpener.isConnected) modalOpener.focus();
  modalOpener = null;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function updateCartCount() {
  const count = cartItems.reduce((total, item) => total + item.quantity, 0);
  document.querySelector(".cart-count").textContent = count;
}

function addToCart(game, format, salePrice = null, dealLabel = "") {
  if (isGameUnlocked(game)) return;
  const selectedFormat = format || (game.format === "Digital" ? "digital" : "disc");
  const savedSalePrice = Number.isFinite(salePrice) ? salePrice : null;
  const item = cartItems.find(entry =>
    entry.gameIndex === games.indexOf(game)
    && entry.format === selectedFormat
    && entry.salePrice === savedSalePrice
    && entry.dealLabel === dealLabel
  );
  if (item) item.quantity += 1;
  else cartItems.push({
    gameIndex: games.indexOf(game),
    format: selectedFormat,
    quantity: 1,
    salePrice: savedSalePrice,
    dealLabel
  });
  updateCartCount();
  navigateTo("cart");
}

function renderCartPage(statusMessage = "") {
  const total = cartItems.reduce((sum, item) => {
    const game = games[item.gameIndex];
    const price = Number.isFinite(item.salePrice) ? item.salePrice : (item.format === "digital" ? game.digital : game.price);
    return sum + price * item.quantity;
  }, 0);
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const formatPrice = amount => `$${amount.toFixed(2)}`;
  const items = cartItems.map((item, index) => {
    const game = games[item.gameIndex];
    const price = Number.isFinite(item.salePrice) ? item.salePrice : (item.format === "digital" ? game.digital : game.price);
    return `
      <article class="cart-row">
        <div class="cart-art"><img src="${game.image}" alt="${escapeHtml(game.title)} game case" /></div>
        <div class="cart-item-details">
          <div class="cart-item-heading">
            <div>
              <p class="cart-genre">${game.genre} · ${item.format === "digital" ? "Digital download" : "Physical disc"}${item.dealLabel ? ` · ${escapeHtml(item.dealLabel)}` : ""}</p>
              <h2>${game.title}</h2>
            </div>
            <strong class="cart-item-price">${formatPrice(price * item.quantity)}</strong>
          </div>
          <p class="cart-description">${game.description}</p>
          <div class="cart-item-footer">
            <span>Qty ${item.quantity} · ${formatPrice(price)} each</span>
            <button class="remove-item" type="button" data-remove="${index}">Remove</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  routePage.innerHTML = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="?page=home">Home</a><span aria-hidden="true">›</span><span aria-current="page">Shopping Cart</span>
    </nav>
    <h1 class="route-title">Your Shopping Cart</h1>
    ${statusMessage ? `<p class="form-status cart-purchase-status" role="status">${escapeHtml(statusMessage)}</p>` : ""}
    ${items
      ? `<div class="cart-layout">
          <div class="cart-list" aria-label="Cart items">${items}</div>
          <aside class="cart-summary" aria-labelledby="cartSummaryTitle">
            <h2 id="cartSummaryTitle">Order Summary</h2>
            <div class="summary-line"><span>Items (${itemCount})</span><strong>${formatPrice(total)}</strong></div>
            <div class="summary-line"><span>Subtotal</span><strong>${formatPrice(total)}</strong></div>
            <div class="summary-divider"></div>
            <div class="summary-total"><span>Estimated Total</span><strong>${formatPrice(total)}</strong></div>
            <button class="checkout-button" type="button" data-complete-purchase>Continue to Secure Checkout</button>
            <p class="checkout-note" id="checkoutNote">You will complete payment securely with Stripe.</p>
          </aside>
        </div>`
      : `<div class="empty-state"><p>Your cart is empty.</p><a class="route-button" href="?page=home#games">Explore games</a></div>`}
  `;
}

function addBusinessDays(startDate, days) {
  const date = new Date(startDate);
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) added += 1;
  }
  return date;
}

function createPhysicalOrder(items) {
  const createdAt = Date.now();
  const orderNumber = `HZ-${new Date(createdAt).toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  const trackingNumber = `HZTRK${createdAt.toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const orderItems = items.map(item => {
    const game = games[item.gameIndex];
    const unitPrice = Number.isFinite(item.salePrice) ? item.salePrice : game.price;
    return { gameId: game.id, quantity: item.quantity, unitPrice };
  });
  return {
    id: orderNumber,
    trackingNumber,
    createdAt,
    estimatedDelivery: addBusinessDays(createdAt, 5).toISOString(),
    status: "Processing",
    items: orderItems,
    total: orderItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  };
}

function renderOrderConfirmation(orderId) {
  const order = orderRecords.find(record => record.id === orderId);
  if (!order) {
    routePage.innerHTML = `
      <div class="empty-state">
        <h1 class="route-title">Order not found</h1>
        <p>This demo order could not be found in this browser.</p>
        <a class="route-button" href="?page=collection">Go to your library</a>
      </div>
    `;
    return;
  }
  const itemRows = order.items.map(item => {
    const game = games.find(candidate => candidate.id === item.gameId);
    if (!game) return "";
    return `<article class="order-item">
      <img src="${game.image}" alt="${escapeHtml(game.title)} game case" />
      <div><h2>${escapeHtml(game.title)}</h2><p>Physical disc · Qty ${item.quantity}</p></div>
      <strong>$${(item.unitPrice * item.quantity).toFixed(2)}</strong>
    </article>`;
  }).join("");
  const deliveryDate = new Date(order.estimatedDelivery);
  routePage.innerHTML = `
    <section class="order-confirmation">
      <header class="order-success-heading">
        <span class="order-success-icon" aria-hidden="true">✓</span>
        <div><p class="eyebrow">Horizon order update</p><h1 class="route-title">Your order has been placed.</h1><p>Thanks for your order. Your physical game is being prepared for shipment.</p></div>
      </header>
      <div class="order-tracking-grid">
        <article class="route-card"><span>Order number</span><strong>${escapeHtml(order.id)}</strong><small>Placed ${new Date(order.createdAt).toLocaleString()}</small></article>
        <article class="route-card"><span>Tracking number</span><strong>${escapeHtml(order.trackingNumber)}</strong><small>Tracking will update when the parcel ships.</small></article>
        <article class="route-card"><span>Estimated delivery</span><strong>${deliveryDate.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}</strong><small>Estimated · 5 business days</small></article>
      </div>
      <div class="order-progress route-card" aria-label="Order status: Processing">
        <div class="order-progress-step current"><span>1</span><strong>Order placed</strong></div><i></i>
        <div class="order-progress-step"><span>2</span><strong>Preparing</strong></div><i></i>
        <div class="order-progress-step"><span>3</span><strong>Shipped</strong></div><i></i>
        <div class="order-progress-step"><span>4</span><strong>Delivered</strong></div>
      </div>
      <section class="order-items route-card">
        <div class="order-items-heading"><div><p class="eyebrow">Order details</p><h2>Items in this shipment</h2></div><strong>$${Number(order.total).toFixed(2)}</strong></div>
        ${itemRows}
      </section>
      <p class="order-demo-note">Payment has been processed securely by Stripe. Physical shipment fulfillment is not yet connected.</p>
      <div class="order-actions"><a class="route-button" href="?page=collection">Go to your library <span aria-hidden="true">→</span></a><a class="auth-text-button" href="?page=home#games">Continue shopping</a></div>
    </section>
  `;
}

async function completeCheckoutPurchase() {
  if (!cartItems.length) return;
  const button = document.querySelector("[data-complete-purchase]");
  if (button) {
    button.disabled = true;
    button.textContent = "Opening secure checkout...";
  }
  try {
    const response = await fetch("/api/payments/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        items: cartItems.map(item => ({
          gameId: games[item.gameIndex].id,
          format: item.format,
          quantity: item.quantity
        }))
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Stripe checkout could not be opened.");
    window.location.assign(data.url);
  } catch (error) {
    if (button) {
      button.disabled = false;
      button.textContent = "Continue to Secure Checkout";
    }
    renderCartPage(error.message);
  }
}

async function renderPaymentSuccess() {
  const sessionId = new URLSearchParams(location.search).get("session_id");
  routePage.innerHTML = `<div class="empty-state"><h1 class="route-title">Verifying payment...</h1><p>Please wait while Stripe confirms your order.</p></div>`;
  if (!sessionId) {
    routePage.innerHTML = `<div class="empty-state"><h1 class="route-title">Payment session missing</h1><p>Return to the store and try checkout again.</p></div>`;
    return;
  }
  try {
    const response = await fetch(`/api/payments/session/${encodeURIComponent(sessionId)}`, { credentials: "include" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "The payment could not be verified.");
    if (!data.paid) throw new Error("Payment is still processing. You will receive an order update after Stripe confirms it.");

    const purchasedIds = [];
    const digitalIds = [];
    const physicalItems = [];
    for (const item of data.items || []) {
      const game = games.find(candidate => candidate.id === item.gameId);
      if (!game) continue;
      purchasedIds.push(game.id);
      if (item.format === "digital") {
        digitalIds.push(game.id);
      } else {
        physicalItems.push({
          gameIndex: games.indexOf(game),
          quantity: item.quantity,
          format: "physical",
          salePrice: item.unitAmount / 100
        });
      }
    }
    purchasedGameIds = [...new Set([...purchasedGameIds, ...purchasedIds])];
    digitalGameIds = [...new Set([...digitalGameIds, ...digitalIds])];
    savePurchasedGameIds();
    saveDigitalGameIds();

    const order = physicalItems.length ? createPhysicalOrder(physicalItems) : null;
    if (order) {
      orderRecords = [order, ...orderRecords];
      saveOrderRecords();
      addNotification("Order placed", `Your paid physical order ${order.id} is being prepared.`, `?page=order-confirmation&order=${encodeURIComponent(order.id)}`);
      const url = new URL(location.href);
      url.searchParams.set("page", "order-confirmation");
      url.searchParams.set("order", order.id);
      url.hash = "";
      history.pushState({ page: "order-confirmation" }, "", url);
      renderRoute();
    } else {
      navigateTo("collection");
    }
  } catch (error) {
    routePage.innerHTML = `<div class="empty-state"><h1 class="route-title">Payment verification</h1><p>${escapeHtml(error.message)}</p><a class="route-button" href="?page=collection">Go to your library</a></div>`;
  }
}

function renderSignupPage() {
  routePage.innerHTML = `
    <div class="signup-layout">
      <section class="signup-intro">
        <p class="eyebrow">Join the Horizon community</p>
        <h1 class="route-title">Your next adventure starts here.</h1>
        <p class="route-subtitle">Create your account with a secure code sent to your email, then build your player profile.</p>
        <ul class="signup-benefits">
          <li>Keep your gaming library in one place</li>
          <li>Choose your platform and favorite genres</li>
          <li>Earn profile badges and unlock rewards</li>
        </ul>
      </section>
      <form class="route-card signup-form" id="signupForm">
        <div>
          <p class="eyebrow">Create your account</p>
          <h2 class="form-heading">Sign up for Horizon</h2>
        </div>
        <label>Full name<input name="name" autocomplete="name" maxlength="60" required /></label>
        <label>Email address<input name="email" type="email" autocomplete="email" required /></label>
        <label>Password<input name="password" type="password" autocomplete="new-password" minlength="8" required /></label>
        <p class="form-note">Use at least 8 characters with an uppercase letter, a lowercase letter, and a number.</p>
        <p class="form-status" role="status"></p>
        <button class="route-button signup-submit" type="submit">Sign Up <span aria-hidden="true">→</span></button>
        <div class="auth-divider"><span>or continue with</span></div>
        <div class="auth-social-buttons">
          <a class="auth-social-button" href="/api/auth/oauth/google?intent=signup">Sign up with Google</a>
          <a class="auth-social-button" href="/api/auth/oauth/apple?intent=signup">Sign up with Apple</a>
        </div>
        <p class="form-note">We’ll send an 8-digit verification code to your email after you sign up.</p>
        <p class="auth-switch-links">Already have an account? <a href="?page=login">Sign in</a></p>
      </form>
    </div>
  `;
}

function renderLoginPage() {
  routePage.innerHTML = `
    <div class="signup-layout">
      <section class="signup-intro">
        <p class="eyebrow">Welcome back</p>
        <h1 class="route-title">Your games are waiting.</h1>
        <p class="route-subtitle">Sign in with your password, then verify it’s you with an 8-digit email code.</p>
      </section>
      <form class="route-card signup-form" id="loginForm">
        <div>
          <p class="eyebrow">Sign in to Horizon</p>
          <h2 class="form-heading">Welcome back</h2>
        </div>
        <label>Email address<input name="email" type="email" autocomplete="email" required /></label>
        <label>Password<input name="password" type="password" autocomplete="current-password" required /></label>
        <p class="form-status" role="status"></p>
        <button class="route-button signup-submit" type="submit">Log In <span aria-hidden="true">→</span></button>
        <div class="auth-divider"><span>or continue with</span></div>
        <div class="auth-social-buttons">
          <a class="auth-social-button" href="/api/auth/oauth/google?intent=login">Continue with Google</a>
          <a class="auth-social-button" href="/api/auth/oauth/apple?intent=login">Continue with Apple</a>
        </div>
        <p class="form-note">An 8-digit code will be sent to your email each time you log in.</p>
        <p class="auth-switch-links">New to Horizon? <a href="?page=signup">Create an account</a></p>
      </form>
    </div>
  `;
}

function renderEmailCodePage(statusMessage = "") {
  const action = authPendingIntent === "signup"
    ? "create your account"
    : authPendingIntent === "email-change"
      ? "update your email"
      : "sign in";
  routePage.innerHTML = `
    <div class="signup-layout">
      <section class="signup-intro">
        <p class="eyebrow">Horizon</p>
        <h1 class="route-title">Verify Your Identity</h1>
        <p class="route-subtitle">Enter the 8-digit code sent to <strong>${escapeHtml(authPendingEmail)}</strong> to ${action}.</p>
      </section>
      <form class="route-card signup-form" id="emailCodeForm">
        <div>
          <p class="eyebrow">Email verification</p>
          <h2 class="form-heading">Enter the 8-digit code</h2>
        </div>
        <div class="auth-code-digits" role="group" aria-label="8-digit email verification code">
          ${Array.from({ length: 8 }, (_, index) => `<input class="auth-code-input" data-code-digit="${index}" type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" autocomplete="${index === 0 ? "one-time-code" : "off"}" aria-label="Digit ${index + 1} of 8" ${index === 0 ? "autofocus" : ""} required />`).join("")}
        </div>
        <p class="form-status" role="status">${escapeHtml(statusMessage || authCodeNotice)}</p>
        <button class="route-button signup-submit" type="submit">Verify code <span aria-hidden="true">→</span></button>
        <div class="auth-code-actions">
          <button class="auth-text-button" type="button" data-resend-code disabled><span id="resendCodeCountdown">Resend Code in 00:42</span></button>
          <button class="auth-text-button" type="button" data-cancel-code>Use a different email</button>
        </div>
        <p class="form-note">Never share this code with anyone. Horizon staff will never ask you for it.</p>
      </form>
    </div>
  `;
}

function startProfileSetup(user) {
  const fullName = user.name || String(user.email || "").split("@")[0];
  signupDraft = { name: fullName, email: user.email };
  const username = fullName.replace(/[^a-zA-Z0-9_]/g, "").slice(0, 20);
  profileDraft = {
    username: username.length >= 3 ? username : "PlayerOne",
    avatar: "Player",
    interests: [],
    platform: "PlayStation"
  };
  profileEditing = false;
  profileSetupStep = 0;
  profileSetupStartStep = 0;
  avatarCategory = "All";
}

function renderProfileSetup(statusMessage = "") {
  const questions = ["What's your username?", "Choose a profile picture", "Pick your game hashtags", "Choose your platform"];
  const displayStep = profileSetupStep - profileSetupStartStep + 1;
  const totalSteps = questions.length - profileSetupStartStep;
  let questionContent = "";

  if (profileSetupStep === 0) {
    const remainingChanges = profileEditing
      ? Math.max(0, 5 - (profile.nameChangeMonth === currentMonthKey() ? profile.nameChangesUsed : 0))
      : 5;
    questionContent = `
      <label class="wizard-answer-label">What's your username?
        <input name="username" value="${escapeHtml(profileDraft.username)}" minlength="3" maxlength="20" pattern="[A-Za-z0-9_]{3,20}" autocomplete="nickname" required autofocus />
        <span class="field-help">3–20 letters, numbers, or underscores.${profileEditing ? ` ${remainingChanges} name changes remain this month.` : ""}</span>
      </label>
    `;
  } else if (profileSetupStep === 1) {
    questionContent = `
      <fieldset class="profile-choice-group avatar-question">
        <legend>Choose a profile picture</legend>
        <div class="avatar-categories" aria-label="Avatar categories">${renderAvatarCategories()}</div>
        <p class="selected-avatar-note">Selected: <strong>${escapeHtml(profileDraft.avatar || "Choose one")}</strong></p>
        <div class="avatar-grid">${renderAvatarChoices(profileDraft.avatar)}</div>
      </fieldset>
    `;
  } else if (profileSetupStep === 2) {
    questionContent = `
      <fieldset class="profile-choice-group interest-question">
        <legend>Which games do you like?</legend>
        <p class="field-help">Choose at least one. You can update these later.</p>
        <div class="interest-grid">${renderInterestChoices(profileDraft.interests || [])}</div>
      </fieldset>
    `;
  } else {
    questionContent = `
      <fieldset class="profile-choice-group platform-question">
        <legend>Which platform do you play on most?</legend>
        <div class="platform-grid">${renderPlatformChoices(profileDraft.platform)}</div>
      </fieldset>
    `;
  }

  routePage.innerHTML = `
    <div class="wizard-heading">
      <p class="eyebrow">${profileEditing ? "Edit your profile" : "Personalize your Horizon profile"}</p>
      <h1 class="route-title">${questions[profileSetupStep]}</h1>
      <p class="wizard-progress-label">Question ${displayStep} of ${totalSteps}</p>
      <div class="wizard-progress" role="progressbar" aria-valuenow="${displayStep}" aria-valuemin="1" aria-valuemax="${totalSteps}">
        <span style="width:${Math.round(displayStep / totalSteps * 100)}%"></span>
      </div>
    </div>
    <form class="route-card profile-setup-form" id="profileSetupForm">
      ${questionContent}
      <p class="form-status" role="status">${escapeHtml(statusMessage)}</p>
      <div class="form-actions">
        <button class="route-button signup-submit" type="submit">${profileSetupStep === 3 ? (profileEditing ? "Save profile" : "Finish profile") : "Next"} <span aria-hidden="true">→</span></button>
        <button class="route-button secondary-action" type="button" data-wizard-back>${profileSetupStep === profileSetupStartStep && profileEditing ? "Cancel" : "Back"}</button>
      </div>
      <p class="form-note">${profileEditing ? "Your profile changes sync to your Horizon account." : "Buy different games to earn badges. Your first two purchases each unlock a badge."}</p>
    </form>
  `;
}

function renderProfilePage(statusMessage = "") {
  const usedChanges = profile.nameChangeMonth === currentMonthKey() ? profile.nameChangesUsed : 0;
  const remainingChanges = Math.max(0, 5 - usedChanges);
  const avatar = profileAvatars.find(item => item.name === profile.avatar) || profileAvatars[0];
  const badges = profile.badges || [];
  const usedBadges = profile.usedBadges || [];
  const unlockedGames = profile.unlockedGames || [];
  const interests = profile.interests || [];
  const resetDate = nextNameChangeResetDate();
  const nextBadge = profileBadgeRewards[purchasedGameIds.length];

  routePage.innerHTML = `
    <div class="profile-page-heading">
      <div><p class="eyebrow">Your Horizon space</p><h1 class="route-title">Your Profile</h1></div>
      <div class="profile-page-actions">
        <a class="route-button settings-page-link" href="?page=settings">Account Settings</a>
        <a class="route-button settings-page-link" href="?page=studio">Horizon Studio</a>
      </div>
    </div>
    <section class="profile-overview">
      <div class="profile-avatar-wrap">
        <div class="profile-avatar" aria-hidden="true">${avatar.icon}</div>
        <button class="edit-avatar-button" type="button" data-edit-profile="avatar" aria-label="Edit profile picture">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l4.4-.9L19 8.5a2.1 2.1 0 0 0-3-3L5.4 16.1 4 20Z" /></svg>
        </button>
      </div>
      <div class="profile-identity">
        <h2>${escapeHtml(profile.username)}</h2>
        <p>${escapeHtml(profile.platform)} · ${escapeHtml(profile.email)}</p>
        <div class="profile-tags">${interests.map(tag => `<span>#${escapeHtml(tag)}</span>`).join("")}</div>
      </div>
    </section>
    <div class="profile-content-grid">
      <section class="profile-controls route-card" aria-labelledby="profileControlTitle">
        <h2 id="profileControlTitle">Profile settings</h2>
        <p class="name-change-limit">${remainingChanges} of 5 username changes remaining this month. Resets ${resetDate}.</p>
        <button class="route-button" type="button" data-edit-profile="username">Change username</button>
        <button class="route-button edit-profile-button" type="button" data-edit-profile="avatar">Edit avatar, hashtags and platform</button>
        <button class="route-button secondary-action" type="button" data-sign-out>Sign out</button>
        <p class="form-status" role="status">${escapeHtml(statusMessage)}</p>
      </section>
      <section class="profile-badges route-card" aria-labelledby="badgeHeading">
        <h2 id="badgeHeading">Badges &amp; game unlocks</h2>
        <p class="field-help">${purchasedGameIds.length} different game${purchasedGameIds.length === 1 ? "" : "s"} purchased. ${nextBadge ? `Buy another different game to earn ${escapeHtml(nextBadge.badge)}.` : "You have earned all available purchase badges."}</p>
        <div class="badge-list">
          ${badges.map(badge => `
            <article class="badge-card">
              <span class="badge-icon" aria-hidden="true">${badge === "Horizon Pioneer" ? "H" : "P"}</span>
              <div><h3>${escapeHtml(badge)}</h3><p>${badge === "Horizon Pioneer" ? "Earned with your first different game purchase." : "Earned with your second different game purchase."}</p></div>
              <span class="badge-state">${usedBadges.includes(badge) ? "Used" : "Earned"}</span>
            </article>
          `).join("")}
        </div>
        ${profileBadgeRewards.map(reward => {
          const unlocked = unlockedGames.includes(reward.game);
          const canRedeem = badges.includes(reward.badge) && !usedBadges.includes(reward.badge);
          const purchaseMilestone = profileBadgeRewards.findIndex(item => item.badge === reward.badge) + 1;
          const purchasesNeeded = Math.max(0, purchaseMilestone - purchasedGameIds.length);
          return `
            <div class="badge-reward">
              <p class="eyebrow">${escapeHtml(reward.badge)} reward</p>
              <h3>${escapeHtml(reward.game)}</h3>
              <p>${unlocked ? "This game is unlocked in your library." : canRedeem ? `Redeem your ${escapeHtml(reward.badge)} badge to unlock this game.` : `Buy ${purchasesNeeded === 1 ? "one more different game" : `${purchasesNeeded} different games`} to earn this badge.`}</p>
              ${unlocked
                ? '<span class="owned-game-label">Unlocked</span>'
                : canRedeem
                  ? `<button class="route-button" type="button" data-unlock-game="${escapeHtml(reward.game)}" data-unlock-badge="${escapeHtml(reward.badge)}">Unlock with badge</button>`
                  : '<p class="field-help">Earn the required badge to unlock this reward.</p>'}
            </div>
          `;
        }).join("")}
        <a class="route-button library-button" href="?page=collection">View your library <span aria-hidden="true">→</span></a>
      </section>
    </div>
  `;
}

function dealFormatForGame(game) {
  return game.format === "Digital" ? "digital" : "disc";
}

function dealBasePrice(game, format) {
  return format === "digital" ? game.digital : game.price;
}

function formatDealPrice(price) {
  return `$${price.toFixed(2)}`;
}

function salePriceFor(game, discount, format = dealFormatForGame(game)) {
  return Math.round(dealBasePrice(game, format) * (100 - discount)) / 100;
}

function renderDealCards(deals) {
  return deals.map(deal => {
    const game = games.find(item => item.id === deal.gameId);
    if (!game) return "";
    const format = dealFormatForGame(game);
    const originalPrice = dealBasePrice(game, format);
    const salePrice = salePriceFor(game, deal.discount, format);
    const owned = isGameUnlocked(game);
    return `
      <article class="deal-card">
        <a class="deal-card-image" href="?page=game&game=${encodeURIComponent(game.id)}" aria-label="View ${escapeHtml(game.title)}">
          <img src="${game.image}" alt="${escapeHtml(game.title)} game case" />
          <span class="deal-discount">-${deal.discount}%</span>
        </a>
        <div class="deal-card-content">
          <p class="deal-card-genre">${escapeHtml(game.genre)} · ${format === "digital" ? "Digital" : "PS5 Disc"}</p>
          <h3>${escapeHtml(game.title)}</h3>
          <div class="deal-card-price"><del>${formatDealPrice(originalPrice)}</del><strong>${formatDealPrice(salePrice)}</strong></div>
          <button class="deal-add-button" type="button" data-add-deal="${game.id}" data-deal-format="${format}" data-deal-price="${salePrice}" data-deal-label="${deal.discount}% off" ${owned ? "disabled" : ""}>${owned ? "In Library" : "Add to Cart"}</button>
        </div>
      </article>
    `;
  }).join("");
}

function updateDealsCountdown() {
  const timer = routePage.querySelector("[data-deal-countdown]");
  if (!timer) return;
  const now = new Date();
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const secondsLeft = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  timer.textContent = `${hours}:${minutes}:${seconds}`;
}

function renderDealsPage() {
  activeDealCategory = "All Deals";
  const featuredDeals = gameDeals.filter(deal => deal.sale === "Featured");
  const flashDeals = gameDeals.filter(deal => deal.sale === "Flash");
  const weekendDeals = gameDeals.filter(deal => deal.sale === "Weekend");
  const categories = ["All Deals", ...new Set(gameDeals.map(deal => games.find(game => game.id === deal.gameId)?.genre).filter(Boolean))];
  routePage.innerHTML = `
    <div class="deals-page">
      <header class="deals-heading">
        <div class="deals-heading-icon" aria-hidden="true">☆</div>
        <div><h1>Deals</h1><p>Big savings. Better games.</p></div>
        <a href="#popularDeals">View all <span aria-hidden="true">→</span></a>
      </header>
      <section class="deals-hero-banner" aria-label="Featured Horizon sale">
        <div class="deals-banner-copy">
          <p class="eyebrow">Horizon Weekend Sale</p>
          <h2>Level up for less.</h2>
          <p>Save up to 60% on hand-picked adventures, racers, and more.</p>
          <a class="deals-banner-button" href="#popularDeals">Shop deals <span aria-hidden="true">→</span></a>
        </div>
        <div class="deals-banner-orbit" aria-hidden="true"><span>UP TO</span><strong>60%</strong><span>OFF</span></div>
      </section>
      <section class="deals-section" aria-labelledby="featuredDealsTitle">
        <div class="deals-section-heading"><h2 id="featuredDealsTitle">Featured Sales</h2><a href="#popularDeals">Explore sale <span aria-hidden="true">→</span></a></div>
        <div class="deal-grid deal-grid-featured">${renderDealCards(featuredDeals)}</div>
      </section>
      <section class="deals-section flash-deals-section" aria-labelledby="flashDealsTitle">
        <div class="deals-section-heading">
          <div><h2 id="flashDealsTitle">Flash Deals</h2><p>Today's limited-time picks</p></div>
          <div class="deal-countdown-wrap"><span>Ends in</span><strong data-deal-countdown>00:00:00</strong></div>
        </div>
        <div class="deal-grid">${renderDealCards(flashDeals)}</div>
      </section>
      <section class="deals-section" aria-labelledby="weekendDealsTitle">
        <div class="deals-section-heading"><div><h2 id="weekendDealsTitle">Weekend Deals</h2><p>Big worlds. Better prices.</p></div></div>
        <div class="deal-grid">${renderDealCards(weekendDeals)}</div>
      </section>
      <section class="bogo-banner" aria-labelledby="bogoTitle">
        <div><p class="eyebrow">Two-player savings</p><h2 id="bogoTitle">Buy One, Get One 50% Off</h2><p>Pick up Northbound and The Last Harbor together. The second game gets half off.</p></div>
        <button class="deals-banner-button" type="button" data-add-bogo>Add BOGO pair to cart <span aria-hidden="true">→</span></button>
      </section>
      <section class="deals-section" aria-labelledby="dealCategoriesTitle">
        <div class="deals-section-heading"><h2 id="dealCategoriesTitle">Sale Categories</h2></div>
        <div class="deal-category-list" role="group" aria-label="Filter discounted games">
          ${categories.map((category, index) => `<button class="deal-category-filter${index === 0 ? " active" : ""}" type="button" data-deal-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join("")}
        </div>
      </section>
      <section class="deals-section" id="popularDeals" aria-labelledby="popularDealsTitle">
        <div class="deals-section-heading"><div><h2 id="popularDealsTitle">Popular Discounted Games</h2><p>Top picks, marked down for a limited time.</p></div></div>
        <div class="deal-grid deal-grid-popular" id="popularDealsGrid">${renderDealCards(gameDeals)}</div>
      </section>
      <p class="deals-demo-note">Promotional prices are examples. Checkout is processed securely through Stripe.</p>
    </div>
  `;
  updateDealsCountdown();
  window.clearInterval(dealsCountdownInterval);
  dealsCountdownInterval = window.setInterval(updateDealsCountdown, 1000);
}

function renderSettingsTabContent() {
  if (activeSettingsTab === "Account") {
    const avatar = profileAvatars.find(item => item.name === profile.avatar) || profileAvatars[0];
    return `
      <header class="settings-content-heading">
        <h1>Account Settings</h1>
        <p>Manage your account information.</p>
      </header>
      <section class="settings-account-card" aria-label="Account information">
        <div class="settings-avatar-column">
          <div class="settings-avatar" aria-hidden="true">${escapeHtml(avatar.icon)}</div>
          <button class="settings-change-avatar" type="button" data-edit-profile="avatar">Change Avatar</button>
        </div>
        <div class="settings-account-fields">
          <div class="settings-info-row">
            <div><span>Username</span><strong>${escapeHtml(profile.username)}</strong></div>
            <button type="button" data-edit-profile="username">Edit</button>
          </div>
          <div class="settings-info-row">
            <div><span>Email</span><strong>${escapeHtml(profile.email)}</strong></div>
            <button type="button" data-settings-edit-email>Edit</button>
          </div>
          ${settingsEditingEmail ? `
            <form class="settings-email-form" id="emailChangeForm">
              <label for="settingsNewEmail">New email address</label>
              <input id="settingsNewEmail" name="email" type="email" autocomplete="email" required />
              <p class="form-status" role="status"></p>
              <div><button class="route-button" type="submit">Send verification code</button><button class="auth-text-button" type="button" data-cancel-email-edit>Cancel</button></div>
            </form>
          ` : ""}
          <p class="settings-security-note">Email changes require a verification code sent by Horizon.</p>
        </div>
      </section>
    `;
  }

  const content = {
    Privacy: ["Privacy", "Your profile and account details are only shown in your signed-in Horizon session. Public profile sharing is not enabled in this demo."],
    Notifications: ["Notifications", "Horizon email notifications are not enabled. Sign-in codes are only sent when you request them."],
    Payments: ["Payments", "Payments are processed securely by Stripe. Horizon does not store card details."],
    Appearance: ["Appearance", "Horizon currently uses the dark storefront theme."],
    About: ["About Horizon", "Horizon is a gaming storefront prototype with a local demo cart, game library, and player profiles."]
  }[activeSettingsTab];
  return `
    <header class="settings-content-heading"><h1>${escapeHtml(content[0])}</h1><p>${escapeHtml(content[1])}</p></header>
    <section class="settings-placeholder route-card"><p>${escapeHtml(content[1])}</p></section>
  `;
}

function renderAccountSettings() {
  const tabs = [
    { name: "Account", icon: "◉" },
    { name: "Privacy", icon: "♧" },
    { name: "Notifications", icon: "♧" },
    { name: "Payments", icon: "▣" },
    { name: "Appearance", icon: "◐" },
    { name: "About", icon: "ⓘ" }
  ];
  routePage.innerHTML = `
    <div class="settings-layout">
      <aside class="settings-sidebar" aria-label="Settings navigation">
        <nav>
          ${tabs.map(tab => `<button class="settings-tab${activeSettingsTab === tab.name ? " active" : ""}" type="button" data-settings-tab="${escapeHtml(tab.name)}"><span aria-hidden="true">${tab.icon}</span>${escapeHtml(tab.name)}</button>`).join("")}
        </nav>
        <a class="settings-back-link" href="?page=profile">Back to Profile</a>
        <a class="settings-back-link" href="?page=studio">Horizon Studio</a>
        <button class="settings-logout-button" type="button" data-sign-out>Log Out</button>
      </aside>
      <section class="settings-content">${renderSettingsTabContent()}</section>
    </div>
  `;
}

function renderStudioDashboard(statusMessage = "") {
  const sales = [34, 52, 43, 68, 57, 78, 64, 92, 75, 86, 71, 100];
  const downloads = [46, 61, 55, 72, 50, 84, 69, 92, 74, 88, 82, 100];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  routePage.innerHTML = `
    <div class="studio-dashboard">
      <header class="studio-header">
        <div><p class="eyebrow">Horizon Studio · Developer Preview</p><h1>Developer Dashboard</h1><p>Track your games, players, and community.</p></div>
        <button class="studio-upload-button" type="button" data-toggle-studio-upload>＋ Upload Game</button>
      </header>
      <p class="studio-demo-notice">Sample analytics for this prototype. Live sales, revenue, and player data are not connected.</p>
      <p class="form-status" role="status">${escapeHtml(statusMessage)}</p>
      <section class="studio-metric-grid" aria-label="Developer metrics">
        <article class="studio-metric"><span>Total Sales</span><strong>1,248</strong><small>↑ 12.4% this month</small></article>
        <article class="studio-metric"><span>Revenue</span><strong>$24,860</strong><small>↑ 8.2% this month</small></article>
        <article class="studio-metric"><span>Downloads</span><strong>982</strong><small>Across all titles</small></article>
        <article class="studio-metric"><span>Player Count</span><strong>4,672</strong><small>Players this month</small></article>
        <article class="studio-metric"><span>Ratings</span><strong>4.8 <span aria-hidden="true">★</span></strong><small>From 2,104 reviews</small></article>
      </section>
      <section class="studio-analytics-grid" aria-label="Analytics">
        <article class="studio-panel studio-chart-panel">
          <div class="studio-panel-heading"><div><h2>Sales Analytics</h2><p>Units sold · This year</p></div><span class="studio-trend">+12.4%</span></div>
          <div class="studio-bar-chart" role="img" aria-label="Monthly sales chart from January to December">
            ${sales.map((value, index) => `<div class="studio-bar-column"><span class="studio-bar-value">${value * 12}</span><span class="studio-bar" style="height:${value}%"></span><span class="studio-bar-label">${months[index]}</span></div>`).join("")}
          </div>
        </article>
        <article class="studio-panel studio-chart-panel">
          <div class="studio-panel-heading"><div><h2>Downloads</h2><p>Monthly player downloads</p></div><span class="studio-trend">+8.2%</span></div>
          <div class="studio-bar-chart studio-download-chart" role="img" aria-label="Monthly downloads chart from January to December">
            ${downloads.map((value, index) => `<div class="studio-bar-column"><span class="studio-bar-value">${value * 9}</span><span class="studio-bar" style="height:${value}%"></span><span class="studio-bar-label">${months[index]}</span></div>`).join("")}
          </div>
        </article>
      </section>
      <section class="studio-lower-grid">
        <article class="studio-panel studio-messages">
          <div class="studio-panel-heading"><div><h2>Messages</h2><p>Recent developer inbox</p></div><span class="studio-link-button">View all</span></div>
          <div class="studio-message-row"><span class="studio-message-avatar">M</span><div><strong>Morgan Lee</strong><p>Question about the latest update</p></div><time>2h</time></div>
          <div class="studio-message-row"><span class="studio-message-avatar">J</span><div><strong>Jamie Rivera</strong><p>Feature suggestion for co-op</p></div><time>1d</time></div>
          <div class="studio-message-row"><span class="studio-message-avatar">A</span><div><strong>Alex Chen</strong><p>Thanks for the new content!</p></div><time>2d</time></div>
        </article>
        <article class="studio-panel studio-reviews">
          <div class="studio-panel-heading"><div><h2>Recent Reviews</h2><p>Latest player feedback</p></div><span class="studio-link-button">View all</span></div>
          <div class="studio-review-row"><div><strong>Northbound</strong><span>★★★★★</span></div><p>“A beautiful world with a thoughtful story.”</p><small>— Taylor · 3 hours ago</small></div>
          <div class="studio-review-row"><div><strong>The Last Harbor</strong><span>★★★★☆</span></div><p>“The atmosphere kept me playing all weekend.”</p><small>— Casey · Yesterday</small></div>
        </article>
      </section>
      <section class="studio-panel studio-upload-panel${studioUploadOpen ? " open" : ""}" id="studioUploadPanel" ${studioUploadOpen ? "" : "hidden"}>
        <div class="studio-panel-heading"><div><h2>Upload a Game</h2><p>Create a local draft for this prototype.</p></div><button type="button" class="studio-link-button" data-toggle-studio-upload>Close</button></div>
        <form id="studioUploadForm" class="studio-upload-form">
          <label>Game title<input name="title" maxlength="80" required /></label>
          <label>Description<textarea name="description" rows="3" maxlength="400" required></textarea></label>
          <label>Cover image<input name="cover" type="file" accept="image/*" /></label>
          <p class="form-status" role="status"></p>
          <button class="studio-upload-button" type="submit">Save Draft</button>
        </form>
        <div class="studio-draft-list" aria-live="polite">
          ${studioDrafts.map(draft => `<p><strong>${escapeHtml(draft.title)}</strong> · Draft${draft.cover ? ` · ${escapeHtml(draft.cover)}` : ""}</p>`).join("")}
        </div>
        <p class="studio-demo-notice">Draft details are held in memory only. Publishing games requires a connected developer backend.</p>
      </section>
    </div>
  `;
}

function collectionDownloadAction(game) {
 if (!digitalGameIds.includes(game.id)) {
   return purchasedGameIds.includes(game.id)
     ? '<span class="library-format-label">Physical disc edition</span>'
     : '<span class="library-format-label">Reward unlocked</span>';
 }
 const state = downloadStates.find(item => item.gameId === game.id);
 const label = state && state.status === "downloading"
   ? `Downloading ${Number(state.progress || 0)}%`
   : state && state.status === "ready"
     ? "Download again"
     : state && state.status === "paused"
       ? "Resume download"
       : "Download";
 const disabled = !authSessionReady || state && state.status === "downloading";
 return `<button class="library-download-button" type="button" data-download-game="${escapeHtml(game.id)}" ${disabled ? "disabled" : ""}>${authSessionReady ? label : "Checking account…"}</button>`;
}

function renderRoute() {
  const page = new URLSearchParams(location.search).get("page") || "home";
  const isHome = page === "home";
  if (page !== "deals") window.clearInterval(dealsCountdownInterval);
  const homeGames = page === "home" && location.hash === "#games";
  document.querySelectorAll(".nav-links a").forEach(link => {
    const label = link.textContent.trim();
    const active = page === "home"
      ? (homeGames ? label === "Games" : label === "Home")
      : page === "categories"
        ? label === "Consoles"
        : page === "collection"
          ? label === "Merch"
          : false;
    link.classList.toggle("active", active);
  });
  updateAccountLink();
  routePage.classList.toggle("game-detail-route", page === "game");
  document.querySelectorAll(".home-section").forEach(section => { section.hidden = !isHome; });
  document.querySelector("footer").hidden = !isHome;
  routePage.hidden = isHome;

  if (isHome) {
    routePage.innerHTML = "";
    renderGames();
    renderHomeCollectionPreview();
    return;
  }

  if (page === "cart") {
    routePage.innerHTML = "";
  } else if (page === "payment-success") {
    renderPaymentSuccess();
  } else if (page === "order-confirmation") {
    renderOrderConfirmation(new URLSearchParams(location.search).get("order"));
  } else if (page === "deals") {
    routePage.classList.remove("game-detail-route");
    renderDealsPage();
  } else if (page === "game") {
    const gameId = new URLSearchParams(location.search).get("game");
    const game = games.find(candidate => candidate.id === gameId);
    if (game) {
      renderGameDetail(game);
    } else {
      routePage.innerHTML = `
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="?page=home">Home</a><span aria-hidden="true">›</span><span aria-current="page">Game not found</span></nav>
        <div class="empty-state"><p>That game could not be found.</p><a class="route-button" href="?page=home#games">Browse games</a></div>
      `;
    }
  } else if (page === "signup") {
    if (profile) {
      navigateTo("profile", true);
      return;
    }
    renderSignupPage();
  } else if (page === "login") {
    if (profile) {
      navigateTo("profile", true);
      return;
    }
    renderLoginPage();
  } else if (page === "email-code") {
    if (!authPendingId || !authPendingEmail || !["signup", "login", "email-change"].includes(authPendingIntent)) {
      navigateTo("login", true);
      return;
    }
    renderEmailCodePage();
  } else if (page === "profile-setup") {
    if (!authSession || !profileDraft || (!signupDraft && !profileEditing)) {
      navigateTo(profile ? "profile" : "login", true);
      return;
    }
    renderProfileSetup();
  } else if (page === "profile") {
    if (!profile) {
      if (authSession) {
        startProfileSetup(authSession.user);
        navigateTo("profile-setup", true);
      } else {
        navigateTo("login", true);
      }
      return;
    }
    renderProfilePage();
  } else if (page === "settings") {
    if (!profile) {
      navigateTo("login", true);
      return;
    }
    renderAccountSettings();
  } else if (page === "studio") {
    if (!profile) {
      navigateTo("login", true);
      return;
    }
    renderStudioDashboard();
  } else if (page === "categories") {
    const categories = [...new Set(games.map(game => game.genre))];
    routePage.innerHTML = `
      <h1 class="route-title">Browse by Category</h1>
      <p class="route-subtitle">Choose a genre to explore matching games.</p>
      <div class="category-links">${categories.map(category => `
        <a class="category-link" href="?page=home" data-genre="${category}">${category}<span aria-hidden="true">→</span></a>
      `).join("")}</div>
    `;
  } else if (page === "collection") {
    const ownedGames = getOwnedGames();
    routePage.innerHTML = `
      <header class="collection-page-heading">
        <div><p class="eyebrow">Your Horizon library</p><h1 class="route-title">Your Collection</h1><p>${ownedGames.length} game${ownedGames.length === 1 ? "" : "s"} in your collection</p></div>
        <a class="route-button" href="?page=home#games">Browse Games <span aria-hidden="true">→</span></a>
      </header>
      ${digitalGameIds.length ? '<p class="library-download-note">Digital downloads are simulated in this storefront preview; game installers are not hosted here.</p>' : ""}
      ${ownedGames.length
        ? `<div class="collection-library-grid">${ownedGames.map(game => `
            <article class="collection-game-card">
              <a class="collection-game-art" href="?page=game&game=${encodeURIComponent(game.id)}" aria-label="View ${escapeHtml(game.title)}">
                <img src="${game.image}" alt="${escapeHtml(game.title)} game case" />
                <span>${purchasedGameIds.includes(game.id) ? "Purchased" : "Badge unlocked"}</span>
              </a>
              <div class="collection-game-info">
                <h2>${escapeHtml(game.title)}</h2><p>${escapeHtml(game.genre)} · PlayStation 5</p>
                ${collectionDownloadAction(game)}
              </div>
            </article>
          `).join("")}</div>`
        : `<div class="empty-state">
            <p>Your game library is ready for your next favorite.</p>
            <a class="route-button" href="?page=home#games">Explore games</a>
          </div>`}
    `;
  } else {
    navigateTo("home", true);
    return;
  }

  if (page === "cart") renderCartPage();
}

function navigateTo(page, replace = false) {
  const url = new URL(location.href);
  url.searchParams.delete("game");
  if (page === "home") url.searchParams.delete("page");
  else url.searchParams.set("page", page);
  url.hash = "";
  history[replace ? "replaceState" : "pushState"]({ page }, "", url);
  renderRoute();
  window.scrollTo(0, 0);
}

function navigateToGame(game, replace = false) {
  const url = new URL(location.href);
  url.searchParams.set("page", "game");
  url.searchParams.set("game", game.id);
  url.hash = "";
  history[replace ? "replaceState" : "pushState"]({ page: "game", gameId: game.id }, "", url);
  renderRoute();
  window.scrollTo(0, 0);
}

function handlePageLink(event) {
  const link = event.target.closest('a[href^="?page="]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();

  const url = new URL(link.href);
  const page = url.searchParams.get("page") || "home";
  if (page === "game") {
    const game = games.find(candidate => candidate.id === url.searchParams.get("game"));
    if (game) navigateToGame(game);
    return;
  }
  if (link.dataset.genre) {
    activeCategory = link.dataset.genre;
    searchQuery = "";
    searchInput.value = "";
  }
  navigateTo(page);
  if (page === "home" && (link.hash === "#games" || link.dataset.genre)) {
    document.getElementById("games").scrollIntoView();
  }
}

function addSelectedGame(format) {
  if (!selectedGame) return;
  closeModal();
  addToCart(selectedGame, format);
}

function renderSearchResults() {
  activeCategory = "";
  renderGames();
}

document.addEventListener("click", handlePageLink);
window.addEventListener("popstate", renderRoute);
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderGames();
  });
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  activeCategory = "";
  if (new URLSearchParams(location.search).get("page") !== null) navigateTo("home", true);
  renderSearchResults();
});

grid.addEventListener("click", event => {
  const card = event.target.closest(".game-card");
  if (!card) return;
  hideGameTrailerPreview();
  const game = games[Number(card.dataset.index)];
  if (event.target.closest(".buy-now")) {
    if (!isGameUnlocked(game)) addToCart(game);
    return;
  }
  navigateToGame(game);
});

grid.addEventListener("pointerover", event => {
  const card = event.target.closest(".game-card");
  if (card && !card.contains(event.relatedTarget)) scheduleGameTrailerPreview(card);
});

grid.addEventListener("pointerout", event => {
  const card = event.target.closest(".game-card");
  if (!card || card.contains(event.relatedTarget) || gameTrailerPreview.contains(event.relatedTarget)) return;
  if (gameTrailerCard === card) hideGameTrailerPreview();
});

grid.addEventListener("focusin", event => {
  const card = event.target.closest(".game-card");
  if (card) scheduleGameTrailerPreview(card);
});

grid.addEventListener("focusout", event => {
  const card = event.target.closest(".game-card");
  if (card && !card.contains(event.relatedTarget) && gameTrailerCard === card) hideGameTrailerPreview();
});

gameTrailerPreview.addEventListener("pointerleave", hideGameTrailerPreview);
window.addEventListener("scroll", hideGameTrailerPreview, { passive: true });
window.addEventListener("resize", hideGameTrailerPreview);

grid.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (event.target.closest("button")) return;
  const card = event.target.closest(".game-card");
  if (!card) return;
  event.preventDefault();
  const game = games[Number(card.dataset.index)];
  navigateToGame(game);
});

routePage.addEventListener("click", event => {
  if (event.target.closest("[data-viewer-close]") || event.target.id === "detailMediaViewer") {
    closeGameDetailViewer();
    return;
  }

  const viewerStep = event.target.closest("[data-viewer-step]");
  if (viewerStep) {
    renderGameDetailMedia(activeGameDetailMediaIndex + Number(viewerStep.dataset.viewerStep));
    return;
  }

  if (event.target.closest("[data-open-media]")) {
    openGameDetailViewer();
    return;
  }

  if (event.target.closest("[data-toggle-studio-upload]")) {
    studioUploadOpen = !studioUploadOpen;
    renderStudioDashboard();
    return;
  }

  const dealCategoryButton = event.target.closest("[data-deal-category]");
  if (dealCategoryButton) {
    activeDealCategory = dealCategoryButton.dataset.dealCategory;
    routePage.querySelectorAll(".deal-category-filter").forEach(button => {
      button.classList.toggle("active", button === dealCategoryButton);
    });
    const filteredDeals = activeDealCategory === "All Deals"
      ? gameDeals
      : gameDeals.filter(deal => games.find(game => game.id === deal.gameId)?.genre === activeDealCategory);
    const dealsGrid = routePage.querySelector("#popularDealsGrid");
    if (dealsGrid) dealsGrid.innerHTML = renderDealCards(filteredDeals);
    return;
  }

  const dealButton = event.target.closest("[data-add-deal]");
  if (dealButton) {
    const game = games.find(item => item.id === dealButton.dataset.addDeal);
    if (game) {
      addToCart(
        game,
        dealButton.dataset.dealFormat,
        Number(dealButton.dataset.dealPrice),
        dealButton.dataset.dealLabel
      );
    }
    return;
  }

  if (event.target.closest("[data-add-bogo]")) {
    const firstGame = games.find(game => game.id === "northbound");
    const secondGame = games.find(game => game.id === "the-last-harbor");
    if (firstGame && secondGame) {
      const firstFormat = dealFormatForGame(firstGame);
      const secondFormat = dealFormatForGame(secondGame);
      addToCart(firstGame, firstFormat);
      addToCart(secondGame, secondFormat, salePriceFor(secondGame, 50, secondFormat), "BOGO 50% off");
    }
    return;
  }

  const completePurchaseButton = event.target.closest("[data-complete-purchase]");
  if (completePurchaseButton) {
    completeCheckoutPurchase();
    return;
  }

  const galleryThumbnail = event.target.closest("[data-gallery-index]");
  if (galleryThumbnail) {
    renderGameDetailMedia(Number(galleryThumbnail.dataset.galleryIndex));
    return;
  }

  const galleryStep = event.target.closest("[data-gallery-step]");
  if (galleryStep) {
    renderGameDetailMedia(activeGameDetailMediaIndex + Number(galleryStep.dataset.galleryStep));
    return;
  }

  const detailBuyButton = event.target.closest("[data-detail-buy]");
  if (detailBuyButton && activeGameDetail) {
    addToCart(activeGameDetail, detailBuyButton.dataset.detailBuy);
    return;
  }

  const downloadButton = event.target.closest("[data-download-game]");
  if (downloadButton) {
    if (!authSession) {
      const game = games.find(candidate => candidate.id === downloadButton.dataset.downloadGame);
      openSignupDownloadDialog(game);
      return;
    }
    if (!startGameDownload(downloadButton.dataset.downloadGame)) {
      showNotificationToast({
        title: "Download unavailable",
        message: "The download could not be started. Check browser storage and try again."
      });
    }
    return;
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cartItems.splice(Number(removeButton.dataset.remove), 1);
    updateCartCount();
    renderCartPage();
    return;
  }

  if (event.target.closest("[data-resend-code]")) {
    const status = routePage.querySelector("#emailCodeForm .form-status");
    if (!status || !authPendingId) return;
    status.textContent = "Requesting a new code…";
    requestPendingEmailCode()
      .then(challenge => {
        setPendingChallenge(challenge, authPendingIntent);
        status.textContent = "A new code has been sent.";
        startResendCountdown(authResendAfter);
      })
      .catch(error => {
        console.error("Could not resend a Horizon email code.", error);
        status.textContent = error.message || "We couldn't send another code yet. Please try again later.";
      });
    return;
  }

  if (event.target.closest("[data-cancel-code]")) {
    const returnPage = authPendingIntent === "signup" ? "signup" : authPendingIntent === "email-change" ? "settings" : "login";
    window.clearInterval(authCountdownInterval);
    authPendingId = "";
    authPendingIntent = "";
    authPendingEmail = "";
    authCodeNotice = "";
    settingsEditingEmail = false;
    const url = new URL(location.href);
    url.searchParams.delete("pending");
    history.replaceState({}, "", url);
    navigateTo(returnPage);
    return;
  }

  if (event.target.closest("[data-sign-out]")) {
    signOut();
    return;
  }

  const settingsTabButton = event.target.closest("[data-settings-tab]");
  if (settingsTabButton && profile) {
    activeSettingsTab = settingsTabButton.dataset.settingsTab;
    settingsEditingEmail = false;
    renderAccountSettings();
    return;
  }

  if (event.target.closest("[data-settings-edit-email]")) {
    settingsEditingEmail = true;
    renderAccountSettings();
    routePage.querySelector("#settingsNewEmail").focus();
    return;
  }

  if (event.target.closest("[data-cancel-email-edit]")) {
    settingsEditingEmail = false;
    renderAccountSettings();
    return;
  }

  if (event.target.closest("[data-signup-back]")) {
    navigateTo("signup");
    return;
  }

  const avatarFilter = event.target.closest("[data-avatar-filter]");
  if (avatarFilter) {
    avatarCategory = avatarFilter.dataset.avatarFilter;
    renderProfileSetup();
    return;
  }

  const editProfileButton = event.target.closest("[data-edit-profile]");
  if (editProfileButton && profile) {
    profileDraft = {
      username: profile.username,
      avatar: profile.avatar,
      interests: [...(profile.interests || [])],
      platform: profile.platform
    };
    profileEditing = true;
    profileSetupStartStep = editProfileButton.dataset.editProfile === "username" ? 0 : 1;
    profileSetupStep = profileSetupStartStep;
    avatarCategory = "All";
    navigateTo("profile-setup");
    return;
  }

  if (event.target.closest("[data-wizard-back]")) {
    if (profileSetupStep > profileSetupStartStep) {
      profileSetupStep -= 1;
      renderProfileSetup();
    } else if (profileEditing) {
      profileDraft = null;
      profileEditing = false;
      navigateTo("profile");
    } else {
      profileDraft = null;
      navigateTo("signup");
    }
    return;
  }

  const unlockButton = event.target.closest("[data-unlock-game]");
  if (unlockButton && profile) {
    const gameTitle = unlockButton.dataset.unlockGame;
    const badgeName = unlockButton.dataset.unlockBadge;
    const reward = profileBadgeRewards.find(item => item.game === gameTitle && item.badge === badgeName);
    const badges = profile.badges || [];
    const usedBadges = profile.usedBadges || [];
    if (!reward || !badges.includes(badgeName) || usedBadges.includes(badgeName)) return;

    const previousProfile = profile;
    profile = {
      ...profile,
      usedBadges: [...usedBadges, badgeName],
      unlockedGames: [...(profile.unlockedGames || []), gameTitle]
    };
    if (!saveProfile()) {
      profile = previousProfile;
      renderProfilePage("Your reward couldn't be saved on this device. Please try again.");
      return;
    }
    renderProfilePage(`${gameTitle} is unlocked with your ${badgeName} badge and added to your library.`);
    renderGames();
  }
});

routePage.addEventListener("change", event => {
  if (!profileDraft) return;
  const input = event.target;
  if (input.name === "avatar" && input.checked) profileDraft.avatar = input.value;
  if (input.name === "platform" && input.checked) profileDraft.platform = input.value;
  if (input.name === "interests") {
    profileDraft.interests = [...routePage.querySelectorAll('input[name="interests"]:checked')].map(item => item.value);
  }
});

routePage.addEventListener("input", event => {
  if (event.target.classList.contains("auth-code-input")) {
    const inputs = [...routePage.querySelectorAll("[data-code-digit]")];
    const currentIndex = inputs.indexOf(event.target);
    const digits = event.target.value.replace(/\D/g, "");
    if (digits.length > 1) {
      digits.slice(0, inputs.length - currentIndex).split("").forEach((digit, offset) => {
        inputs[currentIndex + offset].value = digit;
      });
      inputs[Math.min(currentIndex + digits.length, inputs.length) - 1].focus();
      return;
    }
    event.target.value = digits.slice(0, 1);
    if (event.target.value && inputs[currentIndex + 1]) inputs[currentIndex + 1].focus();
  }
});

routePage.addEventListener("keydown", event => {
  if (event.key !== "Backspace" || !event.target.matches("[data-code-digit]")) return;
  const inputs = [...routePage.querySelectorAll("[data-code-digit]")];
  const currentIndex = inputs.indexOf(event.target);
  if (!event.target.value && inputs[currentIndex - 1]) inputs[currentIndex - 1].focus();
});

routePage.addEventListener("submit", async event => {
  const form = event.target;
  if (form.id === "studioUploadForm") {
    event.preventDefault();
    const values = new FormData(form);
    const title = String(values.get("title") || "").trim();
    const description = String(values.get("description") || "").trim();
    const coverFile = values.get("cover");
    studioDrafts.unshift({ title, description, cover: coverFile && coverFile.size ? coverFile.name : "" });
    studioUploadOpen = true;
    renderStudioDashboard(`${title} was saved as a local draft.`);
    return;
  }

  if (form.id === "gameReviewForm") {
    event.preventDefault();
    if (!activeGameDetail) return;
    const values = new FormData(form);
    const rating = Number(values.get("rating"));
    const text = String(values.get("review") || "").trim();
    const status = form.querySelector(".detail-review-status");
    if (!text) {
      status.textContent = "Write a few words before posting your review.";
      form.querySelector("#gameReviewText").focus();
      return;
    }

    try {
      const savedReviews = JSON.parse(localStorage.getItem(gameReviewsStorageKey) || "{}");
      const gameReviews = Array.isArray(savedReviews[activeGameDetail.id]) ? savedReviews[activeGameDetail.id] : [];
      savedReviews[activeGameDetail.id] = [
        ...gameReviews,
        {
          author: profile ? profile.username : "Player",
          rating,
          text,
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(gameReviewsStorageKey, JSON.stringify(savedReviews));
      renderGameDetail(activeGameDetail, "Your review was posted.");
    } catch (error) {
      console.error("Could not save the Horizon game review.", error);
      status.textContent = "Your review couldn't be saved on this device. Please try again.";
    }
    return;
  }

  if (!["signupForm", "loginForm", "emailCodeForm", "emailChangeForm", "profileSetupForm"].includes(form.id)) return;
  event.preventDefault();

  const values = new FormData(form);
  const status = form.querySelector(".form-status");

  if (form.id === "signupForm") {
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim().toLowerCase();
    const password = String(values.get("password") || "");
    try {
      const challenge = await requestEmailCode(email, "signup", name, password);
      navigateToEmailCode(challenge, "signup");
    } catch (error) {
      console.error("Could not request a Horizon sign-up code.", error);
      status.textContent = error.message || "We couldn't send a code. Please try again.";
    }
    return;
  }

  if (form.id === "loginForm") {
    const email = String(values.get("email") || "").trim().toLowerCase();
    const password = String(values.get("password") || "");
    try {
      const challenge = await requestEmailCode(email, "login", "", password);
      navigateToEmailCode(challenge, "login");
    } catch (error) {
      console.error("Could not request a Horizon sign-in code.", error);
      status.textContent = error.message || "We couldn't send a code. Please try again.";
    }
    return;
  }

  if (form.id === "emailChangeForm") {
    const email = String(values.get("email") || "").trim().toLowerCase();
    if (email === String(profile.email || "").toLowerCase()) {
      status.textContent = "Enter a different email address.";
      return;
    }
    try {
      const challenge = await authRequest("/api/account/email/code", { method: "POST", body: { email } });
      navigateToEmailCode(challenge, "email-change");
    } catch (error) {
      console.error("Could not request an email change for Horizon.", error);
      status.textContent = error.message || "We couldn't start the email change. Please try again.";
    }
    return;
  }

  if (form.id === "emailCodeForm") {
    const code = [...routePage.querySelectorAll("[data-code-digit]")].map(input => input.value).join("");
    try {
      const verifiedIntent = authPendingIntent;
      const user = await verifyEmailCode(authPendingId, code);
      profile = profileFromAuthUser(user);
      if (verifiedIntent === "email-change" && profile) {
        profile.email = user.email;
        if (!saveProfile()) throw new Error("The new email is verified, but your profile couldn't be saved on this device.");
        await saveProfileToAuth();
      }
      window.clearInterval(authCountdownInterval);
      authPendingId = "";
      authPendingIntent = "";
      authPendingEmail = "";
      authCodeNotice = "";
      const verifiedUrl = new URL(location.href);
      verifiedUrl.searchParams.delete("pending");
      history.replaceState({}, "", verifiedUrl);
      if (profile) {
        saveProfile();
        profileDraft = null;
        signupDraft = null;
        updateAccountLink();
        if (verifiedIntent === "email-change") {
          settingsEditingEmail = false;
          activeSettingsTab = "Account";
          navigateTo("settings");
        } else {
          navigateTo("profile");
        }
      } else {
        startProfileSetup(user);
        updateAccountLink();
        navigateTo("profile-setup");
      }
    } catch (error) {
      console.error("Could not verify the Horizon email code.", error);
      status.textContent = error.message || "That code couldn't be verified. Check it and try again.";
    }
    return;
  }

  if (form.id === "profileSetupForm") {
    if (profileSetupStep === 0) {
      const username = values.get("username").trim();
      const month = currentMonthKey();
      const usedChanges = profile && profile.nameChangeMonth === month ? profile.nameChangesUsed : 0;
      if (profileEditing && username !== profile.username && usedChanges >= 5) {
        status.textContent = `You've used all 5 username changes this month. You can change it again after ${nextNameChangeResetDate()}.`;
        return;
      }
      profileDraft.username = username;
    } else if (profileSetupStep === 1) {
      const avatar = values.get("avatar");
      if (avatar) profileDraft.avatar = avatar;
      if (!profileDraft.avatar) {
        status.textContent = "Choose a profile picture to continue.";
        return;
      }
    } else if (profileSetupStep === 2) {
      const interests = values.getAll("interests");
      if (!interests.length) {
        status.textContent = "Choose at least one game hashtag to continue.";
        return;
      }
      profileDraft.interests = interests;
    } else {
      profileDraft.platform = values.get("platform");
    }

    if (profileSetupStep < 3) {
      profileSetupStep += 1;
      renderProfileSetup();
      return;
    }

    const previousProfile = profile;
    if (profileEditing) {
      const month = currentMonthKey();
      const usedChanges = profile.nameChangeMonth === month ? profile.nameChangesUsed : 0;
      const usernameChanged = profileDraft.username !== profile.username;
      profile = {
        ...profile,
        ...profileDraft,
        nameChangeMonth: month,
        nameChangesUsed: usedChanges + (usernameChanged ? 1 : 0)
      };
    } else {
      profile = {
        ...profileDraft,
        accountName: signupDraft.name,
        email: signupDraft.email,
        purchasedGameIds: [...purchasedGameIds],
        badges: badgesForPurchases(purchasedGameIds),
        usedBadges: [],
        unlockedGames: titlesForPurchases(purchasedGameIds),
        nameChangeMonth: currentMonthKey(),
        nameChangesUsed: 0
      };
    }
    if (!saveProfile()) {
      profile = previousProfile;
      status.textContent = "Your profile couldn't be saved on this device. Check browser storage and try again.";
      return;
    }
    try {
      await saveProfileToAuth();
    } catch (error) {
      console.error("Could not sync the Horizon profile to the signed-in account.", error);
      status.textContent = `Your profile is saved on this device, but account sync failed: ${error.message || "please try again."}`;
      return;
    }
    signupDraft = null;
    profileDraft = null;
    profileEditing = false;
    updateAccountLink();
    navigateTo("profile");
    return;
  }
});

document.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!closeGameDetailViewer()) closeModal();
    return;
  }
  const viewer = routePage.querySelector("#detailMediaViewer");
  if (!viewer || viewer.hidden) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    renderGameDetailMedia(activeGameDetailMediaIndex + (event.key === "ArrowRight" ? 1 : -1));
  }
});
document.getElementById("buyPhysical").addEventListener("click", () => addSelectedGame("disc"));
document.getElementById("buyDigital").addEventListener("click", () => addSelectedGame("digital"));

document.querySelectorAll(".brand-logo video").forEach(video => {
  const logo = video.closest(".brand-logo");
  const fallbackTimer = window.setTimeout(() => {
    if (video.paused) logo.classList.add("logo-spin-fallback");
  }, 1500);
  video.addEventListener("error", () => {
    window.clearTimeout(fallbackTimer);
    logo.classList.add("logo-spin-fallback");
  });
  video.addEventListener("playing", () => {
    window.clearTimeout(fallbackTimer);
    logo.classList.remove("logo-spin-fallback");
  });
  video.addEventListener("ended", () => {
    video.currentTime = video.duration > 26 ? 26 : 0;
    const playback = video.play();
    if (playback) playback.catch(() => logo.classList.add("logo-spin-fallback"));
  });
});

const heroCaseButton = document.querySelector(".hero-case-toggle");
heroCaseButton.addEventListener("click", () => {
  const game = games.find(candidate => candidate.id === "grand-theft-auto-vi");
  if (game) navigateToGame(game);
});

renderGames();
updateNotificationBell();
const initialPage = new URLSearchParams(location.search).get("page") || "home";
const initialPendingId = new URLSearchParams(location.search).get("pending");
if (initialPage === "email-code" && initialPendingId) {
  document.querySelectorAll(".home-section").forEach(section => { section.hidden = true; });
  document.querySelector("footer").hidden = true;
  routePage.hidden = false;
  routePage.innerHTML = '<p class="auth-loading" role="status">Loading your verification…</p>';
  restorePendingChallenge(initialPendingId);
} else if (location.protocol !== "file:" && ["profile", "profile-setup", "settings", "studio"].includes(initialPage)) {
  document.querySelectorAll(".home-section").forEach(section => { section.hidden = true; });
  document.querySelector("footer").hidden = true;
  routePage.hidden = false;
  routePage.innerHTML = '<p class="auth-loading" role="status">Checking your sign-in…</p>';
  restoreAuthSession();
} else {
  renderRoute();
  if (location.protocol !== "file:") restoreAuthSession();
}
