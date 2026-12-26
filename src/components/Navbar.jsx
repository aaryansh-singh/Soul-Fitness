import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { BUSINESS } from "../data/siteData";

const DRAWER_LINKS = [
  { label: "Home", target: "home" },
  { label: "Practice", target: "philosophy" },
  { label: "Programs", target: "programs" },
  { label: "Book Trial", target: "booking" },
  { label: "Gallery", target: "gallery" },
  { label: "Testimonials", target: "testimonials" },
  { label: "FAQ", target: "faq" },
  { label: "Contact", target: "contact" },
];

export function LotusMark({ className = "w-7 h-7" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4C18.8 9.2 19.6 14.5 16 20C12.4 14.5 13.2 9.2 16 4Z"
        fill="currentColor"
      />
      <path
        d="M6.5 11.5C11.4 12.1 14.7 15.1 15.6 20.6C10.5 19.4 7.4 16.4 6.5 11.5Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <path
        d="M25.5 11.5C24.6 16.4 21.5 19.4 16.4 20.6C17.3 15.1 20.6 12.1 25.5 11.5Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <path
        d="M9 24.5C12.2 22.8 19.8 22.8 23 24.5C20.2 26.8 11.8 26.8 9 24.5Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export default function Navbar({ onNavigate }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLink = (target) => {
    setDrawerOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "py-3" : "py-6 sm:py-8"
        }`}
      >
        <div
          className={`mx-auto max-w-[1460px] px-7 sm:px-12 lg:px-14 flex items-center justify-between transition-all duration-300 ${
            scrolled ? "max-w-[1420px]" : ""
          }`}
        >
          <div
            className={`flex w-full items-center justify-between transition-all duration-300 ${
              scrolled
                ? "rounded-full border border-white/15 bg-[#0A0F0B]/70 px-5 py-2.5 backdrop-blur-xl shadow-lg shadow-black/30"
                : ""
            }`}
          >
            {/* Left: Brand Lotus Icon + Minimal Menu Lines */}
            <div className="flex items-center gap-5 sm:gap-7">
              <button
                type="button"
                onClick={() => handleLink("home")}
                className="inline-flex items-center gap-2.5 text-[#F5F5F3] transition-opacity hover:opacity-80 cursor-pointer"
                aria-label="Soul Fitness home"
              >
                <LotusMark className="w-7 h-7 sm:w-8 sm:h-8" />
                <span className="hidden sm:inline font-display text-[11px] uppercase tracking-[0.22em] text-[#F5F5F3]/90">
                  Soul Fitness
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="group flex h-6 w-8 flex-col justify-center gap-[6px] cursor-pointer"
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
              >
                <span className="block h-[1.5px] w-full bg-[#F5F5F3]/85 transition-all group-hover:bg-white" />
                <span className="block h-[1.5px] w-3/4 bg-[#F5F5F3]/85 transition-all group-hover:w-full group-hover:bg-white" />
              </button>
            </div>

            {/* Right: Minimal Links + Circular Social Icon Buttons */}
            <div className="flex items-center gap-6 lg:gap-12">
              <nav
                className="hidden md:flex items-center gap-8 lg:gap-12"
                aria-label="Primary navigation"
              >
                <button
                  type="button"
                  onClick={() => handleLink("home")}
                  className="font-display text-[11px] uppercase tracking-[0.16em] text-[#F5F5F3]/85 hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleLink("philosophy")}
                  className="font-display text-[11px] uppercase tracking-[0.16em] text-[#F5F5F3]/85 hover:text-white transition-colors cursor-pointer"
                >
                  Practice
                </button>
                <button
                  type="button"
                  onClick={() => handleLink("programs")}
                  className="font-display text-[11px] uppercase tracking-[0.16em] text-[#F5F5F3]/85 hover:text-white transition-colors cursor-pointer"
                >
                  Programs
                </button>
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href={BUSINESS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Soul Fitness on Instagram"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/15 backdrop-blur-md text-[#F5F5F3] transition hover:bg-white/25 hover:border-white/40"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href={BUSINESS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Soul Fitness on Facebook"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/15 backdrop-blur-md text-[#F5F5F3] transition hover:bg-white/25 hover:border-white/40"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Botanical Glass Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="absolute inset-0 bg-[#050806]/70 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full w-[min(380px,84vw)] flex-col justify-between border-r border-white/15 bg-[#0A0F0B]/95 p-8 sm:p-10 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[#F5F5F3]">
                  <LotusMark className="h-6 w-6" />
                  <span className="font-display text-xs uppercase tracking-[0.2em]">
                    Soul Fitness
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#F5F5F3] transition hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="my-8 flex flex-col gap-3" aria-label="Drawer navigation">
                {DRAWER_LINKS.map((item) => (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => handleLink(item.target)}
                    className="group flex items-center justify-between border-b border-white/10 py-2.5 text-left font-display text-xl sm:text-2xl font-light tracking-[-0.02em] text-[#F5F5F3]/80 transition hover:text-white cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-[#9D7AF2] opacity-0 transition group-hover:opacity-100">
                      &#8599;
                    </span>
                  </button>
                ))}
              </nav>

              <div className="space-y-1 text-xs text-[#F5F5F3]/55">
                <p className="font-display uppercase tracking-[0.14em] text-[#E7C25C]/85">
                  Katara Hills, Bhopal
                </p>
                <p>{BUSINESS.address}</p>
                <p>{BUSINESS.phoneDisplay}</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
