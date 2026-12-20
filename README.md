# CartoDrone

**Du ciel aux racines : cartographier, comprendre, cultiver.**

CartoDrone est un site web statique qui relie la cartographie par drone, l'étude du sol (fosse pédologique, analyses physico-chimiques) et un outil de recommandation de cultures, pour rendre la pédologie concrète et accessible aux apprenants comme aux agriculteurs.

## Liens du projet

- **Site en ligne (GitHub Pages)** : https://emmanuel225-star.github.io/cartodrone/
- **Dépôt GitHub** : https://github.com/emmanuel225-star/cartodrone
- **Maquette Figma** : https://www.figma.com/design/Kf3tzOR1sLXuYtHxfMxGIk/CartoDrone?node-id=0-1&t=VcpP6kWeJMrxHzMC-1

## Documentation

- [Documentation technique](docs/documentation-technique.md) : le développement et les fonctionnalités
- [Rapport de la fosse pédologique](docs/rapport-fosse.md) : l'activité sur la parcelle et l'analyse du sol
- [Rapport de cartographie](docs/rapport-cartographie.md) : la cartographie réalisée avec les données du drone

## Pages du site

| Page | Contenu |
| --- | --- |
| `index.html` | Accueil : le projet et son intérêt |
| `pages/cartographie.html` | La cartographie par drone et GPS |
| `pages/fosse.html` | La réalisation de la fosse pédologique |
| `pages/analyses.html` | Les analyses physico-chimiques du sol |
| `pages/recommandation.html` | L'outil de recommandation de cultures |
| `pages/a-propos.html` | Le projet, le contexte, les crédits |
| `pages/contact.html` | Le formulaire de contact |

## Fonctionnalités

- Site de plusieurs pages avec navigation, menu mobile (bouton hamburger) et design responsive (téléphone, tablette, ordinateur).
- **Outil de recommandation** : l'utilisateur choisit une culture, l'outil indique si elle est compatible avec le sol (pH, matière organique, texture) et calcule les apports à prévoir en azote, phosphore et potassium, en kg/ha.
- Les besoins des cultures sont stockés dans un tableau (`js/donnees.js`), sans base de données.
- Formulaire de contact interactif avec validation des champs.
- Accessibilité : navigation au clavier, `alt` sur les images, `<label>` sur les champs.

> **Note sur les données** : les besoins des cultures sont en cours de vérification (champ `aVerifier` et `source` dans `js/donnees.js`). Tant qu'une culture est marquée « à vérifier », son résultat est indicatif et ne remplace pas l'avis d'un agronome.

## Technologies

HTML5 sémantique, CSS3 et JavaScript, sans framework ni bibliothèque.

## Structure du dépôt

```
cartodrone/
├── index.html
├── pages/          ← les autres pages du site
├── css/style.css   ← une feuille de style pour toutes les pages
├── js/
│   ├── script.js   ← un script pour toutes les pages
│   └── donnees.js  ← analyse du sol et besoins des cultures
├── images/
├── videos/
└── docs/           ← documentation technique et rapports
```

## Lancer le site en local

1. Cloner le dépôt : `git clone https://github.com/emmanuel225-star/cartodrone.git`
2. Ouvrir le dossier dans VS Code.
3. Clic droit sur `index.html`, puis **Open with Live Server**.

## Auteur

**Emmanuel Touré**, projet individuel réalisé dans le cadre du Brief 3, décembre 2026.