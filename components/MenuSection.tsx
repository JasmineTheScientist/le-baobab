"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, DISHES, type Category } from "@/lib/data";
import { WHATSAPP_URL } from "@/lib/constants";
import MenuCard from "./MenuCard";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Menu filtrable côté client (aucun rechargement).
 * Le filtrage est un simple useState + filter : instantané, sans dépendance.
 */
export default function MenuSection() {
  const [active, setActive] = useState<Category | "tout">("tout");

  const dishes = useMemo(
    () => (active === "tout" ? DISHES : DISHES.filter((d) => d.category === active)),
    [active],
  );

  return (
    <section id="menu" aria-labelledby="menu-titre" className="bg-cream-100 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="menu-titre"
          align="center"
          eyebrow="La carte"
          title={
            <>
              Le goût du <em className="italic text-terracotta">partage</em>
            </>
          }
          intro="Une carte courte, renouvelée au fil des saisons et des arrivages."
        />

        {/* Filtres : boutons à état (aria-pressed), défilables horizontalement sur petit écran */}
        <div
          role="group"
          aria-label="Filtrer les plats par catégorie"
          className="mx-auto mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-soft ring-1 ring-cream-200"
        >
          {CATEGORIES.map((cat) => {
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(cat.id)}
                className={`min-h-[44px] shrink-0 rounded-full px-5 text-sm font-semibold transition-colors duration-300 ${
                  isActive ? "bg-espresso text-cream" : "text-bark hover:bg-cream-100 hover:text-espresso"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Annonce aux lecteurs d'écran le nombre de résultats */}
        <p className="sr-only" aria-live="polite">
          {dishes.length} plats affichés
        </p>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((dish) => (
            // la clé inclut le filtre pour rejouer le fade à chaque changement
            <li key={`${active}-${dish.id}`} className="animate-fade-up">
              <MenuCard dish={dish} />
            </li>
          ))}
        </ul>

        <Reveal className="mt-14 text-center">
          <p className="text-bark">Allergies, groupe, occasion spéciale ? Dites-le-nous.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4">
            <WhatsAppIcon className="h-4 w-4" />
            Écrire au restaurant
          </a>
        </Reveal>
      </div>
    </section>
  );
}
