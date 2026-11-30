"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { HOURS } from "@/lib/data";
import { WHATSAPP_URL } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Tableau des horaires.
 * Le jour courant est détecté via `new Date()` APRÈS l'hydratation (useEffect),
 * pour éviter tout décalage entre le HTML statique et le navigateur.
 * Bonus : badge "Ouvert / Fermé en ce moment".
 */
export default function Hours() {
  const [today, setToday] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const day = now.getDay();
      const minutes = now.getHours() * 60 + now.getMinutes();
      const slots = HOURS.find((d) => d.day === day)?.slots ?? [];
      setToday(day);
      setIsOpen(slots.some(([o, c]) => minutes >= toMinutes(o) && minutes < toMinutes(c)));
    };
    update();
    const id = setInterval(update, 60_000); // rafraîchi chaque minute
    return () => clearInterval(id);
  }, []);

  return (
    <section id="horaires" aria-labelledby="horaires-titre" className="py-24 sm:py-32">
      <div className="container-site grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-start lg:gap-20">
        <div className="md:sticky md:top-28">
          <SectionHeading
            id="horaires-titre"
            eyebrow="Horaires"
            title={
              <>
                Quand venir nous <em className="italic text-terracotta">voir</em>
              </>
            }
            intro="Service midi et soir, du mardi au dimanche. Réservation conseillée le week-end."
          />
          <Reveal delay={100}>
            {isOpen !== null && (
              <p
                className={`mt-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                  isOpen ? "bg-[#E3F1E8] text-[#0F5C34]" : "bg-cream-100 text-bark"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${isOpen ? "animate-pulse bg-[#13804A]" : "bg-bark/60"}`}
                  aria-hidden
                />
                {isOpen ? "Ouvert en ce moment" : "Fermé en ce moment"}
              </p>
            )}
            <div className="mt-6">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon className="h-5 w-5" />
                Réserver une table
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <table className="w-full overflow-hidden rounded-3xl bg-white text-left shadow-soft ring-1 ring-cream-200">
            <caption className="sr-only">Horaires d&apos;ouverture du restaurant</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Jour</th>
                <th scope="col">Heures</th>
              </tr>
            </thead>
            <tbody>
              {HOURS.map((d) => {
                const isToday = d.day === today;
                const closed = d.slots.length === 0;
                return (
                  <tr
                    key={d.day}
                    aria-current={isToday ? "date" : undefined}
                    className={`border-b border-cream-200 transition-colors last:border-0 ${
                      isToday ? "bg-terracotta text-white" : ""
                    }`}
                  >
                    <th scope="row" className="px-6 py-5 font-medium sm:px-8">
                      <span className="flex items-center gap-3">
                        {d.label}
                        {isToday && (
                          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
                            Aujourd&apos;hui
                          </span>
                        )}
                      </span>
                    </th>
                    <td
                      className={`px-6 py-5 text-right tabular-nums sm:px-8 ${
                        isToday ? "" : closed ? "italic text-bark" : "text-espresso"
                      }`}
                    >
                      {closed ? (
                        "Fermé"
                      ) : (
                        <span className="flex flex-col items-end gap-0.5 sm:flex-row sm:justify-end sm:gap-3">
                          {d.slots.map(([o, c], i) => (
                            <span key={o} className="whitespace-nowrap">
                              {i > 0 && <span className="mr-3 hidden opacity-50 sm:inline">·</span>}
                              {o.replace(":", "h")} – {c.replace(":", "h")}
                            </span>
                          ))}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-4 flex items-center gap-2 text-sm text-bark">
            <Clock className="h-4 w-4" aria-hidden /> Dernière commande 30 min avant la fermeture.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
