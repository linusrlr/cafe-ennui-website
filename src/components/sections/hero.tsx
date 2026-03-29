"use client";

import { motion } from "framer-motion";
import { ArrowDown, BookOpen } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background placeholder with warm overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/60 via-espresso/40 to-espresso/70" />
      </div>

      {/* Decorative grain */}
      <div className="absolute inset-0 grain-overlay" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Small tagline above */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sand/90 text-sm sm:text-base tracking-[0.3em] uppercase mb-6"
        >
          Seestraße 3 &middot; Ludwigsburg
        </motion.p>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-cream leading-none mb-6"
        >
          Café Ennui
        </motion.h1>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-24 h-[1px] bg-terracotta mx-auto mb-6"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-serif text-xl sm:text-2xl md:text-3xl text-cream/90 italic font-light mb-10"
        >
          Genuss mit Stil — Mitten in Ludwigsburg
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#kontakt"
            className="group bg-terracotta text-cream px-8 py-4 rounded-full text-base font-medium tracking-wide hover:bg-terracotta-light transition-all duration-300 hover:shadow-lg hover:shadow-terracotta/30"
          >
            Tisch reservieren
          </a>
          <a
            href="#speisekarte"
            className="group flex items-center gap-2 border border-cream/40 text-cream px-8 py-4 rounded-full text-base font-medium tracking-wide hover:bg-cream/10 transition-all duration-300"
          >
            <BookOpen className="w-4 h-4" />
            Speisekarte ansehen
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-5 h-5 text-cream/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
