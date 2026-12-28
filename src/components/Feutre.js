"use client";

import { useEffect, useRef } from "react";
import { SOURIS, surligner } from "@/lib/feutre";
import styles from "./Feutre.module.css";

// Gribouillis au survol. `actif` permet d'attendre que le lien soit apparu.
export default function Feutre({ couleur, passages = 7, duree = 0.75, actif = true, children }) {
  const zone = useRef(null);
  const cible = useRef(null);
  const trait = useRef(null);

  const dessiner = () => {
    if (!actif || !window.matchMedia(SOURIS).matches) return;
    trait.current?.retirer();
    trait.current = surligner(cible.current, { couleur, passages, duree });
  };
  const effacer = () => trait.current?.effacer();

  useEffect(() => {
    if (!actif) effacer();
    else if (zone.current.matches(":hover")) dessiner();
  }, [actif]);

  useEffect(() => () => trait.current?.retirer(), []);

  return (
    <span ref={zone} className={styles.zone} onPointerEnter={dessiner} onPointerLeave={effacer}>
      <span ref={cible} className={styles.cible}>
        {children}
      </span>
    </span>
  );
}
