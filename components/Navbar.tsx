"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Navbar sticky :
 * - transparente sur le hero, puis fond crème flouté dès qu'on scrolle
 * - menu burger sur mobile, bouton WhatsApp toujours visible
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fermer le menu mobile avec Échap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-cream-200/80 bg-cream/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="container-site flex h-16 items-center justify-between gap-4 md:h-20" aria-label="Navigation principale">
        {/* Logo */}
        <a href="#" className={`group flex items-baseline gap-2 ${solid ? "text-espresso" : "text-cream"}`}>
          <span className="font-serif text-2xl font-semibold tracking-tight">
            Le <em className="font-normal italic">Baobab</em>
          </span>
          <span className="sr-only"> — retour en haut</span>
        </a>

        {/* Liens desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all hover:after:w-full ${
                  solid ? "text-espresso/80 hover:text-espresso" : "text-cream/90 hover:text-cream"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* WhatsApp : compact sur mobile, complet sur desktop */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp min-h-[40px] px-4 text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Réserver</span>
          </a>

          {/* Burger mobile */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={`flex h-10 w-10 items-center justify-center rounded-full md:hidden ${
              solid ? "text-espresso hover:bg-espresso/5" : "text-cream hover:bg-white/10"
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Panneau mobile */}
      <div
        id="menu-mobile"
        className={`overflow-hidden border-cream-200 bg-cream transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-96 border-t" : "max-h-0"
        }`}
      >
        <ul className="container-site flex flex-col py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="block border-b border-cream-200 py-4 font-serif text-xl text-espresso last:border-0"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
