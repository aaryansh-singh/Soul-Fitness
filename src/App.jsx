import { useCallback, useRef } from "react";
import { MotionConfig, useScroll } from "framer-motion";
import Navbar from "./components/Navbar";
import ScrollCanvas from "./components/ScrollCanvas";
import Part1Hero from "./components/Part1Hero";
import Part2Philosophy from "./components/Part2Philosophy";
import Part3Programs from "./components/Part3Programs";
import Part4SideViewCTA from "./components/Part4SideViewCTA";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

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
          {/* 4-Part Scroll-Synced Storytelling Over Existing PNG Sequence */}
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

          {/* Lower Studio Sections */}
          <Gallery />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>

        <Footer onNavigate={handleNavigate} />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
