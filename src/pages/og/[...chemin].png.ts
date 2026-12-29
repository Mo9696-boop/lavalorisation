/**
 * /og/<adresse de la page>.png — l'image de partage de chaque page hors
 * Ressources (/og/accueil.png pour l'accueil). Dessin : lib/og-pages.ts.
 *
 * Les pages à couvrir ne sont pas recopiées ici : la liste des adresses vient
 * du `getStaticPaths` des pages elles-mêmes, et titre, rubrique et chapô des
 * mêmes données qu'elles (collections, lib/architecture.ts). Une page ajoutée
 * à une route existante a donc son image sans rien toucher ici.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import { ARCHITECTURE, LIBELLES_TYPE, sousUnique, type Categorie, type Menu, type SousCategorie } from '../../lib/architecture';
import { STADES } from '../../content.config';
import { NOMS_STADES, type CleStade } from '../../lib/stades';
import { nomLong, type Dispositif } from '../../lib/financement';
import { TOUS_LES_METIERS } from '../../lib/metiers';
import { toutesLesNewsletters } from '../../lib/newsletters';
import { boutonsParTypes } from '../../lib/organisations';
import { MISSION } from '../../lib/cvlab';
import { enPng } from '../../lib/og-ressources';
import { svgPage, type FicheOg } from '../../lib/og-pages';

type Chemins = { params: Record<string, string | undefined>; props?: Record<string, unknown> }[];
/** Le `getStaticPaths` d'une page .astro (export que le compilateur d'Astro conserve). */
const cheminsDe = async (m: Promise<unknown>) =>
  ((await m) as { getStaticPaths: () => Promise<Chemins> }).getStaticPaths();

const numero = (cle: string) => STADES.indexOf(cle as CleStade) + 1;
const titreMenu = (slug: string) => ARCHITECTURE.find((m) => m.slug === slug)?.titre ?? null;
const financement = ARCHITECTURE.find((m) => m.slug === 'financement')!;
const titreCat = (slug: string) => financement.categories.find((c) => c.slug === slug)!.titre;

/** La rubrique d'un type d'organisation : le menu dont une liste le montre. */
function rubriqueDuType(type: string): string | null {
  for (const m of ARCHITECTURE)
    for (const c of m.categories) if (c.sous.some((s) => s.types.includes(type))) return m.titre;
  return null;
}

/** Une page de l'arborescence ([...chemin].astro) : mêmes règles de titre que la page. */
async function ficheArborescence(p: Record<string, unknown>): Promise<FicheOg> {
  const genre = p.genre as 'menu' | 'categorie' | 'sous' | 'mdx';
  const menu = p.menu as Menu | undefined;
  const categorie = p.categorie as Categorie | undefined;
  const sous = p.sous as SousCategorie | undefined;
  if (genre === 'mdx') {
    const page = p.page as { id: string; data: { titre: string; description: string; annuaire?: { stades?: string[] } | null } };
    const cle = page.data.annuaire?.stades?.[0];
    const n = cle ? numero(cle) : 0;
    return {
      titre: page.data.titre,
      section: page.id.includes('/') ? titreMenu(page.id.split('/')[0]) : null,
      chapo: page.data.description,
      stades: n > 0 ? [n] : [],
      nomStade: n > 0 ? NOMS_STADES[cle as CleStade] : null,
    };
  }
  if (genre === 'menu') return { titre: menu!.titre, chapo: menu!.chapo };
  if (genre === 'categorie') return { titre: categorie!.titre, section: menu!.titre, chapo: categorie!.chapo };
  /* Une liste : la page de Conseil et de Pépite a un chapô ou un titre propres. */
  let titre = sous!.titre;
  if (sousUnique(menu!, categorie!) === sous) titre = categorie!.titre;
  else if (menu!.slug === 'carriere' && sous!.slug === 'pepite') {
    const n = (await boutonsParTypes(sous!.types)).length;
    if (n > 0) titre = `Les ${n} Pépite`;
  }
  const cabinets = sous!.types.length === 1 && sous!.types[0] === 'cabinet-conseil';
  return {
    titre,
    section: menu!.titre,
    /* Le chapô des cabinets est un long paragraphe : il ne tient pas sur l'image. */
    chapo: cabinets ? null : sous!.chapo,
  };
}

export const getStaticPaths: GetStaticPaths = async () => {
  const out: { params: { chemin: string }; props: { f: FicheOg } }[] = [];
  const ajouter = (chemin: string, f: FicheOg) => out.push({ params: { chemin }, props: { f: { ...f, adresse: chemin === 'accueil' ? '' : chemin } } });

  /* L'accueil : le logotype en grand et la phrase « Pour qui » de son en-tête. */
  ajouter('accueil', {
    titre: 'LaValorisation.com',
    accueil: true,
    chapo: 'Votre recherche mérite une suite.',
  });

  /* Menus, catégories, listes et pages MDX. */
  for (const c of await cheminsDe(import('../[...chemin].astro')))
    ajouter(c.params.chemin!, await ficheArborescence(c.props ?? {}));

  /* Les six pages de stade. */
  for (const cle of STADES) {
    const page = await getEntry('pages', `financement/${cle}`);
    const entree = await getEntry('stades', cle);
    const nom = NOMS_STADES[cle];
    ajouter(`financement/${cle}`, {
      titre: page?.data.titre ?? `Financer : ${nom}`,
      section: financement.titre,
      chapo: page?.data.description ?? entree?.data.accroche ?? null,
      stades: [numero(cle)],
      nomStade: nom,
    });
  }

  /* Les pages-outils de Financement : leur titre est celui de l'arborescence. */
  for (const slug of ['trouver', 'calendrier', 'theses', 'parcours'])
    ajouter(`financement/${slug}`, { titre: titreCat(slug), section: financement.titre });
  for (const slug of ['programmes-des-organismes', 'investisseurs'])
    ajouter(`financement/${slug}`, { titre: titreCat(slug), section: financement.titre, chapo: financement.categories.find((c) => c.slug === slug)!.chapo });

  /* Les pages de Ressources qui ne sont pas des fiches d'outil (contrats-types,
     événements, chiffres…) : celles que l'arborescence déclare avec `lien`. */
  const ressources = ARCHITECTURE.find((m) => m.slug === 'ressources')!;
  for (const c of ressources.categories)
    if (c.lien?.startsWith('/ressources/')) ajouter(c.lien.slice(1), { titre: c.titre, section: ressources.titre, chapo: c.chapo });

  /* L'annuaire complet, sous Écosystème. */
  const ecosysteme = ARCHITECTURE.find((m) => m.slug === 'ecosysteme')!;
  const toutes = ecosysteme.categories.find((c) => c.slug === 'organisations')!;
  ajouter('ecosysteme/organisations', { titre: toutes.titre, section: ecosysteme.titre, chapo: toutes.chapo });

  /* Les dispositifs : nom et stades couverts. */
  for (const e of await getCollection('dispositifs')) {
    const d = e.data as Dispositif;
    const stades = d.stades.map(numero).filter((n) => n > 0);
    ajouter(`financement/dispositif/${d.id}`, {
      titre: nomLong(d),
      section: financement.titre,
      chapo: d.resume,
      stades,
      nomStade: stades.length === 1 ? NOMS_STADES[d.stades[0]] : null,
    });
  }

  /* Les organisations : nom et type. */
  for (const e of await getCollection('organisations')) {
    const o = e.data;
    ajouter(`organisation/${o.id}`, {
      titre: o.nom ?? o.nom_complet ?? o.id,
      etiquette: LIBELLES_TYPE[o.type]?.fiche ?? o.type,
      section: rubriqueDuType(o.type) ?? 'Fiche',
    });
  }

  /* Les métiers : titre et « En une phrase ». */
  const carriere = titreMenu('carriere');
  for (const m of TOUS_LES_METIERS) {
    ajouter(`carriere/metiers/${m.slug}`, { titre: m.titre, section: carriere, chapo: m.mission, etiquette: m.famille.label });
  }

  /* Les newsletters. */
  const rubriqueNl = titreMenu('newsletters');
  ajouter('newsletters', { titre: 'Les newsletters', chapo: 'Les articles des trois newsletters, publiés sur LinkedIn.' });
  for (const n of await toutesLesNewsletters())
    ajouter(`newsletters/${n.id}`, { titre: n.nom, section: rubriqueNl, chapo: n.accroche ?? null });

  /* CVLab. */
  ajouter('cvlab', { titre: 'CVLab', chapo: MISSION });

  /* La recherche (src/pages/recherche.astro). Une page .astro sans paramètre
     ajoutée au site demande ici une ligne : sinon son image manque (404). */
  ajouter('recherche', { titre: 'Rechercher dans le site' });

  /* Qui contacter ? (src/pages/qui-contacter.astro). */
  ajouter('qui-contacter', {
    titre: 'Qui contacter ?',
    chapo: 'Quelques questions, puis la structure à contacter, pourquoi, et où trouver son contact.',
  });

  /* Mentions légales (src/pages/mentions-legales.astro). */
  ajouter('mentions-legales', { titre: 'Mentions légales', chapo: 'Un site indépendant. Chaque information a une source.' });

  /* Créer votre entreprise (src/pages/creer-votre-entreprise.astro). */
  ajouter('creer-votre-entreprise', { titre: 'Créer votre entreprise', chapo: 'Construisez votre projet, explorez vos scénarios et préparez votre dossier.' });
  ajouter('creer-votre-entreprise/atelier', { titre: 'Créer votre entreprise', chapo: 'L’atelier : projet, simulations, feuille de route et documents.' });

  /* Se former, Comparer les aides : pages .astro sans paramètre. */
  ajouter('carriere/se-former', { titre: 'Se former à la valorisation', section: titreMenu('carriere') });
  ajouter('financement/comparer', { titre: 'Comparer des aides', section: financement.titre });

  /* À propos (src/pages/a-propos.astro). */
  ajouter('a-propos', { titre: 'À propos', chapo: 'Mohamad Al Hajj, docteur en oncologie, à l’origine de LaValorisation.com.' });

  /* Une adresse en double ferait échouer le build en silence : on le dit. */
  const vus = new Set<string>();
  for (const c of out) {
    if (vus.has(c.params.chemin)) throw new Error(`Image de partage en double : /og/${c.params.chemin}.png`);
    vus.add(c.params.chemin);
  }
  return out;
};

export const GET: APIRoute = async ({ props }) => {
  const png = await enPng(svgPage((props as { f: FicheOg }).f));
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
