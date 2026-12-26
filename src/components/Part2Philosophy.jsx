import { motion, useTransform } from "framer-motion";
import { PHILOSOPHY_METRICS } from "../data/siteData";

export default function Part2Philosophy({ scrollProgress }) {
  const opacity = useTransform(
    scrollProgress,
    [0.2, 0.27, 0.41, 0.48],
    [0, 1, 1, 0]
  );
  const y = useTransform(scrollProgress, [0.2, 0.27, 0.41, 0.48], [28, 0, 0, -24]);
  const pointerEvents = useTransform(scrollProgress, (v) =>
    v >= 0.21 && v <= 0.47 ? "auto" : "none"
  );

  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className="absolute inset-0 z-10 p-3 sm:p-4"
    >
      <div className="editorial-scrim-sides absolute inset-0 pointer-events-none" />

      <div className="relative flex h-full w-full flex-col justify-between rounded-[22px] border border-white/15 px-6 pb-8 pt-24 sm:px-10 sm:pt-28 lg:px-12">
        {/* Left & Right Balanced Copy Leaving Center Flower Clear */}
        <div className="my-auto grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,300px)_1fr_minmax(0,360px)] md:items-center">
          {/* Left Heading */}
          <div>
            <p className="mb-3 font-display text-[10px] uppercase tracking-[0.22em] text-[#E7C25C]/90">
              Deep Focus &middot; Philosophy
            </p>
            <h2 className="font-tight text-4xl sm:text-5xl lg:text-[3.4rem] font-normal uppercase leading-[0.94] tracking-[-0.03em] text-[#F5F5F3]">
              ROOTED
              <br />
              IN FOCUS/
            </h2>
          </div>

          {/* Open Center Spacer for the Zoomed Water Lily */}
          <div className="hidden md:block" aria-hidden="true" />

          {/* Right Editorial Statement */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6 md:text-right">
            <p className="text-xs sm:text-sm font-light leading-relaxed text-[#F5F5F3]/85">
              At <strong className="font-medium text-white">Soul Fitness</strong> in Katara
              Hills, Bhopal, we blend traditional yoga alignment, mindful breathwork, and
              modern functional training &mdash; delivered inside small, personal batches
              where every body is truly seen.
            </p>
            <p className="mt-3 font-display text-[10px] uppercase tracking-[0.18em] text-[#9D7AF2]">
              F-6 &middot; Tulip Spring Valley &middot; Bhopal
            </p>
          </div>
        </div>

        {/* Bottom Compact Key Metrics */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:max-w-[920px] md:mx-auto w-full">
          {PHILOSOPHY_METRICS.map((metric, idx) => (
            <div
              key={metric.title}
              className="glass-panel rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 transition duration-300 hover:border-[#9D7AF2]/45"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-[#F5F5F3]">
                  {metric.title}
                </h3>
                <span className="font-display text-[10px] text-[#E7C25C]/80">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] font-light leading-snug text-[#F5F5F3]/65">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
