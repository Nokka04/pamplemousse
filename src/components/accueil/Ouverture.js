"use client";

import { useState } from "react";
import { gsap } from "@/lib/gsap";
import { apparaitre, policesPretes } from "@/lib/texte";
import BasDeSection from "../BasDeSection";
import Bouton from "../Bouton";
import { useSite } from "../Site";
import useAnimation from "../useAnimation";
import styles from "./Ouverture.module.css";

const PHOTOS = [1, 2, 3, 4].map((n) => `/work/portrait/${n}.jpg`).concat("/home/hero.jpg");
const CHIFFRES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const COMPTEUR = [
  [1, 27],
  [1.75, 42],
  [2.5, 68],
  [3.25, 99],
];

// Avec le préchargement, les textes sortent 4,05 s plus tard.
const RETARD = 4.05;

function prechargement(section, { barre, finir }) {
  const q = gsap.utils.selector(section);
  const cadre = q("[data-cadre]");
  const levee = cadre[0].offsetHeight * 0.25;

  const ligne = gsap
    .timeline({ defaults: { ease: "bascule" } })
    .fromTo(q("[data-photo]"), { clipPath: "inset(50%)" }, { clipPath: "inset(0%)", duration: 1.5, stagger: 0.5 }, 0.5)
    .fromTo(q("[data-photo] img"), { scale: 2 }, { scale: 1, duration: 1.5, stagger: 0.5 }, 0.5)
    .to(q("[data-rideau]"), { clipPath: "inset(0% 0% 100% 0%)", duration: 1 }, 4)
    .fromTo([cadre, q("[data-bande]")], { y: levee }, { y: 0, duration: 1 }, 4)
    .call(barre.monterBarre, null, 4.85)
    .call(finir, null, 6.05);

  for (const [temps, nombre] of COMPTEUR) {
    q("[data-colonne]").forEach((colonne, i) => {
      const chiffre = i ? nombre % 10 : Math.floor(nombre / 10);
      ligne.to(colonne, { yPercent: -10 * chiffre, duration: 0.75 }, temps);
    });
  }
  return ligne;
}

// La bande glisse de la largeur exacte d'un ensemble, sans raccord visible.
function faireDefiler(bande, duree) {
  let glissement;
  const mesurer = () => {
    const avance = glissement?.progress() ?? 0;
    glissement?.kill();
    glissement = gsap
      .fromTo(
        bande,
        { x: 0 },
        {
          x: -bande.firstElementChild.getBoundingClientRect().width,
          duration: duree,
          ease: "none",
          repeat: -1,
        },
      )
      .progress(avance);
  };
  const observateur = new ResizeObserver(mesurer);
  observateur.observe(bande.firstElementChild);
  return () => {
    observateur.disconnect();
    glissement?.kill();
  };
}

export default function Ouverture() {
  const { accueilVu, barre } = useSite();
  const [avecPrechargement] = useState(() => !accueilVu.current);

  const racine = useAnimation((section, { lenis, mobile }) => {
    const q = gsap.utils.selector(section);
    const arreterBande = faireDefiler(q("[data-defilante]")[0], mobile ? 36 : 48);
    const retard = avecPrechargement ? RETARD : 0;
    const texte = q("[data-montante]");
    const montee = gsap.fromTo(
      texte,
      { yPercent: 100 },
      { yPercent: 0, duration: 1, ease: "power4.out", paused: true },
    );
    let lecture;
    let chargement;
    let defaire;
    let fini = false;

    if (avecPrechargement) {
      lenis.stop();
      barre.current.cacherBarre();
    }

    policesPretes().then(() => {
      if (fini) return;
      if (avecPrechargement) {
        chargement = prechargement(section, {
          barre: barre.current,
          finir() {
            accueilVu.current = true;
            lenis.start();
          },
        });
      }
      lecture = gsap.delayedCall(retard + 0.7, () => montee.play());
      defaire = apparaitre(section, {
        delai: retard,
        bouton: { y: 0, opacity: 1, duration: 1, ease: "power4.out" },
      });
    });

    return () => {
      fini = true;
      arreterBande();
      lecture?.kill();
      chargement?.revert();
      defaire?.();
      if (avecPrechargement && !accueilVu.current) {
        lenis.start();
        barre.current?.montrerBarre();
      }
    };
  });

  const phrases = [0, 1, 2, 3].map((n) => (
    <span key={n} aria-hidden={n > 0 || undefined}>
      <span>Des marques qui ont du goût</span>
      <span aria-hidden="true" className={styles.tiret}>
        —
      </span>
    </span>
  ));

  return (
    <section
      ref={racine}
      className={`${styles.ouverture} ${avecPrechargement ? styles.attente : ""}`}
    >
      <div className={styles.bande} data-bande>
        <div data-montante>
          <h1 className={`titre ${styles.defilante}`} data-defilante>
            <span>{phrases}</span>
            <span aria-hidden="true">{phrases}</span>
          </h1>
        </div>
      </div>

      {avecPrechargement && (
        <div className={styles.rideau} data-rideau>
          <div className={styles.compteur} aria-hidden="true">
            {[0, 1].map((i) => (
              <span key={i}>
                <span data-colonne>
                  {CHIFFRES.map((chiffre) => (
                    <span key={chiffre}>{chiffre}</span>
                  ))}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className={styles.cadre} data-cadre>
        {PHOTOS.map((photo) => (
          <div key={photo} data-photo>
            <img src={photo} alt="" />
          </div>
        ))}
      </div>

      <div className={styles.texte}>
        <p data-apparait="lignes" data-a="0.8">
          Un petit studio qui habille ce qui se mange et ce qui se boit. Pour les marques fatiguées
          d’être sages.
        </p>
        <div data-apparait="bouton" data-a="0.9">
          <Bouton href="/studio" teinte="brun">
            Entrer au studio
          </Bouton>
        </div>
      </div>

      <BasDeSection gauche="Studio food et boissons" droite="Marseille, plein sud" a="0.9" />
    </section>
  );
}
