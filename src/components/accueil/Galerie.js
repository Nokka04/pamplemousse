"use client";

import { gsap } from "@/lib/gsap";
import { decouperLettres, lettresAuDefilement } from "@/lib/texte";
import useAnimation from "../useAnimation";
import styles from "./Galerie.module.css";

// Attente, 28 lettres, dernière lettre : la séquence du titre, étalée sur le défilement.
const DUREE = 1.66;

export default function Galerie() {
  const racine = useAnimation((section) => {
    const q = gsap.utils.selector(section);
    const { chars } = decouperLettres(q("h2")[0]);

    const ligne = gsap
      .timeline({
        defaults: { ease: "none", duration: DUREE },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 3}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      .fromTo(q("[data-grille]"), { scale: 1 }, { scale: 0.5 }, 0)
      .fromTo(q("img"), { scale: 1.25 }, { scale: 1 }, 0)
      .fromTo(q("[data-voile]"), { opacity: 0 }, { opacity: 0.55, duration: DUREE / 3 }, 0);
    lettresAuDefilement(ligne, chars, { debut: 0.1 });
  });

  return (
    <div>
      <section ref={racine} className={styles.galerie} data-barre-claire>
        <div className={styles.grille} data-grille>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <div key={n}>
              <img src={`/work/landscape/${n}.jpg`} alt="" />
            </div>
          ))}
        </div>
        <div className={styles.voile} data-voile />
        <h2 className={`titre ${styles.titre}`}>Le studio qui refuse de faire fade</h2>
      </section>
    </div>
  );
}
