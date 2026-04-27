import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, MapPin, ShoppingBag } from "lucide-react";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Locations", href: "#locations" },
  { label: "Gallery", href: "#gallery" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logoSize = scrolled ? 70 : 130;

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-[120] glass-nav transition-[padding] duration-300`}
        style={{ paddingTop: scrolled ? 8 : 16, paddingBottom: scrolled ? 8 : 16 }}
      >
        <div className="max-w-[1500px] mx-auto px-5 md:px-10 flex items-center justify-between gap-6">
          {/* Left links */}
          <nav className="hidden lg:flex items-center gap-7 flex-1">
            {NAV_LINKS.slice(0, 2).map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-body text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1f5e36] hover:text-[#f3b700] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Logo */}
          <a href="#top" className="flex-shrink-0 flex items-center justify-center">
            <motion.div
              animate={{ width: logoSize, height: logoSize }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              className="rounded-full bg-[#f3b700] flex flex-col items-center justify-center shadow-[0_10px_30px_-10px_rgba(243,183,0,0.6)]"
              style={{ minWidth: logoSize }}
            >
              <div
                className="font-display font-black text-[#1f5e36] leading-[0.85] text-center"
                style={{ fontSize: scrolled ? 11 : 18, letterSpacing: "-0.02em" }}
              >
                MADRAS
              </div>
              <div
                className="font-accent italic text-white leading-none"
                style={{ fontSize: scrolled ? 8 : 12 }}
              >
                &amp;
              </div>
              <div
                className="font-display font-black text-[#1f5e36] leading-[0.85] text-center"
                style={{ fontSize: scrolled ? 11 : 18, letterSpacing: "-0.02em" }}
              >
                CAFE
              </div>
            </motion.div>
          </a>

          {/* Right links */}
          <nav className="hidden lg:flex items-center gap-7 flex-1 justify-end">
            {NAV_LINKS.slice(2).map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-body text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1f5e36] hover:text-[#f3b700] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#order"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f5e36] text-[#f3b700] font-body text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-[#13391f] transition-colors"
            >
              <ShoppingBag size={14} /> Order
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden text-[#1f5e36]"
          >
            <Menu size={26} />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 220, damping: 28 }}
          className="fixed inset-0 z-[150] bg-[#f3b700] flex flex-col p-8"
        >
          <div className="flex justify-between items-center">
            <span className="font-accent italic text-[#1f5e36] text-2xl">Madras &amp; Cafe</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-[#1f5e36]">
              <X size={28} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center gap-6">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display font-black text-[#1f5e36] text-5xl leading-none uppercase"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <a
              href="#order"
              className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-[#1f5e36] text-[#f3b700] font-body font-bold uppercase tracking-[0.2em]"
            >
              <ShoppingBag size={16} /> Order Online
            </a>
            <a
              href="#locations"
              className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full border-2 border-[#1f5e36] text-[#1f5e36] font-body font-bold uppercase tracking-[0.2em]"
            >
              <MapPin size={16} /> Find Us
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;
