import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 235;
const FRAME_DIR = "/Asset/Clip";
const SMOOTHING = 0.14;

function getConcurrency() {
  if (typeof window === "undefined") return 6;
  const isSmallScreen = window.innerWidth < 768;
  const lowCores =
    typeof navigator !== "undefined" &&
    navigator.hardwareConcurrency &&
    navigator.hardwareConcurrency <= 4;
  return isSmallScreen || lowCores ? 4 : 8;
}

function getMaxDpr() {
  if (typeof window === "undefined") return 1.5;
  return window.innerWidth < 768 ? 1.5 : 2;
}

function framePath(index) {
  const num = String(index + 1).padStart(3, "0");
  return `${FRAME_DIR}/ezgif-frame-${num}.webp`;
}

/**
 * Build a keyframe-first preload order (excluding frame 0, which loads first):
 * - Pass 1: every 4th frame (instant smooth scrubbing across full timeline)
 * - Pass 2: remaining even frames
 * - Pass 3: remaining odd frames
 */
function buildPreloadOrder() {
  const seen = new Set([0]);
  const order = [];
  for (const step of [4, 2, 1]) {
    for (let i = step; i < FRAME_COUNT; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  return order;
}

/**
 * Optimized WebP sequence scroll-animation hook:
 * - Immediate render & dismiss of loader on frame 0
 * - Keyframe-first background preloading with adaptive mobile concurrency
 * - Off-main-thread decode() before painting to avoid scroll jank
 * - Nearest-loaded fallback while scrubbing early
 * - Adaptive DPR-aware object-fit: cover canvas drawing
 * - Smooth requestAnimationFrame interpolation
 */
export function useFrameSequence(canvasRef, scrollProgress) {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const imagesRef = useRef(new Array(FRAME_COUNT));
  const loadedRef = useRef(new Array(FRAME_COUNT).fill(false));
  const lastDrawnRef = useRef(-1);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isCancelled = false;

    function findClosestLoadedFrame(index) {
      if (loadedRef.current[index]) return index;
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        if (index - offset >= 0 && loadedRef.current[index - offset]) {
          return index - offset;
        }
        if (index + offset < FRAME_COUNT && loadedRef.current[index + offset]) {
          return index + offset;
        }
      }
      return -1;
    }

    function renderFrame(index) {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, index));
      const drawIndex = findClosestLoadedFrame(clamped);
      if (drawIndex === -1 || drawIndex === lastDrawnRef.current) return;

      const img = imagesRef.current[drawIndex];
      if (!img) return;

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
      lastDrawnRef.current = drawIndex;
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, getMaxDpr());
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnRef.current = -1;
      renderFrame(Math.round(currentFrameRef.current));
    }

    function tick() {
      if (isCancelled) return;
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) < 0.05) {
        currentFrameRef.current = targetFrameRef.current;
        renderFrame(Math.round(currentFrameRef.current));
        rafRef.current = null;
        return;
      }
      currentFrameRef.current += diff * SMOOTHING;
      renderFrame(Math.round(currentFrameRef.current));
      rafRef.current = requestAnimationFrame(tick);
    }

    function requestTick() {
      if (rafRef.current === null && !isCancelled) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    const unsubscribe = scrollProgress.on("change", (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));
      targetFrameRef.current = clamped * (FRAME_COUNT - 1);
      requestTick();
    });

    let loadedCount = 0;

    function loadFrame(index) {
      return new Promise((resolve) => {
        if (isCancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.src = framePath(index);

        const finish = (ok) => {
          if (isCancelled) {
            resolve();
            return;
          }
          if (ok) {
            imagesRef.current[index] = img;
            loadedRef.current[index] = true;
            if (index === 0) {
              renderFrame(0);
            } else if (Math.abs(Math.round(currentFrameRef.current) - index) <= 1) {
              lastDrawnRef.current = -1;
              renderFrame(Math.round(currentFrameRef.current));
            }
          }
          loadedCount += 1;
          const pct = Math.round((loadedCount / FRAME_COUNT) * 100);
          setLoadProgress(pct);
          if (index === 0) {
            setIsReady(true);
          }
          if (loadedCount === FRAME_COUNT) {
            setIsLoaded(true);
          }
          resolve();
        };

        let settled = false;
        const complete = (ok) => {
          if (settled) return;
          settled = true;
          finish(ok);
        };

        img.onload = () => {
          if (typeof img.decode === "function") {
            img.decode().catch(() => {}).finally(() => complete(true));
          } else {
            complete(true);
          }
        };
        img.onerror = () => complete(false);
      });
    }

    async function preloadAllFrames() {
      await loadFrame(0);

      const queue = buildPreloadOrder();
      const concurrency = getConcurrency();
      let cursor = 0;

      async function worker() {
        while (cursor < queue.length && !isCancelled) {
          const frameIndex = queue[cursor++];
          await loadFrame(frameIndex);
        }
      }

      const workers = [];
      for (let w = 0; w < concurrency; w++) {
        workers.push(worker());
      }
      await Promise.all(workers);
    }

    resizeCanvas();
    const initial = Math.max(0, Math.min(1, scrollProgress.get()));
    targetFrameRef.current = initial * (FRAME_COUNT - 1);
    currentFrameRef.current = targetFrameRef.current;

    window.addEventListener("resize", resizeCanvas);
    preloadAllFrames();

    return () => {
      isCancelled = true;
      unsubscribe();
      window.removeEventListener("resize", resizeCanvas);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [canvasRef, scrollProgress]);

  return { loadProgress, isReady, isLoaded };
}
