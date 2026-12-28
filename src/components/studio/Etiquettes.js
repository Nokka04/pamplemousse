"use client";

import { gsap } from "@/lib/gsap";
import { decouperLettres, lettresAuDefilement } from "@/lib/texte";
import useAnimation from "../useAnimation";
import styles from "./Etiquettes.module.css";

const C = "corail";
const R = "rose";
const V = "vert";

// Glissement de chaque bande, en pourcentage de sa largeur, et marge haute en rem.
const BANDES = [
  { glisse: 30, marge: 10, mots: [["Avis tranchés", C], ["Carnets tachés", R], ["Grandes tablées", V], ["Musique forte", C], ["Délais serrés", V], ["Curiosité", C]] },
  { glisse: 40, marge: -2, mots: [["Café", R], ["Siestes", V], ["Wifi", C]] },
  { glisse: 25, marge: 16, mots: [["Miettes", R], ["Post-it", V], ["Coups de théâtre", C], ["Ctrl+Z", R], ["Détours", V], ["Deuxièmes jets", V], ["Encouragements", C]] },
  { glisse: 35, marge: -2, mots: [["Gérard le basilic", C], ["Coups de main", R], ["Culot", V]] },
  { glisse: 20, marge: 1, mots: [["Drôles de refs", C], ["Apéros", R], ["Idées de 3 h", V], ["Petits détails", C], ["Gros paris", R], ["Planches", V], ["Bon goût", C], ["Bazar", R]] },
  { glisse: 25, marge: 2, mots: [["Sel", V], ["Zeste", C], ["Mauvaise foi", R], ["Amour", V]] },
];

export default function Etiquettes() {
  const racine = useAnimation((section) => {
    const q = gsap.utils.selector(section);
    const { chars } = decouperLettres(q("h2")[0]);

    const ligne = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * 3}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    q("ul").forEach((bande, i) => {
      ligne.fromTo(bande, { xPercent: 0 }, { xPercent: BANDES[i].glisse, duration: 1, ease: "none" }, 0);
    });
    lettresAuDefilement(ligne, chars, { debut: 0.1 });
  });

  return (
    <div>
      <section ref={racine} className={styles.section}>
        <div className={styles.bandes}>
          {BANDES.map(({ glisse, marge, mots }) => (
            <ul key={`${glisse}${mots[0][0]}`} style={{ "--marge-haute": `${marge}rem` }}>
              {mots.map(([mot, couleur]) => (
                <li key={mot} className={`etiquette ${styles[couleur]}`}>
                  {mot}
                </li>
              ))}
            </ul>
          ))}
        </div>
        <h2 className={`titre ${styles.titre}`}>
          Des ingrédients
          <br />
          jamais demandés
        </h2>
      </section>
    </div>
  );
}
