import { useState } from "react";
import { motion, useTransform } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, PROGRAMS, createWhatsAppUrl } from "../data/siteData";
import { submitInquiry } from "../lib/supabase";

export default function Part4SideViewCTA({ scrollProgress }) {
  const opacity = useTransform(scrollProgress, [0.72, 0.8, 1], [0, 1, 1]);
  const y = useTransform(scrollProgress, [0.72, 0.8, 1], [28, 0, 0]);
  const pointerEvents = useTransform(scrollProgress, (v) =>
    v >= 0.73 ? "auto" : "none"
  );

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    practice: PROGRAMS[0].title,
    batch: "Morning Batch",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;

    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName || trimmedPhone.length < 7) {
      setStatus("error");
      setFeedback("Please enter your full name and a valid phone/WhatsApp number.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const message = [
      `Hi Soul Fitness! I would like to book a trial session.`,
      `Name: ${trimmedName}`,
      `Phone/WhatsApp: ${trimmedPhone}`,
      `Preferred Practice: ${formData.practice}`,
      `Preferred Batch: ${formData.batch}`,
      `Studio: Katara Hills, Bhopal`,
    ].join("\n");

    try {
      await submitInquiry({
        name: trimmedName,
        phone: trimmedPhone,
        practice: formData.practice,
        batch: formData.batch,
        source: "booking_form",
      });

      setStatus("success");
      setFeedback("Your inquiry is saved! Opening WhatsApp to confirm your slot.");
      setFormData({
        name: "",
        phone: "",
        practice: PROGRAMS[0].title,
        batch: "Morning Batch",
      });
      window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error("Failed to save inquiry:", err);
      setStatus("error");
      const detail = err?.message ? ` (${err.message})` : "";
      setFeedback(
        `Could not save right now${detail}. Please try again or message us directly on WhatsApp.`
      );
    }
  };

  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className="absolute inset-0 z-10 p-3 sm:p-4"
    >
      <div className="editorial-scrim-left absolute inset-0 pointer-events-none" />

      <div className="relative flex h-full w-full flex-col justify-center rounded-[22px] border border-white/15 px-6 pb-8 pt-20 sm:px-10 lg:px-14 overflow-y-auto md:overflow-visible">
        {/* Left-Aligned Trial Booking Card Leaving Right Lily Profile Fully Visible */}
        <div className="w-full max-w-[460px]">
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-[#E7C25C]/90">
            Reserve Your Mat
          </p>
          <h2 className="mt-2 font-tight text-3xl sm:text-4xl lg:text-[2.9rem] font-normal uppercase leading-[0.94] tracking-[-0.03em] text-[#F5F5F3]">
            BEGIN YOUR
            <br />
            PRACTICE/
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm font-light text-[#F5F5F3]/75">
            Book a trial session at Soul Fitness, Katara Hills, Bhopal.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-5 glass-panel rounded-2xl p-5 sm:p-6 space-y-3.5 shadow-2xl shadow-black/40"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.14em] text-[#F5F5F3]/65">
                  Name
                </span>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-[#F5F5F3] placeholder:text-white/35 outline-none transition focus:border-[#9D7AF2]/70"
                />
              </label>

              <label className="block">
                <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.14em] text-[#F5F5F3]/65">
                  Phone / WhatsApp
                </span>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-[#F5F5F3] placeholder:text-white/35 outline-none transition focus:border-[#9D7AF2]/70"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.14em] text-[#F5F5F3]/65">
                  Preferred Practice
                </span>
                <select
                  value={formData.practice}
                  onChange={(e) => setFormData({ ...formData, practice: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-black/40 pl-3 pr-8 py-2.5 text-xs text-[#F5F5F3] truncate outline-none transition focus:border-[#9D7AF2]/70"
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block min-w-0">
                <span className="mb-1 block font-display text-[10px] uppercase tracking-[0.14em] text-[#F5F5F3]/65">
                  Preferred Batch
                </span>
                <select
                  value={formData.batch}
                  onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-black/40 pl-3 pr-8 py-2.5 text-xs text-[#F5F5F3] truncate outline-none transition focus:border-[#9D7AF2]/70"
                >
                  <option value="Morning Batch">Morning Batch</option>
                  <option value="Evening Batch">Evening Batch</option>
                </select>
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="group mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F3] px-5 py-3 font-display text-xs font-medium uppercase tracking-[0.14em] text-[#0A0F0B] transition duration-300 hover:bg-[#E7C25C] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Saving Inquiry...</span>
                </>
              ) : (
                <>
                  <span>Book via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>

            {feedback && (
              <p
                role={status === "error" ? "alert" : "status"}
                className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-[11px] leading-relaxed ${
                  status === "success"
                    ? "border-[#E7C25C]/40 bg-[#E7C25C]/10 text-[#F5F5F3]"
                    : "border-red-400/40 bg-red-500/10 text-red-200"
                }`}
              >
                {status === "success" && (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E7C25C]" />
                )}
                <span>{feedback}</span>
              </p>
            )}
          </form>

          {/* Studio Info Below Form */}
          <div className="mt-4 space-y-1.5 text-[11px] font-light text-[#F5F5F3]/70">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E7C25C]" />
              <span>{BUSINESS.address}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-white transition"
              >
                <Phone className="h-3.5 w-3.5 text-[#9D7AF2]" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <span className="hidden sm:inline text-white/25">|</span>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition break-all"
              >
                <Mail className="h-3.5 w-3.5 text-[#9D7AF2]" />
                <span>{BUSINESS.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
