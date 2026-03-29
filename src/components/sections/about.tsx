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
      {/* Subtle decorative element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta/5 rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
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
                Seit Jahrzehnten ist das Café Ennui ein Treffpunkt für alle, die guten
                Geschmack zu schätzen wissen. In der Fußgängerzone von Ludwigsburg
                gelegen, verbindet unser Haus mediterranes Flair mit schwäbischer
                Gastlichkeit.
              </p>
              <p>
                Ob ein ausgiebiges Frühstück am Sonntagmorgen, ein schneller Lunch
                unter der Woche oder ein Glas Wein auf unserer Terrasse am Abend —
                bei uns finden Sie immer den richtigen Rahmen für genussvolle
                Momente.
              </p>
              <p>
                Unsere Küche setzt auf frische, hochwertige Zutaten und verbindet
                italienische Klassiker mit kreativen, modernen Gerichten. Dazu eine
                Atmosphäre, die gleichzeitig stilvoll und entspannt ist — gehoben,
                aber nie steif.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-sand">
              {[
                { value: "4,4", label: "Google Sterne" },
                { value: "1.100+", label: "Bewertungen" },
                { value: "seit\u00A0'90er", label: "Tradition" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl sm:text-4xl text-terracotta font-semibold">
                    {stat.value}
                  </p>
                  <p className="text-warm-brown-light text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80')",
                }}
              />
              <div className="absolute inset-0 bg-warm-brown/10" />
            </div>
            {/* Overlapping accent card */}
            <div className="absolute -bottom-6 -left-6 bg-terracotta text-cream p-6 rounded-xl shadow-xl max-w-[220px]">
              <p className="font-serif text-2xl font-semibold italic">
                &ldquo;Man fühlt sich immer sehr wohl&rdquo;
              </p>
              <p className="text-cream/70 text-sm mt-2">— Adriana K.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
