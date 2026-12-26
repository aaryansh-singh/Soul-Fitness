import { motion, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROGRAMS, createWhatsAppUrl } from "../data/siteData";

function ProgramCard({ program, onBookClick }) {
  return (
    <article className="group glass-panel rounded-2xl p-4 sm:p-5 transition-all duration-300 hover:border-[#9D7AF2]/60 hover:bg-[#101A13]/75 hover:shadow-[0_0_28px_rgba(157,122,242,0.16)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-display text-[10px] uppercase tracking-[0.18em] text-[#E7C25C]/85">
            {program.index} &middot; {program.tag}
          </span>
          <h3 className="mt-1 font-display text-sm sm:text-base font-medium leading-snug text-[#F5F5F3]">
            {program.title}
          </h3>
        </div>
        <a
          href={createWhatsAppUrl(program.whatsappMsg)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Inquire about ${program.title} on WhatsApp`}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F5F5F3] transition-all duration-300 group-hover:border-[#F5F5F3] group-hover:bg-[#F5F5F3] group-hover:text-[#0A0F0B]"
        >
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </a>
      </div>

      <p className="mt-2 text-[11px] sm:text-xs font-light leading-relaxed text-[#F5F5F3]/70">
        {program.description}
      </p>

      <button
        type="button"
        onClick={onBookClick}
        className="mt-2.5 inline-flex items-center gap-1 font-display text-[10px] uppercase tracking-[0.14em] text-[#9D7AF2] opacity-80 transition hover:opacity-100 hover:text-[#E7C25C] cursor-pointer"
      >
        Book Trial &#8599;
      </button>
    </article>
  );
}

export default function Part3Programs({ scrollProgress, onBookClick }) {
  const opacity = useTransform(
    scrollProgress,
    [0.46, 0.53, 0.67, 0.74],
    [0, 1, 1, 0]
  );
  const y = useTransform(scrollProgress, [0.46, 0.53, 0.67, 0.74], [28, 0, 0, -24]);
  const pointerEvents = useTransform(scrollProgress, (v) =>
    v >= 0.47 && v <= 0.73 ? "auto" : "none"
  );

  const leftPrograms = PROGRAMS.slice(0, 3);
  const rightPrograms = PROGRAMS.slice(3, 6);

  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className="absolute inset-0 z-10 p-3 sm:p-4"
    >
      <div className="editorial-scrim-sides absolute inset-0 pointer-events-none" />

      <div className="relative flex h-full w-full flex-col justify-between rounded-[22px] border border-white/15 px-5 pb-6 pt-20 sm:px-8 sm:pt-24 lg:px-10 overflow-y-auto md:overflow-visible">
        {/* Top Minimal Section Header */}
        <div className="flex flex-col items-center text-center mb-4 md:mb-0">
          <p className="font-display text-[10px] uppercase tracking-[0.24em] text-[#E7C25C]/90">
            Curated Offerings
          </p>
          <h2 className="mt-1 font-tight text-2xl sm:text-3xl lg:text-4xl font-normal uppercase tracking-[-0.025em] text-[#F5F5F3]">
            Programs &amp; Practices
          </h2>
        </div>

        {/* Side-Framed Grid: 3 Left, Open Center Flower, 3 Right */}
        <div className="my-auto grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,330px)_1fr_minmax(0,330px)] lg:items-center lg:gap-4">
          {/* Left Column */}
          <div className="flex flex-col gap-3">
            {leftPrograms.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                onBookClick={onBookClick}
              />
            ))}
          </div>

          {/* Open Breathing Space for Centered Lotus */}
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Right Column */}
          <div className="flex flex-col gap-3">
            {rightPrograms.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                onBookClick={onBookClick}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
