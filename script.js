/* ==========================================================================
   JUST FOR YOU — script.js
   Everything here is organized top-to-bottom:
   1. Personalization settings   <-- edit this part
   2. Small helpers
   3. Feature modules (welcome, nav, typewriter, cards, gallery, timeline,
      surprise, music player, distance, final modal, chatbot, reveal-on-scroll,
      floating hearts)
   4. Init
   ========================================================================== */

/* ============================================================
   1. PERSONALIZATION SETTINGS — edit everything in this block
   ============================================================ */

const herName = "HER NAME";
const myName = "MY NAME";
const herLocation = "HER LOCATION";
const myLocation = "Accra, Ghana";

// Welcome screen
const welcomeGreeting = `Hey, ${herName === "Edna" ? "You" : herName}`;

// "For You" section — first line types out, second line appears after "Read More"
const mainMessage =
  "Distance may keep us from being in the same place, but it doesn't stop someone from being special to me.";
const extraMessage =
  "Every day I don't get to see you, I still think about you more than you probably realize. This is just a small way of showing it.";

// "Why You're Special" cards
const specialQualities = [
  { icon: "❤️", title: "Your smile", text: "It has a way of fixing my whole day, even through a screen." },
  { icon: "✨", title: "Your personality", text: "Warm, funny, a little chaotic — exactly the right amount." },
  { icon: "😂", title: "The way you make me laugh", text: "You say the most random things and somehow they're perfect." },
  { icon: "💬", title: "Our conversations", text: "I could talk to you about nothing for hours and it still feels like something." },
  { icon: "🌸", title: "The little things you do", text: "The small stuff you probably don't even think twice about — I notice." },
];

// Gallery captions — put your real photos at assets/photos/photo1.jpg … photo4.jpg
const photos = [
  { src: "assets/photos/photo1.jpeg", caption: "Simply Irresistible ❤️ 📸" },
  { src: "assets/photos/photo2.jpeg", caption: "You being you ❤️" },
  { src: "assets/photos/photo3.jpeg", caption: "Forever My Favorite ❤️" },
  { src: "assets/photos/photo4.jpeg", caption: "I still smile at this one" },
];

// "Our Little Story" timeline
const timelineEvents = [
  { date: "The start", title: "First conversation 💬", text: "Just two people talking, no idea where it would go." },
  { date: "Somewhere along the way", title: "First time we really connected ❤️", text: "The conversation that made me realize this was different." },
  { date: "A moment I kept", title: "A memory I'll always remember ✨", text: "You know the one." },
  { date: "Today", title: "Still grateful for you 💕", text: "Distance and all, I wouldn't trade this." },
];

// Hidden surprise message
const surpriseMessage = "Okay… you caught me 😭❤️ I just wanted another excuse to tell you that you're special to me.";

// Song title (shown above the player)
const songTitle = "Our Song";

// Final modal message
const finalMessage = `To ${herName === "HER NAME" ? "you" : herName} — from ${myName === "MY NAME" ? "me" : myName}: thank you for being you, distance and all. I made this whole thing just so you'd know, without any doubt, how much you mean to me. ❤️`;

// Chatbot responses — key: lowercase trigger words, value: reply.
// Order matters a little: more specific keys are checked before the fallback.
const chatbotResponses = [
  { keys: ["hi", "hello", "hey"], reply: "Heyyy 😌 I was waiting for you." },
  { keys: ["good morning"], reply: "Good morning ☀️ hope you slept well, thinking of you already." },
  { keys: ["good night", "goodnight"], reply: "Good night 🌙 sleep well, I'll be here when you wake up." },
  { keys: ["do you miss me", "miss me"], reply: "Maybe a little… okay, fine, more than a little 😂❤️" },
  { keys: ["why did you make this", "why did you build this", "why this website"], reply: "Because sending a normal message wasn't enough this time. 😌" },
  { keys: ["i love you", "love you"], reply: "Awww ❤️ now you're making this website blush." },
  { keys: ["thank you", "thanks"], reply: "You don't have to thank me, that's what I'm here for 🤍" },
  { keys: ["you're cute", "youre cute", "you are cute", "cute"], reply: "Stop it 😳 …okay don't stop." },
  { keys: ["tell me something"], reply: "Here's something: someone spent way too long on CSS just for you." },
  { keys: ["what are you doing"], reply: "Just sitting here, waiting for you to talk to me." },
  { keys: ["bye", "goodbye"], reply: "Nooo don't go 🥲 okay fine, talk soon." },
  { keys: ["i miss you"], reply: "I miss you too, more than this chat box can handle." },
  { keys: ["who made you", "who are you"], reply: `I'm just a tiny piece of code ${myName === "MY NAME" ? "someone" : myName} wrote to say hi.` },
  { keys: ["how are you"], reply: "Better now that you're talking to me 😌" },
];
const chatbotFallback = "Hmm, I don't know how to reply to that yet — but I still like hearing from you 🤍";


/* ============================================================
   2. SMALL HELPERS
   ============================================================ */

const $ = (selector, scope = document) => scope.querySelector(selector);
const $all = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}


/* ============================================================
   3a. WELCOME SCREEN
   ============================================================ */

function initWelcome() {
  const nameSlot = $("#welcome-name");
  if (herName !== "HER NAME") nameSlot.textContent = herName;

  const welcome = $("#welcome");
  const mainSite = $("#main-site");
  const openBtn = $("#open-surprise-btn");

  openBtn.addEventListener("click", () => {
    welcome.classList.add("is-leaving");
    burstHearts(18);

    setTimeout(() => {
      welcome.setAttribute("hidden", "");
      mainSite.hidden = false;
      // Kick off scroll-dependent features once content exists in the DOM
      requestAnimationFrame(() => {
        initRevealOnScroll();
        updateActiveNavLink();
      });
    }, prefersReducedMotion ? 0 : 550);
  }, { once: true });
}


/* ============================================================
   3b. NAVIGATION (hamburger, smooth scroll active state, back-to-top)
   ============================================================ */

function initNav() {
  const hamburger = $("#hamburger-btn");
  const menu = $("#nav-menu");

  hamburger.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    hamburger.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  $all(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      hamburger.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  const backToTop = $("#back-to-top");
  window.addEventListener("scroll", () => {
    backToTop.hidden = window.scrollY < 600;
    updateActiveNavLink();
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

function updateActiveNavLink() {
  const sections = $all(".section, .welcome");
  const navLinks = $all(".nav__link");
  if (!sections.length || !navLinks.length) return;

  let currentId = sections[0].id;
  const scrollPos = window.scrollY + 120;

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPos) currentId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
  });
}


/* ============================================================
   3c. TYPEWRITER + READ MORE
   ============================================================ */

function initTypewriter() {
  const el = $("#typewriter-text");

  if (prefersReducedMotion) {
    el.textContent = mainMessage;
  } else {
    let i = 0;
    const speed = 32;
    (function type() {
      if (i <= mainMessage.length) {
        el.textContent = mainMessage.slice(0, i);
        i++;
        setTimeout(type, speed);
      }
    })();
  }

  const extraWrap = $("#message-extra");
  const extraText = $("#message-extra-text");
  extraText.textContent = extraMessage;

  const readMoreBtn = $("#read-more-btn");
  readMoreBtn.addEventListener("click", () => {
    const isOpen = extraWrap.classList.toggle("is-open");
    extraWrap.hidden = false; // let the max-height transition handle visibility
    readMoreBtn.textContent = isOpen ? "Show Less" : "Read More 💌";
  });
}


/* ============================================================
   3d. SPECIAL CARDS
   ============================================================ */

function initSpecialCards() {
  const container = $("#special-cards");
  container.innerHTML = specialQualities.map((q) => `
    <div class="card reveal" tabindex="0">
      <span class="card__icon">${q.icon}</span>
      <p class="card__title">${q.title}</p>
      <p class="card__text">${q.text}</p>
    </div>
  `).join("");

  // Touch-friendly interaction on mobile (hover doesn't exist there)
  $all(".card", container).forEach((card) => {
    card.addEventListener("touchstart", () => {
      $all(".card", container).forEach((c) => c.classList.remove("is-touched"));
      card.classList.add("is-touched");
    }, { passive: true });
  });
}


/* ============================================================
   3e. GALLERY + LIGHTBOX
   ============================================================ */

function initGallery() {
  const gallery = $("#gallery");

  gallery.innerHTML = photos.map((p, i) => `
    <div class="gallery__item reveal" data-index="${i}" role="button" tabindex="0" aria-label="Open photo: ${p.caption}">
      <img src="${p.src}" alt="${p.caption}" loading="lazy">
      <span class="gallery__caption">${p.caption}</span>
    </div>
  `).join("");

  // Gracefully replace any image that fails to load with a placeholder
  $all(".gallery__item img", gallery).forEach((img) => {
    img.addEventListener("error", () => {
      const placeholder = document.createElement("div");
      placeholder.className = "gallery__placeholder";
      placeholder.textContent = "📷";
      img.replaceWith(placeholder);
    }, { once: true });
  });

  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  const lightboxCaption = $("#lightbox-caption");
  const closeBtn = $("#lightbox-close");

  function openLightbox(index) {
    const p = photos[index];
    lightboxImg.src = p.src;
    lightboxImg.alt = p.caption;
    lightboxCaption.textContent = p.caption;
    lightbox.hidden = false;
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  $all(".gallery__item", gallery).forEach((item) => {
    item.addEventListener("click", () => openLightbox(Number(item.dataset.index)));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(Number(item.dataset.index));
      }
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}


/* ============================================================
   3f. TIMELINE
   ============================================================ */

function initTimeline() {
  const timeline = $("#timeline");
  timeline.innerHTML = timelineEvents.map((ev) => `
    <li class="timeline__item reveal">
      <p class="timeline__date">${ev.date}</p>
      <p class="timeline__title">${ev.title}</p>
      <p class="timeline__text">${ev.text}</p>
    </li>
  `).join("");
}


/* ============================================================
   3g. HIDDEN SURPRISE
   ============================================================ */

function initSurprise() {
  const btn = $("#surprise-btn");
  const messageBox = $("#surprise-message");
  const messageText = $("#surprise-message-text");
  messageText.textContent = surpriseMessage;

  let revealed = false;
  btn.addEventListener("click", () => {
    burstHearts(24);
    if (!revealed) {
      messageBox.hidden = false;
      revealed = true;
      btn.textContent = "Okay, Okay 😭";
    }
  });
}


/* ============================================================
   3h. MUSIC PLAYER
   ============================================================ */

function initMusicPlayer() {
  const audio = $("#audio");
  const playBtn = $("#play-btn");
  const iconPlay = $("#icon-play");
  const iconPause = $("#icon-pause");
  const progress = $("#progress");
  const currentTimeEl = $("#current-time");
  const durationEl = $("#duration");
  const volume = $("#volume");
  const player = $("#player");
  const fallback = $("#music-fallback");
  const titleEl = $("#player-title");

  titleEl.textContent = songTitle;
  audio.volume = 0.8;

  function showFallback() {
    player.hidden = true;
    fallback.hidden = false;
  }

  // If the file is missing or fails to load, fail gracefully instead of a broken player
  audio.addEventListener("error", showFallback, { once: true });

  audio.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatTime(audio.duration);
  });

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(showFallback);
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => {
    iconPlay.hidden = true;
    iconPause.hidden = false;
  });

  audio.addEventListener("pause", () => {
    iconPlay.hidden = false;
    iconPause.hidden = true;
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("ended", () => {
    iconPlay.hidden = false;
    iconPause.hidden = true;
    progress.value = 0;
  });

  progress.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  });

  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value) / 100;
  });

  // If nothing loads within a few seconds (e.g. missing file, no network), fall back too
  setTimeout(() => {
    if (!audio.duration) showFallback();
  }, 4000);
}


/* ============================================================
   3i. DISTANCE
   ============================================================ */

function initDistance() {
  $("#my-location").textContent = myLocation;
  $("#her-location").textContent = herLocation === "HER LOCATION" ? "Kumasi" : herLocation;
}


/* ============================================================
   3j. FINAL MODAL
   ============================================================ */

function initFinalModal() {
  const openBtn = $("#final-btn");
  const modal = $("#final-modal");
  const backdrop = $("#final-modal-backdrop");
  const closeBtn = $("#final-modal-close");
  const textEl = $("#final-modal-text");
  textEl.textContent = finalMessage;

  function open() {
    modal.hidden = false;
    burstHearts(30);
    closeBtn.focus();
  }
  function close() { modal.hidden = true; }

  openBtn.addEventListener("click", open);
  backdrop.addEventListener("click", close);
  closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) close();
  });
}


/* ============================================================
   3k. MINI CHATBOT
   ============================================================ */

function getBotReply(userText) {
  const text = userText.toLowerCase();
  const match = chatbotResponses.find((entry) =>
    entry.keys.some((key) => text.includes(key))
  );
  return match ? match.reply : chatbotFallback;
}

function initChatbot() {
  const toggleBtn = $("#chat-toggle");
  const chatWindow = $("#chat-window");
  const closeBtn = $("#chat-close");
  const messagesEl = $("#chat-messages");
  const form = $("#chat-form");
  const input = $("#chat-input");

  function addBubble(text, who) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble chat-bubble--${who}`;
    bubble.textContent = text;
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  let greeted = false;
  function openChat() {
    chatWindow.hidden = false;
    toggleBtn.setAttribute("aria-expanded", "true");
    if (!greeted) {
      addBubble("Hi 🤍 talk to me, I don't bite.", "bot");
      greeted = true;
    }
    input.focus();
  }

  function closeChat() {
    chatWindow.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  toggleBtn.addEventListener("click", () => {
    chatWindow.hidden ? openChat() : closeChat();
  });
  closeBtn.addEventListener("click", closeChat);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    addBubble(value, "user");
    input.value = "";

    setTimeout(() => {
      addBubble(getBotReply(value), "bot");
    }, prefersReducedMotion ? 0 : 450);
  });
}


/* ============================================================
   3l. SCROLL REVEAL
   ============================================================ */

function initRevealOnScroll() {
  const items = $all(".reveal");
  if (!items.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach((el) => observer.observe(el));
}


/* ============================================================
   3m. FLOATING HEARTS (ambient canvas + burst effect)
   ============================================================ */

let heartsCtx, heartsCanvas, heartParticles = [];

function initHeartsCanvas() {
  heartsCanvas = $("#hearts-canvas");
  heartsCtx = heartsCanvas.getContext("2d");
  resizeHeartsCanvas();
  window.addEventListener("resize", resizeHeartsCanvas);

  if (!prefersReducedMotion) {
    requestAnimationFrame(animateHearts);
  }
}

function resizeHeartsCanvas() {
  heartsCanvas.width = window.innerWidth;
  heartsCanvas.height = window.innerHeight;
}

function makeHeart(x, y, opts = {}) {
  return {
    x, y,
    size: opts.size || 6 + Math.random() * 8,
    speedY: opts.speedY || 0.4 + Math.random() * 0.6,
    driftX: opts.driftX || (Math.random() - 0.5) * 0.6,
    opacity: opts.opacity ?? (0.35 + Math.random() * 0.4),
    life: 0,
    maxLife: opts.maxLife || 260,
    color: opts.color || (Math.random() > 0.5 ? "#ff8fab" : "#ffb37a"),
  };
}

function burstHearts(count) {
  if (!heartsCanvas) return;
  const cx = heartsCanvas.width / 2;
  const cy = heartsCanvas.height * 0.6;
  for (let i = 0; i < count; i++) {
    heartParticles.push(makeHeart(
      cx + (Math.random() - 0.5) * 200,
      cy + (Math.random() - 0.5) * 60,
      {
        speedY: 1 + Math.random() * 1.6,
        driftX: (Math.random() - 0.5) * 2.2,
        size: 8 + Math.random() * 10,
        maxLife: 140,
      }
    ));
  }
  if (prefersReducedMotion) drawHeartsStatic();
}

function drawHeart(ctx, x, y, size, color, opacity) {
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.4, x, y + size);
  ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.4, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
  ctx.fill();
  ctx.restore();
}

function drawHeartsStatic() {
  heartsCtx.clearRect(0, 0, heartsCanvas.width, heartsCanvas.height);
  heartParticles.forEach((h) => drawHeart(heartsCtx, h.x, h.y, h.size, h.color, h.opacity));
}

function animateHearts() {
  heartsCtx.clearRect(0, 0, heartsCanvas.width, heartsCanvas.height);

  // Occasionally spawn a slow ambient heart drifting up from the bottom
  if (Math.random() < 0.01 && heartParticles.length < 40) {
    heartParticles.push(makeHeart(Math.random() * heartsCanvas.width, heartsCanvas.height + 20));
  }

  heartParticles = heartParticles.filter((h) => h.life < h.maxLife && h.y > -40);

  heartParticles.forEach((h) => {
    h.y -= h.speedY;
    h.x += h.driftX;
    h.life++;
    const fade = 1 - h.life / h.maxLife;
    drawHeart(heartsCtx, h.x, h.y, h.size, h.color, h.opacity * Math.max(fade, 0));
  });

  requestAnimationFrame(animateHearts);
}


/* ============================================================
   4. INIT
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initHeartsCanvas();
  initWelcome();
  initNav();
  initTypewriter();
  initSpecialCards();
  initGallery();
  initTimeline();
  initSurprise();
  initMusicPlayer();
  initDistance();
  initFinalModal();
  initChatbot();
});
