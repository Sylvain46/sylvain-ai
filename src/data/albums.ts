// Albums du portfolio. Les photos sont lues automatiquement dans src/assets/photos/<dossier>/ :
// pour ajouter une photo, il suffit de déposer le fichier .jpg dans le bon dossier
// (et, idéalement, d'ajouter sa description dans `alts` ci-dessous).

import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*/*.jpg", {
  eager: true,
});

export type Photo = {
  /** Chemin relatif, ex. "sport/sport-03.jpg" */
  file: string;
  image: ImageMetadata;
  alt: string;
};

export type Album = {
  slug: string;
  /** Nom court affiché en très grand */
  name: string;
  title: string;
  category: string;
  description: string;
  cover: Photo;
  /** Photo horizontale de l'accueil, derrière laquelle passe le nom géant */
  wide: Photo;
  /** Cadrage de la photo horizontale (object-position), ex. "50% 30%" */
  widePosition: string;
  photos: Photo[];
};

// Descriptions des photos (texte lu par les lecteurs d'écran et par Google).
const alts: Record<string, string> = {
  "aventure/dsc02159.jpg": "Rue commerçante animée au coucher du soleil, étals de fruits au premier plan",
  "aventure/dsc02259.jpg": "Dromadaire harnaché devant les pyramides, dans le désert",
  "aventure/dsc02462.jpg": "Colonnes sculptées de hiéroglyphes d'un temple égyptien",
  "aventure/dsc02529.jpg": "Homme en djellaba marchant sur un ponton entre des bateaux au soleil couchant",
  "aventure/dsc02966.jpg": "Façade du Trésor de Pétra taillée dans la roche rose",
  "aventure/dsc03151.jpg": "Deux 4x4 dans le désert face au soleil couchant",
  "aventure/dsc06438.jpg": "Lac bordé d'arbres aux couleurs d'automne, tronc flotté au premier plan",
  "aventure/dsc07509.jpg": "Bateau sur un lac calme dans la brume du matin",
  "aventure/dsc07655.jpg": "Rue de Brooklyn entre des immeubles de briques, le pont de Manhattan au fond",
  "aventure/dsc07754.jpg": "Pont de Brooklyn au coucher du soleil, passants flous au premier plan",
  "aventure/dsc07793.jpg": "Avenue new-yorkaise vue à travers un grillage",
  "aventure/dsc08208.jpg": "Empire State Building derrière une longue-vue panoramique",
  "aventure/dsc08263.jpg": "Silhouettes de visiteurs devant l'Empire State Building",
  "aventure/dsc08427.jpg": "Skyline de Manhattan depuis le sillage d'un ferry",
  "aventure/dsc08507.jpg": "Statue de la Liberté aperçue par la fenêtre d'un bateau",
  "aventure/dsc08591.jpg": "Big Ben encadré par une arche de pierre à Londres",

  "portraits/dsc00390.jpg": "Femme en tenue de sport accroupie sur fond blanc",
  "portraits/dsc01113.jpg": "Femme en body noir allongée sur fond blanc",
  "portraits/dsc01213.jpg": "Femme en body noir à genoux, regard par-dessus l'épaule",
  "portraits/dsc01405.jpg": "Femme en body noir assise sur un tabouret, corde à sauter à la main",
  "portraits/dsc01803.jpg": "Femme de dos en body noir asymétrique sur fond blanc",
  "portraits/dsc02007.jpg": "Portrait de femme sous une lumière rose et violette",
  "portraits/dsc02736.jpg": "Silhouette de femme assise sur la plage à contre-jour",
  "portraits/dsc02749.jpg": "Femme en maillot de bain sur la plage, visage tourné vers le soleil",
  "portraits/dsc02899.jpg": "Femme de dos sur une plage au pied d'une falaise verdoyante",
  "portraits/dsc04402.jpg": "Femme avec une fleur d'hibiscus dans les cheveux, adossée à un arbre",
  "portraits/dsc04413.jpg": "Femme en t-shirt blanc, une fleur d'hibiscus près du visage, dans la végétation",
  "portraits/dsc04419.jpg": "Portrait souriant avec une fleur d'hibiscus dans les cheveux",
  "portraits/dsc04493.jpg": "Femme en maillot de bain au milieu de feuillages tropicaux",
  "portraits/dsc04565.jpg": "Femme au bord d'un lac au coucher du soleil, une fleur devant le visage",

  "sport/sport-01.jpg": "Joueuse assise au bord d'un court de tennis",
  "sport/sport-02.jpg": "Sportive buvant à sa gourde au milieu des palmiers",
  "sport/sport-03.jpg": "Athlète assis sur une piste d'athlétisme à contre-jour",
  "sport/sport-04.jpg": "Détail d'une tenue de sport bleue dans la lumière du soir",
  "sport/sport-05.jpg": "Boxeur bandant ses mains, en noir et blanc",
  "sport/sport-06.jpg": "Sportive laçant ses chaussures sur une piste d'athlétisme",
  "sport/sport-07.jpg": "Boxeur dans une salle d'entraînement, en noir et blanc",
  "sport/sport-08.jpg": "Coureur torse nu sur une piste au coucher du soleil",
  "sport/sport-09.jpg": "Sportive en fente sur une allée bordée de palmiers",
  "sport/sport-10.jpg": "Athlète torse nu s'étirant sur une piste, montagnes en arrière-plan",
  "sport/sport-11.jpg": "Boxeur assis dans un coin de ring, en noir et blanc",
  "sport/sport-12.jpg": "Joueuse de tennis sur une chaise d'arbitre, une balle à la main",
  "sport/sport-13.jpg": "Sportive marchant sur un sentier tropical",
  "sport/sport-14.jpg": "Athlète assis sur la piste face au soleil couchant",
  "sport/sport-15.jpg": "Boxeur assis sur un banc dans une salle de boxe, en noir et blanc",
  "sport/sport-16.jpg": "Sportive en brassière blanche dans une lumière douce",
  "sport/sport-17.jpg": "Boxeur tatoué dans la pénombre, en noir et blanc",
  "sport/sport-18.jpg": "Sportive appuyée sur une rambarde au milieu de la végétation",

  "mecanique/dsc00012.jpg": "Roadster bleu nuit dans la brume, phares allumés",
  "mecanique/dsc00027.jpg": "Feu arrière d'un roadster couvert de gouttes de pluie",
  "mecanique/dsc00059.jpg": "Face avant d'un roadster BMW, phares perçant le brouillard",
  "mecanique/dsc00065.jpg": "Roadster BMW sur une route forestière brumeuse, phares allumés",
  "mecanique/dsc05936.jpg": "Moto sportive BMW garée dans une rue",
  "mecanique/dsc06854.jpg": "Coupé bleu sur un parking, collines aux couleurs d'automne",
  "mecanique/dsc06860.jpg": "Face avant d'une Ford Mustang rouge",
  "mecanique/dsc06861.jpg": "Arrière d'une Ford Mustang GT rouge cabriolet",
  "mecanique/dsc06867.jpg": "SUV blanc sous un arbre aux feuilles rouges",
  "mecanique/dsc07249.jpg": "Logo BMW sur un capot vert d'eau",
  "mecanique/dsc08058.jpg": "Taxi jaune filé dans les lumières de Times Square",

  "apropos/sylvain.jpg": "Portrait de Sylvain en noir et blanc, assis sur un tabouret",
};

function photosIn(folder: string): Photo[] {
  return Object.entries(files)
    .filter(([path]) => path.includes(`/photos/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => {
      const file = path.split("/photos/")[1];
      return { file, image: mod.default, alt: alts[file] ?? "" };
    });
}

/** Retrouve une photo par son chemin, ex. photo("sport/sport-03.jpg") */
export function photo(file: string): Photo {
  const entry = Object.entries(files).find(([path]) => path.endsWith(`/photos/${file}`));
  if (!entry) throw new Error(`Photo introuvable : ${file}`);
  return { file, image: entry[1].default, alt: alts[file] ?? "" };
}

function album(def: Omit<Album, "photos" | "cover" | "wide"> & { cover: string; wide: string }): Album {
  return { ...def, cover: photo(def.cover), wide: photo(def.wide), photos: photosIn(def.slug) };
}

export const albums: Album[] = [
  album({
    slug: "aventure",
    name: "Aventure",
    title: "Aventure et voyage",
    category: "Paysage, wildlife & street",
    description: "Là où le monde s'étire comme une séquence sans fin.",
    cover: "aventure/dsc02259.jpg",
    wide: "aventure/dsc08427.jpg",
    widePosition: "50% 40%",
  }),
  album({
    slug: "portraits",
    name: "Portraits",
    title: "Portraits",
    category: "Émotions brutes",
    description: "Quand les regards portent des histoires que les mots ne disent pas.",
    cover: "portraits/dsc04413.jpg",
    wide: "portraits/dsc02899.jpg",
    widePosition: "50% 30%",
  }),
  album({
    slug: "sport",
    name: "Sport",
    title: "Sport",
    category: "Tension et adrénaline",
    description: "La puissance en action, l'adrénaline comme langage, dans une immersion continue.",
    cover: "sport/sport-10.jpg",
    wide: "sport/sport-10.jpg",
    widePosition: "50% 30%",
  }),
  album({
    slug: "mecanique",
    name: "Mécanique",
    title: "Sport mécanique",
    category: "Élégance et brutalité",
    description: "Des corps mécaniques façonnés par la vitesse et la tension de l'asphalte.",
    cover: "mecanique/dsc00012.jpg",
    wide: "mecanique/dsc06854.jpg",
    widePosition: "50% 60%",
  }),
];

export function photoCount(a: Album) {
  return `${a.photos.length} photos`;
}
