"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    title: "Frühstück",
    desc: "Ein genussvoller Start in den Tag — von herzhaft bis süß, mit frischen Zutaten und hausgemachten Aufstrichen.",
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&q=80",
  },
  {
    title: "Mittag & Abend",
    desc: "Saisonale Gerichte, die überraschen. Frisch zubereitet und liebevoll angerichtet — jeden Tag aufs Neue.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
  },
  {
    title: "Kaffee & Kuchen",
    desc: "Feiner Kaffee aus der Siebträgermaschine, dazu hausgemachte Kuchen und Gebäck — die perfekte Auszeit.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
  },
];

export default function UnsereWelt() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="unsere-welt"
      ref={ref}
      className="relative py-24 sm:py-32 bg-cream-dark overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-72 h-72 bg-olive/5 rounded-full -translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-6"
        >
          <p className="text-terracotta text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Unsere Welt
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-light mb-6">
            Für jeden <span className="italic text-warm-brown">Moment</span>
          </h2>
          <p className="text-warm-brown-light max-w-lg mx-auto mb-16 font-light italic font-serif text-lg">
            Unsere Karte wechselt mit den Jahreszeiten.
            <br />
            Lasst euch vor Ort überraschen.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-default"
            >
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${cat.image}')` }}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                <h3 className="font-serif text-2xl sm:text-3xl text-cream font-semibold mb-2">
                  {cat.title}
                </h3>
                <p className="text-cream/80 text-sm leading-relaxed font-light">
                  {cat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
