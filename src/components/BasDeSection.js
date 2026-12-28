import styles from "./BasDeSection.module.css";

// Les deux petits textes posés en bas d'une section. `a` : moment de leur apparition.
export default function BasDeSection({ gauche, droite, clair = false, a, className = "" }) {
  const anime = a === undefined ? {} : { "data-apparait": "lignes", "data-a": a };
  return (
    <div className={`mono ${clair ? styles.clair : "fonce"} ${styles.bas} ${className}`}>
      <div {...anime}>{gauche}</div>
      <div {...anime}>{droite}</div>
    </div>
  );
}
