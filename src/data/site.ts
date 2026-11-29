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
  /** Photo de la carte, chemin dans src/assets/photos/ */
  photo: string;
  /** Cadrage de la photo (object-position) */
  position: string;
};

export const services: Service[] = [
  {
    id: "photographie",
    title: "Photographie",
    description: "Portraits, paysages, sport et instants de vie avec une intention narrative.",
    photo: "portraits/dsc04419.jpg",
    position: "50% 35%",
  },
  {
    id: "video",
    title: "Vidéo / Filmmaking",
    description: "Films courts, reels et contenus immersifs au rendu cinématique.",
    photo: "sport/sport-07.jpg",
    position: "50% 40%",
  },
  {
    id: "voyage",
    title: "Contenu de voyage",
    description: "Images d'aventure, itinéraires visuels et storytelling pour destinations.",
    photo: "aventure/dsc02966.jpg",
    position: "50% 50%",
  },
  {
    id: "montage",
    title: "Montage / Retouche",
    description: "Sélection, rythme, couleur et finition pour renforcer l'émotion brute.",
    photo: "portraits/dsc02007.jpg",
    position: "50% 30%",
  },
];
