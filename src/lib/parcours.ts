/**
 * Parcours types — des enchaînements de dispositifs, stade par stade
 * (src/data/parcours). Lus par ParcoursTypes.astro, sur /financement/parcours
 * et sur l’accueil de /financement.
 *
 * Un parcours est une ILLUSTRATION éditoriale, pas une règle. Mais chacun de
 * ses maillons est une donnée : l’id d’une fiche de src/data/dispositifs. Ici,
 * au build, on vérifie que la fiche existe ET qu’elle couvre le stade où le
 * parcours la place (champ `stades` de la fiche). Sinon : le build échoue —
 * un parcours ne peut pas dire d’un dispositif ce que sa fiche ne dit pas.
 *
 * Aucun montant n’est écrit dans un parcours : ils sont lus dans la fiche
 * (montant_min / montant_max), et absents quand la fiche n’en publie pas.
 */
import { getCollection } from 'astro:content';
import { STADES } from '../content.config';
import { NOMS_STADES, type CleStade } from './stades';
import {
  CATEGORIES,
  fourchette,
  nomDispositif,
  numeroStade,
  posLog,
  tousLesDispositifs,
  urlDispositif,
  type Dispositif,
} from './financement';
import { logoDe } from './organisations';
import { TRACES, type NomIcone } from './icones';

export type Pictogramme = 'sante' | 'deeptech' | 'numerique' | 'doctorant';

/**
 * Les pictogrammes des parcours : même grammaire que src/lib/icones.ts
 * (cadre 24, trait 1,75, sans remplissage). Gardés ici plutôt que dans le jeu
 * commun : ils ne servent qu’aux parcours.
 */
export const PICTOGRAMMES: Record<Pictogramme, string> = {
  // La double hélice : le vivant.
  sante: 'M6.5 3c0 4.5 11 6.5 11 9s-11 4.5-11 9M17.5 3c0 4.5-11 6.5-11 9s11 4.5 11 9M8.5 6.5h7M8.5 17.5h7',
  // L’engrenage : la machine, l’industrie.
  deeptech:
    'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM10.5 3h3l.5 2.6 2 .9 2.2-1.5 2.1 2.1-1.5 2.2.9 2 2.6.5v3l-2.6.5-.9 2 1.5 2.2-2.1 2.1-2.2-1.5-2 .9-.5 2.6h-3l-.5-2.6-2-.9-2.2 1.5-2.1-2.1 1.5-2.2-.9-2L2.7 13.5v-3l2.6-.5.9-2-1.5-2.2 2.1-2.1 2.2 1.5 2-.9z',
  // Les chevrons : le code.
  numerique: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15',
  // Le doctorant : le tracé du jeu commun.
  doctorant: TRACES.doctorant,
};

export interface Etape {
  stade: CleStade;
  n: number;
  pourquoi: string;
  id: string;
  nom: string;
  href: string;
  operateur: string | null;
  logo: string | null;
  icone: NomIcone;
  categorie: string;
  montant: string | null;
  /** La barre du montant, sur l’échelle log commune 1 k€ – 100 M€ (0 à 100). */
  barre: { de: number; a: number; plein: boolean; ouvert: boolean } | null;
  ferme: boolean;
}

export interface Parcours {
  id: string;
  titre: string;
  pictogramme: Pictogramme;
  etapes: Etape[];
  /** Les six stades, chacun avec ses étapes (0, 1 ou plusieurs). */
  colonnes: { cle: CleStade; n: number; nom: string; etapes: Etape[] }[];
  /** Première et dernière colonne occupées (1 à 6). */
  premier: number;
  dernier: number;
}

function barreDe(d: Dispositif): Etape['barre'] {
  const { montant_min: min, montant_max: max } = d;
  if (max === null && min === null) return null;
  if (max !== null)
    return { de: min !== null ? posLog(min) * 100 : 0, a: posLog(max) * 100, plein: min !== null, ouvert: false };
  // « dès X » : la borne haute n’est pas publiée, la barre file jusqu’au bord.
  return { de: posLog(min!) * 100, a: 100, plein: false, ouvert: true };
}

let cache: Parcours[] | null = null;

export async function tousLesParcours(): Promise<Parcours[]> {
  if (cache) return cache;
  const dispositifs = new Map((await tousLesDispositifs()).map((d) => [d.id, d]));
  const entrees = (await getCollection('parcours'))
    .map((e) => e.data)
    .sort((a, b) => a.ordre - b.ordre || a.titre.localeCompare(b.titre, 'fr'));

  const erreurs: string[] = [];
  const liste: Parcours[] = entrees.map((p) => {
    const etapes: Etape[] = [];
    for (const e of p.etapes) {
      const d = dispositifs.get(e.dispositif);
      if (!d) {
        erreurs.push(`parcours « ${p.id} » : le dispositif « ${e.dispositif} » n’existe pas (src/data/dispositifs).`);
        continue;
      }
      if (!d.stades.includes(e.stade)) {
        erreurs.push(
          `parcours « ${p.id} » : « ${e.dispositif} » est placé en « ${e.stade} », mais sa fiche ne couvre que [${d.stades.join(', ') || 'aucun stade'}].`,
        );
        continue;
      }
      const cat = CATEGORIES[d.categorie];
      etapes.push({
        stade: e.stade,
        n: numeroStade(e.stade),
        pourquoi: e.pourquoi,
        id: d.id,
        nom: nomDispositif(d),
        href: urlDispositif(d.id),
        operateur: d.operateur_nom,
        logo: d.operateur ? logoDe(d.operateur) : null,
        icone: cat.icone,
        categorie: cat.nom,
        montant: fourchette(d.montant_min, d.montant_max),
        barre: barreDe(d),
        ferme: d.statut !== 'actif',
      });
    }
    const colonnes = STADES.map((cle, i) => ({
      cle,
      n: i + 1,
      nom: NOMS_STADES[cle],
      etapes: etapes.filter((x) => x.stade === cle),
    }));
    const occupees = colonnes.filter((c) => c.etapes.length > 0).map((c) => c.n);
    return {
      id: p.id,
      titre: p.titre,
      pictogramme: p.pictogramme,
      etapes,
      colonnes,
      premier: Math.min(...occupees),
      dernier: Math.max(...occupees),
    };
  });

  if (erreurs.length) throw new Error(`Parcours types invalides :\n- ${erreurs.join('\n- ')}`);
  cache = liste;
  return liste;
}
