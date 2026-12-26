import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFrameSequence } from "../hooks/useFrameSequence";

export default function ScrollCanvas({ scrollProgress }) {
  const canvasRef = useRef(null);
  const { loadProgress, isLoaded } = useFrameSequence(canvasRef, scrollProgress);

  return (
    <>
      <canvas
        ref={canvasRef}
        id="sequence-canvas"
        aria-label="Scroll-controlled water lily background sequence"
        className="absolute inset-0 h-full w-full block bg-[#070C08]"
      />

      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="sequence-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#070C08]/80 backdrop-blur-md"
            aria-live="polite"
          >
            <div className="w-[min(260px,70vw)] h-[2px] rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#9D7AF2] to-[#E7C25C] transition-[width] duration-150"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#F5F5F3]/80">
              Loading Studio &middot; {loadProgress}%
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
