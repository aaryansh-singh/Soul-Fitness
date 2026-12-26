import { MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "../data/siteData";

export default function WhatsAppButton() {
  const href = createWhatsAppUrl(
    "Hi Soul Fitness! I'd like to inquire about yoga & fitness classes in Katara Hills, Bhopal."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Soul Fitness on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group inline-flex items-center gap-2.5 rounded-full border border-emerald-400/40 bg-[#0D1E14]/90 px-4 py-3 text-[#F5F5F3] shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-emerald-300 hover:bg-[#19A95B] hover:text-white"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
      <span className="hidden sm:inline font-display text-[11px] uppercase tracking-[0.14em]">
        WhatsApp
      </span>
    </a>
  );
}
