"use client";

import { useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import SousTitre from "../SousTitre";
import useAnimation from "../useAnimation";
import styles from "./Recette.module.css";

const ETAPES = [
  {
    titre: "Goûter / Fouiner",
    texte:
      "Vous racontez tout, même les ratés. On goûte, on pose les questions gênantes et on cherche ce qui cloche vraiment.",
    fond: "corail",
    couleur: "brun",
  },
  {
    titre: "Dessiner / Débattre",
    texte:
      "Les murs se couvrent de croquis et d’échantillons. On défend nos idées jusqu’à ce qu’une seule tienne debout.",
    fond: "rose",
    couleur: "brun",
  },
  {
    titre: "Fabriquer / Ajuster",
    texte:
      "L’idée retenue passe en vrai. Étiquettes, boîtes, affiches : on bouge chaque détail jusqu’à ce que ça tombe juste.",
    fond: "vert",
    couleur: "blanc",
  },
  {
    titre: "Servir / Savourer",
    texte:
      "Tout part propre, rangé, prêt à vivre en rayon. Ensuite on passe voir sur place, l’air de rien.",
    fond: "jaune",
    couleur: "brun",
  },
];

export default function Recette() {
  const [active, setActive] = useState(0);

  // L'étape active est celle dont la carte traverse le milieu de l'écran.
  const racine = useAnimation((section) => {
    section.querySelectorAll("article").forEach((carte, i) => {
      ScrollTrigger.create({
        trigger: carte,
        start: "top 55%",
        end: "bottom 45%",
        onToggle: ({ isActive }) => isActive && setActive(i),
      });
    });
  });

  return (
    <section ref={racine} className={styles.recette}>
      <div className={styles.contenu}>
        <div className={styles.colonne}>
          <SousTitre couleur="#ff6b57" texte="var(--brun)">
            La recette, à peu près
          </SousTitre>
          <h2 className="titre t5">On goûte, on dessine, on recommence</h2>
          <ol className={styles.etapes} aria-hidden="true">
            {ETAPES.map(({ titre }, i) => (
              <li key={titre} className={`etiquette ${i === active ? styles.active : ""}`}>
                <span>Étape</span>
                <span>{i + 1}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.cartes}>
          {ETAPES.map(({ titre, texte, fond, couleur }, i) => (
            <article
              key={titre}
              className={styles.carte}
              style={{ background: `var(--${fond})`, color: `var(--${couleur})` }}
            >
              <div className={styles.photo}>
                <img src={`/work/portrait/${i + 1}.jpg`} alt="" />
              </div>
              <div className={styles.texte}>
                <h3 className="titre t6">{titre}</h3>
                <p className="moyen">{texte}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
