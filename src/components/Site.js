"use client";

import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Cases from "./Cases";
import Menu from "./Menu";
import Pied from "./Pied";
import styles from "./Site.module.css";

// Sous ce seuil la page défile dans un conteneur, au-dessus c'est la fenêtre.
const PETIT_ECRAN = "(max-width: 1000px), (pointer: coarse)";
const TOUCHES = [" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];

const Contexte = createContext(null);
export const useSite = () => useContext(Contexte);

export default function Site({ children }) {
  const chemin = usePathname();
  const routeur = useRouter();
  const [mobile, setMobile] = useState(false);
  const [defilement, setDefilement] = useState(null);

  const boite = useRef(null);
  const contenu = useRef(null);
  const cases = useRef(null);
  const menu = useRef(null);
  const occupe = useRef(false);
  const parMenu = useRef(false);
  const premier = useRef(true);
  const accueilVu = useRef(false);
  const carrouselVu = useRef(false);

  useLayoutEffect(() => {
    const requete = window.matchMedia(PETIT_ECRAN);
    const suivre = () => setMobile(requete.matches);
    suivre();
    requete.addEventListener("change", suivre);
    return () => requete.removeEventListener("change", suivre);
  }, []);

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    const reglages = mobile
      ? { wrapper: boite.current, content: contenu.current, duration: 0.8, touchMultiplier: 1.5 }
      : { duration: 1.2, touchMultiplier: 2 };
    const lenis = new Lenis({ ...reglages, syncTouch: true });
    const avancer = (temps) => lenis.raf(temps * 1000);

    ScrollTrigger.defaults({
      scroller: mobile ? boite.current : window,
      pinType: mobile ? "transform" : "fixed",
    });
    ScrollTrigger.config({ ignoreMobileResize: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(avancer);

    // Le clavier fait défiler sans passer par Lenis : on le retient aussi.
    const retenir = (evenement) => {
      if (!lenis.isStopped || !TOUCHES.includes(evenement.key)) return;
      if (!evenement.target.closest?.("a, button")) evenement.preventDefault();
    };
    window.addEventListener("keydown", retenir);

    setDefilement({ lenis, mobile });
    return () => {
      window.removeEventListener("keydown", retenir);
      gsap.ticker.remove(avancer);
      lenis.destroy();
      setDefilement(null);
    };
  }, [mobile]);

  const pret = defilement?.mobile === mobile ? defilement : null;

  const remonter = () => {
    boite.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
    defilement?.lenis.scrollTo(0, { immediate: true, force: true });
  };

  // Nouvelle page affichée : on repart du haut et on découvre l'écran.
  useLayoutEffect(() => {
    if (premier.current) return;
    remonter();
    if (!occupe.current) return;
    const finir = () => {
      occupe.current = false;
      document.documentElement.classList.remove("occupe");
    };
    if (parMenu.current) menu.current.decouvrir().then(finir);
    else cases.current.ouvrir(0.1).then(finir);
  }, [chemin]);

  useEffect(() => {
    premier.current = false;
    const image = requestAnimationFrame(() => ScrollTrigger.refresh());
    const plusTard = setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => {
      cancelAnimationFrame(image);
      clearTimeout(plusTard);
    };
  }, [chemin, pret]);

  const valeur = useMemo(
    () => ({
      defilement: pret,
      barre: menu,
      accueilVu,
      carrouselVu,
      async aller(adresse) {
        if (occupe.current) return;
        const menuOuvert = menu.current.ouvert();
        if (adresse === chemin) {
          if (menuOuvert) menu.current.fermer();
          return;
        }
        occupe.current = true;
        parMenu.current = menuOuvert;
        document.documentElement.classList.add("occupe");
        if (menuOuvert) menu.current.fermer(true);
        else await cases.current.fermer();
        remonter();
        routeur.push(adresse, { scroll: false });
      },
    }),
    [chemin, pret, routeur],
  );

  return (
    <Contexte.Provider value={valeur}>
      <Menu ref={menu} contenu={contenu} chemin={chemin} />
      <div ref={boite} className={styles.boite}>
        <div ref={contenu} className={styles.contenu} key={mobile ? "mobile" : "bureau"}>
          <main>{children}</main>
          {chemin !== "/projets" && <Pied key={chemin} />}
        </div>
      </div>
      <Cases ref={cases} className={styles.transition} />
    </Contexte.Provider>
  );
}
