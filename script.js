/* ==========================================================
   New Year 2027 Romantic Wishes Website — script.js
   ========================================================== */

(function () {
  "use strict";

  // -------------------- Configuration --------------------
  const CORRECT_CODE = "150708";
  const SLIDE_INTERVAL_MS = 4500;

  // 12 personal photos extracted from the user's upload
  const PHOTOS = [
    {
      src: "images/photo1.jpg",
      caption: "Always looking up, dreaming bright — and shining brighter than every star above. ✨"
    },
    {
      src: "images/photo2.jpg",
      caption: "Grace, elegance, and a smile that turns an ordinary moment into magic. 🖤❤️"
    },
    {
      src: "images/photo3.jpg",
      caption: "Pure sunshine and the cutest smile — you make even the simplest days feel warm. 🥹"
    },
    {
      src: "images/photo4.jpg",
      caption: "So soft, so serene, so effortlessly lovely — like poetry brought to life. 🌸"
    },
    {
      src: "images/photo5.jpg",
      caption: "Timeless charm wrapped in tradition, glowing with a warmth that's all your own. 💛"
    },
    {
      src: "images/photo6.jpg",
      caption: "Every celebration is brighter because of you — wishing you a lifetime of sweet moments. 🎂💗"
    },
    {
      src: "images/photo7.jpg",
      caption: "Your playful side is honestly one of my absolute favourite things about you. 🐶💕"
    },
    {
      src: "images/photo8.jpg",
      caption: "Quiet beauty and kind eyes — the kind of calm that feels like home. 💙"
    },
    {
      src: "images/photo9.jpg",
      caption: "A little finger heart and the happiest grin — you carry joy everywhere you go. 🫶"
    },
    {
      src: "images/photo10.jpg",
      caption: "Never lose this fun, goofy sparkle — you make every memory unforgettable. 🎨❤️"
    },
    {
      src: "images/photo11.jpg",
      caption: "May your light always shine this gently and warmly through every season of life. 🪔✨"
    },
    {
      src: "images/photo12.jpg",
      caption: "My favourite sight to end the year with — and the one I want to cheer for all through 2027. ❤️"
    }
  ];

  const LOVE_MESSAGES = [
    "You are my happiness ❤️",
    "You make my world beautiful 🥹",
    "Forever special to me 💗",
    "My favourite person, always! 🫶",
    "You are my sweetest blessing ❤️"
  ];

  const HEART_ANIMATION_NAMES = [
    { key: "fountain", label: "Animation: Floating Heart Fountain ✨" },
    { key: "burst", label: "Animation: Starlight Heart Burst 💥" },
    { key: "spiral", label: "Animation: Swirling Heart Ribbons 💫" },
    { key: "rain", label: "Animation: Romantic Heart Rain 🌧️" },
    { key: "arcs", label: "Animation: Twin Glowing Heart Arcs 🌈" }
  ];

  // -------------------- DOM References --------------------
  const lockScreen = document.getElementById("lock-screen");
  const lockCard = document.getElementById("lock-card");
  const lockForm = document.getElementById("lock-form");
  const passwordInput = document.getElementById("password-input");
  const toggleEyeBtn = document.getElementById("toggle-eye");
  const lockError = document.getElementById("lock-error");
  const mainContent = document.getElementById("main-content");

  const musicToggle = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  const bgAudio = document.getElementById("bg-music");

  const startJourneyBtn = document.getElementById("start-journey-btn");
  const celebrateBtn = document.getElementById("celebrate-btn");

  const slideStage = document.getElementById("slide-stage");
  const slideBgBlur = document.getElementById("slide-bg-blur");
  const slidePhoto = document.getElementById("slide-photo");
  const slideCaption = document.getElementById("slide-caption");
  const slideCounter = document.getElementById("slide-counter");
  const slideDots = document.getElementById("slide-dots");
  const slideProgressFill = document.getElementById("slide-progress-fill");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const autoplayBtn = document.getElementById("autoplay-btn");

  const loveBtn = document.getElementById("love-btn");
  const loveMsgText = document.getElementById("love-msg-text");
  const loveStyleTag = document.getElementById("love-style-tag");

  const envelope = document.getElementById("envelope");
  const envelopeToggleBtn = document.getElementById("envelope-toggle-btn");
  const letterPaper = document.getElementById("letter-paper");

  const finalSection = document.getElementById("final-surprise");
  const hugBtn = document.getElementById("hug-btn");
  const hugOverlay = document.getElementById("hug-overlay");
  const closeHugBtn = document.getElementById("close-hug-btn");
  const heartBurstLayer = document.getElementById("heart-burst-layer");

  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");

  // -------------------- State --------------------
  let isUnlocked = false;
  let currentSlide = 0;
  let autoplayTimer = null;
  let isAutoplayOn = false;
  let lastLoveMsgIdx = -1;
  let heartAnimIdx = 0;
  let isEnvelopeOpen = false;
  let touchStartX = 0;
  let touchEndX = 0;

  // Music state (optional music.mp3 + built-in gentle Web Audio fallback)
  let isMusicPlaying = false;
  let usingSynthFallback = false;
  let audioCtx = null;
  let synthLoopTimer = null;

  // -------------------- Background Canvas (Stars, Fireworks, Confetti) --------------------
  let cw = 0;
  let ch = 0;
  const stars = [];
  const shootingStars = [];
  const fireworks = [];
  const sparks = [];
  const confetti = [];
  const floatingBgHearts = [];
  let autoFireworkTimer = null;

  function resizeCanvas() {
    cw = canvas.width = window.innerWidth;
    ch = canvas.height = window.innerHeight;
  }

  function initStars() {
    stars.length = 0;
    const count = Math.min(165, Math.floor((window.innerWidth * window.innerHeight) / 7200));
    for (let i = 0; i < count; i++) {
      const isGlint = i % 5 === 0;
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: isGlint ? Math.random() * 1.7 + 1.1 : Math.random() * 1.7 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.032 + 0.01,
        glint: isGlint,
        hue: Math.random() > 0.54 ? "#d49e8d" : Math.random() > 0.26 ? "#fff8ef" : "#ded1bd"
      });
    }
  }

  function initFloatingHearts() {
    floatingBgHearts.length = 0;
    const count = 14;
    for (let i = 0; i < count; i++) {
      floatingBgHearts.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 14 + 9,
        speedY: Math.random() * 0.45 + 0.2,
        drift: Math.random() * 0.6 - 0.3,
        alpha: Math.random() * 0.28 + 0.1,
        emoji: i % 3 === 0 ? "🌹" : i % 3 === 1 ? "🤍" : "✨"
      });
    }
  }

  function launchFirework(customX, customY) {
    const startX = customX !== undefined ? customX : Math.random() * (cw * 0.8) + cw * 0.1;
    const targetY = customY !== undefined ? customY : Math.random() * (ch * 0.38) + ch * 0.1;
    const colors = ["#d49e8d", "#ded1bd", "#e9c5b9", "#b37463", "#f7efe4", "#d99d8b"];
    fireworks.push({
      x: startX,
      y: ch + 10,
      targetY,
      vy: -(Math.random() * 4.5 + 8.2),
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  function explodeFirework(x, y, baseColor) {
    const palette = [baseColor, "#ded1bd", "#fffaf3", "#e6bfb2"];
    const count = 34;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const speed = Math.random() * 3.8 + 1.4;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.016 + 0.012,
        color: palette[i % palette.length],
        r: Math.random() * 2.1 + 1.1
      });
    }
  }

  function launchConfetti(amount = 46) {
    const colors = ["#d49e8d", "#ded1bd", "#b37463", "#f3e6da", "#e6bfb2", "#c88d7c"];
    for (let i = 0; i < amount; i++) {
      confetti.push({
        x: Math.random() * cw,
        y: -20 - Math.random() * 140,
        w: Math.random() * 8 + 4,
        h: Math.random() * 5 + 3,
        vx: (Math.random() - 0.5) * 3.2,
        vy: Math.random() * 2.6 + 2.2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }
  }

  function triggerCelebration() {
    launchConfetti(60);
    for (let i = 0; i < 4; i++) {
      setTimeout(() => launchFirework(), i * 280);
    }
  }

  function renderCanvas() {
    ctx.clearRect(0, 0, cw, ch);

    // Realistic twinkling stars & 4-point diamond glints
    for (const s of stars) {
      s.phase += s.speed;
      const glow = (Math.sin(s.phase) + 1) / 2;
      const alpha = 0.22 + 0.78 * glow;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.hue;

      // Soft halo on brighter sparkles
      if (s.glint) {
        const len = s.r * (3.2 + glow * 3.8);
        ctx.shadowBlur = 12;
        ctx.shadowColor = s.hue;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - len);
        ctx.quadraticCurveTo(s.x, s.y, s.x + len, s.y);
        ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + len);
        ctx.quadraticCurveTo(s.x, s.y, s.x - len, s.y);
        ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - len);
        ctx.closePath();
        ctx.fill();

        // Crisp warm-white core
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, Math.max(0.8, s.r * 0.7), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Occasional dreamy shooting stars
    if (Math.random() < 0.008 && shootingStars.length < 2) {
      shootingStars.push({
        x: Math.random() * cw * 0.75,
        y: Math.random() * ch * 0.35,
        vx: 7.5 + Math.random() * 4,
        vy: 3.2 + Math.random() * 2,
        len: 75 + Math.random() * 55,
        alpha: 1,
        color: Math.random() > 0.45 ? "#d49e8d" : "#fff7ed"
      });
    }
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.alpha -= 0.018;
      if (st.alpha <= 0 || st.x > cw + 120 || st.y > ch + 120) {
        shootingStars.splice(i, 1);
        continue;
      }
      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.42);
      grad.addColorStop(0, "rgba(255,255,255," + st.alpha + ")");
      grad.addColorStop(0.35, st.color);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.len, st.y - st.len * 0.42);
      ctx.stroke();
      ctx.restore();
    }

    // Soft floating ambient hearts/sparkles
    for (const h of floatingBgHearts) {
      h.y -= h.speedY;
      h.x += Math.sin(h.y * 0.015) * h.drift;
      if (h.y < -30) {
        h.y = ch + 24;
        h.x = Math.random() * cw;
      }
      ctx.save();
      ctx.globalAlpha = h.alpha;
      ctx.font = `${h.size}px serif`;
      ctx.fillText(h.emoji, h.x, h.y);
      ctx.restore();
    }

    // Rising fireworks
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const f = fireworks[i];
      f.y += f.vy;
      f.vy *= 0.985;
      ctx.save();
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (f.y <= f.targetY || f.vy > -1.2) {
        explodeFirework(f.x, f.y, f.color);
        fireworks.splice(i, 1);
      }
    }

    // Sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.045;
      sp.vx *= 0.985;
      sp.alpha -= sp.decay;
      if (sp.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = sp.alpha;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Confetti
    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i];
      c.x += c.vx;
      c.y += c.vy;
      c.rot += c.vrot;
      if (c.y > ch + 20) {
        confetti.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    requestAnimationFrame(renderCanvas);
  }

  resizeCanvas();
  initStars();
  initFloatingHearts();
  window.addEventListener("resize", () => {
    resizeCanvas();
    initStars();
  });
  requestAnimationFrame(renderCanvas);

  // -------------------- 1. Password Protection --------------------
  toggleEyeBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    toggleEyeBtn.textContent = isPassword ? "🙈" : "👁️";
    toggleEyeBtn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  });

  lockForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = passwordInput.value.trim();

    if (entered === CORRECT_CODE) {
      lockError.textContent = "";
      isUnlocked = true;
      lockScreen.classList.add("unlocked");
      document.body.classList.remove("locked");
      mainContent.classList.add("visible");

      // Show first slide cleanly & fire welcome celebration
      showSlide(0, false);
      triggerCelebration();
      spawnHeartsAnimation("burst", window.innerWidth / 2, window.innerHeight / 2, 22);

      // Periodic gentle fireworks in the background
      if (!autoFireworkTimer) {
        autoFireworkTimer = setInterval(() => {
          if (isUnlocked) launchFirework();
        }, 3600);
      }

      // Scroll smoothly to top of welcome view
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      lockError.textContent = "Oops! Try Again My Love ❤️";
      lockCard.classList.remove("shake");
      void lockCard.offsetWidth;
      lockCard.classList.add("shake");
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  // Hero action buttons
  celebrateBtn.addEventListener("click", () => {
    triggerCelebration();
    const rect = celebrateBtn.getBoundingClientRect();
    spawnHeartsAnimation("fountain", rect.left + rect.width / 2, rect.top, 20);
  });

  // -------------------- 3. 12 Personal Photo Slides --------------------

  function spawnStageSparkles() {
    if (!slideStage) return;
    const rect = slideStage.getBoundingClientRect();
    const sparkleIcons = ["✨", "✦", "✧", "⋆", "💫"];
    const count = 14;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "sparkle-burst-dot";
      el.textContent = sparkleIcons[i % sparkleIcons.length];
      const onX = rect.left + Math.random() * rect.width;
      const onY = rect.top + Math.random() * rect.height;
      el.style.left = `${onX}px`;
      el.style.top = `${onY}px`;
      el.style.fontSize = `${Math.random() * 14 + 12}px`;
      el.style.color = i % 2 === 0 ? "#d49e8d" : "#b37463";
      el.style.setProperty("--sx", `${(Math.random() - 0.5) * 90}px`);
      el.style.setProperty("--sy", `${(Math.random() - 0.5) * 90 - 25}px`);
      heartBurstLayer.appendChild(el);
      setTimeout(() => el.remove(), 1200);
    }
  }

  function buildDots() {
    slideDots.innerHTML = "";
    PHOTOS.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slide-dot" + (idx === currentSlide ? " active" : "");
      dot.setAttribute("aria-label", `Go to slide ${idx + 1} of ${PHOTOS.length}`);
      dot.addEventListener("click", () => {
        showSlide(idx, true);
        if (isAutoplayOn) restartAutoplayTimer();
      });
      slideDots.appendChild(dot);
    });
  }

  function preloadPhotos() {
    PHOTOS.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }

  function showSlide(index, animate = true) {
    currentSlide = (index + PHOTOS.length) % PHOTOS.length;
    const item = PHOTOS[currentSlide];

    const applyContent = () => {
      slidePhoto.src = item.src;
      slidePhoto.alt = `Memory ${currentSlide + 1} of ${PHOTOS.length}`;
      slideBgBlur.style.backgroundImage = `url("${item.src}")`;
      slideCaption.textContent = item.caption;
      slideCounter.textContent = `${currentSlide + 1} / ${PHOTOS.length}`;
      slideProgressFill.style.width = `${((currentSlide + 1) / PHOTOS.length) * 100}%`;

      // Update dots
      const dots = slideDots.querySelectorAll(".slide-dot");
      dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));

      // Trigger realistic cinematic opening + shimmer sweep + sparkle burst around the frame
      slidePhoto.classList.remove("ken-burns", "opening");
      slideStage.classList.remove("sparkle-sweep");
      void slidePhoto.offsetWidth;
      slidePhoto.classList.add("opening");
      slideStage.classList.add("sparkle-sweep");
      if (animate) spawnStageSparkles();

      // Update Next button hint on last slide
      if (currentSlide === PHOTOS.length - 1) {
        nextBtn.textContent = "Next Step 💕 →";
      } else {
        nextBtn.textContent = "Next ❯";
      }
    };

    if (!animate) {
      applyContent();
      return;
    }

    slidePhoto.classList.add("switching");
    slideCaption.classList.add("switching");
    setTimeout(() => {
      applyContent();
      slidePhoto.classList.remove("switching");
      slideCaption.classList.remove("switching");
    }, 220);
  }

  function goToFinalSurprise() {
    stopAutoplay();
    goToStep(3);
  }

  nextBtn.addEventListener("click", () => {
    if (currentSlide === PHOTOS.length - 1) {
      goToFinalSurprise();
    } else {
      showSlide(currentSlide + 1, true);
      if (isAutoplayOn) restartAutoplayTimer();
    }
  });

  prevBtn.addEventListener("click", () => {
    showSlide(currentSlide - 1, true);
    if (isAutoplayOn) restartAutoplayTimer();
  });

  function restartAutoplayTimer() {
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => {
      if (currentSlide === PHOTOS.length - 1) {
        showSlide(0, true);
      } else {
        showSlide(currentSlide + 1, true);
      }
    }, SLIDE_INTERVAL_MS);
  }

  function startAutoplay() {
    isAutoplayOn = true;
    autoplayBtn.classList.add("active");
    autoplayBtn.textContent = "⏸ Pause Auto";
    restartAutoplayTimer();
  }

  function stopAutoplay() {
    isAutoplayOn = false;
    autoplayBtn.classList.remove("active");
    autoplayBtn.textContent = "▶ Auto Slideshow";
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  autoplayBtn.addEventListener("click", () => {
    if (isAutoplayOn) stopAutoplay();
    else startAutoplay();
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!isUnlocked) return;
    if (e.key === "ArrowRight") {
      if (currentSlide < PHOTOS.length - 1) showSlide(currentSlide + 1, true);
    } else if (e.key === "ArrowLeft") {
      showSlide(currentSlide - 1, true);
    } else if (e.key === "Escape" && hugOverlay.classList.contains("active")) {
      hugOverlay.classList.remove("active");
    }
  });

  // Touch swipe navigation on mobile
  slideStage.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slideStage.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        if (currentSlide === PHOTOS.length - 1) goToFinalSurprise();
        else showSlide(currentSlide + 1, true);
      } else {
        showSlide(currentSlide - 1, true);
      }
      if (isAutoplayOn) restartAutoplayTimer();
    }
  }, { passive: true });

  buildDots();
  preloadPhotos();

  // -------------------- 4. Special Love Button & 5 Heart Animations --------------------
  const HEART_EMOJIS = ["🌹", "🤍", "🩷", "💛", "💕", "🌸", "❤️", "✨"];

  function spawnHeartsAnimation(styleKey, originX, originY, count = 26) {
    const startX = originX !== undefined ? originX : window.innerWidth / 2;
    const startY = originY !== undefined ? originY : window.innerHeight * 0.65;

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "flying-heart";
      el.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
      const size = Math.random() * 20 + 18;
      el.style.fontSize = `${size}px`;

      if (styleKey === "fountain") {
        el.style.left = `${startX + (Math.random() - 0.5) * 140}px`;
        el.style.top = `${startY}px`;
        el.style.setProperty("--sway", `${(Math.random() - 0.5) * 180}px`);
        const dur = Math.random() * 1.4 + 2.2;
        el.style.animation = `floatUpWave ${dur}s ease-out ${Math.random() * 0.35}s forwards`;
      } else if (styleKey === "burst") {
        el.style.left = `${startX}px`;
        el.style.top = `${startY}px`;
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const dist = Math.random() * 170 + 95;
        el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
        el.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
        el.style.setProperty("--rot", `${(Math.random() - 0.5) * 90}deg`);
        const dur = Math.random() * 0.7 + 1.25;
        el.style.animation = `radialBurst ${dur}s cubic-bezier(0.22, 1, 0.36, 1) forwards`;
      } else if (styleKey === "spiral") {
        el.style.left = `${startX + (Math.random() - 0.5) * 80}px`;
        el.style.top = `${startY + 20}px`;
        el.style.setProperty("--sway", `${(i % 2 === 0 ? 1 : -1) * (Math.random() * 120 + 55)}px`);
        const dur = Math.random() * 1.2 + 2.6;
        el.style.animation = `spiralRise ${dur}s ease-in-out ${i * 0.04}s forwards`;
      } else if (styleKey === "rain") {
        el.style.left = `${Math.random() * 96 + 2}vw`;
        el.style.top = `-24px`;
        el.style.setProperty("--sway", `${(Math.random() - 0.5) * 90}px`);
        const dur = Math.random() * 1.6 + 2.4;
        el.style.animation = `heartRain ${dur}s linear ${Math.random() * 0.6}s forwards`;
      } else {
        // twin arcs
        const side = i % 2 === 0 ? -1 : 1;
        el.style.left = `${startX}px`;
        el.style.top = `${startY}px`;
        el.style.setProperty("--tx", `${side * (Math.random() * 150 + 70)}px`);
        el.style.setProperty("--ty", `${-(Math.random() * 150 + 90)}px`);
        const dur = Math.random() * 0.9 + 1.5;
        el.style.animation = `twinArc ${dur}s ease-out ${i * 0.03}s forwards`;
      }

      heartBurstLayer.appendChild(el);
      setTimeout(() => el.remove(), 4200);
    }
  }

  loveBtn.addEventListener("click", () => {
    // Pick a different random message every time
    let msgIdx;
    do {
      msgIdx = Math.floor(Math.random() * LOVE_MESSAGES.length);
    } while (msgIdx === lastLoveMsgIdx && LOVE_MESSAGES.length > 1);
    lastLoveMsgIdx = msgIdx;

    // Cycle to a different heart animation style on every click
    const anim = HEART_ANIMATION_NAMES[heartAnimIdx % HEART_ANIMATION_NAMES.length];
    heartAnimIdx += 1;

    loveBtn.classList.remove("pop");
    void loveBtn.offsetWidth;
    loveBtn.classList.add("pop");

    loveMsgText.classList.add("refresh");
    setTimeout(() => {
      loveMsgText.textContent = LOVE_MESSAGES[msgIdx];
      loveStyleTag.textContent = anim.label;
      loveMsgText.classList.remove("refresh");
    }, 170);

    const rect = loveBtn.getBoundingClientRect();
    spawnHeartsAnimation(anim.key, rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
  });

  // -------------------- 5. Interactive Envelope Message Box --------------------
  function setEnvelopeOpen(openState) {
    isEnvelopeOpen = openState;
    envelope.classList.toggle("open", isEnvelopeOpen);
    letterPaper.classList.toggle("open", isEnvelopeOpen);
    envelope.setAttribute("aria-expanded", String(isEnvelopeOpen));
    envelopeToggleBtn.textContent = isEnvelopeOpen ? "Close Envelope 💌" : "Open Message 💌";

    if (isEnvelopeOpen) {
      const rect = envelope.getBoundingClientRect();
      spawnHeartsAnimation("fountain", rect.left + rect.width / 2, rect.top + 30, 16);
    }
  }

  envelope.addEventListener("click", () => setEnvelopeOpen(!isEnvelopeOpen));
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setEnvelopeOpen(!isEnvelopeOpen);
    }
  });
  envelopeToggleBtn.addEventListener("click", () => setEnvelopeOpen(!isEnvelopeOpen));

  // -------------------- 7. Final Surprise Hug Animation --------------------
  hugBtn.addEventListener("click", () => {
    hugOverlay.classList.add("active");
    triggerCelebration();
    spawnHeartsAnimation("rain", window.innerWidth / 2, 0, 34);
    spawnHeartsAnimation("burst", window.innerWidth / 2, window.innerHeight / 2, 32);
    setTimeout(() => {
      spawnHeartsAnimation("fountain", window.innerWidth / 2, window.innerHeight, 26);
    }, 450);
  });

  closeHugBtn.addEventListener("click", () => {
    hugOverlay.classList.remove("active");
  });

  hugOverlay.addEventListener("click", (e) => {
    if (e.target === hugOverlay) hugOverlay.classList.remove("active");
  });

  // -------------------- 8. Music Toggle (music.mp3 or Romantic Web Audio Synth) --------------------
  function playSynthChord(notes, time, duration) {
    if (!audioCtx) return;
    notes.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(0.032, time + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(time);
      osc.stop(time + duration + 0.05);
    });
  }

  function startRomanticSynth() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Gentle romantic music-box arpeggio progression (Fmaj7 - Dm7 - Bbmaj7 - C7)
    const progression = [
      [261.63, 329.63, 392.00, 523.25], // C major gentle
      [220.00, 261.63, 329.63, 440.00], // A minor
      [174.61, 220.00, 261.63, 349.23], // F major
      [196.00, 246.94, 293.66, 392.00]  // G major
    ];
    let step = 0;

    const scheduleNext = () => {
      if (!isMusicPlaying || !usingSynthFallback) return;
      const chord = progression[step % progression.length];
      const now = audioCtx.currentTime;
      chord.forEach((note, idx) => {
        playSynthChord([note], now + idx * 0.42, 2.2);
      });
      // Soft high sparkle melody note
      const melodyNote = chord[3] * 2;
      playSynthChord([melodyNote], now + 1.2, 1.8);
      step++;
      synthLoopTimer = setTimeout(scheduleNext, 2600);
    };

    usingSynthFallback = true;
    scheduleNext();
  }

  function stopRomanticSynth() {
    if (synthLoopTimer) {
      clearTimeout(synthLoopTimer);
      synthLoopTimer = null;
    }
  }

  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    musicToggle.classList.toggle("playing", playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicLabel.textContent = playing ? "Music On" : "Play Music";
  }

  musicToggle.addEventListener("click", async () => {
    if (isMusicPlaying) {
      if (bgAudio) bgAudio.pause();
      stopRomanticSynth();
      updateMusicUI(false);
      return;
    }

    // Try optional local music.mp3 first; gracefully fall back to gentle romantic synth
    if (bgAudio && bgAudio.getAttribute("src")) {
      try {
        bgAudio.volume = 0.55;
        await bgAudio.play();
        usingSynthFallback = false;
        updateMusicUI(true);
        return;
      } catch (_err) {
        // Fallback when music.mp3 is absent or blocked
      }
    }

    startRomanticSynth();
    updateMusicUI(true);
  });

  // -------------------- 9. Opinion / Note Box (localStorage + Optional DB Hook) --------------------
  // To save online to a database (e.g., Formspree, Google Apps Script, Firebase/Supabase REST endpoint),
  // paste your endpoint URL below:
  const DATABASE_ENDPOINT_URL = "";
  const STORAGE_KEY = "nandini_ammaadi_2027_opinions";

  const opinionForm = document.getElementById("opinion-form");
  const opinionNameInput = document.getElementById("opinion-name");
  const opinionTextInput = document.getElementById("opinion-text");
  const copyOpinionBtn = document.getElementById("copy-opinion-btn");
  const opinionStatus = document.getElementById("opinion-status");
  const savedCountEl = document.getElementById("saved-count");
  const savedListEl = document.getElementById("saved-opinions-list");

  function loadOpinions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function persistOpinions(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_err) {
      // Ignore storage quota / sandbox restrictions gracefully
    }
  }

  function renderOpinions(items) {
    if (!savedListEl || !savedCountEl) return;
    savedCountEl.textContent = String(items.length);
    savedListEl.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "saved-hint";
      empty.textContent = "No notes saved yet — be the first to write something sweet, Ammaadi 💛";
      savedListEl.appendChild(empty);
      return;
    }

    items.forEach((entry) => {
      const card = document.createElement("div");
      card.className = "saved-note-card";

      const meta = document.createElement("div");
      meta.className = "saved-note-meta";

      const left = document.createElement("span");
      left.textContent = `${entry.name} • ${entry.time}`;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "saved-note-delete";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        const updated = loadOpinions().filter((x) => x.id !== entry.id);
        persistOpinions(updated);
        renderOpinions(updated);
      });

      meta.appendChild(left);
      meta.appendChild(delBtn);

      const body = document.createElement("p");
      body.className = "saved-note-text";
      body.textContent = entry.message;

      card.appendChild(meta);
      card.appendChild(body);
      savedListEl.appendChild(card);
    });
  }

  if (opinionForm) {
    renderOpinions(loadOpinions());

    opinionForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (opinionNameInput.value || "Nandini (Ammaadi 💛)").trim();
      const message = opinionTextInput.value.trim();
      if (!message) return;

      const entry = {
        id: String(Date.now()),
        name,
        message,
        time: new Date().toLocaleString()
      };

      const existing = loadOpinions();
      existing.unshift(entry);
      persistOpinions(existing);
      renderOpinions(existing);

      opinionTextInput.value = "";
      opinionStatus.textContent = "Saved with love, Ammaadi! 💛";

      // Optional remote database sync when DATABASE_ENDPOINT_URL is configured
      if (DATABASE_ENDPOINT_URL) {
        try {
          await fetch(DATABASE_ENDPOINT_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(entry)
          });
          opinionStatus.textContent = "Saved online & locally, Ammaadi! 💛";
        } catch (_err) {
          opinionStatus.textContent = "Saved locally on this device (online DB unreachable) 💛";
        }
      }

      const rect = opinionForm.getBoundingClientRect();
      spawnHeartsAnimation("fountain", rect.left + rect.width / 2, rect.top + 40, 18);
    });
  }

  if (copyOpinionBtn) {
    copyOpinionBtn.addEventListener("click", () => {
      const txt = opinionTextInput.value.trim();
      const targetText = txt || (loadOpinions()[0] ? loadOpinions()[0].message : "");
      if (!targetText) {
        opinionStatus.textContent = "Write a note first to copy it 💛";
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(targetText).then(() => {
          opinionStatus.textContent = "Note copied! You can paste & send it anytime 📋💛";
        }).catch(() => {
          opinionStatus.textContent = "Ready to select and copy your saved note 💛";
        });
      } else {
        const temp = document.createElement("textarea");
        temp.value = targetText;
        document.body.appendChild(temp);
        temp.select();
        try { document.execCommand("copy"); } catch (_e) {}
        document.body.removeChild(temp);
        opinionStatus.textContent = "Note copied! 📋💛";
      }
    });
  }

  // -------------------- Step-by-Step Navigation Controller --------------------
  const TOTAL_STEPS = 6;
  let currentStep = 1;
  const stepScreens = document.querySelectorAll(".step-screen");
  const stepPillsEl = document.getElementById("step-pills");
  const stepLabelEl = document.getElementById("step-label");

  function renderStepPills() {
    if (!stepPillsEl) return;
    stepPillsEl.innerHTML = "";
    for (let i = 1; i <= TOTAL_STEPS; i++) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "step-pill" + (i === currentStep ? " active" : i < currentStep ? " visited" : "");
      pill.setAttribute("aria-label", `Go to step ${i} of ${TOTAL_STEPS}`);
      pill.addEventListener("click", () => goToStep(i));
      stepPillsEl.appendChild(pill);
    }
    if (stepLabelEl) stepLabelEl.textContent = `Step ${currentStep} of ${TOTAL_STEPS}`;
  }

  function goToStep(stepNum) {
    const target = Math.max(1, Math.min(TOTAL_STEPS, Number(stepNum)));
    if (target !== 2) stopAutoplay();
    currentStep = target;

    stepScreens.forEach((sec) => {
      const s = Number(sec.getAttribute("data-step"));
      sec.classList.toggle("active", s === currentStep);
    });

    renderStepPills();
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Little sparkle burst on step transitions
    if (currentStep === 2) {
      showSlide(currentSlide, true);
    } else if (currentStep === 5) {
      finalSection.classList.add("spotlight");
      triggerCelebration();
      setTimeout(() => finalSection.classList.remove("spotlight"), 2200);
    } else if (currentStep === 1) {
      triggerCelebration();
    }
  }

  document.querySelectorAll("[data-goto-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToStep(btn.getAttribute("data-goto-step"));
    });
  });

  renderStepPills();
})();
