"use client";

import { boucle60, entre } from "@/lib/horloge";
import { apparaitre } from "@/lib/texte";
import SousTitre from "../SousTitre";
import useAnimation from "../useAnimation";
import styles from "./Cartes.module.css";

const CARTES = [
  { titre: "Identité", ligne: "Une tête aux marques timides", fond: "vert", texte: "blanc", angle: -4 },
  { titre: "Packaging", ligne: "La boîte qu’on n’ose pas jeter", fond: "rose", texte: "brun", angle: 2 },
  { titre: "Campagnes", ligne: "Une idée forte, servie partout", fond: "corail", texte: "brun", angle: 10 },
];

const PORTEE = 500;
const VOISINES = [1, 0.2, 0.04];

// Les cartes sont poussées par la vitesse de la souris et reviennent comme sur un ressort.
function pousserAuSurvol(section, elements) {
  const souris = { x: 0, y: 0, vx: 0, vy: 0, dedans: false };
  const cartes = CARTES.map(({ angle }, i) => {
    const axe = (valeur) => ({ valeur, avant: valeur, vitesse: 0 });
    return { element: elements[i], repos: angle, x: axe(0), y: axe(0), angle: axe(angle) };
  });

  const bouger = ({ clientX, clientY }) => {
    if (souris.dedans) {
      souris.vx = souris.vx * 0.5 + (clientX - souris.x) * 0.5;
      souris.vy = souris.vy * 0.5 + (clientY - souris.y) * 0.5;
    }
    Object.assign(souris, { x: clientX, y: clientY, dedans: true });
  };
  const sortir = () => Object.assign(souris, { vx: 0, vy: 0, dedans: false });
  section.addEventListener("pointermove", bouger);
  section.addEventListener("pointerleave", sortir);

  const poussees = () => {
    if (Math.hypot(souris.vx, souris.vy) < 0.5) return cartes.map(() => [0, 0]);
    const cadre = elements[0].parentElement.getBoundingClientRect();
    return elements.map((element) => {
      const x = cadre.left + element.offsetLeft + element.offsetWidth / 2;
      const y = cadre.top + element.offsetTop + element.offsetHeight / 2;
      const distance = Math.hypot(souris.x - x, souris.y - y);
      const poids = distance < PORTEE ? (1 - distance / PORTEE) ** 3 : 0;
      return [souris.vx * 5 * poids, souris.vy * 5 * poids];
    });
  };

  const ressort = (axe, cible) => {
    axe.avant = axe.valeur;
    axe.vitesse = (axe.vitesse + (cible - axe.valeur) * 0.025) * 0.85;
    axe.valeur += axe.vitesse;
  };

  const arreter = boucle60(
    () => {
      const directes = poussees();
      cartes.forEach((carte, i) => {
        let x = 0;
        let y = 0;
        directes.forEach(([px, py], j) => {
          const part = VOISINES[Math.abs(i - j)];
          x += px * part;
          y += py * part * (i === j ? 1 : 0.6);
        });
        ressort(carte.x, x);
        ressort(carte.y, y);
        ressort(carte.angle, carte.repos + x * 0.1);
      });
    },
    (part) => {
      for (const { element, x, y, angle } of cartes) {
        const lisse = ({ avant, valeur }) => entre(avant, valeur, part);
        element.style.transform = `translate(${lisse(x)}px, ${lisse(y)}px) rotate(${lisse(angle)}deg)`;
      }
    },
  );

  return () => {
    arreter();
    section.removeEventListener("pointermove", bouger);
    section.removeEventListener("pointerleave", sortir);
  };
}

export default function Cartes() {
  const racine = useAnimation((section, { mobile }) => {
    const titre = section.querySelector("h2");
    const defaire = apparaitre(section, { declencheur: titre });
    const arreter = mobile ? null : pousserAuSurvol(section, [...section.querySelectorAll("article")]);
    return () => {
      defaire();
      arreter?.();
    };
  });

  return (
    <section ref={racine} className={styles.section}>
      <SousTitre couleur="#2f7d4f">Ce qu’on sait faire</SousTitre>
      <h2 className="titre t3" data-apparait="lettres">
        Au menu
      </h2>
      <div className={styles.rangee}>
        {CARTES.map(({ titre, ligne, fond, texte, angle }, i) => (
          <article
            key={titre}
            className={styles.carte}
            style={{
              "--angle": `${angle}deg`,
              background: `var(--${fond})`,
              color: `var(--${texte})`,
            }}
          >
            <img src={`/work/portrait/${i + 1}.jpg`} alt="" />
            <div className={styles.texte}>
              <h3 className="titre t6">{titre}</h3>
              <p className="moyen">{ligne}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
