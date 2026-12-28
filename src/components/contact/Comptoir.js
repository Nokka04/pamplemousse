"use client";

import { gsap } from "@/lib/gsap";
import { apparaitre, decouperLettres, lettresAuDefilement } from "@/lib/texte";
import BasDeSection from "../BasDeSection";
import SousTitre from "../SousTitre";
import useAnimation from "../useAnimation";
import styles from "./Comptoir.module.css";

// De la carte du dessous à celle du dessus : inclinaison dans l'éventail, puis en s'envolant.
const VILLES = [
  {
    ville: "Marseille",
    numero: "04",
    region: "Plein sud",
    fond: "corail",
    texte: "brun",
    adresse: ["12 quai du Zeste", "Quartier de la Pulpe"],
    telephone: "04 65 71 00 12",
    email: "marseille@pamplemousse.example",
    eventail: -10,
    envol: -50,
  },
  {
    ville: "Paris",
    numero: "03",
    region: "Au centre",
    fond: "rose",
    texte: "brun",
    adresse: ["3 passage du Pépin", "Fond de cour"],
    telephone: "01 99 00 00 34",
    email: "paris@pamplemousse.example",
    eventail: -20,
    envol: -60,
  },
  {
    ville: "Bordeaux",
    numero: "02",
    region: "Côté ouest",
    fond: "vert",
    texte: "blanc",
    adresse: ["27 rue de l’Écorce", "Au-dessus du marché"],
    telephone: "05 36 49 00 56",
    email: "bdx@pamplemousse.example",
    eventail: -5,
    envol: -45,
  },
  {
    ville: "Lille",
    numero: "01",
    region: "Tout au nord",
    fond: "jaune",
    texte: "brun",
    adresse: ["8 place du Quartier", "Porte corail"],
    telephone: "03 53 01 00 78",
    email: "lille@pamplemousse.example",
    eventail: 10,
    envol: 50,
  },
];

const ECRANS = 8.4;
const RETOURNEMENT = 2;

const Repere = () => (
  <svg viewBox="0 0 256 256" className={styles.repere} aria-hidden="true">
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M128 18a64 64 0 0 0-64 64c0 46 39 80.4 59.1 92.5a8 8 0 0 0 9.8 0C153 162.4 192 128 192 82a64 64 0 0 0-64-64Zm0 38a24 24 0 1 1 0 48 24 24 0 0 1 0-48Z"
    />
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      d="M56 155a104 40 0 1 0 144 0"
    />
  </svg>
);

const Coordonnee = ({ titre, children }) => (
  <div>
    <h3 className="mono">{titre}</h3>
    {children}
  </div>
);

export default function Comptoir() {
  const racine = useAnimation((section) => {
    const q = gsap.utils.selector(section);
    const [paquet] = q("[data-paquet]");
    const [face] = q("[data-face]");
    const dos = q("[data-dos]");
    const ecran = () => window.innerHeight;

    // Retournement : un déclic dans chaque sens, détaché du défilement.
    let retourne = false;
    gsap.set(dos, { rotationX: 0, rotationY: -180, rotation: (i) => VILLES[i].eventail });
    const retourner = () => {
      const elan = { duration: 1, ease: "elastic.out(1, 0.5)", overwrite: "auto" };
      gsap.to(face, { rotationY: retourne ? 180 : 0, ...elan });
      gsap.to(dos, { rotationY: retourne ? 0 : -180, ...elan });
    };

    const { chars } = decouperLettres(q("[data-fin]")[0]);

    const ligne = gsap.timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${ecran() * ECRANS}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate({ progress }) {
          if (progress * ECRANS >= RETOURNEMENT === retourne) return;
          retourne = !retourne;
          retourner();
        },
      },
    });
    ligne
      .fromTo(q("[data-titre]"), { y: 0 }, { y: () => -ecran() }, 0)
      .fromTo(paquet, { y: () => face.offsetHeight }, { y: 0 }, 0);
    [...dos].reverse().forEach((carte, i) => {
      const { eventail, envol } = VILLES[VILLES.length - 1 - i];
      ligne.fromTo(
        carte,
        { yPercent: 0, rotation: eventail },
        { yPercent: -200, rotation: envol, immediateRender: false },
        3 + i,
      );
    });

    const duree = ECRANS - 6;
    lettresAuDefilement(ligne, chars, {
      debut: 6,
      duree: duree * 0.28,
      ecart: (duree * 0.72) / (chars.length - 1),
    });

    return apparaitre(section);
  });

  return (
    <div>
      <section ref={racine} className={styles.comptoir}>
        <div className={styles.titre} data-titre>
          <SousTitre couleur="#2f7d4f" delai={0.85}>
            Au comptoir
          </SousTitre>
          <h1 className="titre t2" data-apparait="lettres" data-a="0.95">
            On est curieux, racontez
          </h1>
        </div>

        <h2 className={`titre ${styles.fin}`} data-fin>
          Il reste toujours une place à table
        </h2>

        <BasDeSection
          gauche="Venez avec vos échantillons"
          droite="On fournit les couverts"
          clair
          a="1.45"
          className={styles.bas}
        />

        <div className={styles.paquet} data-paquet>
          {VILLES.map(({ ville, numero, region, fond, texte, adresse, telephone, email }) => (
            <article
              key={ville}
              className={`${styles.carte} ${styles.dos}`}
              style={{ background: `var(--${fond})`, color: `var(--${texte})` }}
              data-dos
            >
              <header>
                <p className={`mono ${texte === "brun" ? "fonce" : ""} ${styles.entete}`}>
                  <span>{numero}</span>
                  <span>{region}</span>
                </p>
                <h2 className={`titre ${styles.ville}`}>{ville}</h2>
              </header>
              <div className={`${styles.coordonnees} ${texte === "brun" ? styles.foncees : ""}`}>
                <Coordonnee titre="Adresse">
                  <address className="petit">
                    {adresse[0]}
                    <br />
                    {adresse[1]}
                    <br />
                    Adresse fictive
                  </address>
                </Coordonnee>
                <Coordonnee titre="Téléphone">
                  <a className="petit" href={`tel:${telephone.replaceAll(" ", "")}`}>
                    {telephone}
                  </a>
                </Coordonnee>
                <Coordonnee titre="E-mail">
                  <a className="petit" href={`mailto:${email}`}>
                    {email}
                  </a>
                </Coordonnee>
              </div>
            </article>
          ))}

          <article className={`${styles.carte} ${styles.face}`} data-face>
            <header>
              <p className={`etiquette ${styles.pastille}`}>4 ateliers</p>
              <h2 className={`titre ${styles.ville}`}>Nous trouver</h2>
              <p className="petit">
                Quatre ateliers, quatre villes. Prenez le plus proche, ou celui qui colle au brief.
                Tout est inventé, même les rues.
              </p>
            </header>
            <footer>
              <a className="etiquette" href="mailto:bonjour@pamplemousse.example">
                bonjour@pamplemousse.example
              </a>
              <Repere />
            </footer>
          </article>
        </div>
      </section>
    </div>
  );
}
