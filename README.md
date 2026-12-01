# Accordéon « Métiers » – noviris (agence de communication, Guadeloupe)

Démo en ligne : https://theo-joly-noviris.netlify.app

> Projet d'étude non officiel – réinterprétation pédagogique. Je ne travaille pas pour noviris et ce site n'est pas le leur. Aucun logo, aucune photo et aucune ligne de leur code ne sont repris.

R3.12 Développement front et intégration, BUT MMI 2, parcours A (recherche d'alternance).

## Contexte

**L'entreprise.** noviris est une agence de communication installée à Baie-Mahault, avec une deuxième agence au Lamentin en Martinique. Elle fait de la stratégie, de la marque, du social media, des campagnes, du SEO, du web et maintenant de l'IA, pour des clients comme Canal+, E.Leclerc ou GBH. Je cherche une alternance en communication numérique, et noviris recrute justement un alternant chef de projet / community manager en Guadeloupe. C'est une agence qui touche à tout ce que je vois en MMI, et son univers graphique (fond sombre, grosse typo italique) est proche de ce que j'aime faire.

**La section choisie.** Sur la page d'accueil, les huit métiers de l'agence sont présentés en accordéon : un grand titre par métier, une flèche, et une phrase qui s'ouvre au clic. C'est la section qui dit ce que fait l'agence, donc celle qui compte le plus pour un prospect.

**Le problème.** Visuellement elle est forte, mais elle ne marche ni au clavier ni avec un lecteur d'écran, et sur téléphone on ne comprend pas qu'on peut l'ouvrir.

**L'objectif.** Garder la même identité, corriger ces trois défauts, et le faire en HTML, CSS et JavaScript natifs, sans aucune dépendance.

## Les 3 défauts relevés

Relevés le 1er décembre 2026 sur https://noviris.com, dans Chrome, en desktop (800 px) et en mobile (375 × 812), avec axe-core 4.10.2 lancé uniquement sur la section.

| Section actuelle, desktop | Section actuelle, mobile |
| --- | --- |
| ![Section Métiers actuelle en desktop](docs/captures/avant-desktop.jpg) | ![Section Métiers actuelle en mobile](docs/captures/avant-mobile.jpg) |

**1. Accessibilité : des liens sans nom et un bouton qui contient un lien.**
Chaque titre est un `div role="button"` dans lequel il y a un lien (la flèche) : 8 contrôles imbriqués. Les flèches sont des liens qui ne contiennent qu'un SVG ou une image avec `alt=""`, donc 16 liens sans nom, dont 8 visibles. Un lecteur d'écran annonce juste « lien », sans dire où il mène. axe-core sort 2 violations de niveau « sérieux » (`link-name` et `nested-interactive`, 16 éléments), et Lighthouse signale « Les liens n'ont pas de nom visible ». Le contenu des panneaux est en plus placé dans 8 balises `<nav>`, alors que ce sont des phrases et pas de la navigation.

**2. Clavier : le focus est invisible.**
Les titres sont atteignables avec Tab mais leur style est `outline: none`, sans rien pour le remplacer. Quand on navigue au clavier, on ne sait pas quel métier est sélectionné (critère WCAG 2.4.7).

**3. Mobile : la section est longue et on ne devine pas qu'elle s'ouvre.**
Sur un écran de 375 × 812, les titres sont centrés et la flèche passe sous chacun : la section fait 1 252 px de haut, soit 1,5 écran pour huit mots. Les descriptions sont cachées et rien n'indique qu'on peut toucher le titre. La seule icône visible est la flèche, et elle envoie vers une autre page.

## Ce que j'ai fait

- **Intégration mobile first** : styles de base pour le téléphone, puis `min-width: 48em` pour passer en trois colonnes (numéro, texte, livrables). Grid et Flexbox, variables CSS pour les couleurs, tailles fluides avec `clamp()`. Testé de 320 à 1 280 px sans débordement horizontal.
- **Structure accessible** (modèle « Accordion » des WAI-ARIA Authoring Practices) : chaque métier est un vrai `<button>` dans un `<h2>`, avec `aria-expanded` et `aria-controls`. Le lien vers la page du métier est sorti du bouton et placé dans le panneau, avec un texte clair (« Voir le métier Web »). Les icônes décoratives sont en `aria-hidden`. Je n'ai pas mis `role="region"` sur les panneaux : avec 8 panneaux ouvrables en même temps, ça ferait trop de repères pour un lecteur d'écran.
- **Focus visible** : contour de 3 px couleur menthe sur tous les éléments focusables (contraste 12,2:1 sur le fond).
- **Mobile** : textes alignés à gauche, numéro au-dessus du titre, et une icône + qui devient × à l'ouverture, pour qu'on comprenne tout de suite que ça se déplie. Toute la ligne est cliquable (96 px de haut). Fermée, la section fait 777 px au lieu de 1 252 px.
- **Contenu** : en plus de la phrase d'origine, chaque métier affiche trois exemples de ce qu'il couvre, repris de leurs pages métiers, et le lien vers la page détaillée. Un bouton « Contactons-nous » termine la section.
- **Interaction JS** (`js/main.js`, une centaine de lignes, aucune librairie) :
  - ouverture et fermeture au clic, au toucher, avec Entrée et Espace ;
  - flèches haut et bas, Début et Fin pour passer d'un métier à l'autre ;
  - bouton « Tout déplier / Tout replier » ;
  - l'adresse garde le métier ouvert (`#web`, `#ia`…) : on peut envoyer un lien qui ouvre directement le bon métier.
- **Animation sans mesure en JS** : le panneau passe de `grid-template-rows: 0fr` à `1fr`. Fermé, il est en `visibility: hidden`, donc ses liens ne sont plus atteignables au clavier.
- **Cas particuliers** : sans JavaScript, tout reste ouvert et lisible. `prefers-reduced-motion` coupe les animations. `forced-colors` garde les contours visibles en mode contraste élevé.
- **Performance** : police Inter variable hébergée avec le site (deux fichiers WOFF2 préchargés) et une police de secours Arial recalée sur les mesures d'Inter, pour que le texte ne bouge pas au chargement (CLS 0). 6 requêtes en tout.
- **Accessibilité mesurée** : navigation clavier complète, contrastes AA vérifiés (texte secondaire 10,1:1, bouton bleu 6,1:1), 0 violation axe-core, Lighthouse accessibilité 100.

## Avant / après

| | Avant (section actuelle) | Après (ma version) |
| --- | --- | --- |
| Desktop | ![Avant, métier ouvert](docs/captures/avant-desktop-ouvert.jpg) | ![Après, métier Web ouvert](docs/captures/apres-desktop-ouvert.jpg) |
| Mobile, métier ouvert | ![Avant, mobile ouvert](docs/captures/avant-mobile-ouvert.jpg) | ![Après, mobile ouvert](docs/captures/apres-mobile-ouvert.jpg) |
| Focus clavier | Aucun repère visible | ![Après, focus visible](docs/captures/apres-focus-clavier.jpg) |

**Scores Lighthouse (mobile)**

Avant, page d'accueil de noviris.com ([rapport PageSpeed Insights du 1er déc. 2026](https://pagespeed.web.dev/analysis/https-noviris-com/xrl1lxwz2aadabfzofryc5?form_factor=mobile)) :

![Scores Lighthouse avant](docs/captures/avant-pagespeed-mobile.jpg)

Après, page du composant ([rapport complet](docs/lighthouse/apres-mobile.html)) :

![Scores Lighthouse après](docs/captures/apres-lighthouse-mobile.png)

| Mesure (Lighthouse 13.6, mobile, 4G lente simulée) | Avant | Après |
| --- | --- | --- |
| Performance | 36 | 100 |
| Accessibilité | 89 | 100 |
| Bonnes pratiques | 96 | 100 |
| SEO | 100 | 60 (voulu, voir plus bas) |
| Largest Contentful Paint | 8,0 s | 0,8 s |
| Cumulative Layout Shift | 0,581 | 0 |
| Poids total | 29 539 Kio | 126 Kio |
| Violations axe-core dans la section | 2 sérieuses (16 éléments) | 0 |

À lire honnêtement :
- L'avant mesure toute la page d'accueil (vidéo, animations, équipe, logos clients), l'après ne mesure que ma section. L'écart de performance montre surtout ce que coûte la page actuelle, pas uniquement l'accordéon.
- L'après a été mesuré en local avec la même version de Lighthouse et les mêmes réglages mobile que PageSpeed Insights.
- Le SEO à 60 vient de la balise `noindex` que j'ai mise exprès : une copie non officielle d'une page de noviris n'a pas à apparaître dans Google à côté de leur vrai site. Sans cette balise, le score SEO est de 100.
- La comparaison la plus juste est la ligne axe-core, faite sur la section seule dans les deux cas.

## Ce que je proposerais à noviris

Votre page Web promet des sites pensés pour la performance et l'accessibilité, et votre offre SEO commence par un audit qui vérifie justement l'accessibilité et les Core Web Vitals. Votre page d'accueil devrait être la première preuve de ces promesses. Je proposerais de commencer par l'accordéon des métiers : donner un nom aux 16 liens flèches, remettre un focus visible et séparer le bouton du lien. C'est l'affaire d'une journée et ça ne change rien au design. Ensuite, s'attaquer au poids de la page : 29,5 Mo sur mobile, un LCP à 8 secondes et une mise en page qui bouge au chargement. Une première piste simple : la vidéo de présentation est en `preload="auto"` alors qu'elle ne démarre qu'au clic, donc le navigateur peut la télécharger dès l'arrivée sur la page ; en `preload="none"` avec une image d'aperçu, elle ne serait chargée que si on la lance. Ce sont des corrections qui se voient peu, mais qui comptent pour un prospect sur téléphone en 4G et pour le référencement. C'est le genre de chantier, entre le web, le contenu et la stratégie, que j'aimerais suivre chez vous en alternance.

## Compétences mobilisées

HTML sémantique, CSS responsive mobile first (Grid, Flexbox, variables, `clamp()`, media queries de préférences), JavaScript DOM (événements, ARIA, History API), accessibilité (WCAG 2.2 AA, modèle d'accordéon WAI-ARIA, tests clavier et axe-core), performance (Lighthouse, polices WOFF2, cache Netlify), audit d'un site existant, Git, déploiement Netlify.

## Pistes d'amélioration

1. Tester avec de vrais lecteurs d'écran (NVDA sous Windows, VoiceOver sur iPhone). Pour l'instant j'ai testé au clavier et avec axe-core, ce qui ne remplace pas un test humain.
2. Utiliser `hidden="until-found"` sur les panneaux fermés, pour que la recherche du navigateur (Ctrl + F) trouve aussi le texte caché et ouvre le bon métier.
3. Réduire les polices : les deux fichiers Inter font 98 Ko sur 126 Ko. Un sous-ensemble limité aux caractères utilisés réduirait nettement ce poids. Et préparer une version prête à intégrer dans leur site actuel (construit à partir de Webflow), sous forme d'un bloc HTML et d'un fichier CSS préfixé pour ne pas entrer en conflit avec leurs styles.

## Structure du dépôt

```
index.html          la page du composant
css/style.css       styles, mobile first
js/main.js          interaction de l'accordéon
fonts/              Inter variable (licence SIL OFL, voir fonts/OFL.txt)
img/favicon.svg     icône du site
docs/captures/      captures avant / après + visuel portfolio
docs/lighthouse/    rapports Lighthouse complets
docs/fiche-portfolio.md   fiche portfolio, pitch, texte LinkedIn
docs/auto-evaluation.md   grille d'auto-évaluation remplie
netlify.toml        réglages de cache pour Netlify
```

Réalisé par Theo Joly, BUT MMI 2, IUT de la Guadeloupe – [portfolio](https://theo-jolyportfolio.netlify.app/)
