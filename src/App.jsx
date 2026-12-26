import { lazy, Suspense, useCallback, useEffect, useRef } from "react";
import { MotionConfig, useScroll } from "framer-motion";
import Navbar from "./components/Navbar";
import ScrollCanvas from "./components/ScrollCanvas";
import Part1Hero from "./components/Part1Hero";
import Part2Philosophy from "./components/Part2Philosophy";
import Part3Programs from "./components/Part3Programs";
import Part4SideViewCTA from "./components/Part4SideViewCTA";
import WhatsAppButton from "./components/WhatsAppButton";

const loadGallery = () => import("./components/Gallery");
const loadTestimonials = () => import("./components/Testimonials");
const loadFAQ = () => import("./components/FAQ");
const loadContact = () => import("./components/Contact");
const loadFooter = () => import("./components/Footer");

const Gallery = lazy(loadGallery);
const Testimonials = lazy(loadTestimonials);
const FAQ = lazy(loadFAQ);
const Contact = lazy(loadContact);
const Footer = lazy(loadFooter);

const PHASE_TARGETS = {
  home: 0,
  philosophy: 0.34,
  programs: 0.6,
  booking: 0.92,
};

export default function App() {
  const sequenceRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sequenceRef,
    offset: ["start start", "end end"],
  });

  // Warm below-the-fold chunks during browser idle time so nav jumps stay instant
  useEffect(() => {
    const prefetch = () => {
      loadGallery();
      loadTestimonials();
      loadFAQ();
      loadContact();
      loadFooter();
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(prefetch, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(prefetch, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const handleNavigate = useCallback((target) => {
    if (target in PHASE_TARGETS && sequenceRef.current) {
      const container = sequenceRef.current;
      const maxScroll = Math.max(0, container.offsetHeight - window.innerHeight);
      const top = container.offsetTop + maxScroll * PHASE_TARGETS[target];
      window.scrollTo({ top, behavior: "smooth" });
      return;
    }

    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0A0F0B] text-[#F5F5F3]">
        <Navbar onNavigate={handleNavigate} />

        <main>
          {/* 4-Part Scroll-Synced Storytelling Over WebP Frame Sequence */}
          <section
            ref={sequenceRef}
            id="home"
            aria-label="Soul Fitness interactive scroll experience"
            className="relative h-[500vh]"
          >
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#070C08]">
              <ScrollCanvas scrollProgress={scrollYProgress} />
              <Part1Hero
                scrollProgress={scrollYProgress}
                onBookClick={() => handleNavigate("booking")}
              />
              <Part2Philosophy scrollProgress={scrollYProgress} />
              <Part3Programs
                scrollProgress={scrollYProgress}
                onBookClick={() => handleNavigate("booking")}
              />
              <Part4SideViewCTA scrollProgress={scrollYProgress} />
            </div>
          </section>

          {/* Lower Studio Sections (Lazy-Loaded) */}
          <Suspense fallback={<div className="min-h-[160px] bg-[#0A0F0B]" />}>
            <Gallery />
            <Testimonials />
            <FAQ />
            <Contact />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer onNavigate={handleNavigate} />
        </Suspense>
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
