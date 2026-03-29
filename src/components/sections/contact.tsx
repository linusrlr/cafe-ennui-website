"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Phone, MapPin } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/4917612345678?text=Hallo%2C%20ich%20m%C3%B6chte%20gerne%20einen%20Tisch%20reservieren.%0AName%3A%20%0ADatum%3A%20%0AUhrzeit%3A%20%0APersonenanzahl%3A%20";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="kontakt" ref={ref} className="py-24 sm:py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-terracotta text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Besuchen Sie uns
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-light">
            Öffnungszeiten & <span className="italic text-warm-brown">Lage</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Opening hours */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-terracotta/10 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-terracotta" />
                </div>
                <h3 className="font-serif text-2xl text-espresso">
                  Öffnungszeiten
                </h3>
              </div>
              <div className="space-y-3 text-warm-brown-light">
                <div className="flex justify-between py-2 border-b border-sand/50">
                  <span>Montag</span>
                  <span className="font-medium text-espresso">
                    9:00 – 22:00 Uhr
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-sand/50">
                  <span>Dienstag – Samstag</span>
                  <span className="font-medium text-espresso">
                    9:00 – 0:00 Uhr
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span>Sonntag</span>
                  <span className="font-medium text-terracotta italic">
                    Vorerst geschlossen
                  </span>
                </div>
              </div>
            </div>

            {/* Contact cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="tel:+497141123456"
                className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-10 h-10 bg-olive/10 rounded-full flex items-center justify-center group-hover:bg-olive/20 transition-colors">
                  <Phone className="w-5 h-5 text-olive" />
                </div>
                <div>
                  <p className="text-xs text-warm-brown-light">Telefon</p>
                  <p className="text-espresso font-medium text-sm">
                    07141 / 123 456
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm">
                <div className="w-10 h-10 bg-warm-brown/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-warm-brown" />
                </div>
                <div>
                  <p className="text-xs text-warm-brown-light">Adresse</p>
                  <p className="text-espresso font-medium text-sm">
                    Seestraße 3, 71638 Ludwigsburg
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white w-full py-4 rounded-full text-base font-medium tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/30"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Tisch reservieren via WhatsApp
            </a>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-full lg:min-h-[500px]"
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
        </div>
      </div>
    </section>
  );
}
