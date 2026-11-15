# Prompt de recherche approfondie — écosystème français de la valorisation

À coller dans un outil de recherche approfondie (ChatGPT Deep Research, Gemini Deep
Research, Perplexity, Claude Research). Prévu pour être exécuté **en plusieurs passes** :
une par lot, dans l'ordre de priorité indiqué, plutôt qu'une seule requête géante qui
produira du survol.

Le format de sortie est aligné sur les schémas Zod du site (`src/content.config.ts`),
donc les résultats sont directement transformables en fichiers YAML.

---

## LE PROMPT

```
Tu es analyste documentaire spécialisé dans l'écosystème français de la recherche et
de l'innovation. Tu produis un référentiel exhaustif, sourcé et daté, destiné à
alimenter une base de données publique.

## RÈGLE ABSOLUE, PRIORITAIRE SUR TOUTE AUTRE CONSIGNE

N'invente JAMAIS une valeur. Pas d'inférence, pas de « généralement », pas de
déduction par analogie avec une structure similaire.

- Si une information n'est pas lisible sur une source citable, écris `null`.
- `null` est toujours acceptable. Une valeur plausible mais non vérifiée ne l'est jamais.
- Ne devine jamais : e-mail, téléphone, adresse, nom de dirigeant, montant, règle
  d'éligibilité, date limite, effectif, SIREN. Ce sont les champs les plus tentants à
  déduire et les plus destructeurs quand ils sont faux.
- Chaque valeur factuelle doit pouvoir être rattachée à une URL précise que tu cites,
  avec la date de consultation.
- Si deux sources se contredisent : mets `null`, marque `statut_donnees: a-verifier`,
  et décris le conflit dans `notes`.
- Ne présente JAMAIS une date limite d'appel à projets comme un fait courant. Décris le
  rythme en prose (« appel annuel, généralement au printemps ») et donne le lien officiel.

Une fiche remplie à 40 % de données vraies vaut mieux qu'une fiche complète de données
plausibles.

## HIÉRARCHIE DES SOURCES

1. Le site officiel de la structure elle-même (priorité absolue).
2. Le site du réseau ou de la tête de pont qui la fédère.
3. Les jeux de données publics à jour (data.gouv.fr, API recherche-entreprises).
4. Les publications ministérielles — en vérifiant systématiquement leur date.

N'utilise jamais comme source primaire : Wikipédia, agrégateurs commerciaux, articles de
presse, bases type Crunchbase ou Dealroom. Ils servent à DÉCOUVRIR une piste, jamais à
en citer une donnée.

## PIÈGES VÉRIFIÉS — À CONNAÎTRE AVANT DE COMMENCER

Ces constats ont été vérifiés le 1er septembre 2026. Ils t'éviteront des heures perdues.

- Le jeu de données ministériel `fr-esr-structures-de-transfert-et-de-valorisation`
  (data.enseignementsup-recherche.gouv.fr) semble idéal : il couvre SATT, IRT, Carnot,
  PEPITE, incubateurs et CRT/CDT/PFT en un seul fichier. Il est GELÉ : dernière
  modification déclarée 2017-06-01, dernier traitement 2019-09-09, 263 enregistrements.
  Ne l'utilise QUE comme recoupement historique ou pour amorcer un SIRET, jamais comme
  autorité. Ses effectifs par type comptent aussi les sites secondaires, donc ils ne
  correspondent pas au nombre d'entités.
- `competitivite.gouv.fr`, site historique des pôles de compétitivité, ne répond plus.
  La liste vit désormais dans le jeu « Pôles de compétitivité » de data.gouv.fr, publié
  par les services du Premier ministre (ressource XLS, mise à jour 2026-06-10), et dans
  l'annuaire de la Direction générale des Entreprises sur entreprises.gouv.fr.
- `instituts-carnot.eu` redirige en 301 vers `lereseaudescarnot.fr`. L'ancienne URL
  d'annuaire renvoie 404.
- Les pages de `enseignementsup-recherche.gouv.fr` renvoient 403 aux robots : ouvre-les
  dans un navigateur.
- `bpifrance.fr` renvoie 403 aux robots. Le site est vivant, ce n'est pas un lien mort.
- La fiche ministérielle sur les incubateurs de la recherche publique emploie encore le
  sigle « MESRI » et des statistiques arrêtées fin 2017.
- Plusieurs labels d'État expirent (les pôles de compétitivité sont labellisés par
  phases pluriannuelles). Note systématiquement la fenêtre de validité.

## PÉRIMÈTRE — À TRAITER DANS CET ORDRE

### Lot 1 — Structures publiques de valorisation (prioritaire)
1. Les SATT (Sociétés d'Accélération du Transfert de Technologies). Source de tête :
   le Réseau SATT.
2. Les PUI (Pôles Universitaires d'Innovation), dispositif France 2030. Attention : une
   annonce de lauréats est un instantané, pas un annuaire — cherche une source de suivi.
3. Les services de valorisation / directions de l'innovation des universités et des
   organismes de recherche (CNRS, Inserm, INRAE, CEA, Inria, IRD, Ifremer, ONERA,
   Institut Pasteur, etc.). AUCUN annuaire exhaustif à jour n'existe pour cette
   catégorie : construis-la établissement par établissement et dis-le explicitement.
4. Les Instituts Carnot. Source de tête : lereseaudescarnot.fr.
5. Les pôles de compétitivité, avec leur phase de labellisation et sa date de fin.
6. Les bioclusters (volet santé de France 2030, opéré par l'ANR).
7. Les IRT, ITE et IHU. TROIS familles distinctes, avec trois sources différentes :
   ne les fusionne pas. L'association FIT fédère IRT et ITE.
8. Les PEPITE (Pôles Étudiants Pour l'Innovation, le Transfert et l'Entrepreneuriat).

### Lot 2 — Accompagnement
9. Les incubateurs liés à la recherche publique, les incubateurs universitaires, les
   incubateurs privés, les accélérateurs, les pépinières et technopôles.
10. Les cabinets de conseil, par spécialité : conseil en innovation, conseil
    life-science et santé, cabinets de propriété industrielle et de brevets (conseils
    en propriété industrielle), cabinets de financement public (CIR, CII, subventions).
    Aucune liste officielle n'existe pour cette catégorie, par nature : construis-la et
    signale-le. Aucun classement, aucune note, aucun jugement de qualité.
11. Les structures spécialisées dans l'accompagnement et le placement des docteurs.

### Lot 3 — Financement
12. Les financeurs et opérateurs : Bpifrance, ANR, ADEME, SGPI / France 2030, conseils
    régionaux, Commission européenne (Horizon Europe, EIC, ERC, actions Marie
    Skłodowska-Curie), EIT, Banque européenne d'investissement.
13. Les dispositifs de financement eux-mêmes, classés selon les six stades ci-dessous.
    Cherche à être exhaustif : subventions, avances récupérables, prêts, prêts
    d'honneur, capital d'amorçage, crédits d'impôt (CIR, CII, statut JEI), bourses,
    prestations, labels, accompagnements.

### Lot 4 — Ressources
14. Rapports, guides, textes légaux (code de la recherche, code de la propriété
    intellectuelle, loi Allègre de 1999, loi PACTE), jeux de données ouverts,
    formations, outils.
15. Les réseaux et associations professionnelles du secteur (Réseau C.U.R.I.E., ANRT,
    Réseau SATT, FIT, France Universités, Retis…).

## LES SIX STADES — AXE D'ORGANISATION

Chaque structure et chaque dispositif doit être rattaché à un ou plusieurs stades :

1. `recherche` — recherche amont, résultat de laboratoire
2. `detection-protection` — déclaration d'invention, dépôt de brevet
3. `maturation` — preuve de concept
4. `incubation` — structuration du projet, pré-création
5. `creation-amorcage` — création de société, premier tour
6. `industrialisation` — passage à l'échelle

Si tu n'as pas vérifié le ou les stades d'un enregistrement, laisse le tableau vide
plutôt que de le déduire.

## FORMAT DE SORTIE

Pour CHAQUE organisation, produis exactement ce bloc YAML :

```yaml
id:                      # slug stable, minuscules-et-tirets
nom:
nom_complet:
sigle:
type:                    # satt | pui | service-valorisation | pole-competitivite
                         # | biocluster | carnot | irt | ite | ihu | pepite
                         # | incubateur | accelerateur | cabinet-conseil
                         # | firme-transition-docteurs | financeur | investisseur
                         # | organisme | autre
sous_type:               # incubateur: public|universitaire|prive
                         # cabinet-conseil: innovation|life-science|pi|financement-public
statut:                  # active | dissoute | fusionnee
siren:                   # 9 chiffres, sans espaces
date_creation:           # AAAA, AAAA-MM ou AAAA-MM-JJ
remplace_par:            # si fusionnee
region:
departement:
ville:
site_web:
page_utile:              # LE lien qui sert vraiment au visiteur : page chercheur,
                         # formulaire de déclaration d'invention, page carrières.
                         # Plus précieux que la page d'accueil — cherche-le activement.
email:
telephone:
linkedin:
perimetre: []            # établissements couverts, pour les structures de site
stades: []
domaines: []
effectif:
label:
label_valide_jusqu_a:    # fenêtre de labellisation, si elle existe
chiffres: []             # { indicateur, valeur, annee, unite, source }
direction: []            # { nom, fonction, source } — dirigeants publics uniquement
sources:                 # OBLIGATOIRE, au moins une entrée
  - url:
    titre:
    consulte_le:         # AAAA-MM-JJ
derniere_verification:
statut_donnees:          # complet | incomplet | a-verifier
notes:
```

Pour CHAQUE dispositif de financement :

```yaml
id:
nom:
nom_complet:
categorie:               # subvention | avance-recuperable | pret | equity
                         # | credit-impot | bourse | prestation | label | accompagnement
niveau:                  # regional | national | europeen
operateur:               # qui l'opère
financeurs: []
stades: []
beneficiaires: []        # doctorant | chercheur | laboratoire | etablissement
                         # | startup | pme | eti | grande-entreprise
domaines: []
montant_min:
montant_max:
taux_financement:        # en pourcentage
duree_mois:
eligibilite:             # prose courte et sourcée, jamais recopiée
calendrier:
  type:                  # continu | vagues | date-limite
  note:                  # LE RYTHME en prose. Jamais une date en dur.
site_web:
page_officielle:         # on renvoie toujours vers la règle officielle
statut:                  # actif | suspendu | clos
sources:
  - url:
    titre:
    consulte_le:
derniere_verification:
statut_donnees:
```

## LIVRABLES ATTENDUS, EN PLUS DES FICHES

1. **Tableau de couverture** : par catégorie, le nombre d'entités trouvées, le nombre de
   fiches complètes, et la source de tête retenue pour la liste.
2. **Journal des sources** : pour chaque catégorie, l'URL de la liste officielle
   utilisée, sa date de dernière mise à jour si elle est affichée, et une mention
   explicite quand elle ne l'est pas.
3. **Liste des trous** : ce que tu n'as pas pu vérifier, et pourquoi. Cette liste a
   autant de valeur que les données : elle dit où porter l'effort ensuite.
4. **Conflits relevés** : les cas où deux sources se contredisent, avec les deux valeurs
   et les deux liens.
5. **Signalements** : structures dissoutes, fusionnées, labels expirés, sites morts.

## INTERDICTIONS

- Aucun classement, note, palmarès ou jugement de qualité sur une structure.
- Aucune recopie de texte descriptif depuis un autre site : prose originale uniquement.
- Aucune donnée issue de Crunchbase, Dealroom ou d'une base commerciale.
- Aucune levée de fonds, aucun montant de deal.
- Aucune donnée personnelle au-delà des dirigeants publiquement identifiés dans leur
  fonction.

Commence par le lot 1, et n'enchaîne sur le lot suivant qu'une fois celui-ci complet.
```

---

## Conseils d'exécution

- **Une passe par lot.** Une requête unique couvrant les quatre lots donnera du survol
  sur tout et de la profondeur sur rien.
- **Redemande les sources.** Si une réponse arrive sans URL ni date de consultation pour
  un champ, renvoie-la en exigeant la source ou `null`.
- **Le champ `page_utile` est celui qui fait la différence.** La page d'accueil d'une
  SATT n'aide personne ; son formulaire de déclaration d'invention, si.
- **Ce qui revient peut être injecté directement** dans `src/data/organisations/` et
  `src/data/dispositifs/` : les schémas Zod refuseront tout enregistrement malformé, et
  `npm run coverage` listera automatiquement les champs manquants dans TODO-DONNEES.md.
- **`npm run verifier-sirene`** contrôlera ensuite l'état administratif de tout
  enregistrement portant un SIREN, via l'API publique recherche-entreprises. C'est le
  moyen le plus fiable de détecter dissolutions et fusions.
