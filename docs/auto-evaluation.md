# Grille d'auto-évaluation – R3.12 Mon composant vitrine

Theo Joly · BUT MMI 2 · Parcours A (recherche d'alternance) · Entreprise : noviris

La grille officielle n'était pas dans le sujet : celle-ci reprend point par point les consignes du PDF R3.12.

Niveaux : **Acquis** · **En cours** · **Non fait**

## Consignes du parcours A

| Critère | Niveau | Preuve |
| --- | --- | --- |
| Entreprise choisie et raison notée | Acquis | README, partie « Contexte » |
| Capture de la section existante | Acquis | `docs/captures/avant-*.jpg` (desktop, mobile, métier ouvert) |
| 3 défauts concrets relevés | Acquis | README : liens sans nom et contrôles imbriqués, focus invisible, section trop longue et peu claire sur mobile. Chaque défaut est chiffré. |
| Section réintégrée en corrigeant les 3 défauts | Acquis | `index.html`, `css/style.css`, `js/main.js` |
| Univers graphique proche de l'original | Acquis | Même fond, typo italique grasse, point en dégradé, bouton bleu en pilule |
| Comparaison avant / après (Lighthouse ou WAVE) | Acquis | Lighthouse 13.6 mobile : accessibilité 89 → 100 ; axe-core sur la section : 2 violations sérieuses → 0 |
| Paragraphe « Ce que je proposerais à noviris » | Acquis | README, partie dédiée |

## Règles à respecter

| Critère | Niveau | Preuve |
| --- | --- | --- |
| Mention « Projet d'étude non officiel – réinterprétation pédagogique » en haut de page | Acquis | Bandeau en tête de `index.html`, visible avant tout le reste |
| Pas de logo ni de photo protégée | Acquis | Nom de l'agence en texte simple ; point, icônes et flèches dessinés en CSS ; police Inter sous licence libre |
| Pas de copier-coller du code d'origine | Acquis | Code entièrement réécrit. Seules les 8 phrases de description viennent de leur site, puisque c'est leur contenu. |
| Pas de framework ni de bibliothèque JS | Acquis | Aucune dépendance, 6 requêtes en tout |

## Compétences techniques

| Critère | Niveau | Preuve |
| --- | --- | --- |
| HTML sémantique | Acquis | `section`, `h1`/`h2`, `button`, listes, `header`/`main`/`footer` |
| CSS responsive, mobile first | Acquis | Base mobile puis `min-width: 48em`, Grid, Flexbox, variables, `clamp()` ; testé de 320 à 1 280 px |
| Interaction JavaScript (DOM) | Acquis | Ouverture/fermeture, flèches du clavier, « Tout déplier », lien direct par `#métier` |
| Navigation clavier | Acquis | Ordre de tabulation logique, focus visible, Entrée/Espace, flèches haut/bas, Début/Fin |
| Contraste AA | Acquis | Texte 19:1, texte secondaire 10,1:1, bouton 6,1:1, focus 12,2:1 |
| Attributs ARIA corrects | Acquis | `aria-expanded`, `aria-controls`, icônes en `aria-hidden` ; 0 violation axe-core |
| Test avec un vrai lecteur d'écran | En cours | Pas encore testé avec NVDA ou VoiceOver |
| Performance | Acquis | Lighthouse performance 100, LCP 0,8 s, CLS 0, 126 Kio au total |
| Cas particuliers (sans JS, animations réduites, contraste élevé) | Acquis | Panneaux ouverts sans JS, `prefers-reduced-motion`, `forced-colors` |

## Livrables

| Livrable | Niveau | Preuve |
| --- | --- | --- |
| Dépôt Git | Acquis | https://github.com/theojovx-cmyk/noviris-metiers |
| Composant en ligne | Acquis | https://theo-joly-noviris.netlify.app |
| README complet (modèle du sujet) | Acquis | Contexte, ce que j'ai fait, avant/après, compétences, pistes d'amélioration |
| Fiche portfolio (5 lignes) | Acquis | `docs/fiche-portfolio.md` |
| Pitch d'1 minute | Acquis | `docs/fiche-portfolio.md` |

## Bilan

**Ce qui marche le mieux :** l'audit est précis et chiffré, et les corrections se vérifient (clavier, axe-core, Lighthouse). Le composant garde l'identité de noviris tout en étant plus clair sur téléphone.

**Ce qu'il me reste à travailler :** tester avec un lecteur d'écran réel, et alléger les polices (98 Ko sur 126 Ko).

**Ce que j'en retiens :** un composant peut être très beau et inutilisable pour une partie des visiteurs. La plupart des corrections ne se voient pas à l'écran, mais elles changent tout au clavier et au lecteur d'écran.
