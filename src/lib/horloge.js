import { gsap } from "./gsap";

const PAS = 1000 / 60;

// Avance un calcul à 60 pas par seconde, quel que soit l'écran.
// `rendu` reçoit la part du pas en cours (0 à 1) pour lisser l'affichage.
export function boucle60(pas, rendu) {
  let avant = performance.now();
  let reste = 0;

  const image = () => {
    const maintenant = performance.now();
    reste += Math.min(maintenant - avant, 100);
    avant = maintenant;
    while (reste >= PAS) {
      pas();
      reste -= PAS;
    }
    rendu(reste / PAS);
  };

  gsap.ticker.add(image);
  return () => gsap.ticker.remove(image);
}

export const entre = (a, b, part) => a + (b - a) * part;
