/**
 * Le plan de départ : une dizaine de tâches dans un ordre logique, posées d'un
 * clic sur le planning. Module PUR. Les durées sont des hypothèses à ajuster,
 * dites comme telles à l'écran.
 */
import { neuf, type CategorieTache, type Projet, type Tache } from './modele.ts';
import { versIso, versJour } from './calendrier.ts';
import { deRecherche } from './nature.ts';

interface Ligne { cle: string; titre: string; categorie: CategorieTache; duree: number; apres?: string[]; jalon?: true; preuve: string }

const COMMUN: Ligne[] = [
  { cle: 'essai', titre: 'Faire essayer la première version à un client', categorie: 'commercial', duree: 30, apres: ['prete'], preuve: 'Ce que le client a dit et fait' },
  { cle: 'prix', titre: 'Fixer le prix', categorie: 'commercial', duree: 7, apres: ['essai'], preuve: 'Prix accepté par un client' },
  { cle: 'argent', titre: 'Demander une aide ou un prêt', categorie: 'financement', duree: 45, apres: ['comptes'], preuve: 'Dossier envoyé' },
  { cle: 'societe', titre: 'Créer la société', categorie: 'creation', duree: 45, apres: ['essai'], preuve: 'Numéro SIREN' },
  { cle: 'vente', titre: 'Première vente', categorie: 'commercial', duree: 0, jalon: true, apres: ['prix', 'societe'], preuve: 'Première facture' },
];
const SIMPLE: Ligne[] = [
  { cle: 'clients', titre: 'Parler à cinq clients possibles', categorie: 'marche', duree: 21, preuve: 'Cinq comptes rendus' },
  { cle: 'existant', titre: 'Essayer ce que vos clients utilisent aujourd’hui', categorie: 'marche', duree: 7, preuve: 'Points forts et points faibles notés' },
  { cle: 'comptes', titre: 'Chiffrer vos dépenses et vos ventes', categorie: 'financement', duree: 7, apres: ['clients'], preuve: 'Premiers chiffres saisis' },
  { cle: 'choix', titre: 'Choisir ce que fera la première version', categorie: 'technologie', duree: 7, apres: ['clients', 'existant'], preuve: 'Liste courte des fonctions' },
  { cle: 'version', titre: 'Construire la première version', categorie: 'technologie', duree: 60, apres: ['choix'], preuve: 'Version qui fonctionne' },
  { cle: 'prete', titre: 'Première version prête', categorie: 'technologie', duree: 0, jalon: true, apres: ['version'], preuve: 'Démonstration faite' },
];
const LABO: Ligne[] = [
  { cle: 'droits', titre: 'Contacter le service de valorisation', categorie: 'pi', duree: 14, preuve: 'Compte rendu de l’échange' },
  { cle: 'titulaire', titre: 'Savoir à qui appartient le résultat', categorie: 'pi', duree: 30, apres: ['droits'], preuve: 'Réponse écrite' },
  { cle: 'clients', titre: 'Parler à cinq clients possibles', categorie: 'marche', duree: 21, apres: ['droits'], preuve: 'Cinq comptes rendus' },
  { cle: 'comptes', titre: 'Chiffrer vos dépenses et vos ventes', categorie: 'financement', duree: 7, apres: ['clients'], preuve: 'Premiers chiffres saisis' },
  { cle: 'preuve', titre: 'Mener l’essai qui lève le principal doute', categorie: 'technologie', duree: 60, preuve: 'Rapport d’essai' },
  { cle: 'version', titre: 'Construire un prototype utilisable', categorie: 'technologie', duree: 90, apres: ['preuve', 'clients'], preuve: 'Prototype qui fonctionne' },
  { cle: 'prete', titre: 'Prototype prêt', categorie: 'technologie', duree: 0, jalon: true, apres: ['version'], preuve: 'Démonstration faite' },
];

/** Chaque tâche commence quand celles qu'elle attend sont finies. Une version déjà faite n'est pas replanifiée. */
export function planDepart(p: Projet, auj = new Date().toISOString().slice(0, 10)): Tache[] {
  const faite = p.resultat.prototype === 'oui' || ['incubation', 'creation-amorcage', 'industrialisation'].includes(p.resultat.stade);
  const creee = p.entrepriseCreee === 'oui' || p.resultat.stade === 'industrialisation';
  const retirees = new Set([...(faite ? ['choix', 'version', 'prete', 'preuve'] : []), ...(creee ? ['societe'] : [])]);
  const lignes = [...(deRecherche(p) ? LABO : SIMPLE), ...COMMUN].filter((l) => !retirees.has(l.cle));
  /* L'essai suit les entretiens quand la version existe déjà. */
  const apres = (l: Ligne) => { const a = (l.apres ?? []).filter((x) => !retirees.has(x)); return a.length || l.cle !== 'essai' ? a : ['clients']; };
  const id = (cle: string) => `dep-${cle}`;
  const fin = new Map<string, number>();
  const jour = versJour(auj);
  return lignes.map((l) => {
    const debut = Math.max(jour, ...apres(l).map((x) => (fin.get(x) ?? jour - 1) + (l.jalon ? 0 : 1)));
    fin.set(l.cle, debut + Math.max(0, l.duree - 1));
    return { ...neuf.tache(), id: id(l.cle), titre: l.titre, categorie: l.categorie, type: l.jalon ? 'jalon' : 'tache', duree: l.duree, debut: versIso(debut), preuve: l.preuve, dependances: apres(l).map(id) };
  });
}
