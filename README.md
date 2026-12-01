# Refonte de la page d'accueil – noviris (agence de communication, Guadeloupe)

Démo en ligne : https://theo-joly-noviris.netlify.app
Rapport d'amélioration pour noviris : https://theo-joly-noviris.netlify.app/rapport.html

> Projet d'étude non officiel – réinterprétation pédagogique. Je ne travaille pas pour noviris et ce site n'est pas le leur. Aucun logo, aucune photo et aucune ligne de leur code ne sont repris.

R3.12 Développement front et intégration, BUT MMI 2, parcours A (recherche d'alternance).

## Contexte

**L'entreprise.** noviris est une agence de communication installée à Baie-Mahault, avec une deuxième agence au Lamentin en Martinique. Elle fait de la stratégie, de la marque, du social media, des campagnes, du SEO, du web et maintenant de l'IA, pour des clients comme Canal+, E.Leclerc ou GBH. Je cherche une alternance en communication numérique, et noviris recrute justement un alternant chef de projet / community manager en Guadeloupe. C'est une agence qui touche à tout ce que je vois en MMI, et son univers graphique (fond sombre, grosse typo italique) est proche de ce que j'aime faire.

**Ce que j'ai refait.** Le sujet demande une section. Je suis parti de la section « Métiers » (l'accordéon des huit expertises), puis j'ai refait toute la page d'accueil autour : en-tête et menu Métiers, accueil, showreel, équipe, clients, contact et pied de page.

**La règle que je me suis fixée.** Garder tout ce qui est beau et qui marche (la direction artistique de noviris), et corriger tout ce qui est cassé, mal affiché ou non responsive.

**L'objectif.** Montrer à noviris une version de leur page plus accessible, plus rapide et plus claire sur mobile, faite en HTML, CSS et JavaScript natifs, sans aucune dépendance.

## Les 3 défauts principaux relevés

Relevés le 1er décembre 2026 sur https://noviris.com, dans Chrome, en desktop et en mobile (375 × 812), avec axe-core 4.10.2 et PageSpeed Insights. La liste complète (13 problèmes) est dans le [rapport](rapport.html).

| Section Métiers actuelle, desktop | Section Métiers actuelle, mobile |
| --- | --- |
| ![Section Métiers actuelle en desktop](docs/captures/avant-desktop.jpg) | ![Section Métiers actuelle en mobile](docs/captures/avant-mobile.jpg) |

**1. Accessibilité : des liens sans nom et des boutons qui n'en sont pas.**
Dans l'accordéon, chaque titre est un `div role="button"` qui contient un lien : 8 contrôles imbriqués. Les flèches sont des liens qui ne contiennent qu'un SVG ou une image avec `alt=""`, soit 16 liens sans nom : un lecteur d'écran annonce juste « lien ». axe-core sort 2 violations « sérieuses » (`link-name` et `nested-interactive`). Le même problème touche l'en-tête : le déclencheur du menu « Métiers » et le bouton menu mobile sont des `div` impossibles à atteindre au clavier, et le logo est un lien sans nom.

**2. Clavier : le focus est invisible.**
Les éléments cliquables ont `outline: none`, sans rien pour le remplacer. Quand on navigue au clavier, on ne sait pas où on est (critère WCAG 2.4.7).

**3. Responsive et affichage : des éléments qui se chevauchent.**
Vers 800 px de large, le logo passe par-dessus « L'agence » et le menu est coupé ([capture](docs/captures/avant-menu-800px.jpg)). L'en-tête est transparent : au défilement, les titres passent sous le logo ([capture](docs/captures/avant-header-superpose.jpg)). Sur mobile, les métiers font 1 252 px de haut (1,5 écran) et rien n'indique qu'on peut les ouvrir.

## Ce que j'ai fait

- **Intégration mobile first** : styles de base pour le téléphone, puis `min-width: 48em` et `64em` pour la tablette et l'ordinateur. Grid, Flexbox, variables CSS, tailles fluides avec `clamp()`. Testé de 320 à 1 920 px sans débordement horizontal.
- **Direction artistique conservée** : fond nuit `#0b0e1d`, Inter italique très grasse pour les titres, le rose du « pari », le menthe et le dégradé bleu, les bandeaux inclinés qui défilent, la police large pour les clients (Archivo, proche de leur Sequel). Le nom est écrit en texte, pas avec le logo.
- **En-tête et menu Métiers refaits** : en-tête collant avec un fond flouté (le texte ne passe plus dessous). Le menu Métiers est un vrai bouton (`aria-expanded`) qui ouvre un panneau avec les 8 métiers et une ligne de description chacun. Il s'ouvre au clic, au clavier et au survol, Échap le referme, et chaque lien ouvre directement le bon métier dans la page. Sous 1 024 px, un vrai bouton menu ouvre un panneau plein écran.
- **Accordéon des métiers** (modèle WAI-ARIA) : un `<button>` dans un titre, avec `aria-expanded` et `aria-controls`, et un lien séparé au texte clair. Icône + / ×, toute la ligne est cliquable. Animation avec `grid-template-rows`, sans mesure en JS. Navigation avec les flèches, Début et Fin, bouton « Tout déplier », et adresse partageable (`#web` ouvre le métier Web).
- **Équipe** : carrousel en `scroll-snap` (doigt, souris, clavier), boutons précédent/suivant nommés et grisés aux extrémités. Les photos sont remplacées par des initiales sur dégradé : je n'ai pas les droits sur les vraies.
- **Clients** : les bandeaux inclinés en texte contour sont gardés, avec un bouton pause (ils démarrent à l'arrêt si l'appareil demande moins d'animations). Liste des clients terminée proprement (plus de « GUYANE AUTO... »).
- **Contact** : même mise en scène (« On fait quoi pour vous ? On s'en parle ! »), mais deux boutons clairs au lieu d'un lien WhatsApp sans nom. La bulle est dessinée en CSS, pas avec le logo WhatsApp.
- **Contenu** : coquilles corrigées (« misé », « Référencement », « Administrative », espace avant « ? »), typographie française, phrase sur la team gardée une seule fois.
- **Performance** : plus d'écran blanc d'introduction, vidéo chargée seulement au clic, polices WOFF2 hébergées avec le site et police de secours recalée (aucun décalage au chargement), 10 requêtes en tout.

**Ajouts demandés :**
- **Panneau d'accessibilité** (le bonhomme en bas à gauche) : taille du texte (A, A+, A++), contraste renforcé, police très lisible (Atkinson Hyperlegible), texte espacé (WCAG 1.4.12), liens soulignés, arrêt des animations. Les choix sont gardés pour la visite suivante. La page reste accessible sans ce panneau : il sert au confort.
- **Thème clair / sombre** : le sombre est celui de noviris ; le clair garde les mêmes repères, avec des couleurs recalculées pour rester au-dessus de 4,5:1.
- **Traduction français / anglais** : bouton FR / EN, toute la page est traduite sans rechargement, et `?lang=en` dans l'adresse ouvre directement la version anglaise. Le français est dans le HTML, l'anglais dans `js/i18n.js`.
- **Rapport pour noviris** ([rapport.html](rapport.html)) : la liste des problèmes et des corrections, les captures avant / après et ma proposition, pour présenter le travail au chef d'entreprise.

**Accessibilité mesurée** : navigation complète au clavier, contrastes AA vérifiés dans les deux thèmes, 0 violation axe-core (sombre, clair, anglais, contraste renforcé, menus ouverts, mobile), Lighthouse accessibilité 100.

## Avant / après

| | Avant (noviris.com) | Après (ma version) |
| --- | --- | --- |
| En-tête à 800 px | ![Avant : menu qui se chevauche](docs/captures/avant-menu-800px.jpg) | ![Après : bouton menu](docs/captures/apres-menu-800px.jpg) |
| Accueil mobile | ![Avant : écran blanc](docs/captures/avant-intro-blanche.jpg) | ![Après : contenu direct](docs/captures/apres-mobile.jpg) |
| Métiers mobile | ![Avant : métiers sur mobile](docs/captures/avant-mobile.jpg) | ![Après : métier ouvert](docs/captures/apres-mobile-ouvert.jpg) |
| Menu Métiers | Ne s'ouvre pas au clavier | ![Après : menu Métiers](docs/captures/apres-menu-metiers.jpg) |
| Focus clavier | Aucun repère visible | ![Après : focus visible](docs/captures/apres-focus-clavier.jpg) |
| Contact | ![Avant : contact](docs/captures/avant-contact.jpg) | ![Après : contact](docs/captures/apres-contact.jpg) |

Ajouts : [panneau d'accessibilité](docs/captures/apres-accessibilite.jpg) · [thème clair](docs/captures/apres-theme-clair.jpg) · [version anglaise](docs/captures/apres-anglais.jpg)

**Scores Lighthouse (mobile)**

Avant, page d'accueil de noviris.com ([rapport PageSpeed Insights du 1er déc. 2026](https://pagespeed.web.dev/analysis/https-noviris-com/xrl1lxwz2aadabfzofryc5?form_factor=mobile)) :

![Scores Lighthouse avant](docs/captures/avant-pagespeed-mobile.jpg)

Après, ma page d'accueil ([rapport complet](docs/lighthouse/apres-mobile.html)) :

![Scores Lighthouse après](docs/captures/apres-lighthouse-mobile.png)

| Mesure (Lighthouse 13.6, mobile, 4G lente simulée) | Avant | Après |
| --- | --- | --- |
| Performance | 36 | 100 |
| Accessibilité | 89 | 100 |
| Bonnes pratiques | 96 | 100 |
| SEO | 100 | 60 (voulu, voir plus bas) |
| Largest Contentful Paint | 8,0 s | 1,1 s |
| Cumulative Layout Shift | 0,581 | 0 |
| Poids total | 29 539 Kio | 288 Kio |
| Violations axe-core (accordéon) | 2 sérieuses (16 éléments) | 0 |

À lire honnêtement :
- Les deux mesures portent maintenant sur la même chose, la page d'accueil entière. Mais ma version n'a ni la vidéo, ni les photos, ni les outils de suivi du vrai site : une partie de l'écart vient de là.
- L'après a été mesuré en local avec la même version de Lighthouse et les mêmes réglages mobile que PageSpeed Insights.
- Le SEO à 60 vient de la balise `noindex` que j'ai mise exprès : une copie non officielle de la page de noviris n'a pas à apparaître dans Google à côté de leur vrai site. Sans cette balise, le score SEO est de 100.

## Ce que je proposerais à noviris

Votre page Web promet des sites pensés pour la performance et l'accessibilité, et votre offre SEO commence par un audit qui vérifie justement l'accessibilité et les Core Web Vitals. Votre page d'accueil devrait être la première preuve de ces promesses. Je proposerais d'avancer en trois temps. D'abord les corrections qui ne se voient pas : les liens et boutons sans nom, le focus au clavier, le menu Métiers et le bouton menu mobile. Ensuite l'affichage : l'en-tête sur tablette, l'écran d'introduction supprimé et la vidéo de présentation chargée seulement au clic (elle est aujourd'hui en `preload="auto"`), ce qui ferait passer l'affichage mobile de 8 secondes à environ une seconde. Enfin les ajouts : la version anglaise pour la Caraïbe anglophone, le thème clair et le panneau d'accessibilité. C'est le genre de chantier, entre le web, le contenu et la stratégie, que j'aimerais suivre chez vous en alternance.

## Compétences mobilisées

HTML sémantique, CSS responsive mobile first (Grid, Flexbox, variables, `clamp()`, thèmes, media queries de préférences), JavaScript DOM (événements, ARIA, `localStorage`, History API, traduction), accessibilité (WCAG 2.2 AA, modèles WAI-ARIA accordéon et menu, tests clavier et axe-core), performance (Lighthouse, polices WOFF2, cache Netlify), audit d'un site existant, rédaction, Git, déploiement Netlify.

## Pistes d'amélioration

1. Tester avec de vrais lecteurs d'écran (NVDA sous Windows, VoiceOver sur iPhone). J'ai testé au clavier et avec axe-core, ce qui ne remplace pas un test humain.
2. Traduire aussi le rapport et les pages métiers, et proposer `hreflang` le jour où la version anglaise est officielle.
3. Réduire les polices (Inter et Archivo font l'essentiel des 288 Kio) avec des sous-ensembles limités aux caractères utilisés, et préparer une version prête à intégrer dans leur site actuel, construit à partir de Webflow.

## Structure du dépôt

```
index.html            la page d'accueil refaite
rapport.html          le rapport d'amélioration pour noviris
css/style.css         styles, mobile first, thèmes et options d'accessibilité
js/prefs.js           préférences mémorisées, appliquées avant l'affichage
js/i18n.js            traduction français / anglais
js/a11y.js            panneau d'accessibilité
js/main.js            thème, navigation, accordéon, carrousel, bandeaux
fonts/                Inter, Archivo, Atkinson Hyperlegible (licence SIL OFL)
img/favicon.svg       icône du site
docs/captures/        captures avant / après et visuel portfolio
docs/lighthouse/      rapports Lighthouse complets
docs/fiche-portfolio.md   fiche portfolio, pitch, texte LinkedIn
docs/auto-evaluation.md   grille d'auto-évaluation remplie
netlify.toml          réglages de cache pour Netlify
```

Réalisé par Theo Joly, BUT MMI 2, IUT de la Guadeloupe – [portfolio](https://theo-jolyportfolio.netlify.app/)
