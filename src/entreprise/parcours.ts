/**
 * Le parcours : huit étapes sur une ligne. Dans chaque étape, une à quatre questions
 * courtes suffisent à la remplir ; d'autres, facultatives (`PLUS`), enrichissent les
 * documents. Module PUR. Tout se déduit des réponses : rien n'est enregistré en plus
 * dans le projet.
 */
import { MODELES_REVENU, PORTEURS, STATUTS_FINANCEMENT, VOIES, type CleModule, type Vue } from './reference.ts';
import { neuf, type Concurrent, type ModeleRevenu, type OuiNon, type Projet, type Segment } from './modele.ts';
import { deRecherche, horsRecherche, NATURES_PROJET, phraseStade, vuesPour } from './nature.ts';
import { indicateurs } from './analyse.ts';
import { dateDuMois, tailleMarche, type Resultat } from './finance.ts';
import { euros, moisLong, nombre, pluriel } from './format.ts';

export type CleEtape = Vue;
export type ClePlus = 'vendre' | 'forme' | 'prouve' | 'incertain' | 'entreprise' | 'moment' | 'limites' | 'consequence' | 'promesse' | 'decide' | 'autres' | 'taille' | 'terrain' | 'titres' | 'accords' | 'voie' | 'regles' | 'canaux' | 'cout' | 'partenaires' | 'moyens' | 'equipe' | 'achats' | 'fonds' | 'cherche' | 'situation' | 'nouveaute' | 'retenir' | 'jalons' | 'risques';
export type CleEssentielle = 'nom' | 'nature' | 'resultat' | 'stade' | 'client' | 'probleme' | 'actuel' | 'droits' | 'propriete' | 'vente' | 'prix' | 'caisse' | 'depenses' | 'lieu' | 'planning' | 'document';
export type CleQuestion = CleEssentielle | ClePlus;
export interface Question { cle: CleQuestion; etape: CleEtape; titre: string; aide: string; repondu: (p: Projet) => boolean }

const principal = (p: Projet) => p.segments.find((s) => s.id === p.segmentPrincipal) ?? p.segments[0];
/** Le rôle provisoire, tant que le porteur n'a donné qu'un total de salaires. */
const DEPART = 'Équipe de départ';
const nbDocuments = (p: Projet) => Object.values(p.documents).filter((d) => d.instantane !== null).length;
const chiffree = (r: Projet['finance']['revenus'][number]) => r.volume !== null && (r.prix !== null || r.taux !== null);
/** Le nom d'une façon de vendre, tel que le porteur l'a écrit. */
export const nomOffre = (r: { libelle: string; modele: ModeleRevenu }) => r.libelle.trim() || MODELES_REVENU[r.modele].nom;
export const QUESTIONS: Question[] = [
  { cle: 'nom', etape: 'idee', titre: 'Comment s’appelle votre projet ?', aide: 'Un nom provisoire suffit, par exemple « Projet Capteur ». Vous pourrez le changer quand vous voulez.', repondu: (p) => !!p.nom.trim() },
  { cle: 'nature', etape: 'idee', titre: 'D’où part votre projet ?', aide: 'La suite s’adapte à votre réponse : les mots, les étapes et les aides proposées.', repondu: (p) => !!p.nature },
  { cle: 'resultat', etape: 'idee', titre: 'Que voulez-vous proposer ?', aide: 'Une ou deux phrases, comme si vous l’expliquiez à un ami. Pas de secret technique.', repondu: (p) => !!(p.resultat.description.trim() || p.resultat.solution.trim()) },
  { cle: 'stade', etape: 'idee', titre: 'Où en êtes-vous ?', aide: 'Prenez la phrase la plus proche de votre situation.', repondu: (p) => !!p.resultat.stade },
  { cle: 'client', etape: 'clients', titre: 'Qui en a besoin ?', aide: 'Cliquez tous ceux qui ont ce problème. Le premier sera votre client principal.', repondu: (p) => !!principal(p)?.nom.trim() },
  { cle: 'probleme', etape: 'clients', titre: 'Quel problème réglez-vous pour eux ?', aide: 'Dites ce qui leur coûte du temps, de l’argent ou des erreurs aujourd’hui.', repondu: (p) => !!p.resultat.probleme.trim() },
  { cle: 'actuel', etape: 'clients', titre: 'Comment font-ils aujourd’hui ?', aide: 'Un cahier, un tableur, un autre produit. C’est ce que vous devez remplacer.', repondu: (p) => p.concurrents.some((c) => !!c.nom.trim()) },
  { cle: 'droits', etape: 'protection', titre: 'À qui appartient ce résultat ?', aide: 'Deux questions pour éviter l’erreur la plus coûteuse : publier trop tôt.', repondu: (p) => !!p.pi.origine && !!p.pi.publication },
  { cle: 'propriete', etape: 'protection', titre: 'Tout est-il bien à vous ?', aide: 'Le nom, le code, les images. Deux questions pour éviter une mauvaise surprise.', repondu: (p) => !!p.pi.titulaire && !!p.pi.tiers },
  { cle: 'vente', etape: 'ventes', titre: 'Comment gagnerez-vous de l’argent ?', aide: 'Cochez toutes les façons que vous envisagez. Chacune aura son prix.', repondu: (p) => p.finance.revenus.length > 0 },
  { cle: 'prix', etape: 'ventes', titre: 'À quel prix, et combien au départ ?', aide: 'Vos premières estimations. Vous les corrigerez après vos premiers entretiens.', repondu: (p) => p.finance.revenus.length > 0 && p.finance.revenus.every(chiffree) },
  { cle: 'caisse', etape: 'argent', titre: 'De combien d’argent disposez-vous aujourd’hui ?', aide: 'Ce qui est déjà sur le compte pour ce projet. Écrivez 0 s’il n’y a rien.', repondu: (p) => p.finance.tresorerieInitiale !== null },
  { cle: 'depenses', etape: 'argent', titre: 'Combien allez-vous dépenser chaque mois ?', aide: 'Un ordre de grandeur suffit pour commencer.', repondu: (p) => p.equipe.some((m) => m.cout !== null) || p.finance.depenses.some((d) => d.montant !== null) },
  { cle: 'lieu', etape: 'aides', titre: 'Dans quel domaine, et dans quelle région ?', aide: 'Prenez le domaine de vos clients. L’outil ne montrera que les aides et les structures qui vont avec.', repondu: (p) => !!p.domaine && !!p.region },
  { cle: 'planning', etape: 'planning', titre: 'Partir d’un planning tout prêt ?', aide: 'L’outil pose les tâches dans l’ordre, à partir d’aujourd’hui et selon vos réponses.', repondu: (p) => p.taches.length > 0 },
  { cle: 'document', etape: 'dossier', titre: 'Que voulez-vous montrer ?', aide: 'L’outil remplit le document avec vos réponses. Vous le relisez, puis vous le téléchargez.', repondu: (p) => nbDocuments(p) > 0 },
];
const plein = (...v: (string | null | undefined)[]) => v.some((x) => !!x?.trim());
/** Les questions facultatives, posées à la suite quand l'essentiel de l'étape est dit. */
export const PLUS: Question[] = [
  { cle: 'vendre', etape: 'idee', titre: 'Concrètement, que recevra le client ?', aide: 'Un objet, un accès, un rapport, une visite. Ce qu’il aura entre les mains.', repondu: (p) => plein(p.resultat.solution) },
  { cle: 'forme', etape: 'idee', titre: 'Qu’est-ce qui existe déjà ?', aide: 'Même incomplet, un premier essai compte.', repondu: (p) => plein(p.resultat.type) && !!p.resultat.prototype },
  { cle: 'prouve', etape: 'idee', titre: 'Qu’avez-vous déjà vérifié ?', aide: 'Un essai, une mesure, un retour d’utilisateur. C’est ce qui rassure un lecteur.', repondu: (p) => plein(p.resultat.demontre) },
  { cle: 'incertain', etape: 'idee', titre: 'Qu’est-ce qui reste incertain ?', aide: 'Le dire vous-même inspire plus confiance que de l’oublier.', repondu: (p) => plein(p.resultat.incertitudes) },
  { cle: 'entreprise', etape: 'idee', titre: 'Et l’entreprise ?', aide: 'Son nom, même provisoire, et si elle existe déjà.', repondu: (p) => plein(p.nomEntreprise) || !!p.entrepriseCreee },
  { cle: 'moment', etape: 'clients', titre: 'Quand ce problème arrive-t-il ?', aide: 'Un problème fréquent se vend mieux qu’un problème rare.', repondu: (p) => plein(principal(p)?.frequence, principal(p)?.situation) },
  { cle: 'limites', etape: 'clients', titre: 'Qu’est-ce qui ne va pas avec ce qu’ils utilisent ?', aide: 'Cliquez tout ce qui est vrai.', repondu: (p) => plein(principal(p)?.limites) },
  { cle: 'consequence', etape: 'clients', titre: 'Que se passe-t-il si rien ne change ?', aide: 'Cliquez tout ce qui est vrai.', repondu: (p) => plein(principal(p)?.consequence) },
  { cle: 'promesse', etape: 'clients', titre: 'Que leur permettez-vous de faire ?', aide: 'Terminez les phrases. L’outil les assemble en une présentation courte.', repondu: (p) => plein(p.proposition.benefice) && plein(p.proposition.approche) },
  { cle: 'decide', etape: 'clients', titre: 'Qui utilise, qui paie, qui décide ?', aide: 'C’est parfois la même personne. Écrivez une fonction, pas un nom.', repondu: (p) => plein(principal(p)?.utilisateur, principal(p)?.acheteur, principal(p)?.decideur) },
  { cle: 'autres', etape: 'clients', titre: 'Que valent les solutions qui existent ?', aide: 'Leur prix et leurs points forts. Vos documents en font un tableau.', repondu: (p) => p.concurrents.some((c) => plein(c.prix, c.forces)) },
  { cle: 'taille', etape: 'clients', titre: 'Combien de clients pourraient acheter ?', aide: 'Un ordre de grandeur suffit. L’outil calcule la taille du marché.', repondu: (p) => tailleMarche(p).accessible !== null },
  { cle: 'terrain', etape: 'clients', titre: 'À qui en avez-vous déjà parlé ?', aide: 'Ce qu’un futur client a dit vaut plus qu’une supposition.', repondu: (p) => p.entretiens.some((e) => plein(e.observations)) },
  { cle: 'titres', etape: 'protection', titre: 'Où en est la protection ?', aide: 'Répondez avec ce que vous savez aujourd’hui.', repondu: (p) => !!p.pi.brevet && !!(horsRecherche(p) ? p.pi.publication : p.pi.declaration) },
  { cle: 'accords', etape: 'protection', titre: 'À qui sont les droits, et comment les utiliser ?', aide: 'Un investisseur pose ces questions au premier rendez-vous.', repondu: (p) => !!p.pi.titulaire && !!p.pi.tiers },
  { cle: 'voie', etape: 'protection', titre: 'Par quelle voie aller jusqu’au marché ?', aide: 'Prenez celle qui vous semble la plus probable. Vous pourrez en changer.', repondu: (p) => !!p.voie },
  { cle: 'regles', etape: 'protection', titre: 'Faut-il une autorisation pour exercer ?', aide: 'Santé, chimie, alimentation, transport et énergie sont souvent concernés.', repondu: (p) => !!p.secteurReglemente },
  { cle: 'canaux', etape: 'ventes', titre: 'Comment trouverez-vous vos premiers clients ?', aide: 'Cliquez les moyens que vous utiliserez vraiment.', repondu: (p) => plein(...p.canevas.canaux) },
  { cle: 'cout', etape: 'ventes', titre: 'Que vous coûte chaque vente ?', aide: 'Et combien de temps attendrez-vous avant d’être payé ?', repondu: (p) => p.finance.revenus.some((r) => r.coutUnitaire !== null) },
  { cle: 'partenaires', etape: 'ventes', titre: 'De qui avez-vous besoin pour vendre ?', aide: 'Cliquez ceux qui comptent dès la première année.', repondu: (p) => plein(...p.canevas.partenaires) },
  { cle: 'moyens', etape: 'ventes', titre: 'Que ferez-vous vous-même, et avec quoi ?', aide: 'Cliquez les activités et les moyens de votre entreprise.', repondu: (p) => plein(...p.canevas.activites, ...p.canevas.ressources) },
  { cle: 'equipe', etape: 'argent', titre: 'Qui travaille sur le projet ?', aide: 'Vous, vos associés, et les personnes à recruter.', repondu: (p) => p.equipe.some((m) => plein(m.role) && m.role !== DEPART) },
  { cle: 'achats', etape: 'argent', titre: 'Avez-vous de gros achats à prévoir ?', aide: 'Ceux que vous ferez une seule fois.', repondu: (p) => p.finance.depenses.some((d) => d.nature === 'ponctuelle' && d.montant !== null) },
  { cle: 'fonds', etape: 'argent', titre: 'Quel argent avez-vous obtenu ou demandé ?', aide: 'Seuls les montants confirmés comptent dans votre trésorerie.', repondu: (p) => p.finance.financements.some((f) => f.montant !== null) },
  { cle: 'cherche', etape: 'argent', titre: 'Combien cherchez-vous ?', aide: 'C’est le montant que liront un financeur ou un associé.', repondu: (p) => p.montantRecherche !== null },
  { cle: 'situation', etape: 'aides', titre: 'Quelle est votre situation ?', aide: 'Certaines aides sont réservées aux doctorants, aux chercheurs ou aux laboratoires.', repondu: (p) => !!p.porteur },
  { cle: 'nouveaute', etape: 'aides', titre: 'Y a-t-il de la recherche dans votre projet ?', aide: 'Votre réponse ouvre ou ferme les aides à l’innovation.', repondu: (p) => !!p.rd },
  { cle: 'retenir', etape: 'aides', titre: 'Quelles aides voulez-vous garder ?', aide: 'Elles seront citées dans votre dossier, avec leur page.', repondu: (p) => p.ressources.some((r) => r.type === 'financement') },
  { cle: 'jalons', etape: 'planning', titre: 'Quelles sont vos dates clés ?', aide: 'Pour chacune, dites comment vous saurez que c’est réussi.', repondu: (p) => p.taches.some((t) => t.type === 'jalon' && plein(t.preuve)) },
  { cle: 'risques', etape: 'planning', titre: 'Qu’est-ce qui pourrait vous ralentir ?', aide: 'Cliquez les risques possibles, puis dites en quelques mots votre réponse.', repondu: (p) => p.risques.some((r) => plein(r.titre)) },
];
const RECHERCHE: CleQuestion[] = ['accords', 'voie', 'situation'];
export const plusPour = (p: Projet) => PLUS.filter((q) => (q.cle === 'cout' ? p.finance.revenus.some((r) => r.modele !== 'redevance') : q.cle === 'nouveaute' ? horsRecherche(p) : RECHERCHE.includes(q.cle) ? !horsRecherche(p) : true));
/** Rien d'écrit encore : l'atelier s'ouvre sur la question du nom, quelle que soit l'adresse. */
export const estVierge = (p: Projet) => !p.nom.trim() && !p.resultat.description.trim() && !p.resultat.solution.trim() && !p.segments.length && p.finance.tresorerieInitiale === null && !p.equipe.length && !p.taches.length;
/** Sans façon de vendre, demander un prix n'a pas de sens. */
export const questionsPour = (p: Projet) => QUESTIONS.filter((q) => (q.cle === 'prix' ? p.finance.revenus.length > 0 : q.cle === 'droits' ? deRecherche(p) : q.cle === 'propriete' ? !deRecherche(p) : true));
/** Le titre d'une question, avec les mots du projet. */
const TITRES: Partial<Record<string, string>> = { recherche: 'Qu’avez-vous trouvé ?', logiciel: 'Que fait votre logiciel ?', idee: 'Quelle est votre idée ?', besoin: 'Quelle solution proposez-vous ?' };
export const titreQuestion = (q: { cle: CleQuestion; titre: string }, p: Projet) => (q.cle === 'resultat' && TITRES[p.nature]) || q.titre;

export interface Etape { cle: CleEtape; nom: string; sert: string; modules: CleModule[]; questions: Question[]; /** Les questions facultatives, et combien ont une réponse. */ plus: Question[]; plusFaits: number; faites: number; finie: boolean; /** Un planning ou un document : on le crée, on ne répond pas à une question. */ acreer: boolean }
export function etapes(p: Projet): Etape[] {
  const l = questionsPour(p); const pl = plusPour(p);
  return vuesPour(p).map((v) => {
    const questions = l.filter((q) => q.etape === v.cle); const faites = questions.filter((q) => q.repondu(p)).length; const plus = pl.filter((q) => q.etape === v.cle);
    return { cle: v.cle, nom: v.nom, sert: v.sert, modules: v.modules, questions, plus, plusFaits: plus.filter((q) => q.repondu(p)).length, faites, finie: faites === questions.length, acreer: v.cle === 'planning' || v.cle === 'dossier' };
  });
}
/** Combien de réponses nourrissent déjà les documents. */
export function richesse(p: Projet) {
  const l = etapes(p).filter((e) => e.cle !== 'dossier');
  return { faits: l.reduce((s, e) => s + e.faites + e.plusFaits, 0), total: l.reduce((s, e) => s + e.questions.length + e.plus.length, 0) };
}
/** « Vous êtes ici » : la première étape à remplir. */
export const etapeIci = (p: Projet) => etapes(p).find((e) => !e.finie);

const OUI: Record<string, string> = { oui: 'oui', non: 'non' };
const dit = (nom: string, v: OuiNon) => (v ? `${nom} : ${OUI[v] ?? 'à éclaircir'}.` : '');
/** La réponse donnée, en quelques mots. Vide : pas encore de réponse. */
export function reponseA(q: CleQuestion, p: Projet): string {
  const f = p.finance; const r = f.revenus[0]; const s = principal(p);
  const liste = (l: (string | undefined)[]) => l.filter((x) => !!x?.trim()).slice(0, 4).join(', ');
  const compte = (n: number, un: string, x: string) => (n ? pluriel(n, un, x) : '');
  switch (q) {
    case 'nom': return p.nom;
    case 'nature': return NATURES_PROJET.find((n) => n.cle === p.nature)?.nom ?? '';
    case 'resultat': return p.resultat.description || p.resultat.solution;
    case 'stade': return phraseStade(p);
    case 'client': return enListe([s?.nom ?? '', ...p.segments.filter((x) => x !== s).map((x) => x.nom)].slice(0, 4));
    case 'probleme': return p.resultat.probleme;
    case 'actuel': return enListe(p.concurrents.map((c) => c.nom).slice(0, 4));
    case 'droits': return [dit('Établissement public', p.pi.origine), dit('Présentation publique prévue', p.pi.publication)].filter(Boolean).join(' ');
    case 'propriete': return [dit('Droits clairs', p.pi.titulaire), dit('Éléments d’autres personnes', p.pi.tiers)].filter(Boolean).join(' ');
    case 'vente': return [...new Set(f.revenus.map((x) => MODELES_REVENU[x.modele].nom))].join(', ');
    case 'prix': return f.revenus.length > 1 ? f.revenus.filter(chiffree).slice(0, 3).map((x) => `${nomOffre(x)} : ${x.prix === null ? `${nombre(x.taux!)} %` : `${euros(x.prix)} × ${nombre(x.volume!)}`}`).join(' ; ') : r && r.prix !== null && r.volume !== null ? `${euros(r.prix)} × ${nombre(r.volume)} par mois au départ` : r && r.volume !== null ? 'Détaillé dans « Prix et ventes »' : '';
    case 'caisse': return f.tresorerieInitiale === null ? '' : euros(f.tresorerieInitiale);
    case 'depenses': { const n = p.equipe.reduce((s, m) => s + (m.cout ?? 0), 0) + f.depenses.filter((d) => d.nature === 'recurrente').reduce((s, d) => s + (d.montant ?? 0), 0); return n ? `${euros(n)} par mois${p.equipe.length > 1 ? ', une fois toute l’équipe en place' : ''}` : p.equipe.length || f.depenses.length ? euros(0) : ''; }
    case 'lieu': return [p.domaine, p.region].filter(Boolean).join(', ');
    case 'planning': return p.taches.length ? pluriel(p.taches.length, 'tâche ou jalon', 'tâches et jalons') : '';
    case 'document': { const n = nbDocuments(p); return n ? pluriel(n, 'document créé', 'documents créés') : ''; }
    case 'vendre': return p.resultat.solution;
    case 'forme': return liste([p.resultat.type, { oui: 'première version faite', 'en-cours': 'première version en cours', non: 'pas encore de première version', '': '' }[p.resultat.prototype]]);
    case 'prouve': return p.resultat.demontre;
    case 'incertain': return p.resultat.incertitudes;
    case 'entreprise': return liste([p.nomEntreprise, p.entrepriseCreee === 'oui' ? 'déjà créée' : p.entrepriseCreee ? 'pas encore créée' : '']);
    case 'moment': return liste([s?.frequence, s?.situation]);
    case 'limites': return s?.limites ?? '';
    case 'consequence': return s?.consequence ?? '';
    case 'promesse': return liste([p.proposition.benefice, p.proposition.approche && `grâce à ${p.proposition.approche}`]);
    case 'decide': return liste([s?.utilisateur, s?.acheteur, s?.decideur]);
    case 'autres': return compte(p.concurrents.filter((c) => plein(c.prix, c.forces)).length, 'solution décrite', 'solutions décrites');
    case 'taille': { const t = tailleMarche(p).accessible; return t === null ? '' : `${euros(t)} par an`; }
    case 'terrain': return compte(p.entretiens.filter((e) => plein(e.observations)).length, 'échange noté', 'échanges notés');
    case 'titres': return [dit('Brevet', p.pi.brevet), horsRecherche(p) ? dit('Présentation publique prévue', p.pi.publication) : dit('Déclaration d’invention', p.pi.declaration)].filter(Boolean).join(' ');
    case 'accords': return [dit('Titulaire connu', p.pi.titulaire), dit('Licence envisagée', p.pi.licence), dit('Éléments d’autres personnes', p.pi.tiers)].filter(Boolean).join(' ');
    case 'voie': return VOIES.find((v) => v.cle === p.voie)?.nom ?? '';
    case 'regles': return dit('Activité réglementée', p.secteurReglemente);
    case 'canaux': return liste(p.canevas.canaux);
    case 'cout': return f.revenus.length > 1 ? compte(f.revenus.filter((x) => x.coutUnitaire !== null).length, 'coût renseigné', 'coûts renseignés') : r && r.coutUnitaire !== null ? euros(r.coutUnitaire) : '';
    case 'partenaires': return liste(p.canevas.partenaires);
    case 'moyens': return liste([...p.canevas.activites, ...p.canevas.ressources]);
    case 'equipe': return liste(p.equipe.filter((m) => m.role !== DEPART).map((m) => m.role));
    case 'achats': { const l = f.depenses.filter((d) => d.nature === 'ponctuelle' && d.montant !== null); return l.length ? euros(l.reduce((n, d) => n + d.montant!, 0)) : ''; }
    case 'fonds': return f.financements.filter((x) => x.montant !== null).slice(0, 3).map((x) => `${euros(x.montant)}, ${STATUTS_FINANCEMENT[x.statut].toLowerCase()}`).join(' ; ');
    case 'cherche': return p.montantRecherche === null ? '' : euros(p.montantRecherche);
    case 'situation': return liste([PORTEURS.find((x) => x.cle === p.porteur)?.nom, p.etablissement]);
    case 'nouveaute': return dit('Technologie nouvelle', p.rd);
    case 'retenir': return liste(p.ressources.filter((x) => x.type === 'financement').map((x) => x.titre));
    case 'jalons': return compte(p.taches.filter((t) => t.type === 'jalon' && plein(t.preuve)).length, 'date clé décrite', 'dates clés décrites');
    case 'risques': return liste(p.risques.map((x) => x.titre));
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

/** Le groupe principal, créé s'il n'y en a pas encore. */
export function assurerSegment(d: Projet): Segment {
  const x = principal(d); if (x) return x;
  const n = neuf.segment(); d.segments.push(n); d.segmentPrincipal = n.id; return n;
}
/** « Des laboratoires, des commerces » : seul l'article perd sa majuscule, pas un nom de marque. */
export const enListe = (l: string[]) => l.map((x) => x.trim()).filter(Boolean).map((x, i) => (i && /^(Un|Une|Des|De|Du|Le|La|Les) |^[LD]’/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x)).join(', ');
/** Ajouter ou retirer un groupe de clients. Le principal porte les autres réponses de l'étape : on les garde s'il change. */
export function basculerClient(d: Projet, nom: string) {
  const x = d.segments.find((s) => s.nom.trim().toLowerCase() === nom.toLowerCase()); const s = principal(d);
  if (!x) { const vide = d.segments.find((y) => !y.nom.trim()); if (vide) vide.nom = nom; else if (s) d.segments.push({ ...neuf.segment(), nom }); else assurerSegment(d).nom = nom; return; }
  if (x !== s) { oterSegment(d, x, ''); return; }
  const suivant = d.segments.find((y) => y !== x && y.nom.trim());
  if (!suivant) x.nom = ''; else { x.nom = suivant.nom; oterSegment(d, suivant, x.id); }
}
function oterSegment(d: Projet, x: Segment, vers: string) {
  for (const y of [...d.entretiens, ...d.hypotheses]) if (y.segment === x.id) y.segment = vers;
  d.segments = d.segments.filter((y) => y !== x);
}
/** Ce qu'ils utilisent aujourd'hui : les solutions existantes, et la même réponse dans la fiche du groupe de clients. */
export function changerActuel(d: Projet, f: (l: Concurrent[]) => Concurrent[] | void) {
  const dits = () => enListe(d.concurrents.map((c) => c.nom)); const avant = dits();
  d.concurrents = f(d.concurrents) ?? d.concurrents;
  const s = principal(d); if (s && (!s.solutionActuelle || s.solutionActuelle === avant)) s.solutionActuelle = dits();
}
const nouvelActuel = (d: Projet, nom: string): Concurrent => ({ ...neuf.concurrent(), type: 'alternative', nom, limites: d.concurrents.length ? '' : principal(d)?.limites ?? '' });
export const poserActuel = (d: Projet, nom: string) => changerActuel(d, (l) => { if (l[0]) l[0].nom = nom; else l.push(nouvelActuel(d, nom)); });
export const basculerActuel = (d: Projet, nom: string) => changerActuel(d, (l) => {
  if (l.some((c) => c.nom.trim().toLowerCase() === nom.toLowerCase())) return l.filter((c) => c.nom.trim().toLowerCase() !== nom.toLowerCase());
  const vide = l.find((c) => !c.nom.trim()); if (vide) vide.nom = nom; else l.push(nouvelActuel(d, nom));
});
export function poserLimites(d: Projet, limites: string) {
  const s = assurerSegment(d); const c = d.concurrents.length === 1 ? d.concurrents[0] : null;
  if (c && (!c.limites || c.limites === s.limites)) c.limites = limites;
  s.limites = limites;
}
/** « Trop lent, trop cher » : une phrase dans le document, des réponses à cliquer à l'écran. */
export const enPuces = (t: string) => t.split(', ').map((x) => x.trim()).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1));
export const dePuces = (l: string[]) => l.map((x, i) => (i && /^[A-ZÀ-Ý][a-zà-ÿ’]/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x)).join(', ');

/** Des phrases entières : la réponse cliquée s'ajoute au texte, ou en sort. Ce que le porteur a écrit reste. */
export function basculerPhrase(texte: string, x: string) {
  const t = texte.trim();
  if (t.includes(x)) return t.replace(x, '').replace(/ {2,}/g, ' ').trim();
  return t ? `${t}${/[.!?…]$/.test(t) ? '' : '.'} ${x}` : x;
}
/** « de gagner du temps, de dépenser moins et de décider plus vite » */
export const enSuite = (t: string) => t.trim().split(/, (?=d(?:e |’))| et (?=d(?:e |’))/).filter(Boolean);
export function basculerSuite(texte: string, x: string) {
  const l = enSuite(texte); const n = l.includes(x) ? l.filter((y) => y !== x) : [...l, x];
  return n.length > 1 ? `${n.slice(0, -1).join(', ')} et ${n[n.length - 1]}` : n[0] ?? '';
}

/** Un seul salaire, une seule dépense : la réponse rapide s'écrit dans la vraie fiche. */
export function poserSalaire(d: Projet, cout: number | null) {
  if (d.equipe[0]) d.equipe[0].cout = cout; else if (cout !== null) d.equipe.push({ ...neuf.membre(), role: DEPART, statut: 'present', cout });
}
export function poserDepense(d: Projet, montant: number | null) {
  if (d.finance.depenses[0]) d.finance.depenses[0].montant = montant; else if (montant !== null) d.finance.depenses.push({ ...neuf.depense(), libelle: 'Autres dépenses (total de départ)', categorie: 'autre', montant });
}
export function poserVente(d: Projet, modele: ModeleRevenu) {
  const x = d.finance.revenus[0];
  if (!x) return ajouterVente(d, modele);
  if (x.libelle === MODELES_REVENU[x.modele].nom) x.libelle = MODELES_REVENU[modele].nom;
  x.modele = modele;
}
const ajouterVente = (d: Projet, modele: ModeleRevenu) => { d.finance.revenus.push({ ...neuf.revenu(), libelle: MODELES_REVENU[modele].nom, modele, evolution: 'unites', croissance: 0, debut: d.finance.revenus[0]?.debut ?? 9 }); };
/** Une façon de vendre de plus, ou de moins. Les autres gardent leurs prix. */
export function basculerVente(d: Projet, modele: ModeleRevenu) {
  if (d.finance.revenus.some((r) => r.modele === modele)) d.finance.revenus = d.finance.revenus.filter((r) => r.modele !== modele); else ajouterVente(d, modele);
}
