"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="kontakt"
      ref={ref}
      className="py-24 sm:py-32 bg-cream-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-terracotta text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Reservierung & Kontakt
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-light">
            Wir freuen uns <span className="italic text-warm-brown">auf Sie</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Opening hours */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-terracotta/10 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-terracotta" />
                </div>
                <h3 className="font-serif text-2xl text-espresso">Öffnungszeiten</h3>
              </div>
              <div className="space-y-3 text-warm-brown-light">
                <div className="flex justify-between py-2 border-b border-sand/50">
                  <span>Montag</span>
                  <span className="font-medium text-espresso">9:00 – 22:00 Uhr</span>
                </div>
                <div className="flex justify-between py-2 border-b border-sand/50">
                  <span>Dienstag – Samstag</span>
                  <span className="font-medium text-espresso">9:00 – 0:00 Uhr</span>
                </div>
                <div className="flex justify-between py-2">
                  <span>Sonntag</span>
                  <span className="font-medium text-terracotta italic">Vorerst geschlossen</span>
                </div>
              </div>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              <a
                href="tel:+497141123456"
                className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-10 h-10 bg-olive/10 rounded-full flex items-center justify-center group-hover:bg-olive/20 transition-colors">
                  <Phone className="w-5 h-5 text-olive" />
                </div>
                <div>
                  <p className="text-sm text-warm-brown-light">Telefon</p>
                  <p className="text-espresso font-medium">07141 / 123 456</p>
                </div>
              </a>

              <a
                href="mailto:info@cafe-ennui.de"
                className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-10 h-10 bg-terracotta/10 rounded-full flex items-center justify-center group-hover:bg-terracotta/20 transition-colors">
                  <Mail className="w-5 h-5 text-terracotta" />
                </div>
                <div>
                  <p className="text-sm text-warm-brown-light">E-Mail</p>
                  <p className="text-espresso font-medium">info@cafe-ennui.de</p>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm">
                <div className="w-10 h-10 bg-warm-brown/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-warm-brown" />
                </div>
                <div>
                  <p className="text-sm text-warm-brown-light">Adresse</p>
                  <p className="text-espresso font-medium">
                    Seestraße 3, 71638 Ludwigsburg
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Reservation form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form
              onSubmit={(e) => e.preventDefault()}
              className="bg-white rounded-2xl p-8 shadow-sm space-y-6"
            >
              <h3 className="font-serif text-2xl text-espresso mb-2">
                Tisch reservieren
              </h3>
              <p className="text-warm-brown-light text-sm mb-6">
                Füllen Sie das Formular aus und wir melden uns zeitnah bei Ihnen.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-warm-brown text-sm">
                    Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Ihr Name"
                    className="border-sand focus:border-terracotta focus:ring-terracotta/20 bg-cream/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-warm-brown text-sm">
                    E-Mail
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ihre@email.de"
                    className="border-sand focus:border-terracotta focus:ring-terracotta/20 bg-cream/30"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-warm-brown text-sm">
                    Datum
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    className="border-sand focus:border-terracotta focus:ring-terracotta/20 bg-cream/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time" className="text-warm-brown text-sm">
                    Uhrzeit
                  </Label>
                  <Input
                    id="time"
                    type="time"
                    className="border-sand focus:border-terracotta focus:ring-terracotta/20 bg-cream/30"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="guests" className="text-warm-brown text-sm">
                    Personenanzahl
                  </Label>
                  <Input
                    id="guests"
                    type="number"
                    min="1"
                    max="20"
                    placeholder="2"
                    className="border-sand focus:border-terracotta focus:ring-terracotta/20 bg-cream/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-warm-brown text-sm">
                    Telefon
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="0711 / ..."
                    className="border-sand focus:border-terracotta focus:ring-terracotta/20 bg-cream/30"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-warm-brown text-sm">
                  Nachricht (optional)
                </Label>
                <Textarea
                  id="message"
                  placeholder="Besondere Wünsche, Allergien, Anlass..."
                  rows={3}
                  className="border-sand focus:border-terracotta focus:ring-terracotta/20 bg-cream/30 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-terracotta hover:bg-warm-brown text-cream py-6 rounded-full text-base font-medium tracking-wide transition-colors duration-300"
              >
                Reservierung anfragen
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
