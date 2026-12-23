/**
 * Moteur de prochaines actions : des règles lisibles, sans IA. Module PUR.
 * Chaque règle rend une suggestion avec son motif (« pourquoi »), et la tâche
 * qu'elle deviendrait si le porteur l'accepte. L'ordre du tableau est l'ordre
 * de priorité.
 */
import type { CleModule } from './reference.ts';
import type { CategorieTache, Projet } from './modele.ts';
import { dateDuMois, entreeDe, simuler, verifierCapital } from './finance.ts';
import { planifier } from './calendrier.ts';
import { deRecherche, horsRecherche } from './nature.ts';
import { indicateurs } from './analyse.ts';
import { euros } from './format.ts';

export interface Suggestion {
  id: string;
  titre: string;
  pourquoi: string;
  module: CleModule;
  urgent: boolean;
  tache: { titre: string; description: string; categorie: CategorieTache; duree: number };
}

export const moisEnClair = (aaaaMm: string) =>
  new Date(Date.UTC(+aaaaMm.slice(0, 4), +aaaaMm.slice(5, 7) - 1, 1)).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Les compétences que le projet appelle, et pourquoi ; `couverte` si un rôle de l'équipe y répond. */
export function besoinsEquipe(p: Projet): { role: string; pourquoi: string; couverte: boolean }[] {
  const roles = p.equipe.filter((m) => m.statut !== 'a-pourvoir').map((m) => `${m.role} ${m.competences}`.toLowerCase());
  const a = (...mots: string[]) => roles.some((r) => mots.some((x) => r.includes(x)));
  const out = [
    deRecherche(p) ? { role: 'Savoir scientifique', pourquoi: 'Le projet part d’un résultat de recherche.', couverte: a('scientifique', 'recherche', 'technique', 'ingénieur') } : { role: 'Fabrication du produit', pourquoi: 'Quelqu’un doit construire et améliorer ce que vous vendez.', couverte: a('technique', 'ingénieur', 'produit', 'développ', 'scientifique') },
    { role: 'Conduite de l’entreprise', pourquoi: 'Quelqu’un doit tenir le budget, l’équipe et les décisions.', couverte: a('direction générale', 'gestion', 'dirigeant') },
  ];
  if (p.finance.revenus.length) out.push({ role: 'Vente', pourquoi: 'Vous prévoyez des revenus dans la simulation.', couverte: a('commercial', 'vente', 'marketing') });
  if (p.resultat.prototype === 'oui' || p.resultat.prototype === 'en-cours') out.push({ role: 'Développement du produit', pourquoi: 'Un prototype existe ou est en cours.', couverte: a('produit', 'technique', 'ingénieur', 'développ') });
  if (p.secteurReglemente === 'oui') out.push({ role: 'Réglementation', pourquoi: 'Vous avez déclaré une activité réglementée.', couverte: a('réglementaire', 'réglement', 'qualité') });
  return out;
}

export function suggestions(p: Projet): Suggestion[] {
  const s: Suggestion[] = [];
  const add = (id: string, module: CleModule, titre: string, pourquoi: string, categorie: CategorieTache, duree = 14, urgent = false, description = pourquoi) =>
    s.push({ id, module, titre, pourquoi, urgent, tache: { titre, description, categorie, duree } });

  const piFloue = p.pi.titulaire !== 'oui' || p.pi.declaration === '' || p.pi.declaration === 'inconnu' || (p.pi.declaration === 'non' && p.pi.brevet !== 'oui');
  if (p.pi.publication === 'oui' && piFloue && !horsRecherche(p))
    add('pi-publication', 'pi', 'Contacter le service de valorisation avant de publier', 'Une publication ou une présentation est prévue, et la situation des droits n’est pas claire. Une divulgation peut empêcher un dépôt de brevet.', 'pi', 7, true);

  const r = simuler(entreeDe(p), 'confirmes');
  const chiffre = p.finance.tresorerieInitiale !== null || p.finance.depenses.length || p.equipe.some((m) => m.cout) || p.finance.financements.length;
  if (chiffre && r.rupture !== null) {
    const mois = moisEnClair(dateDuMois(p.finance.debut, r.rupture));
    const eq = indicateurs(r).equilibre;
    const premier = p.finance.financements.filter((f) => f.statut !== 'confirme').sort((a, b) => a.mois - b.mois)[0];
    add('treso-negative', 'finances', r.rupture === 1 ? 'Trouver de quoi payer les premiers mois' : `Trouver de l’argent avant ${mois}`,
      premier && premier.mois > r.rupture
        ? `Votre compte passe sous zéro en ${mois} (mois ${r.rupture}), avant le premier financement non confirmé, prévu au mois ${premier.mois}.`
        : `Il manque ${euros(-r.minimum)} à partir de ${mois} (mois ${r.rupture})${eq ? `. Ensuite vos ventes couvrent vos dépenses, dès ${moisEnClair(dateDuMois(p.finance.debut, eq))} : il faut tenir jusque-là.` : ', ventes prévues et financements confirmés compris.'}`,
      'financement', 30, true);
  }
  const plan = planifier(p.taches, p.finance.debut);
  if (plan.cycles.length)
    add('cycle', 'route', 'Corriger une boucle dans le planning', `Des tâches dépendent les unes des autres en boucle : ${plan.cycles[0].map((id) => plan.parId.get(id)?.tache.titre || 'sans titre').join(' → ')}.`, 'autre', 1, true);

  if (p.pi.origine === 'oui' && p.pi.declaration === 'non')
    add('pi-declaration', 'pi', 'Faire une déclaration d’invention', 'Le résultat vient d’un établissement public et aucune déclaration n’a été faite. C’est elle qui lance l’examen des droits.', 'pi');
  if (p.pi.plusieurs === 'oui' && p.pi.titulaire !== 'oui')
    add('pi-titulaires', 'pi', 'Identifier qui parle au nom des établissements', 'Plusieurs établissements sont impliqués et le titulaire des droits n’est pas identifié.', 'pi', 30);
  if (p.pi.tiers === 'oui' && p.pi.tiers)
    add('pi-tiers', 'pi', 'Lister les droits de tiers utilisés', 'Vous utilisez des éléments qui appartiennent à d’autres : leurs contrats peuvent limiter l’usage commercial.', 'pi', 21);

  if (!p.resultat.description && !p.resultat.solution) add('science', 'science', deRecherche(p) ? 'Décrire votre résultat en quelques phrases' : 'Décrire ce que vous proposez', 'Cette description sert dans tous vos documents.', 'autre', 1);
  if (!p.segments.length && (p.resultat.description || p.resultat.solution)) add('segment', 'besoin', 'Décrire un premier groupe de clients', 'Votre projet est décrit, mais personne n’est désigné comme client.', 'marche', 7);
  if (p.segments.length && !p.entretiens.length) add('entretiens', 'clients', 'Préparer les premiers entretiens', `Vous avez décrit ${p.segments.length > 1 ? `${p.segments.length} groupes de clients` : 'un groupe de clients'}, mais aucun entretien n’est enregistré.`, 'marche', 21);
  const aTester = p.hypotheses.filter((h) => h.statut === 'a-tester').length;
  if (p.entretiens.length && !p.hypotheses.length) add('hypotheses', 'clients', 'Écrire les hypothèses à tester', 'Vous avez des entretiens, mais aucune hypothèse à laquelle les relier.', 'marche', 3);
  else if (p.entretiens.length >= 3 && aTester) add('hyp-tester', 'clients', 'Relier vos observations aux hypothèses', `${aTester > 1 ? `${aTester} hypothèses sont` : 'Une hypothèse est'} encore « à tester » après ${p.entretiens.length} entretiens.`, 'marche', 3);
  if (p.hypotheses.some((h) => h.statut === 'contredite')) add('hyp-contredite', 'besoin', 'Revoir une hypothèse contredite', 'Le terrain contredit au moins une hypothèse. Le groupe de clients ou votre offre est peut-être à changer.', 'marche', 7);
  if (p.segments.length && !p.concurrents.length) add('concurrents', 'marche', 'Noter ce que vos clients utilisent aujourd’hui', 'Aucune solution existante n’est enregistrée. Même « ne rien faire » en est une.', 'marche', 7);

  for (const m of p.equipe) if (m.statut === 'prevu' && m.cout === null) add(`cout-${m.id}`, 'equipe', `Renseigner le coût de « ${m.role || m.nom || 'poste prévu'} »`, 'Ce recrutement est prévu sans coût : la simulation le compte pour 0 €.', 'equipe', 1);
  const capital = verifierCapital(p.equipe, p.capital.complet);
  if (capital.etat === 'depasse' || capital.etat === 'incomplet') add('capital', 'equipe', 'Corriger la répartition du capital', capital.message, 'equipe', 7);
  if (p.equipe.length) for (const b of besoinsEquipe(p)) if (!b.couverte) { add(`role-${b.role}`, 'equipe', `Prévoir qui prend en charge : ${b.role.toLowerCase()}`, b.pourquoi, 'equipe', 30); break; }

  if (!horsRecherche(p) && !p.voie && p.resultat.stade && p.resultat.stade !== 'recherche') add('voie', 'voie', 'Comparer les voies de valorisation', 'Aucune voie n’est choisie. Une licence ou un codéveloppement peut mieux convenir qu’une start-up.', 'autre', 7);
  if (p.segments.length && !p.finance.revenus.length) add('revenus', 'modele', 'Décrire une première source de revenus', 'Des clients sont décrits, mais la simulation ne prévoit aucune vente.', 'commercial', 7);
  if (p.finance.revenus.length && p.finance.tresorerieInitiale === null) add('treso-initiale', 'finances', 'Renseigner la trésorerie de départ', 'Le calcul part de 0 € faute de cette donnée.', 'financement', 1);
  if (!p.region) add('region', 'science', 'Choisir votre région', 'Elle sert à trouver les incubateurs et les aides près de chez vous.', 'autre', 1);
  if (p.region && !p.finance.financements.some((f) => f.type !== 'apport')) add('aides', 'aides', 'Repérer deux ou trois financements', 'Aucun financement extérieur n’est noté dans votre projet.', 'financement', 14);

  /* Une tâche en retard ou bloquée qui retient un jalon. */
  for (const x of plan.prevues) {
    if (x.tache.type !== 'jalon' || x.tache.statut === 'fait') continue;
    const bloque = x.attend.map((id) => plan.parId.get(id)!).find((a) => a.tache.statut === 'bloque');
    if (bloque) add(`jalon-${x.tache.id}`, 'route', `Débloquer « ${bloque.tache.titre} »`, `Cette tâche est bloquée et retient le jalon « ${x.tache.titre} ».`, bloque.tache.categorie, 7, true);
  }
  if (!p.taches.length && (p.resultat.description || p.resultat.solution)) add('planning', 'route', 'Créer votre planning', 'L’outil pose d’un clic une dizaine de tâches dans l’ordre. Vous changez ensuite les dates.', 'autre', 1);
  else if (p.voie === 'startup' && !p.taches.some((t) => t.categorie === 'creation')) add('demarches', 'creation', 'Ajouter les démarches de création à votre planning', 'Vous avez choisi la start-up, mais aucune démarche n’est planifiée.', 'creation', 1);

  const ignorees = new Set(p.suggestionsIgnorees);
  return s.filter((x) => !ignorees.has(x.id));
}

/** Les alertes du module propriété intellectuelle : des points d'attention, jamais une conclusion juridique. */
export function alertesPI(p: Projet): { ton: 'attention' | 'info'; texte: string }[] {
  const a: { ton: 'attention' | 'info'; texte: string }[] = [];
  const { pi } = p;
  if (pi.publication === 'oui' && pi.titulaire !== 'oui' && !horsRecherche(p))
    a.push({ ton: 'attention', texte: `Une publication ou une présentation est prévue${pi.datePublication ? ` le ${new Date(pi.datePublication).toLocaleDateString('fr-FR')}` : ''}, et le titulaire des droits n’est pas identifié. Contactez le service de valorisation de votre établissement avant toute divulgation.` });
  if (pi.brevet === 'oui') a.push({ ton: 'info', texte: 'Un brevet permet d’interdire à d’autres d’exploiter l’invention. Il ne garantit pas que vous puissiez vendre librement : une étude de liberté d’exploitation répond à cette question.' });
  if (pi.origine === 'oui' && pi.titulaire !== 'oui') a.push({ ton: 'info', texte: 'Un résultat né dans un établissement public appartient souvent à cet établissement, seul ou avec d’autres. Demandez-lui qui est titulaire avant de créer l’entreprise.' });
  if (pi.tiers === 'oui') a.push({ ton: 'attention', texte: 'Vous utilisez des éléments qui appartiennent à des tiers. Relisez leurs contrats et leurs licences avec un professionnel avant tout usage commercial.' });
  if (pi.titulaire === 'oui' && pi.licence === 'oui') a.push({ ton: 'info', texte: 'Avant de négocier la licence, listez les usages, les pays et la durée dont l’entreprise a besoin.' });
  return a;
}
