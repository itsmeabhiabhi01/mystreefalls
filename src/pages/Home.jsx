import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  ArrowDown,
  MessageCircle,
  Sparkles,
  Maximize2,
  Play,
} from "lucide-react";
import {
  PROPERTY,
  ACCOMMODATIONS,
  EXPERIENCES,
  GALLERY_ITEMS,
  ATTRACTIONS,
  HOSPITALITY_PILLARS,
  buildWhatsAppUrl,
} from "../data/propertyData";
import BookingSection from "../components/BookingSection";
import GalleryModal from "../components/GalleryModal";

const CATEGORIES = ["All", "Videos", "Landscapes", "Cottages", "Experiences", "Mornings"];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredGallery =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : activeCategory === "Videos"
      ? GALLERY_ITEMS.filter((item) => item.type === "video")
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] md:h-screen md:min-h-[680px] max-h-[1000px] overflow-hidden flex items-end"
      >
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero-mist.jpg"
            alt="Misty green Kodaikanal mountains in Poondi"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B]/90 via-[#183D2B]/35 to-[#183D2B]/30" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-10 pt-24 pb-28 md:pb-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl space-y-5 sm:space-y-6 text-[#F6F3EA]"
          >
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#F6F3EA]/15 backdrop-blur-md border border-[#F6F3EA]/25 text-[11px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase">
              <MapPin className="w-3.5 h-3.5 text-[#D8C9AD] shrink-0" />
              <span>{PROPERTY.location}.</span>
            </div>

            <h1 className="font-serif text-[40px] sm:text-6xl md:text-7xl lg:text-[84px] font-medium leading-[1.05] sm:leading-[1.02] tracking-tight">
              Find Your Escape in Nature.
            </h1>

            <p className="text-sm sm:text-base md:text-xl text-[#D8C9AD] max-w-xl leading-relaxed font-light">
              Mud house amidst waterfalls and farms, surrounded with village view
              and forest in Poondi, Kodaikanal.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#F6F3EA] text-[#183D2B] px-7 py-4 rounded-full text-xs md:text-sm font-semibold tracking-[0.14em] uppercase hover:bg-[#D8C9AD] transition-all duration-300 shadow-xl"
              >
                <MessageCircle className="w-4 h-4" />
                Book Your Stay
              </a>
              <Link
                to="/stay"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#F6F3EA]/45 text-[#F6F3EA] px-7 py-4 rounded-full text-xs md:text-sm font-medium tracking-[0.14em] uppercase hover:bg-[#F6F3EA]/10 transition-all duration-300"
              >
                Explore Our Stay
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="hidden md:flex flex-col items-center gap-3 text-[#D8C9AD] hover:text-white transition-colors"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </motion.a>
        </div>
      </section>

      {/* 2. ABOUT OUR STAY */}
      <section id="about" className="py-16 sm:py-24 md:py-32 bg-[#F6F3EA]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="overflow-hidden rounded-3xl aspect-[4/5] shadow-2xl">
              <img
                src="/media/mudhouse-stay-01.jpg"
                alt="Mystree Falls mud house amidst waterfalls and farms in Poondi, Kodaikanal"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-8 sm:w-56 bg-[#183D2B] text-[#F6F3EA] p-5 sm:p-6 rounded-2xl shadow-xl flex sm:block items-center justify-between gap-4">
              <p className="font-serif text-2xl sm:text-3xl text-[#D8C9AD] shrink-0">1,950 m</p>
              <p className="text-xs tracking-[0.16em] uppercase text-[#A8B89A] sm:mt-1 text-right sm:text-left">
                High-altitude Poondi mist belt
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 space-y-6 lg:pl-6"
          >
            <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
              About Our Stay
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.08] text-[#183D2B]">
              Where Nature Becomes Your Home.
            </h2>
            <p className="text-[#244B35]/90 text-base md:text-lg leading-relaxed">
              Far beyond the bustle of Kodaikanal town, Mystree Falls rests in the
              serene valley of Poondi—surrounded by untouched shola woodland,
              eucalyptus ridges, and the gentle murmur of hillside streams.
            </p>
            <p className="text-[#244B35]/85 text-base leading-relaxed">
              Built with local stone and warm timber, our homestay is crafted for
              travellers who seek unhurried mornings, crisp mountain air, and
              personal hospitality that feels like coming home.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-semibold text-[#183D2B] border-b border-[#183D2B] pb-1 hover:text-[#244B35] transition-colors"
              >
                Read Our Story <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. ACCOMMODATION */}
      <section className="py-16 sm:py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 md:mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
                Sanctuaries & Cottages
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#183D2B]">
                Rest Amidst the Shola Canopy
              </h2>
            </div>
            <Link
              to="/stay"
              className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-semibold text-[#183D2B] hover:text-[#244B35]"
            >
              View All Rooms <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {ACCOMMODATIONS.map((room, idx) => (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group bg-[#F6F3EA] rounded-3xl overflow-hidden border border-[#D8C9AD]/50 flex flex-col justify-between shadow-sm hover:shadow-xl transition-shadow duration-500"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-5 sm:p-7 space-y-4">
                    <div>
                      <p className="text-[11px] tracking-[0.2em] uppercase text-[#244B35] font-semibold">
                        {room.subtitle}
                      </p>
                      <h3 className="font-serif text-3xl text-[#183D2B] mt-1">
                        {room.name}
                      </h3>
                    </div>

                    <p className="text-sm text-[#244B35]/90 leading-relaxed">
                      {room.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {room.amenities.slice(0, 4).map((am) => (
                        <span
                          key={am}
                          className="text-[11px] px-3 py-1 rounded-full bg-white text-[#183D2B] border border-[#D8C9AD]/60"
                        >
                          {am}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-7 pb-6 sm:pb-7 pt-2">
                  <a
                    href={buildWhatsAppUrl({
                      accommodation: room.name,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#183D2B] text-[#F6F3EA] py-3.5 px-5 rounded-full text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCE NATURE */}
      <section className="py-16 sm:py-24 md:py-32 bg-[#183D2B] text-[#F6F3EA]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="max-w-2xl space-y-4 mb-10 sm:mb-16">
            <p className="text-xs tracking-[0.26em] uppercase text-[#A8B89A] font-semibold">
              Experience Nature
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.08]">
              Rhythms of the Poondi Hills
            </h2>
            <p className="text-[#D8C9AD]/90 text-base leading-relaxed">
              Every hour at Mystree Falls brings a quieter, richer connection with
              the Western Ghats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-3xl overflow-hidden bg-[#244B35]/60 border border-[#A8B89A]/15"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5 sm:p-7 space-y-2.5">
                  <span className="text-[11px] tracking-[0.2em] uppercase text-[#A8B89A]">
                    {exp.tag}
                  </span>
                  <h3 className="font-serif text-2xl text-[#F6F3EA]">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-[#D8C9AD]/85 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GALLERY */}
      <section className="py-16 sm:py-24 md:py-32 bg-[#F6F3EA]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
                Visual Journal
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#183D2B] mt-2">
                Moments in the Mist
              </h2>
            </div>

            <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase font-medium transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#183D2B] text-[#F6F3EA]"
                      : "bg-white text-[#183D2B] border border-[#D8C9AD] hover:bg-[#D8C9AD]/30"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 space-y-5 sm:space-y-6">
            {filteredGallery.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="group relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer shadow-md"
              >
                <img
                  src={item.type === "video" ? item.poster : item.src}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {item.type === "video" && (
                  <div className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-[#183D2B]/80 backdrop-blur-sm text-[#F6F3EA] flex items-center justify-center shadow-lg">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B]/85 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 sm:p-5 text-[#F6F3EA]">
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#D8C9AD]">
                      {item.category}
                    </p>
                    <p className="font-serif text-xl">{item.title}</p>
                  </div>
                  <Maximize2 className="w-4 h-4 shrink-0" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPLORE POONDI & KODAIKANAL */}
      <section className="py-16 sm:py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-8 sm:space-y-10">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
              Explore Poondi & Kodaikanal
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#183D2B]">
              Nearby Trails & Scenic Wonders
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ATTRACTIONS.map((place) => (
              <div
                key={place.name}
                className="rounded-2xl overflow-hidden bg-[#F6F3EA] border border-[#D8C9AD]/50"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="text-[11px] tracking-[0.18em] uppercase text-[#244B35] font-semibold">
                    {place.distance} from stay
                  </span>
                  <h3 className="font-serif text-2xl text-[#183D2B]">
                    {place.name}
                  </h3>
                  <p className="text-xs text-[#244B35]/85 leading-relaxed">
                    {place.highlight}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GUEST EXPERIENCES & HOSPITALITY PROMISE */}
      <section className="py-16 sm:py-24 bg-[#D8C9AD]/30 border-y border-[#D8C9AD]/60">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.24em] uppercase text-[#244B35] font-semibold">
              <Sparkles className="w-4 h-4" />
              Guest Experiences
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#183D2B]">
              Crafted for Memorable Stays
            </h2>
            <p className="text-sm md:text-base text-[#244B35]/85">
              Rather than displaying unverified reviews, here is what every guest
              experiences at Mystree Falls—and we invite you to share your story
              after your stay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {HOSPITALITY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-[#D8C9AD]/60 shadow-sm space-y-3"
              >
                <h3 className="font-serif text-2xl text-[#183D2B]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#244B35]/90 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BOOKING SECTION */}
      <BookingSection />

      {/* LIGHTBOX */}
      <GalleryModal
        items={filteredGallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </div>
  );
}

