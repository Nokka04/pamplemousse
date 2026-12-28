import { annotate } from "rough-notation";

// Traits de feutre derrière un texte. `effacer` les rétracte, du dernier au premier.
export function surligner(element, { couleur, passages = 2, duree = 0.5 }) {
  const trait = annotate(element, {
    type: "highlight",
    color: couleur,
    iterations: passages,
    animationDuration: duree * 1000,
  });
  const dessin = element.previousElementSibling;
  trait.show();

  return {
    retirer: () => trait.remove(),

    effacer() {
      const traces = [...dessin.querySelectorAll("path")].reverse().map((trace) => {
        const longueur = trace.getTotalLength();
        const decalage = parseFloat(getComputedStyle(trace).strokeDashoffset) || 0;
        return { trace, longueur, decalage, visible: Math.max(0, longueur - decalage) };
      });
      const total = traces.reduce((somme, { visible }) => somme + visible, 0) || 1;
      let attente = 0;
      let derniere;

      for (const { trace, longueur, decalage, visible } of traces) {
        const temps = (visible / total) * duree * 550;
        trace.style.animation = "none";
        trace.style.strokeDashoffset = decalage;
        derniere = trace.animate(
          [{ strokeDashoffset: decalage }, { strokeDashoffset: longueur }],
          { duration: temps, delay: attente, easing: "ease-in", fill: "forwards" },
        );
        attente += temps;
      }
      derniere?.finished.then(() => trait.remove(), () => {});
      if (!derniere) trait.remove();
    },
  };
}

export const SOURIS = "(hover: hover) and (pointer: fine) and (min-width: 1200px)";
