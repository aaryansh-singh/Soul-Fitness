(() => {
  const FRAME_COUNT = 235;
  const FRAME_DIR = "Asset/Clip";
  const CONCURRENCY = 10;
  const SMOOTHING = 0.14;
  const HERO_FADE_END = 0.18;

  const canvas = document.getElementById("sequence-canvas");
  const ctx = canvas.getContext("2d");
  const loader = document.getElementById("loader");
  const loaderBar = document.getElementById("loader-bar");
  const loaderText = document.getElementById("loader-text");
  const hero = document.getElementById("hero");
  const bgScrim = document.querySelector(".bg-scrim");
  const exploreBtn = document.getElementById("explore-btn");
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("drawer");
  const drawerClose = document.getElementById("drawer-close");
  const drawerBackdrop = document.getElementById("drawer-backdrop");

  const images = new Array(FRAME_COUNT);
  const loaded = new Array(FRAME_COUNT).fill(false);

  let loadedCount = 0;
  let lastDrawnIndex = -1;
  let targetFrame = 0;
  let currentFrame = 0;
  let rafId = null;

  function framePath(index) {
    const num = String(index + 1).padStart(3, "0");
    return `${FRAME_DIR}/ezgif-frame-${num}.png`;
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lastDrawnIndex = -1;
    renderFrame(Math.round(currentFrame));
  }

  function findClosestLoadedFrame(index) {
    if (loaded[index]) return index;
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      if (index - offset >= 0 && loaded[index - offset]) return index - offset;
      if (index + offset < FRAME_COUNT && loaded[index + offset]) return index + offset;
    }
    return -1;
  }

  function renderFrame(index) {
    const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, index));
    const drawIndex = findClosestLoadedFrame(clamped);
    if (drawIndex === -1 || drawIndex === lastDrawnIndex) return;

    const img = images[drawIndex];
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const viewRatio = vw / vh;

    let drawW, drawH, offsetX, offsetY;
    if (viewRatio > imgRatio) {
      drawW = vw;
      drawH = vw / imgRatio;
      offsetX = 0;
      offsetY = (vh - drawH) / 2;
    } else {
      drawH = vh;
      drawW = vh * imgRatio;
      offsetX = (vw - drawW) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, vw, vh);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnIndex = drawIndex;
  }

  function updateHeroFade(progress) {
    const fade = 1 - Math.min(1, progress / HERO_FADE_END);
    const eased = fade * fade;
    hero.style.opacity = eased.toFixed(3);
    hero.style.transform = `translateY(${((1 - eased) * -22).toFixed(1)}px)`;
    hero.style.visibility = eased <= 0.01 ? "hidden" : "visible";
    bgScrim.style.opacity = eased.toFixed(3);
  }

  function updateTargetFromScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) {
      targetFrame = 0;
      updateHeroFade(0);
      return;
    }
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const progress = Math.max(0, Math.min(1, scrollTop / maxScroll));
    targetFrame = progress * (FRAME_COUNT - 1);
    updateHeroFade(progress);
  }

  function scrollToFraction(fraction) {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: Math.max(0, Math.min(1, fraction)) * maxScroll,
      behavior: "smooth",
    });
  }

  function tick() {
    const diff = targetFrame - currentFrame;
    if (Math.abs(diff) < 0.05) {
      currentFrame = targetFrame;
      renderFrame(Math.round(currentFrame));
      rafId = null;
      return;
    }
    currentFrame += diff * SMOOTHING;
    renderFrame(Math.round(currentFrame));
    rafId = requestAnimationFrame(tick);
  }

  function requestTick() {
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function updateProgress() {
    const pct = Math.round((loadedCount / FRAME_COUNT) * 100);
    loaderBar.style.width = `${pct}%`;
    loaderText.textContent = `Loading ${pct}%`;
    if (loadedCount === FRAME_COUNT) {
      loader.classList.add("hidden");
    }
  }

  function loadFrame(index) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.src = framePath(index);

      const finish = (ok) => {
        if (ok) {
          images[index] = img;
          loaded[index] = true;
          if (index === 0) {
            renderFrame(0);
          } else if (Math.abs(Math.round(currentFrame) - index) <= 1) {
            lastDrawnIndex = -1;
            renderFrame(Math.round(currentFrame));
          }
        }
        loadedCount++;
        updateProgress();
        resolve();
      };

      img.onload = () => finish(true);
      img.onerror = () => finish(false);
    });
  }

  async function preloadAllFrames() {
    await loadFrame(0);

    let nextIndex = 1;
    async function worker() {
      while (nextIndex < FRAME_COUNT) {
        const i = nextIndex++;
        await loadFrame(i);
      }
    }

    const workers = [];
    for (let w = 0; w < CONCURRENCY; w++) {
      workers.push(worker());
    }
    await Promise.all(workers);
  }

  function setDrawerOpen(isOpen) {
    drawer.classList.toggle("open", isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  menuToggle.addEventListener("click", () => setDrawerOpen(true));
  drawerClose.addEventListener("click", () => setDrawerOpen(false));
  drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));

  exploreBtn.addEventListener("click", () => scrollToFraction(0.32));

  document.querySelectorAll("[data-scroll]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = parseFloat(el.getAttribute("data-scroll"));
      if (!Number.isNaN(target)) {
        setDrawerOpen(false);
        scrollToFraction(target);
      }
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      setDrawerOpen(false);
    }
  });

  window.addEventListener("scroll", () => {
    updateTargetFromScroll();
    requestTick();
  }, { passive: true });

  window.addEventListener("resize", resizeCanvas);

  resizeCanvas();
  updateTargetFromScroll();
  currentFrame = targetFrame;
  preloadAllFrames();
})();
