import { getEntry } from 'astro:content';
import { ARCHITECTURE, LIBELLES_TYPE } from './architecture';
import { organisationsActives } from './organisations';
import { slugRegion } from './qui-contacter-regles';
import { REGIONS_RELIEF } from './carte-relief';
import { regionsImplantation, VILLE_REGION } from './villes-regions';

/**
 * Les données de /ecosysteme/organisations : toutes les organisations
 * recensées, chacune avec ses régions, sa famille et ses domaines. Tout est
 * calculé depuis les fiches, à chaque build. Une organisation sans famille
 * casse le build : aucune ne peut disparaître de la page en silence.
 */

/** Hors des 18 régions : portée nationale ou européenne, siège à l'étranger. */
export const PARTOUT = 'france-et-ailleurs';

export interface LigneAnnuaire {
  id: string;
  nom: string;
  type: string;
  lieu: string | null;
  regions: string[];
  familles: string[];
  domaines: string[];
  /** Le texte cherché, sans accents ni majuscules. */
  cherche: string;
}
export interface Choix {
  cle: string;
  libelle: string;
  n: number;
}
export interface GroupeChoix {
  titre: string;
  choix: Choix[];
}

export const sansAccent = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/’/g, "'").toLowerCase();

/** « Paris, Lyon, Nantes et 7 autres villes ». */
function lieuDe(villes: string[]): string | null {
  if (!villes.length) return null;
  if (villes.length <= 4) return villes.join(', ');
  return `${villes.slice(0, 3).join(', ')} et ${villes.length - 3} autres villes`;
}

/*
 * Les domaines reprennent les six secteurs de « Qui contacter ? »
 * (src/data/qui-contacter.yaml). S'y ajoutent ici les mots propres aux
 * cabinets et les catégories numérotées des incubateurs, que l'outil ignore.
 */
const COMPLEMENTS: Record<string, { types: string[]; motif: RegExp }> = {
  sante: {
    types: ['chu', 'ihu', 'biocluster'],
    motif: /sant[ée]|biotech|medtech|healthtech|pharma|life sciences|sciences de la vie|cliniques?\b|diagnostic/i,
  },
  numerique: { types: [], motif: /num[ée]rique|\bIA\b|logiciel|digital/i },
  energie: { types: [], motif: /greentech|climat|[ée]nergie/i },
  materiaux: { types: [], motif: /mat[ée]riaux/i },
  transports: { types: [], motif: /a[ée]ronautique|spatial/i },
  agri: { types: [], motif: /agritech|foodtech|agroalimentaire|agriculture/i },
};

/** Villes étrangères écrites sans leur pays dans les fiches. */
const ETRANGER = new Set(['Luxembourg', 'Singapour']);

let memo: ReturnType<typeof construire> | null = null;
export const annuaire = () => (memo ??= construire());

async function construire() {
  const orgs = (await organisationsActives()).map((o) => o.data);
  const secteurs = ((await getEntry('quiContacter', 'outil'))?.data.questions.find((q) => q.cle === 'secteur')?.options ?? []).filter(
    (s) => s.cle !== 'autre',
  );

  /* ---------- Les familles, dans l'ordre du menu ---------- */
  const familles = ARCHITECTURE.flatMap((m) => m.categories)
    .map((c) => ({
      cle: c.slug,
      titre: c.titre,
      sous: c.financeurs
        ? [{ cle: c.slug, titre: c.titre, types: ['financeur', 'investisseur'] }]
        : c.sous.map((s) => ({ cle: `${c.slug}--${s.slug}`, titre: s.titre, types: s.types })),
    }))
    .filter((f) => f.sous.some((s) => s.types.length > 0));

  const inconnues = new Set<string>();
  const lignes: LigneAnnuaire[] = orgs
    .map((o) => {
      const nom = o.nom ?? o.nom_complet ?? o.id;
      const regions = regionsImplantation(o).map(slugRegion);
      if (!regions.length) for (const v of o.ville) if (!VILLE_REGION[v] && !v.includes('(') && !ETRANGER.has(v)) inconnues.add(v);
      const nationale = !regions.length || o.region === 'National' || o.region === 'Europe';
      const cles = familles.flatMap((f) => {
        const s = f.sous.filter((x) => x.types.includes(o.type));
        return s.length ? [f.cle, ...s.map((x) => x.cle)] : [];
      });
      if (!cles.length) throw new Error(`Annuaire : « ${o.id} » (type ${o.type}) n'est dans aucune famille du menu.`);
      const domaines = secteurs
        .filter((s) => {
          const plus = COMPLEMENTS[s.cle];
          return (
            s.fiches.includes(o.id) ||
            s.types.includes(o.type) ||
            plus?.types.includes(o.type) ||
            o.domaines.some((d) => s.domaines.includes(d) || plus?.motif.test(d))
          );
        })
        .map((s) => s.cle);
      return {
        id: o.id,
        nom,
        type: LIBELLES_TYPE[o.type]?.fiche ?? 'Organisation',
        lieu: lieuDe(o.ville),
        regions: nationale ? [...regions, PARTOUT] : regions,
        familles: [...new Set(cles)],
        domaines,
        cherche: sansAccent([...new Set([nom, o.nom_complet, o.sigle, ...o.ville])].filter(Boolean).join(' ')),
      };
    })
    .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  if (inconnues.size) console.warn(`Annuaire : villes sans région (src/lib/villes-regions.ts) : ${[...inconnues].join(', ')}`);

  /* ---------- Les listes des filtres, avec leur nombre ---------- */
  const compter = (champ: 'regions' | 'familles' | 'domaines', cle: string) => lignes.filter((l) => l[champ].includes(cle)).length;
  const reg = (r: { cle: string; nom: string }): Choix => ({ cle: r.cle, libelle: r.nom, n: compter('regions', r.cle) });
  const tri = (a: Choix, b: Choix) => a.libelle.localeCompare(b.libelle, 'fr');
  const OUTRE_MER = ['guadeloupe', 'martinique', 'guyane', 'la-reunion', 'mayotte'];
  const nc = reg({ cle: 'nouvelle-caledonie', nom: 'Nouvelle-Calédonie' });
  const regions: GroupeChoix[] = [
    { titre: 'Métropole', choix: REGIONS_RELIEF.filter((r) => !OUTRE_MER.includes(r.cle)).map(reg).sort(tri) },
    { titre: 'Outre-mer', choix: [...REGIONS_RELIEF.filter((r) => OUTRE_MER.includes(r.cle)).map(reg), nc].filter((c) => c.n).sort(tri) },
    { titre: 'Au-delà des régions', choix: [{ cle: PARTOUT, libelle: 'Partout en France et ailleurs', n: compter('regions', PARTOUT) }] },
  ];
  const connues = new Set(regions.flatMap((g) => g.choix.map((c) => c.cle)));
  for (const l of lignes) for (const r of l.regions) if (!connues.has(r)) throw new Error(`Annuaire : région inconnue « ${r} » (${l.id}).`);

  const plusieurs = familles.filter((f) => f.sous.length > 1);
  const seules = familles.filter((f) => f.sous.length === 1);
  const types: GroupeChoix[] = [
    ...plusieurs.map((f) => ({
      titre: f.titre,
      choix: [
        { cle: f.cle, libelle: `${f.titre} : toute la famille`, n: compter('familles', f.cle) },
        ...f.sous.map((s) => ({ cle: s.cle, libelle: s.titre, n: compter('familles', s.cle) })),
      ],
    })),
    { titre: 'Autres structures', choix: seules.map((f) => ({ cle: f.cle, libelle: f.titre, n: compter('familles', f.cle) })) },
  ];
  const domaines: Choix[] = secteurs.map((s) => ({ cle: s.cle, libelle: s.libelle, n: compter('domaines', s.cle) }));

  return { lignes, regions, types, domaines, total: lignes.length, partout: compter('regions', PARTOUT) };
}
