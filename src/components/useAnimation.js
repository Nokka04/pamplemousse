"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useSite } from "./Site";

// Lance `animer(racine, defilement)` une fois le défilement prêt, et défait tout au départ.
// `animer` peut renvoyer une fonction de nettoyage.
export default function useAnimation(animer) {
  const { defilement } = useSite();
  const racine = useRef(null);

  useLayoutEffect(() => {
    if (!defilement) return;
    let nettoyer;
    const contexte = gsap.context(() => {
      nettoyer = animer(racine.current, defilement);
    }, racine);
    return () => {
      nettoyer?.();
      contexte.revert();
    };
  }, [defilement]);

  return racine;
}
