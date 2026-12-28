"use client";

import { useEffect, useImperativeHandle, useRef } from "react";
import { gsap } from "@/lib/gsap";
import styles from "./Cases.module.css";

const COULEUR = "#2b1512";

// Damier qui couvre puis découvre l'écran, en vagues irrégulières du haut vers le bas.
export default function Cases({ ref, className, jointes = false }) {
  const grille = useRef(null);
  const etat = useRef({ colonnes: 0, fermee: false });

  const dessiner = () => {
    const cote = window.innerWidth < 1000 ? 70 : 100;
    const colonnes = Math.ceil(window.innerWidth / cote);
    const rangees = Math.ceil(window.innerHeight / cote);
    etat.current.colonnes = colonnes;
    grille.current.style.gridTemplateColumns = `repeat(${colonnes}, 1fr)`;
    grille.current.style.gridTemplateRows = `repeat(${rangees}, 1fr)`;
    grille.current.replaceChildren(
      ...Array.from({ length: colonnes * rangees }, () => {
        const uneCase = document.createElement("span");
        uneCase.style.background = COULEUR;
        return uneCase;
      }),
    );
    gsap.set(grille.current.children, { scale: etat.current.fermee ? 1 : 0 });
  };

  const animer = (echelle, ease, origine, attente = 0) => {
    const retard = (rang) =>
      0.048 * (Math.floor(rang / etat.current.colonnes) + Math.random() * 5);
    etat.current.fermee = echelle === 1;
    gsap.killTweensOf(grille.current.children);
    return gsap.to(grille.current.children, {
      scale: echelle,
      transformOrigin: origine,
      duration: 0.3,
      ease,
      delay: attente,
      stagger: retard,
    });
  };

  useImperativeHandle(ref, () => ({
    fermer: () => animer(1, "power3.inOut", "50% 0%"),
    ouvrir: (attente) => animer(0, "power2.inOut", "50% 100%", attente),
  }));

  useEffect(() => {
    dessiner();
    const plusTard = gsap.delayedCall(0.25, dessiner).pause();
    const redimensionner = () => plusTard.restart(true);
    window.addEventListener("resize", redimensionner);
    const { current } = grille;
    return () => {
      window.removeEventListener("resize", redimensionner);
      plusTard.kill();
      gsap.killTweensOf(current.children);
    };
  }, []);

  return (
    <div
      ref={grille}
      aria-hidden="true"
      className={`${styles.grille} ${jointes ? styles.jointes : ""} ${className}`}
    />
  );
}
