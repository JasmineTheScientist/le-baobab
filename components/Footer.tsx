import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";
import { NAV_LINKS, RESTAURANT, WHATSAPP_URL } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

/** Footer : marque, navigation, réseaux sociaux, mentions légales, copyright */
export default function Footer() {
  const socials = [
    { href: RESTAURANT.socials.instagram, label: "Instagram", Icon: Instagram },
    { href: RESTAURANT.socials.facebook, label: "Facebook", Icon: Facebook },
  ];

  return (
    <footer className="bg-espresso pb-24 pt-16 text-sand md:pb-10">
      <div className="container-site">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl text-cream">
              Le <em className="italic">Baobab</em>
            </p>
            <p className="mt-3 max-w-xs leading-relaxed">
              {RESTAURANT.tagline}, au cœur de Dakar. À très vite à notre table.
            </p>
          </div>

          <nav aria-label="Liens du pied de page">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-light">Explorer</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-cream">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-light">Suivez-nous</p>
            <ul className="mt-4 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:border-terracotta-light hover:text-terracotta-light"
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:border-terracotta-light hover:text-terracotta-light"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {RESTAURANT.name} Projet de démonstration.
          </p>
          <Link href="/mentions-legales" className="underline-offset-4 transition hover:text-cream hover:underline">
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
}
