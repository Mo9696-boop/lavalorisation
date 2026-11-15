# Corrections de données — 28 septembre 2026

Liens morts et noms périmés relevés pendant la collecte des logos, puis revérifiés un par un le 2026-09-28 : chaque adresse a été rouverte avec un navigateur standard (délai 15 s, redirections suivies, un second essai en cas d'échec). Les pannes DNS ont été confirmées une seconde fois auprès d'un résolveur public (8.8.8.8).

Règles suivies :

- Un nouveau lien n'est écrit que si le site a été ouvert et qu'il montre clairement l'organisation (nom, présentation, mentions légales). Chaque nouveau lien a sa source dans la fiche : « Site officiel — … », consultée le 2026-09-28.
- Si le site est mort et qu'aucun remplaçant n'est sûr, `site_web` passe à `null`.
- Pour un changement de nom, le nouveau nom n'est écrit que s'il s'affiche sur le site officiel. L'ancien nom reste dans `notes` (affiché sur la fiche, donc indexé par la recherche). Le fichier et l'`id` ne changent pas : les adresses des pages restent les mêmes.
- `derniere_verification` n'a pas été modifiée. Aucun autre champ n'a été touché.
- Le domaine détourné de SINGA (women-alive[.]org, site de jeux d'argent) n'apparaît plus nulle part dans le site construit.

Bilan : 47 liens remplacés, 8 liens ajoutés là où `site_web` était vide, 16 liens passés à `null`, 2 `page_utile` corrigées, 4 noms mis à jour.

## Modifications

| id | champ | avant | après | preuve (URL consultée) |
|---|---|---|---|---|
| cabinet-conseil-akteo | site_web | https://www.akteo-conseil.com/ | https://akteo-conseil.fr/ | https://akteo-conseil.fr/ (ouvert le 2026-09-28) — https : connexion refusée ; http : page de redirection OVH vers akteo-conseil.fr |
| cabinet-conseil-capgemini-invent | site_web | https://www.capgemini.com/fr-fr/nos-metiers/capgemini-invent/ | https://www.capgemini.com/fr-fr/notre-groupe/nous-connaitre/nos-marques/capgemini-invent/ | https://www.capgemini.com/fr-fr/notre-groupe/nous-connaitre/nos-marques/capgemini-invent/ (ouvert le 2026-09-28) — ancienne page : HTTP 404 |
| cabinet-conseil-euronovia | site_web | https://www.euronovia-conseil.eu/ | https://euronovia.eu/ | https://euronovia.eu/ (ouvert le 2026-09-28) — certificat expiré ; le site redirige vers euronovia.eu |
| cabinet-conseil-mckinsey-et-company | site_web | https://www.mckinsey.com/fr/our-insights/life-sciences | https://www.mckinsey.com/fr | https://www.mckinsey.com/fr (ouvert le 2026-09-28) — ancienne page : HTTP 404 |
| cabinet-conseil-toplink-innovation | site_web | https://toplink-innovation.com/ | https://www.toplink-innovation.fr/fr | https://www.toplink-innovation.fr/fr (ouvert le 2026-09-28) — toplink-innovation.com : domaine inexistant (DNS) |
| incubateur-50-partners | site_web | https://www.50partners.com/ | https://www.50partners.fr/ | https://www.50partners.fr/ (ouvert le 2026-09-28) — 50partners.com renvoie vers une page de connexion Intralinks |
| incubateur-angers-technopole | site_web | https://www.angers-technopole.com/ | https://angerstechnopole.com/ | https://angerstechnopole.com/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-antropia-essec | site_web | https://antropia.essec.edu/ | https://antropia-essec.fr/ | https://antropia-essec.fr/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-clu-ster-jura | site_web | https://cluster-jura.com/ | https://www.cluster-jura.coop/ | https://www.cluster-jura.coop/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-creatis | site_web | https://www.creatis.renault.com/ | https://www.residencecreatis.fr/ | https://www.residencecreatis.fr/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-hall-24 | site_web | https://www.hall24.fr/ | https://www.hall-24.com/ | https://www.hall-24.com/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-grand-nancy-innovation | site_web | https://www.grandnancy-innovation.fr/ | https://grandnancy-innovation.eu/ | https://grandnancy-innovation.eu/ (ouvert le 2026-09-28) — https refusé ; http : « Site en construction » |
| incubateur-la-fabrique-rennes | site_web | https://lafabriquerennes.fr/ | https://www.la-fabrique-rennes.fr/ | https://www.la-fabrique-rennes.fr/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-la-turbine | site_web | https://www.laturbine.coop/ | https://turbine.coop/ | https://turbine.coop/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-le-liberte-living-lab | site_web | https://www.liberte-living-lab.com/ | https://www.liberte.paris/ | https://www.liberte.paris/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-les-canaux | site_web | https://www.lescanaux.paris/ | https://lescanaux.com/ | https://lescanaux.com/ (ouvert le 2026-09-28) — lescanaux.paris : délai dépassé en https (www), connexion refusée sans www |
| incubateur-les-premieres | site_web | https://www.federation-lespremieres.fr/ | https://www.lespremieres.com/ | https://www.lespremieres.com/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-les-premieres-guadeloupe | site_web | https://www.federation-lespremieres.fr/ | https://www.lespremieres.com/ | https://www.lespremieres.com/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-les-premieres-guyane | site_web | https://www.federation-lespremieres.fr/ | https://www.lespremieres.com/ | https://www.lespremieres.com/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-lyon-urban-data | site_web | https://www.lyon-urban-data.fr/ | https://www.tuba-lyon.com/ | https://www.tuba-lyon.com/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-marseille-innovation | site_web | https://www.marseille-innovation.fr/ | https://www.marseille-innov.org/ | https://www.marseille-innov.org/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-orleans-val-de-loire-technopole | site_web | https://www.orleans-technopole.com/ | https://www.tech-orleans.fr/ | https://www.tech-orleans.fr/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-paris-biotech-sante | site_web | https://www.parisbiotech.org/ | https://parisbiotechsante.org/ | https://parisbiotechsante.org/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-pepite-ozer-grenoble | site_web | https://pepite-ozer.fr/ | https://www.ozer-entrepreneuriat.fr/ | https://www.ozer-entrepreneuriat.fr/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-pepite-paris-saclay | site_web | https://www.pepite-ps.fr/ | https://pepite-peips.pepitizy.fr/fr | https://pepite-peips.pepitizy.fr/fr (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-quimper-cornouaille-technopole | site_web | https://www.quimper-cornouaille.com/ | https://tech-quimper.bzh/ | https://tech-quimper.bzh/ (ouvert le 2026-09-28) — quimper-cornouaille.com : délai dépassé (deux essais) |
| incubateur-technopole-quimper-cornouaille | site_web | https://www.quimper-cornouaille.com/ | https://tech-quimper.bzh/ | https://tech-quimper.bzh/ (ouvert le 2026-09-28) — quimper-cornouaille.com : délai dépassé (deux essais) |
| incubateur-rimbaud-tech | site_web | https://www.rimbaudtech.fr/ | https://www.rimbaud-tech.fr/ | https://www.rimbaud-tech.fr/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-singa | site_web | https://wearesinga.com/ | https://wearesinga.org/ | https://wearesinga.org/ (ouvert le 2026-09-28) — wearesinga.com redirige vers women-alive[.]org, site de jeux d’argent (domaine détourné) |
| incubateur-singa-france | site_web | https://wearesinga.com/ | https://wearesinga.org/ | https://wearesinga.org/ (ouvert le 2026-09-28) — wearesinga.com redirige vers women-alive[.]org, site de jeux d’argent (domaine détourné) |
| incubateur-tvt-innovation | site_web | https://www.tvtinnovation.com/ | https://www.tvt.fr/ | https://www.tvt.fr/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-x-up | site_web | https://www.polytechnique.edu/innovation-entrepreneuriat/incubateur-x-up | https://www.polytechnique.edu/novationcenter/incubateur | https://www.polytechnique.edu/novationcenter/incubateur (ouvert le 2026-09-28) — ancienne page : HTTP 404 |
| incubateur-x-up-ecole-polytechnique | site_web | https://www.polytechnique.edu/innovation-entrepreneuriat/incubateur-x-up | https://www.polytechnique.edu/novationcenter/incubateur | https://www.polytechnique.edu/novationcenter/incubateur (ouvert le 2026-09-28) — ancienne page : HTTP 404 |
| incubateur-ceei-nice-cote-d-azur | site_web | https://www.ceei-nice-cotedazur.com/ | https://www.nicecotedazur.org/services/developpement-economique/hub-de-linnovation/ | https://www.nicecotedazur.org/services/developpement-economique/hub-de-linnovation/ (ouvert le 2026-09-28) — ceei-nice-cotedazur.com : domaine inexistant (DNS) |
| incubateur-paca-est | site_web | https://www.incubateurpacaest.org/ | https://incubateurpca.org/ | https://incubateurpca.org/ (ouvert le 2026-09-28) — l’ancienne adresse redirige vers incubateurpca.org (nom affiché : Incubateur Provence Côte d’Azur) |
| incubateur-paca-est | nom | Paca-Est | Incubateur Provence Côte d’Azur | https://incubateurpca.org/ — nom affiché par le site officiel ; ancien nom conservé dans `notes` |
| incubateur-incubateur-paca-est | site_web | https://www.incubateurpacaest.org/ | https://incubateurpca.org/ | https://incubateurpca.org/ (ouvert le 2026-09-28) — l’ancienne adresse redirige vers incubateurpca.org (nom affiché : Incubateur Provence Côte d’Azur) |
| incubateur-incubateur-paca-est | nom | Incubateur Paca-Est | Incubateur Provence Côte d’Azur | https://incubateurpca.org/ — nom affiché par le site officiel ; ancien nom conservé dans `notes` |
| incubateur-pc-up-espci | site_web | https://www.espci.psl.eu/ | https://incubateur.espci.fr/ | https://incubateur.espci.fr/ (ouvert le 2026-09-28) — l’ancienne adresse (espci.psl.eu) est le site de l’école, pas celui de l’incubateur |
| pepite-beelys | site_web | https://beelys.org/ | https://centre-entrepreneuriat.universite-lyon.fr/ | https://centre-entrepreneuriat.universite-lyon.fr/ (ouvert le 2026-09-28) — beelys.org : certificat expiré en https ; en http, redirige vers Pépite Université de Lyon |
| pepite-beelys | nom | Pépite Beelys | Pépite Université de Lyon | https://centre-entrepreneuriat.universite-lyon.fr/ — nom affiché par le site officiel ; ancien nom conservé dans `notes` |
| pepite-cy-entreprendre | site_web | https://cy-entreprendre.fr | https://cy-entreprendre.cyu.fr/ | https://cy-entreprendre.cyu.fr/ (ouvert le 2026-09-28) — cy-entreprendre.fr : certificat invalide, HTTP 404 |
| pepite-eca | site_web | https://www.pepite-eca.fr/ | https://pepite-eca.fr/ | https://pepite-eca.fr/ (ouvert le 2026-09-28) — www.pepite-eca.fr : connexion refusée (l’adresse sans www fonctionne) |
| pepite-etena | site_web | https://www.pepite-etena.fr/ | https://etena.unistra.fr/ | https://etena.unistra.fr/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| pepite-hesam-entreprendre | site_web | https://www.pepite-hesam.fr/ | https://pepite-hesam.pepitizy.fr/fr | https://pepite-hesam.pepitizy.fr/fr (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| pepite-paca-est | site_web | https://www.pepite-paca-est.fr/ | https://pepite-mediterranee.pepitizy.fr/fr | https://pepite-mediterranee.pepitizy.fr/fr (ouvert le 2026-09-28) — domaine inexistant (DNS) ; pepite-pacaest.pepitizy.fr redirige vers Pépite Méditerranée |
| pepite-paca-est | nom | Pépite Paca Est | Pépite Méditerranée | https://pepite-mediterranee.pepitizy.fr/fr — nom affiché par le site officiel ; ancien nom conservé dans `notes` |
| pepite-psl | site_web | https://www.pepite-psl.com/ | https://pepite-psl.pepitizy.fr/fr | https://pepite-psl.pepitizy.fr/fr (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| pepite-sorbonne-universite | site_web | https://entreprendre.sorbonne-universite.fr/ | https://pepite.sorbonne-universite.fr/ | https://pepite.sorbonne-universite.fr/ (ouvert le 2026-09-28) — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| pepite-3ef | site_web | http://www.pepite3ef.fr/ | https://pepite-3ef.pepitizy.fr/fr | https://pepite-3ef.pepitizy.fr/fr (ouvert le 2026-09-28) — www.pepite3ef.fr : aucune réponse (délai dépassé, deux essais) |
| pepite-mayotte | site_web | https://pepite-mayotte.inook.website/fr | https://pepite-mayotte.pepitizy.fr/fr | https://pepite-mayotte.pepitizy.fr/fr (ouvert le 2026-09-28) — pepite-mayotte.inook.website : domaine inexistant (DNS) |
| accelerateur-wilco | site_web | — | https://www.wilco-ambitions.com/ | https://www.wilco-ambitions.com/ (ouvert le 2026-09-28) — champ vide ; site trouvé lors de la collecte des logos |
| chu-girci-auvergne-rhone-alpes | site_web | — | https://www.girci-aura.fr/ | https://www.girci-aura.fr/ (ouvert le 2026-09-28) — champ vide ; site trouvé lors de la collecte des logos |
| technopole-axelera | site_web | — | https://www.axelera.org/fr | https://www.axelera.org/fr (ouvert le 2026-09-28) — champ vide ; site trouvé lors de la collecte des logos |
| technopole-lyonbiopole | site_web | — | https://lyonbiopole.com/ | https://lyonbiopole.com/ (ouvert le 2026-09-28) — champ vide ; site trouvé lors de la collecte des logos |
| technopole-systematic-paris-region | site_web | — | https://systematic-paris-region.org/ | https://systematic-paris-region.org/ (ouvert le 2026-09-28) — champ vide ; site trouvé lors de la collecte des logos |
| pepite-corse | site_web | — | https://pepite-corse.pepitizy.fr/fr | https://pepite-corse.pepitizy.fr/fr (ouvert le 2026-09-28) — champ vide ; site trouvé lors de la collecte des logos |
| pepite-guyane | site_web | — | https://pepite-guyane.pepitizy.fr/fr | https://pepite-guyane.pepitizy.fr/fr (ouvert le 2026-09-28) — champ vide ; site trouvé lors de la collecte des logos |
| pepite-antilles | site_web | — | https://pepite-antilles.pepitizy.fr/fr | https://pepite-antilles.pepitizy.fr/fr (ouvert le 2026-09-28) — page utile : HTTP 500 à deux reprises ; site_web était vide |
| pepite-antilles | page_utile | http://pari.univ-antilles.fr/pepite/pepite-antilles-guyane | — | http://pari.univ-antilles.fr/pepite/pepite-antilles-guyane — HTTP 500 à deux reprises |
| incubateur-incubateur-au-feminin | site_web | https://www.incubateuraufeminin.org/ | — | https://www.incubateuraufeminin.org/ — site_web : domaine inexistant (DNS) ; page utile federation-lespremieres.fr : domaine inexistant (DNS) |
| incubateur-incubateur-au-feminin | page_utile | https://www.federation-lespremieres.fr/ | https://www.lespremieres.com/ | https://www.lespremieres.com/ (ouvert le 2026-09-28) — ancienne adresse : domaine inexistant |
| incubateur-carburateur | site_web | https://www.lecarburateur.fr/ | — | https://www.lecarburateur.fr/ — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-diagora-incub | site_web | https://www.diagora.fr/ | — | https://www.diagora.fr/ — certificat invalide ; http redirige vers une page personnelle 404 |
| incubateur-emergys | site_web | https://www.emergys-incubateur.fr/ | — | https://www.emergys-incubateur.fr/ — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-incubateur-universite-lyon-1-pole-entrepreneuriat | site_web | https://entrepreneuriat.univ-lyon1.fr/ | — | https://entrepreneuriat.univ-lyon1.fr/ — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-kpsul | site_web | https://www.kpsul.fr/ | — | https://www.kpsul.fr/ — https refusé ; http : « Site en construction » (parking OVH) |
| incubateur-boost10x | site_web | https://boost10x.com/ | — | https://boost10x.com/ — boost10x.com : domaine en vente (GoDaddy) |
| incubateur-la-cavalerie-pole-capital | site_web | https://www.pole-capital.fr/ | — | https://www.pole-capital.fr/ — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-la-nurserie-numerique | site_web | https://www.nurserie-numerique.fr/ | — | https://www.nurserie-numerique.fr/ — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-le-catalyseur | site_web | https://www.lecatalyseur.fr/ | — | https://www.lecatalyseur.fr/ — TLS coupé ; http : « 404 Vhost unknown » |
| incubateur-m3-technopole-bordeaux-montesquieu | site_web | https://www.m3technopole.com/ | — | https://www.m3technopole.com/ — m3technopole.com : domaine inexistant (DNS) |
| incubateur-sensecube | site_web | https://www.sensecube.cc/ | — | https://www.sensecube.cc/ — https refusé, http sans réponse |
| incubateur-universite-incubateur-sorbonne-paris-cite | site_web | https://www.sorbonne-paris-nord.fr/ | — | https://www.sorbonne-paris-nord.fr/ — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| incubateur-eurodev-center | site_web | https://www.eurodevcenter.com/ | — | https://www.eurodevcenter.com/ — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |
| cabinet-conseil-finovup | site_web | https://www.finovup.fr/ | — | https://www.finovup.fr/ — certificat invalide ; http : « web host not found » (503) |
| pepite-clermont-auvergne | site_web | https://www.pepite-clermont.fr/ | — | https://www.pepite-clermont.fr/ — domaine inexistant (DNS, vérifié aussi via 8.8.8.8) |

## Non corrigés

Ces sites semblent en panne ou douteux, mais les éléments ne suffisaient pas pour trancher. Rien n'a été modifié.

| id | adresse actuelle | constat | pourquoi rien n'a été changé |
|---|---|---|---|
| filiale-amvalor | https://www.amvalor.fr/ | Le DNS répond « échec serveur » (SERVFAIL), pas « domaine inexistant », y compris via 8.8.8.8 et 1.1.1.1 | Peut être une panne passagère du serveur de noms. Aucun autre site propre à AMVALOR n'a été trouvé : seulement des articles sur artsetmetiers.fr. À revérifier plus tard. |
| incubateur-nfactory-invest | https://www.nfactory.fr/ | Erreur TLS en https, HTTP 403 en http ; nfactory.io refuse la connexion | Le serveur répond encore : ce n'est pas un domaine mort. Aucun remplaçant fonctionnel. |
| incubateur-creativ-labz-universite-de-reims-champagne-ardenne | https://www.univ-reims.fr/ | Chaîne de certificat incomplète pour les scripts | Le site s'ouvre normalement dans un navigateur (HTTP 200) : le lien n'est pas mort. |
| service-valorisation-inria, pepite-bretagne, incubateur-alter-incub, incubateur-alter-incub-grand-est, incubateur-alter-incub-occitanie, incubateur-belle-de-mai, incubateur-incubateur-belle-de-mai-1024-deeptech, incubateur-sncf-574-invest-innovation-ecosystem | (inchangées) | Page anti-robot (Anubis, Cloudflare) ou HTTP 403 pour les scripts | Protection contre les robots, pas une panne : un visiteur humain y accède. |
| incubateur-grand-e-nov | https://www.grandenov.fr/ | Redirige vers grandestdeveloppement.fr (« Grand Est Développement ») | Cela ressemble à une fusion. Il faudrait le statut `fusionnee` et une fiche `remplace_par`, qui n'existe pas encore. Décision à prendre par le propriétaire du site. |
| incubateur-ceei-nice-cote-d-azur | lien corrigé (voir plus haut) | La page de la Métropole redirige vers « Hub de l'innovation » | Le lien a été corrigé, mais pas le nom : la page officielle parle encore du CEEI dans son menu, et le changement de nom n'est attesté que par la presse. |
| incubateur-les-canaux | lien corrigé (voir plus haut) | La fiche indique la région PACA, alors que Les Canaux est à Paris (19e) | La région n'a pas été modifiée (hors périmètre). À revoir. |
| incubateur-eurodev-center | passé à `null` | Le domaine eurodevcenter.com n'existe plus. L'Eurodev'Center trouvé (pepiniere-forbach.fr) est à Forbach. | La fiche indique « Longwy » : l'identité n'est pas sûre, donc aucun lien n'a été proposé. |
| incubateur-le-catalyseur | passé à `null` | lecatalyseur.fr ne sert plus de site | Plusieurs « Catalyseur » existent (Université de Toulouse, Paris Ouest La Défense). Celui de Toulouse est probable (Occitanie), mais la thématique de la fiche (« Social/digital innovation ») ne correspond pas clairement. |
| incubateur-boost10x | passé à `null` | boost10x.com est à vendre | Un site boost10x.co existe (accompagnement de start-up, en anglais), mais rien n'y rattache la structure à l'Île-de-France. |
| incubateur-diagora-incub | passé à `null` | diagora.fr est mort | Le site actuel du centre de congrès (diagora-congres.com) ne mentionne pas l'incubateur « Diag'Incub ». |
| incubateur-kpsul | passé à `null` | Parking OVH | Une page de la CCI Portes de Normandie présente Kpsul, mais c'est une page de l'opérateur, pas un site propre. Elle pourrait servir de `page_utile`. |
| incubateur-emergys | passé à `null` | Domaine inexistant | « Emergys Bretagne » n'est présenté que sur des pages des technopoles et de la Région, sans site propre. |
| incubateur-incubateur-au-feminin | site passé à `null`, page utile corrigée | Les deux domaines sont inexistants | La page utile pointe maintenant vers le nouveau site de la même fédération (lespremieres.com). Le lien entre « Incubateur au Féminin » et Les Premières vient de la cartographie d'origine et n'a pas été confirmé séparément. |
| pepite-reunion | https://d2er.univ-reunion.fr/ | Délai dépassé au premier passage, puis fonctionne (redirige vers s2er.univ-reunion.fr) | Panne passagère : lien valide. |
| filiale-ezus-lyon | https://www.ezus-lyon.fr/ | Redirige vers ezuslyon.fr | Le lien fonctionne. Aucune correction nécessaire. |

Remarque : plusieurs fiches sont en double (incubateur-paca-est / incubateur-incubateur-paca-est, les deux fiches Quimper, les deux fiches X-UP, les trois fiches PC'UP, incubateur-pepite-paris-saclay / pepite-peips). Elles ont été corrigées de la même manière, mais n'ont pas été fusionnées.

## Décisions du 2026-09-28 (suite)

### 1. Grand E-Nov+ (`incubateur-grand-e-nov`)

Constat : ce n'est **pas une fusion**, c'est un **changement de nom** de la même structure. Le communiqué officiel de l'agence (daté du 20 janvier 2025) annonce que Grand E-Nov+ devient Grand Est Développement le 21 janvier 2025. Le registre SIRENE et les mentions légales du nouveau site montrent une seule personne morale, active.

Décision : `statut` reste `active`, `remplace_par` reste vide. Il n'y a pas de fiche à créer : ce serait un doublon de la même organisation. L'identifiant `incubateur-grand-e-nov` est conservé pour ne casser aucun lien.

| champ | avant | après | preuve |
|---|---|---|---|
| nom | Grand E-Nov+ | Grand Est Développement (l'ancien nom est rappelé dans `notes`) | https://www.grandestdeveloppement.fr/wp-content/uploads/2025/01/21-01-2025_CPresse_Grand-E-Nov-change-de-nom.pdf |
| site_web | https://www.grandenov.fr/ (redirection 301) | https://www.grandestdeveloppement.fr/ | redirection constatée le 2026-09-28 |
| siren / siret | vides | 434049953 / 43404995300145 | https://www.grandestdeveloppement.fr/mentions-legales/ et https://recherche-entreprises.api.gouv.fr/search?q=434049953 |
| adresse, ville | vides | 30 rue François Spoerry, 68100 Mulhouse ; Mulhouse | mêmes sources |
| nature | vide | Association de droit local | mentions légales |

Reste ouvert : le type `incubateur` vient de la cartographie. L'agence se présente comme « l'agence régionale des transformations ». Ce classement est à revoir par le propriétaire du site ; il n'a pas été changé ici.

### 2. Les Canaux (`incubateur-les-canaux`)

Les mentions légales du site et le registre SIRENE placent le siège à Paris (19e). Le registre ne compte qu'un seul établissement ouvert : aucune implantation en PACA n'a été trouvée.

| champ | avant | après | preuve |
|---|---|---|---|
| region | PACA | Île-de-France | https://lescanaux.com/mentions-legales/ |
| ville | vide | Paris | idem |
| adresse | vide | 6 quai de la Seine, 75019 Paris | idem + https://recherche-entreprises.api.gouv.fr/search?q=828686238 |
| siren / siret | vides | 828686238 / 82868623800019 | idem |
| nature | vide | Association loi 1901 | mentions légales |

`departement` reste vide : aucune fiche du site ne remplit ce champ, et son format n'est pas fixé.

### 3. Fiches en double fusionnées

Méthode : on a cherché les fiches qui ont le même domaine de site et un nom identique ou presque. Presque toutes viennent de la cartographie des incubateurs, qui cite la même structure sous plusieurs rubriques thématiques (« Deeptech », « … ecosystem »). Pour chaque fusion, les positionnements, les domaines et les sources de la fiche supprimée ont été ajoutés à la fiche conservée. Aucune valeur n'a été écrasée, et une note de fusion a été ajoutée. Le logo de la fiche supprimée a été effacé, car la fiche conservée en avait déjà un ou aucune des deux n'en avait. Son entrée a aussi été retirée de `scripts/logos-provenance.json`. Enfin, une redirection 301 `/organisation/<supprimée>` → `/organisation/<conservée>` a été ajoutée dans `netlify.toml`.

18 fusions, 23 fiches supprimées :

| fiche conservée | fiche(s) supprimée(s) → redirigée(s) | remarque |
|---|---|---|
| incubateur-paca-est | incubateur-incubateur-paca-est | contenus identiques ; identifiant le plus court gardé |
| incubateur-technopole-quimper-cornouaille | incubateur-quimper-cornouaille-technopole | le nom gardé est celui du site officiel |
| incubateur-x-up | incubateur-x-up-ecole-polytechnique | |
| incubateur-pc-up | incubateur-pc-up-espci, incubateur-pc-up-espci-paris | |
| incubateur-vipe-vannes | incubateur-vannes-vipe | |
| incubateur-incuballiance | incubateur-incuballiance-paris-saclay | |
| pepite-peips | incubateur-pepite-paris-saclay | le site confirme que PEIPS est le Pépite de Paris-Saclay ; la région Île-de-France a été reprise |
| pepite-lr | incubateur-pepite-lr-toulouse | la région Occitanie a été reprise ; la mention « Toulouse » ne l'a pas été, faute de source |
| pepite-oz-er | incubateur-pepite-ozer-grenoble | la région Auvergne-Rhône-Alpes a été reprise |
| incubateur-les-ecossolies | incubateur-les-ecossolies-nantes | conflit de région (Bretagne / Pays de la Loire) : le site officiel donne une adresse à Nantes (44200), donc Pays de la Loire et ville Nantes. Source : https://www.ecossolies.fr/ |
| incubateur-agoranov | incubateur-agoranov-deeptech | |
| incubateur-nubbo | incubateur-nubbo-deeptech, incubateur-nubbo-aerospace-ecosystem | |
| incubateur-eurasante | incubateur-eurasante-deeptech | |
| incubateur-technowest | incubateur-bordeaux-technowest, incubateur-bordeaux-technowest-health-ecosystem, incubateur-technowest-industrial-ecological-transition | |
| incubateur-atlanpole | incubateur-atlanpole-agri-food-ecosystem, incubateur-atlanpole-blue-green-ecosystems | |
| incubateur-bic-montpellier | incubateur-bic-montpellier-greentech | |
| incubateur-le-village-by-ca | incubateur-village-by-ca-network | |
| technopole-systematic-paris-region | incubateur-systematic-paris-region-ecosystem | la région Île-de-France a été reprise |

Gardées séparées, parce qu'il s'agit de programmes, de campus ou d'antennes distincts : Station F / Founders Program, EuraTechnologies / Blanchemaille, Paris&Co / Climate House, Belle de Mai / 1024 Deeptech, BIC Montpellier / BioIncubateur CEEI BioMédical, Eurasanté / Bio-Incubateur Eurasanté, Atlanpole / Nantes Tech et Atlanpole Biothérapies, les campus KEDGE (Bordeaux, Marseille, AgriFoodTech), NEOMA (Normandie / Reims), Mines Saint-Étienne TEAM (Saint-Étienne / Gardanne), La Ruche / La Ruche Bordeaux, les antennes Alter'Incub, Village by CA et Les Premières, et les fiches IHU, Carnot et service de valorisation d'un même institut (Imagine, Institut du Cerveau, Curie).

Non tranchés, laissés tels quels :
- `incubateur-singa` / `incubateur-singa-france` : le site wearesinga.org appartient à SINGA Global (Roubaix, d'après ses mentions légales). SINGA France est peut-être une association distincte : ce n'est pas vérifié.
- `incubateur-pulse` / `incubateur-pulse-montreuil` : on ne sait pas si c'est le siège ou une antenne.
- `incubateur-dauphine-psl-entrepreneurial-center` / `incubateur-incubateur-paris-dauphine-d-incubator` : même site, mais le lien entre les deux (programme ou structure mère) n'est pas établi.
- `accelerateur-matrice` / `incubateur-matris-matrice` : probablement la même structure parisienne, mais la première fiche n'a aucune source primaire.
- Anomalie constatée, hors doublons : `pui-impulse` porte la région « PACA » alors que sa ville est Lyon / Villeurbanne (PUI Lyon Saint-Étienne). Elle n'a pas été corrigée ici.

## Décisions du 2026-09-28 (3)

Toutes les pages citées ont été ouvertes le 2026-09-28 et sont ajoutées aux `sources` des fiches (consultées le 2026-09-28). Les identifiants (`id`) et les noms de fichiers ne changent pas.

Contrôles : `npx astro check` : 0 erreur, 0 avertissement (1 indication, préexistante). `npm run build` : réussi, 615 pages. Dans `dist`, la page Structures hospitalières et CHU compte toujours 41 fiches (38 `chu-*`, plus AP-HP, HCL et Gustave Roussy Transfert). Grand Est Développement apparaît sur la page Technopoles, pôles et clusters et n'est plus sur la page des incubateurs.

### 1. Grand Est Développement (`incubateur-grand-e-nov`) : changement de type

| champ | avant | après | preuve |
|---|---|---|---|
| type | incubateur | technopole | https://www.grandestdeveloppement.fr/ : « L'agence régionale au service de la transformation industrielle des entreprises et des territoires du Grand Est ». Missions affichées : soutenir l'offre de solutions de transformation, renforcer l'attractivité et réindustrialiser le territoire, accompagner les projets structurants. |
| notes | « ce classement reste à revoir » | le reclassement et sa raison sont expliqués | idem |

Pourquoi `technopole` : le schéma n'a pas de type « agence régionale de développement ». `organisme` correspond à la rubrique « Réseaux et portails nationaux », qui est nationale, et `financeur` ou `autre` n'ont pas de page dans /ecosysteme, donc la fiche y disparaîtrait. La rubrique `technopole` (« Technopoles, pôles et clusters : réseaux d'animation territoriale et de projets collaboratifs de R&D ») est la plus proche. Attention : sur la fiche, le libellé du type sera « Technopole ou cluster ». Si ce libellé ne convient pas, il faudrait créer un type dédié (décision du propriétaire). `section` (incubateurs) n'a pas été touchée, parce qu'aucune page ne s'en sert.

### 2. PUI IMPULSE (`pui-impulse`)

| champ | avant | après | preuve |
|---|---|---|---|
| region | PACA | Auvergne-Rhône-Alpes | https://www.pui-impulse.fr/presentation-pui-impulse (pied de page : « PUI IMPULSE Pôle Universitaire d'Innovation Lyon Saint-Étienne, Bâtiment I-Factory, 10 Av. Jean Capelle Ouest, 69100 Villeurbanne ») |
| departement | — | 69 | idem |
| adresse | — | Bâtiment I-Factory, 10 avenue Jean Capelle Ouest, 69100 Villeurbanne | idem |
| ville | Lyon, Villeurbanne | Villeurbanne | idem : seule Villeurbanne est prouvée comme adresse. Lyon reste présent dans `perimetre` (« Lyon Saint-Étienne ») |
| sources | — | mentions légales ajoutées | https://www.pui-impulse.fr/termes-et-conditions (site édité par PULSALYS, SIRET 79991741400028, Villeurbanne) |
| derniere_verification | 2026-09-22 | 2026-09-28 | |

La région « PACA » est celle de l'incubateur homonyme `incubateur-impulse`, que l'import initial avait confondu avec ce PUI. SIREN et SIRET restent vides : un PUI n'a pas de personnalité juridique, et le SIRET des mentions légales est celui de PULSALYS.

### 3. AP-HP et HCL : fiches existantes complétées, sans doublon

Aucune fiche `chu-ap-hp` ou `chu-hcl` n'a été créée. Les deux fiches existantes ont été remplies comme les fiches `chu-*` : fiche Réseau des CHU, site officiel, page recherche ou innovation, et registre. Elles passent à `tier: 1` et `statut_donnees: incomplet`, avec `stades: [recherche]`. La source tableur d'origine est conservée.

**`service-valorisation-ap-hp-ddrci`**

| champ | avant | après | preuve |
|---|---|---|---|
| nom | AP-HP (DDRCI) | AP-HP (DRCI) | https://recherche.aphp.fr/la-delegation-a-la-recherche-clinique-a-linnovation-de-lap-hp/ : « Direction de la Recherche Clinique, de l'Innovation des relations avec les universités et les organismes de recherche (DRCI) ». Le sigle DDRCI n'y apparaît pas. |
| nom_complet / sigle | — | Assistance publique - Hôpitaux de Paris / AP-HP | https://www.aphp.fr/ (titre de la page d'accueil) |
| site_web / page_utile | — | https://www.aphp.fr/ / page DRCI ci-dessus | |
| siren / siret | — | 267500452 / 26750045201928 | https://annuaire-entreprises.data.gouv.fr/entreprise/267500452 (catégorie 7364, active) ; https://www.chu-media.info/33-chru/assistance-publique-hopitaux-de-paris/ |
| adresse, departement, region | — | 55 BOULEVARD DIDEROT 75012 PARIS ; 75 ; Île-de-France | registre |
| nature | — | Établissement d'hospitalisation (catégorie 7364) | registre |
| tier / statut_donnees | 3 / a-verifier | 1 / incomplet | |

Pas lu : les mentions légales d'aphp.fr et la page « Transfert et innovation » de la DRCI. Le site renvoie les visites automatisées vers un CAPTCHA (Radware), qui n'a pas été contourné.

**`service-valorisation-hcl-innovation`**

| champ | avant | après | preuve |
|---|---|---|---|
| nom | HCL Innovation | HCL (Direction de l'innovation) | https://www.chu-lyon.fr/innovation : « une direction de l'innovation dédiée », créée en avril 2021 |
| nom_complet / sigle | — | Hospices Civils de Lyon / HCL | https://www.chu-lyon.fr/mentions-legales |
| site_web / page_utile | — | https://www.chu-lyon.fr/ / https://www.chu-lyon.fr/innovation | |
| siren / siret | — | 266900273 / 26690027300019 | mentions légales (« inscrits au répertoire SIREN sous le numéro 266900273 ») + https://annuaire-entreprises.data.gouv.fr/entreprise/266900273 |
| adresse, departement, region | — | AFFAIRES FINANCIERES 3 QUAI DES CELESTINS 69002 LYON ; 69 ; Auvergne-Rhône-Alpes | registre ; siège confirmé par les mentions légales |
| sources | tableur seul | + Réseau des CHU, site, mentions légales, innovation, https://www.chu-lyon.fr/recherche-en-sante, registre | |
| tier / statut_donnees | 3 / a-verifier | 1 / incomplet | |

### 4. Gustave Roussy Transfert (`service-valorisation-gustave-roussy-transfert`)

La fiche reste sur la page Structures hospitalières et CHU (`type: chu` inchangé).

| champ | avant | après | preuve |
|---|---|---|---|
| notes | « figure ici avec les structures hospitalières » | La fiche dit que c'est la structure de valorisation d'un centre de lutte contre le cancer (CLCC), et non d'un CHU. Elle signale aussi le conflit sur la forme juridique. | https://www.gustaveroussy.fr/ (« 1er centre de lutte contre le cancer en Europe ») ; https://www.gustaveroussy.fr/fr/grt (« dont elle est la filiale ») |
| nature | Société à responsabilité limitée, filiale de Gustave Roussy | Société anonyme à conseil d'administration (catégorie 5599 au répertoire SIRENE), filiale de Gustave Roussy | https://annuaire-entreprises.data.gouv.fr/entreprise/432439776 : catégorie 5599, avec un président du conseil d'administration et directeur général. La page anglaise dit « limited liability company » ; c'est le registre qui est retenu. |
| siren / siret | — | 432439776 / 43243977600019 | registre (immatriculée le 2000-07-10, active) |
| adresse, departement, region | — | 39 RUE CAMILLE DESMOULINS 94800 VILLEJUIF ; 94 ; Île-de-France | registre |
| site_web | — | https://www.gustaveroussy.fr/fr/grt | |
| statut_donnees / derniere_verification | a-verifier / 2026-09-24 | incomplet / 2026-09-28 | |

Données vérifiées et inchangées : `date_creation` 2000 (site et registre), capital de 200 200 € et actionnaire majoritaire (page anglaise). `tier` reste à 3.

### 5. CHR Metz-Thionville (`chu-chr-metz-thionville`)

Fiche conservée. La note est réécrite : l'établissement est membre du Réseau des CHU (l'un de ses 33 établissements), mais c'est un centre hospitalier régional, non universitaire, et non un CHU. Il est rangé sur la page parce qu'il appartient au réseau. Voir aussi le point 7 pour `nom_complet`.

### 6. CHU de Nice et CHU de Guyane

**`chu-nice` : complété**

| champ | avant | après | preuve |
|---|---|---|---|
| siren / siret | — | 260600705 / 26060070500040 | FINESS, https://finess.esante.gouv.fr/recherche (recherche par n° FINESS 060785011) : entité juridique « CTRE HOSPITALIER UNIVERSITAIRE DE NICE », SIREN 260 600 705, 4 avenue Reine Victoria. Les mentions légales (https://www.chu-nice.fr/mentions-legales/) placent le siège du CHU au 4, avenue Reine Victoria, Nice. Le registre (https://annuaire-entreprises.data.gouv.fr/entreprise/260600705) relie aussi ce SIREN au FINESS juridique 060785011. |
| adresse, departement, region | — | 4 AVENUE REINE VICTORIA 06000 NICE ; 06 ; Provence-Alpes-Côte d'Azur | registre et FINESS |
| nature | — | Établissement d'hospitalisation (catégorie 7364) | registre |
| statut_donnees | a-verifier | incomplet | FINESS lève l'ambiguïté du libellé « Centre hospitalier régional » |

`nom_complet` reste vide : le site n'écrit que « CHU de Nice », et le libellé FINESS est abrégé (« Ctre »).

**`chu-guyane` : SIREN toujours vide, `a-verifier`**

| champ | avant | après | preuve |
|---|---|---|---|
| nom_complet | — | Centre Hospitalier Universitaire de Guyane | https://www.chu-guyane.fr/mentions-legales |
| adresse | — | 03 avenue Alexis Blaise, BP 6006 – 97306 Cayenne Cedex | idem |
| departement | — | 973 | idem, et FINESS |
| notes | conflit décrit | conflit décrit avec le résultat FINESS | voir ci-dessous |

Le conflit subsiste entre deux sources primaires. Les mentions légales écrivent : « Centre Hospitalier Universitaire de Guyane, inscrite au répertoire SIREN sous le numéro 269 733 028 00 113 ». FINESS (https://finess.esante.gouv.fr/recherche) rattache pourtant le SIREN 269 733 028 au « CENTRE HOSPITALIER DE CAYENNE » (FINESS 970302022), toujours actif au registre. Il rattache l'entité « CHU DE GUYANE » (FINESS 970306809, 3 avenue Alexis Blaise) au SIREN 931 700 595, immatriculé le 2024-07-29 sous le nom « Centre hospitalier régional de Guyane (CHR) ». L'établissement ne publie pas ce second numéro. Il faut le confirmer directement auprès de lui.

### 7. `nom_complet` des CHU : nom écrit par l'établissement

Pour les 29 fiches `chu-*` qui portaient le libellé brut du registre, celui-ci est remplacé par le nom que l'établissement écrit sur son propre site. Le libellé du registre est conservé dans `notes` (« Libellé au registre : « … » »), sauf pour l'AP-HM et Rennes, dont la note le citait déjà. La page qui fait foi est ajoutée aux `sources`, sauf si elle y figurait déjà (page d'accueil).

| fiche | avant (registre) | après | page |
|---|---|---|---|
| chu-amiens-picardie | CENTRE HOSPITALIER UNIVERSITAIRE | Centre Hospitalier Universitaire Amiens-Picardie | https://www.chu-amiens.fr/mentions-legales/ |
| chu-angers | CENTRE HOSPITALIER UNIVERSITAIRE D'ANGERS | Centre hospitalier universitaire d'Angers | https://convergences.chu-angers.fr/ (site du CHU ; le site principal n'écrit que « CHU d'Angers ») |
| chu-ap-hm | CENTRE HOSPITALIER REGIONAL DE MARSEILLE | Assistance Publique - Hôpitaux de Marseille | https://fr.ap-hm.fr/ (titre de la page d'accueil ; les mentions légales écrivent « Assistance Publique – Hôpitaux Marseille (AP-HM) ») |
| chu-besancon | CHU BESANCON | CHU de Besançon | https://www.chu-besancon.fr/mentions-legales.html (« édité par le CHU de Besançon » ; aucune forme développée trouvée) |
| chu-bordeaux | CENTRE HOSPITALIER UNIVERSITAIRE DE BORDEAUX | Centre Hospitalier Universitaire de Bordeaux | https://www.chu-bordeaux.fr/ (titre) |
| chu-brest | CENTRE HOSPITALIER REGIONAL ET UNIVERSITAIRE DE BREST | Centre Hospitalier Régional et Universitaire de Brest | https://www.chu-brest.fr/mentions-legales (raison sociale) |
| chu-caen-normandie | CENTRE HOSPITALIER UNIVERSITAIRE DE CAEN NORMANDIE | Centre Hospitalier Universitaire de Caen Normandie | https://www.chu-caen.fr/mentions-legales/ |
| chu-chr-metz-thionville | CENTRE HOSPITAL REGION METZ THIONVILLE | Centre Hospitalier Régional Metz-Thionville | https://chr-metz-thionville.fr/a-propos/histoire-du-chr/ (nom de l'organisation déclaré dans les données structurées du site ; les mentions légales disent « CHR Metz-Thionville ») |
| chu-clermont-ferrand | CENTRE HOSPITALIER UNIVERSITAIRE | Centre hospitalier universitaire de Clermont-Ferrand | https://www.chu-clermontferrand.fr/sites/default/files/media/2022-01/Rapport%20d'activit%C3%A9%202017.pdf (rapport d'activité publié sur le site) |
| chu-dijon-bourgogne | CENTRE HOSPITALIER UNIVERSITAIRE DE DIJON | Centre Hospitalier Universitaire Dijon Bourgogne | https://www.chu-dijon.fr/le-chu-dijon-bourgogne |
| chu-grenoble-alpes | CENTRE HOSPITALIER UNIVERSITAIRE GRENOBLE ALPES | Centre Hospitalier Universitaire Grenoble Alpes | https://www.chu-grenoble.fr/mentions-legales |
| chu-guadeloupe | CENTRE HOSPITALIER UNIVERSITAIRE DE LA GUADELOUPE | Centre Hospitalier Universitaire de la Guadeloupe | https://www.chu-guadeloupe.fr/portal/mentions-legales/mentions-legales-10-322.html |
| chu-la-reunion | CENTRE HOSPITALIER UNIVERSITAIRE DE LA REUNION | Centre Hospitalier Universitaire de La Réunion | https://www.chu-reunion.fr/ (titre) |
| chu-lille | CENTRE HOSPITALIER UNIVERSITAIRE DE LILLE | Centre Hospitalier Universitaire de Lille | https://www.chu-lille.fr/mentions-legales/ |
| chu-limoges | CENTRE HOSPITALIER ET UNIVERSITAIRE DE LIMOGES | Centre Hospitalier Universitaire de Limoges | https://www.chu-limoges.fr/mentions-legales/ (« édité par le Centre Hospitalier Universitaire de Limoges ») |
| chu-martinique | CENTRE HOSPITALIER UNIVERSITAIRE DE LA MARTINIQUE | Centre Hospitalier Universitaire de Martinique | https://www.chu-martinique.fr/ (titre) |
| chu-montpellier | CENTRE HOSPITALIER UNIVERSITAIRE DE MONTPELLIER | Centre Hospitalier Universitaire de Montpellier | https://www.chu-montpellier.fr/fr/informations-pratiques/mentions-legales |
| chu-nancy | CENTRE HOSPITALIER REGIONAL UNIVERSITAIRE DE NANCY | Centre hospitalier régional universitaire de Nancy | https://www.chru-nancy.fr/mentions-legales/ |
| chu-nantes | CHU NANTES | Centre Hospitalier Universitaire de Nantes | https://www.chu-nantes.fr/ (bloc d'adresse) |
| chu-nimes | CENTRE HOSPITALIER UNIVERSITAIRE DE NIMES | Centre Hospitalier Universitaire de Nîmes | https://www.chu-nimes.fr/mentions-legales |
| chu-orleans | CENTRE HOSPITALIER UNIVERSITAIRE D ORLEANS | Centre Hospitalier Universitaire d'Orléans | https://www.chu-orleans.fr/mentions-legales/ |
| chu-poitiers | CENTRE HOSPITALIER UNIVERSITAIRE DE POITIERS | Centre Hospitalier Universitaire de Poitiers | https://www.chu-poitiers.fr/informations-legales/ |
| chu-reims | CENTRE HOSPITALIER UNIVERSITAIRE REIMS | Centre Hospitalier Universitaire de Reims | https://www.chu-reims.fr/mentions-legales |
| chu-rennes | CTRE HOSPITALIER UNIVERS PONTCHAILLOU | Centre Hospitalier Universitaire de Rennes | https://www.chu-rennes.fr/mentions-legales-6.html (« site officiel du Centre Hospitalier Universitaire de Rennes ») |
| chu-rouen | CENTRE HOSPITALIER UNIVERSITAIRE ROUEN | Centre Hospitalier Universitaire de Rouen | https://www.chu-rouen.fr/mentions-legales/ |
| chu-saint-etienne | CENTRE HOSPITALIER UNIVERSITAIRE | Centre Hospitalier Universitaire de Saint-Étienne | https://www.chu-st-etienne.fr/ (titre) |
| chu-strasbourg | LES HOPITAUX UNIVERSITAIRES DE STRASBOURG | Hôpitaux Universitaires de Strasbourg | https://www.chru-strasbourg.fr/mentions-legales/ |
| chu-toulouse | CENTRE HOSPITALIER UNIVERSITAIRE DE TOULOUSE | Centre hospitalier universitaire de Toulouse | https://www.chu-toulouse.fr/mentions-legales |
| chu-tours | CENTRE HOSPITALIER REGIONAL UNIVERSITAIRE DE TOURS | Centre Hospitalier Régional Universitaire de Tours | https://www.chu-tours.fr/mentions-legales/ |

Non concernées : `chu-guyane` (rempli au point 6), `chu-nice` (reste vide, voir point 6) et les GIRCI (leur nom venait déjà de leur site). Le repli « libellé du registre en minuscules » n'a servi pour aucune fiche : chaque établissement écrit son nom en entier quelque part sur son site, sauf Besançon et Nice, qui n'écrivent que la forme « CHU de … ».
