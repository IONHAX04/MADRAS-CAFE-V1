import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, ArrowUp } from "lucide-react";
import { locations } from "../mock";

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 12.06C22 6.51 17.52 2 12 2S2 6.51 2 12.06C2 17.06 5.66 21.21 10.44 22v-7.03H7.9v-2.91h2.54V9.84c0-2.51 1.49-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22C18.34 21.21 22 17.06 22 12.06z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25h6.832l4.713 6.231 5.445-6.231zm-1.16 17.52h1.833L7.084 4.126H5.117l11.967 15.644z" />
  </svg>
);

const Footer = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer id="locations" className="relative bg-[#1f5e36] text-white pt-20 md:pt-28 pb-10 overflow-hidden">
      <div className="noise-overlay" />
      <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#f3b700]/10 blur-3xl" />

      <div className="relative max-w-[1500px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <motion.h3
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-display font-black leading-[0.85] tracking-[-0.03em] text-[80px] md:text-[140px]"
            >
              MADRAS
              <span className="block font-accent italic font-normal text-[#f3b700] text-4xl md:text-5xl mt-1">
                & Cafe
              </span>
            </motion.h3>
            <p className="font-accent italic text-white/80 text-2xl mt-6 max-w-md">
              The answers to all your cravings, all in a single brass tumbler.
            </p>

            <div className="flex items-center gap-3 mt-8">
              {[
                { icon: <FacebookIcon className="w-5 h-5" />, label: "Facebook" },
                { icon: <InstagramIcon className="w-5 h-5" />, label: "Instagram" },
                { icon: <TwitterIcon className="w-5 h-5" />, label: "Twitter" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-11 h-11 rounded-full border-2 border-[#f3b700] text-[#f3b700] flex items-center justify-center hover:bg-[#f3b700] hover:text-[#1f5e36] transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div className="md:col-span-5">
            <div className="font-body uppercase tracking-[0.3em] text-[11px] text-[#f3b700] mb-5">
              Locations
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {locations.map((l) => (
                <div key={l.city} className="border-t border-[#f3b700]/30 pt-3">
                  <div className="font-display font-black text-xl uppercase tracking-[-0.02em]">
                    {l.city}
                  </div>
                  <div className="font-body text-white/80 text-sm mt-1.5 flex items-start gap-2">
                    <MapPin size={14} className="mt-0.5 text-[#f3b700] flex-shrink-0" />
                    {l.address}
                  </div>
                  <div className="font-body text-white/70 text-sm mt-1 flex items-start gap-2">
                    <Clock size={14} className="mt-0.5 text-[#f3b700] flex-shrink-0" />
                    {l.hours}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order */}
          <div id="order" className="md:col-span-2">
            <div className="font-body uppercase tracking-[0.3em] text-[11px] text-[#f3b700] mb-5">
              Order Now
            </div>
            <p className="font-body text-white/80 text-sm leading-relaxed">
              Track and manage your order online.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href="#order"
                className="inline-flex items-center justify-center bg-[#f3b700] text-[#1f5e36] font-body font-bold uppercase tracking-[0.2em] text-xs px-4 py-3 rounded-full hover:bg-white transition-colors"
              >
                Order Delivery
              </a>
              <a
                href="#order"
                className="inline-flex items-center justify-center border-2 border-[#f3b700] text-[#f3b700] font-body font-bold uppercase tracking-[0.2em] text-xs px-4 py-3 rounded-full hover:bg-[#f3b700] hover:text-[#1f5e36] transition-colors"
              >
                Order Pickup
              </a>
              <a
                href="tel:+910000000000"
                className="inline-flex items-center justify-center gap-2 text-white/85 font-body text-sm mt-2 hover:text-[#f3b700] transition-colors"
              >
                <Phone size={14} /> +91 00 0000 0000
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-[#f3b700]/20 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="font-body text-white/60 text-xs uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} Madras Cafe. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/60 hover:text-[#f3b700] text-xs uppercase tracking-[0.2em] font-body">
              Privacy
            </a>
            <a href="#" className="text-white/60 hover:text-[#f3b700] text-xs uppercase tracking-[0.2em] font-body">
              Terms
            </a>
            <button
              onClick={scrollTop}
              className="inline-flex items-center gap-2 text-[#f3b700] hover:text-white text-xs uppercase tracking-[0.2em] font-body"
            >
              <ArrowUp size={14} /> Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
