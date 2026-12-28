"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { boucle60, entre } from "@/lib/horloge";
import { FICHE, PROJETS } from "@/lib/projets";
import { apparaitre } from "@/lib/texte";
import BasDeSection from "../BasDeSection";
import Bouton from "../Bouton";
import { useSite } from "../Site";
import useAnimation from "../useAnimation";
import styles from "./Carrousel.module.css";

const UNE_COLONNE = "(max-width: 900px)";
const CACHEE = { clipPath: "inset(100% 0 0)" };
const AVANT = 2;
const DIAPOS = 8;
const borner = (valeur, min, max) => Math.min(max, Math.max(min, valeur));
const projetDe = (rang) => ((rang % PROJETS.length) + PROJETS.length) % PROJETS.length;

/*
 * Révélation d'une diapositive : 0 cachée, 1 en place, 2 recouverte par la suivante.
 * À gauche elle se découvre du bas vers le haut, à droite du haut vers le bas.
 */
function placer(diapo, revelation, droite, uneColonne) {
  const r = borner(revelation, 0, 2);
  const ecart = 1 - r;
  const cache = (1 - Math.min(1, r * 1.005)) * 100;
  diapo.style.clipPath = droite ? `inset(0 0 ${cache}% 0)` : `inset(${cache}% 0 0 0)`;

  // À droite, l'image grandit juste assez pour couvrir l'écran malgré son décalage.
  let zoom = uneColonne ? 1.12 : 1.25;
  if (droite) zoom = Math.max(zoom, 1.005 + Math.abs(ecart) * 0.5);
  const [photo, , texte] = diapo.children;
  photo.style.transform = `translateY(${ecart * 25}%) scale(${zoom})`;

  const reste = borner((Math.abs(ecart) - 0.1) / 0.9, 0, 1);
  const course = reste * reste * (3 - 2 * reste) * 15 * Math.sign(ecart);
  texte.style.transform = uneColonne ? "" : `translateY(${droite ? -course : course}%)`;

  // Le bouton ne répond que près de sa place, avec un peu de marge pour en repartir.
  diapo.inert = Math.abs(ecart) > (diapo.inert ? 0.45 : 0.65);
}

function Diapo({ rang, entree, double = false }) {
  const { titre, etiquettes, description, couleur, bouton } = PROJETS[projetDe(rang)];
  const anime = (type, options) => (entree ? { "data-apparait": type, ...options } : {});

  return (
    <article data-rang={rang} className={styles.diapo} style={rang > 0 ? CACHEE : undefined}>
      <img src={`/work/landscape/${projetDe(rang) + 1}.jpg`} alt="" />
      <div className={styles.voile} />
      <div className={styles.texte}>
        <ul style={{ color: couleur }}>
          {etiquettes.map((etiquette, i) => (
            <li key={etiquette} className="etiquette" {...anime("lignes", { "data-a": 0.85 + i / 10 })}>
              {etiquette}
            </li>
          ))}
        </ul>
        <div className={styles.groupe}>
          <h2 className="titre t2" style={{ color: couleur }} {...anime("lettres", { "data-a": 0.95 })}>
            {titre}
          </h2>
          <p {...anime("lignes")}>{description}</p>
          <div className={styles.bouton} {...anime("bouton", { "data-apres": 0 })}>
            <Bouton href={FICHE} teinte="brun" survol="blanc" tabIndex={double ? -1 : undefined}>
              {bouton}
            </Bouton>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Carrousel() {
  const { carrouselVu } = useSite();
  const [uneColonne, setUneColonne] = useState(false);
  const [courant, setCourant] = useState(0);
  const [base, setBase] = useState(-AVANT);
  const [entree, setEntree] = useState(() => !carrouselVu.current);
  const position = useRef({ valeur: 1, avant: 1, cible: 1 });

  const rangs = Array.from({ length: DIAPOS }, (_, i) => base + i);

  const racine = useAnimation((section, { lenis }) => {
    const defaire = apparaitre(section);
    const p = position.current;

    const dessiner = (valeur) => {
      const seule = window.matchMedia(UNE_COLONNE).matches;
      section.querySelectorAll("[data-rang]").forEach((diapo) => {
        placer(diapo, valeur - diapo.dataset.rang, diapo.parentElement.dataset.cote === "droite", seule);
      });
      const debut = Math.floor(valeur + 1e-4) - 1 - AVANT;
      setBase(debut);
      setCourant(projetDe(Math.round(valeur) - 1));
      if (debut !== -AVANT) setEntree(false);
    };
    dessiner(p.valeur);

    let immobile = false;
    const arreter = boucle60(
      () => {
        p.avant = p.valeur;
        p.valeur += (p.cible - p.valeur) * 0.05;
        if (Math.abs(p.cible - p.valeur) < 1e-5) p.valeur = p.cible;
      },
      (part) => {
        if (immobile && p.avant === p.valeur) return;
        immobile = p.avant === p.valeur;
        dessiner(entre(p.avant, p.valeur, part));
      },
    );

    const seule = window.matchMedia(UNE_COLONNE);
    const rouler = (evenement) => {
      if (lenis.isStopped) return;
      evenement.preventDefault();
      const unite = [1, 16, window.innerHeight][evenement.deltaMode];
      p.cible += (evenement.deltaY * unite) / (seule.matches ? 700 : 1200);
    };

    const appuyer = (evenement) => {
      const { key, target } = evenement;
      if (lenis.isStopped || (key === " " && target.closest("a, button"))) return;
      const sens = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, " ": 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[key];
      if (!sens) return;
      evenement.preventDefault();
      p.cible = Math.round(p.cible) + sens;
    };

    let geste = null;
    const toucher = ({ touches, target }) => {
      geste =
        touches.length === 1 && !target.closest("a")
          ? { x: touches[0].clientX, y: touches[0].clientY, depart: p.cible, axe: null, avant: 0, temps: 0, vitesse: 0 }
          : null;
    };
    const glisser = (evenement) => {
      if (!geste) return;
      evenement.preventDefault();
      const x = geste.x - evenement.touches[0].clientX;
      const y = geste.y - evenement.touches[0].clientY;
      if (!geste.axe) {
        if (Math.hypot(x, y) < 8) return;
        geste.axe = Math.abs(x) > Math.abs(y) ? "x" : "y";
        geste.temps = evenement.timeStamp;
      }
      const parcouru = geste.axe === "x" ? x : y;
      const duree = evenement.timeStamp - geste.temps;
      if (duree > 0) geste.vitesse = (parcouru - geste.avant) / duree;
      geste.avant = parcouru;
      geste.temps = evenement.timeStamp;
      const cote = seule.matches ? window.innerHeight : Math.min(window.innerWidth, window.innerHeight);
      p.cible = geste.depart + parcouru / Math.max(180, cote * 0.72);
    };
    const lacher = () => {
      if (!geste?.axe) return;
      const vitesse = geste.vitesse * (seule.matches ? 1 : 0.5);
      if (vitesse > 0.45) p.cible = Math.ceil(p.cible);
      else if (vitesse < -0.45) p.cible = Math.floor(p.cible);
      else p.cible = Math.round(p.cible);
      geste = null;
    };

    // Le bouton est dessiné dans chaque moitié : les deux réagissent ensemble.
    let sortie;
    const liens = () => section.querySelectorAll("[data-rang] a");
    const survoler = ({ target }) => {
      const lien = target.closest?.("a");
      clearTimeout(sortie);
      const quitter = () => liens().forEach((element) => delete element.dataset.survol);
      if (!lien) {
        sortie = setTimeout(quitter, 40);
        return;
      }
      const { rang } = lien.closest("[data-rang]").dataset;
      section.querySelectorAll(`[data-rang="${rang}"] a`).forEach((element) => (element.dataset.survol = ""));
    };

    const cibler = ({ type, target }) => {
      const { rang } = target.closest("[data-rang]")?.dataset ?? {};
      const visible = type === "focusin" && target.matches(":focus-visible");
      section.querySelectorAll(`[data-rang="${rang}"] a`).forEach((lien) => lien.toggleAttribute("data-focus", visible));
    };

    const recaler = () => {
      setUneColonne(seule.matches);
      if (seule.matches) p.cible = p.valeur = p.avant = Math.round(p.cible);
      dessiner(p.valeur);
    };
    recaler();

    const vu = setTimeout(() => (carrouselVu.current = true), 5000);

    window.addEventListener("wheel", rouler, { passive: false });
    window.addEventListener("keydown", appuyer);
    window.addEventListener("resize", recaler);
    section.addEventListener("pointerover", survoler);
    section.addEventListener("pointerleave", survoler);
    section.addEventListener("focusin", cibler);
    section.addEventListener("focusout", cibler);
    section.addEventListener("touchstart", toucher, { passive: true });
    section.addEventListener("touchmove", glisser, { passive: false });
    section.addEventListener("touchend", lacher);
    section.addEventListener("touchcancel", lacher);

    return () => {
      defaire();
      arreter();
      clearTimeout(vu);
      clearTimeout(sortie);
      window.removeEventListener("wheel", rouler);
      window.removeEventListener("keydown", appuyer);
      window.removeEventListener("resize", recaler);
      section.removeEventListener("pointerover", survoler);
      section.removeEventListener("pointerleave", survoler);
      section.removeEventListener("focusin", cibler);
      section.removeEventListener("focusout", cibler);
      section.removeEventListener("touchstart", toucher);
      section.removeEventListener("touchmove", glisser);
      section.removeEventListener("touchend", lacher);
      section.removeEventListener("touchcancel", lacher);
    };
  });

  // Les diapositives qui viennent d'entrer prennent leur place avant l'affichage.
  useLayoutEffect(() => {
    racine.current.querySelectorAll("[data-rang]").forEach((diapo) => {
      const droite = diapo.parentElement.dataset.cote === "droite";
      placer(diapo, position.current.valeur - diapo.dataset.rang, droite, uneColonne);
    });
  }, [base, racine, uneColonne]);

  return (
    <section
      ref={racine}
      className={styles.carrousel}
      aria-roledescription="carrousel"
      aria-label="Projets du studio"
      data-barre-claire
    >
      <h1 className="lu">Projets</h1>
      <p className="lu" aria-live="polite">
        Projet {courant + 1} sur {PROJETS.length} : {PROJETS[courant].titre}
      </p>

      <div className={styles.moitie} data-cote="gauche">
        {rangs.map((rang) => (
          <Diapo key={rang} rang={rang} entree={entree && rang === 0} />
        ))}
      </div>
      {!uneColonne && (
        <div className={`${styles.moitie} ${styles.droite}`} data-cote="droite" aria-hidden="true">
          {rangs.map((rang) => (
            <Diapo key={rang} rang={rang} entree={entree && rang === 0} double />
          ))}
        </div>
      )}

      <BasDeSection
        gauche={uneColonne ? "Glissez pour la suite" : "Défilez, il y en a dix"}
        droite={uneColonne ? "Touchez pour ouvrir" : "Cliquez, ça ne tache pas"}
        clair
        a="1.45"
        className={styles.bas}
      />
    </section>
  );
}
