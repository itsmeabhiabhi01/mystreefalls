import { motion } from "framer-motion";
import { Users, Maximize, Eye, Check, MessageCircle } from "lucide-react";
import { ACCOMMODATIONS, buildWhatsAppUrl } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function Stay() {
  return (
    <div className="pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-5 md:px-10 pb-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
            Accommodation
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-[#183D2B]">
            Cottages & Suites in the Mist
          </h1>
          <p className="text-base text-[#244B35]/90 leading-relaxed">
            Each space at Mystree Falls is thoughtfully designed for warmth,
            privacy, and panoramic views of Poondi&apos;s green hills. Rates and
            availability are confirmed personally on WhatsApp.
          </p>
        </div>

        <div className="mt-14 space-y-14">
          {ACCOMMODATIONS.map((room, idx) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-3xl p-6 md:p-10 border border-[#D8C9AD]/50 shadow-sm ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[4/3]">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#244B35] font-semibold">
                    {room.subtitle}
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl text-[#183D2B] mt-1">
                    {room.name}
                  </h2>
                </div>

                <p className="text-sm md:text-base text-[#244B35]/90 leading-relaxed">
                  {room.description}
                </p>

                <div className="flex flex-wrap gap-4 text-xs text-[#183D2B] py-2 border-y border-[#D8C9AD]/50">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Users className="w-4 h-4 text-[#244B35]" /> {room.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Maximize className="w-4 h-4 text-[#244B35]" /> {room.size}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Eye className="w-4 h-4 text-[#244B35]" /> {room.view}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((am) => (
                    <div
                      key={am}
                      className="flex items-center gap-2 text-xs text-[#244B35]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#183D2B] shrink-0" />
                      <span>{am}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <a
                    href={buildWhatsAppUrl({
                      accommodation: room.name,
                      guests: room.capacity,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#183D2B] text-[#F6F3EA] px-7 py-3.5 rounded-full text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enquire via WhatsApp
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <BookingSection />
    </div>
  );
}

