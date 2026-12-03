import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function GalleryModal({ items, activeIndex, onClose, onSelect }) {
  const touchStartX = useRef(null);

  if (activeIndex === null || activeIndex < 0 || !items[activeIndex]) return null;
  const current = items[activeIndex];

  const prev = (e) => {
    e?.stopPropagation();
    onSelect((activeIndex - 1 + items.length) % items.length);
  };

  const next = (e) => {
    e?.stopPropagation();
    onSelect((activeIndex + 1) % items.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff > 0) prev();
      else next();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="fixed inset-0 z-50 bg-[#183D2B]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
      >
        <button
          type="button"
          aria-label="Close lightbox"
          onClick={onClose}
          className="z-10 absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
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
              className="max-h-[65vh] sm:max-h-[75vh] w-auto max-w-full rounded-2xl shadow-2xl bg-black"
            />
          ) : (
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[65vh] sm:max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
          )}
          <div className="mt-4 sm:mt-5 text-center text-[#F6F3EA]">
            <p className="text-xs tracking-[0.24em] uppercase text-[#A8B89A]">
              {current.category}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl mt-1">{current.title}</h3>
          </div>

          {/* Mobile Prev/Next Controls */}
          <div className="flex sm:hidden items-center justify-between w-full max-w-xs mt-5">
            <button
              type="button"
              aria-label="Previous item"
              onClick={prev}
              className="p-3 rounded-full bg-white/15 text-white active:scale-95 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs tracking-[0.2em] text-[#D8C9AD]">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              aria-label="Next item"
              onClick={next}
              className="p-3 rounded-full bg-white/15 text-white active:scale-95 transition-transform"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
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
