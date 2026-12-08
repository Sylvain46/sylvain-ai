// Albums du portfolio. Les photos sont lues automatiquement dans src/assets/photos/<dossier>/ :
// pour ajouter une photo, déposer le .jpg dans le bon dossier et, idéalement, ajouter sa
// description (française puis anglaise) dans `alts` ci-dessous. Les photos listées dans
// `order` passent en premier, dans cet ordre ; les autres suivent par ordre alphabétique.

import type { ImageMetadata } from "astro";
import type { Lang } from "../i18n";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*/*.jpg", {
  eager: true,
});

type Text = Record<Lang, string>;

export type Photo = {
  /** Chemin relatif, ex. "sport/sport-03.jpg" */
  file: string;
  image: ImageMetadata;
  alt: Text;
};

export type Album = {
  slug: string;
  name: Text;
  description: Text;
  cover: Photo;
  coverPosition: string;
  photos: Photo[];
};

// Descriptions des photos (lues par les lecteurs d'écran et par Google) : [français, anglais].
const alts: Record<string, [string, string]> = {
  "aventure/dsc07655.jpg": ["Rue de Brooklyn entre des immeubles de briques, le pont de Manhattan au fond", "Brooklyn street between brick buildings, Manhattan Bridge in the background"],
  "aventure/renard-arctique.jpg": ["Renard arctique en gros plan dans son pelage d'hiver", "Close-up of an arctic fox in its winter coat"],
  "aventure/lac-galets.jpg": ["Lac de montagne immobile, galets au premier plan et forêt de sapins", "Still mountain lake with pebbles in the foreground and a pine forest"],
  "aventure/dsc03151.jpg": ["Deux 4x4 dans le désert face au soleil couchant", "Two 4x4s in the desert facing the setting sun"],
  "aventure/voie-lactee.jpg": ["Voiture phares allumés sous la Voie lactée", "Car with its lights on under the Milky Way"],
  "aventure/lac-turquoise.jpg": ["Lac turquoise au pied de montagnes enneigées, vu d'en haut", "Turquoise lake below snowy mountains, seen from above"],
  "aventure/maison-automne.jpg": ["Maison au bord d'un lac entourée d'arbres aux couleurs d'automne", "Lakeside house surrounded by autumn trees"],
  "aventure/dsc02966.jpg": ["Façade du Trésor de Pétra taillée dans la roche rose, théière au premier plan", "The Treasury of Petra carved in pink rock, a teapot in the foreground"],
  "aventure/coeur-neige.jpg": ["Clairière enneigée en forme de cœur au milieu d'une forêt, vue du ciel", "Heart-shaped snowy clearing in a forest, seen from the sky"],
  "aventure/lave-ocean.jpg": ["Lave qui se jette dans l'océan sous un ciel étoilé, panache de vapeur", "Lava pouring into the ocean under a starry sky, plume of steam"],
  "aventure/dsc02159.jpg": ["Rue commerçante animée au coucher du soleil, étals de fruits au premier plan", "Busy market street at sunset, fruit stalls in the foreground"],
  "aventure/cerf-automne.jpg": ["Cerf aux grands bois couché parmi les feuilles d'automne", "Antlered deer lying among autumn leaves"],
  "aventure/pont-brooklyn.jpg": ["Pont de Brooklyn dans la lumière dorée du soir", "Brooklyn Bridge in golden evening light"],
  "aventure/dsc08591.jpg": ["Big Ben encadré par une arche de pierre à Londres", "Big Ben framed by a stone arch in London"],
  "aventure/vitre-montagnes.jpg": ["Montagnes enneigées et lac vus par la vitre d'une voiture", "Snowy mountains and a lake seen through a car window"],
  "aventure/canyon.jpg": ["Canyon de roche ocre, un 4x4 minuscule au fond", "Ochre rock canyon with a tiny 4x4 at the bottom"],
  "aventure/dsc02259.jpg": ["Dromadaire harnaché devant les pyramides, dans le désert", "Harnessed camel in front of the pyramids, in the desert"],
  "aventure/fenetre-montagnes.jpg": ["Montagnes vues à travers les fenêtres d'un café, lampe suspendue", "Mountains seen through café windows, a hanging lamp"],
  "aventure/dsc02462.jpg": ["Colonnes sculptées de hiéroglyphes d'un temple égyptien", "Egyptian temple columns carved with hieroglyphs"],
  "aventure/dsc08507.jpg": ["Statue de la Liberté aperçue par la fenêtre d'un bateau", "Statue of Liberty glimpsed through a boat window"],
  "aventure/aurore-boreale.jpg": ["Aurore boréale verte au-dessus d'une forêt de sapins", "Green northern lights above a pine forest"],
  "aventure/reflet-montagnes.jpg": ["Montagnes qui se reflètent dans un lac immobile", "Mountains reflected in a still lake"],
  "aventure/coulee-lave.jpg": ["Coulée de lave incandescente dans la nuit, vue du ciel", "Glowing lava flow at night, seen from the sky"],
  "aventure/dsc02529.jpg": ["Homme en djellaba marchant sur un ponton entre des bateaux au soleil couchant", "Man in a djellaba walking on a pier between boats at sunset"],
  "aventure/dsc06438.jpg": ["Lac bordé d'arbres aux couleurs d'automne, tronc flotté au premier plan", "Lake lined with autumn trees, driftwood in the foreground"],
  "aventure/dsc07509.jpg": ["Bateau sur un lac calme dans la brume du matin", "Boat on a calm lake in the morning mist"],
  "aventure/dsc07754.jpg": ["Pont de Brooklyn au coucher du soleil, passants flous au premier plan", "Brooklyn Bridge at sunset, blurred passers-by in the foreground"],
  "aventure/dsc07793.jpg": ["Avenue new-yorkaise vue à travers un grillage", "New York avenue seen through a wire fence"],
  "aventure/dsc08208.jpg": ["Empire State Building derrière une longue-vue panoramique", "Empire State Building behind a coin-operated binocular"],
  "aventure/dsc08263.jpg": ["Silhouettes de visiteurs devant l'Empire State Building", "Silhouettes of visitors in front of the Empire State Building"],
  "aventure/dsc08427.jpg": ["Skyline de Manhattan depuis le sillage d'un ferry", "Manhattan skyline from the wake of a ferry"],

  "sport/sport-03.jpg": ["Athlète assis sur une piste d'athlétisme à contre-jour", "Athlete sitting on a running track against the light"],
  "sport/sport-05.jpg": ["Boxeur bandant ses mains, en noir et blanc", "Boxer wrapping his hands, in black and white"],
  "sport/piste-coureuse.jpg": ["Sportive en gilet d'hydratation sur une piste d'athlétisme", "Runner in a hydration vest on an athletics track"],
  "sport/sport-10.jpg": ["Athlète torse nu s'étirant sur une piste, montagnes en arrière-plan", "Shirtless athlete stretching on a track, mountains behind"],
  "sport/sport-18.jpg": ["Sportive appuyée sur une rambarde au milieu de la végétation", "Athlete leaning on a railing among tropical plants"],
  "sport/sport-15.jpg": ["Boxeur assis sur un banc dans une salle de boxe, en noir et blanc", "Boxer sitting on a bench in a boxing gym, in black and white"],
  "sport/sport-09.jpg": ["Sportive en fente sur une allée bordée de palmiers", "Athlete in a lunge on a palm-lined road"],
  "sport/sport-06.jpg": ["Sportive laçant ses chaussures sur une piste d'athlétisme", "Athlete tying her shoes on a running track"],
  "sport/sport-07.jpg": ["Boxeur dans une salle d'entraînement, en noir et blanc", "Boxer in a training gym, in black and white"],
  "sport/sport-12.jpg": ["Joueuse de tennis sur une chaise d'arbitre, une balle à la main", "Tennis player on an umpire's chair, ball in hand"],
  "sport/boxe-mouvement.jpg": ["Boxeur en mouvement dans une salle, pose longue en noir et blanc", "Boxer in motion in a gym, long exposure in black and white"],
  "sport/sport-14.jpg": ["Athlète assis sur la piste face au soleil couchant", "Athlete sitting on the track facing the sunset"],
  "sport/sport-04.jpg": ["Détail d'une tenue de sport bleue dans la lumière du soir", "Detail of a blue sports outfit in the evening light"],
  "sport/sport-08.jpg": ["Coureur torse nu sur une piste au coucher du soleil", "Shirtless runner on a track at sunset"],
  "sport/sport-11.jpg": ["Boxeur assis dans un coin de ring, en noir et blanc", "Boxer sitting in a ring corner, in black and white"],
  "sport/sport-13.jpg": ["Sportive marchant sur un sentier tropical", "Athlete walking on a tropical trail"],
  "sport/sport-16.jpg": ["Sportive en brassière blanche dans une lumière douce", "Athlete in a white sports bra in soft light"],
  "sport/sport-17.jpg": ["Boxeur tatoué dans la pénombre, en noir et blanc", "Tattooed boxer in the half-light, in black and white"],
  "sport/dsc00012.jpg": ["Roadster bleu nuit dans la brume, phares allumés", "Midnight-blue roadster in the mist, headlights on"],
  "sport/dsc00027.jpg": ["Feu arrière d'un roadster couvert de gouttes de pluie", "Roadster tail light covered in raindrops"],
  "sport/dsc00059.jpg": ["Face avant d'un roadster BMW, phares perçant le brouillard", "Front of a BMW roadster, headlights piercing the fog"],
  "sport/dsc00065.jpg": ["Roadster BMW sur une route forestière brumeuse, phares allumés", "BMW roadster on a misty forest road, headlights on"],
  "sport/dsc05936.jpg": ["Moto sportive BMW garée dans une rue", "BMW sports motorbike parked in a street"],
  "sport/dsc06854.jpg": ["Coupé bleu sur un parking, collines aux couleurs d'automne", "Blue coupé in a car park, autumn hills behind"],
  "sport/dsc06860.jpg": ["Face avant d'une Ford Mustang rouge", "Front of a red Ford Mustang"],
  "sport/dsc06861.jpg": ["Arrière d'une Ford Mustang GT rouge cabriolet", "Rear of a red Ford Mustang GT convertible"],
  "sport/dsc06867.jpg": ["SUV blanc sous un arbre aux feuilles rouges", "White SUV under a tree with red leaves"],
  "sport/dsc07249.jpg": ["Logo BMW sur un capot vert d'eau", "BMW badge on a sea-green bonnet"],
  "sport/dsc08058.jpg": ["Taxi jaune filé dans les lumières de Times Square", "Yellow taxi panned through the lights of Times Square"],

  "portrait/quai-ville.jpg": ["Homme en veste de cuir sur un quai, la ville filée derrière lui", "Man in a leather jacket on a waterfront, the city blurred behind him"],
  "portrait/pont-hibiscus.jpg": ["Femme avec une fleur d'hibiscus, adossée à la rambarde d'un pont métallique", "Woman with a hibiscus flower leaning on the railing of a metal bridge"],
  "portrait/sable-noir.jpg": ["Silhouette en tenue orange allongée sur le sable noir, vue du ciel", "Figure in orange lying on black sand, seen from the sky"],
  "portrait/foulards.jpg": ["Deux femmes souriantes en foulards devant une arche", "Two smiling women in headscarves in front of an archway"],
  "portrait/sport-01.jpg": ["Joueuse assise au bord d'un court de tennis", "Player sitting at the edge of a tennis court"],
  "portrait/dsc02899.jpg": ["Femme de dos sur une plage au pied d'une falaise verdoyante", "Woman seen from behind on a beach below a green cliff"],
  "portrait/costume.jpg": ["Portrait d'un homme en costume dans un hall lumineux", "Portrait of a man in a suit in a bright lobby"],
  "portrait/veste-cuir.jpg": ["Jeune femme en veste de cuir accoudée sur un quai, immeubles derrière", "Young woman in a leather jacket leaning on a waterfront, buildings behind"],
  "portrait/torse-noir-blanc.jpg": ["Torse en noir et blanc, étude de lumière", "Torso in black and white, a study of light"],
  "portrait/rochers-mer.jpg": ["Femme assise sur des rochers au bord d'une mer agitée", "Woman sitting on rocks by a rough sea"],
  "portrait/sport-02.jpg": ["Femme buvant à sa gourde au milieu des palmiers", "Woman drinking from her bottle among palm trees"],
  "portrait/echographie.jpg": ["Couple tenant une échographie, annonce de grossesse", "Couple holding an ultrasound scan, a pregnancy announcement"],
  "portrait/dsc00390.jpg": ["Femme en tenue de sport accroupie sur fond blanc", "Woman in sportswear crouching on a white background"],
  "portrait/dsc01113.jpg": ["Femme en body noir allongée sur fond blanc", "Woman in a black bodysuit lying on a white background"],
  "portrait/dsc01213.jpg": ["Femme en body noir à genoux, regard par-dessus l'épaule", "Woman in a black bodysuit kneeling, looking over her shoulder"],
  "portrait/dsc01405.jpg": ["Femme en body noir assise sur un tabouret, corde à sauter à la main", "Woman in a black bodysuit on a stool, skipping rope in hand"],
  "portrait/dsc01803.jpg": ["Femme de dos en body noir asymétrique sur fond blanc", "Woman from behind in an asymmetric black bodysuit on white"],
  "portrait/dsc02007.jpg": ["Portrait de femme sous une lumière rose et violette", "Portrait of a woman under pink and purple light"],
  "portrait/dsc02736.jpg": ["Silhouette de femme assise sur la plage à contre-jour", "Silhouette of a woman sitting on the beach against the light"],
  "portrait/dsc02749.jpg": ["Femme en maillot de bain sur la plage, visage tourné vers le soleil", "Woman in a swimsuit on the beach, face turned to the sun"],
  "portrait/dsc04402.jpg": ["Femme avec une fleur d'hibiscus dans les cheveux, adossée à un arbre", "Woman with a hibiscus flower in her hair, leaning on a tree"],
  "portrait/dsc04413.jpg": ["Femme en t-shirt blanc, une fleur d'hibiscus près du visage, dans la végétation", "Woman in a white T-shirt holding a hibiscus flower to her face, among plants"],
  "portrait/dsc04419.jpg": ["Portrait souriant avec une fleur d'hibiscus dans les cheveux", "Smiling portrait with a hibiscus flower in her hair"],
  "portrait/dsc04493.jpg": ["Femme en maillot de bain au milieu de feuillages tropicaux", "Woman in a swimsuit among tropical foliage"],
  "portrait/dsc04565.jpg": ["Femme au bord d'un lac au coucher du soleil, une fleur devant le visage", "Woman by a lake at sunset, a flower before her face"],

  "apropos/sylvain-lac.jpg": ["Portrait de Sylvain AI devant un lac de montagne", "Portrait of Sylvain AI by a mountain lake"],
  "apropos/sylvain-montagne.jpg": ["Sylvain AI en randonnée face aux montagnes", "Sylvain AI hiking in front of the mountains"],
  "apropos/sylvain-veste-jean.jpg": ["Portrait de Sylvain AI en veste en jean", "Portrait of Sylvain AI in a denim jacket"],
  "apropos/sylvain.jpg": ["Portrait de Sylvain AI en noir et blanc, assis sur un tabouret", "Black and white portrait of Sylvain AI sitting on a stool"],
};

const altOf = (file: string): Text => {
  const [fr, en] = alts[file] ?? ["", ""];
  return { fr, en };
};

/** Retrouve une photo par son chemin, ex. photo("sport/sport-03.jpg") */
export function photo(file: string): Photo {
  const entry = Object.entries(files).find(([path]) => path.endsWith(`/photos/${file}`));
  if (!entry) throw new Error(`Photo introuvable : ${file}`);
  return { file, image: entry[1].default, alt: altOf(file) };
}

function photosIn(folder: string, order: string[]): Photo[] {
  const all = Object.keys(files)
    .filter((path) => path.includes(`/photos/${folder}/`))
    .map((path) => path.split(`/photos/${folder}/`)[1])
    .sort((a, b) => a.localeCompare(b));
  const missing = order.filter((name) => !all.includes(name));
  if (missing.length) throw new Error(`Photos introuvables dans ${folder} : ${missing.join(", ")}`);
  const rest = all.filter((name) => !order.includes(name));
  return [...order, ...rest].map((name) => photo(`${folder}/${name}`));
}

type Def = Omit<Album, "photos" | "cover"> & { cover: string; order: string[] };

function album({ order, cover, ...def }: Def): Album {
  return { ...def, cover: photo(cover), photos: photosIn(def.slug, order) };
}

export const albums: Album[] = [
  album({
    slug: "aventure",
    name: { fr: "Aventure", en: "Adventure" },
    description: {
      fr: "Là où le monde s'étire comme une séquence sans fin : paysages, faune sauvage et rues du bout du monde.",
      en: "Where the world stretches out like an endless sequence: landscapes, wildlife and faraway streets.",
    },
    cover: "aventure/dsc02966.jpg",
    coverPosition: "50% 50%",
    order: [
      "dsc07655.jpg", "renard-arctique.jpg", "lac-galets.jpg", "dsc03151.jpg", "voie-lactee.jpg",
      "lac-turquoise.jpg", "maison-automne.jpg", "dsc02966.jpg", "coeur-neige.jpg", "lave-ocean.jpg",
      "dsc02159.jpg", "cerf-automne.jpg", "pont-brooklyn.jpg", "dsc08591.jpg", "vitre-montagnes.jpg",
      "canyon.jpg", "dsc02259.jpg", "fenetre-montagnes.jpg", "dsc02462.jpg", "dsc08507.jpg",
      "aurore-boreale.jpg", "reflet-montagnes.jpg", "coulee-lave.jpg",
    ],
  }),
  album({
    slug: "sport",
    name: { fr: "Sport", en: "Sport" },
    description: {
      fr: "La puissance en action, l'adrénaline comme langage : athlétisme, boxe et sport mécanique.",
      en: "Power in motion, adrenaline as a language: athletics, boxing and motorsport.",
    },
    cover: "sport/sport-05.jpg",
    coverPosition: "50% 35%",
    order: [
      "sport-03.jpg", "sport-05.jpg", "piste-coureuse.jpg", "sport-10.jpg", "sport-18.jpg", "sport-15.jpg",
      "sport-09.jpg", "sport-06.jpg", "sport-07.jpg", "sport-12.jpg", "boxe-mouvement.jpg", "sport-14.jpg",
    ],
  }),
  album({
    slug: "portrait",
    name: { fr: "Portrait", en: "Portrait" },
    description: {
      fr: "Quand un regard porte une histoire que les mots ne disent pas.",
      en: "When a gaze carries a story that words can't tell.",
    },
    cover: "portrait/dsc04413.jpg",
    coverPosition: "50% 30%",
    order: [
      "quai-ville.jpg", "pont-hibiscus.jpg", "sable-noir.jpg", "foulards.jpg", "sport-01.jpg", "dsc02899.jpg",
      "costume.jpg", "veste-cuir.jpg", "torse-noir-blanc.jpg", "rochers-mer.jpg", "sport-02.jpg", "echographie.jpg",
    ],
  }),
];

export const totalPhotos = albums.reduce((n, a) => n + a.photos.length, 0);

/** Portraits de Sylvain affichés en fondu dans « À propos » */
export const portraits = ["apropos/sylvain-lac.jpg", "apropos/sylvain-montagne.jpg", "apropos/sylvain-veste-jean.jpg"].map(photo);
