"use client";

import { ArrowUp } from "lucide-react";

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Brand */}
        <div className="text-center mb-8">
          <h3 className="font-serif text-3xl text-cream mb-3">Café Ennui</h3>
          <p className="text-cream/40 text-sm">
            Seestraße 3, 71638 Ludwigsburg
          </p>
          <p className="text-cream/40 text-sm mt-1">
            <a
              href="tel:+497141123456"
              className="hover:text-terracotta-light transition-colors"
            >
              07141 / 123 456
            </a>
          </p>
        </div>

        {/* Legal links */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <a
            href="#"
            className="text-cream/40 hover:text-terracotta-light transition-colors text-sm"
          >
            Impressum
          </a>
          <span className="text-cream/20">|</span>
          <a
            href="#"
            className="text-cream/40 hover:text-terracotta-light transition-colors text-sm"
          >
            Datenschutz
          </a>
        </div>

        {/* Copyright */}
        <div className="border-t border-cream/10 pt-6 text-center">
          <p className="text-cream/25 text-xs">
            &copy; 2026 Café Ennui. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
