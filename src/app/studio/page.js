import Etiquettes from "@/components/studio/Etiquettes";
import Ouverture from "@/components/studio/Ouverture";
import Presentation from "@/components/studio/Presentation";
import Recette from "@/components/studio/Recette";
import Serpent from "@/components/studio/Serpent";

export const metadata = {
  title: "Studio",
  description: "Pamplemousse, studio de branding food et boissons. Projet concept, marque fictive.",
};

export default function Studio() {
  return (
    <>
      <Ouverture />
      <Presentation />
      <Serpent />
      <Recette />
      <Etiquettes />
    </>
  );
}
