import { MapPin, Phone, MessageCircle, Instagram, Clock } from "lucide-react";
import { PROPERTY, buildWhatsAppUrl } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function Contact() {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-5 md:px-10 pb-8">
        <div className="max-w-3xl space-y-4 mb-10 sm:mb-12">
          <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
            Contact & Enquiries
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] text-[#183D2B]">
            Reach Mystree Falls Directly
          </h1>
          <p className="text-base text-[#244B35]/90 leading-relaxed">
            All reservations and enquiries are handled personally via WhatsApp
            for quick, transparent communication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#D8C9AD]/50 space-y-3">
            <MapPin className="w-5 h-5 text-[#244B35]" />
            <h2 className="font-serif text-2xl text-[#183D2B]">Location</h2>
            <p className="text-sm text-[#244B35]/90">{PROPERTY.shortAddress}</p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#D8C9AD]/50 space-y-3">
            <Phone className="w-5 h-5 text-[#244B35]" />
            <h2 className="font-serif text-2xl text-[#183D2B]">Phone & WhatsApp</h2>
            <div className="flex flex-col gap-1.5 text-sm text-[#244B35]/90">
              {PROPERTY.phones.map((p) => (
                <a
                  key={p.raw}
                  href={`tel:${p.tel}`}
                  className="hover:text-[#183D2B] font-medium py-0.5"
                >
                  📱 {p.raw}
                </a>
              ))}
            </div>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#183D2B] underline pt-1"
            >
              <MessageCircle className="w-3.5 h-3.5" /> Start WhatsApp Chat
            </a>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#D8C9AD]/50 space-y-3">
            <Clock className="w-5 h-5 text-[#244B35]" />
            <h2 className="font-serif text-2xl text-[#183D2B]">Instagram & Social</h2>
            <p className="text-sm text-[#244B35]/90">
              {PROPERTY.instagramHandle}
            </p>
            <a
              href={PROPERTY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#183D2B] underline"
            >
              <Instagram className="w-3.5 h-3.5" /> Follow {PROPERTY.instagramHandle}
            </a>
          </div>
        </div>
      </section>

      <BookingSection />
    </div>
  );
}
