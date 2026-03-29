"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const images = [
  {
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80",
    alt: "Café Innenraum",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    alt: "Cappuccino",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80",
    alt: "Dessert",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80",
    alt: "Terrasse",
    span: "col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    alt: "Frischer Salat",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80",
    alt: "Abendstimmung",
    span: "",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="galerie" ref={ref} className="py-24 sm:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            Ein Blick ins <span className="italic text-warm-brown">Ennui</span>
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative rounded-xl overflow-hidden group cursor-pointer ${img.span}`}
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
