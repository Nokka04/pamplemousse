"use client";

import { apparaitre } from "@/lib/texte";
import BasDeSection from "./BasDeSection";
import Bouton from "./Bouton";
import SousTitre from "./SousTitre";
import useAnimation from "./useAnimation";
import styles from "./AppelContact.module.css";

export default function AppelContact({ href = "/contact" }) {
  const racine = useAnimation((section) => {
    const colonne = section.querySelector("[data-colonne]");
    return apparaitre(colonne, { declencheur: colonne });
  });

  return (
    <section ref={racine} className={styles.appel}>
      <div className={styles.photos} aria-hidden="true">
        <div className={`${styles.polaroid} ${styles.grand}`}>
          <img src="/work/portrait/4.jpg" alt="" />
        </div>
        <div className={`${styles.polaroid} ${styles.second}`}>
          <img src="/work/portrait/7.jpg" alt="" />
        </div>
        <img src="/stickers/s3.png" alt="" className={styles.canette} />
        <img src="/stickers/s7.png" alt="" className={styles.cerises} />
      </div>

      <div className={styles.texte} data-colonne>
        <SousTitre couleur="#2b1512">On prend des briefs</SousTitre>
        <h2 className="titre t5" data-apparait="lettres">
          Une marque à faire <span className={styles.insecable}>mûrir ?</span>
        </h2>
        <p data-apparait="lignes">
          Gros lancement, petite idée ou truc encore flou. Racontez. On répond vite, sans jargon et
          sans vous dire que c’est génial si ça ne l’est pas.
        </p>
        <div data-apparait="bouton" data-apres="0">
          <Bouton href={href} teinte="vert">
            Nous écrire
          </Bouton>
        </div>
      </div>

      <BasDeSection gauche="Aucun brief trop bizarre" droite="Les tièdes, on réchauffe" />
    </section>
  );
}
