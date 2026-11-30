/**
 * ============================================================
 *  CONFIGURATION CENTRALE DU SITE
 *  Tout ce qui est propre au restaurant se modifie ICI.
 * ============================================================
 */

// Valeur fictive. Remplacer par le numéro réel avant une mise en production.
// Format international SANS "+", SANS espaces (ex. : 221 + numéro).
export const WHATSAPP_NUMBER = "221770000000";

/** Message pré-rempli à l'ouverture de WhatsApp */
export const WHATSAPP_MESSAGE = "Bonjour, je souhaite réserver une table";

/** Lien WhatsApp prêt à l'emploi (wa.me fonctionne sur mobile et desktop) */
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

/** URL publique du site (utilisée pour le SEO / Open Graph) */
export const SITE_URL = "https://le-baobab-mu.vercel.app/";

export const RESTAURANT = {
  name: "Le Baobab",
  tagline: "Cuisine fusion africaine",
  description:
    "Le Baobab, restaurant de cuisine fusion africaine à Dakar. Produits du marché, épices d'Afrique de l'Ouest et techniques de bistrot. Réservation sur WhatsApp.",
  // Adresse de démonstration (fictive)
  address: {
    street: "12 Route de la Corniche Ouest",
    city: "Dakar",
    country: "Sénégal",
  },
  phoneDisplay: "+221 77 000 00 00", // affichage uniquement (fictif)
  email: "bonjour@lebaobab.sn", // fictif
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
  foundedYear: 2016,
} as const;

/** Adresse complète sur une ligne (carte, itinéraire, JSON-LD) */
export const FULL_ADDRESS = `${RESTAURANT.address.street}, ${RESTAURANT.address.city}, ${RESTAURANT.address.country}`;

/** Carte Google Maps intégrée — aucune clé API nécessaire */
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  FULL_ADDRESS,
)}&z=15&output=embed`;

/** Lien "Itinéraire" — ouvre Google Maps avec la destination pré-remplie */
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  FULL_ADDRESS,
)}`;

/** Liens de navigation (ancres de la page) */
export const NAV_LINKS = [
  { href: "#apropos", label: "À propos" },
  { href: "#menu", label: "Menu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#horaires", label: "Horaires" },
  { href: "#acces", label: "Accès" },
] as const;
