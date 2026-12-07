# Rapport anti-slop · refonte du portfolio (07/12/2026)

Rapport complet (nouvelle page). Mode : pendant le développement. Direction : `DESIGN.md` (C · Éditorial), dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Bloc 1 · Hard Gate
| Règle | Statut | Preuve |
|---|---|---|
| R-02 tiret long | PASS | `grep "—"` sur `src/` et `index.html` : aucun résultat. Les périodes utilisent le tiret court. |
| R-03 mobile | PASS | 375 px, 9 routes (accueil, 6 projets, 2 × 404) : débordement horizontal = 0, aucun élément hors écran. Cibles tactiles ≥ 44 px. |
| R-17 chiffres | PASS | Seuls les chiffres du CV et des rapports : 100 %, 1 semaine au lieu de 3 à 4, ~150 pages (85 à 90 %), 4 modules sur 10, 5 ans. |
| R-18 témoignages | PASS | Aucun. |
| R-23 visuels | PASS | Photo validée par Téo (la même que LinkedIn). Favicon = initiale « T » en serif, pas un logo inventé. Pas de statistiques inventées. |
| R-24 navigation | PASS | Projets → `#sommaire`, Parcours → `#parcours`, Contact → `#contact`, CV → PDF réel. Testé depuis une fiche projet : arrive sur `#parcours`. |
| R-25 contraste | PASS | Encre 16,3:1, encre douce 8,3:1, vermillon 5,5:1 (4,9:1 sur papier foncé), mesurés. |
| R-26 contrôles | PASS | Aucun bouton sans action. |
| R-27 états | PASS / N/A | Pas de données chargées à distance. Projet inconnu ou route inconnue → page 404 avec retour au sommaire (testé). |
| R-28 FAQ | N/A | Pas de FAQ. |
| R-32 clavier | PASS | Lien d'évitement, Tab dans l'ordre visuel, contour vermillon visible, Échap ferme le menu mobile. |
| R-33 patch par script | PASS | Tout est écrit dans les sources. |
| R-34 thèmes | N/A | Un seul thème (papier), justifié dans DESIGN.md. |
| R-35 vérification | PASS | `vite build` OK, console sans erreur. Parcours : menu mobile ouvre / ferme ; FR → EN change textes, `lang`, titre et mémorise le choix ; liens du sommaire → fiches ; pages précédent / suivant ; 404. |
| R-36 / R-38 contenus | PASS | Tout vient du CV, des fiches projets et de la soutenance. Deux phrases non sourcées retirées pendant la rédaction. |
| R-37 direction | PASS | DESIGN.md choisi par Téo. |
| R-39 sémantique | PASS | `lang`, `<title>`, header / nav / main / footer, un seul h1 par page, `alt` partout, `cursor: pointer`, `prefers-reduced-motion` respecté. |
| R-40 performance | PASS | Toutes les images ont `width` et `height`, image principale sans `lazy` avec `fetchpriority="high"`, polices auto-hébergées, aucun script tiers. Lighthouse : non mesuré. |

## Bloc 2 · Purpose-Gate
| Règle | Statut | Raison écrite |
|---|---|---|
| R-01 dégradés | PASS | Aucun. |
| R-04 icônes | PASS | Aucune icône. |
| R-06 typographie | PASS | Playfair (voix presse), Source Serif 4 (lecture), JetBrains Mono petit et en casse normale pour les métadonnées techniques. |
| R-07 fond | PASS | Papier uni, pas de grille. |
| R-08 flèches | PASS | Une seule flèche : entre les étapes des schémas, elle porte le sens du flux. |
| R-09 badges | PASS | Aucun. |
| R-10 / R-12 / R-13 | PASS | Ni verre dépoli, ni ombre, ni lueur. |
| R-14 cartes | PASS | Pas de cartes : un projet « à la une » puis un sommaire en liste. |
| R-19 animations | PASS | 3 mouvements, chacun justifié dans DESIGN.md (point focal, rythme des filets, ordre du flux). |
| R-22 illustrations | PASS | Captures réelles et schémas de flux tirés des projets. |

## Bloc 3 · Vivacité
PASS. Dials déclarés. Rythme varié : couverture, à la une, sommaire, faits, portrait, tableau, colonnes, grand contact. Point focal par écran (titre géant). Accent unique : le vermillon (filet, numéros, survol). Motif : rubriques numérotées et filets de presse.

## Bloc 4 · Artisanat
PASS. Pas de modèle IA (pas de hero + 3 cartes, pas de bento, pas de faux terminal, pas de footer à 4 colonnes). CTA précis (« Lire le cas Tlive », « Télécharger le CV (PDF) », « Écrire à Téo »). Aucun mot à la mode. Palette : papier, encre et un accent. Pas un clone d'un produit connu.

## Points ouverts
- Le CV joint est en français : signalé « French » dans la version anglaise.
- La photo est un avatar illustré : à remplacer par une vraie photo si Téo le souhaite.
