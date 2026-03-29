"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SectionDividerProps {
  quote?: string;
  variant?: "wave" | "line";
}

export default function SectionDivider({
  quote,
  variant = "line",
}: SectionDividerProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div
      ref={ref}
      className="relative py-12 sm:py-16 overflow-hidden bg-cream"
    >
      {variant === "wave" && (
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
          <svg
            viewBox="0 0 1200 120"
            className="w-full h-20 text-warm-brown"
            preserveAspectRatio="none"
          >
            <path
              d="M0,60 C200,20 400,100 600,60 C800,20 1000,100 1200,60"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>
      )}

      {quote ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center px-4"
        >
          <div className="flex items-center justify-center gap-6 mb-6">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-16 sm:w-24 h-[1px] bg-sand origin-right"
            />
            <span className="text-terracotta/40 text-2xl font-serif">&bull;</span>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-16 sm:w-24 h-[1px] bg-sand origin-left"
            />
          </div>
          <p
            className="font-serif italic text-xl sm:text-2xl md:text-3xl text-warm-brown/60 font-light max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            &ldquo;{quote}&rdquo;
          </p>
          <div className="flex items-center justify-center gap-6 mt-6">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-16 sm:w-24 h-[1px] bg-sand origin-right"
            />
            <span className="text-terracotta/40 text-2xl font-serif">&bull;</span>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-16 sm:w-24 h-[1px] bg-sand origin-left"
            />
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="w-24 h-[1px] bg-sand mx-auto"
        />
      )}
    </div>
  );
}
