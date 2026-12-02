import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function GalleryModal({ items, activeIndex, onClose, onSelect }) {
  if (activeIndex === null || activeIndex < 0 || !items[activeIndex]) return null;
  const current = items[activeIndex];

  const prev = (e) => {
    e.stopPropagation();
    onSelect((activeIndex - 1 + items.length) % items.length);
  };

  const next = (e) => {
    e.stopPropagation();
    onSelect((activeIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#183D2B]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
      >
        <button
          type="button"
          aria-label="Close lightbox"
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <button
          type="button"
          aria-label="Previous image"
          onClick={prev}
          className="hidden sm:flex absolute left-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="max-w-5xl w-full flex flex-col items-center"
        >
          {current.type === "video" ? (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[75vh] w-auto rounded-2xl shadow-2xl bg-black"
            />
          ) : (
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
          )}
          <div className="mt-5 text-center text-[#F6F3EA]">
            <p className="text-xs tracking-[0.24em] uppercase text-[#A8B89A]">
              {current.category}
            </p>
            <h3 className="font-serif text-2xl mt-1">{current.title}</h3>
          </div>
        </motion.div>

        <button
          type="button"
          aria-label="Next image"
          onClick={next}
          className="hidden sm:flex absolute right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

