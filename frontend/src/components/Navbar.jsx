import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, Coffee } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About Us", href: "#about" },
  { label: "Locations", href: "#locations" },
  { label: "Contact", href: "#contact" },
];

const Logo = ({ scrolled }) => (
  <a href="#home" className="flex items-center gap-2.5" aria-label="Madras Cafe">
    <span
      className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-colors ${
        scrolled
          ? "bg-brand-green text-brand-gold"
          : "bg-brand-gold text-brand-green"
      }`}
    >
      <Coffee size={20} strokeWidth={2.4} />
    </span>
    <span className="flex flex-col leading-tight">
      <span
        className={`font-heading font-extrabold text-lg md:text-xl tracking-tight transition-colors ${
          scrolled ? "text-brand-green" : "text-white"
        }`}
      >
        Madras Cafe
      </span>
      <span
        className={`font-display italic text-[11px] -mt-0.5 transition-colors ${
          scrolled ? "text-brand-green/70" : "text-white/80"
        }`}
      >
        Est. 1962 • Mylapore
      </span>
    </span>
  </a>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-[120] transition-all duration-300 ${
          scrolled ? "glass-nav-solid" : "glass-nav-clear"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-4 py-3 md:py-4">
            <Logo scrolled={scrolled} />

            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className={`nav-link font-heading text-[14px] font-medium transition-colors ${
                    scrolled
                      ? "text-brand-green hover:text-brand-greendeep"
                      : "text-white/95 hover:text-brand-gold"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#order"
                className={`hidden sm:inline-flex items-center gap-2 font-heading font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-soft ${
                  scrolled
                    ? "bg-brand-green text-white hover:bg-brand-greendeep"
                    : "bg-brand-gold text-brand-green hover:bg-white"
                }`}
              >
                <ShoppingBag size={16} /> Order Now
              </a>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  scrolled
                    ? "bg-brand-green text-brand-gold"
                    : "bg-brand-gold text-brand-green"
                }`}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 240, damping: 28 }}
            className="fixed inset-0 z-[150] bg-white flex flex-col p-6"
          >
            <div className="flex justify-between items-center">
              <Logo scrolled />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="w-10 h-10 rounded-full bg-brand-green text-brand-gold flex items-center justify-center"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="flex-1 flex flex-col justify-center gap-5">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="font-heading font-extrabold text-brand-green text-4xl"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <a
              href="#order"
              className="inline-flex items-center justify-center gap-2 bg-brand-green text-white font-heading font-semibold px-6 py-4 rounded-full"
            >
              <ShoppingBag size={18} /> Order Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
