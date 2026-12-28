"use client";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import BasDeSection from "../BasDeSection";
import useAnimation from "../useAnimation";
import styles from "./Serpent.module.css";

const FORMATS = [3 / 2, 4 / 3, 5 / 4, 7 / 5];
// Les trois dernières photos rétrécissent.
const TAILLES = { 9: 5 / 6, 10: 2 / 3, 11: 1 / 2 };
const PHOTOS = [
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `/work/landscape/${n}.jpg`),
  "/work/portrait/6.jpg",
  "/work/portrait/8.jpg",
].map((source, i) => ({ source, format: FORMATS[i % 4], taille: TAILLES[i] ?? 1 }));

// Trois ondes selon le rang de la photo et son passage dans l'écran (0 à 1).
function onduler(photo, i, passage) {
  const rang = i / (PHOTOS.length - 1);
  const fenetre = document.documentElement.clientWidth;
  const base = Math.sin(rang + (1 - passage) + 5) * 0.1;
  const principale = (0.5 + Math.sin(5 * rang + 10 + 5 * passage)) * 0.15;
  const detail = (0.5 + Math.sin(5 * rang + 2.5 + 1.5 * passage)) * 0.025;
  const centre = (fenetre - photo.offsetWidth) / 2;
  const x = centre + fenetre * (-0.1 + base + principale + detail);
  const rognage = (Math.abs(passage - 0.5) * 2) ** 2 * 20;

  photo.style.transform = `translateX(${x}px)`;
  photo.style.clipPath = `inset(0 ${rognage}%)`;
}

export default function Serpent() {
  const racine = useAnimation((section) => {
    gsap.utils.selector(section)("[data-photo]").forEach((photo, i) => {
      const suivre = ({ progress }) => onduler(photo, i, progress);
      ScrollTrigger.create({
        trigger: photo,
        start: "top bottom",
        end: "bottom top",
        onUpdate: suivre,
        onRefresh: suivre,
      });
    });
  });

  return (
    <section ref={racine} className={styles.serpent}>
      {PHOTOS.map(({ source, format, taille }) => (
        <div
          key={source}
          className={styles.photo}
          style={{ aspectRatio: format, "--taille": taille }}
          data-photo
        >
          <img src={source} alt="" />
        </div>
      ))}
      <BasDeSection gauche="Vous avez fait le tour" droite="Reprenez-en si besoin" />
    </section>
  );
}
