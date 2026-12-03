import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PROPERTY, buildWhatsAppUrl } from "../data/propertyData";

const LEFT_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Stay", to: "/stay" },
  { label: "Experiences", to: "/experiences" },
];

const RIGHT_LINKS = [
  { label: "Gallery", to: "/gallery" },
  { label: "Explore", to: "/explore" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solidNav = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          solidNav
            ? "bg-[#F6F3EA]/95 backdrop-blur-md border-b border-[#183D2B]/10 py-3.5 text-[#183D2B] shadow-sm"
            : "bg-gradient-to-b from-[#183D2B]/65 to-transparent py-5 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
          {/* Left Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.14em] uppercase font-medium">
            {LEFT_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1 transition-opacity hover:opacity-75 ${
                  pathname === link.to ? "opacity-100" : "opacity-85"
                }`}
              >
                {link.label}
                {pathname === link.to && (
                  <motion.span
                    layoutId="mystree-nav-underline"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                      solidNav ? "bg-[#183D2B]" : "bg-[#D8C9AD]"
                    }`}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Center Editorial Brand */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <img
              src="/logo.png"
              alt="Mystree Falls Mudhouse Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full object-cover border border-[#D8C9AD]/60 shadow-sm shrink-0"
            />
            <div className="flex flex-col items-start">
              <span className="font-serif text-lg sm:text-xl md:text-[26px] tracking-[0.06em] font-semibold leading-none">
                {PROPERTY.name}
              </span>
              <span
                className={`text-[9px] sm:text-[10px] tracking-[0.24em] sm:tracking-[0.28em] uppercase mt-1 ${
                  solidNav ? "text-[#244B35]" : "text-[#D8C9AD]"
                }`}
              >
                Poondi · Kodaikanal
              </span>
            </div>
          </Link>

          {/* Right Navigation + WhatsApp CTA (Desktop) */}
          <div className="hidden lg:flex items-center gap-7">
            <nav className="flex items-center gap-7 text-[13px] tracking-[0.14em] uppercase font-medium">
              {RIGHT_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 transition-opacity hover:opacity-75 ${
                    pathname === link.to ? "opacity-100" : "opacity-85"
                  }`}
                >
                  {link.label}
                  {pathname === link.to && (
                    <motion.span
                      layoutId="mystree-nav-underline"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                        solidNav ? "bg-[#183D2B]" : "bg-[#D8C9AD]"
                      }`}
                    />
                  )}
                </Link>
              ))}
            </nav>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase font-medium transition-all duration-300 ${
                solidNav
                  ? "bg-[#183D2B] text-[#F6F3EA] hover:bg-[#244B35]"
                  : "bg-[#F6F3EA] text-[#183D2B] hover:bg-[#D8C9AD]"
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Book Stay
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full border border-current/25 transition-transform active:scale-95"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[45] bg-[#183D2B] text-[#F6F3EA] pt-22 pb-[max(2rem,env(safe-area-inset-bottom))] px-6 sm:px-8 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-2 mt-2">
              {[...LEFT_LINKS, ...RIGHT_LINKS].map((link, idx) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-serif text-2xl sm:text-3xl tracking-wide py-3 border-b border-[#A8B89A]/20 flex items-center justify-between ${
                    pathname === link.to ? "text-[#D8C9AD]" : ""
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-sans tracking-[0.2em] text-[#A8B89A]">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A8B89A]">
                {PROPERTY.location}
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#F6F3EA] text-[#183D2B] py-4 rounded-full font-semibold text-sm tracking-wider uppercase active:scale-[0.98] transition-transform"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire via WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

