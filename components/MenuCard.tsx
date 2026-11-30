import Image from "next/image";
import { formatPrice, type Dish } from "@/lib/data";

/** Carte d'un plat — réutilisable partout (menu, suggestions…) */
export default function MenuCard({ dish }: { dish: Dish }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-cream-200 transition duration-500 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        {dish.tags && (
          <ul className="absolute left-4 top-4 flex flex-wrap gap-2">
            {dish.tags.map((tag) => (
              <li
                key={tag}
                className={`rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${
                  tag === "Signature" ? "bg-espresso/85 text-cream" : "bg-cream/90 text-espresso"
                }`}
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl font-medium leading-snug text-espresso">{dish.name}</h3>
          <p className="shrink-0 whitespace-nowrap pt-0.5 text-sm font-semibold text-terracotta">
            {formatPrice(dish.price)}
          </p>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-bark">{dish.description}</p>
      </div>
    </article>
  );
}
