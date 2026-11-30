import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuSection from "@/components/MenuSection";
import Gallery from "@/components/Gallery";
import Hours from "@/components/Hours";
import Map from "@/components/Map";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { FULL_ADDRESS, RESTAURANT, SITE_URL } from "@/lib/constants";
import { HOURS } from "@/lib/data";

/* Données structurées schema.org : aide Google à afficher le restaurant (horaires, adresse…) */
const DAY_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT.name,
  description: RESTAURANT.description,
  url: SITE_URL,
  servesCuisine: ["Africaine", "Fusion"],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: RESTAURANT.address.street,
    addressLocality: RESTAURANT.address.city,
    addressCountry: "SN",
  },
  hasMap: `https://www.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS)}`,
  openingHoursSpecification: HOURS.flatMap((d) =>
    d.slots.map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_EN[d.day],
      opens,
      closes,
    })),
  ),
};

export default function Home() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu">
        <Hero />
        <About />
        <MenuSection />
        <Gallery />
        <Hours />
        <Map />
      </main>
      <Footer />
      <WhatsAppFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
