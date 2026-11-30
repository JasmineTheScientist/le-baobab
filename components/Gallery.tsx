"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { GALLERY } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/**
 * Galerie en grille "bento" + lightbox maison (aucune librairie).
 * Lightbox : Échap pour fermer, flèches ← → pour naviguer, swipe sur mobile,
 * scroll de la page bloqué, focus restitué à la vignette à la fermeture.
 */
export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    triggerRef.current?.focus();
  }, []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length)),
    [],
  );

  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  return (
    <section id="galerie" aria-labelledby="galerie-titre" className="bg-espresso py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="galerie-titre"
          dark
          eyebrow="Galerie"
          title={
            <>
              Les saveurs du <em className="italic text-terracotta-light">Baobab</em>
            </>
          }
          intro="Des spécialités ouest-africaines préparées avec soin, des entrées aux desserts."
        />

        <ul className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {GALLERY.map((img, i) => (
            <Reveal as="li" key={img.src} delay={(i % 4) * 60} className={img.wide ? "col-span-2" : ""}>
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setIndex(i);
                }}
                className="group relative block h-full w-full overflow-hidden rounded-2xl focus-visible:ring-offset-espresso"
                aria-label={`Agrandir : ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={img.wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                  className="object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-espresso/0 transition group-hover:bg-espresso/30">
                  <Expand className="h-7 w-7 text-cream opacity-0 transition group-hover:opacity-100" aria-hidden />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Lightbox */}
      {index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY[index].alt}
          className="fixed inset-0 z-[60] flex animate-fade-up items-center justify-center bg-black/90 p-4 backdrop-blur-sm [animation-duration:.3s]"
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <figure className="relative h-[75vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={GALLERY[index].src} alt={GALLERY[index].alt} fill sizes="100vw" className="object-contain" />
            <figcaption className="absolute -bottom-10 left-0 right-0 text-center text-sm text-sand">
              {GALLERY[index].alt} · {index + 1}/{GALLERY.length}
            </figcaption>
          </figure>

          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>
          {[
            { dir: -1 as const, Icon: ChevronLeft, label: "Photo précédente", pos: "left-2 sm:left-6" },
            { dir: 1 as const, Icon: ChevronRight, label: "Photo suivante", pos: "right-2 sm:right-6" },
          ].map(({ dir, Icon, label, pos }) => (
            <button
              key={dir}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(dir);
              }}
              aria-label={label}
              className={`absolute top-1/2 ${pos} flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20`}
            >
              <Icon className="h-6 w-6" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
