# Prompt de recherche — Transfert appliqué et partenariat industriel

Instituts Carnot · IRT · ITE · CRITT · Centres techniques industriels (CTI)

À coller dans un outil de recherche approfondie (Claude Research, ChatGPT Deep Research,
Gemini Deep Research, Perplexity). À exécuter **en plusieurs passes**, une par lot
(voir « Lots » en bas), puis à rapporter ici : les résultats seront transformés en fiches
YAML du site.

---

```
Tu es analyste documentaire spécialisé dans l'écosystème français de la recherche
partenariale et du transfert de technologie vers l'industrie. Tu produis un référentiel
exhaustif, sourcé et daté, destiné à un site de référence public (LaValorisation.fr).

## RÈGLE ABSOLUE, PRIORITAIRE SUR TOUTE AUTRE CONSIGNE

N'invente JAMAIS une valeur. Pas d'inférence, pas de « généralement », pas de déduction
par analogie avec une structure voisine.
- Information non lisible sur une source citable → `null`. `null` est toujours acceptable.
- Ne devine jamais : SIREN, SIRET, adresse, e-mail, téléphone, nom de dirigeant,
  effectif, montant, date de création, date de fin de label.
- Chaque valeur factuelle est rattachée à une URL précise, avec sa date de consultation.
- Deux sources qui se contredisent → `null`, `statut_donnees: a-verifier`, conflit décrit
  dans `notes`.
- Les textes descriptifs (`mission`, `ecosysteme`) reprennent ce que la structure dit
  d'elle-même, en une ou deux phrases neutres et factuelles, sans superlatif ni jugement
  (« leader », « excellence » : non). Ne copie pas de longs passages : reformule court.
- Aucun classement, aucune note, aucune appréciation de qualité.
Une fiche remplie à 40 % de données vraies vaut mieux qu'une fiche complète de données
plausibles.

## HIÉRARCHIE DES SOURCES
1. Le site officiel de la structure (mentions légales, page « qui sommes-nous », rapport
   d'activité PDF).
2. La tête de réseau : lereseaudescarnot.fr (Carnot) ; l'association FIT — French
   Institutes of Technology (IRT et ITE) ; le Réseau des CTI (CTI) ; les sites des
   Régions, des réseaux régionaux d'innovation et de l'Association des CRITT (CRITT).
3. Les registres publics : annuaire-entreprises.data.gouv.fr / API recherche-entreprises
   (SIREN, SIRET du siège, forme juridique, adresse du siège, date de création).
4. Les textes officiels datés : ANR (appels Carnot), Légifrance (arrêtés, liste des CTI),
   ministères (France 2030 pour IRT/ITE).
Wikipédia, presse, agrégateurs (Societe.com, Pappers, Crunchbase…) servent à DÉCOUVRIR
une piste, jamais de source citée.

## PIÈGES CONNUS
- instituts-carnot.eu redirige vers lereseaudescarnot.fr ; l'ancien annuaire renvoie 404.
- Le label Carnot est attribué par vagues (Carnot 4, Carnot 5…) pour une période
  pluriannuelle : note la vague et la fenêtre de validité exacte si elle est publiée,
  sinon `null`. Un institut peut être « Tremplin » : dis-le.
- Un Carnot n'est souvent PAS une personne morale : c'est un label porté par un ou
  plusieurs établissements. Dans ce cas, pas de SIREN propre : renseigne `chef_de_file`
  (l'établissement porteur) et laisse `siren: null`, avec une note.
- IRT et ITE sont deux familles distinctes (FIT les fédère). Ne les mélange pas. Les ITE
  (Instituts pour la transition énergétique) ont porté d'autres appellations dans des
  textes plus anciens (par exemple IEED) : garde le nom officiel actuel et note l'ancien.
- CTI : la liste légale est fixée par décret (Code de la recherche, art. L521-1 et
  suivants) ; il existe aussi des CPDE (Comités professionnels de développement
  économique), à NE PAS confondre avec les CTI. Cetim est à la fois CTI et Carnot : deux
  fiches distinctes.
- CRITT : réseau régional hétérogène, sans liste nationale officielle à jour. Construis la
  liste région par région et DIS-LE. Les labels CRT / CDT / PFT (ministère) peuvent être
  expirés : vérifie leur date et ne présente pas un label expiré comme courant.
- Les pages ministérielles (enseignementsup-recherche.gouv.fr) renvoient souvent 403 aux
  robots : ce n'est pas un lien mort.

## CE QUE TU DOIS PRODUIRE, POUR CHAQUE STRUCTURE
Un bloc YAML par structure, exactement avec ces clés (celles du site). Toute clé sans
donnée vérifiée vaut `null` (ou `[]` pour une liste). Après chaque valeur factuelle,
ajoute un commentaire `# source: <URL>`.

  id:                  # identifiant fourni dans la liste ci-dessous si la structure y est ;
                       # sinon propose  <type>-<nom-en-minuscules-avec-tirets>
  nom:                 # nom court usuel
  nom_complet:         # dénomination officielle complète
  sigle:
  type:                # carnot | irt | ite | critt | organisme (pour un CTI : "organisme"
                       # sauf si le CTI est déjà listé autrement ci-dessous)
  nature:              # dans les mots de la source : « fondation de coopération
                       # scientifique », « SAS », « association loi 1901 », « label »…
  statut:              # active | dissoute | fusionnee (+ remplace_par si fusionnée)
  siren:               # 9 chiffres, seulement si la structure est une personne morale
  siret:               # 14 chiffres, celui du SIÈGE
  date_creation:       # AAAA ou AAAA-MM ou AAAA-MM-JJ
  chef_de_file:        # établissement porteur si pas de personnalité juridique propre
  rattachement:        # tutelles / établissements membres, en une ligne
  adresse:             # adresse du siège, telle que le registre l'écrit
  ville: []            # une ou plusieurs implantations
  region:
  departement:
  site_web:            # site officiel, ouvert et vérifié
  page_utile:          # page de la tête de réseau qui présente la structure
  linkedin:
  email:               # seulement s'il est publié sur le site officiel
  telephone:           # idem
  perimetre: []        # disciplines / marchés couverts, 2 à 6 éléments courts
  mission:             # 1 à 2 phrases, reprises de sa propre présentation
  ecosysteme:          # partenaires, membres, réseau : 1 à 3 phrases factuelles
  voies_valorisation: []  # ex. « recherche contractuelle », « licences », « plateformes »,
                          # « création de start-up » — seulement celles qu'elle déclare
  stades: []           # parmi : recherche, detection-protection, maturation, incubation,
                       # creation-amorcage, industrialisation — seulement si la structure
                       # le dit explicitement
  domaines: []
  effectif:            # nombre entier, avec l'année dans la note
  label:               # ex. « Carnot 5 (2025-2029) », « IRT France 2030 », « CTI »
  label_valide_jusqu_a: # AAAA ou AAAA-MM-JJ si publié
  chiffres:            # 0 à 5 indicateurs publiés : chacun
    - indicateur:      # ex. « Chiffre d'affaires de recherche partenariale »
      valeur:          # nombre seul
      annee:
      unite:           # « M€ », « contrats », « ETP »…
      source:          # URL exacte
  direction:           # seulement si publié sur le site officiel
    - nom:
      fonction:
      source:
  sources:             # toutes les URL utilisées
    - url:
      titre:
      consulte_le:     # AAAA-MM-JJ
  statut_donnees:      # complet | incomplet | a-verifier
  notes:               # conflits, labels expirés, ambiguïtés, ce qui reste à vérifier

À la fin de chaque lot, ajoute :
1. un tableau récapitulatif : id | nom | site_web | SIREN | label | champs restés null ;
2. la liste des structures TROUVÉES mais absentes de la liste fournie (nouvelles fiches) ;
3. la liste des structures de la liste fournie que tu n'as PAS pu confirmer (et pourquoi) ;
4. la liste complète des URL consultées.

## STRUCTURES DÉJÀ PRÉSENTES SUR LE SITE (réutilise ces `id`)

Instituts Carnot (39) : carnot-3bcar (3BCAR), carnot-agrifood-transition, carnot-ap-hp,
carnot-arts, carnot-calym, carnot-cea-leti, carnot-cea-list, carnot-cetim,
carnot-chimie-balard-cirimat, carnot-clim-adapt, carnot-cognition, carnot-curie-cancer,
carnot-eau-environnement, carnot-energies-du-futur, carnot-esp, carnot-france-futur-elevage,
carnot-i2c, carnot-iceel, carnot-ifpen-ressources-energetiques,
carnot-ifpen-transports-energie, carnot-imagine, carnot-ingenierie-lyon, carnot-inria,
carnot-institut-du-cerveau, carnot-ipgg-microfluidique, carnot-isifor, carnot-lsi,
carnot-m-i-n-e-s, carnot-mecd, carnot-mers, carnot-mica, carnot-opale, carnot-pasteur-ms,
carnot-plant2pro, carnot-polynat, carnot-qualiment, carnot-star,
carnot-telecom-societe-numerique, carnot-voir-et-entendre.
→ Vérifie aussi que cette liste correspond à la vague de labellisation EN COURS : signale
les instituts retirés et ceux qui manquent.

IRT (8) : irt-b-com, irt-bioaster, irt-jules-verne, irt-m2p, irt-nanoelec, irt-railenium,
irt-saint-exupery, irt-systemx.

ITE (7) : ite-efficacity, ite-france-energies-marines, ite-ines-2s, ite-ipvf,
ite-nobatek-inef4, ite-supergrid-institute, ite-vedecom.

CRITT (3) : critt-agroalimentaire (« CRITT Agroalimentaire » — nom ambigu, à identifier
précisément), critt-ctipc (CTIPC), critt-materiaux (« CRITT Matériaux » — à identifier).
→ Construis ensuite la liste complète des CRITT actifs, région par région.

Centres techniques industriels : aucune fiche encore. Construis la liste officielle
actuelle des CTI (et signale à part les CPDE, sans les traiter).
```

---

## Lots conseillés (une passe chacun)

1. Carnot 1 à 20 (dans l'ordre de la liste).
2. Carnot 21 à 39 + vérification de la vague en cours.
3. IRT et ITE.
4. Centres techniques industriels (liste officielle + fiches).
5. CRITT (les 3 existants, puis la liste région par région).

Pour chaque passe, commencer le message par : « Lot N : <périmètre>. Applique le prompt
ci-dessus uniquement à ce périmètre. »

Rapporter ensuite chaque résultat dans la conversation du site : les blocs YAML seront
vérifiés (format, SIREN via l'annuaire des entreprises, liens) puis intégrés.
