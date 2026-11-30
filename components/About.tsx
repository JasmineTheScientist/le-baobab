import Image from "next/image";
import { RESTAURANT } from "@/lib/constants";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const STATS = [
  { value: `${new Date().getFullYear() - RESTAURANT.foundedYear}+`, label: "ans de passion" },
  { value: "100 %", label: "fait maison" },
  { value: "4,9", label: "note moyenne" },
];

/** Section À propos : texte court + photo avec badge */
export default function About() {
  return (
    <section id="apropos" aria-labelledby="apropos-titre" className="py-24 sm:py-32">
      <div className="container-site grid items-center gap-14 md:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-last md:order-first">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src="/images/about-cuisine.jpg"
              alt="La cuisine du Baobab"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          {/* Badge flottant */}
          <div className="absolute -bottom-6 right-4 rounded-2xl bg-espresso px-6 py-5 text-cream shadow-lift sm:right-8">
            <p className="font-serif text-3xl font-medium text-terracotta-light">{RESTAURANT.foundedYear}</p>
            <p className="text-sm text-sand">Ouvert sur la Corniche</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            id="apropos-titre"
            eyebrow="Notre histoire"
            title={
              <>
                Une cuisine qui <em className="italic text-terracotta">raconte</em> d&apos;où elle vient
              </>
            }
          />
          <Reveal delay={100}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-bark">
              <p>
                Sous l&apos;arbre à palabres, on partage, on prend son temps. C&apos;est cet esprit que le chef
                Moussa Diop fait vivre au Baobab depuis {RESTAURANT.foundedYear}.
              </p>
              <p>
                Poisson de la pêche du jour, épices du marché Kermel et techniques de bistrot : chaque assiette
                revisite un classique d&apos;Afrique de l&apos;Ouest avec légèreté et précision.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <dl className="mt-10 grid grid-cols-3 divide-x divide-cream-200 border-y border-cream-200 py-6">
              {STATS.map((s) => (
                <div key={s.label} className="px-3 text-center first:pl-0 last:pr-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-3xl font-medium text-espresso">{s.value}</dd>
                  <dd className="mt-1 text-sm text-bark">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
