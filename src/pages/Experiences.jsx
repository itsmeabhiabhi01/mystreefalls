import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { EXPERIENCES, buildWhatsAppUrl } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function Experiences() {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-5 md:px-10 pb-14 sm:pb-20">
        <div className="max-w-3xl space-y-4 mb-10 sm:mb-14">
          <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
            Experience Nature
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] text-[#183D2B]">
            Slow Days in the Western Ghats
          </h1>
          <p className="text-base text-[#244B35]/90 leading-relaxed">
            From mist-wrapped dawns and guided forest trails to quiet family
            evenings by the firepit, discover the natural rhythms of Poondi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group bg-white rounded-3xl overflow-hidden border border-[#D8C9AD]/50 shadow-sm"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-3">
                <span className="text-xs tracking-[0.2em] uppercase text-[#244B35] font-semibold">
                  {exp.tag}
                </span>
                <h2 className="font-serif text-3xl text-[#183D2B]">
                  {exp.title}
                </h2>
                <p className="text-sm md:text-base text-[#244B35]/90 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 sm:mt-14 text-center">
          <a
            href={buildWhatsAppUrl({
              customText:
                "Hello! I would like to know more about nature walks, campfire availability, and experiences at Mystree Falls in Poondi, Kodaikanal.",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#183D2B] text-[#F6F3EA] px-8 py-4 rounded-full text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Ask About Experiences on WhatsApp
          </a>
        </div>
      </section>

      <BookingSection />
    </div>
  );
}

