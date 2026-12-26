import { ArrowUpRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, createWhatsAppUrl } from "../data/siteData";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#0A0F0B] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-stretch">
          {/* Left Studio Details Card */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-9">
            <div>
              <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#E7C25C]/90">
                Visit the Studio
              </p>
              <h2 className="mt-2 font-tight text-3xl sm:text-4xl font-normal uppercase leading-[0.98] tracking-[-0.03em] text-[#F5F5F3]">
                Soul Fitness
                <br />
                Katara Hills
              </h2>
              <p className="mt-3 text-xs sm:text-sm font-light leading-relaxed text-[#F5F5F3]/70">
                Step away from the rush of Bhopal and settle into mindful movement, breath,
                and strength at Tulip Spring Valley.
              </p>

              <div className="mt-7 space-y-4 text-xs sm:text-sm font-light text-[#F5F5F3]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E7C25C]" />
                  <span>{BUSINESS.address}</span>
                </div>
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-3 hover:text-white transition"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9D7AF2]" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-3 hover:text-white transition break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9D7AF2]" />
                  <span>{BUSINESS.email}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={createWhatsAppUrl(
                  "Hi Soul Fitness! I would like to visit your Katara Hills studio and inquire about a trial class."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F3] px-5 py-2.5 font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#0A0F0B] transition hover:bg-[#E7C25C]"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={BUSINESS.googleProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-display text-[11px] uppercase tracking-[0.14em] text-[#F5F5F3] transition hover:border-white hover:bg-white/10"
              >
                <span>Google Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Embedded Google Map */}
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#101A13] min-h-[360px] lg:min-h-full">
            <iframe
              title="Soul Fitness Yoga Classes - Tulip Spring Valley, Katara Hills, Bhopal"
              src={BUSINESS.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full min-h-[360px] border-0 grayscale-[35%] contrast-[1.05] invert-[92%] hue-rotate-[180deg]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
