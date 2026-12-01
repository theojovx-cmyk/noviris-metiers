# Grille d'auto-évaluation – R3.12 Mon composant vitrine

Theo Joly · BUT MMI 2 · Parcours A (recherche d'alternance) · Entreprise : noviris

La grille officielle n'était pas dans le sujet : celle-ci reprend point par point les consignes du PDF R3.12.

Niveaux : **Acquis** · **En cours** · **Non fait**

## Consignes du parcours A

| Critère | Niveau | Preuve |
| --- | --- | --- |
| Entreprise choisie et raison notée | Acquis | README, partie « Contexte » |
| Capture de la section existante | Acquis | `docs/captures/avant-*.jpg` (desktop, mobile, en-tête, équipe, contact, bas de page) |
| 3 défauts concrets relevés | Acquis | README : liens et boutons sans nom, focus invisible, chevauchements en responsive. 13 problèmes détaillés dans `rapport.html` |
| Section réintégrée en corrigeant les défauts | Acquis | Section Métiers refaite, puis toute la page d'accueil (`index.html`, `css/`, `js/`) |
| Univers graphique proche de l'original | Acquis | Même fond nuit, typo italique grasse, rose, menthe, dégradé bleu, bandeaux inclinés en contour |
| Comparaison avant / après (Lighthouse ou WAVE) | Acquis | Lighthouse 13.6 mobile : performance 36 → 100, accessibilité 89 → 100 ; axe-core sur l'accordéon : 2 violations sérieuses → 0 |
| Paragraphe « Ce que je proposerais à noviris » | Acquis | README et `rapport.html` |

## Règles à respecter

| Critère | Niveau | Preuve |
| --- | --- | --- |
| Mention « Projet d'étude non officiel – réinterprétation pédagogique » en haut de page | Acquis | Bandeau en tête de `index.html` et de `rapport.html` |
| Pas de logo ni de photo protégée | Acquis | Nom en texte ; initiales à la place des photos ; bulle, icônes, flèches et visuel du showreel dessinés en CSS ; photo floutée dans la capture « avant » de l'équipe |
| Pas de copier-coller du code d'origine | Acquis | Code entièrement réécrit. Les textes de présentation viennent de leur site (c'est leur contenu), avec les coquilles corrigées |
| Pas de framework ni de bibliothèque JS | Acquis | Aucune dépendance, 10 requêtes en tout |

## Compétences techniques

| Critère | Niveau | Preuve |
| --- | --- | --- |
| HTML sémantique | Acquis | `header`, `nav`, `main`, `section`, `footer`, `address`, titres hiérarchisés, vrais boutons et listes |
| CSS responsive, mobile first | Acquis | Base mobile puis `48em` et `64em`, Grid, Flexbox, variables, `clamp()` ; testé de 320 à 1 920 px |
| Interaction JavaScript (DOM) | Acquis | Menu Métiers, menu mobile, accordéon, carrousel, bandeaux avec pause, thème, traduction, panneau d'accessibilité |
| Navigation clavier | Acquis | Tout est atteignable avec Tab, focus visible, Échap ferme les menus, flèches dans l'accordéon |
| Contraste AA | Acquis | Vérifié dans les thèmes sombre et clair (texte secondaire 10,1:1 et 7,5:1, bouton 6,1:1) |
| Attributs ARIA corrects | Acquis | `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-label` ; 0 violation axe-core dans 7 états de la page |
| Test avec un vrai lecteur d'écran | En cours | Pas encore testé avec NVDA ou VoiceOver |
| Performance | Acquis | Lighthouse performance 100, LCP 1,1 s, CLS 0, 288 Kio |
| Cas particuliers | Acquis | Page lisible sans JS, `prefers-reduced-motion`, `forced-colors`, préférences mémorisées |
| Bonus : thème clair / sombre | Acquis | Bouton soleil / lune, choix gardé |
| Bonus : traduction FR / EN | Acquis | Bouton FR / EN, `?lang=en`, attribut `lang` mis à jour |
| Bonus : panneau d'accessibilité | Acquis | Taille du texte, contraste, police lisible, espacement, liens soulignés, animations |

## Livrables

| Livrable | Niveau | Preuve |
| --- | --- | --- |
| Dépôt Git | Acquis | https://github.com/theojovx-cmyk/noviris-metiers |
| Composant en ligne | Acquis | https://theo-joly-noviris.netlify.app |
| README complet (modèle du sujet) | Acquis | Contexte, ce que j'ai fait, avant/après, compétences, pistes d'amélioration |
| Fiche portfolio (5 lignes) | Acquis | `docs/fiche-portfolio.md` |
| Pitch d'1 minute | Acquis | `docs/fiche-portfolio.md` |
| Rapport pour l'entreprise | Acquis | `rapport.html` |

## Bilan

**Ce qui marche le mieux :** l'audit est précis et chiffré, et la nouvelle page garde l'identité de noviris tout en corrigeant ce qui ne marchait pas. Chaque correction se vérifie (clavier, axe-core, Lighthouse).

**Ce qu'il me reste à travailler :** tester avec un lecteur d'écran réel, et alléger les polices.

**Ce que j'en retiens :** une page peut être très belle et pourtant inutilisable pour une partie des visiteurs. La plupart des corrections ne se voient pas à l'écran, mais elles changent tout au clavier, au lecteur d'écran et sur un téléphone en 4G.
