import { motion, useTransform } from "framer-motion";
import { ArrowUpRight, Asterisk, LayoutGrid, Sparkles } from "lucide-react";
import { HERO_TAGS } from "../data/siteData";

export default function Part1Hero({ scrollProgress, onBookClick }) {
  const opacity = useTransform(scrollProgress, [0, 0.14, 0.22], [1, 1, 0]);
  const y = useTransform(scrollProgress, [0, 0.22], [0, -32]);
  const pointerEvents = useTransform(scrollProgress, (v) =>
    v < 0.2 ? "auto" : "none"
  );

  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className="absolute inset-0 z-10 p-3 sm:p-4"
    >
      {/* Subtle dark edge scrims preserving the glowing lily center */}
      <div className="editorial-scrim-part1 absolute inset-0 pointer-events-none" />

      <div className="relative flex h-full w-full flex-col justify-between rounded-[22px] border border-white/20 px-6 pb-6 pt-24 sm:px-10 sm:pb-8 sm:pt-28 lg:px-12 lg:pb-10">
        {/* Middle Band: Left & Right Weighted, Center Completely Open */}
        <div className="my-auto flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Left Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[230px] shrink-0"
          >
            <p className="font-display text-2xl sm:text-[1.75rem] lg:text-[2rem] font-normal uppercase leading-[0.98] tracking-[-0.025em] text-[#F5F5F3]">
              SOURCE
              <br />
              OF STILL
              <br />
              ENERGY/
            </p>
            <p className="mt-4 text-xs font-light leading-relaxed text-[#F5F5F3]/65">
              Where breath slows down and inner strength begins.
            </p>
          </motion.div>

          {/* Right Stacked Hero Display Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="ml-auto max-w-[min(500px,100%)] text-right"
          >
            <h1 className="font-tight text-[clamp(2.35rem,5.4vw,5.1rem)] font-normal uppercase leading-[0.9] tracking-[-0.035em] text-[#F5F5F3]">
              <span className="block">MINDFUL</span>
              <span className="block">YOGA &amp;</span>
              <span className="block">STRENGTH</span>
            </h1>

            <div className="mt-5 sm:mt-7 flex items-center justify-end gap-4 sm:gap-6">
              <p className="max-w-[270px] text-[11px] sm:text-xs font-light leading-relaxed text-[#F5F5F3]/75 text-right">
                We guide <strong className="font-semibold text-white">intentional practices</strong>{" "}
                that ground you. From breathwork to functional strength &mdash; we help you
                reconnect, not just work out.
              </p>

              <button
                type="button"
                onClick={onBookClick}
                aria-label="Scroll to trial booking"
                className="group inline-flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border border-white/75 bg-[#0A0F0B]/30 backdrop-blur-md text-[#F5F5F3] transition-all duration-300 hover:bg-[#F5F5F3] hover:text-[#0A0F0B] hover:border-[#F5F5F3] cursor-pointer"
              >
                <ArrowUpRight
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Band: Left Contrast Card Pair + Right Pill Tags */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          {/* Bottom-Left Contrast Card Pair */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-stretch gap-3 sm:gap-3.5"
          >
            {/* Solid Off-White Card */}
            <article className="flex w-[152px] sm:w-[172px] min-h-[144px] sm:min-h-[168px] flex-col justify-between rounded-[18px] bg-[#F5F5F3] p-4 text-[#111512] shadow-2xl shadow-black/35 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-[#111512]">
                  <LayoutGrid className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium leading-tight text-[#111512]/75">
                  Practices that
                  <br />
                  ground daily
                </span>
              </div>
              <div>
                <p className="font-tight text-4xl sm:text-[2.65rem] font-normal leading-none tracking-[-0.04em]">
                  92%
                </p>
                <p className="mt-1.5 text-[10px] font-medium leading-snug text-[#111512]/70">
                  Feel calmer &amp; stronger after one session
                </p>
              </div>
            </article>

            {/* Dark Frosted Glass Card */}
            <article className="glass-panel-violet flex w-[152px] sm:w-[172px] min-h-[144px] sm:min-h-[168px] flex-col justify-between rounded-[18px] p-4 text-[#F5F5F3] shadow-2xl shadow-black/35 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-sm sm:text-base font-normal leading-[1.08] tracking-[-0.02em]">
                  Renew
                  <br />
                  your rhythm
                </h2>
                <Sparkles className="h-4 w-4 shrink-0 text-[#E7C25C]" strokeWidth={1.6} />
              </div>
              <p className="text-[10px] sm:text-[11px] font-light leading-snug text-[#F5F5F3]/75">
                Intentional movement and guided breath crafted to build lasting energy.
              </p>
            </article>
          </motion.div>

          {/* Bottom-Right Pill Tags */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start lg:items-end gap-2"
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-[#E7C25C]"
                aria-hidden="true"
              >
                <Asterisk className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
              <span className="inline-flex h-7 items-center rounded-full border border-white/30 bg-black/35 px-3.5 backdrop-blur-md font-display text-[10px] uppercase tracking-[0.12em] text-[#F5F5F3]/90">
                {HERO_TAGS[0]}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2">
              {HERO_TAGS.slice(1).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex h-7 items-center rounded-full border border-white/30 bg-black/35 px-3.5 backdrop-blur-md font-display text-[10px] uppercase tracking-[0.12em] text-[#F5F5F3]/90 transition hover:border-[#9D7AF2]/70 hover:bg-[#9D7AF2]/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
