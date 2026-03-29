"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="ueber-uns"
      ref={ref}
      className="relative py-24 sm:py-32 bg-cream overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta/5 rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-terracotta text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              Über uns
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-light leading-tight mb-8">
              Eine feste Größe
              <br />
              <span className="italic text-warm-brown">in Ludwigsburg</span>
            </h2>
            <div className="space-y-5 text-warm-brown-light leading-relaxed">
              <p>
                Seit Jahrzehnten ist das Café Ennui ein Treffpunkt für alle, die
                guten Geschmack zu schätzen wissen. Mitten in der Fußgängerzone
                von Ludwigsburg gelegen, verbinden wir gehobene Bistro-Kultur mit
                schwäbischer Herzlichkeit.
              </p>
              <p>
                Ob ausgiebiges Frühstück am Morgen, entspannter Lunch unter der
                Woche oder ein Glas Wein auf unserer Terrasse am Abend — bei uns
                finden Sie immer den richtigen Rahmen für genussvolle Momente.
              </p>
              <p>
                Frische Zutaten, saisonale Gerichte und eine Atmosphäre, die
                gleichzeitig stilvoll und entspannt ist — gehoben, aber nie steif.
              </p>
            </div>
          </motion.div>

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80')",
                }}
              />
              <div className="absolute inset-0 bg-warm-brown/10" />
            </div>
            {/* Small overlapping image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-8 -left-8 w-40 h-40 sm:w-48 sm:h-48 rounded-xl overflow-hidden shadow-xl border-4 border-cream"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80')",
                }}
              />
            </motion.div>
            {/* Second small overlapping image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -top-6 -right-4 w-32 h-32 sm:w-40 sm:h-40 rounded-xl overflow-hidden shadow-xl border-4 border-cream"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=400&q=80')",
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
