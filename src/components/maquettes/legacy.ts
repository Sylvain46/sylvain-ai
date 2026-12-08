// Données figées pour les maquettes (src/pages/maquettes/) : elles ont été dessinées avec
// quatre albums (dont Portraits et Mécanique) et une liste de services. Ce fichier les
// reconstruit à partir des nouveaux dossiers de photos pour que les maquettes restent
// consultables telles quelles. Le vrai site n'utilise pas ce fichier.

import { albums as current, photo as findPhoto } from "../../data/albums";
import { site as current_site } from "../../data/site";
import type { ImageMetadata } from "astro";

export type LegacyPhoto = { file: string; image: ImageMetadata; alt: string };

/** Accepte les anciens chemins (portraits/, mecanique/) */
export function photo(file: string): LegacyPhoto {
  const path = file.replace(/^portraits\//, "portrait/").replace(/^mecanique\//, "sport/");
  const p = findPhoto(path);
  return { file, image: p.image, alt: p.alt.fr };
}

const flat = (file: string): LegacyPhoto => {
  const p = findPhoto(file);
  return { file: p.file, image: p.image, alt: p.alt.fr };
};

const byFolder = (slug: string) => current.find((a) => a.slug === slug)!.photos.map((p) => p.file);
const isCar = (file: string) => /^sport\/dsc/.test(file);

const defs = [
  {
    slug: "aventure",
    name: "Aventure",
    title: "Aventure et voyage",
    category: "Paysage, wildlife & street",
    description: "Là où le monde s'étire comme une séquence sans fin.",
    cover: "aventure/dsc02259.jpg",
    files: byFolder("aventure"),
  },
  {
    slug: "portraits",
    name: "Portraits",
    title: "Portraits",
    category: "Émotions brutes",
    description: "Quand les regards portent des histoires que les mots ne disent pas.",
    cover: "portrait/dsc04413.jpg",
    files: byFolder("portrait"),
  },
  {
    slug: "sport",
    name: "Sport",
    title: "Sport",
    category: "Tension et adrénaline",
    description: "La puissance en action, l'adrénaline comme langage, dans une immersion continue.",
    cover: "sport/sport-10.jpg",
    files: byFolder("sport").filter((f) => !isCar(f)),
  },
  {
    slug: "mecanique",
    name: "Mécanique",
    title: "Sport mécanique",
    category: "Élégance et brutalité",
    description: "Des corps mécaniques façonnés par la vitesse et la tension de l'asphalte.",
    cover: "sport/dsc00012.jpg",
    files: byFolder("sport").filter(isCar),
  },
];

export const albums = defs.map(({ files, cover, ...a }) => ({
  ...a,
  cover: flat(cover),
  photos: files.map(flat),
}));

export const site = {
  name: current_site.name,
  tagline: "Born to feel",
  role: "Photographe & vidéaste",
  email: current_site.email,
  instagram: current_site.instagram,
  instagramHandle: current_site.instagramHandle,
};

export const services = [
  {
    id: "photographie",
    title: "Photographie",
    description: "Portraits, paysages, sport et instants de vie avec une intention narrative.",
    photo: "portrait/dsc04419.jpg",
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
    photo: "portrait/dsc02007.jpg",
    position: "50% 30%",
  },
];
