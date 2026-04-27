import React from "react";
import { motion } from "framer-motion";
import { galleryImages } from "../mock";
import { Instagram } from "lucide-react";

const Gallery = () => {
  return (
    <section id="gallery" className="relative bg-[#fff8e6] py-24 md:py-32">
      <div className="max-w-[1500px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
          <div>
            <div className="font-body uppercase tracking-[0.3em] text-[11px] text-[#1f5e36]/70 mb-3 inline-flex items-center gap-2">
              <Instagram size={14} /> @MADRASCAFE
            </div>
            <h2 className="font-display font-black text-[#1f5e36] text-[64px] md:text-[110px] leading-[0.85] tracking-[-0.03em]">
              IN THE WILD
            </h2>
          </div>
          <p className="font-accent italic text-[#1f5e36]/80 text-xl md:text-2xl max-w-sm">
            Tag us. We&apos;ll repost your finest food crimes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((src, i) => (
            <motion.a
              key={i}
              href="#gallery"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              className="group relative aspect-square overflow-hidden rounded-[6px] bg-[#1f5e36]"
            >
              <motion.img
                src={src}
                alt={`gallery-${i}`}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 bg-[#1f5e36]/0 group-hover:bg-[#1f5e36]/40 transition-colors flex items-center justify-center">
                <Instagram
                  size={28}
                  className="text-[#f3b700] opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
