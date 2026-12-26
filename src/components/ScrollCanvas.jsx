import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFrameSequence } from "../hooks/useFrameSequence";

export default function ScrollCanvas({ scrollProgress }) {
  const canvasRef = useRef(null);
  const { loadProgress, isReady, isLoaded } = useFrameSequence(
    canvasRef,
    scrollProgress
  );

  return (
    <>
      <canvas
        ref={canvasRef}
        id="sequence-canvas"
        aria-label="Scroll-controlled water lily background sequence"
        className="absolute inset-0 h-full w-full block bg-[#070C08]"
      />

      {/* Full-screen loader only until the very first frame is ready */}
      <AnimatePresence>
        {!isReady && (
          <motion.div
            key="sequence-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#070C08]/85 backdrop-blur-md pointer-events-none"
            aria-live="polite"
          >
            <div className="w-[min(220px,65vw)] h-[2px] rounded-full bg-white/15 overflow-hidden">
              <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-[#9D7AF2] to-[#E7C25C]" />
            </div>
            <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#F5F5F3]/80">
              Loading Studio
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Non-blocking hairline progress bar while remaining frames stream in */}
      <AnimatePresence>
        {isReady && !isLoaded && (
          <motion.div
            key="sequence-stream-bar"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-40 h-[2px] bg-white/5 pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="h-full bg-gradient-to-r from-[#9D7AF2] to-[#E7C25C] transition-[width] duration-200"
              style={{ width: `${loadProgress}%` }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
