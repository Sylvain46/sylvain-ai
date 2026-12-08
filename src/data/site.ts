// Coordonnées et informations légales, communes aux deux langues.

export const site = {
  name: "Sylvain AI",
  url: "https://sylvain-as.com",
  email: "contact@sylvain-as.com",
  phone: "0692 51 29 07",
  phoneIntl: "+262692512907",
  instagram: "https://www.instagram.com/sylvn.as/",
  instagramHandle: "@sylvn.as",
  linkedin: "https://www.linkedin.com/in/sylvain-ai-99a709249",
  whatsapp: "https://wa.me/262692512907",
  timeZone: "Indian/Reunion",
  address: {
    street: "22 A Allée des Pois de Senteur",
    postalCode: "97410",
    city: "Saint-Pierre",
    region: "La Réunion",
    country: "RE",
  },
  siret: "942 351 305 00019",
  // Le formulaire envoie d'abord à ce script (celui du site actuel chez OVH),
  // puis ouvre la messagerie du visiteur si l'envoi n'aboutit pas.
  contactEndpoint: "/contact.php",
};

// Clips de l'accueil, dans l'ordre de lecture (fichiers dans public/video/).
// Le plus léger d'abord pour que la vidéo démarre vite.
export const clips = [3, 1, 2, 7, 5, 6, 4];
