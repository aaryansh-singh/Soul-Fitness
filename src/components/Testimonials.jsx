import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../data/siteData";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-[#0A0F0B] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#E7C25C]/90">
              Community Voices
            </p>
            <h2 className="mt-2 font-tight text-3xl sm:text-5xl font-normal uppercase tracking-[-0.03em] text-[#F5F5F3]">
              Stories from Katara Hills
            </h2>
          </div>
          <p className="max-w-xs text-xs sm:text-sm font-light text-[#F5F5F3]/60">
            Real reflections from neighbours practicing yoga, breathwork, and functional
            strength across Bhopal.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="glass-panel flex flex-col justify-between rounded-3xl p-6 transition duration-300 hover:border-[#9D7AF2]/50"
            >
              <div>
                <div className="flex items-center gap-1 text-[#E7C25C]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-3.5 w-3.5 fill-current"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="mt-4 text-xs sm:text-[13px] font-light leading-relaxed text-[#F5F5F3]/80">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-display text-sm font-medium text-[#F5F5F3]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-[11px] font-light text-[#F5F5F3]/55">
                  {item.area}
                </p>
                <p className="mt-1.5 font-display text-[10px] uppercase tracking-[0.12em] text-[#9D7AF2]">
                  {item.program}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
