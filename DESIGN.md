# Plan de design — LaValorisation.com

Statut : **appliqué au site.** Les jetons vivent dans `src/styles/systeme.css`
(couleurs générées par `npm run couleurs` dans `src/styles/couleurs.css`), la
forme dans `src/styles/brut.css`. Les sections « Le spectre des stades » et
« Mouvement » décrivent l'état réel et les décisions du propriétaire (refonte du
mouvement, septembre 2026). `src/pages/_style-guide.astro` montre le système
(retiré du site publié le 11 octobre 2026 ; renommer sans le `_` pour le revoir en local).

---

## Ce qui doit rendre ce site reconnaissable

Trois idées portent tout le reste. Si on ne devait en garder qu'une, la première.

**1. Le spectre des stades est l'identité.** Les six stades de maturation ne sont
pas un ornement : ils sont l'axe selon lequel ce monde s'organise, et ils
deviennent l'axe visuel du site. Une couleur par stade, du bleu laboratoire à
l'ambre marché. Un dispositif de financement, une organisation, une position dans
le parcours — tout ce qui est situé sur l'échelle porte sa couleur. La répétition
transforme le code couleur en langage que le lecteur finit par connaître, et à ce
moment-là il lit une page plus vite qu'il ne lirait une liste.

**2. La figure scientifique, pas l'imagerie d'innovation.** Le registre de
référence est la figure d'un bon article : étiquetée, précise, dense, parfaitement
lisible. Rien de décoratif qui ne soit aussi informatif. C'est ce que « scientifique »
veut dire ici — pas des éprouvettes, pas des blouses.

**3. Deux modes de lecture, visiblement distincts.** On enseigne, ou on liste.
La prose explicative a une colonne étroite et de l'air ; l'annuaire est dense et
tabulaire. Le lecteur doit savoir en un coup d'œil dans lequel des deux il est.

---

## Contrainte dure : ce site n'est pas un site de l'État

Le DSFR est réservé aux services de l'État sur `.gouv.fr`, et ses conditions
interdisent toute confusion, directe ou indirecte, avec un service public.
LaValorisation.com répertorie des SATT, des PUI et des dispositifs publics : le
risque est réel et traité comme une contrainte de conception, pas comme une note
de bas de page.

- Jamais la typographie **Marianne**.
- Jamais **Bleu France `#000091`** ni **Rouge Marianne `#E1000F`**.
- Jamais le bloc Marianne, le logotype « République Française » ou une marque d'État.
- Aucune dépendance à `@gouvfr/dsfr` ni à un dérivé.

**Écart mesuré avec les couleurs de l'État** (`npm run couleurs` le vérifie à
chaque exécution) :

| | Nôtre | État | ΔL | Δteinte | ΔE OKLab |
|---|---|---|---|---|---|
| Bleu | `#275DE5` | `#000091` | +0,23 | 0° | **0,234** |
| Rouge | `#FF4E6D` | `#E1000F` | +0,11 | 13° | **0,121** |

Le bleu est décisivement autre : un navy très sombre contre un bleu vif.

Sur le rouge, un constat mesuré et contre-intuitif mérite d'être dit franchement :
**aucun rouge encore lisible comme rouge ne s'éloigne davantage du Rouge Marianne.**
J'ai balayé l'espace ; tout ce qui atteint un écart confortable a basculé dans le
rose. C'est une limite de l'espace colorimétrique, pas un compromis de confort.
Notre rouge est donc un corail nettement plus clair et tiré vers le rose — la
différence se voit côte à côte — et la protection contre la confusion repose sur
les garde-fous **structurels** : pas de Marianne, pas de bloc tricolore, pas de
logotype d'État, un bleu sans rapport, et une mention d'indépendance dans le pied
de page. Si vous jugez ce risque encore trop élevé, la sortie de secours propre
est d'abandonner la lecture tricolore du logotype ; dites-le et je la retire.

---

## Le spectre des stades

**Construction, pas sélection.** Six couleurs choisies « qui vont bien ensemble »
n'auraient donné ni pas perceptuels réguliers ni sûreté daltonienne. Le spectre
est construit comme une colormap scientifique, par `scripts/couleurs.mjs` :

1. Un chemin continu en **OKLCH**, du bleu laboratoire (teinte 266) à l'ambre
   marché (teinte 72), en passant par cyan, vert et jaune — **jamais par le rouge**,
   réservé au logotype.
2. La **luminosité croît de façon strictement monotone** le long du chemin. C'est
   le principe de viridis : quand la teinte cesse d'être distinguable, la
   luminosité continue de porter l'ordre. L'accessibilité vient de la construction.
3. Les six points sont placés à **écart perceptuel égal entre voisins**, par
   relaxation sur les cordes en OKLab.
4. Chaque couleur est ramenée dans le gamut sRGB en **réduisant la chroma**, jamais
   en écrêtant les canaux — écrêter déplacerait la teinte.

Une erreur instructive, laissée commentée dans le script : j'ai d'abord égalisé la
**longueur d'arc** le long du chemin. C'est faux. Ce que l'œil compare entre deux
pastilles voisines est la distance **directe**, et là où le chemin s'incurve la
corde est bien plus courte que l'arc — le dernier intervalle paraissait serré alors
que son arc était juste. Corrigé, la dérive est passée de 21 % à **1,06 %**.

Valeurs réellement générées (`src/styles/couleurs.css`, jetons `--stade-N`,
`--stade-N-texte`, `--stade-N-sur`). Le site n'a qu'un thème, le papier beige :
il n'y a plus de variante sombre.

| # | Stade | Noyau | Texte | Sur pastille |
|---|---|---|---|---|
| 1 | recherche | `#341B9C` | `#341B9C` | blanc |
| 2 | detection-protection | `#005485` | `#005485` | blanc |
| 3 | maturation | `#007D79` | `#007874` | blanc |
| 4 | incubation | `#549C4C` | `#327A2B` | encre |
| 5 | creation-amorcage | `#BCA100` | `#7D6B00` | encre |
| 6 | industrialisation | `#FFA56C` | `#A75516` | encre |

Le noyau sert de pastille ; la variante texte est calculée pour atteindre 4,5:1
sur le papier. Le script choisit aussi la couleur à poser **sur** la pastille :
les trois premiers stades sont trop sombres pour de l'encre, ils prennent du
blanc.

**Vérification daltonisme** (matrices Machado 2009, sévérité 1.0) — écart minimal
entre stades voisins, un ΔE > 0,05 restant lisible :

| | ΔE min entre voisins | |
|---|---|---|
| Protanopie | 0,055 | OK |
| Deutéranopie | 0,081 | OK |
| Tritanopie | 0,080 | OK |

Et la luminosité strictement croissante est vérifiée à chaque exécution : même si
la teinte disparaît entièrement, l'ordre des six stades reste lisible.

**Règle d'usage stricte** : la couleur de stade n'apparaît **que** dans une pastille
ou une barre de stade, **toujours accompagnée du libellé**. Elle n'est jamais la
couleur d'un lien ni d'un texte courant. C'est ce qui évite toute ambiguïté avec le
bleu d'interaction, et ce qui fait que la couleur ne porte jamais le sens seule.

**Décision du propriétaire (septembre 2026) : les couleurs de stade sont réservées
aux stades.** Familles de l'Écosystème, thèmes des Bases, familles de métiers,
Conseil, Incubateurs, menus, pied de page et soulignés de titre passent aux
**encres** : ce ne sont pas des stades, et leur nom suffit à les distinguer. Les
six couleurs deviennent ainsi un code que le visiteur apprend (sarcelle = maturation),
et un stade survolé peut s'éclairer partout sans ambiguïté.

| Jeton | Valeur | Texte dessus | Usage |
|---|---|---|---|
| `--encre-1` | `--n-900` | `--encre-1-sur` (n-0), 17,6:1 | trait, repère fort |
| `--encre-2` | `--n-700` | `--encre-2-sur` (n-0), 9,0:1 | barre, aplat d'une famille |
| `--encre-3` | `--n-500` | `--encre-3-sur` (n-0), 4,6:1 | barre secondaire (4,1:1 sur le papier) |
| `--encre-4` | `--n-300` | `--encre-4-sur` (n-900), 9,9:1 | aplat clair, **toujours bordé ou libellé** (1,6:1 sur le papier) |
| `--encre-lavis` | `--n-200` | — | fond de jauge, piste d'une barre |

L'accent de carrière (`--carriere`) reste réservé au parcours de carrière.

---

## Palette d'interface

Tous les contrastes ci-dessous sont vérifiés par `npm run couleurs`.

### Neutres — température froide, choisie

Un gris très légèrement bleuté (teinte 255, chroma 0,004 à 0,019). Le sujet est le
laboratoire ; ce froid s'accorde au bleu primaire sans jamais vibrer contre lui.
Un gris pur aurait été un défaut plutôt qu'un choix.

| Jeton | Hex | Rôle |
|---|---|---|
| `--n-0` | `#FFFFFF` | surface haute : rangées, fiches, champs |
| `--n-50` | `#F6F8FA` | fond de page |
| `--n-100` | `#EBEEF2` | bande alternée de tableau, fond d'entête |
| `--n-200` | `#D9DEE3` | filet de tableau (décoratif, contraste non requis) |
| `--n-300` | `#C0C5CD` | séparateur appuyé |
| `--n-400` | `#9AA1AA` | — |
| `--n-500` | `#6B737D` | texte tertiaire (4,80:1 sur blanc) |
| `--n-600` | `#59606A` | texte secondaire (5,97:1 sur fond) |
| `--n-700` | `#404751` | — |
| `--n-800` | `#262C35` | — |
| `--n-900` | `#10161C` | encre : texte courant (17,10:1 sur fond) |
| `--bordure-champ` | `#899099` | bordure de composant, tenue à 3:1 (WCAG 1.4.11) |

### Couleurs d'accent

| Jeton | Hex | Rôle | Contraste |
|---|---|---|---|
| `--lv-bleu` | `#275DE5` | **primaire** : liens, navigation, états actifs, logotype | blanc dessus 5,55:1 |
| `--lv-bleu-texte` | calculé | le bleu en petit texte sur fond clair | 5,21:1 |
| `--lv-rouge` | `#FF4E6D` | **logotype uniquement**, jamais en interface | grand texte 3,21:1 |
| `--carriere` | `#7C44C3` | piste carrière : `/cvlab`, `/academie-industrie` | blanc dessus 6,05:1 |

Le violet de carrière est placé en teinte 300, **hors de la plage du spectre**
(72–266), donc sans collision possible avec un stade. Son écart au rouge du
logotype est de ΔE 0,292 — aucun risque de confusion.

Le rouge ne sert **qu'au** logotype. Le laisser entrer dans l'interface créerait
une ambiguïté avec un état d'erreur.

### Statuts de donnée

Principe d'information plutôt que palette : **le cas normal n'a pas besoin de
couleur.** On ne signale pas ce qui va bien, on signale les exceptions. Effet de
bord heureux, cela évite toute collision avec le spectre des stades.

| État | Traitement | Hex |
|---|---|---|
| Vérifié | pastille pleine encre, texte blanc | `--n-900` |
| Non vérifié | contour pointillé, texte gris | `--n-500` |
| À vérifier | contour plein orange | `--statut-a-verifier` |
| Label expiré | contour plein rouge sombre | `--statut-perime` |

---

## Typographie

Trois rôles, trois familles, **toutes auto-hébergées** (`npm run polices` les
télécharge et génère les `@font-face`). Aucune requête vers un tiers au
chargement. Les trois sont sous SIL Open Font License 1.1, qui autorise
explicitement la redistribution. Sous-ensembles `latin` et `latin-ext` seulement —
le français a besoin des deux, notamment pour le œ.

| Rôle | Famille | Pourquoi |
|---|---|---|
| **Titrage** | **Archivo** (variable 400–700) | Grotesque à construction technique, dessinée pour la signalétique et les titres denses. Contemporaine et précise sans être neutre. Couverture latine étendue complète, capitales accentuées comprises. |
| **Lecture** | **Source Serif 4** (variable, axe de taille optique 8–60) | Serif d'écran conçue pour le texte long. L'axe optique ajuste le dessin selon le corps : à 17 px le rendu est réellement optimisé, pas simplement mis à l'échelle. Le cœur de ce site est de la prose française longue. |
| **Donnée** | **IBM Plex Mono** (400, 500) | Identifiants, dates, montants, SIREN, métadonnées de vérification. Le mono dit « ceci est une donnée » sans un mot d'explication, et apporte la texture technique à très bas coût. |

**Jamais Inter.** Et jamais Marianne.

**Acronymes.** Le domaine en est saturé — SATT, PUI, CIFRE, TRL, IRT, PEPITE.
Aucune des trois familles ne fournit de vraies petites capitales dans sa version
libre ; le brief autorise « une bonne alternative ». La classe `.sigle` applique
donc : capitales, corps réduit à 0,92 em, interlettrage +0,04 em, et graisse
compensée. Le corps réduit et l'interlettrage évitent le « cri » des capitales
pleines dans un paragraphe. C'est un compromis assumé et documenté, pas un oubli.

### Échelle typographique

Progression modulaire de 1,2 en bas (là où la précision compte) qui s'ouvre en
haut. Aucune valeur arbitraire dans les composants : uniquement ces jetons.

| Jeton | Taille | Usage |
|---|---|---|
| `--t-2xs` | 11 px | étiquettes mono, métadonnées de pastille |
| `--t-xs` | 12 px | données de tableau, légendes |
| `--t-sm` | 13,6 px | interface secondaire |
| `--t-base` | 16 px | interface, libellés |
| `--t-md` | 17 px | **prose** — la mesure de référence |
| `--t-lg` | 20 px | chapô, intertitres de niveau 3 |
| `--t-xl` | 24 px | titres de bloc |
| `--t-2xl` | 31 px | titres de section |
| `--t-3xl` | 44 px | titres de page |
| `--t-4xl` | 62 px | titre d'accueil |

Prose : 17 px, interligne 1,65, mesure 66 caractères. Tableaux : 12–13,6 px,
interligne 1,35.

### Échelle d'espacement

Base 4 px, ce qui donne une grille implicite sur laquelle tout s'aligne.

`--e-1` 4 px · `--e-2` 8 px · `--e-3` 12 px · `--e-4` 16 px · `--e-5` 20 px ·
`--e-6` 24 px · `--e-8` 32 px · `--e-10` 40 px · `--e-12` 48 px · `--e-16` 64 px ·
`--e-20` 80 px

---

## Trois directions de logotype

Les trois sont produites en SVG inline, fonctionnent en une seule couleur, à
24 px, et sur fond sombre. Elles sont côte à côte dans `_style-guide.astro` avec, en
regard, un rappel des couleurs de l'État pour juger sur pièce.

- **A — Par mot.** `La` bleu · `Valorisation` encre · `.fr` rouge. La lecture
  tricolore la plus naturelle : le nom se découpe déjà en trois parties, dont le
  domaine. C'est la plus lisible à petite taille.
- **B — Par syllabe.** `Va·lo·ri·sa·tion` avec les trois couleurs réparties sur
  des groupes syllabiques et des points médians mono comme séparateurs. Plus
  typée, plus « instrument » ; demande plus de place.
- **C — Accent unique.** Type entièrement neutre, et un seul élément coloré : un
  filet tricolore de trois segments sous le mot, aux proportions du drapeau. La
  couleur devient une signature discrète plutôt qu'un traitement du texte.

Aucune ne dessine de drapeau, de hexagone ou de bannière. **La couleur est la
référence ; dessiner le drapeau en ferait une boutique de souvenirs.**

---

## Mouvement

Le dynamisme vient d'abord de la **réactivité** : recherche et filtres côté
client, instantanés, sans rechargement. Le mouvement doit **expliquer** quelque
chose : un filtre qui réduit, un stade qui avance, une section qui se déplie.
Règles révisées et validées par le propriétaire (septembre 2026).

**La figure d'abord.** Chaque visuel est une figure complète et légendée sans
aucun mouvement, sans JavaScript, sans observateur de défilement. Le mouvement
ne décide que de l'**ordre** d'apparition. Légende de figure : une ligne mono
« Fig. N — … » avec sa source, sous la figure.

**Rien n'attend.** Texte, liens et nombres ne sont jamais masqués ni retardés.
Seule exception : le titre du héros, qui arrive mot par mot en 330 ms au total.

**Un seul geste d'arrivée : le trait de crayon.** Au plus un trait par section se
dessine quand elle entre dans l'écran — le trait de la figure s'il y en a une,
sinon le souligné du titre. Tous les autres traits sont affichés déjà tracés.
Pas de cascade de fondus-montées par section.

**Ensuite, ça ne bouge que si la donnée ou l'état change.** Un filtre réduit (les
cases se vident, les barres raccourcissent, les familles se replient) ; un stade
avance (le repère glisse, le panneau glisse dans le sens du trajet) ; une section
se déplie (accordéon) ; une page va un niveau plus bas (View Transition, en
amélioration progressive). Les barres sont immobiles au repos ; seule exception,
la barre de l'Écosystème qui se trace une fois à l'arrivée.

**Jetons** (`src/styles/systeme.css`, aucune autre valeur dans les composants) :

| Jeton | Valeur | Pour |
|---|---|---|
| `--d-court` | 150 ms | survol, couleur, pression, et tout fondu en mouvement réduit |
| `--d-long` | 250 ms | repère, panneau, accordéon, tiroir, repli, transition de page, mots du titre |
| `--d-trace` | 600 ms | trait de crayon, barre de l'Écosystème |
| `--d-pas` | 40 ms | un pas de cascade, index `--i`, 6 pas au plus (`--cascade-max`) |
| `--trajet` | 12 px | déplacement maximal |
| `--courbe` | `cubic-bezier(0.2, 0.7, 0.3, 1)` | la seule courbe |

`--d-moyen`, `--d-lent` et `--rebond` sont **dépréciés** (encore lus pendant la
migration, à ne plus employer).

**Deux primitives partagées**, une seule fois pour tout le site :

- `data-trace` sur un trait SVG avec `pathLength="1"` (jamais avec
  `vector-effect="non-scaling-stroke"`, qui le coupe en tirets). Un seul
  IntersectionObserver (`src/scripts/mouvement.ts`, importé par `Base.astro`)
  pose `est-trace` sur le trait lui-même, jamais sur une section.
- `.depli` / `.depli__corps` : l'accordéon `grid-template-rows: 0fr → 1fr`.

**Les classes de `<html>`.** Un script bloquant d'une ligne dans le `<head>` pose
`js`, et `mouvement` seulement quand le visiteur accepte le mouvement. Tout état
de départ masqué s'écrit **sous `html.mouvement`** : sans JavaScript, en
mouvement réduit, ou si un observateur ne se déclenche jamais, le contenu est
affiché. Au pire il manque un ornement, jamais une section.

**Mouvement réduit : réduire, pas supprimer.** Aucun trajet, aucune cascade,
aucun retard, aucun trait qui se dessine (il est déjà tracé) ; les changements
d'état deviennent des fondus de 150 ms, les hauteurs changent d'un coup, rien ne
boucle. La vidéo montre sa dernière image et son bouton. Pas de View Transition.
Pour voir le site comme la plupart des visiteurs, activer les « Effets
d'animation » de Windows ; vérifier chaque changement deux fois, activés puis
désactivés.

**Garde-fous.** Rien ne boucle plus de 3 fois ; rien ne suit la souris, sauf le
gonflement des points du héros (souris seulement, écoute limitée au héros, en
pause hors écran). On n'anime que `transform`, `opacity` et le décalage des
traits sur de petits SVG. Aucun écouteur de pointeur sur toute la fenêtre. Aucun
`transform`, `filter`, `z-index`, `container-type` ni `will-change` sur un
ancêtre du dessin du héros (sinon il devient un rectangle blanc).

**Le héros.** La vidéo du crayon est gardée comme « Fig. 1 » : muette, jouée une
fois quand elle est visible, avec un bouton Pause / Rejouer visible, le dessin
fini comme état par défaut. Un redessin en SVG sans imagerie de laboratoire est
prévu plus tard.

Interdits : scroll-jacking, parallaxe, cascade d'entrée sur chaque section, tout
ce qui retarde l'apparition du contenu, vidéo en lecture automatique sans pause,
couche d'ombres floues et de dégradés (retirée). Le papier pointé n'est permis
que dans le héros.

---

## Étape 2 — revue critique du plan contre les anti-patterns

Trois éléments de ma première version étaient des réflexes, pas des décisions.
Ils sont remplacés.

**Le fond en papier millimétré est parti.** Une grille en filigrane sur toute la
page, c'est exactement la « fausse densité » que le brief interdit : de la
complexité visuelle fabriquée pour avoir l'air scientifique, qui ne transporte
aucune information. La texture technique vient désormais du mono et des
alignements, qui, eux, disent quelque chose.

**Le vert acide en couleur de marque est parti.** Il était bruyant, il tirait vers
le sportif plus que vers le laboratoire, et surtout il entrait en concurrence avec
le vert du spectre. Le signal de fraîcheur est maintenant une pastille d'encre
pleine — plus sobre, et cohérent avec le principe « la couleur ne signale que les
exceptions ».

**« Le registre vivant » est parti.** C'était un concept plaqué. Le concept est
maintenant le spectre des stades, qui est à la fois décoration et navigation —
donc justifié.

Ce que j'ai vérifié ne pas avoir reproduit : pas de carte arrondie ombrée
identique pour tout type de contenu, pas d'ombre grise douce, pas de dégradé
décoratif, pas d'eyebrow tout-capitales au-dessus des titres, pas de flèche
accolée aux liens, pas de héros centré à deux boutons, pas de fond crème avec
serif display et accent terracotta, aucun cliché d'innovation (circuits, hélices,
ampoules, cerveaux, fusées, poignées de main, réseaux de nœuds, formes 3D
flottantes, photo de blouses blanches).

Un point reste ouvert et je préfère le nommer : **le violet de carrière** est la
partie la moins nécessaire du système. Il est justifié — il relie deux sections et
il est hors de la plage du spectre — mais c'est aussi la couleur que j'ajouterais
par réflexe sur n'importe quel projet. Si à l'usage il n'apporte rien, le
supprimer sera sans coût.

---

## Accessibilité — plancher, pas fonctionnalité

Contraste AA sur tout texte, y compris sur fond coloré : vérifié par script, à
chaque exécution, et le script échoue en cas de régression. Bordure de composant à
3:1 (WCAG 1.4.11). Spectre vérifié sous protanopie, deutéranopie et tritanopie.
**La couleur ne porte jamais le sens seule** : un stade est toujours accompagné de
son libellé. Focus clavier visible sur tout élément interactif. HTML sémantique,
repères réels, `lang="fr"`. `prefers-reduced-motion` respecté partout.
