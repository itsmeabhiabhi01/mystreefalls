import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "../data/propertyData";

export default function WhatsAppFloating() {
  const url = buildWhatsAppUrl();

  return (
    <>
      {/* Desktop & Tablet Floating Pill */}
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        aria-label="Enquire on WhatsApp"
        className="hidden md:flex fixed bottom-7 right-7 z-40 items-center gap-2.5 bg-[#183D2B] text-[#F6F3EA] pl-4 pr-5 py-3.5 rounded-full shadow-2xl border border-[#A8B89A]/35 hover:bg-[#244B35] hover:-translate-y-0.5 transition-all duration-300"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A8B89A] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#A8B89A]" />
        </span>
        <MessageCircle className="w-4 h-4" />
        <span className="text-xs font-semibold tracking-[0.14em] uppercase">
          WhatsApp Enquiry
        </span>
      </motion.a>

      {/* Mobile Bottom Sticky CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F6F3EA]/95 backdrop-blur-md border-t border-[#183D2B]/15 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2.5 bg-[#183D2B] text-[#F6F3EA] py-3 rounded-full text-xs font-semibold tracking-[0.14em] uppercase shadow-lg active:scale-[0.98] transition-transform"
        >
          <MessageCircle className="w-4 h-4" />
          Book / Enquire via WhatsApp
        </a>
      </div>
    </>
  );
}

