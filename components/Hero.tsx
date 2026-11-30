import Image from "next/image";
import { ArrowDown, Leaf, Flame, Award } from "lucide-react";
import { RESTAURANT, WHATSAPP_URL } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

const HIGHLIGHTS = [
  { icon: Leaf, label: "Produits du marché" },
  { icon: Flame, label: "Cuisson au feu de bois" },
  { icon: Award, label: "Depuis " + RESTAURANT.foundedYear },
];

/**
 * Hero plein écran.
 * L'image a `preload` : c'est l'élément LCP, elle est préchargée → meilleur score Lighthouse.
 * L'animation d'entrée est en CSS pur (pas de JS bloquant le rendu).
 */
export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-espresso pb-16 pt-28 sm:items-center sm:pb-24">
      <Image
        src="/images/hero-jollof.jpg"
        alt="Plat de riz jollof aux épices"
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Double dégradé : garantit un contraste AA du texte, quelle que soit la photo */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/80 via-espresso/30 to-transparent" />

      <div className="container-site">
        <div className="max-w-2xl">
          <p className="eyebrow animate-fade-up !text-terracotta-light">{RESTAURANT.tagline} · Dakar</p>

          <h1 className="mt-5 animate-fade-up font-serif text-5xl font-medium leading-[1.02] tracking-tight text-cream [animation-delay:100ms] sm:text-7xl lg:text-8xl">
            Le <em className="font-normal italic text-terracotta-light">Baobab</em>
          </h1>

          <p className="mt-6 max-w-lg animate-fade-up text-lg leading-relaxed text-sand [animation-delay:200ms] sm:text-xl">
            Les saveurs de l&apos;Afrique de l&apos;Ouest, sublimées par l&apos;art du bistrot. Une cuisine
            généreuse, à partager face à l&apos;océan.
          </p>

          <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:300ms] sm:flex-row">
            <a href="#menu" className="btn-primary">
              Voir le menu
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <WhatsAppIcon className="h-5 w-5" />
              Réserver sur WhatsApp
            </a>
          </div>

          {/* Points forts, discrets */}
          <ul className="mt-12 flex animate-fade-up flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-6 [animation-delay:400ms]">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm text-sand">
                <Icon className="h-4 w-4 text-terracotta-light" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
