/*
 * Remplit les liens sortants des fiches, lot par lot, depuis les listes de tête
 * officielles.
 *
 * Règle zéro : rien n'est écrit ici qui n'ait été lu sur la source citée. Aucun
 * domaine deviné, aucune adresse reconstruite à partir du nom. Un lot ne porte
 * que ce que sa source affiche réellement.
 *
 * Le script est ré-exécutable : il n'écrit que ce qui change, et n'ajoute une
 * source qu'une seule fois. Le relancer après avoir ajouté un lot ne touche pas
 * aux précédents.
 *
 * Ce qu'un lot fait à une fiche :
 *   - pose site_web et/ou page_utile ;
 *   - ajoute la source, avec sa date de consultation ;
 *   - date la vérification ;
 *   - fait passer `a-verifier` à `incomplet` — le nom et le lien sont désormais
 *     confirmés sur une liste officielle, même si le reste manque encore.
 *     La fiche n'est pas « complète » pour autant : elle n'est simplement plus
 *     non vérifiée.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CONSULTE_LE = '2026-09-06';

const DOSSIER = fileURLToPath(new URL('../src/data/organisations/', import.meta.url));

/* ------------------------------------------------------------------ */
/* Les lots                                                            */
/* ------------------------------------------------------------------ */

const LOTS = [
  {
    nom: 'SATT',
    source: {
      url: 'https://www.satt.fr/societe-acceleration-transfert-technologies/',
      titre: 'Les SATT — Réseau SATT',
      consulte_le: '2026-09-06',
    },
    /* Chaque SATT publie son propre site : c'est lui qu'on enregistre. */
    fiches: {
      'satt-ast': { site_web: 'https://www.ast-innovations.com/' },
      'satt-axlr': { site_web: 'https://axlr.com/' },
      'satt-conectus': { site_web: 'https://www.conectus.fr/' },
      'satt-erganeo': { site_web: 'https://www.erganeo.com/' },
      'satt-linksium': { site_web: 'https://www.linksium.fr/' },
      'satt-ouest-valorisation': { site_web: 'https://www.ouest-valorisation.fr/' },
      'satt-pulsalys': { site_web: 'https://www.pulsalys.fr/' },
      'satt-lutech': { site_web: 'https://www.sattlutech.com/' },
      'satt-paris-saclay': { site_web: 'https://satt-paris-saclay.fr/' },
      'satt-nord': { site_web: 'https://sattnord.fr/' },
      'satt-sud': { site_web: 'https://www.sattse.com/' },
      'satt-sayens': { site_web: 'https://sayens.fr/' },
      'satt-toulouse-tech-transfer': { site_web: 'https://www.toulouse-tech-transfer.com/' },
    },
  },
  {
    nom: 'Instituts Carnot',
    source: {
      url: 'https://www.lereseaudescarnot.fr/fr/les-39-instituts-carnot/',
      titre: 'Les 39 instituts Carnot — Le réseau des Carnot',
      consulte_le: '2026-09-06',
    },
    /*
     * Le réseau ne publie pas le site propre de chaque institut, mais une page
     * par institut sur son propre domaine. C'est donc `page_utile` qui est
     * renseignée, et `site_web` reste null : inventer un domaine à partir du
     * nom serait exactement ce que la règle interdit.
     */
    fiches: Object.fromEntries(
      [
        ['carnot-3bcar', '3bcar'],
        ['carnot-agrifood-transition', 'agrifood-transition'],
        ['carnot-ap-hp', 'ap-hp'],
        ['carnot-arts', 'arts'],
        ['carnot-calym', 'calym'],
        ['carnot-cea-leti', 'cea-leti'],
        ['carnot-cea-list', 'cea-list'],
        ['carnot-cetim', 'cetim'],
        ['carnot-chimie-balard-cirimat', 'chimie-balard-cirimat'],
        ['carnot-clim-adapt', 'climadapt'],
        ['carnot-cognition', 'cognition'],
        ['carnot-curie-cancer', 'curie-cancer'],
        ['carnot-eau-environnement', 'eau-environnement'],
        ['carnot-energies-du-futur', 'energies-du-futur'],
        ['carnot-esp', 'esp'],
        ['carnot-france-futur-elevage', 'france-futur-elevage'],
        ['carnot-i2c', 'i2c-innovation-chimie-carnot'],
        ['carnot-iceel', 'iceel'],
        ['carnot-ifpen-ressources-energetiques', 'ifpen-ressources-energetiques'],
        ['carnot-ifpen-transports-energie', 'ifpen-transports-energie'],
        ['carnot-imagine', 'imagine'],
        ['carnot-ingenierie-lyon', 'ingenierielyon'],
        ['carnot-inria', 'inria'],
        ['carnot-institut-du-cerveau', 'institut-du-cerveau'],
        ['carnot-ipgg-microfluidique', 'ipgg-microfluidique'],
        ['carnot-isifor', 'isifor'],
        ['carnot-lsi', 'lsi'],
        ['carnot-m-i-n-e-s', 'mines'],
        ['carnot-mecd', 'mecd'],
        ['carnot-mers', 'mers'],
        ['carnot-mica', 'mica'],
        ['carnot-opale', 'opale'],
        ['carnot-pasteur-ms', 'pasteur-ms'],
        ['carnot-plant2pro', 'plant2pro'],
        ['carnot-polynat', 'polynat'],
        ['carnot-qualiment', 'qualiment'],
        ['carnot-star', 'star'],
        ['carnot-telecom-societe-numerique', 'telecom-societe-numerique'],
        ['carnot-voir-et-entendre', 'voir-et-entendre'],
      ].map(([id, slug]) => [
        id,
        { page_utile: `https://www.lereseaudescarnot.fr/fr/institut-carnot/${slug}` },
      ]),
    ),
  },
  /*
   * IRT et ITE : aucune fédération ne publie de liste avec les adresses. Chaque
   * site a donc été ouvert un par un, et n'est retenu que si la page se
   * présente elle-même comme l'institut en question. La source d'une fiche est
   * alors le site lui-même — ce qui suffit pour établir « voici leur adresse ».
   */
  {
    nom: 'IRT',
    source: null, // chaque fiche cite son propre site
    fiches: {
      'irt-systemx': { site_web: 'https://irt-systemx.fr/' },
      'irt-bioaster': { site_web: 'https://www.bioaster.org/' },
      'irt-jules-verne': { site_web: 'https://www.irt-jules-verne.fr/' },
      'irt-m2p': { site_web: 'https://www.irt-m2p.fr/' },
      'irt-nanoelec': { site_web: 'https://irtnanoelec.fr/' },
      'irt-railenium': { site_web: 'https://railenium.eu/' },
      'irt-saint-exupery': { site_web: 'https://www.irt-saintexupery.com/' },
      'irt-b-com': { site_web: 'https://b-com.com/' },
    },
  },
  {
    nom: 'ITE',
    source: null,
    fiches: {
      'ite-supergrid-institute': { site_web: 'https://www.supergrid-institute.com/' },
      'ite-vedecom': { site_web: 'https://www.vedecom.fr/' },
      'ite-france-energies-marines': { site_web: 'https://www.france-energies-marines.org/' },
      'ite-efficacity': { site_web: 'https://efficacity.com/' },
      'ite-ipvf': { site_web: 'https://www.ipvf.fr/' },
      /* nobatek.inef4.com redirige en 301 vers nobatek.com : meme organisation,
         nouvelle adresse. Le site ne mentionne plus « INEF4 ». */
      'ite-nobatek-inef4': { site_web: 'https://www.nobatek.com/' },
      'ite-ines-2s': {
        site_web: 'https://www.ines-solaire.org/',
        page_utile: 'https://www.ines-solaire.org/ines-2s/',
      },
    },
  },
  {
    nom: 'PEPITE',
    source: {
      url: 'https://www.pepite-france.fr/trouver-mon-pepite/',
      titre: 'Trouver mon Pépite — Pépite France',
      consulte_le: '2026-09-06',
    },
    /*
     * Deux cas, distingués un par un plutôt qu'en bloc :
     *  - le PEPITE a son propre domaine ou sous-domaine dédié -> `site_web` ;
     *  - le lien mène à une page DANS le site de l'établissement d'accueil, ou
     *    à l'accueil de celui-ci -> `page_utile`. Écrire l'accueil d'une
     *    université dans `site_web` reviendrait à affirmer que c'est le site du
     *    PEPITE, ce qui est faux.
     *
     * Trois PEPITE (Corse, Guyane, PACA Est) ne portent aucun lien sur la liste
     * nationale : ils restent sans adresse plutôt que d'en recevoir une déduite.
     */
    fiches: {
      'pepite-3ef': { site_web: 'http://www.pepite3ef.fr/' },
      'pepite-a2u': { site_web: 'https://www.pepitea2u.fr/' },
      'pepite-beelys': { site_web: 'https://centre-entrepreneuriat.universite-lyon.fr/' },
      'pepite-bfc': { site_web: 'http://pepite.univ-fcomte.fr/' },
      'pepite-bretagne': { site_web: 'https://www.pepitebretagne.fr/' },
      'pepite-centre-val-de-loire': { site_web: 'http://www.pepite-centre.fr/' },
      'pepite-champagne-ardenne': { site_web: 'https://www.pepite-champagne-ardenne.fr/' },
      'pepite-clermont-auvergne': { site_web: 'https://entrepreneuriat.uca.fr/' },
      'pepite-creaj-idf': { site_web: 'https://creaj-idf.univ-paris13.fr/' },
      'pepite-cy-entreprendre': { site_web: 'https://cy-entreprendre.fr' },
      'pepite-eca': { site_web: 'https://pepite-eca.fr/' },
      'pepite-etena': { site_web: 'https://etena.unistra.fr/' },
      'pepite-lille-hauts-de-france': { site_web: 'https://pepite-hautsdefrance.univ-lille.fr/' },
      'pepite-lr': { site_web: 'https://www.pepite-lr.fr/' },
      'pepite-mayotte': { site_web: 'https://pepite-mayotte.inook.website/fr' },
      'pepite-nord-aquitain': { site_web: 'https://pepite.unilim.fr/' },
      'pepite-normandie': { site_web: 'https://www.pepite-normandie.fr/' },
      'pepite-oz-er': { site_web: 'https://www.ozer-entrepreneuriat.fr/' },
      'pepite-pays-de-la-loire': { site_web: 'https://www.pepite-pdl.fr/' },
      'pepite-peel': { site_web: 'http://peel.univ-lorraine.fr/' },
      'pepite-peips': { site_web: 'https://pepite-peips.pepitizy.fr/fr' },
      'pepite-pon': { site_web: 'https://www.pepite-pon.fr/' },
      'pepite-provence': { site_web: 'https://pepiteprovence.fr/' },
      'pepite-reunion': { site_web: 'https://d2er.univ-reunion.fr/' },

      'pepite-antilles': { page_utile: 'http://pari.univ-antilles.fr/pepite/pepite-antilles-guyane' },
      'pepite-ecrin': {
        page_utile: 'https://www.univ-toulouse.fr/innover-et-entreprendre/entrepreneuriat-etudiant',
      },
      'pepite-hesam-entreprendre': {
        page_utile: 'https://www.cnam-entreprises.fr/pepite-hesam-entreprendre/',
      },
      'pepite-nouvelle-caledonie': { page_utile: 'https://unc.nc/universite/pepite/' },
      'pepite-psl': { page_utile: 'https://www.psl.eu/' },
      'pepite-sorbonne-universite': { page_utile: 'https://www.sorbonne-universite.fr/' },
    },
  },
  {
    nom: 'Organismes nationaux',
    source: null,
    /*
     * Chaque adresse a été ouverte et retenue seulement si la page se présente
     * elle-même comme l'organisation attendue.
     *
     * Les onze filiales et services de transfert nationaux (CNRS Innovation,
     * Inserm Transfert, INRAE Transfert, CEA Tech, Inria, IRD, Cirad, Onera,
     * BRGM, Ifremer, CNES) ne figurent PLUS ici : leurs adresses ont été
     * reprises le 2026-09-24 d'un document dédié, vérifiées une à une, puis
     * auditées. Les laisser dans ce lot ferait revenir, à chaque exécution,
     * d'anciennes adresses et une date de vérification antérieure.
     *
     * Absent assumé : Plug-In Labs, dispositif régional sans adresse nationale
     * unique à enregistrer.
     */
    fiches: {
      'organisme-reseau-curie': { site_web: 'https://www.curie.asso.fr/' },
      'organisme-bpifrance': { site_web: 'https://www.bpifrance.fr/' },
    },
  },
  {
    nom: 'PUI (vérifiés un par un)',
    source: null,
    /*
     * Un document de synthèse transmis donnait les 29 PUI avec leur
     * établissement porteur et un lien. Il n'a PAS été repris tel quel : le
     * contrôle en a montré au moins quatre erreurs d'attribution (IMPULSE
     * donné à Lorraine alors qu'il est à Lyon Saint-Étienne, IP3 à Poitiers
     * alors qu'il est à l'Institut Polytechnique de Paris, Med'Innov et
     * Provence intervertis entre Côte d'Azur et Aix-Marseille) et deux
     * adresses qui n'existent pas — pui.umontpellier.fr ne résout pas, et
     * psl.eu/innovation-psl renvoie 404.
     *
     * Ne sont donc écrits ici que les PUI dont la page a été ouverte et se
     * présente elle-même sous ce nom. Les autres attendent leur vérification :
     * une fiche sans lien est réparable, une fiche qui rattache un PUI à la
     * mauvaise université ne l'est pas.
     */
    fiches: {
      'pui-impulse': { site_web: 'https://www.pui-impulse.fr/' },
      'pui-cytransfer': { site_web: 'https://www.pui-cy-transfer.fr' },
      'pui-bluebox': {
        page_utile: 'https://www.univ-brest.fr/fr/page/pole-universitaire-dinnovation-blue-box',
      },
      'pui-sud-aquitaine-innovation': {
        page_utile: 'https://www.univ-pau.fr/fr/innovation/pole-universitaire-d-innovation.html',
      },
      /* Le document donnait IP3 a Poitiers : l'Institut Polytechnique de Paris
         annonce lui-meme le projet sous son nom. */
      'pui-ip3': {
        page_utile:
          'https://www.ip-paris.fr/actualites/le-pole-universitaire-dinnovation-ip3-laureat-de-lappel-projets-france-2030',
      },
      /* Le document donnait Med'Innov a Aix-Marseille : le PUI a son propre
         site, et se declare corso-azureen, porte par Universite Cote d'Azur. */
      'pui-med-innov': {
        site_web: 'https://pui-medinnov.fr/',
        page_utile: 'https://univ-cotedazur.fr/pui-medinnov',
      },
    },
  },
  {
    nom: 'PUI (établissements porteurs)',
    source: {
      document: 'Les 29 PUI en France - Liens Officiels et Établissements Porteurs.docx',
      titre: 'Liste des 29 PUI et de leurs établissements porteurs',
      consulte_le: '2026-09-06',
    },
    /*
     * Lien de l'établissement porteur, faute de site propre au PUI. C'est un
     * choix assumé du propriétaire du site : mieux vaut mener le visiteur à
     * l'université qui porte le pôle que nulle part.
     *
     * `page_utile` et non `site_web` : ces adresses sont celles d'une
     * université, pas celles du PUI. Les confondre ferait dire à la fiche que
     * le PUI possède ce site, ce qui est faux.
     *
     * Deux PUI restent volontairement sans lien : le document attribue
     * « Provence » à Avignon et « Innovation Alliance » à Côte d'Azur, alors
     * que Provence est piloté par Aix-Marseille et que Côte d'Azur porte
     * Med'Innov. Ces deux lignes sont croisées ; les écrire reviendrait à
     * rattacher un pôle à la mauvaise université.
     */
    fiches: {
      'pui-campus-innov': { page_utile: 'https://www.univ-lille.fr' },
      'pui-fitinnove': {
        page_utile: 'https://pole-universitaire-innovation.univ-grenoble-alpes.fr',
      },
      'pui-innorem': { page_utile: 'https://www.univ-reims.fr' },
      'pui-l-vorteks': { page_utile: 'https://www.unistra.fr' },
      'pui-loire-valley-innov': { page_utile: 'https://www.univ-tours.fr' },
      'pui-opencampusinnov': { page_utile: 'https://www.univ-rennes.fr' },
      'pui-polaris': { page_utile: 'https://www.univ-guyane.fr' },
      /* Le document donnait psl.eu/innovation-psl, qui renvoie 404 : on garde
         l'accueil de l'université, qui lui existe. */
      'pui-pole-psl-innovation': { page_utile: 'https://psl.eu' },
      'pui-predict': { page_utile: 'https://www.universite-paris-saclay.fr' },
      'pui-a': { page_utile: 'https://www.uca.fr' },
      'pui-asu': { page_utile: 'https://www.sorbonne-universite.fr' },
      'pui-bfc': { page_utile: 'https://www.ubfc.fr' },
      'pui-bordeaux': { page_utile: 'https://www.u-bordeaux.fr' },
      'pui-cap-i-terr': { page_utile: 'https://www.u-picardie.fr' },
      /* pui.umontpellier.fr ne resout pas : accueil de l'universite. */
      'pui-montpellier': { page_utile: 'https://www.umontpellier.fr' },
      'pui-nantes-universite': { page_utile: 'https://www.univ-nantes.fr' },
      'pui-normandie': { page_utile: 'https://www.normandie-univ.fr' },
      'pui-seville': { page_utile: 'https://www.univ-ag.fr' },
      'pui-universite-toulouse-innovation': { page_utile: 'https://www.univ-toulouse.fr' },
      'pui-valiotech': { page_utile: 'https://u-paris.fr' },
      'pui-valo-cite': { page_utile: 'https://www.u-pec.fr' },
    },
  },
];

/* ------------------------------------------------------------------ */
/* Écriture                                                            */
/* ------------------------------------------------------------------ */

/** Remplace la valeur d'une clé de premier niveau, en gardant les commentaires. */
function poserChamp(texte, cle, valeur) {
  const motif = new RegExp(`^${cle}: .*$`, 'm');
  if (!motif.test(texte)) throw new Error(`Champ ${cle} absent du fichier`);
  return texte.replace(motif, `${cle}: ${valeur}`);
}

/** Ajoute une source juste avant `derniere_verification`, si elle manque. */
function ajouterSource(texte, source) {
  if (texte.includes(source.url ?? source.document)) return texte;
  const bloc = [
    source.url ? `  - url: ${source.url}` : `  - document: "${source.document}"`,
    `    titre: "${source.titre.replace(/"/g, '\\"')}"`,
    `    consulte_le: ${source.consulte_le}`,
    'derniere_verification:',
  ].join('\n');
  return texte.replace(/^derniere_verification:/m, bloc);
}

const journal = { modifiees: 0, inchangees: 0, absentes: [] };

for (const lot of LOTS) {
  for (const [id, champs] of Object.entries(lot.fiches)) {
    const chemin = join(DOSSIER, `${id}.yaml`);
    let texte;
    try {
      texte = await readFile(chemin, 'utf8');
    } catch (e) {
      if (e.code === 'ENOENT') {
        journal.absentes.push(id);
        continue;
      }
      throw e;
    }

    const avant = texte;
    for (const [cle, valeur] of Object.entries(champs)) texte = poserChamp(texte, cle, valeur);
    /*
     * Sans liste de tête, la source est le site de l'organisation lui-même —
     * mais UNIQUEMENT s'il y en a un. Un lot qui ne pose que `page_utile`
     * (la page d'un tiers) écrivait ici `url: undefined` en toutes lettres,
     * ce que Zod refusait au build : "Invalid url". La fiche restait
     * silencieusement cassée jusqu'à ce que quelqu'un lance `astro dev`.
     */
    /* page_utile est une vraie URL (une page chez un tiers) : elle va dans
       `url`, pas dans `document`, qui est réservé aux sources hors ligne. */
    const source =
      lot.source ??
      (champs.site_web
        ? { url: champs.site_web, titre: "Site de l'organisation", consulte_le: CONSULTE_LE }
        : { url: champs.page_utile, titre: "Page de l'organisation chez un tiers", consulte_le: CONSULTE_LE });
    texte = ajouterSource(texte, source);
    texte = poserChamp(texte, 'derniere_verification', source.consulte_le);
    /* `a-verifier` devient `incomplet` : plus « non vérifié », pas « complet ». */
    texte = texte.replace(/^statut_donnees: a-verifier$/m, 'statut_donnees: incomplet');

    if (texte === avant) {
      journal.inchangees++;
      continue;
    }
    await writeFile(chemin, texte, 'utf8');
    journal.modifiees++;
  }
  console.log(`${lot.nom.padEnd(18)} ${Object.keys(lot.fiches).length} fiches visées`);
}

console.log(
  `\n${journal.modifiees} fiches modifiées, ${journal.inchangees} déjà à jour.` +
    (journal.absentes.length ? `\nIntrouvables : ${journal.absentes.join(', ')}` : ''),
);
