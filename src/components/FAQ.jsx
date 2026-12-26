import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { FAQS } from "../data/siteData";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="relative bg-[#070C08] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[960px] px-6 sm:px-10">
        <div className="text-center">
          <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#9D7AF2]">
            Questions &amp; Answers
          </p>
          <h2 className="mt-2 font-tight text-3xl sm:text-5xl font-normal uppercase tracking-[-0.03em] text-[#F5F5F3]">
            Frequently Asked
          </h2>
        </div>

        <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 sm:py-6 text-left cursor-pointer group"
                >
                  <span className="font-display text-sm sm:text-base font-normal text-[#F5F5F3]/90 transition group-hover:text-white">
                    {item.question}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#F5F5F3] transition group-hover:border-[#E7C25C]/70 group-hover:text-[#E7C25C]">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-xs sm:text-sm font-light leading-relaxed text-[#F5F5F3]/68">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
