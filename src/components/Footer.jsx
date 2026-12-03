import { Link } from "react-router-dom";
import { MapPin, Phone, Instagram, MessageCircle } from "lucide-react";
import { PROPERTY, buildWhatsAppUrl } from "../data/propertyData";

export default function Footer() {
  return (
    <footer className="bg-[#183D2B] text-[#F6F3EA] pt-14 sm:pt-20 pb-28 md:pb-12 border-t border-[#A8B89A]/15">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 sm:gap-12 pb-12 sm:pb-16 border-b border-[#A8B89A]/20">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo.png"
                alt="Mystree Falls Mudhouse Logo"
                className="w-14 h-14 rounded-full object-cover border border-[#D8C9AD]/50 shadow-md shrink-0"
              />
              <div>
                <h3 className="font-serif text-3xl md:text-4xl font-semibold tracking-wide">
                  {PROPERTY.name}
                </h3>
                <p className="text-xs tracking-[0.25em] uppercase text-[#A8B89A] mt-1">
                  {PROPERTY.location}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#D8C9AD]/90 leading-relaxed max-w-sm">
              {PROPERTY.bio}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#F6F3EA] text-[#183D2B] px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase hover:bg-[#D8C9AD] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <a
                href={PROPERTY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-full border border-[#A8B89A]/35 text-[#F6F3EA] hover:bg-[#244B35] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs tracking-[0.22em] uppercase text-[#A8B89A] font-sans font-semibold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F6F3EA]/85">
              {[
                { label: "Home", to: "/" },
                { label: "About Our Stay", to: "/about" },
                { label: "Accommodation", to: "/stay" },
                { label: "Experiences", to: "/experiences" },
                { label: "Gallery", to: "/gallery" },
                { label: "Explore Kodaikanal", to: "/explore" },
                { label: "Contact & Booking", to: "/contact" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[#D8C9AD] transition-colors inline-flex items-center gap-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Directions */}
          <div className="lg:col-span-5 space-y-5">
            <h4 className="text-xs tracking-[0.22em] uppercase text-[#A8B89A] font-sans font-semibold">
              Reach the Hills
            </h4>
            <div className="space-y-3.5 text-sm text-[#D8C9AD]/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#A8B89A] shrink-0 mt-1" />
                <span>{PROPERTY.shortAddress}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#A8B89A] shrink-0 mt-0.5" />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  {PROPERTY.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={`tel:${p.tel}`}
                      className="hover:text-white transition-colors"
                    >
                      {p.raw}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#A8B89A] shrink-0" />
                <a
                  href={PROPERTY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {PROPERTY.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8B89A]">
          <p>
            © {new Date().getFullYear()} {PROPERTY.name}, Poondi, Kodaikanal. All rights
            reserved.
          </p>
          <p>Direct enquiries via phone, WhatsApp &amp; Instagram.</p>
        </div>
      </div>
    </footer>
  );
}

