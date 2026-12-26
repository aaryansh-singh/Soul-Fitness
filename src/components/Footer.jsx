import { ExternalLink } from "lucide-react";
import { BUSINESS } from "../data/siteData";
import { LotusMark } from "./Navbar";

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative bg-[#070C08] border-t border-white/12 py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand Column */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="inline-flex items-center gap-2.5 text-[#F5F5F3] cursor-pointer"
            >
              <LotusMark className="h-7 w-7" />
              <span className="font-display text-sm uppercase tracking-[0.22em]">
                {BUSINESS.name}
              </span>
            </button>
            <p className="mt-4 max-w-sm text-xs font-light leading-relaxed text-[#F5F5F3]/60">
              {BUSINESS.fullName} &mdash; a mindful yoga &amp; fitness studio rooted in
              stillness, alignment, and functional strength in Katara Hills, Bhopal.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.2em] text-[#E7C25C]/90">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-xs font-light text-[#F5F5F3]/75">
              {[
                { label: "Home", id: "home" },
                { label: "Practice", id: "philosophy" },
                { label: "Programs", id: "programs" },
                { label: "FAQ", id: "faq" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-white transition cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.2em] text-[#E7C25C]/90">
              Connect
            </p>
            <div className="mt-4 space-y-2 text-xs font-light text-[#F5F5F3]/75">
              <p>{BUSINESS.address}</p>
              <p>
                <a href={BUSINESS.phoneHref} className="hover:text-white transition">
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="hover:text-white transition break-all"
                >
                  {BUSINESS.email}
                </a>
              </p>
              <p className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={BUSINESS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F5F3]/80 hover:text-[#E7C25C] transition"
                >
                  <span>Instagram</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={BUSINESS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F5F3]/80 hover:text-[#E7C25C] transition"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={BUSINESS.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#9D7AF2] hover:text-[#E7C25C] transition"
                >
                  <span>View Google Profile</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] font-light text-[#F5F5F3]/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Soul Fitness. All rights reserved.</p>
          <p>Katara Hills, Bhopal, Madhya Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
