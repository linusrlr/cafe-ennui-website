"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const images = [
  {
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80",
    alt: "Bar & Ambiente",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80",
    alt: "Tresen",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=600&q=80",
    alt: "Gemütliche Ecke",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=80",
    alt: "Terrasse",
    span: "col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80",
    alt: "Café bei Tag",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
    alt: "Abendstimmung",
    span: "",
  },
];

export default function Atmosphaere() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="atmosphaere" ref={ref} className="py-24 sm:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-terracotta text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Impressionen
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-light">
            Die <span className="italic text-warm-brown">Atmosphäre</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative rounded-xl overflow-hidden group ${img.span}`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${img.src}')` }}
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/30 transition-all duration-500" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-cream text-sm font-medium tracking-wide">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
