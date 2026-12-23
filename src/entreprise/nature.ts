/**
 * D'où part le projet, et les mots qui en découlent. Module PUR.
 *
 * Un projet n'est pas toujours né d'une recherche : ce peut être un logiciel,
 * une idée ou un besoin constaté. Les écrans, les étapes et les aides suivent.
 * Sans réponse, les mots restent neutres.
 */
import type { NatureProjet, Projet } from './modele.ts';
import { MODULES, STADES_PROJET, VUES, type CleModule } from './reference.ts';

export const NATURES_PROJET: { cle: NatureProjet; nom: string; dit: string }[] = [
  { cle: 'besoin', nom: 'D’un problème que j’ai constaté', dit: 'Dans mon métier ou autour de moi, quelque chose ne marche pas bien.' },
  { cle: 'logiciel', nom: 'D’un logiciel ou d’une application', dit: 'Il existe déjà, ou je veux le créer.' },
  { cle: 'idee', nom: 'D’une idée nouvelle', dit: 'Un produit ou un service que je n’ai pas encore construit.' },
  { cle: 'recherche', nom: 'D’un résultat de recherche', dit: 'Il vient d’un laboratoire, d’une thèse ou d’un hôpital.' },
];

export const deRecherche = (p: Projet) => p.nature === 'recherche' || (!p.nature && p.pi.origine === 'oui');
/** Le porteur l'a dit : rien ne vient d'un laboratoire. */
export const horsRecherche = (p: Projet) => (p.nature ? p.nature !== 'recherche' : p.pi.origine === 'non');
/** Développe-t-il une technologie nouvelle ? La réponse du porteur passe avant ce que l'outil suppose. */
export const faitRD = (p: Projet) => p.rd === 'oui' || (p.rd !== 'non' && !horsRecherche(p));

const MOTS: Partial<Record<CleModule, { nom: string; intro: string }>> = {
  science: { nom: 'Description du projet', intro: 'Dites ce que vous voulez faire, pour qui et pourquoi, avec des mots simples.' },
  pi: { nom: 'Protéger mon projet', intro: 'Faites le point sur le nom, le code, les images et les idées : ce qui est à vous, et ce qui appartient à d’autres. Cet outil ne rend pas d’avis juridique.' },
};
export const nomModule = (m: CleModule, p: Projet) => (!deRecherche(p) && MOTS[m]?.nom) || MODULES[m].nom;
export const introModule = (m: CleModule, p: Projet) => (!deRecherche(p) && MOTS[m]?.intro) || MODULES[m].intro;
/** Sans recherche, comparer licence et start-up n'a pas de sens : l'écran sort du menu. */
export const vuesPour = (p: Projet, ouvert?: CleModule) => VUES.map((v) => ({ ...v, modules: v.modules.filter((m) => m !== 'voie' || m === ouvert || !horsRecherche(p)) }));

const STADES_SIMPLES: Record<string, string> = {
  recherche: 'J’ai une idée, rien n’est encore construit',
  maturation: 'Je construis ou je teste une première version',
  incubation: 'Ma première version marche et je prépare l’entreprise',
  'creation-amorcage': 'Mon entreprise est créée, ou sur le point de l’être',
  industrialisation: 'Mon entreprise vend déjà et je veux grandir',
};
/** Les stades, avec les mots du projet. Les clés restent celles du site. */
export const stadesPour = (p: Projet): [string, string][] =>
  deRecherche(p) ? STADES_PROJET.map((s) => [s.cle, s.phrase]) : STADES_PROJET.filter((s) => s.cle in STADES_SIMPLES || s.cle === p.resultat.stade).map((s) => [s.cle, STADES_SIMPLES[s.cle] ?? s.phrase]);
export const phraseStade = (p: Projet) => stadesPour(p).find(([k]) => k === p.resultat.stade)?.[1] ?? '';
