import { gsap, ScrollTrigger, SplitText } from "./gsap";

const LETTRES = {
  depart: { scale: 0, y: 16, rotation: -3, transformOrigin: "50% 100%" },
  arrivee: { scale: 1, y: 0, rotation: 0, duration: 0.75, ease: "elastic.out(1.05, 0.55)" },
  ecart: 0.03,
};

const LIGNES = {
  depart: { yPercent: 110 },
  arrivee: { yPercent: 0, duration: 0.75, ease: "power3.out" },
  ecart: 0.1,
};

const BOUTON = {
  depart: { y: 28, opacity: 0 },
  arrivee: { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
  ecart: 0,
};

let polices;

export function policesPretes() {
  polices ??= Promise.all([
    document.fonts.load('400 16px "Strata"'),
    document.fonts.load('420 16px "Mono"'),
    document.fonts.load(`400 16px ${getComputedStyle(document.body).fontFamily}`),
  ]).then(() => document.fonts.ready);
  return polices;
}

export function decouperLettres(element) {
  return SplitText.create(element, { type: "words,chars", wordsClass: "mot" });
}

// Chaque ligne coulisse dans un masque un peu plus haut qu'elle, pour les accents.
export function decouperLignes(elements) {
  const decoupe = SplitText.create(elements, {
    type: "lines",
    mask: "lines",
    linesClass: "ligne",
    aria: "none",
  });
  gsap.set(decoupe.masks, {
    overflow: "visible",
    clipPath: "inset(-0.25em 0 -0.02em)",
    paddingBottom: (i, masque) => (masque.nextElementSibling ? "0.02em" : 0),
  });
  return decoupe;
}

// Lettres posées une à une sur une animation pilotée par le défilement.
export function lettresAuDefilement(animation, lettres, { debut, duree = 0.75, ecart = 0.03 }) {
  animation.fromTo(
    lettres,
    LETTRES.depart,
    { ...LETTRES.arrivee, duration: duree, stagger: ecart },
    debut,
  );
}

/*
 * Fait apparaître, dans l'ordre du document, les éléments [data-apparait] de `racine`.
 *   data-apparait : lettres | lignes | groupe (lignes des [data-ligne] contenus) | bouton
 *   data-a        : départ fixe, en secondes
 *   data-apres    : sinon, attente après le départ de la dernière lettre ou ligne précédente
 * L'ensemble part après `delai`, ou quand le haut de `declencheur` atteint 70 % de la fenêtre.
 */
export function apparaitre(racine, { delai, declencheur, bouton = BOUTON.arrivee } = {}) {
  const elements = [...racine.querySelectorAll("[data-apparait]")];
  let decoupes = [];
  let ligne = null;
  let parti = false;
  let fini = false;
  let attente;
  let defilement;
  let largeur = window.innerWidth;

  const construire = () => {
    ligne = gsap.timeline({ paused: true });
    let relais = 0;

    for (const element of elements) {
      const { apparait, a, apres } = element.dataset;
      let style = LIGNES;
      let cibles;

      if (apparait === "bouton") {
        style = { ...BOUTON, arrivee: bouton };
        cibles = [element];
      } else if (apparait === "lettres") {
        style = LETTRES;
        const decoupe = decouperLettres(element);
        decoupes.push(decoupe);
        cibles = decoupe.chars;
      } else {
        const source = apparait === "groupe" ? element.querySelectorAll("[data-ligne]") : element;
        const decoupe = decouperLignes(source);
        decoupes.push(decoupe);
        cibles = decoupe.lines;
      }

      const debut = a !== undefined ? Number(a) : relais + Number(apres ?? (element === elements[0] ? 0 : 0.1));
      ligne.fromTo(cibles, style.depart, { ...style.arrivee, stagger: style.ecart }, debut);
      // Rien ne dépasse du masque tant que la ligne n'est pas partie.
      gsap.set(cibles, { visibility: "hidden" });
      ligne.set(cibles, { visibility: "visible", stagger: style.ecart }, debut);
      ligne.set(element, { visibility: "visible" }, debut);
      relais = debut + (cibles.length - 1) * style.ecart;
    }
  };

  const defaire = () => {
    ligne?.revert();
    decoupes.forEach((decoupe) => decoupe.revert());
    decoupes = [];
  };

  const jouer = () => {
    parti = true;
    ligne.play();
  };

  // Le découpage en lignes dépend de la largeur.
  const recouper = gsap.delayedCall(0.2, () => {
    if (!ligne || window.innerWidth === largeur) return;
    largeur = window.innerWidth;
    defaire();
    construire();
    if (parti) ligne.progress(1);
  });
  recouper.pause();
  const redimensionner = () => recouper.restart(true);
  window.addEventListener("resize", redimensionner);

  policesPretes().then(() => {
    if (fini) return;
    construire();
    if (declencheur) {
      defilement = ScrollTrigger.create({
        trigger: declencheur,
        start: "top 70%",
        once: true,
        onEnter: jouer,
      });
    } else {
      attente = gsap.delayedCall(delai ?? 0, jouer);
    }
  });

  return () => {
    fini = true;
    window.removeEventListener("resize", redimensionner);
    recouper.kill();
    attente?.kill();
    defilement?.kill();
    defaire();
    elements.forEach((element) => element.style.removeProperty("visibility"));
  };
}
