/**
 * Le parcours : huit étapes sur une ligne, et une à quatre questions courtes par
 * étape. Module PUR. Tout se déduit des réponses : rien n'est enregistré en plus
 * dans le projet.
 */
import { MODELES_REVENU, type CleModule, type Vue } from './reference.ts';
import { neuf, type ModeleRevenu, type OuiNon, type Projet } from './modele.ts';
import { deRecherche, NATURES_PROJET, phraseStade, vuesPour } from './nature.ts';
import { indicateurs } from './analyse.ts';
import { dateDuMois, type Resultat } from './finance.ts';
import { euros, moisLong, nombre, pluriel } from './format.ts';

export type CleEtape = Vue;
export type CleQuestion = 'nom' | 'nature' | 'resultat' | 'stade' | 'client' | 'probleme' | 'actuel' | 'droits' | 'propriete' | 'vente' | 'prix' | 'caisse' | 'depenses' | 'lieu' | 'planning' | 'document';
export interface Question { cle: CleQuestion; etape: CleEtape; titre: string; aide: string; repondu: (p: Projet) => boolean }

const principal = (p: Projet) => p.segments.find((s) => s.id === p.segmentPrincipal) ?? p.segments[0];
const nbDocuments = (p: Projet) => Object.values(p.documents).filter((d) => d.instantane !== null).length;
export const QUESTIONS: Question[] = [
  { cle: 'nom', etape: 'idee', titre: 'Comment s’appelle votre projet ?', aide: 'Un nom provisoire suffit, par exemple « Projet Capteur ». Vous pourrez le changer quand vous voulez.', repondu: (p) => !!p.nom.trim() },
  { cle: 'nature', etape: 'idee', titre: 'D’où part votre projet ?', aide: 'La suite s’adapte à votre réponse : les mots, les étapes et les aides proposées.', repondu: (p) => !!p.nature },
  { cle: 'resultat', etape: 'idee', titre: 'Que voulez-vous proposer ?', aide: 'Une ou deux phrases, comme si vous l’expliquiez à un ami. Pas de secret technique.', repondu: (p) => !!(p.resultat.description.trim() || p.resultat.solution.trim()) },
  { cle: 'stade', etape: 'idee', titre: 'Où en êtes-vous ?', aide: 'Prenez la phrase la plus proche de votre situation.', repondu: (p) => !!p.resultat.stade },
  { cle: 'client', etape: 'clients', titre: 'Qui en a besoin ?', aide: 'Un seul groupe pour commencer : des personnes ou des organisations qui ont le même problème.', repondu: (p) => !!principal(p)?.nom.trim() },
  { cle: 'probleme', etape: 'clients', titre: 'Quel problème réglez-vous pour eux ?', aide: 'Dites ce qui leur coûte du temps, de l’argent ou des erreurs aujourd’hui.', repondu: (p) => !!p.resultat.probleme.trim() },
  { cle: 'actuel', etape: 'clients', titre: 'Comment font-ils aujourd’hui ?', aide: 'Un cahier, un tableur, un autre produit. C’est ce que vous devez remplacer.', repondu: (p) => p.concurrents.some((c) => !!c.nom.trim()) },
  { cle: 'droits', etape: 'protection', titre: 'À qui appartient ce résultat ?', aide: 'Deux questions pour éviter l’erreur la plus coûteuse : publier trop tôt.', repondu: (p) => !!p.pi.origine && !!p.pi.publication },
  { cle: 'propriete', etape: 'protection', titre: 'Tout est-il bien à vous ?', aide: 'Le nom, le code, les images. Deux questions pour éviter une mauvaise surprise.', repondu: (p) => !!p.pi.titulaire && !!p.pi.tiers },
  { cle: 'vente', etape: 'ventes', titre: 'Comment gagnerez-vous de l’argent ?', aide: 'Prenez la façon la plus probable. Vous pourrez en ajouter d’autres.', repondu: (p) => p.finance.revenus.length > 0 },
  { cle: 'prix', etape: 'ventes', titre: 'À quel prix, et combien au départ ?', aide: 'Vos premières estimations. Vous les corrigerez après vos premiers entretiens.', repondu: (p) => p.finance.revenus.some((r) => r.volume !== null && (r.prix !== null || r.taux !== null)) },
  { cle: 'caisse', etape: 'argent', titre: 'De combien d’argent disposez-vous aujourd’hui ?', aide: 'Ce qui est déjà sur le compte pour ce projet. Écrivez 0 s’il n’y a rien.', repondu: (p) => p.finance.tresorerieInitiale !== null },
  { cle: 'depenses', etape: 'argent', titre: 'Combien allez-vous dépenser chaque mois ?', aide: 'Un ordre de grandeur suffit pour commencer.', repondu: (p) => p.equipe.some((m) => m.cout !== null) || p.finance.depenses.some((d) => d.montant !== null) },
  { cle: 'lieu', etape: 'aides', titre: 'Dans quel domaine, et dans quelle région ?', aide: 'Prenez le domaine de vos clients. L’outil ne montrera que les aides et les structures qui vont avec.', repondu: (p) => !!p.domaine && !!p.region },
  { cle: 'planning', etape: 'planning', titre: 'Partir d’un planning tout prêt ?', aide: 'L’outil pose les tâches dans l’ordre, à partir d’aujourd’hui et selon vos réponses.', repondu: (p) => p.taches.length > 0 },
  { cle: 'document', etape: 'dossier', titre: 'Que voulez-vous montrer ?', aide: 'L’outil remplit le document avec vos réponses. Vous le relisez, puis vous le téléchargez.', repondu: (p) => nbDocuments(p) > 0 },
];
/** Rien d'écrit encore : l'atelier s'ouvre sur la question du nom, quelle que soit l'adresse. */
export const estVierge = (p: Projet) => !p.nom.trim() && !p.resultat.description.trim() && !p.resultat.solution.trim() && !p.segments.length && p.finance.tresorerieInitiale === null && !p.equipe.length && !p.taches.length;
/** Sans façon de vendre, demander un prix n'a pas de sens. */
export const questionsPour = (p: Projet) => QUESTIONS.filter((q) => (q.cle === 'prix' ? p.finance.revenus.length > 0 : q.cle === 'droits' ? deRecherche(p) : q.cle === 'propriete' ? !deRecherche(p) : true));
/** Le titre d'une question, avec les mots du projet. */
const TITRES: Partial<Record<string, string>> = { recherche: 'Qu’avez-vous trouvé ?', logiciel: 'Que fait votre logiciel ?', idee: 'Quelle est votre idée ?', besoin: 'Quelle solution proposez-vous ?' };
export const titreQuestion = (q: { cle: CleQuestion; titre: string }, p: Projet) => (q.cle === 'resultat' && TITRES[p.nature]) || q.titre;

export interface Etape { cle: CleEtape; nom: string; sert: string; modules: CleModule[]; questions: Question[]; faites: number; finie: boolean; /** Un planning ou un document : on le crée, on ne répond pas à une question. */ acreer: boolean }
export function etapes(p: Projet): Etape[] {
  const l = questionsPour(p);
  return vuesPour(p).map((v) => {
    const questions = l.filter((q) => q.etape === v.cle); const faites = questions.filter((q) => q.repondu(p)).length;
    return { cle: v.cle, nom: v.nom, sert: v.sert, modules: v.modules, questions, faites, finie: faites === questions.length, acreer: v.cle === 'planning' || v.cle === 'dossier' };
  });
}
/** « Vous êtes ici » : la première étape à remplir. */
export const etapeIci = (p: Projet) => etapes(p).find((e) => !e.finie);

const OUI: Record<string, string> = { oui: 'oui', non: 'non' };
const dit = (nom: string, v: OuiNon) => (v ? `${nom} : ${OUI[v] ?? 'à éclaircir'}.` : '');
/** La réponse donnée, en quelques mots. Vide : pas encore de réponse. */
export function reponseA(q: CleQuestion, p: Projet): string {
  const f = p.finance; const r = f.revenus[0];
  switch (q) {
    case 'nom': return p.nom;
    case 'nature': return NATURES_PROJET.find((n) => n.cle === p.nature)?.nom ?? '';
    case 'resultat': return p.resultat.description || p.resultat.solution;
    case 'stade': return phraseStade(p);
    case 'client': return principal(p)?.nom ?? '';
    case 'probleme': return p.resultat.probleme;
    case 'actuel': return p.concurrents.map((c) => c.nom).filter(Boolean).slice(0, 3).join(', ');
    case 'droits': return [dit('Établissement public', p.pi.origine), dit('Présentation publique prévue', p.pi.publication)].filter(Boolean).join(' ');
    case 'propriete': return [dit('Droits clairs', p.pi.titulaire), dit('Éléments d’autres personnes', p.pi.tiers)].filter(Boolean).join(' ');
    case 'vente': return [...new Set(f.revenus.map((x) => MODELES_REVENU[x.modele].nom))].join(', ');
    case 'prix': return f.revenus.length > 1 ? pluriel(f.revenus.length, 'offre') : r && r.prix !== null && r.volume !== null ? `${euros(r.prix)} × ${nombre(r.volume)} par mois au départ` : r && r.volume !== null ? 'Détaillé dans « Prix et ventes »' : '';
    case 'caisse': return f.tresorerieInitiale === null ? '' : euros(f.tresorerieInitiale);
    case 'depenses': { const n = p.equipe.reduce((s, m) => s + (m.cout ?? 0), 0) + f.depenses.filter((d) => d.nature === 'recurrente').reduce((s, d) => s + (d.montant ?? 0), 0); return n ? `${euros(n)} par mois${p.equipe.length > 1 ? ', une fois toute l’équipe en place' : ''}` : p.equipe.length || f.depenses.length ? euros(0) : ''; }
    case 'lieu': return [p.domaine, p.region].filter(Boolean).join(', ');
    case 'planning': return p.taches.length ? pluriel(p.taches.length, 'tâche ou jalon', 'tâches et jalons') : '';
    case 'document': { const n = nbDocuments(p); return n ? pluriel(n, 'document créé', 'documents créés') : ''; }
  }
}

export interface EnClair { avant: string; gros: string; apres: string; ton: 'bien' | 'attention' }
/**
 * Les comptes dits en deux phrases, d'après les chiffres du porteur : ce qu'il
 * gagne en plus, ce qui lui manque, et jusqu'à quand. Le même texte partout.
 */
export function argentEnClair(p: Projet, r: Resultat): EnClair {
  const mois = (m: number) => moisLong(dateDuMois(p.finance.debut, m));
  const { equilibre } = indicateurs(r);
  const fin = r.mois[r.mois.length - 1].tresorerie;
  const depart = p.finance.tresorerieInitiale ?? 0;
  const ventes = r.mois.reduce((s, m) => s + m.encaisse, 0);
  const depenses = r.mois.reduce((s, m) => s + m.decaissements, 0);
  if (r.rupture === null) {
    if (ventes > depenses && depenses > 0) return {
      ton: 'bien', avant: 'En trois ans, vous gagnez', gros: `${euros(ventes - depenses)} de plus que vos dépenses`,
      apres: `${equilibre === 1 ? 'Vos ventes couvrent vos dépenses dès le premier mois.' : equilibre ? `Vos ventes couvrent vos dépenses à partir de ${mois(equilibre)}.` : `Votre compte ne descend jamais sous ${euros(r.minimum)}.`} Il vous reste ${euros(fin)} à la fin.`,
    };
    return {
      ton: 'bien', avant: 'Votre argent suffit pour', gros: 'les trois ans simulés',
      apres: depenses === 0 ? 'Aucune dépense n’est saisie pour l’instant.' : equilibre && fin >= depart ? `Vos ventes couvrent vos dépenses à partir de ${mois(equilibre)}. Il vous reste ${euros(fin)} à la fin.` : `Vous dépensez plus que vous ne gagnez, mais votre compte tient. Il vous reste ${euros(fin)} à la fin.`,
    };
  }
  const manque = euros(-r.minimum);
  if (equilibre) {
    const suite = fin > 0 ? ` Au bout de trois ans, il vous reste ${euros(fin)}.` : '';
    const quand = mois(equilibre);
    return r.rupture === 1
      ? { ton: 'attention', avant: 'Vos ventes couvrent vos dépenses à partir de', gros: quand, apres: `Avant cela, il vous manque ${manque} pour payer vos dépenses.${suite}` }
      : { ton: 'attention', avant: 'Votre argent suffit jusqu’à', gros: mois(r.rupture - 1), apres: `Il vous manque ${manque} pour tenir jusqu’à ce que vos ventes couvrent vos dépenses, en ${quand}.${suite}` };
  }
  return {
    ton: 'attention', ...(r.rupture === 1 ? { avant: 'Vous n’avez pas encore de quoi payer', gros: 'vos dépenses du premier mois' } : { avant: 'Votre argent suffit jusqu’à', gros: mois(r.rupture - 1) }),
    apres: ventes > 0 ? `Vos ventes ne couvrent pas encore vos dépenses. Pour tenir trois ans, il vous manque ${manque}.` : `Aucune vente n’est comptée pour l’instant. Pour tenir trois ans, il vous manque ${manque}.`,
  };
}

/** Un seul salaire, une seule dépense : la réponse rapide s'écrit dans la vraie fiche. */
export function poserSalaire(d: Projet, cout: number | null) {
  if (d.equipe[0]) d.equipe[0].cout = cout; else if (cout !== null) d.equipe.push({ ...neuf.membre(), role: 'Équipe de départ', statut: 'present', cout });
}
export function poserDepense(d: Projet, montant: number | null) {
  if (d.finance.depenses[0]) d.finance.depenses[0].montant = montant; else if (montant !== null) d.finance.depenses.push({ ...neuf.depense(), libelle: 'Autres dépenses (total de départ)', categorie: 'autre', montant });
}
export function poserVente(d: Projet, modele: ModeleRevenu) {
  const x = d.finance.revenus[0];
  if (x) x.modele = modele; else d.finance.revenus.push({ ...neuf.revenu(), libelle: 'Première offre', modele, evolution: 'unites', croissance: 0, debut: 9 });
}
