import AppelContact from "@/components/AppelContact";
import Comptoir from "@/components/contact/Comptoir";

export const metadata = {
  title: "Contact",
  description:
    "Parlez-nous de votre marque food ou boisson. Projet concept, marque fictive.",
};

export default function Contact() {
  return (
    <>
      <Comptoir />
      <AppelContact href="mailto:bonjour@pamplemousse.example" />
    </>
  );
}
