"use client";

import { ArrowUp } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream/80 relative">
      {/* Back to top */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2">
        <a
          href="#"
          className="w-12 h-12 bg-terracotta rounded-full flex items-center justify-center hover:bg-terracotta-light transition-colors shadow-lg"
        >
          <ArrowUp className="w-5 h-5 text-cream" />
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-serif text-3xl text-cream mb-4">Café Ennui</h3>
            <p className="text-cream/50 text-sm leading-relaxed">
              Genuss mit Stil — seit Jahrzehnten Ihr Treffpunkt mitten in der
              Ludwigsburger Fußgängerzone.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-cream font-medium text-sm tracking-wide uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {[
                ["Über uns", "#ueber-uns"],
                ["Speisekarte", "#speisekarte"],
                ["Galerie", "#galerie"],
                ["Bewertungen", "#bewertungen"],
                ["Kontakt", "#kontakt"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-cream/50 hover:text-terracotta-light transition-colors text-sm"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-cream font-medium text-sm tracking-wide uppercase mb-4">
              Kontakt
            </h4>
            <ul className="space-y-2.5 text-cream/50 text-sm">
              <li>Seestraße 3</li>
              <li>71638 Ludwigsburg</li>
              <li className="pt-2">
                <a href="tel:+497141123456" className="hover:text-terracotta-light transition-colors">
                  07141 / 123 456
                </a>
              </li>
              <li>
                <a href="mailto:info@cafe-ennui.de" className="hover:text-terracotta-light transition-colors">
                  info@cafe-ennui.de
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div>
            <h4 className="text-cream font-medium text-sm tracking-wide uppercase mb-4">
              Folgen Sie uns
            </h4>
            <a
              href="https://www.instagram.com/ennui_ludwigsburg/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-cream/50 hover:text-terracotta-light transition-colors text-sm"
            >
              <InstagramIcon className="w-5 h-5" />
              @ennui_ludwigsburg
            </a>
            <div className="mt-6 space-y-2.5">
              <a href="#" className="block text-cream/50 hover:text-terracotta-light transition-colors text-sm">
                Impressum
              </a>
              <a href="#" className="block text-cream/50 hover:text-terracotta-light transition-colors text-sm">
                Datenschutz
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 text-center">
          <p className="text-cream/30 text-xs">
            &copy; {new Date().getFullYear()} Cafe Bar Ennui. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
