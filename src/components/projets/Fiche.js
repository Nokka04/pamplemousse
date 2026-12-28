"use client";

import { apparaitre } from "@/lib/texte";
import BasDeSection from "../BasDeSection";
import Bouton from "../Bouton";
import SousTitre from "../SousTitre";
import useAnimation from "../useAnimation";
import styles from "./Fiche.module.css";

// Un intitulé et ses lignes. `grand` : lignes en Strata plutôt qu'en texte courant.
function Liste({ titre, lignes, grand }) {
  return (
    <div>
      <h3 className="etiquette" data-ligne>
        {titre}
      </h3>
      <ul className={grand ? styles.lignes : ""}>
        {lignes.map((ligne) => (
          <li key={ligne} data-ligne>
            {ligne}
          </li>
        ))}
      </ul>
    </div>
  );
}

const Paire = ({ listes, grand }) => (
  <div className={styles.paire} data-apparait="groupe">
    {listes.map(([titre, ...lignes]) => (
      <Liste key={titre} titre={titre} lignes={lignes} grand={grand} />
    ))}
  </div>
);

function Ouverture() {
  const racine = useAnimation((section) => apparaitre(section));

  return (
    <section ref={racine} className={styles.ouverture} data-barre-claire>
      <div className={styles.fond}>
        <img src="/work/landscape/1.jpg" alt="Pschitt Rosé, soda au pamplemousse" />
      </div>
      <h1 className={`titre ${styles.titre}`} data-apparait="lettres" data-a="0.5">
        Pschitt Rosé
      </h1>
      <div className={styles.colonnes}>
        <p className="etiquette" data-apparait="lignes">
          Pressé à Marseille
        </p>
        <div className={styles.blocs}>
          <p className="etiquette" data-apparait="lignes">
            Soda, projet concept
          </p>
          <div className={styles.recit} data-apparait="groupe">
            <p data-ligne>
              Un soda au pamplemousse, amer et fier de l’être. Il lui manquait une tête. On lui en a
              donné une, avec des bulles.
            </p>
            <p data-ligne>
              Tout part du fruit coupé en deux. Des quartiers épais, un corail franc et une typo qui
              gonfle comme une canette secouée.
            </p>
          </div>
          <Paire
            listes={[
              ["Saison", "Un printemps imaginaire"],
              ["Ce qu’on a fait", "Identité", "Canette", "Affiches"],
            ]}
          />
          <Paire
            listes={[
              [
                "Autour de la table",
                "Pschitt Rosé, marque fictive",
                "L’équipe du studio",
                "Un goûteur très patient",
              ],
              ["Ce qui bouge", "Une boucle de bulles", "Une ouverture au ralenti"],
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function PointDeDepart() {
  const racine = useAnimation((section) =>
    apparaitre(section, { declencheur: section.firstElementChild }),
  );

  return (
    <section ref={racine} className={`${styles.details} ${styles.clairs}`}>
      <div className={styles.colonnes}>
        <h2 className="etiquette" data-apparait="lignes">
          Le point de départ
        </h2>
        <div>
          <div className={styles.recit} data-apparait="groupe">
            <p data-ligne>
              La demande tenait en une phrase. Faire aimer l’amertume à des gens élevés au sucre.
              Facile à dire, pénible à dessiner.
            </p>
            <p data-ligne>
              On a couvert un mur de vieilles réclames, de zestes séchés et de canettes cabossées.
              Puis on a presque tout jeté pour garder la sensation.
            </p>
          </div>
          <div className={styles.portrait}>
            <img src="/work/portrait/1.jpg" alt="Détail du projet Pschitt Rosé" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Dedans() {
  const racine = useAnimation((section) => {
    const haut = section.querySelector("[data-haut]");
    const morale = section.querySelector("[data-morale]");
    const defaire = [
      apparaitre(haut, { declencheur: haut }),
      apparaitre(morale, { declencheur: morale }),
    ];
    return () => defaire.forEach((retirer) => retirer());
  });

  return (
    <section ref={racine} className={`${styles.details} ${styles.fonces}`} data-barre-claire>
      <div className={styles.colonnes} data-haut>
        <h2 className="etiquette" data-apparait="lignes">
          Ce qu’on a mis dedans
        </h2>
        <div className={styles.blocs}>
          <Paire
            grand
            listes={[
              ["Humeur", "Corail franc", "Rose pulpe", "Bulles nerveuses"],
              ["En trois temps", "Ouvrir", "Grimacer", "Y revenir"],
            ]}
          />
          <Paire
            grand
            listes={[
              ["Fabriqué", "Logo bombé", "Motif quartiers", "Canette"],
              ["En plus", "Série d’affiches", "Sous-bocks", "Autocollants"],
            ]}
          />
        </div>
      </div>
      <div className={styles.colonnes}>
        <div className={styles.suite}>
          <div className={styles.paysage}>
            <img src="/work/landscape/11.jpg" alt="Pschitt Rosé en situation" />
          </div>
          <div className={styles.recit} data-morale>
            <p data-apparait="lignes">
              Une seule règle a tenu tout le projet. Trop sucré, on ajoutait de l’amertume. Trop
              amer, on laissait passer une bulle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const Suivant = () => (
  <section className={styles.suivant} data-barre-claire>
    <div className={styles.fond}>
      <img src="/work/landscape/6.jpg" alt="" />
    </div>
    <div className={styles.invitation}>
      <SousTitre couleur="#2b1512">Encore une gorgée ?</SousTitre>
      <h2 className="titre t5">Il en reste au frais</h2>
      <p>
        Faites le tour des autres projets, ou parlez-nous de ce que vous voulez mettre en bouteille.
      </p>
      <Bouton href="/projets" teinte="clair" className={styles.bouton}>
        Voir les projets
      </Bouton>
    </div>
    <BasDeSection
      gauche="Attention, ça mousse"
      droite="À boire bien frais"
      clair
      className={styles.bas}
    />
  </section>
);

export default function Fiche() {
  return (
    <>
      <Ouverture />
      <PointDeDepart />
      <Dedans />
      <Suivant />
    </>
  );
}
