import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import yogaSession1 from "../assets/gallery/yoga-session-1.jpg";
import yogaSession2 from "../assets/gallery/yoga-session-2.jpg";

const GALLERY_ITEMS = [
  {
    src: yogaSession1,
    title: "International Day of Yoga",
    subtitle: "Outdoor community yoga session · Bhopal",
  },
  {
    src: yogaSession2,
    title: "Guided Group Meditation",
    subtitle: "Mindful stillness & collective practice · Bhopal",
  },
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section
      id="gallery"
      className="relative bg-[#070C08] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#9D7AF2]">
              Visual Journey
            </p>
            <h2 className="mt-2 font-tight text-3xl sm:text-5xl font-normal uppercase tracking-[-0.03em] text-[#F5F5F3]">
              Atmosphere &amp; Stillness
            </h2>
          </div>
          <p className="max-w-sm text-xs sm:text-sm font-light leading-relaxed text-[#F5F5F3]/60">
            Real moments from our yoga sessions and community gatherings across Bhopal.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {GALLERY_ITEMS.map((item) => (
            <motion.button
              key={item.title}
              type="button"
              onClick={() => setActiveImage(item)}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#101A13] text-left cursor-pointer aspect-[16/10]"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070C08]/88 via-[#070C08]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-normal text-[#F5F5F3]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-light text-[#F5F5F3]/70">
                    {item.subtitle}
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/35 backdrop-blur-md text-[#F5F5F3] transition group-hover:bg-[#F5F5F3] group-hover:text-[#0A0F0B]">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050806]/90 p-4 backdrop-blur-lg"
            onClick={() => setActiveImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full overflow-hidden rounded-3xl border border-white/20 bg-[#0A0F0B]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage.src}
                alt={activeImage.title}
                className="w-full max-h-[75vh] object-cover object-top"
              />
              <div className="flex items-center justify-between px-6 py-4">
                <div>
                  <h3 className="font-display text-lg text-[#F5F5F3]">
                    {activeImage.title}
                  </h3>
                  <p className="text-xs text-[#F5F5F3]/60">{activeImage.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveImage(null)}
                  aria-label="Close image preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#F5F5F3] transition hover:bg-white/15 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
