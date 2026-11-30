# Le Baobab — site vitrine de restaurant

Site one-page pour un restaurant fictif de cuisine fusion africaine à Dakar.
Mobile-first, 100 % statique, réservation en un clic sur WhatsApp.

> **Projet de démonstration.** Le restaurant et ses coordonnées sont fictifs. Les photos utilisées par le site se trouvent dans `public/images/`.

**🔗 Démo en ligne : [le-baobab-mu.vercel.app/](https://le-baobab-mu.vercel.app/)**

![Aperçu du site Le Baobab](docs/apercu.png)

---

## Fonctionnalités

- **Menu filtrable** (Entrées / Plats / Desserts) côté client, sans rechargement
- **Galerie** en grille avec lightbox maison : clavier (Échap, ←, →), swipe sur mobile
- **Horaires** : le jour courant est surligné automatiquement, avec un badge « Ouvert / Fermé en ce moment »
- **Réservation WhatsApp** avec message pré-rempli, bouton flottant sur mobile
- **Carte Google Maps** intégrée (sans clé API) + bouton Itinéraire
- Navbar sticky transparente sur le hero, animations discrètes au scroll

## Choix techniques

| Domaine          | Choix  techniques                             |
| ---              | ---                                           |
| **Stack**        | Next.js 16 (App Router), TypeScript, Tailwind CSS et lucide-react    |
| **Performance**  | Pages statiques, image du hero préchargée, images optimisées avec `next/image`, polices avec `next/font`, carte chargée en différé                                                          |
| **Accessibilité**| Contrastes WCAG AA, navigation clavier, lien d'évitement, annonce du filtre avec `aria-live`, respect de `prefers-reduced-motion`                                            |
| **SEO**          | Métadonnées, Open Graph et données structurées schema.org `Restaurant`   avec    horaires                          |
| **Maintenance** | Configuration centralisée dans `lib/constants.ts` et contenu dans `lib/data.ts`                                       |

---

## Lancer le projet

Prérequis : **Node.js 20.9+**

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
```

## Déployer sur Vercel

1. Pousser le dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com) : **Add New… → Project** → importer le dépôt → **Deploy** (réglages par défaut).
3. Mettre à jour `SITE_URL` dans `lib/constants.ts` avec l'URL obtenue.

## Réutiliser ce template

| Élément à personnaliser    | Fichier(s)         | Détails |
| ---                        | ---                | --- |
| WhatsApp                   | `lib/constants.ts` | `WHATSAPP_NUMBER` et `WHATSAPP_MESSAGE` |
| Restaurant et SEO          | `lib/constants.ts` | `RESTAURANT` et `SITE_URL` |
| Plats, galerie et horaires | `lib/data.ts`      | Textes, prix, images et horaires |
| Images                     | `public/images/` et composants | Mettre les fichiers dans le dossier, puis mettre à jour leurs chemins dans `lib/data.ts`, `Hero.tsx` ou `About.tsx` |
| Couleurs et polices        | `tailwind.config.ts`, `app/layout.tsx`| Thème visuel et polices      |

Le numéro WhatsApp s'écrit au format international, sans `+` ni espaces (ex. `221771234567`).

## Avant une mise en production réelle

- Remplacer l'adresse fictive, le téléphone, l'e-mail, les liens sociaux et le numéro WhatsApp dans `lib/constants.ts`.
- Ajouter les informations légales réelles de l'entreprise sur la page `app/mentions-legales/page.tsx`.
- Remplacer ou retirer les données structurées fictives dans `app/page.tsx`.
- Autoriser l'indexation dans `app/layout.tsx` uniquement si le restaurant existe réellement.
- Ne jamais committer de clés API, mots de passe, jetons ou fichiers `.env`.

## Structure

```
app/          layout (SEO, polices), page, styles, mentions légales
components/   Navbar, Hero, About, MenuSection, MenuCard, Gallery,
              Hours, Map, Footer, WhatsAppFloat, SectionHeading, Reveal
lib/          constants.ts (configuration), data.ts (contenu)
```
