// Navigation fluide entre les écrans : les pages ne se rechargent plus, le contenu est
// remplacé (routeur d'Astro). Les scripts ne s'exécutent donc qu'une fois ; ce petit
// utilitaire relance leur mise en place à chaque nouvel écran, et nettoie l'écran quitté
// (minuteries, observateurs…).
type Cleanup = void | (() => void);

export function onScreen(init: () => Cleanup) {
  let cleanup: Cleanup;
  const run = () => {
    if (typeof cleanup === "function") cleanup();
    cleanup = init();
  };
  run();
  document.addEventListener("astro:after-swap", run);
}
