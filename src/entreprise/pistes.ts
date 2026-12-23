/**
 * Le moteur d'idées, sans IA. Module PUR.
 *
 * Chaque piste part d'une réponse du porteur (« pourquoi ») et finit par un
 * essai court (« test »). Ce sont des questions à poser au terrain, jamais des
 * faits sur un marché : aucune ne contient de chiffre qui ne vienne pas du
 * projet. Une piste devient une idée du projet quand le porteur la garde.
 */
import type { FamilleIdee, Idee, ModeleRevenu, Projet } from './modele.ts';
import type { ActeurCourt } from './donnees.ts';
import { hasard } from './analyse.ts';

export interface Piste { id: string; famille: FamilleIdee; titre: string; pourquoi: string; test: string; acteurs?: ActeurCourt[] }

export const FAMILLES: Record<FamilleIdee, { nom: string; question: string }> = {
  usage: { nom: 'Nouveaux usages', question: 'À quoi d’autre votre résultat pourrait-il servir ?' },
  client: { nom: 'Nouveaux clients', question: 'Qui d’autre a le même problème ?' },
  revenu: { nom: 'Façons de gagner de l’argent', question: 'Comment faire payer autrement ?' },
  partenaire: { nom: 'Partenaires', question: 'Avec qui aller plus vite ?' },
  financement: { nom: 'Financer autrement', question: 'D’où peut venir l’argent ?' },
  risque: { nom: 'Réduire un risque', question: 'Quel essai lèverait un doute ?' },
  autre: { nom: 'Autres idées', question: 'Tout le reste' },
};

/* ------------------------------------------------------------------ */
/* Secteurs d'application                                               */
/* ------------------------------------------------------------------ */

/** `cherche` : retrouve les pôles, Carnot, IRT et centres du site dont les domaines correspondent. */
export interface Secteur { cle: string; nom: string; gens: string; essai: string; cherche: RegExp; domaines: string[] }
export const SECTEURS: Secteur[] = [
  { cle: 'sante', nom: 'Santé', gens: 'les hôpitaux, les laboratoires d’analyses et les fabricants de dispositifs médicaux', essai: 'Montrer votre résultat à un soignant, puis à un fabricant de dispositifs. Noter ce que chacun demande en premier.', cherche: /sant[ée]|m[ée]dic|biotech|pharma/i, domaines: ['Santé et biotechnologies'] },
  { cle: 'agri', nom: 'Agriculture et alimentation', gens: 'les exploitations agricoles, les coopératives et les industriels de l’alimentation', essai: 'Passer une demi-journée dans une exploitation ou une coopérative et noter ce qui y est encore fait à la main.', cherche: /agri|aliment|agro|[ée]levage|aquacult/i, domaines: ['Agriculture et alimentation'] },
  { cle: 'energie', nom: 'Énergie', gens: 'les producteurs d’énergie, les gestionnaires de réseaux et les sites industriels', essai: 'Demander à un responsable de maintenance quelle panne ou quelle mesure lui coûte le plus de temps.', cherche: /[ée]nerg|nucl[ée]aire|d[ée]carbon|hydrog/i, domaines: ['Énergie'] },
  { cle: 'eau', nom: 'Eau et environnement', gens: 'les services des eaux, les bureaux d’études et les collectivités', essai: 'Appeler un service des eaux ou un bureau d’études : que contrôlent-ils, et à quelle fréquence ?', cherche: /\beau\b|environnement|d[ée]pollution|d[ée]chets|circulaire/i, domaines: ['Environnement et eau'] },
  { cle: 'batiment', nom: 'Bâtiment et ouvrages', gens: 'les entreprises de construction, les bureaux de contrôle et les gestionnaires d’ouvrages', essai: 'Accompagner une visite de contrôle et repérer l’étape la plus longue.', cherche: /construction|b[âa]timent|ferroviaire|infrastructures?$/i, domaines: [] },
  { cle: 'transport', nom: 'Automobile et mobilité', gens: 'les constructeurs, les équipementiers et les exploitants de transport', essai: 'Demander à un équipementier quel essai il refait à chaque nouveau modèle.', cherche: /automobile|mobilit|transport|ferroviaire/i, domaines: [] },
  { cle: 'aero', nom: 'Aéronautique et spatial', gens: 'les constructeurs, les ateliers de maintenance et les opérateurs de satellites', essai: 'Demander à un atelier de maintenance quelle inspection immobilise le plus longtemps un appareil.', cherche: /a[ée]ronaut|spatial|espace|drone/i, domaines: ['Aéronautique et spatial'] },
  { cle: 'defense', nom: 'Défense et sécurité', gens: 'les industriels de la défense, les secours et les exploitants de sites sensibles', essai: 'Demander à un exploitant de site sensible ce qu’il surveille aujourd’hui sans outil adapté.', cherche: /d[ée]fense|s[ée]curit|s[ûu]ret/i, domaines: [] },
  { cle: 'chimie', nom: 'Chimie et matériaux', gens: 'les fabricants de matériaux, de peintures, de plastiques ou de composites', essai: 'Proposer à un fabricant d’essayer votre résultat sur un seul de ses échantillons.', cherche: /chimi|mat[ée]riau|c[ée]ramiq|composite|extractive/i, domaines: ['Matériaux et chimie'] },
  { cle: 'usine', nom: 'Usines et fabrication', gens: 'les responsables de production, de maintenance et de contrôle qualité', essai: 'Visiter une ligne de production et demander où partent les pièces rebutées.', cherche: /manufactur|industrie du futur|proc[ée]d|m[ée]cani|robot/i, domaines: ['Mécanique et procédés'] },
  { cle: 'electronique', nom: 'Électronique et optique', gens: 'les fabricants de composants, de capteurs et d’instruments', essai: 'Montrer votre résultat à un fabricant de capteurs. Lui demander dans quel produit il l’imaginerait.', cherche: /[ée]lectroni|photoni|optique|laser|embarqu/i, domaines: ['Électronique et quantique', 'Physique, optique et instrumentation'] },
  { cle: 'numerique', nom: 'Numérique', gens: 'les éditeurs de logiciels et les services informatiques des grandes organisations', essai: 'Décrire votre résultat à un éditeur en deux phrases. Voir s’il cite un client qui en aurait besoin.', cherche: /num[ée]riqu|logiciel|donn[ée]es|intelligence artificielle/i, domaines: ['Numérique et logiciel', 'Intelligence artificielle et données'] },
  { cle: 'cosmetique', nom: 'Cosmétique', gens: 'les marques de soin, les fabricants à façon et les laboratoires de test', essai: 'Demander à un laboratoire de test quel essai ses clients trouvent trop long.', cherche: /cosm[ée]ti|parfum/i, domaines: [] },
  { cle: 'mer', nom: 'Mer et littoral', gens: 'les ports, les chantiers navals et les exploitants en mer', essai: 'Demander à un port ou à un chantier naval ce qu’il inspecte sous l’eau, et comment.', cherche: /\bmer\b|naval|marin|maritime|aquacult/i, domaines: [] },
  { cle: 'mode', nom: 'Textile et luxe', gens: 'les ateliers, les tisseurs et les maisons de mode', essai: 'Apporter un exemple de votre résultat dans un atelier et noter ce que l’on vous en dit.', cherche: /mode|luxe|textile/i, domaines: [] },
];

/** Les structures du site qui citent ce secteur : la région du porteur d'abord. */
export function acteursDe(s: Secteur, acteurs: ActeurCourt[], region: string, n = 3): ActeurCourt[] {
  return acteurs
    .filter((a) => a.groupe === 'industrie' && a.domaines.some((d) => s.cherche.test(d)))
    .sort((a, b) => Number(b.region === region) - Number(a.region === region) || a.nom.localeCompare(b.nom, 'fr'))
    .slice(0, n);
}

/* ------------------------------------------------------------------ */
/* Façons de gagner de l'argent, selon le type de résultat               */
/* ------------------------------------------------------------------ */

type Offre = { modele: ModeleRevenu; titre: string; test: string };
const OFFRES: Record<string, Offre[]> = {
  Logiciel: [
    { modele: 'abonnement', titre: 'Vendre un abonnement mensuel ou annuel', test: 'Proposer deux prix d’abonnement à trois clients et noter leur première réaction.' },
    { modele: 'usage', titre: 'Faire payer à l’analyse, au lieu d’un abonnement', test: 'Demander à trois clients combien d’analyses ils feraient en un mois.' },
    { modele: 'prestation', titre: 'Vendre d’abord le résultat : vous faites l’analyse pour le client', test: 'Vendre une première analyse, faite à la main avec votre outil.' },
    { modele: 'licence', titre: 'Placer votre moteur dans le logiciel d’un éditeur déjà installé', test: 'Lister les logiciels que vos clients ouvrent chaque jour et contacter un éditeur.' },
  ],
  Matériau: [
    { modele: 'prestation', titre: 'Vendre une étude sur la pièce du client avant de vendre le matériau', test: 'Proposer un essai payant sur un échantillon fourni par le client.' },
    { modele: 'vente', titre: 'Vendre de petites quantités à des laboratoires et des bureaux d’études', test: 'Demander à cinq équipes quelle quantité elles commanderaient pour un essai.' },
    { modele: 'licence', titre: 'Céder le droit de fabriquer à un industriel déjà équipé', test: 'Identifier trois fabricants qui ont déjà les machines nécessaires.' },
    { modele: 'redevance', titre: 'Toucher un pourcentage sur chaque pièce vendue par un partenaire', test: 'Demander au service de valorisation comment il fixe un taux de redevance.' },
  ],
  Procédé: [
    { modele: 'prestation', titre: 'Traiter les pièces du client dans votre atelier', test: 'Chiffrer un lot d’essai pour un premier client.' },
    { modele: 'licence', titre: 'Vendre une licence par site de production', test: 'Demander à deux industriels qui déciderait d’une licence chez eux.' },
    { modele: 'redevance', titre: 'Être payé au volume traité', test: 'Vérifier avec un industriel comment ce volume serait mesuré.' },
    { modele: 'vente', titre: 'Vendre l’équipement qui applique le procédé', test: 'Demander un devis à un fabricant de machines.' },
  ],
  Méthode: [
    { modele: 'prestation', titre: 'Vendre la méthode comme un service', test: 'Proposer une première mission courte, avec un résultat mesurable.' },
    { modele: 'abonnement', titre: 'Transformer la méthode en outil en ligne', test: 'Dessiner trois écrans et les montrer à un utilisateur.' },
    { modele: 'licence', titre: 'Autoriser des cabinets à l’utiliser sous licence', test: 'Demander à un cabinet ce qu’il lui faudrait pour l’appliquer seul.' },
    { modele: 'vente', titre: 'Vendre une formation à la méthode', test: 'Organiser une demi-journée pour cinq personnes.' },
  ],
  Dispositif: [
    { modele: 'vente', titre: 'Vendre l’appareil', test: 'Demander à trois acheteurs sur quel budget ils le paieraient.' },
    { modele: 'abonnement', titre: 'Louer l’appareil, entretien compris', test: 'Comparer avec un client l’achat et la location sur trois ans.' },
    { modele: 'usage', titre: 'Vendre la mesure plutôt que l’appareil', test: 'Proposer dix mesures payantes, faites par vous.' },
    { modele: 'licence', titre: 'Confier la fabrication à un fabricant sous licence', test: 'Contacter un fabricant qui vend déjà à vos clients.' },
  ],
  'Service scientifique': [
    { modele: 'prestation', titre: 'Vendre une mission à prix fixe', test: 'Écrire une offre d’une page : contenu, durée, prix.' },
    { modele: 'abonnement', titre: 'Vendre un nombre de jours réservés chaque année', test: 'Demander à un client régulier s’il préférerait un forfait annuel.' },
    { modele: 'vente', titre: 'Vendre des formations ou des guides tirés de vos missions', test: 'Repérer la question que l’on vous pose à chaque mission.' },
    { modele: 'licence', titre: 'Transformer votre savoir-faire en outil sous licence', test: 'Écrire la partie de votre travail qui se répète à l’identique.' },
  ],
};
OFFRES.Instrument = OFFRES.Dispositif;
OFFRES.Autre = [OFFRES.Méthode[0], OFFRES.Dispositif[0], { ...OFFRES.Procédé[1], titre: 'Autoriser une entreprise à exploiter votre résultat' }];

/* ------------------------------------------------------------------ */
/* Les pistes                                                           */
/* ------------------------------------------------------------------ */

const court = (t: string, n = 90) => { const x = t.trim().replace(/[ \t\r\n]+/g, ' ').replace(/[.;,]+$/, ''); return x.length > n ? `${x.slice(0, n).replace(/ \S*$/, '')}…` : x; };
const cite = (t: string, n?: number) => `« ${court(t, n)} »`;
const PUBLIC = /commune|mairie|h[ôo]pita|minist|universit|r[ée]gion|d[ée]partement|collectivit|public/i;

/** `graine` change les secteurs proposés : le bouton « D'autres usages ». */
export function pistes(p: Projet, acteurs: ActeurCourt[] = [], graine = 1): Piste[] {
  const l: Piste[] = [];
  const add = (id: string, famille: FamilleIdee, titre: string, pourquoi: string, test: string, a?: ActeurCourt[]) => l.push({ id, famille, titre, pourquoi, test, acteurs: a?.length ? a : undefined });
  const r = p.resultat;
  const seg = p.segments.find((s) => s.id === p.segmentPrincipal) ?? p.segments[0];
  const objet = r.solution || r.description;

  /* 1. Nouveaux usages : le même résultat, ailleurs. */
  if (objet) {
    const h = hasard(graine * 977);
    const autres = SECTEURS.filter((s) => !s.domaines.includes(p.domaine)).map((s) => ({ s, a: acteursDe(s, acteurs, p.region), k: h() }));
    /* D'abord les secteurs où le site connaît quelqu'un à qui en parler dans la région. */
    autres.sort((x, y) => Number(y.a.some((a) => a.region === p.region)) - Number(x.a.some((a) => a.region === p.region)) || x.k - y.k);
    const choix = graine === 1 ? autres.slice(0, 4) : [...autres].sort((x, y) => x.k - y.k).slice(0, 4);
    for (const { s, a } of choix)
      add(`usage-${s.cle}`, 'usage', `Et si cela servait dans le secteur « ${s.nom} » ?`, `Le même besoin existe peut-être chez ${s.gens}.`, s.essai, a);
  }
  if (r.type && r.type !== 'Service scientifique' && r.type !== 'Autre')
    add('usage-morceau', 'usage', 'Et si une seule partie de votre résultat suffisait ?', `Un ${r.type.toLowerCase()} complet demande du temps. Une fonction, une mesure ou un module peut se vendre avant le reste.`, 'Demander à un client quelle partie il utiliserait dès demain, même sans les autres.');

  /* 2. Clients. */
  if (seg) {
    if (seg.acheteur && seg.utilisateur && seg.acheteur !== seg.utilisateur)
      add('client-acheteur', 'client', `Écrire une offre pour ${cite(seg.acheteur, 60)}, pas seulement pour l’utilisateur`, `Vous avez noté deux personnes : ${cite(seg.utilisateur, 50)} utilise, ${cite(seg.acheteur, 50)} paie. Leurs raisons de dire oui sont différentes.`, 'Demander à l’acheteur comment il a justifié son dernier achat de ce type.');
    add('client-prestataire', 'client', 'Vendre à ceux qui servent déjà vos clients', `${cite(seg.nom || 'Votre segment', 60)} a sûrement des prestataires : bureaux d’études, intégrateurs, distributeurs. Un seul peut vous ouvrir plusieurs clients.`, 'Demander à trois clients le nom du prestataire qu’ils appelleraient pour ce problème.');
    add('client-etroit', 'client', 'Commencer par un groupe plus étroit', `Dans ${cite(seg.nom || 'votre segment', 60)}, certains souffrent plus que d’autres. Les premiers clients viennent souvent de là.`, 'Classer vos contacts selon le temps ou l’argent que le problème leur coûte, puis rappeler les trois premiers.');
    if (PUBLIC.test(`${seg.nom} ${seg.acheteur} ${seg.decideur}`))
      add('client-public', 'client', 'Préparer la vente à un organisme public', 'Un de vos clients est public. Il achète selon des règles et un calendrier qui peuvent allonger la première vente.', 'Demander au service achats la procédure et le délai pour un premier essai.');
  }
  for (const h of p.hypotheses.filter((x) => x.statut === 'contredite' && x.enonce).slice(0, 2))
    add(`client-h-${h.id}`, 'client', 'Retourner une hypothèse contredite', `Le terrain contredit ceci : ${cite(h.enonce, 120)} Quelqu’un se trouve peut-être dans la situation inverse.`, 'Reprendre les entretiens concernés et chercher ce que les personnes font à la place.');

  /* 3. Revenus. */
  const pris = new Set(p.finance.revenus.map((x) => x.modele));
  if (pris.has('hybride')) pris.add('abonnement');
  for (const o of (OFFRES[r.type] ?? []).filter((x) => !pris.has(x.modele)).slice(0, 3))
    add(`revenu-${o.modele}`, 'revenu', o.titre, `Votre résultat est de type « ${r.type.toLowerCase()} » et ${p.finance.revenus.length ? 'cette façon de vendre n’est pas dans votre simulation.' : 'aucun revenu n’est encore décrit.'}`, o.test);
  if (seg && !p.finance.revenus.some((x) => /pilote|essai/i.test(x.libelle)))
    add('revenu-pilote', 'revenu', 'Faire payer le premier pilote, même peu', 'Un client qui paie un essai prouve plus qu’un client qui le trouve intéressant. L’argent arrive aussi avant le produit fini.', 'Écrire une offre de pilote d’une page : durée, résultat attendu, prix.');

  /* 4. Partenaires. */
  const mien = SECTEURS.find((s) => s.domaines.includes(p.domaine));
  if (mien) {
    const a = acteursDe(mien, acteurs, p.region);
    if (a.length) add('partenaire-pole', 'partenaire', 'Présenter le projet à un pôle ou un centre de votre domaine', `Ces structures citent le domaine « ${mien.nom} » dans leur fiche. Elles réunissent des entreprises qui peuvent devenir clientes ou partenaires.`, 'Demander un premier échange et le nom de deux entreprises concernées par votre problème.', a);
  }
  const con = p.concurrents.find((c) => c.type === 'concurrent' && c.nom);
  if (con) add(`partenaire-${con.id}`, 'partenaire', `Et si ${cite(con.nom, 60)} devenait un partenaire ?`, con.limites ? `Vous avez noté sa limite : ${cite(con.limites, 100)} Votre résultat peut la combler, et cette entreprise a déjà les clients.` : 'Cette entreprise a déjà les clients. Votre résultat peut compléter son offre.', 'Regarder si elle a déjà noué des partenariats techniques, puis demander l’avis du service de valorisation avant tout échange.');
  if (p.voie !== 'licence' && p.pi.brevet === 'oui') add('partenaire-licence', 'partenaire', 'Accorder une licence pour les usages que vous ne viserez pas', 'Vous déclarez un brevet ou une demande. Un usage laissé de côté peut intéresser une autre entreprise.', 'Lister vos usages, garder le premier, et parler des autres au titulaire des droits.');

  /* 5. Financement. */
  if (!p.finance.financements.some((f) => f.type === 'subvention')) add('fin-subvention', 'financement', 'Chercher une aide avant d’ouvrir le capital', 'Aucune subvention n’est notée dans votre projet. Une subvention ne prend pas de part de l’entreprise.', 'Ouvrir « Financements » et garder deux aides ouvertes à votre stade.');
  if (p.finance.revenus.some((x) => x.delai > 0)) add('fin-acompte', 'financement', 'Demander un acompte à la commande', `Vous prévoyez d’être payé ${Math.max(...p.finance.revenus.map((x) => x.delai))} mois après la facture. Un acompte finance une partie du travail.`, 'Proposer un acompte au prochain client et noter sa réponse.');
  if (p.equipe.some((m) => m.statut === 'prevu')) add('fin-these', 'financement', 'Partager un recrutement avec un laboratoire', 'Vous prévoyez une embauche. Une thèse CIFRE ou un projet commun peut associer une entreprise et un laboratoire autour du même travail.', 'Demander au laboratoire si un sujet commun l’intéresse.');

  /* 6. Risques. */
  for (const [i, x] of r.incertitudes.split(/[.\n;]+/).map((t) => t.trim()).filter((t) => t.length > 8).slice(0, 2).entries())
    add(`risque-i${i}`, 'risque', `Un essai court pour lever un doute : ${cite(x, 70)}`, 'Vous avez écrit cette incertitude. Tant qu’elle reste ouverte, chaque lecteur du dossier posera la question.', 'Écrire l’essai, le résultat qui vous ferait changer d’avis, et la date à laquelle vous saurez.');
  if (p.segments.length === 1) add('risque-segment', 'risque', 'Décrire un deuxième groupe de clients', 'Tout le projet repose sur un seul groupe. S’il dit non, il n’y a pas de suite prévue.', 'Reprendre une piste « Nouveaux usages » et mener deux entretiens.');
  if (r.trl !== null && r.trl <= 4) add('risque-terrain', 'risque', 'Sortir du laboratoire plus tôt', `Vous situez la technologie au TRL ${r.trl}. Un essai imparfait chez un utilisateur apprend souvent ce qu’un essai de plus au laboratoire ne montre pas.`, 'Trouver un utilisateur qui accepte de voir une version incomplète.');
  if (p.equipe.length === 1) add('risque-seul', 'risque', 'Chercher un ou une associée', 'Une seule personne est notée dans l’équipe. Si elle s’arrête, le projet s’arrête.', 'Lister les compétences qui manquent, puis en parler à votre incubateur ou à votre service de valorisation.');

  const gardees = new Set(p.idees.map((i) => i.titre));
  return l.filter((x) => !gardees.has(x.titre));
}

/** Croise un secteur et une façon de vendre choisis par le porteur. */
export function croiser(p: Projet, s: Secteur, modele: string, acteurs: ActeurCourt[]): Piste {
  const objet = p.resultat.solution || p.resultat.description;
  return {
    id: `croise-${s.cle}-${modele}`, famille: 'usage', titre: `${s.nom} : ${modele.toLowerCase()}`,
    pourquoi: `${objet ? `${cite(objet, 110)} ` : ''}À imaginer pour ${s.gens}, avec cette façon de vendre : ${modele.toLowerCase()}.`,
    test: s.essai, acteurs: acteursDe(s, acteurs, p.region),
  };
}

/* ------------------------------------------------------------------ */
/* L'aide d'un assistant IA, choisi par le porteur : il copie, il colle   */
/* ------------------------------------------------------------------ */

export type ChampIA = 'domaine' | 'probleme' | 'solution' | 'clients' | 'concurrents' | 'revenus' | 'terrain' | 'equipe';
export const CHAMPS_IA: Record<ChampIA, string> = { domaine: 'Domaine et stade', probleme: 'Problème', solution: 'Solution', clients: 'Groupes de clients', concurrents: 'Solutions existantes', revenus: 'Façons de vendre', terrain: 'Hypothèses et leur état', equipe: 'Rôles dans l’équipe' };
export const DEMANDES = {
  usages: { nom: 'Trouver de nouveaux usages', texte: 'Propose dix usages de cette technologie dans des secteurs différents du mien. Pour chacun, dis quel problème concret elle réglerait et pour qui.' },
  clients: { nom: 'Trouver de nouveaux clients', texte: 'Propose dix groupes de clients précis qui pourraient avoir ce problème. Pour chacun, distingue l’utilisateur, l’acheteur et la personne qui décide.' },
  modeles: { nom: 'Imaginer d’autres façons de vendre', texte: 'Propose huit façons différentes de gagner de l’argent avec ce projet, y compris inhabituelles. Pour chacune, dis ce qu’il faudrait croire pour qu’elle marche.' },
  critique: { nom: 'Faire critiquer mon projet', texte: 'Joue le rôle d’un investisseur exigeant. Donne les dix faiblesses les plus sérieuses de ce projet et, pour chacune, l’essai le moins cher qui lèverait le doute.' },
  concurrents: { nom: 'Savoir quoi chercher chez les concurrents', texte: 'Propose dix types de solutions, directes ou détournées, que mes clients pourraient utiliser à ma place, avec les mots à chercher pour les trouver. N’invente aucun nom d’entreprise.' },
} as const;
export type Demande = keyof typeof DEMANDES;

export function demandeIA(p: Projet, demande: Demande, champs: Record<ChampIA, boolean>): string {
  const l = (n: string, v: (string | false | null | undefined)[]) => { const x = v.filter(Boolean); return x.length ? `${n} : ${x.join(' ; ')}` : ''; };
  const infos = [
    champs.domaine && l('Domaine', [p.domaine, p.resultat.type && `résultat de type ${p.resultat.type.toLowerCase()}`, p.resultat.trl !== null && `TRL ${p.resultat.trl}`]),
    champs.probleme && l('Problème', [court(p.resultat.probleme, 600)]),
    champs.solution && l('Solution', [court(p.resultat.solution, 600)]),
    champs.clients && l('Clients envisagés', p.segments.map((s) => [s.nom, s.besoin && `besoin : ${court(s.besoin, 160)}`].filter(Boolean).join(', '))),
    champs.concurrents && l('Solutions existantes', p.concurrents.map((c) => [c.nom, c.limites && `limite : ${court(c.limites, 120)}`].filter(Boolean).join(', '))),
    champs.revenus && l('Façons de vendre prévues', p.finance.revenus.map((r) => r.libelle || r.modele)),
    champs.terrain && l('Hypothèses', p.hypotheses.map((h) => `${court(h.enonce, 160)} (${h.statut === 'soutenue' ? 'soutenue par le terrain' : h.statut === 'contredite' ? 'contredite par le terrain' : 'pas encore tranchée'})`)),
    champs.equipe && l('Équipe', p.equipe.map((m) => m.role)),
  ].filter(Boolean);
  return [
    'Je prépare la création d’une entreprise à partir d’un résultat de recherche, en France.', '',
    ...(infos.length ? ['Mon projet :', ...infos.map((x) => `- ${x}`), ''] : []),
    DEMANDES[demande].texte, '',
    'Règles : n’invente aucun chiffre, aucune étude et aucun nom d’entreprise. Écris en français simple.',
    'Réponds seulement avec une ligne par idée, exactement dans ce format :', 'IDÉE | titre court | pourquoi | premier essai à faire',
  ].join('\n');
}

/** Relit la réponse collée. Accepte le format demandé, et à défaut une liste à puces ou numérotée. */
export function lireReponse(t: string): Pick<Idee, 'titre' | 'pourquoi' | 'test'>[] {
  const net = (x = '') => x.replace(/\*\*|__|`/g, '').trim().slice(0, 600);
  const lignes = t.slice(0, 60_000).split(/\r?\n/);
  const strict = lignes.filter((x) => /id[ée]e[^|]{0,12}\|/i.test(x)).map((x) => x.replace(/^\s*\|/, '').split('|').map((y) => net(y)))
    .map((c) => ({ titre: c[1] ?? '', pourquoi: c[2] ?? '', test: c[3] ?? '' })).filter((x) => x.titre && !/^titre( court)?$/i.test(x.titre));
  if (strict.length) return strict.slice(0, 30);
  return lignes.filter((x) => /^\s*([-*•]|\d+[.)])\s+\S/.test(x)).map((x) => net(x.replace(/^\s*([-*•]|\d+[.)])\s+/, '')))
    .map((x) => { const m = x.match(/^(.{4,110}?)(?:\s[:—–-]\s|\s:\s|: )(.+)$/); return m ? { titre: m[1].trim(), pourquoi: m[2].trim(), test: '' } : { titre: x.slice(0, 140), pourquoi: '', test: '' }; }).slice(0, 30);
}
