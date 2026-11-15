/**
 * Les familles de cabinets de conseil.
 *
 * Source unique : la cartographie transmise par le propriétaire du site, où
 * chaque cabinet porte un « domaine ». Ces 26 intitulés sont recopiés ICI mot
 * pour mot — c'est la seule façon de garantir qu'aucun cabinet ne change de
 * camp par une reformulation. Le regroupement, lui, suit le MÉTIER réellement
 * exercé, lu dans la colonne « activités » de la même cartographie :
 *
 *  - le guichet fiscal français (CIR, CII, JEI) est un métier de dossier ; sur
 *    les vingt-deux lignes « Financement de l'innovation », le mot
 *    « stratégie » n'apparaît pas une seule fois ;
 *  - les lignes « Innovation / financement » emploient au contraire
 *    « stratégie », « valorisation », « accélération » : même outil fiscal,
 *    vendu dans une mission amont. L'ordre des mots de l'intitulé reflétait
 *    donc une vraie différence de positionnement ;
 *  - Horizon Europe est un troisième métier : consortiums, propositions en
 *    anglais, calendrier de la Commission ;
 *  - côté Life Sciences, la ligne de partage passe entre vendre une DÉCISION
 *    (due diligence, M&A, market access) et vendre une EXÉCUTION (procédés,
 *    qualité, réglementaire, essais) — deux carrières distinctes ;
 *  - le conseil scientifique, enfin, où c'est l'expertise elle-même qui est
 *    facturée : le débouché le plus direct pour un chercheur.
 *
 * Rien ici n'est déductible d'un cabinet en particulier. Ajouter une maison ne
 * demande que sa fiche ; ajouter un domaine inédit demande une ligne dans ce
 * fichier, faute de quoi le build s'arrête (voir Conseil.astro).
 */

export interface Famille {
  /** Clé stable : sert d'attribut HTML et d'identifiant de volet. */
  cle: string;
  nom: string;
  /** Une ligne, affichée sous le nom sur grand écran. */
  chapo: string;
  /** Intitulés « domaine » EXACTS de la cartographie, accents et casse compris. */
  domaines: string[];
}

/*
 * Aucune teinte par famille : une famille de cabinets n'est pas un stade, et
 * les couleurs de stade sont réservées aux stades (DESIGN.md). Les familles
 * s'affichent à l'encre ; c'est leur ordre et leur nom qui les distinguent.
 */
export const FAMILLES: Famille[] = [
  {
    cle: 'financement-cir',
    nom: 'Financement de l’innovation',
    chapo: 'CIR, CII, JEI, C3IV, aides publiques : le guichet du financement non dilutif.',
    domaines: [
      'Financement de l’innovation',
      'Conseil / innovation',
      'Financement / innovation',
    ],
  },
  {
    cle: 'conseil-innovation',
    nom: 'Conseil en innovation et projets R&D',
    chapo:
      'La mission amont : stratégie, montage et accélération de projets, le levier fiscal ensuite.',
    domaines: ['Innovation / financement', 'Innovation / deeptech', 'Innovation / investissement'],
  },
  {
    cle: 'europe',
    nom: 'Projets européens',
    chapo: 'Horizon Europe, consortiums multi-partenaires, financement public de la RDI.',
    domaines: ['Innovation / Europe', 'Financement / Europe'],
  },
  {
    cle: 'valorisation-pi',
    nom: 'Valorisation et transfert de technologie',
    chapo:
      'Licensing, brevets, propriété intellectuelle, plans d’exploitation, transfert.',
    domaines: ['Innovation / valorisation', 'Transfert de technologie', 'Financement / deeptech'],
  },
  {
    cle: 'life-sciences-strategie',
    nom: 'Stratégie et transactions en Life Sciences',
    chapo:
      'Vendre une décision : due diligence, M&A, pricing, accès au marché, transformation.',
    domaines: [
      'Stratégie / Life Sciences',
      'Life Sciences strategy',
      'Conseil / Life Sciences',
      'Stratégie / santé',
      'Conseil santé',
      'Stratégie industrielle / Life Sciences',
      'Innovation / transformation',
    ],
  },
  {
    cle: 'life-sciences-operations',
    nom: 'Opérations Life Sciences',
    chapo:
      'Vendre une exécution : essais cliniques, réglementaire, qualité, procédés, données.',
    domaines: ['Life Sciences', 'Life Sciences consulting', 'Life Sciences / industriel'],
  },
  {
    cle: 'conseil-scientifique',
    nom: 'Conseil scientifique et innovation santé',
    chapo:
      'L’expertise scientifique elle-même : biotech, vaccins, nutrition, healthtech, e-santé.',
    domaines: [
      'Innovation santé',
      'Innovation / Life Sciences',
      'Conseil scientifique',
      'Conseil scientifique / Life Sciences',
      'Conseil scientifique santé',
    ],
  },
];

/*
 * Index inversé, construit une fois. Un même domaine déclaré dans deux familles
 * est une FAUTE qui arrête le build : sans cette garde, le cabinet concerné
 * apparaîtrait deux fois dans l'annuaire, et le total afficherait plus de
 * cabinets que la cartographie n'en compte.
 */
const INDEX = new Map<string, Famille>();
for (const famille of FAMILLES) {
  for (const domaine of famille.domaines) {
    const deja = INDEX.get(domaine);
    if (deja) {
      throw new Error(
        `Domaine « ${domaine} » revendiqué par « ${deja.nom} » et « ${famille.nom} ». ` +
          `Un domaine appartient à une seule famille.`,
      );
    }
    INDEX.set(domaine, famille);
  }
}

/** La famille d'un domaine, ou `undefined` si l'intitulé est inconnu. */
export function familleDuDomaine(domaine: string): Famille | undefined {
  return INDEX.get(domaine);
}
