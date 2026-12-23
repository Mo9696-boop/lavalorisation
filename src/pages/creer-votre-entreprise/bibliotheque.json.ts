/**
 * La bibliothèque de l'atelier : outils, contrats-types, formations, métiers.
 * Ce sont les fiches du site, en version courte. Lue seulement quand le porteur
 * ouvre l'écran « Bibliothèque », pour ne pas alourdir l'ouverture.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { GROUPES } from '../../lib/contrats-types';
import { VOIES } from '../../lib/se-former';
import { familleDe } from '../../lib/ressources';
import type { Bibliotheque } from '../../entreprise/donnees.ts';

const ACCES: Record<string, string> = { libre: 'Accès libre', 'compte-gratuit': 'Compte gratuit', freemium: 'Gratuit en partie', adhesion: 'Sur adhésion', payant: 'Payant' };

export const GET: APIRoute = async () => {
  const donnees: Bibliotheque = {
    outils: (await getCollection('ressources')).filter((r) => r.data.famille).map(({ data: r }) => ({
      id: r.id, nom: r.titre, organisme: r.organisme ?? '', famille: familleDe(r.famille)?.titre ?? 'Autres outils', question: r.question ?? '', resume: r.resume ?? '',
      acces: r.acces ? ACCES[r.acces] : '', url: r.url, page: `/ressources/${r.id}`, etapes: r.etapes.length,
    })).sort((a, b) => a.famille.localeCompare(b.famille, 'fr') || a.nom.localeCompare(b.nom, 'fr')),
    contrats: GROUPES.flatMap((g) => g.docs.map((d) => ({ titre: d.titre, sert: d.sert, editeur: d.editeur, date: d.date, format: d.format, url: d.fichier, groupe: g.question }))),
    formations: VOIES.flatMap((v) => v.formations.map((f) => ({ titre: f.titre, par: f.par, ce: f.ce, url: f.href, voie: v.titre }))),
    metiers: (await getCollection('metiers')).map(({ data: m }) => ({ id: m.id, nom: m.metier, mission: m.missions[0] ?? '', page: `/carriere/metiers/${m.id}` })).sort((a, b) => a.nom.localeCompare(b.nom, 'fr')),
  };
  return new Response(JSON.stringify(donnees), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
