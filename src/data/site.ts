// Réglages généraux du site : coordonnées, liens et textes partagés.

export const site = {
  name: "Sylvain AI",
  tagline: "Born to feel",
  role: "Photographe & vidéaste",
  description:
    "Portfolio de Sylvain AI, photographe et vidéaste : aventure et voyage, portraits, sport et sport mécanique. Des images brutes, intenses et profondément humaines.",
  email: "aurorart.run@gmail.com",
  instagram: "https://www.instagram.com/sylvn.ai/",
  instagramHandle: "@sylvn.ai",
  // Lien du film ou du showreel (YouTube, Vimeo…). Laisser vide pour masquer le bouton « Voir le film ».
  videoUrl: "",
};

export const nav = [
  { label: "Portfolio", href: "/#univers" },
  { label: "Film", href: "/#film" },
  { label: "Services", href: "/#services" },
  { label: "À propos", href: "/#a-propos" },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  tone: "sand" | "olive" | "rust" | "slate";
};

export const services: Service[] = [
  {
    id: "photographie",
    title: "Photographie",
    description: "Portraits, paysages, sport et instants de vie avec une intention narrative.",
    tone: "sand",
  },
  {
    id: "video",
    title: "Vidéo / Filmmaking",
    description: "Films courts, reels et contenus immersifs au rendu cinématique.",
    tone: "olive",
  },
  {
    id: "voyage",
    title: "Contenu de voyage",
    description: "Images d'aventure, itinéraires visuels et storytelling pour destinations.",
    tone: "rust",
  },
  {
    id: "montage",
    title: "Montage / Retouche",
    description: "Sélection, rythme, couleur et finition pour renforcer l'émotion brute.",
    tone: "slate",
  },
];
