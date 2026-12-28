"use client";

import { useLayoutEffect, useRef } from "react";
import { surligner } from "@/lib/feutre";
import { gsap } from "@/lib/gsap";
import { policesPretes } from "@/lib/texte";
import { useSite } from "./Site";
import styles from "./SousTitre.module.css";

// Petite ligne en capitales, surlignée quand elle est visible à 60 %.
// Avec `delai`, elle apparaît en fondu en même temps que son trait.
export default function SousTitre({ children, couleur, texte = "var(--blanc)", delai }) {
  const { defilement } = useSite();
  const mot = useRef(null);

  useLayoutEffect(() => {
    if (!defilement) return;
    const element = mot.current;
    let trait;
    let attente;
    let fini = false;
    const dessiner = () => (trait = surligner(element, { couleur }));

    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (!entree.isIntersecting) return;
        observateur.disconnect();
        dessiner();
      },
      { threshold: 0.6 },
    );

    policesPretes().then(() => {
      if (fini) return;
      if (delai === undefined) return observateur.observe(element);
      attente = gsap.fromTo(
        element,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.35, ease: "power2.out", delay: delai, onStart: dessiner },
      );
    });

    return () => {
      fini = true;
      observateur.disconnect();
      attente?.revert();
      trait?.retirer();
    };
  }, [couleur, defilement, delai]);

  return (
    <p className={`mono ${styles.sousTitre}`} style={{ color: texte }}>
      <span
        ref={mot}
        className={styles.mot}
        style={delai === undefined ? undefined : { visibility: "hidden", willChange: "transform" }}
      >
        {children}
      </span>
    </p>
  );
}
