"use client";

import { apparaitre } from "@/lib/texte";
import BasDeSection from "./BasDeSection";
import Bouton from "./Bouton";
import SousTitre from "./SousTitre";
import useAnimation from "./useAnimation";
import styles from "./Introuvable.module.css";

export default function Introuvable() {
  const racine = useAnimation((section) => apparaitre(section));

  return (
    <section ref={racine} className={styles.section}>
      <SousTitre couleur="#2b1512" delai={0.35}>
        Erreur 404
      </SousTitre>
      <h1 className="titre t1" data-apparait="lettres" data-a="0.45">
        Cette page a fondu
      </h1>
      <div data-apparait="bouton" data-apres="0">
        <Bouton href="/" teinte="brun">
          Revenir à l’accueil
        </Bouton>
      </div>
      <BasDeSection gauche="Rien dans cette assiette" droite="Le reste est au frais" a="0.95" />
    </section>
  );
}
