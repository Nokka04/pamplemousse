"use client";

import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import { PORTFOLIO_URL } from "@/lib/credit";
import { gsap } from "@/lib/gsap";
import { decouperLettres } from "@/lib/texte";
import Cases from "./Cases";
import Feutre from "./Feutre";
import Lien from "./Lien";
import { useSite } from "./Site";
import styles from "./Menu.module.css";

const LIENS = [
  { nom: "Le studio", href: "/studio", couleur: "#2f7d4f" },
  { nom: "Les projets", href: "/projets", couleur: "#c93f2d" },
  { nom: "Contact", href: "/contact", couleur: "#c2446a" },
];
const SOCIAUX = ["Insta", "YouTube", "LinkedIn"];

export default function Menu({ ref, contenu, chemin }) {
  const { defilement } = useSite();
  const [ouvert, setOuvert] = useState(false);
  const [reactifs, setReactifs] = useState(0);
  const [prechargement, setPrechargement] = useState(chemin === "/");
  const [claire, setClaire] = useState(chemin === "/projets");

  const barre = useRef(null);
  const panneau = useRef(null);
  const bouton = useRef(null);
  const cases = useRef(null);
  const ligne = useRef(null);
  const phase = useRef("ferme");
  const suite = useRef(null);
  const preparation = useRef(false);

  const trouver = (selecteur) => panneau.current.querySelectorAll(selecteur);
  const mot = (nom) => bouton.current.querySelector(`[data-mot="${nom}"]`);

  const ouvrir = () => {
    if (phase.current !== "ferme") return;
    phase.current = "ouvert";
    setOuvert(true);
    defilement?.lenis.stop();

    const lettres = trouver("[data-lien] .mot > *");
    const descendre = (cibles) => [cibles, { yPercent: -110 }];
    const enPlace = { yPercent: 0, duration: 0.75, ease: "power3.out" };
    let rang = 0;

    ligne.current?.kill();
    ligne.current = gsap
      .timeline()
      .add(cases.current.fermer(), 0)
      .fromTo(mot("menu"), { yPercent: 0 }, { yPercent: 110, duration: 0.4, ease: "power3.in" }, 0)
      .fromTo(...descendre(trouver("[data-haut]")), enPlace, 0.45)
      .fromTo(...descendre(mot("fermer")), enPlace, 0.45)
      .fromTo(
        lettres,
        { scale: 0, y: 16, rotation: -3, transformOrigin: "50% 100%" },
        { scale: 1, y: 0, rotation: 0, duration: 1.05, ease: "elastic.out(1.35, 0.4)", stagger: 0.04 },
        0.6,
      )
      .fromTo(trouver("[data-pied]"), { yPercent: -110 }, enPlace, 0.8)
      .fromTo(trouver("[data-social]"), { yPercent: -110 }, { ...enPlace, stagger: 0.1 }, 0.8);

    // Un lien réagit au survol dès sa première lettre, les liens sociaux une fois posés.
    LIENS.forEach(({ nom }, i) => {
      ligne.current.call(setReactifs, [i + 1], 0.6 + rang * 0.04);
      rang += nom.replaceAll(" ", "").length;
    });
    ligne.current.call(setReactifs, [LIENS.length + 1], 1.75);
  };

  // `navigation` : les cases attendent que la nouvelle page soit en place.
  const fermer = (navigation = false) => {
    if (phase.current !== "ouvert") return;
    phase.current = "fermeture";
    setReactifs(0);
    let decouvert;
    const fin = new Promise((resoudre) => (decouvert = resoudre));
    let pret = !navigation;

    const sortie = { yPercent: 110, duration: 0.4, ease: "power3.in" };
    ligne.current.kill();
    const fermeture = gsap
      .timeline({
        onComplete() {
          phase.current = "ferme";
          setOuvert(false);
          if (!preparation.current) defilement?.lenis.start();
          decouvert();
        },
      })
      .to(trouver("[data-haut], [data-pied]"), sortie, 0)
      .to(trouver("[data-social]"), { ...sortie, stagger: 0.05 }, 0)
      .to(mot("fermer"), sortie, 0)
      .to(
        trouver("[data-lien] .mot > *"),
        { scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.in(1.4)", stagger: 0.02 },
        0,
      )
      .call(() => !pret && fermeture.pause(), null, 0.68)
      .add(cases.current.ouvrir(0), 0.681)
      .fromTo(mot("menu"), { yPercent: -110 }, { yPercent: 0, duration: 0.4, ease: "power3.out" }, 0.75);

    ligne.current = fermeture;
    suite.current = () => {
      pret = true;
      fermeture.play();
      return fin;
    };
  };

  // Barre du haut : cachée pendant le préchargement, puis chaque élément monte dans son masque.
  const elements = () => [
    ...barre.current.querySelectorAll("[data-barre]"),
    bouton.current.querySelector("[data-barre]"),
  ];

  useImperativeHandle(ref, () => ({
    ouvert: () => phase.current === "ouvert",
    fermer,
    decouvrir: () => suite.current(),
    cacherBarre() {
      preparation.current = true;
      setPrechargement(true);
      gsap.set(elements(), { y: 0, yPercent: 100 });
      // En arrivant par le menu, « Menu » attend lui aussi la fin du préchargement.
      gsap.killTweensOf(mot("menu"));
      gsap.set(mot("menu"), { yPercent: 0 });
    },
    monterBarre() {
      preparation.current = false;
      return gsap.fromTo(
        elements(),
        { y: 0, yPercent: 100 },
        { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.1, onComplete: () => setPrechargement(false) },
      );
    },
    montrerBarre() {
      preparation.current = false;
      gsap.killTweensOf(elements());
      gsap.set(elements(), { y: 0, yPercent: 0 });
      setPrechargement(false);
    },
  }));

  // Lettres des liens, prêtes à surgir.
  useLayoutEffect(() => {
    const decoupes = [...trouver("[data-lien]")].map((lien) => decouperLettres(lien));
    gsap.set(trouver("[data-lien] .mot > *"), { scale: 0, y: 16, rotation: -3, transformOrigin: "50% 100%" });
    gsap.set(trouver("[data-haut], [data-pied], [data-social]"), { yPercent: -110 });
    gsap.set(mot("fermer"), { y: 0, yPercent: -110 });
    return () => {
      ligne.current?.kill();
      decoupes.forEach((decoupe) => decoupe.revert());
    };
  }, []);

  // Échap ferme le menu ; ouvert, il garde le clavier pour lui.
  useEffect(() => {
    if (!ouvert) return;
    const boite = contenu.current.parentElement;
    boite.inert = true;
    const echappe = (evenement) => evenement.key === "Escape" && fermer();
    window.addEventListener("keydown", echappe);
    return () => {
      boite.inert = false;
      window.removeEventListener("keydown", echappe);
    };
  }, [ouvert]);

  // Sur les sections [data-barre-claire], la barre quitte le mode différence.
  useLayoutEffect(() => {
    if (!defilement) return;
    const milieu = () => {
      const { top, height } = barre.current.getBoundingClientRect();
      return top + height / 2;
    };
    const regarder = () => {
      const y = milieu();
      setClaire(
        [...contenu.current.querySelectorAll("[data-barre-claire]")].some((section) => {
          const { top, bottom } = section.getBoundingClientRect();
          return top <= y && bottom >= y;
        }),
      );
    };
    regarder();
    const cible = defilement.mobile ? contenu.current.parentElement : window;
    cible.addEventListener("scroll", regarder, { passive: true });
    window.addEventListener("resize", regarder);
    const observateur = new ResizeObserver(regarder);
    observateur.observe(contenu.current);
    return () => {
      cible.removeEventListener("scroll", regarder);
      window.removeEventListener("resize", regarder);
      observateur.disconnect();
    };
  }, [chemin, contenu, defilement]);

  const sociauxPrets = reactifs > LIENS.length;
  const fusion = claire ? styles.claire : styles.fusion;
  const cache = prechargement ? styles.cache : "";

  return (
    <header>
      <div ref={barre} className={`${styles.barre} ${fusion} ${cache}`} inert={ouvert}>
        <div className={`${styles.masque} ${styles.studio}`}>
          <div data-barre>
            <Feutre couleur="#00898c">
              <Lien href="/studio" className="mono">
                Le studio
              </Lien>
            </Feutre>
          </div>
        </div>
        <div className={`${styles.masque} ${styles.logo}`}>
          <Lien href="/" data-barre="">
            Pamplemousse
          </Lien>
        </div>
      </div>

      <div className={`${styles.barre} ${styles.dessus} ${fusion} ${cache}`}>
        <button
          ref={bouton}
          type="button"
          className={`mono ${styles.masque} ${styles.bouton}`}
          aria-expanded={ouvert}
          aria-controls="menu"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => (phase.current === "ouvert" ? fermer() : ouvrir())}
        >
          <span data-barre className={styles.mots} aria-hidden="true">
            <span data-mot="menu">Menu</span>
            <span data-mot="fermer">Fermer</span>
          </span>
        </button>
      </div>

      <div ref={panneau} id="menu" className={styles.panneau} inert={!ouvert}>
        <Cases ref={cases} className={styles.cases} jointes />
        <div>
          <div className={`${styles.masque} ${styles.studio}`}>
            <p data-haut className="mono">
              La carte
            </p>
          </div>
          <div className={`${styles.masque} ${styles.logo}`}>
            <Lien href="/" data-haut="">
              Pamplemousse
            </Lien>
          </div>
        </div>

        <nav aria-label="Menu principal" className={styles.liens}>
          {LIENS.map(({ nom, href, couleur }, i) => (
            <Feutre key={href} couleur={couleur} actif={reactifs > i}>
              <Lien href={href} className="titre" data-lien="">
                {nom}
              </Lien>
            </Feutre>
          ))}
        </nav>

        <div className={styles.bas}>
          <div className={styles.masque}>
            <p data-pied className="mono">
              Servi bien frais
            </p>
          </div>
          <div className={styles.sociaux}>
            {SOCIAUX.map((nom, i) => (
              <div key={nom} className={sociauxPrets ? "" : styles.masque}>
                <div data-social>
                  <Feutre couleur={LIENS[i].couleur} passages={2} duree={0.3} actif={sociauxPrets}>
                    <a href={PORTFOLIO_URL || undefined} target="_blank" rel="noreferrer">
                      {nom}
                    </a>
                  </Feutre>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
