import { MapPin, Navigation, Phone, Mail } from "lucide-react";
import { DIRECTIONS_URL, MAP_EMBED_URL, RESTAURANT } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/**
 * Localisation : carte Google Maps (iframe embed, sans clé API) + adresse + itinéraire.
 * `loading="lazy"` : l'iframe (lourde) ne se charge qu'à l'approche de la section → Lighthouse préservé.
 */
export default function Map() {
  const { address } = RESTAURANT;
  return (
    <section id="acces" aria-labelledby="acces-titre" className="bg-cream-100 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="acces-titre"
          eyebrow="Nous trouver"
          title={
            <>
              Sur la <em className="italic text-terracotta">Corniche</em>
            </>
          }
        />

        <Reveal className="mt-12 grid overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-cream-200 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-10">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-terracotta" aria-hidden />
                <address className="not-italic leading-relaxed">
                  <span className="font-semibold">{RESTAURANT.name}</span>
                  <br />
                  {address.street}
                  <br />
                  {address.city}, {address.country}
                </address>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="h-5 w-5 shrink-0 text-terracotta" aria-hidden />
                <a href={`tel:${RESTAURANT.phoneDisplay.replace(/\s/g, "")}`} className="hover:underline">
                  {RESTAURANT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="h-5 w-5 shrink-0 text-terracotta" aria-hidden />
                <a href={`mailto:${RESTAURANT.email}`} className="hover:underline">
                  {RESTAURANT.email}
                </a>
              </li>
            </ul>
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary self-start">
              <Navigation className="h-4 w-4" aria-hidden />
              Itinéraire
            </a>
          </div>

          <div className="relative min-h-[320px] bg-cream-200 lg:min-h-[440px]">
            <iframe
              src={MAP_EMBED_URL}
              title={`Carte : ${RESTAURANT.name}, ${address.street}, ${address.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[30%] sepia-[15%]"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
