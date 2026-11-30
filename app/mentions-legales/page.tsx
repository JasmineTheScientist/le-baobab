import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RESTAURANT, FULL_ADDRESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false },
};

/* Page statique adaptée au mode démonstration */
export default function MentionsLegales() {
  return (
    <main className="container-site max-w-3xl py-20">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-terracotta hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Retour au site
      </Link>
      <h1 className="mt-8 font-serif text-4xl">Mentions légales</h1>
      <div className="mt-8 space-y-6 leading-relaxed text-bark">
        <section>
          <h2 className="font-serif text-xl text-espresso">Éditeur du site</h2>
          <p>
            {RESTAURANT.name} — {FULL_ADDRESS}
            <br />
            Projet de démonstration : aucune entité commerciale ou immatriculation réelle associée.
            <br />
            Contact : {RESTAURANT.email}
          </p>
        </section>
        <section>
          <h2 className="font-serif text-xl text-espresso">Hébergement</h2>
          <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
        </section>
        <section>
          <h2 className="font-serif text-xl text-espresso">Données personnelles</h2>
          <p>
            Cette démonstration ne collecte pas directement de données personnelles et n&apos;utilise pas de
            cookies de suivi propres. Les réservations ouvrent WhatsApp et la carte charge Google Maps :
            ces services tiers peuvent traiter des données selon leurs propres politiques.
          </p>
        </section>
      </div>
    </main>
  );
}
