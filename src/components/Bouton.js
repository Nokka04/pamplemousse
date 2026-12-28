import Lien from "./Lien";
import styles from "./Bouton.module.css";

const Contenu = ({ children }) => (
  <>
    <span className={`etiquette ${styles.bloc}`}>
      <span>{children}</span>
    </span>
    <span className={`${styles.bloc} ${styles.fleche}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 12h15.5M12.28 4.28 20 12l-7.72 7.72" />
      </svg>
    </span>
  </>
);

// teinte : clair | corail | vert | brun ; survol : jaune | blanc (pour les bruns)
export default function Bouton({ href, teinte, survol, children, className = "", ...reste }) {
  const Balise = href.startsWith("mailto:") ? "a" : Lien;
  return (
    <Balise
      href={href}
      className={`${styles.bouton} ${styles[teinte]} ${survol ? styles[`vers-${survol}`] : ""} ${className}`}
      {...reste}
    >
      <Contenu>{children}</Contenu>
    </Balise>
  );
}
