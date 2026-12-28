export const FICHE = "/projets/pschitt-rose";

const projet = (titre, etiquettes, description, couleur, bouton = "Voir l’étude type") => ({
  titre,
  etiquettes,
  description,
  couleur: `var(--${couleur})`,
  bouton,
});

export const PROJETS = [
  projet(
    "Pschitt Rosé",
    ["Identité", "Canette", "Campagne"],
    "Un soda au pamplemousse qui pique un peu et ne s’excuse pas.",
    "jaune",
    "Voir le projet",
  ),
  projet(
    "Croûte Folle",
    ["Identité", "Sacs à pain", "Enseigne"],
    "Une boulangerie qui croustille jusque dans son logo. Les miettes sont voulues.",
    "rose",
  ),
  projet(
    "Huile Soleil",
    ["Étiquette", "Bouteille", "Illustration"],
    "Une huile d’olive sans carte postale. On a juste gardé la lumière.",
    "blanc",
  ),
  projet(
    "Piment Doux",
    ["Nom de marque", "Packaging", "Affichage"],
    "Une sauce piquante au nom menteur. L’étiquette prévient, personne ne la lit.",
    "jaune",
  ),
  projet(
    "Glace Minute",
    ["Identité", "Pots", "Animation"],
    "Des glaces à manger vite. Toute la marque fond, lettre après lettre.",
    "rose",
  ),
  projet(
    "Café Matinal",
    ["Identité", "Paquets", "Site web"],
    "Un café pour ceux qui ne parlent pas le matin. Le paquet non plus.",
    "blanc",
  ),
  projet(
    "Miel Têtu",
    ["Étiquette", "Illustration", "Coffret"],
    "Un miel qui colle et une abeille qui boude. On n’a rien adouci.",
    "jaune",
  ),
  projet(
    "Thé Dimanche",
    ["Identité", "Bouteille", "Campagne"],
    "Un thé glacé qui refuse le lundi. Couleurs lentes, aucune urgence.",
    "blanc",
  ),
  projet(
    "Pâte Molle",
    ["Nom de marque", "Papier", "Boutique"],
    "Une fromagerie qui assume l’odeur. Aucune vache souriante à signaler.",
    "rose",
  ),
  projet(
    "Tomate Club",
    ["Identité", "Conserves", "Collection"],
    "Des conserves à collectionner. L’ouvre-boîte sert de carte de membre.",
    "blanc",
  ),
];
