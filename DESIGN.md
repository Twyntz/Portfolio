# DESIGN.md · Portfolio de Téo Ulgen

Direction choisie par Téo le 07/12/2026 : **C · Éditorial**.
Ce fichier est la direction visuelle du site. anti-slop filtre le résultat, il ne décide pas du style : c'est ce fichier qui décide.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

> Design Read : portfolio de développeur pour des recruteurs, des ESN et des équipes techniques (Strasbourg, frontalier, étranger), dans un langage de magazine imprimé, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## 1. L'idée
Le site se lit comme un **numéro de magazine** consacré à un développeur : une couverture (le hero), un sommaire (les projets numérotés), des articles (les fiches projets), des encadrés (les faits), un colophon (le pied de page).
Pourquoi : un recruteur voit des dizaines de portfolios sombres en dégradé. Une mise en page de presse se reconnaît en une seconde, et elle sert le propos de Téo : expliquer clairement des projets métier, comme un article.

Test d'identité : sans le nom, la page reste reconnaissable par sa couverture typographique, son sommaire numéroté et ses filets noirs.

## 2. Couleurs
| Rôle | Valeur | Raison |
|---|---|---|
| Papier (fond) | `#F4F1EA` | Le support : un papier légèrement chaud, pas un blanc d'écran. |
| Encre (texte, filets) | `#141414` | Le noir d'impression. Contraste 16,3:1 sur le papier. |
| Encre douce (texte secondaire) | `#4A463F` | Légendes, métadonnées. Contraste 8,3:1 sur le papier. |
| Vermillon (accent unique) | `#B42F18` | Le rouge du site actuel, réinterprété en encre d'imprimerie. Contraste 5,5:1 sur le papier, 4,9:1 sur le papier foncé. |
| Papier foncé (encadrés) | `#E9E4D8` | Fond des encadrés et des schémas, pour les détacher sans ombre. |

- **Thème clair fixe**, pas de mode sombre. Raison : le papier est l'identité du site (R-21). Un « papier noir » casserait la métaphore.
- **Le vermillon ne sert qu'à trois choses** : le court filet sous les grands titres, le soulignement des liens au survol, et le numéro de la rubrique en cours. Jamais en fond, jamais sur un bouton plein.
- Aucun dégradé, aucune lueur, aucune ombre portée. La profondeur vient des filets et du papier foncé.

## 3. Typographie
| Usage | Police | Raison |
|---|---|---|
| Titres, couverture | **Playfair Display** (500 à 900) | Contraste fort entre pleins et déliés, typique des titres de presse. Donne la voix « magazine ». |
| Texte courant | **Source Serif 4** (400, 600) | Serif conçu pour l'écran, très lisible en paragraphes, cohérent avec Playfair. |
| Métadonnées | **JetBrains Mono** (400, 500), petite taille | Uniquement pour ce qui est technique et court : numéros de rubrique, stack, dates. Il rappelle que l'auteur est développeur, sans jouer au terminal. |

- Polices **auto-hébergées** (`@fontsource`), aucune requête vers Google.
- Échelle : couverture `clamp(3.5rem, 11vw, 9rem)`, interligne 0.92 ; H2 `clamp(2rem, 5vw, 3.5rem)` ; texte 1.125rem, interligne 1.6 ; métadonnées 0.8125rem.
- Pas de capitales espacées en décoration. Les métadonnées restent en casse normale.
- Largeur de lecture : 62 caractères maximum pour les paragraphes.

## 4. Mise en page
- Grille de 12 colonnes, marges larges. Le texte n'occupe jamais toute la largeur.
- **Filets** : des traits noirs de 1px pleine largeur séparent les rubriques, comme dans un journal. Un filet épais (3px) ouvre le sommaire.
- **Rythme varié** (RHYTHM 3) : chaque rubrique a sa propre composition.
  1. **Couverture** : titre géant sur deux lignes, chapeau à droite, deux liens.
  2. **À la une** : le projet principal (Tlive) en grand, capture réelle + schéma.
  3. **Sommaire** : les autres projets en liste numérotée pleine largeur, pas en cartes.
  4. **Les faits** : trois chiffres réels du CV, en citations typographiques, avec leur contexte.
  5. **Portrait** : petite photo, deux paragraphes, une citation de Téo.
  6. **Parcours** : un tableau sobre (années, poste, lieu).
  7. **Boîte à outils** : la stack en listes groupées, sans logos ni notes.
  8. **Contact** : une grande ligne « Écrire à Téo », puis LinkedIn et GitHub.
- Rayon des angles : 0 partout (c'est de l'imprimé), sauf la photo.
- Pas de cartes à ombre, pas de bento, pas de grille d'icônes.

## 5. Images et schémas
- Photo : celle du site actuel (la même que LinkedIn), validée par Téo. Petite, dans « Portrait ».
- Captures réelles seulement (Tlive, sites e-commerce). Jamais d'illustration générique.
- Quand il n'y a pas de capture, un **schéma de flux** dessiné en SVG, à l'encre sur papier foncé : par exemple photo → règles métier → XML. Il explique le projet, ce n'est pas une décoration.
- Toutes les images ont `width`, `height` et `alt`.

## 6. Mouvement (MOTION 2)
| Mouvement | Raison |
|---|---|
| Les lignes du titre de couverture montent au chargement (une fois) | Créer le point focal de la page. |
| Les filets se tracent de gauche à droite à l'arrivée d'une rubrique | Rythmer la lecture comme on tourne une page. |
| Les étapes d'un schéma apparaissent dans l'ordre | Faire comprendre le flux, étape par étape. |
| Soulignement vermillon des liens au survol | Rendre l'interaction visible. |

- GSAP + ScrollTrigger. Durées 0,4 à 0,8 s, `power3.out`. Pas de rebond, pas de flottement, pas de boucle.
- Sous `prefers-reduced-motion: reduce`, tout s'affiche directement dans son état final.

## 7. Langues
- Français par défaut, anglais via un bouton « FR / EN » dans l'en-tête. Le choix est mémorisé et met à jour `<html lang>`.
- Les deux versions disent la même chose. Rien n'est traduit mot à mot : l'anglais est réécrit pour sonner naturel.

## 8. Écriture
- Phrases courtes, concrètes, à la première personne. Un fait vérifiable vaut mieux qu'un adjectif.
- Interdits : tiret long, « passionné », « innovant », « solution de pointe », « seamless », listes de trois adjectifs.
- Chiffres : uniquement ceux du CV et des rapports (100 % du parc supervisé ; site vitrine livré en 1 semaine au lieu de 3 à 4 ; environ 150 pages de GPAO réécrites, dont 85 à 90 % développées ; 5 ans d'expérience).
- Liens d'action précis : « Lire le cas Tlive », « Télécharger le CV (PDF) », « Écrire à Téo ».

## 9. Technique
- Vue 3 + Vite + Vue Router, GSAP. Pas de framework CSS : variables CSS et styles par composant.
- Publié sur GitHub Pages à la même adresse : `https://twyntz.github.io/Portfolio/`.
