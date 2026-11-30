import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  /** variante pour fond sombre */
  dark?: boolean;
  id?: string;
};

/** En-tête de section réutilisable : sur-titre + titre serif + intro */
export default function SectionHeading({ eyebrow, title, intro, align = "left", dark, id }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${dark ? "!text-terracotta-light" : ""} ${center ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl ${
          dark ? "text-cream" : "text-espresso"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-sand" : "text-bark"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
