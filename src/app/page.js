import Arc from "@/components/accueil/Arc";
import Cartes from "@/components/accueil/Cartes";
import Galerie from "@/components/accueil/Galerie";
import Ouverture from "@/components/accueil/Ouverture";
import AppelContact from "@/components/AppelContact";

export default function Accueil() {
  return (
    <>
      <Ouverture />
      <Galerie />
      <Cartes />
      <Arc />
      <AppelContact />
    </>
  );
}
