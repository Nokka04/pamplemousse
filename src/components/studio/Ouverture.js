"use client";

import { gsap } from "@/lib/gsap";
import { boucle60 } from "@/lib/horloge";
import { apparaitre } from "@/lib/texte";
import BasDeSection from "../BasDeSection";
import Bouton from "../Bouton";
import SousTitre from "../SousTitre";
import useAnimation from "../useAnimation";
import styles from "./Ouverture.module.css";

// Des autocollants naissent dans le sillage de la souris, un tous les 100 px.
function semer(section, traine) {
  const souris = { x: 0, y: 0 };
  const retard = { x: 0, y: 0 };
  const dernier = { x: 0, y: 0 };
  let entree = false;

  const naitre = () => {
    const image = document.createElement("img");
    image.src = `/stickers/s${1 + Math.floor(Math.random() * 10)}.png`;
    image.alt = "";
    traine.append(image);
    gsap.set(image, { xPercent: -50, yPercent: -50, rotation: gsap.utils.random(-25, 25) });
    gsap
      .timeline({ onComplete: () => image.remove() })
      .fromTo(
        image,
        { x: retard.x, y: retard.y, scale: 0 },
        { x: souris.x, y: souris.y, scale: 1, duration: 0.9, ease: "expo.out" },
      )
      .to(image, { scale: 0, duration: 0.6, ease: "power2.inOut" }, "+=0.15");
  };

  const bouger = ({ clientX, clientY }) => {
    const { left, top, bottom } = section.getBoundingClientRect();
    if (clientY < top || clientY > bottom) return;
    Object.assign(souris, { x: clientX - left, y: clientY - top });
    if (!entree) Object.assign(retard, souris);
    entree = true;
    if (Math.hypot(souris.x - dernier.x, souris.y - dernier.y) <= 100) return;
    Object.assign(dernier, souris);
    naitre();
  };

  // Sur la fenêtre, pour semer aussi sous la barre du haut.
  window.addEventListener("pointermove", bouger);
  const arreter = boucle60(
    () => {
      retard.x += (souris.x - retard.x) * 0.1;
      retard.y += (souris.y - retard.y) * 0.1;
    },
    () => {},
  );

  return () => {
    arreter();
    window.removeEventListener("pointermove", bouger);
    traine.replaceChildren();
  };
}

export default function Ouverture() {
  const racine = useAnimation((section, { mobile }) => {
    const defaire = apparaitre(section);
    const arreter = mobile ? null : semer(section, section.querySelector("[data-traine]"));
    return () => {
      defaire();
      arreter?.();
    };
  });

  return (
    <section ref={racine} className={styles.ouverture}>
      <SousTitre couleur="#2b1512" delai={0.35}>
        Marque, packaging et caractère
      </SousTitre>
      <h1 className="titre t1" data-apparait="lettres" data-a="0.45">
        Gens doux, marques piquantes
      </h1>
      <div data-apparait="bouton" data-apres="0">
        <Bouton href="/contact" teinte="brun" survol="jaune">
          Nous écrire
        </Bouton>
      </div>
      <BasDeSection gauche="Jamais fade, promis" droite="Marseille et ailleurs" a="0.95" />
      <div className={styles.traine} data-traine aria-hidden="true" />
    </section>
  );
}
