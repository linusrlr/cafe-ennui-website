"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const dishes = [
  {
    name: "Frühstück für Zwei",
    desc: "Brötchen, Croissants, Aufschnitt, Käse, Rührei, Marmelade, Butter, Orangensaft & Heißgetränke",
    price: "29,90",
    tag: "Beliebt",
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&q=80",
  },
  {
    name: "Italienisches Frühstück",
    desc: "Ciabatta, Prosciutto, Mozzarella, Tomaten, Basilikum, Olivenöl & Cappuccino",
    price: "14,90",
    tag: "Klassiker",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80",
  },
  {
    name: "Toskanische Tagliatelle",
    desc: "Frische Tagliatelle mit Gemüse der Saison, Parmesan & Olivenöl – reichlich und aromatisch",
    price: "16,90",
    tag: "Empfehlung",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=80",
  },
  {
    name: "Buddha Bowl",
    desc: "Quinoa, Avocado, Edamame, Süßkartoffel, Hummus & Tahini-Dressing",
    price: "15,90",
    tag: "Vegetarisch",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
  },
  {
    name: "Burger des Tages",
    desc: "Täglich wechselnde Burger-Kreation mit hausgemachter Sauce & knusprigen Wedges",
    price: "17,90",
    tag: "Täglich neu",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
  },
  {
    name: "Hausgemachte Limonade",
    desc: "Frisch gepresste Zitronen, Minze & ein Hauch Ingwer – erfrischend und natürlich",
    price: "5,90",
    tag: "Erfrischend",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=80",
  },
];

export default function MenuHighlights() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="speisekarte"
      ref={ref}
      className="relative py-24 sm:py-32 bg-cream-dark overflow-hidden"
    >
      {/* Decorative */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-olive/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-terracotta text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Unsere Highlights
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-light">
            Von der <span className="italic text-warm-brown">Speisekarte</span>
          </h2>
          <p className="mt-4 text-warm-brown-light max-w-lg mx-auto">
            Frische Zutaten, mediterrane Inspiration und Liebe zum Detail —
            entdecken Sie unsere beliebtesten Gerichte.
          </p>
        </motion.div>

        {/* Dishes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${dish.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/30 to-transparent" />
                {/* Tag */}
                <span className="absolute top-4 left-4 bg-terracotta/90 backdrop-blur-sm text-cream text-xs font-medium px-3 py-1.5 rounded-full tracking-wide">
                  {dish.tag}
                </span>
              </div>
              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-serif text-xl text-espresso font-semibold">
                    {dish.name}
                  </h3>
                  <span className="text-terracotta font-serif text-xl font-semibold whitespace-nowrap">
                    {dish.price}€
                  </span>
                </div>
                <p className="text-warm-brown-light text-sm leading-relaxed">
                  {dish.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 text-warm-brown-light text-sm italic"
        >
          Unsere vollständige Speisekarte mit Tagesgerichten finden Sie vor Ort
          oder auf unserer Tafel.
        </motion.p>
      </div>
    </section>
  );
}
