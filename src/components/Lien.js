"use client";

import Link from "next/link";
import { useSite } from "./Site";

// Lien interne : passe par la transition du site.
export default function Lien({ href, ...reste }) {
  const { aller } = useSite();

  const suivre = (evenement) => {
    const { metaKey, ctrlKey, shiftKey, altKey } = evenement;
    if (metaKey || ctrlKey || shiftKey || altKey) return;
    evenement.preventDefault();
    aller(href);
  };

  return <Link href={href} onClick={suivre} {...reste} />;
}
