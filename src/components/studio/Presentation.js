"use client";

import { apparaitre } from "@/lib/texte";
import Bouton from "../Bouton";
import useAnimation from "../useAnimation";
import styles from "./Presentation.module.css";

export default function Presentation() {
  const racine = useAnimation((section) => apparaitre(section, { declencheur: section }));

  return (
    <section ref={racine} className={styles.section}>
      <h2 className={`titre t4 ${styles.titre}`} data-apparait="lettres">
        Né en bout de table
      </h2>
      <div className={styles.photo}>
        <img src="/work/portrait/5.jpg" alt="" />
      </div>
      <p className={`titre t4 ${styles.second}`} data-apparait="lettres">
        Resté un peu acide
      </p>
      <div className={styles.texte}>
        <p data-apparait="lignes">
          Une cuisine trop petite, quelques amis, une idée fixe. Ce qui se mange mérite mieux qu’une
          feuille verte et un faux tampon à l’ancienne. On n’a pas changé d’avis.
        </p>
        <div data-apparait="bouton" data-apres="0">
          <Bouton href="/projets" teinte="vert">
            Voir les projets
          </Bouton>
        </div>
      </div>
    </section>
  );
}
