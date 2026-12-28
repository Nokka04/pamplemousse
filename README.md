# Pamplemousse

Site d'un studio de marque fictif, spécialisé dans ce qui se mange et ce qui se boit. Projet de portfolio d'Alioune Cisse.

L'interface et les animations sont adaptées d'un modèle existant. Le code a été entièrement réécrit. La marque, les projets et les clients présentés sont fictifs. Adaptation : Alioune Cisse. Images générées par IA.

## Lancer le site

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:3000. Pour la version de production :

```bash
npm run build
npm start
```

## Pages

| Adresse | Contenu |
| --- | --- |
| `/` | Préchargement, bandeau défilant, galerie en perspective, cartes à lancer |
| `/studio` | Présentation, tracé qui serpente au défilement, méthode, étiquettes |
| `/projets` | Carrousel plein écran en deux moitiés (molette, doigt ou clavier) |
| `/projets/pschitt-rose` | Fiche d'un projet |
| `/contact` | Carte qui se retourne, coordonnées |

## Organisation

- `src/app` : les pages, la mise en page commune et les styles globaux
- `src/components` : un dossier par page, et à la racine ce qui est partagé (menu, transition, pied de page, boutons)
- `src/lib/texte.js` : apparition des titres lettre par lettre et des paragraphes ligne par ligne
- `src/lib/horloge.js` : boucle à 60 pas par seconde, pour que les mouvements gardent la même vitesse sur tous les écrans
- `src/lib/projets.js` : les projets du carrousel
- `src/lib/credit.js` : nom et adresse du portfolio, à compléter ici

## Outils

Next.js, React, GSAP, Lenis et rough-notation.

## Polices

- Strata, licence SIL Open Font License 1.1 (`public/fonts/strata/LICENCE.txt`)
- Inconsolata, licence SIL Open Font License 1.1 (`public/fonts/inconsolata/OFL.txt`)
