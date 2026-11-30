import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { RESTAURANT, SITE_URL } from "@/lib/constants";

/* Polices auto-hébergées par next/font : aucun appel externe au chargement, pas de CLS */
const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const title = `${RESTAURANT.name} — ${RESTAURANT.tagline} à Dakar`;

/* SEO complet : title, description, Open Graph, Twitter */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${RESTAURANT.name}` },
  description: RESTAURANT.description,
  keywords: ["restaurant Dakar", "cuisine africaine", "fusion", "thiéboudienne", "yassa", "Le Baobab"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: RESTAURANT.name,
    title,
    description: RESTAURANT.description,
    images: [{ url: "/images/hero-jollof.jpg", alt: "Riz jollof du Baobab" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: RESTAURANT.description,
  },
  /* Projet de portfolio : éviter que la fausse identité du restaurant soit indexée */
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#22150F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <head>
        {/* Sans JavaScript, le contenu animé reste visible */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
