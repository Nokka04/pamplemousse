"use client";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { apparaitre } from "@/lib/texte";
import SousTitre from "../SousTitre";
import useAnimation from "../useAnimation";
import styles from "./Arc.module.css";

const PHOTOS = [1, 2, 3, 4];
const ECART = 0.45;
const BASCULE = 0.65;

// Les photos roulent sur un grand cercle dont le sommet est au centre de l'écran.
// À partir de 65 %, la première quitte le cercle et s'ouvre en plein écran.
function placer(photos, avancement) {
  const petit = window.innerWidth < 1000;
  const cote = petit ? 320 : 500;
  const rayon = petit ? 800 : 1250;
  const suite = Math.max(0, (avancement - BASCULE) / (1 - BASCULE));
  const tour = 1.5 - (Math.min(avancement, BASCULE) / BASCULE) * 1.25 - suite * 1.75;

  photos.forEach((photo, i) => {
    const angle = (i === 0 ? Math.max(tour, 0.25) : tour) - i * ECART;
    let x = Math.sin(angle) * rayon;
    let y = (1 - Math.cos(angle)) * rayon;
    let rotation = angle;
    let largeur = cote;
    let hauteur = cote;
    let zoom = 1.15;

    if (i === 0) {
      x *= 1 - suite;
      y *= 1 - suite;
      rotation *= 1 - suite;
      largeur += (window.innerWidth - cote) * suite;
      hauteur += (window.innerHeight - cote) * suite;
      zoom -= 0.15 * suite;
    }

    photo.style.width = `${largeur}px`;
    photo.style.height = `${hauteur}px`;
    photo.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rotation}rad)`;
    photo.firstElementChild.style.transform = `scale(${zoom})`;
  });
}

export default function Arc() {
  const racine = useAnimation((section) => {
    const q = gsap.utils.selector(section);
    const photos = q("[data-photo]");
    const [bloc] = q("[data-bloc]");
    let visible = true;

    const suivre = ({ progress }) => {
      placer(photos, progress);
      if (visible === progress <= 0.5) return;
      visible = !visible;
      gsap.to(bloc, { opacity: visible ? 1 : 0, duration: 0.3, ease: "power1.out", overwrite: true });
    };

    placer(photos, 0);
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${window.innerHeight * 5}`,
      pin: true,
      onUpdate: suivre,
      onRefresh: suivre,
    });

    return apparaitre(bloc, { declencheur: bloc });
  });

  return (
    <div>
      <section ref={racine} className={styles.arc}>
        {PHOTOS.map((n) => (
          <div key={n} className={styles.photo} data-photo>
            <img src={`/work/landscape/${n}.jpg`} alt="" />
          </div>
        ))}
        <div className={styles.fusion}>
          <div className={styles.bloc} data-bloc>
            <SousTitre couleur="#00898c">Côté cuisine</SousTitre>
            <h2 className="titre t3" data-apparait="lettres">
              Avant le propre
            </h2>
            <p className="moyen" data-apparait="lignes">
              Avant la belle étiquette, il y a des échantillons partout, des disputes sur un rouge et
              quelqu’un qui a mangé la maquette.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
