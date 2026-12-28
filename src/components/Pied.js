"use client";

import { useEffect, useState } from "react";
import { CREDIT_NAME, PORTFOLIO_URL } from "@/lib/credit";
import { entre, boucle60 } from "@/lib/horloge";
import { apparaitre } from "@/lib/texte";
import Bouton from "./Bouton";
import useAnimation from "./useAnimation";
import styles from "./Pied.module.css";

const AUTOCOLLANTS = Array.from({ length: 10 }, (_, i) => `/stickers/s${i + 1}.png`);
const hasard = (min, max) => min + Math.random() * (max - min);

const HEURE = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", timeStyle: "medium" });

function Heure() {
  const [heure, setHeure] = useState("––:––:––");
  useEffect(() => {
    const actualiser = () => setHeure(HEURE.format(new Date()));
    actualiser();
    const minuteur = setInterval(actualiser, 1000);
    return () => clearInterval(minuteur);
  }, []);
  return heure;
}

// Les autocollants jaillissent sous le pied de page, retombent et sortent.
function preparerExplosion(pied) {
  const images = [...pied.querySelectorAll("[data-autocollant]")];
  let prete = true;
  let arreter;

  const lancer = () => {
    arreter?.();
    const morceaux = images.map((image) => ({
      image,
      x: 0,
      y: 0,
      angle: 0,
      avant: { x: 0, y: 0, angle: 0 },
      vx: hasard(-10, 10),
      vy: hasard(-25, -15),
      va: hasard(-5, 5),
    }));
    let pas = 0;

    arreter = boucle60(
      () => {
        for (const m of morceaux) {
          m.avant = { x: m.x, y: m.y, angle: m.angle };
          m.vy += 0.25;
          m.vx *= 0.99;
          m.vy *= 0.99;
          m.va *= 0.99;
          m.x += m.vx;
          m.y += m.vy;
          m.angle += m.va;
        }
        pas += 1;
        if (pas > 300) arreter();
      },
      (part) => {
        for (const { image, avant, x, y, angle } of morceaux) {
          image.style.transform = `translate(${entre(avant.x, x, part)}px, ${entre(avant.y, y, part)}px) rotate(${entre(avant.angle, angle, part)}deg)`;
        }
      },
    );
  };

  const verifier = () => {
    const ecart = pied.getBoundingClientRect().top - window.innerHeight;
    if (ecart > 100) prete = true;
    if (prete && ecart <= 250) {
      prete = false;
      lancer();
    }
  };
  const rearmer = () => (prete = true);
  const premiere = setTimeout(verifier, 500);
  window.addEventListener("scroll", verifier, { passive: true });
  window.addEventListener("resize", rearmer);

  return () => {
    clearTimeout(premiere);
    window.removeEventListener("scroll", verifier);
    window.removeEventListener("resize", rearmer);
    arreter?.();
  };
}

export default function Pied() {
  const racine = useAnimation((pied, { mobile }) => {
    const defaire = apparaitre(pied, { declencheur: pied });
    const nettoyer = mobile ? null : preparerExplosion(pied);
    return () => {
      defaire();
      nettoyer?.();
    };
  });

  return (
    <footer ref={racine} className={styles.pied}>
      <div className={styles.centre}>
        <h2 className="titre t3" data-apparait="lettres">
          La porte est ouverte, servez-vous
        </h2>
        <div data-apparait="bouton" data-apres="0">
          <Bouton href="/contact" teinte="corail">
            Passer une tête
          </Bouton>
        </div>
      </div>

      <div className={styles.autocollants} aria-hidden="true">
        {AUTOCOLLANTS.map((source) => (
          <img key={source} src={source} alt="" data-autocollant />
        ))}
      </div>

      <div className={styles.bas}>
        <p className="mono">
          Marseille, <Heure />
        </p>
        <p className="mono">
          Adaptation :{" "}
          {PORTFOLIO_URL ? (
            <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer">
              {CREDIT_NAME}
            </a>
          ) : (
            CREDIT_NAME
          )}
        </p>
        <div>
          <p className={`mono ${styles.mention}`}>Projet concept, marque fictive</p>
          <p className="mono">© Pamplemousse</p>
        </div>
      </div>
    </footer>
  );
}
