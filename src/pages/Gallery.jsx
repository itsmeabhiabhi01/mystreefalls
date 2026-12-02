import { useState } from "react";
import { motion } from "framer-motion";
import { Maximize2, Play } from "lucide-react";
import { GALLERY_ITEMS } from "../data/propertyData";
import GalleryModal from "../components/GalleryModal";

const CATEGORIES = ["All", "Videos", "Landscapes", "Cottages", "Experiences", "Mornings"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : activeCategory === "Videos"
      ? GALLERY_ITEMS.filter((i) => i.type === "video")
      : GALLERY_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <div className="pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
              Photography
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-medium text-[#183D2B]">
              Poondi Through the Seasons
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase font-medium transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#183D2B] text-[#F6F3EA]"
                    : "bg-white text-[#183D2B] border border-[#D8C9AD]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((item, idx) => (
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5 text-[#F6F3EA]">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#D8C9AD]">
                    {item.category}
                  </p>
                  <p className="font-serif text-xl">{item.title}</p>
                </div>
                <Maximize2 className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <GalleryModal
        items={filtered}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </div>
  );
}

