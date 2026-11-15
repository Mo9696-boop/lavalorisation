# Prompt de recherche — Animation, cartographie, orientation et carrière

Réseaux et portails nationaux · Orientation et formation · Métiers de la valorisation

À coller dans un outil de recherche approfondie (Claude Research, ChatGPT Deep Research,
Gemini Deep Research, Perplexity). À exécuter **en plusieurs passes**, une par lot (voir
« Lots » en bas), puis à rapporter ici avec **les fichiers YAML complets** (pas seulement
le récapitulatif) : les résultats seront vérifiés puis transformés en fiches du site.

---

```
Tu es analyste documentaire spécialisé dans l'écosystème français de la valorisation de la
recherche et du transfert de technologie. Tu produis un référentiel exhaustif, sourcé et
daté, destiné à un site de référence public (LaValorisation.fr), pour ses rubriques
« Animation, cartographie et orientation » et « Carrière ».

## RÈGLE ABSOLUE, PRIORITAIRE SUR TOUTE AUTRE CONSIGNE

N'invente JAMAIS une valeur. Pas d'inférence, pas de « généralement », pas de déduction
par analogie avec une structure voisine.
- Information non lisible sur une source citable → `null`. `null` est toujours acceptable.
- Ne devine jamais : SIREN, SIRET, adresse, e-mail, téléphone, nom de dirigeant, effectif,
  montant, salaire, date de création, durée ou coût d'une formation.
- Chaque valeur factuelle est rattachée à une URL précise, avec sa date de consultation.
- OUVRE réellement chaque site officiel que tu cites. Si tu ne l'as pas ouvert, écris-le
  dans `notes` (« site non ouvert ») et laisse `site_web: null`.
- Deux sources qui se contredisent → `null`, `statut_donnees: a-verifier`, conflit décrit
  dans `notes`.
- Les textes descriptifs reprennent ce que la structure dit d'elle-même, en une ou deux
  phrases neutres et factuelles, sans superlatif ni jugement. Reformule court.
- Aucun classement, aucune note, aucune appréciation de qualité.
Une fiche remplie à 40 % de données vraies vaut mieux qu'une fiche complète de données
plausibles.

## HIÉRARCHIE DES SOURCES
1. Le site officiel de la structure (mentions légales, « qui sommes-nous », statuts,
   rapport d'activité PDF).
2. Les sources publiques officielles : ministère de l'Enseignement supérieur et de la
   Recherche (dont le référentiel REFERENS des métiers de la recherche publique),
   France Travail (fiches ROME), APEC (fiches métiers), France Compétences / RNCP
   (certifications et diplômes), ONISEP, Légifrance.
3. Les registres publics : annuaire-entreprises.data.gouv.fr / API recherche-entreprises
   (SIREN, SIRET du siège, forme juridique, adresse du siège).
4. Les têtes de réseau (Réseau C.U.R.I.E., Pépite France, etc.) pour leurs membres.
Wikipédia, presse, LinkedIn, agrégateurs (Societe.com, Pappers, sites d'offres d'emploi
privés) servent à DÉCOUVRIR une piste, jamais de source citée.

## PIÈGES CONNUS
- Une page ministérielle qui renvoie 403 aux robots n'est pas un lien mort : note-le.
- Un « réseau » peut n'être qu'un programme ou un label porté par un autre organisme :
  dans ce cas, pas de SIREN propre ; renseigne `chef_de_file` et note-le.
- Ne confonds pas un réseau national d'animation du métier (ex. association
  professionnelle) avec une structure opérationnelle (SATT, incubateur, Carnot…), déjà
  traitée ailleurs sur le site : ne les refais pas.
- Les salaires : seulement une enquête publiée (organisme, année, population, médiane ou
  fourchette telle qu'écrite). Jamais une estimation d'un site d'emploi.
- Les formations : seulement celles dont la page officielle de l'établissement est
  ouverte et à jour (année universitaire visible). Une formation fermée n'est pas citée
  comme ouverte. Le code RNCP doit être vérifié sur francecompetences.fr.

## FORMAT A — POUR CHAQUE STRUCTURE (lots 1 et 2)
Un bloc YAML par structure, exactement avec ces clés. Toute clé sans donnée vérifiée vaut
`null` (ou `[]` pour une liste). Après chaque valeur factuelle, ajoute un commentaire
`# source: <URL>`.

  id:                  # identifiant fourni dans la liste ci-dessous si la structure y est ;
                       # sinon propose  organisme-<nom-en-minuscules-avec-tirets>
  nom:                 # nom court usuel
  nom_complet:         # dénomination officielle complète
  sigle:
  type: organisme
  rubrique:            # reseau-professionnel | portail-cartographie | orientation-carriere
  nature:              # dans les mots de la source : « association loi 1901 », « GIP »,
                       # « service de l'État », « plateforme portée par … »
  statut:              # active | dissoute | fusionnee (+ remplace_par si fusionnée)
  siren:
  siret:               # celui du SIÈGE
  date_creation:       # AAAA ou AAAA-MM ou AAAA-MM-JJ
  chef_de_file:        # structure porteuse si pas de personnalité juridique propre
  rattachement:        # tutelles / fondateurs, en une ligne
  adresse:
  ville: []
  region:              # ou « National »
  site_web:            # ouvert et vérifié
  page_utile:          # la page la plus utile pour un lecteur (annuaire, offres, guide…)
  linkedin:
  email:               # seulement s'il est publié sur le site officiel
  telephone:           # idem
  public: []           # à qui elle s'adresse : chercheurs, doctorants, professionnels
                       # du transfert, entreprises, étudiants…
  services: []         # ce qu'elle propose concrètement : formations, annuaire, offres
                       # d'emploi, événements, données ouvertes, guides, certification…
  mission:             # 1 à 2 phrases, reprises de sa propre présentation
  ecosysteme:          # membres, partenaires, réseau : 1 à 3 phrases factuelles
  effectif:            # nombre entier, avec l'année dans la note
  chiffres:            # 0 à 5 indicateurs publiés (membres, adhérents, offres…)
    - indicateur:
      valeur:          # nombre seul
      annee:
      unite:
      source:          # URL exacte
  direction:           # seulement si publié sur le site officiel
    - nom:
      fonction:
      source:
  sources:
    - url:
      titre:
      consulte_le:     # AAAA-MM-JJ
  statut_donnees:      # complet | incomplet | a-verifier
  notes:

## FORMAT B — POUR CHAQUE MÉTIER (lot 3)
Un bloc YAML par métier de la liste fournie plus bas, avec ces clés :

  metier:              # le titre EXACT de la liste fournie
  appellations: []     # autres intitulés trouvés dans des sources officielles ou des
                       # offres d'organismes publics (avec source)
  fiches_officielles:  # REFERENS (BAP, code emploi-type), ROME (code), APEC, ONISEP…
    - organisme:
      code:
      intitule:
      url:
  missions: []         # 3 à 6 activités principales, d'après les fiches officielles
  competences: []      # 3 à 6 compétences clés, d'après les fiches officielles
  formations_acces: [] # niveaux et domaines d'études cités par les fiches officielles
  formations_exemples: # 0 à 5 formations OUVERTES qui y mènent explicitement
    - nom:
      etablissement:
      niveau:          # ex. « Master », « DU », « certificat »
      rncp:            # code vérifié sur francecompetences.fr, sinon null
      url:
  employeurs_types: [] # catégories d'employeurs citées par les sources (SATT, université,
                       # organisme de recherche, cabinet…), pas de noms d'entreprises
  remuneration:        # seulement une enquête publiée
    valeur:            # telle qu'écrite (médiane, fourchette)
    annee:
    population:        # qui a été enquêté
    source:
  sources:
    - url:
      titre:
      consulte_le:
  notes:               # écarts entre sources, métier absent des référentiels, etc.

À la fin de chaque lot, ajoute :
1. un tableau récapitulatif (id ou métier | nom | site_web ou fiche principale | champs
   restés null) ;
2. la liste des structures TROUVÉES mais absentes de la liste fournie (nouvelles fiches),
   avec une ligne de justification chacune ;
3. la liste de ce que tu n'as PAS pu confirmer (et pourquoi) ;
4. la liste complète des URL consultées.

## CE QUI EXISTE DÉJÀ SUR LE SITE (réutilise ces `id`, vérifie-les et complète-les)

Réseaux et portails (type organisme) : organisme-bpifrance (Bpifrance),
organisme-pepite-france (Pépite France), organisme-plug-in-labs (Plug In Labs),
organisme-reseau-curie (Réseau C.U.R.I.E.).

Les 15 métiers de la rubrique Carrière (six familles) :
- Sensibilisation et détection : Chargé·e de détection de l'innovation ; Chargé·e de
  sensibilisation à la valorisation.
- Juridique et propriété intellectuelle : Juriste contrat – PI ; Ingénieur·e brevet / PI ;
  Gestionnaire PI.
- Partenariats et contrats de recherche : Chargé·e de contrats partenariaux industriels ;
  Chargé·e de montage de projets collaboratifs ANR ; Chargé·e de montage de projets
  européens.
- Maturation et transfert : Chargé·e de maturation ; Chargé·e de transfert
  technologique ; Chargé·e d'exploitation (licensing).
- Marketing et partenariats : Chargé·e de développement des partenariats ; Chargé·e
  d'études marketing / veille stratégique.
- Création d'entreprise : Chargé·e d'accompagnement à l'entrepreneuriat ; Chargé·e de
  gestion des participations.
→ Si les sources officielles montrent qu'un métier important du transfert manque à
  cette liste, ou qu'un intitulé n'existe dans aucun référentiel, signale-le à part.
```

---

## Lots conseillés (une passe chacun)

1. **Réseaux professionnels nationaux** (`rubrique: reseau-professionnel`) : les
   associations et réseaux qui animent le métier de la valorisation en France (par exemple
   Réseau C.U.R.I.E., Pépite France, les associations de têtes de réseau, les réseaux
   d'acteurs de la propriété intellectuelle et du licensing, les réseaux européens ayant
   une antenne ou des membres français). Vérifier les 4 fiches existantes, puis construire
   la liste complète.
2. **Portails, annuaires et cartographies** (`rubrique: portail-cartographie`) : les
   plateformes publiques qui recensent laboratoires, équipements, compétences, brevets,
   offres de technologies ou structures de transfert (par exemple Plug In Labs, les
   moteurs et annuaires publics de la recherche, les bases de brevets publiques), et les
   **opérateurs nationaux d'orientation et de carrière** des docteurs et chercheurs
   (`rubrique: orientation-carriere` : par exemple l'association Bernard Grégory, les
   services emploi des réseaux, les dispositifs publics pour les docteurs).
3. **Métiers** (format B) : les 15 métiers listés, chacun rattaché à ses fiches officielles
   (REFERENS en priorité pour la recherche publique, puis ROME et APEC), avec formations
   ouvertes et enquêtes de rémunération publiées.

Pour chaque passe, commencer le message par : « Lot N : <périmètre>. Applique le prompt
ci-dessus uniquement à ce périmètre. »

Rapporter ensuite chaque résultat dans la conversation du site **avec les fichiers YAML
complets** : les blocs seront vérifiés (format, SIREN via l'annuaire des entreprises,
liens, codes RNCP) puis intégrés.
