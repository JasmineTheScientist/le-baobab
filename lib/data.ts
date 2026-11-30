/** Contenu du menu, de la galerie et des horaires. */

/* ---------------------------------- MENU ---------------------------------- */

export type Category = "entrees" | "plats" | "desserts";

export const CATEGORIES: { id: Category | "tout"; label: string }[] = [
  { id: "tout", label: "Tout" },
  { id: "entrees", label: "Entrées" },
  { id: "plats", label: "Plats" },
  { id: "desserts", label: "Desserts" },
];

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number; // en FCFA
  category: Category;
  image: string;
  tags?: ("Signature" | "Végétarien" | "Épicé")[];
};

export const DISHES: Dish[] = [
  // Entrées
  {
    id: "pastels",
    name: "Pastels de thiof",
    description: "Chaussons croustillants au poisson blanc, sauce tomate pimentée et citron vert.",
    price: 4500,
    category: "entrees",
    image: "/images/pastels.jpg",
  },
  {
    id: "accras",
    name: "Accras de niébé",
    description: "Beignets de haricots à l'œil noir, rougail de tomates et herbes fraîches.",
    price: 4000,
    category: "entrees",
    image: "/images/accras.jpg",
    tags: ["Végétarien"],
  },
  {
    id: "mangue",
    name: "Salade mangue & crevettes",
    description: "Mangue verte, crevettes grillées au suya, arachides torréfiées, menthe.",
    price: 6000,
    category: "entrees",
    image: "/images/mangue-crevettes.jpg",
    tags: ["Épicé"],
  },
  // Plats
  {
    id: "thieb",
    name: "Thiéboudienne revisité",
    description: "Riz rouge fumé, filet de mérou rôti, légumes glacés et sauce nokoss.",
    price: 12500,
    category: "plats",
    image: "/images/thieboudienne.jpg",
    tags: ["Signature"],
  },
  {
    id: "yassa",
    name: "Yassa de poulet confit",
    description: "Cuisse confite 12 h, oignons caramélisés au citron, riz basmati parfumé.",
    price: 9500,
    category: "plats",
    image: "/images/yassa.jpg",
  },
  {
    id: "mafe",
    name: "Mafé de bœuf, purée d'igname",
    description: "Joue de bœuf braisée dans une sauce arachide onctueuse, igname à la vanille.",
    price: 11000,
    category: "plats",
    image: "/images/mafe.jpg",
    tags: ["Signature"],
  },
  // Desserts
  {
    id: "thiakry",
    name: "Thiakry crémeux",
    description: "Semoule de mil, yaourt fermenté, vanille de Madagascar et muscade.",
    price: 3500,
    category: "desserts",
    image: "/images/thiakry.jpg",
    tags: ["Végétarien"],
  },
  {
    id: "bouye",
    name: "Tarte coco & bouye",
    description: "Sablé breton, crème de pain de singe (fruit du baobab), noix de coco grillée.",
    price: 4500,
    category: "desserts",
    image: "/images/tarte-bouye.jpg",
    tags: ["Signature"],
  },
  {
    id: "bissap",
    name: "Sorbet bissap & gingembre",
    description: "Sorbet d'hibiscus maison, tuile au gingembre confit.",
    price: 3000,
    category: "desserts",
    image: "/images/bissap.jpg",
    tags: ["Végétarien"],
  },
];

/** Format prix : 12500 → "12 500 FCFA" */
export const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("fr-FR").format(price).replace(/ | /g, " ")} FCFA`;

/* --------------------------------- GALERIE -------------------------------- */

export type GalleryImage = { src: string; alt: string; wide?: boolean };

export const GALLERY: GalleryImage[] = [
  { src: "/images/about-cuisine.jpg", alt: "La cuisine du Baobab", wide: true },
  { src: "/images/thieboudienne.jpg", alt: "Thiéboudienne revisitée au poisson" },
  { src: "/images/pastels.jpg", alt: "Pastels de poisson" },
  { src: "/images/bissap.jpg", alt: "Sorbet bissap et gingembre" },
  { src: "/images/mangue-crevettes.jpg", alt: "Salade de mangue et crevettes" },
  { src: "/images/yassa.jpg", alt: "Yassa de poulet confit", wide: true },
  { src: "/images/tarte-bouye.jpg", alt: "Tarte coco et bouye", wide: true },
  { src: "/images/hero-jollof.jpg", alt: "Riz jollof aux épices", wide: true },
];

/* --------------------------------- HORAIRES ------------------------------- */

/**
 * day = valeur de Date.getDay() (0 = dimanche … 6 = samedi)
 * slots vide = fermé
 */
export type OpeningDay = { day: number; label: string; slots: [string, string][] };

export const HOURS: OpeningDay[] = [
  { day: 1, label: "Lundi", slots: [] },
  { day: 2, label: "Mardi", slots: [["12:00", "15:00"], ["19:00", "23:00"]] },
  { day: 3, label: "Mercredi", slots: [["12:00", "15:00"], ["19:00", "23:00"]] },
  { day: 4, label: "Jeudi", slots: [["12:00", "15:00"], ["19:00", "23:00"]] },
  { day: 5, label: "Vendredi", slots: [["12:00", "15:00"], ["19:00", "23:30"]] },
  { day: 6, label: "Samedi", slots: [["12:00", "16:00"], ["19:00", "23:30"]] },
  { day: 0, label: "Dimanche", slots: [["12:00", "16:00"]] },
];
