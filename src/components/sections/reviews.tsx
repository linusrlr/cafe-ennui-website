"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sophia F.",
    text: "Wir sind regelmäßig hier und das Frühstück ist grundsätzlich sehr lecker. Die Portionen sind großzügig und alles ist immer frisch. Toller Start in den Tag!",
    rating: 5,
    time: "vor 2 Monaten",
  },
  {
    name: "Adriana K.",
    text: "Tolle Atmosphäre, gemütlich, man fühlt sich immer sehr wohl. Das Personal ist super freundlich und aufmerksam. Besonders die Terrasse im Sommer ist ein Traum.",
    rating: 5,
    time: "vor 3 Monaten",
  },
  {
    name: "Burkhard",
    text: "Toskanische Tagliatelle war lecker, reichlich mit frischem Gemüse und Parmesan. Dazu ein Glas Weißwein — perfekter Lunch in entspannter Atmosphäre.",
    rating: 5,
    time: "vor 1 Monat",
  },
  {
    name: "Marco L.",
    text: "Die hausgemachte Limonade ist sensationell! Dazu der Burger des Tages — saftig und kreativ belegt. Wir kommen definitiv wieder. Preis-Leistung stimmt.",
    rating: 4,
    time: "vor 2 Wochen",
  },
];

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="bewertungen"
      ref={ref}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Parallax background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-espresso/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-terracotta-light text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Was unsere Gäste sagen
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream font-light">
            Bewertungen
          </h2>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-terracotta text-terracotta"
                />
              ))}
            </div>
            <span className="text-cream/80 text-lg font-serif ml-2">
              4,4 von 5 &middot; über 1.100 Bewertungen
            </span>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-cream/10 backdrop-blur-sm border border-cream/10 rounded-2xl p-6 hover:bg-cream/15 transition-colors duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-terracotta text-terracotta"
                  />
                ))}
                {[...Array(5 - review.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-cream/30" />
                ))}
              </div>
              <p className="text-cream/90 text-sm leading-relaxed mb-4 font-light">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <p className="text-terracotta-light font-medium text-sm">
                  {review.name}
                </p>
                <p className="text-cream/40 text-xs">{review.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
