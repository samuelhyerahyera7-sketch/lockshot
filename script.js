const topbar = document.querySelector(".topbar");
const brandLogo = document.querySelector(".topbar .brand");
const drawer = document.querySelector("[data-cart-drawer]");
const scrim = document.querySelector("[data-scrim]");
const openCartButton = document.querySelector("[data-open-cart]");
const closeCartButton = document.querySelector("[data-close-cart]");
const cartCount = document.querySelector("[data-cart-count]");
const slipPrice = document.querySelector("[data-slip-price]");
const slipName = document.querySelector("[data-slip-name]");
const slipQty = document.querySelector("[data-slip-qty]");
const confirmAdd = document.querySelector("[data-confirm-add]");
const checkoutItems = document.querySelector("[data-checkout-items]");
const checkoutDetail = document.querySelector("[data-checkout-detail]");
const checkoutTotal = document.querySelector("[data-checkout-total]");
const checkoutStatus = document.querySelector("[data-checkout-status]");
const checkoutSection = document.querySelector("#checkout");
const gameSection = document.querySelector("#game");
const startGameButton = document.querySelector("[data-start-game]");
const loginButton = document.querySelector(".login-button");
const accountState = document.querySelector("[data-account-state]");
const accountDetail = document.querySelector("[data-account-detail]");
const authMessage = document.querySelector("[data-auth-message]");
const signOutButton = document.querySelector("[data-sign-out]");
const gameStatus = document.querySelector("[data-game-status]");
const gameNote = document.querySelector("[data-game-note]");
const spotBoard = document.querySelector("[data-spot-board]");
const spotMarker = document.querySelector("[data-spot-marker]");
const attemptsLeft = document.querySelector("[data-attempts-left]");
const currentScoreLabel = document.querySelector("[data-current-score]");
const playerHighScoreLabel = document.querySelector("[data-player-high-score]");
const submitSpotButton = document.querySelector("[data-submit-spot]");
const penaltyBoard = document.querySelector("[data-penalty-board]");
const penaltyBall = document.querySelector("[data-penalty-ball]");
const penaltyTap = document.querySelector("[data-penalty-tap]");
const tapPop = document.querySelector("[data-tap-pop]");
const penaltyNote = document.querySelector("[data-penalty-note]");
const penaltyAttemptsLeft = document.querySelector("[data-penalty-attempts-left]");
const penaltyShotCount = document.querySelector("[data-penalty-shot-count]");
const penaltyCurrentScoreLabel = document.querySelector("[data-penalty-current-score]");
const penaltyHighScoreLabel = document.querySelector("[data-penalty-high-score]");
const resetPenaltyButton = document.querySelector("[data-reset-penalty]");
const penaltyStartScreen = document.querySelector("[data-penalty-start-screen]");
const penaltyEndScreen = document.querySelector("[data-penalty-end-screen]");
const startPenaltyButton = document.querySelector("[data-start-penalty]");
const buyMoreTriesButton = document.querySelector("[data-buy-more-tries]");
const penaltyFinalScore = document.querySelector("[data-penalty-final-score]");
const gearBoard = document.querySelector("[data-gear-board]");
const gearNeedle = document.querySelector("[data-gear-needle]");
const gearRpm = document.querySelector("[data-gear-rpm]");
const gearPop = document.querySelector("[data-gear-pop]");
const gearNote = document.querySelector("[data-gear-note]");
const gearRoundsLeft = document.querySelector("[data-gear-rounds-left]");
const gearShiftCount = document.querySelector("[data-gear-shift-count]");
const gearScoreLabel = document.querySelector("[data-gear-score]");
const gearHighScoreLabel = document.querySelector("[data-gear-high-score]");
const gearStartScreen = document.querySelector("[data-gear-start-screen]");
const gearEndScreen = document.querySelector("[data-gear-end-screen]");
const startGearButton = document.querySelector("[data-start-gear]");
const gearTapButton = document.querySelector("[data-gear-tap]");
const buyMoreGearButton = document.querySelector("[data-buy-more-gear]");
const gearFinalScore = document.querySelector("[data-gear-final-score]");
const driftBoard = document.querySelector("[data-drift-board]");
const playerLine = document.querySelector("[data-player-line]");
const driftPop = document.querySelector("[data-drift-pop]");
const driftNote = document.querySelector("[data-drift-note]");
const driftRoundsLeft = document.querySelector("[data-drift-rounds-left]");
const driftScoreLabel = document.querySelector("[data-drift-score]");
const driftHighScoreLabel = document.querySelector("[data-drift-high-score]");
const driftStartScreen = document.querySelector("[data-drift-start-screen]");
const driftEndScreen = document.querySelector("[data-drift-end-screen]");
const startDriftButton = document.querySelector("[data-start-drift]");
const submitDriftButton = document.querySelector("[data-submit-drift]");
const buyMoreDriftButton = document.querySelector("[data-buy-more-drift]");
const driftFinalScore = document.querySelector("[data-drift-final-score]");
const menuOverlay = document.querySelector("[data-menu-overlay]");
const openMenuButton = document.querySelector("[data-open-menu]");
const closeMenuButton = document.querySelector("[data-close-menu]");
const countdownFields = {
  days: document.querySelector("[data-days]"),
  hours: document.querySelector("[data-hours]"),
  minutes: document.querySelector("[data-minutes]"),
  seconds: document.querySelector("[data-seconds]")
};
const pageRoutes = {
  top: ".hero",
  competitions: "#competitions",
  winners: "#winners",
  how: "#how",
  rewards: "#rewards",
  faqs: "#faqs",
  account: "#account",
  checkout: "#checkout",
  game: "#game"
};

const cart = new Map();
let selectedPrize = { name: "BMW M340i", price: 96.6, qty: 1 };
let currentUser = getCurrentUser();
let logoTopReady = false;
let logoScrollTimer = null;
let paidAttempts = 0;
let markerPosition = null;
let currentScore = null;
let playerHighScore = getPlayerHighScore();
let activeGame = "penalty";
let penaltyScore = null;
let penaltyHighScore = getPenaltyHighScore();
let penaltyBallPosition = { x: 50, y: 38 };
let penaltyVelocity = { x: 1.35, y: 1.08 };
let penaltyAnimation = null;
let penaltyShotNumber = 1;
let penaltyRoundScore = 0;
let penaltyTapLocked = false;
let penaltyRoundComplete = false;
let penaltyAdvanceTimer = null;
let penaltyStarted = false;
let gearStarted = false;
let gearValue = 0;
let gearDirection = 1;
let gearShiftNumber = 1;
let gearRoundScore = 0;
let gearCurrentScore = null;
let gearHighScore = getModeHighScore("Gear");
let gearAnimation = null;
let gearLocked = false;
let driftStarted = false;
let driftDrawing = false;
let driftPoints = [];
let driftScore = null;
let driftHighScore = getModeHighScore("Drift");
const drawEndsAt = Date.now() + 2 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000 + 60 * 1000;

function formatRand(value) {
  return `R${Number(value).toFixed(2)}`;
}

function getCurrentUser() {
  try {
    return JSON.parse(window.localStorage.getItem("lockshotUser") || "null");
  } catch {
    return null;
  }
}

function storeCurrentUser(user) {
  currentUser = user;
  try {
    if (user) {
      window.localStorage.setItem("lockshotUser", JSON.stringify(user));
    } else {
      window.localStorage.removeItem("lockshotUser");
    }
  } catch {
    // Local previews can block storage; the signed-in state still works for this page load.
  }
  renderAccount();
}

function isSignedIn() {
  return Boolean(currentUser && currentUser.contact);
}

function requireAccount(message = "Create an account or log in before entering.") {
  if (isSignedIn()) return true;
  if (authMessage) authMessage.textContent = message;
  goToPage("account");
  return false;
}

function getPlayerHighScore() {
  try {
    return Number(window.localStorage.getItem("lockshotSpotHighScore") || 0);
  } catch {
    return 0;
  }
}

function storePlayerHighScore(score) {
  try {
    window.localStorage.setItem("lockshotSpotHighScore", String(score));
  } catch {
    // Local file previews can block storage, so the visible score still updates for this session.
  }
}

function getPenaltyHighScore() {
  try {
    return Number(window.localStorage.getItem("lockshotPenaltyHighScore") || 0);
  } catch {
    return 0;
  }
}

function getModeHighScore(mode) {
  try {
    return Number(window.localStorage.getItem(`lockshot${mode}HighScore`) || 0);
  } catch {
    return 0;
  }
}

function storeModeHighScore(mode, score) {
  try {
    window.localStorage.setItem(`lockshot${mode}HighScore`, String(score));
  } catch {
    // Local file previews can block storage, so the visible score still updates for this session.
  }
}

function storePenaltyHighScore(score) {
  try {
    window.localStorage.setItem("lockshotPenaltyHighScore", String(score));
  } catch {
    // Local file previews can block storage, so the visible score still updates for this session.
  }
}

function updateHeader() {
  if (!topbar) return;
  topbar.classList.toggle("is-scrolled", window.scrollY > 24);
}

function playLogoCrash() {
  if (!brandLogo) return;
  brandLogo.classList.remove("is-animating");
  void brandLogo.offsetWidth;
  brandLogo.classList.add("is-animating");
}

function handleLogoTopReplay() {
  window.clearTimeout(logoScrollTimer);
  logoScrollTimer = window.setTimeout(() => {
    const atTop = window.scrollY <= 4;

    if (atTop && logoTopReady) {
      playLogoCrash();
      logoTopReady = false;
    }

    if (!atTop) {
      logoTopReady = true;
    }
  }, 120);
}

function openSlip() {
  if (!drawer || !scrim) return;
  drawer.classList.add("is-open");
  scrim.classList.add("is-open");
  document.body.classList.add("is-slip-open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeSlip() {
  if (!drawer || !scrim) return;
  drawer.classList.remove("is-open");
  scrim.classList.remove("is-open");
  document.body.classList.remove("is-slip-open");
  drawer.setAttribute("aria-hidden", "true");
}

function openMenu() {
  if (!menuOverlay) return;
  menuOverlay.classList.add("is-open");
  menuOverlay.setAttribute("aria-hidden", "false");
}

function closeMenu() {
  if (!menuOverlay) return;
  menuOverlay.classList.remove("is-open");
  menuOverlay.setAttribute("aria-hidden", "true");
}

function routeFromHash() {
  const hash = window.location.hash.replace("#", "") || "top";
  return pageRoutes[hash] ? hash : "top";
}

function setActiveNav(route) {
  document.querySelectorAll(".bottom-nav a").forEach((link) => {
    const linkRoute = link.getAttribute("href")?.replace("#", "") || "top";
    link.classList.toggle("active", linkRoute === route);
  });
}

function showPage(route = routeFromHash(), shouldScroll = true) {
  document.body.dataset.page = route;
  setActiveNav(route);
  updateHeader();

  if (shouldScroll) {
    const target = document.querySelector(pageRoutes[route] || pageRoutes.top);
    if (target) {
      target.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }
}

function goToPage(route) {
  if (!pageRoutes[route]) return;
  if (window.location.hash === `#${route}` || (!window.location.hash && route === "top")) {
    showPage(route);
  } else {
    window.location.hash = route === "top" ? "top" : route;
  }
}

function renderCount() {
  const count = totalEntries();
  if (cartCount) cartCount.textContent = count;
}

function renderAccount() {
  if (isSignedIn()) {
    if (accountState) accountState.textContent = `Signed in as ${currentUser.name || "Lockshot player"}`;
    if (accountDetail) accountDetail.textContent = currentUser.contact;
    if (authMessage) authMessage.textContent = "Account active. You can enter competitions.";
    if (loginButton) loginButton.textContent = "Account";
    if (signOutButton) signOutButton.hidden = false;
  } else {
    if (accountState) accountState.textContent = "Not signed in";
    if (accountDetail) accountDetail.textContent = "Create an account or log in to start playing.";
    if (authMessage) authMessage.textContent = "Account is required before entries can be added.";
    if (loginButton) loginButton.textContent = "Log in";
    if (signOutButton) signOutButton.hidden = true;
  }
}

function totalEntries() {
  return [...cart.values()].reduce((sum, item) => sum + item.qty, 0);
}

function renderCheckout() {
  const items = [...cart.values()];
  const count = totalEntries();
  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  if (checkoutItems) checkoutItems.textContent = count ? `${count} skill entries` : "No entries yet";
  if (checkoutDetail) {
    checkoutDetail.textContent = count
      ? items.map((item) => `${item.qty} x ${item.name}`).join(" | ")
      : "Add a car entry above to build your basket.";
  }
  if (checkoutTotal) checkoutTotal.textContent = formatRand(total);
}

function renderSlip() {
  if (slipPrice) slipPrice.textContent = formatRand(selectedPrize.price * selectedPrize.qty);
  if (slipName) slipName.textContent = selectedPrize.name;
  if (slipQty) slipQty.textContent = selectedPrize.qty;
}

function updateGamePreview() {
  if (gameStatus) {
    const label = activeGame === "penalty" ? "round" : "attempt";
    gameStatus.textContent = paidAttempts ? `${paidAttempts} ${label}${paidAttempts === 1 ? "" : "s"} unlocked` : "No entries unlocked yet";
  }

  if (gameNote) {
    gameNote.textContent = paidAttempts
      ? "Tap the image where you believe the missing ball should be, then submit your Lockshot."
      : "Pay for entries, then place your marker where the missing ball should be.";
  }
}

function renderSpotGame() {
  if (attemptsLeft) attemptsLeft.textContent = paidAttempts;
  if (currentScoreLabel) currentScoreLabel.textContent = currentScore === null ? "-" : currentScore;
  if (playerHighScoreLabel) playerHighScoreLabel.textContent = playerHighScore;
  if (submitSpotButton) submitSpotButton.disabled = !paidAttempts || !markerPosition;
  if (activeGame === "spot" && gameStatus) gameStatus.textContent = paidAttempts ? `${paidAttempts} attempt${paidAttempts === 1 ? "" : "s"} unlocked` : "No entries unlocked yet";
}

function renderPenaltyGame() {
  if (penaltyAttemptsLeft) penaltyAttemptsLeft.textContent = paidAttempts;
  if (penaltyShotCount) penaltyShotCount.textContent = `${penaltyShotNumber} / 3`;
  if (penaltyCurrentScoreLabel) penaltyCurrentScoreLabel.textContent = penaltyScore === null ? "-" : penaltyScore;
  if (penaltyHighScoreLabel) penaltyHighScoreLabel.textContent = penaltyHighScore;
  if (resetPenaltyButton) {
    resetPenaltyButton.disabled = true;
    resetPenaltyButton.textContent = penaltyRoundComplete ? "Round complete" : "Round in progress";
  }
  if (activeGame === "penalty" && gameStatus) gameStatus.textContent = paidAttempts ? `${paidAttempts} round${paidAttempts === 1 ? "" : "s"} unlocked` : "No entries unlocked yet";

  if (penaltyStartScreen) {
    penaltyStartScreen.classList.toggle("is-open", activeGame === "penalty" && paidAttempts > 0 && !penaltyStarted);
  }
  if (penaltyEndScreen) {
    penaltyEndScreen.classList.toggle("is-open", activeGame === "penalty" && penaltyStarted && !paidAttempts && penaltyRoundComplete);
  }
  if (penaltyFinalScore) penaltyFinalScore.textContent = penaltyRoundScore;
}

function renderGearGame() {
  if (gearRoundsLeft) gearRoundsLeft.textContent = paidAttempts;
  if (gearShiftCount) gearShiftCount.textContent = `${gearShiftNumber} / 3`;
  if (gearScoreLabel) gearScoreLabel.textContent = gearCurrentScore === null ? "-" : gearCurrentScore;
  if (gearHighScoreLabel) gearHighScoreLabel.textContent = gearHighScore;
  if (gearTapButton) gearTapButton.disabled = !gearStarted || gearLocked || !paidAttempts;
  if (gearStartScreen) gearStartScreen.classList.toggle("is-open", activeGame === "gear" && paidAttempts > 0 && !gearStarted);
  if (gearEndScreen) gearEndScreen.classList.toggle("is-open", activeGame === "gear" && gearStarted && !paidAttempts && gearShiftNumber === 3 && gearLocked);
  if (gearFinalScore) gearFinalScore.textContent = gearRoundScore;
  if (activeGame === "gear" && gameStatus) gameStatus.textContent = paidAttempts ? `${paidAttempts} round${paidAttempts === 1 ? "" : "s"} unlocked` : "No entries unlocked yet";
}

function renderDriftGame() {
  if (driftRoundsLeft) driftRoundsLeft.textContent = paidAttempts;
  if (driftScoreLabel) driftScoreLabel.textContent = driftScore === null ? "-" : driftScore;
  if (driftHighScoreLabel) driftHighScoreLabel.textContent = driftHighScore;
  if (submitDriftButton) submitDriftButton.disabled = !driftStarted || driftPoints.length < 8 || !paidAttempts;
  if (driftStartScreen) driftStartScreen.classList.toggle("is-open", activeGame === "drift" && paidAttempts > 0 && !driftStarted);
  if (driftEndScreen) driftEndScreen.classList.toggle("is-open", activeGame === "drift" && driftStarted && !paidAttempts && driftScore !== null);
  if (driftFinalScore) driftFinalScore.textContent = driftScore || 0;
  if (activeGame === "drift" && gameStatus) gameStatus.textContent = paidAttempts ? `${paidAttempts} round${paidAttempts === 1 ? "" : "s"} unlocked` : "No entries unlocked yet";
}

function scoreSpotLock(position) {
  const target = { x: 62, y: 38 };
  const distance = Math.hypot(position.x - target.x, position.y - target.y);
  return Math.max(0, Math.round(1000 - distance * 22));
}

function scorePenaltyLock(position) {
  const distance = Math.hypot(position.x - penaltyBallPosition.x, position.y - penaltyBallPosition.y);
  return Math.max(0, Math.round(1000 - distance * 28));
}

function setPenaltySpeed() {
  const speed = [1.35, 1.82, 2.35][penaltyShotNumber - 1] || 1.35;
  const xDirection = penaltyVelocity.x < 0 ? -1 : 1;
  const yDirection = penaltyVelocity.y < 0 ? -1 : 1;
  penaltyVelocity.x = xDirection * speed;
  penaltyVelocity.y = yDirection * speed * 0.78;
}

function resetPenaltyRound() {
  window.clearTimeout(penaltyAdvanceTimer);
  penaltyScore = null;
  penaltyShotNumber = 1;
  penaltyRoundScore = 0;
  penaltyTapLocked = false;
  penaltyRoundComplete = false;
  if (penaltyBoard) penaltyBoard.classList.remove("has-tap");
  setPenaltySpeed();
}

function movePenaltyBall() {
  if (!penaltyBall) return;

  penaltyBallPosition.x += penaltyVelocity.x;
  penaltyBallPosition.y += penaltyVelocity.y;

  if (penaltyBallPosition.x < 13 || penaltyBallPosition.x > 87) {
    penaltyVelocity.x *= -1;
    penaltyVelocity.y += (Math.random() - 0.5) * 0.32;
  }

  if (penaltyBallPosition.y < 16 || penaltyBallPosition.y > 66) {
    penaltyVelocity.y *= -1;
    penaltyVelocity.x += (Math.random() - 0.5) * 0.32;
  }

  penaltyVelocity.x = Math.max(-2.7, Math.min(2.7, penaltyVelocity.x));
  penaltyVelocity.y = Math.max(-2.15, Math.min(2.15, penaltyVelocity.y));
  penaltyBallPosition.x = Math.max(13, Math.min(87, penaltyBallPosition.x));
  penaltyBallPosition.y = Math.max(16, Math.min(66, penaltyBallPosition.y));

  penaltyBall.style.setProperty("--ball-x", `${penaltyBallPosition.x}%`);
  penaltyBall.style.setProperty("--ball-y", `${penaltyBallPosition.y}%`);
}

function showTapPop(position, score) {
  if (!tapPop) return;

  tapPop.style.setProperty("--pop-x", `${position.x}%`);
  tapPop.style.setProperty("--pop-y", `${position.y}%`);
  tapPop.textContent = score > 0 ? `+${score}` : "Miss +0";
  tapPop.classList.toggle("is-miss", score === 0);
  tapPop.classList.remove("is-showing");
  void tapPop.offsetWidth;
  tapPop.classList.add("is-showing");
}

function showModePop(popEl, text, isMiss = false) {
  if (!popEl) return;
  popEl.style.setProperty("--pop-x", "50%");
  popEl.style.setProperty("--pop-y", "48%");
  popEl.textContent = text;
  popEl.classList.toggle("is-miss", isMiss);
  popEl.classList.remove("is-showing");
  void popEl.offsetWidth;
  popEl.classList.add("is-showing");
}

function advancePenaltyShot() {
  penaltyTapLocked = false;
  if (penaltyBoard) penaltyBoard.classList.remove("has-tap");

  if (penaltyRoundComplete) {
    if (paidAttempts) {
      resetPenaltyRound();
      if (penaltyNote) penaltyNote.textContent = "New 3-shot round started. Shot 1 of 3.";
    } else if (penaltyNote) {
      penaltyNote.textContent = "No rounds left. Add more entries to play again.";
    }
  } else {
    penaltyShotNumber = Math.min(3, penaltyShotNumber + 1);
    setPenaltySpeed();
    if (penaltyNote) penaltyNote.textContent = `Shot ${penaltyShotNumber} of 3. The ball is faster now.`;
  }

  renderPenaltyGame();
}

function startPenaltyMovement() {
  if (penaltyAnimation || !penaltyBall) return;

  const tick = () => {
    movePenaltyBall();
    penaltyAnimation = window.requestAnimationFrame(tick);
  };
  penaltyAnimation = window.requestAnimationFrame(tick);
}

function stopPenaltyMovement() {
  if (!penaltyAnimation) return;
  window.cancelAnimationFrame(penaltyAnimation);
  penaltyAnimation = null;
}

function resetGearRound() {
  gearValue = 0;
  gearDirection = 1;
  gearShiftNumber = 1;
  gearRoundScore = 0;
  gearCurrentScore = null;
  gearLocked = false;
  renderGearGame();
}

function moveGearNeedle() {
  if (!gearNeedle) return;
  const speed = [1.25, 1.8, 2.45][gearShiftNumber - 1] || 1.25;
  gearValue += speed * gearDirection;

  if (gearValue >= 100) {
    gearValue = 100;
    gearDirection = -1;
  }

  if (gearValue <= 0) {
    gearValue = 0;
    gearDirection = 1;
  }

  const angle = -112 + gearValue * 2.24;
  gearNeedle.style.setProperty("--needle-angle", `${angle}deg`);
  if (gearRpm) gearRpm.textContent = Math.round(gearValue * 90);
}

function startGearMovement() {
  if (gearAnimation || !gearNeedle) return;
  const tick = () => {
    moveGearNeedle();
    gearAnimation = window.requestAnimationFrame(tick);
  };
  gearAnimation = window.requestAnimationFrame(tick);
}

function stopGearMovement() {
  if (!gearAnimation) return;
  window.cancelAnimationFrame(gearAnimation);
  gearAnimation = null;
}

function handleGearTap() {
  if (!gearStarted || gearLocked || !paidAttempts) return;

  const distance = Math.abs(gearValue - 76);
  const shiftScore = Math.max(0, Math.round(1000 - distance * 38));
  gearRoundScore += shiftScore;
  gearCurrentScore = gearRoundScore;
  gearLocked = true;
  showModePop(gearPop, shiftScore ? `+${shiftScore}` : "Miss +0", shiftScore === 0);

  if (gearShiftNumber === 3) {
    paidAttempts = Math.max(0, paidAttempts - 1);
    gearHighScore = Math.max(gearHighScore, gearRoundScore);
    storeModeHighScore("Gear", gearHighScore);
    if (gearNote) gearNote.textContent = paidAttempts ? `Round score: ${gearRoundScore}. New round starting.` : `Round score: ${gearRoundScore}. No rounds left.`;
    renderGearGame();
    window.setTimeout(() => {
      if (paidAttempts) {
        resetGearRound();
        gearStarted = true;
        gearLocked = false;
        if (gearNote) gearNote.textContent = "New round. Shift 1 of 3.";
        renderGearGame();
      } else {
        stopGearMovement();
        renderGearGame();
      }
    }, 900);
    return;
  }

  if (gearNote) gearNote.textContent = `Shift ${gearShiftNumber} score: ${shiftScore}. Next shift loading.`;
  renderGearGame();
  window.setTimeout(() => {
    gearShiftNumber += 1;
    gearLocked = false;
    if (gearNote) gearNote.textContent = `Shift ${gearShiftNumber} of 3. The needle is faster.`;
    renderGearGame();
  }, 650);
}

function resetDriftRound() {
  driftPoints = [];
  driftScore = null;
  driftDrawing = false;
  if (playerLine) playerLine.setAttribute("d", "");
  if (driftBoard) driftBoard.classList.remove("show-ideal");
  renderDriftGame();
}

function pointFromEvent(event) {
  const rect = driftBoard.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)),
    y: Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100))
  };
}

function drawDriftPath() {
  if (!playerLine || !driftPoints.length) return;
  const [first, ...rest] = driftPoints;
  const d = [`M${first.x.toFixed(1)} ${first.y.toFixed(1)}`, ...rest.map((point) => `L${point.x.toFixed(1)} ${point.y.toFixed(1)}`)].join(" ");
  playerLine.setAttribute("d", d);
}

function idealDriftY(x) {
  return 55 + 24 * Math.sin((x - 12) / 15) - 0.28 * (x - 50);
}

function scoreDriftLine() {
  if (driftPoints.length < 8) return 0;
  const distance = driftPoints.reduce((sum, point) => sum + Math.abs(point.y - idealDriftY(point.x)), 0) / driftPoints.length;
  const coverage = Math.min(1, (Math.max(...driftPoints.map((p) => p.x)) - Math.min(...driftPoints.map((p) => p.x))) / 72);
  return Math.max(0, Math.round((1000 - distance * 22) * coverage));
}

function switchGame(game) {
  activeGame = ["gear", "drift"].includes(game) ? game : "penalty";

  document.querySelectorAll("[data-game-choice]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.gameChoice === activeGame);
  });

  document.querySelectorAll("[data-game-area]").forEach((area) => {
    area.classList.toggle("is-active", area.dataset.gameArea === activeGame);
  });

  stopPenaltyMovement();
  stopGearMovement();

  if (activeGame === "penalty") {
    if (gameNote) gameNote.textContent = paidAttempts ? "Spot Lock is ready when you switch back." : "Pay for entries to unlock game attempts.";
    if (penaltyNote) penaltyNote.textContent = paidAttempts ? "Press Start Game when you are ready. One round gives you 3 shots." : "Pay for entries, then one entry unlocks a full 3-shot round.";
    setPenaltySpeed();
    if (penaltyStarted) startPenaltyMovement();
    renderPenaltyGame();
  } else if (activeGame === "gear") {
    if (gearNote) gearNote.textContent = paidAttempts ? "Press Start Game when you are ready. One round gives you 3 shifts." : "Pay for entries, then one entry unlocks a full 3-shift round.";
    if (gearStarted) startGearMovement();
    renderGearGame();
  } else if (activeGame === "drift") {
    if (driftNote) driftNote.textContent = paidAttempts ? "Press Start Game to preview the racing line." : "Pay for entries, then one entry unlocks a drift round.";
    renderDriftGame();
  }

  const activeArea = document.querySelector(`[data-game-area="${activeGame}"]`);
  if (activeArea) {
    activeArea.scrollIntoView({ behavior: "auto", block: "start" });
  }
}

function updateCountdown() {
  const remaining = Math.max(0, drawEndsAt - Date.now());
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  const pad = (value) => String(value).padStart(2, "0");

  if (countdownFields.days) countdownFields.days.textContent = pad(days);
  if (countdownFields.hours) countdownFields.hours.textContent = pad(hours);
  if (countdownFields.minutes) countdownFields.minutes.textContent = pad(minutes);
  if (countdownFields.seconds) countdownFields.seconds.textContent = pad(seconds);
}

document.querySelectorAll("[data-add]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!requireAccount("Create an account before adding entries.")) return;

    selectedPrize = {
      name: button.dataset.add,
      price: Number(button.dataset.price),
      qty: 1
    };
    document.querySelectorAll("[data-bulk-qty]").forEach((item) => item.classList.remove("is-selected"));
    renderSlip();
    openSlip();
  });
});

document.querySelectorAll("[data-slip-step]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedPrize.qty = Math.max(1, selectedPrize.qty + Number(button.dataset.slipStep));
    document.querySelectorAll("[data-bulk-qty]").forEach((item) => item.classList.remove("is-selected"));
    renderSlip();
  });
});

document.querySelectorAll("[data-bulk-qty]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedPrize.qty = Number(button.dataset.bulkQty);
    document.querySelectorAll("[data-bulk-qty]").forEach((item) => item.classList.remove("is-selected"));
    button.classList.add("is-selected");
    renderSlip();
  });
});

document.querySelectorAll("[data-auth-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    const tab = button.dataset.authTab;
    document.querySelectorAll("[data-auth-tab]").forEach((item) => item.classList.toggle("is-active", item === button));
    document.querySelectorAll("[data-auth-form]").forEach((form) => form.classList.toggle("is-active", form.dataset.authForm === tab));
  });
});

const signupForm = document.querySelector('[data-auth-form="signup"]');
if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("[data-signup-name]")?.value.trim();
    const contact = document.querySelector("[data-signup-contact]")?.value.trim();
    const password = document.querySelector("[data-signup-password]")?.value.trim();

    if (!name || !contact || !password) {
      if (authMessage) authMessage.textContent = "Fill in name, contact, and password to create an account.";
      return;
    }

    storeCurrentUser({ name, contact, createdAt: new Date().toISOString() });
    if (authMessage) authMessage.textContent = "Account created. You can now enter Lockshot competitions.";
    goToPage("competitions");
  });
}

const loginForm = document.querySelector('[data-auth-form="login"]');
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const contact = document.querySelector("[data-login-contact]")?.value.trim();
    const password = document.querySelector("[data-login-password]")?.value.trim();

    if (!contact || !password) {
      if (authMessage) authMessage.textContent = "Enter your contact and password to log in.";
      return;
    }

    storeCurrentUser({ name: "Lockshot player", contact, createdAt: new Date().toISOString() });
    if (authMessage) authMessage.textContent = "Logged in. You can now enter Lockshot competitions.";
    goToPage("competitions");
  });
}

if (signOutButton) {
  signOutButton.addEventListener("click", () => {
    storeCurrentUser(null);
    cart.clear();
    paidAttempts = 0;
    renderCount();
    renderCheckout();
    renderPenaltyGame();
    renderGearGame();
    renderDriftGame();
    if (authMessage) authMessage.textContent = "Signed out. Create an account or log in to play again.";
  });
}

if (confirmAdd) {
  confirmAdd.addEventListener("click", () => {
    if (!requireAccount("Create an account before going to payment.")) return;

    const current = cart.get(selectedPrize.name) || {
      name: selectedPrize.name,
      price: selectedPrize.price,
      qty: 0
    };

    current.qty += selectedPrize.qty;
    cart.set(current.name, current);
    renderCount();
    renderCheckout();
    closeSlip();
    goToPage("checkout");
  });
}

if (startGameButton) {
  startGameButton.addEventListener("click", () => {
    if (!requireAccount("Create an account before paying and playing.")) return;

    const entries = totalEntries();

    if (!entries) {
      if (checkoutStatus) checkoutStatus.textContent = "Add entries before payment.";
      goToPage("checkout");
      return;
    }

    if (checkoutStatus) checkoutStatus.textContent = "Payment successful. Loading your skill game choices...";
    paidAttempts = entries;
    penaltyStarted = false;
    gearStarted = false;
    driftStarted = false;
    markerPosition = null;
    currentScore = null;
    resetPenaltyRound();
    resetGearRound();
    resetDriftRound();
    if (spotBoard) spotBoard.classList.remove("has-marker");
    renderSpotGame();
    renderPenaltyGame();
    renderGearGame();
    renderDriftGame();
    updateGamePreview();
    window.setTimeout(() => {
      goToPage("game");
    }, 500);
  });
}

document.querySelectorAll("[data-game-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    switchGame(button.dataset.gameChoice);
  });
});

if (startPenaltyButton) {
  startPenaltyButton.addEventListener("click", () => {
    if (!paidAttempts) {
      if (penaltyNote) penaltyNote.textContent = "Add entries and press Pay now to unlock Penalty Lock.";
      return;
    }

    penaltyStarted = true;
    resetPenaltyRound();
    if (penaltyNote) penaltyNote.textContent = "Shot 1 of 3. Tap as close to the moving ball as you can.";
    startPenaltyMovement();
    renderPenaltyGame();
  });
}

if (spotBoard) {
  spotBoard.addEventListener("click", (event) => {
    if (!paidAttempts) {
      if (gameNote) gameNote.textContent = "Add entries and press Pay now to unlock Spot Lock attempts.";
      return;
    }

    const rect = spotBoard.getBoundingClientRect();
    markerPosition = {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100
    };
    currentScore = null;

    if (spotMarker) {
      spotMarker.style.setProperty("--x", `${markerPosition.x}%`);
      spotMarker.style.setProperty("--y", `${markerPosition.y}%`);
    }
    spotBoard.classList.add("has-marker");
    renderSpotGame();
  });
}

if (submitSpotButton) {
  submitSpotButton.addEventListener("click", () => {
    if (!paidAttempts || !markerPosition) return;

    currentScore = scoreSpotLock(markerPosition);
    paidAttempts = Math.max(0, paidAttempts - 1);
    playerHighScore = Math.max(playerHighScore, currentScore);
    storePlayerHighScore(playerHighScore);
    markerPosition = null;
    if (spotBoard) spotBoard.classList.remove("has-marker");
    if (gameNote) {
      gameNote.textContent = paidAttempts
        ? `Submitted. Your score was ${currentScore}. Place your next Lockshot.`
        : `Submitted. Your score was ${currentScore}. No attempts left.`;
    }
    renderSpotGame();
  });
}

if (penaltyBoard) {
  penaltyBoard.addEventListener("click", (event) => {
    if (!penaltyStarted) {
      if (penaltyNote) penaltyNote.textContent = "Press Start Game first.";
      return;
    }

    if (!paidAttempts) {
      if (penaltyNote) penaltyNote.textContent = "Add entries and press Pay now to unlock Penalty Lock attempts.";
      return;
    }

    if (penaltyTapLocked) {
      if (penaltyNote) penaltyNote.textContent = penaltyRoundComplete ? "New round loading..." : "Next shot loading...";
      return;
    }

    const rect = penaltyBoard.getBoundingClientRect();
    const tapPosition = {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100
    };

    const shotScore = scorePenaltyLock(tapPosition);
    penaltyRoundScore += shotScore;
    penaltyScore = penaltyRoundScore;
    penaltyTapLocked = true;
    showTapPop(tapPosition, shotScore);

    if (penaltyShotNumber === 3) {
      paidAttempts = Math.max(0, paidAttempts - 1);
      penaltyRoundComplete = true;
      penaltyHighScore = Math.max(penaltyHighScore, penaltyRoundScore);
      storePenaltyHighScore(penaltyHighScore);
    }

    if (penaltyTap) {
      penaltyTap.style.setProperty("--tap-x", `${tapPosition.x}%`);
      penaltyTap.style.setProperty("--tap-y", `${tapPosition.y}%`);
    }
    penaltyBoard.classList.add("has-tap");

    if (penaltyNote) {
      if (penaltyRoundComplete) {
        penaltyNote.textContent = paidAttempts
          ? `Round complete. Shot score: ${shotScore}. Round score: ${penaltyRoundScore}. Next round starts automatically.`
          : `Round complete. Shot score: ${shotScore}. Round score: ${penaltyRoundScore}. No rounds left.`;
      } else {
        penaltyNote.textContent = `Shot ${penaltyShotNumber} score: ${shotScore}. Next shot starts automatically.`;
      }
    }

    renderSpotGame();
    renderPenaltyGame();
    window.clearTimeout(penaltyAdvanceTimer);
    penaltyAdvanceTimer = window.setTimeout(advancePenaltyShot, penaltyRoundComplete ? 1050 : 760);
  });
}

if (buyMoreTriesButton) {
  buyMoreTriesButton.addEventListener("click", () => {
    penaltyStarted = false;
    stopPenaltyMovement();
    goToPage("checkout");
    if (checkoutStatus) checkoutStatus.textContent = "Add more entries to unlock another Penalty Lock round.";
    renderPenaltyGame();
  });
}

if (startGearButton) {
  startGearButton.addEventListener("click", () => {
    if (!paidAttempts) {
      if (gearNote) gearNote.textContent = "Add entries and press Pay now to unlock Gear Shift Lock.";
      return;
    }

    gearStarted = true;
    resetGearRound();
    if (gearNote) gearNote.textContent = "Shift 1 of 3. Tap inside the green zone.";
    startGearMovement();
    renderGearGame();
  });
}

if (gearBoard) gearBoard.addEventListener("click", handleGearTap);
if (gearTapButton) gearTapButton.addEventListener("click", handleGearTap);

if (buyMoreGearButton) {
  buyMoreGearButton.addEventListener("click", () => {
    gearStarted = false;
    stopGearMovement();
    goToPage("checkout");
    if (checkoutStatus) checkoutStatus.textContent = "Add more entries to unlock another Gear Shift round.";
    renderGearGame();
  });
}

if (startDriftButton) {
  startDriftButton.addEventListener("click", () => {
    if (!paidAttempts) {
      if (driftNote) driftNote.textContent = "Add entries and press Pay now to unlock Drift Line Lock.";
      return;
    }

    driftStarted = true;
    resetDriftRound();
    if (driftBoard) driftBoard.classList.add("show-ideal");
    if (driftNote) driftNote.textContent = "Memorise the green line.";
    window.setTimeout(() => {
      if (driftBoard) driftBoard.classList.remove("show-ideal");
      if (driftNote) driftNote.textContent = "Trace the racing line from left to right, then submit.";
      renderDriftGame();
    }, 1300);
    renderDriftGame();
  });
}

if (driftBoard) {
  driftBoard.addEventListener("pointerdown", (event) => {
    if (!driftStarted || !paidAttempts) {
      if (driftNote) driftNote.textContent = "Press Start Game first.";
      return;
    }
    driftDrawing = true;
    driftPoints = [pointFromEvent(event)];
    drawDriftPath();
    renderDriftGame();
  });

  driftBoard.addEventListener("pointermove", (event) => {
    if (!driftDrawing) return;
    driftPoints.push(pointFromEvent(event));
    if (driftPoints.length > 120) driftPoints.shift();
    drawDriftPath();
    renderDriftGame();
  });

  window.addEventListener("pointerup", () => {
    driftDrawing = false;
    renderDriftGame();
  });
}

if (submitDriftButton) {
  submitDriftButton.addEventListener("click", () => {
    if (!driftStarted || !paidAttempts || driftPoints.length < 8) return;

    driftScore = scoreDriftLine();
    paidAttempts = Math.max(0, paidAttempts - 1);
    driftHighScore = Math.max(driftHighScore, driftScore);
    storeModeHighScore("Drift", driftHighScore);
    showModePop(driftPop, driftScore ? `+${driftScore}` : "Miss +0", driftScore === 0);
    if (driftNote) driftNote.textContent = paidAttempts ? `Score: ${driftScore}. New drift round ready.` : `Score: ${driftScore}. No rounds left.`;
    renderSpotGame();
    renderPenaltyGame();
    renderGearGame();
    renderDriftGame();
    if (paidAttempts) {
      window.setTimeout(() => {
        resetDriftRound();
        driftStarted = true;
        if (driftBoard) driftBoard.classList.add("show-ideal");
        if (driftNote) driftNote.textContent = "New round. Memorise the green line.";
        window.setTimeout(() => {
          if (driftBoard) driftBoard.classList.remove("show-ideal");
          if (driftNote) driftNote.textContent = "Trace the racing line from left to right, then submit.";
          renderDriftGame();
        }, 1300);
      }, 900);
    }
  });
}

if (buyMoreDriftButton) {
  buyMoreDriftButton.addEventListener("click", () => {
    driftStarted = false;
    goToPage("checkout");
    if (checkoutStatus) checkoutStatus.textContent = "Add more entries to unlock another Drift Line round.";
    renderDriftGame();
  });
}

if (resetPenaltyButton) {
  resetPenaltyButton.addEventListener("click", () => {
    if (penaltyNote) penaltyNote.textContent = "The shots move automatically after each tap.";
  });
}

document.querySelectorAll(".ball-point").forEach((point) => {
  point.addEventListener("click", () => {
    document.querySelectorAll(".ball-point").forEach((item) => item.classList.remove("active"));
    point.classList.add("active");
  });
});

if (openCartButton) openCartButton.addEventListener("click", () => {
  if (!requireAccount("Create an account before opening your basket.")) return;
  renderSlip();
  openSlip();
});
if (closeCartButton) closeCartButton.addEventListener("click", closeSlip);
if (scrim) scrim.addEventListener("click", closeSlip);
if (openMenuButton) openMenuButton.addEventListener("click", openMenu);
if (closeMenuButton) closeMenuButton.addEventListener("click", closeMenu);
if (menuOverlay) {
  menuOverlay.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

window.addEventListener("hashchange", () => showPage(routeFromHash()));

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSlip();
    closeMenu();
  }
});

window.addEventListener("scroll", () => {
  updateHeader();
  handleLogoTopReplay();
}, { passive: true });

window.addEventListener("load", () => {
  renderCount();
  renderAccount();
  renderSlip();
  renderCheckout();
  updateGamePreview();
  renderSpotGame();
  renderPenaltyGame();
  renderGearGame();
  renderDriftGame();
  showPage(routeFromHash(), false);
  updateHeader();
  playLogoCrash();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});

renderCount();
renderAccount();
renderSlip();
renderCheckout();
updateGamePreview();
renderSpotGame();
renderPenaltyGame();
renderGearGame();
renderDriftGame();
showPage(routeFromHash(), false);
updateHeader();
playLogoCrash();
window.setTimeout(updateHeader, 0);
window.setTimeout(updateHeader, 250);
updateCountdown();
setInterval(updateCountdown, 1000);
