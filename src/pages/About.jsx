import { motion } from "framer-motion";
import { MessageCircle, Leaf, Mountain, Heart } from "lucide-react";
import { buildWhatsAppUrl, HOSPITALITY_PILLARS } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function About() {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-5 md:px-10 pb-14 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl space-y-4 sm:space-y-5"
        >
          <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
            Our Story · Poondi, Kodaikanal
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.06] text-[#183D2B]">
            Where Nature Becomes Your Home.
          </h1>
          <p className="text-base md:text-lg text-[#244B35]/90 leading-relaxed">
            Mystree Falls was born from a simple wish: to preserve a quiet corner
            of Poondi&apos;s shola forest and welcome travellers into a slower,
            gentler rhythm of life in the Western Ghats.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-12 rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/8] shadow-xl">
          <img
            src="/media/poondi-cinematic.jpg"
            alt="Poondi hills and mud house sanctuary"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-16">
          {[
            {
              icon: Mountain,
              title: "Rooted in Poondi",
              text: "Perched away from Kodaikanal's commercial hub, surrounded by terraced farms, pine groves, and misty valleys.",
            },
            {
              icon: Leaf,
              title: "Low-Impact Architecture",
              text: "Granite walls, reclaimed timber, and natural earth tones designed to blend quietly into the hillside.",
            },
            {
              icon: Heart,
              title: "Warm Homestay Hosting",
              text: "Every stay is personally coordinated via WhatsApp so your family or group feels genuinely cared for.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-[#D8C9AD]/50 space-y-3"
            >
              <item.icon className="w-6 h-6 text-[#244B35]" />
              <h2 className="font-serif text-2xl text-[#183D2B]">{item.title}</h2>
              <p className="text-sm text-[#244B35]/90 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-16 bg-[#183D2B] text-[#F6F3EA] rounded-3xl p-6 sm:p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8">
          <div className="max-w-xl space-y-3">
            <h3 className="font-serif text-3xl md:text-4xl">
              {HOSPITALITY_PILLARS[0].title}
            </h3>
            <p className="text-sm text-[#D8C9AD]/90 leading-relaxed">
              {HOSPITALITY_PILLARS[0].detail}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#F6F3EA] text-[#183D2B] px-7 py-4 rounded-full text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#D8C9AD] transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            Chat With Host
          </a>
        </div>
      </section>

      <BookingSection />
    </div>
  );
}

