import { MessageCircle, Phone, Instagram, ArrowUpRight } from "lucide-react";
import { PROPERTY, buildWhatsAppUrl } from "../data/propertyData";

export default function BookingSection() {
  return (
    <section id="booking" className="py-16 sm:py-24 md:py-32 bg-[#F6F3EA]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5 sm:space-y-6">
            <div className="space-y-4 sm:space-y-5">
              <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
                Direct Host Contact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.08] text-[#183D2B]">
                Stay at the Mud House in Poondi.
              </h2>
              <p className="text-[#244B35]/90 leading-relaxed text-sm sm:text-base max-w-xl">
                {PROPERTY.bio} Reach out directly by phone, WhatsApp, or Instagram
                to plan your stay.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 sm:pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#183D2B] text-[#F6F3EA] px-7 py-4 rounded-full text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Contact & Instagram Card */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Phone Numbers Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-[0_20px_60px_-20px_rgba(24,61,43,0.12)] border border-[#D8C9AD]/50 flex flex-col justify-between space-y-5 sm:space-y-6">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#F6F3EA] flex items-center justify-center text-[#183D2B]">
                  <Phone className="w-4 h-4" />
                </div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#244B35] font-semibold pt-2">
                  Call or WhatsApp
                </p>
                <h3 className="font-serif text-2xl text-[#183D2B]">
                  Speak with Us
                </h3>
              </div>

              <div className="space-y-3">
                {PROPERTY.phones.map((p) => (
                  <div
                    key={p.raw}
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 min-h-[48px] rounded-2xl bg-[#F6F3EA]/60 border border-[#D8C9AD]/40"
                  >
                    <a
                      href={`tel:${p.tel}`}
                      className="text-sm font-semibold text-[#183D2B] hover:underline py-1"
                    >
                      {p.raw}
                    </a>
                    <a
                      href={buildWhatsAppUrl({ phoneNumber: p.whatsapp })}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${p.raw}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#183D2B] text-[#F6F3EA] text-[11px] font-semibold uppercase tracking-wider hover:bg-[#244B35] transition-colors shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Instagram Profile Card */}
            <a
              href={PROPERTY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#183D2B] text-[#F6F3EA] rounded-3xl p-5 sm:p-7 shadow-[0_20px_60px_-20px_rgba(24,61,43,0.22)] flex flex-col justify-between space-y-6 hover:bg-[#244B35] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-[#F6F3EA]/10 flex items-center justify-center text-[#D8C9AD]">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#D8C9AD] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#D8C9AD] font-medium">
                    {PROPERTY.instagramHandle}
                  </p>
                  <h3 className="font-serif text-2xl mt-1">
                    mystree falls 🔹🏞️
                  </h3>
                </div>
                <p className="text-xs text-[#F6F3EA]/80 leading-relaxed">
                  Mud house amidst waterfalls and farms. Surrounded with village
                  view and forest in Poondi, Kodaikanal.
                </p>
              </div>

              <div className="pt-4 border-t border-[#A8B89A]/25 flex items-center justify-between text-xs text-[#D8C9AD]">
                <span>Follow us on Instagram</span>
                <span className="font-semibold text-[#F6F3EA]">View Profile →</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
