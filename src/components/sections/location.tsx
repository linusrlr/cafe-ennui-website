"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Car, Train, Footprints } from "lucide-react";

export default function Location() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="lage" ref={ref} className="py-24 sm:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-terracotta text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            So finden Sie uns
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-light">
            Lage & <span className="italic text-warm-brown">Anfahrt</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2622.5!2d9.192!3d48.894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4799c7a3a0d0d0d1%3A0x0!2sSeestra%C3%9Fe+3%2C+71638+Ludwigsburg!5e0!3m2!1sde!2sde!4v1710000000000!5m2!1sde!2sde"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Standort Café Ennui"
            />
          </motion.div>

          {/* Directions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-olive/10 rounded-full flex items-center justify-center">
                  <Footprints className="w-5 h-5 text-olive" />
                </div>
                <h3 className="font-serif text-xl text-espresso">Zu Fuß</h3>
              </div>
              <p className="text-warm-brown-light text-sm leading-relaxed">
                Direkt in der Fußgängerzone gelegen — nur wenige Gehminuten vom
                Marktplatz und dem Schloss Ludwigsburg entfernt.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-terracotta/10 rounded-full flex items-center justify-center">
                  <Train className="w-5 h-5 text-terracotta" />
                </div>
                <h3 className="font-serif text-xl text-espresso">ÖPNV</h3>
              </div>
              <p className="text-warm-brown-light text-sm leading-relaxed">
                Haltestelle &ldquo;Ludwigsburg Mitte&rdquo; (S-Bahn S4/S5) oder
                Bushaltestelle &ldquo;Arsenalplatz&rdquo; — von dort ca. 5 Min. zu Fuß.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-warm-brown/10 rounded-full flex items-center justify-center">
                  <Car className="w-5 h-5 text-warm-brown" />
                </div>
                <h3 className="font-serif text-xl text-espresso">Auto</h3>
              </div>
              <p className="text-warm-brown-light text-sm leading-relaxed">
                Parkhäuser &ldquo;Marstall&rdquo; und &ldquo;Rathaus&rdquo; in
                unmittelbarer Nähe. Alternativ Parkhaus am Bahnhof.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
