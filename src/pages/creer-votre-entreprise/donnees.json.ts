/**
 * Les données officielles de l'atelier « Créer votre entreprise » : les fiches
 * du site, telles quelles, en version courte. Le statut d'un appel n'est pas
 * écrit ici : l'atelier le calcule le jour de la visite (lib/echeances.ts).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CATEGORIES, NIVEAUX, fourchette, montantIndicatif, nomLong, statuable, tousLesDispositifs, urlDispositif } from '../../lib/financement';
import type { DonneesAtelier } from '../../entreprise/donnees.ts';

const TYPES: Record<string, string> = { satt: 'SATT', pui: 'Pôle universitaire d’innovation', incubateur: 'Incubateur de la recherche publique', 'service-valorisation': 'Service de valorisation', technopole: 'Technopole' };

export const GET: APIRoute = async () => {
  const donnees: DonneesAtelier = {
    dispositifs: (await tousLesDispositifs())
      .filter((d) => d.statut !== 'clos')
      .map((d) => ({
        id: d.id, nom: nomLong(d), resume: d.resume ?? '', type: CATEGORIES[d.categorie].nom, categorie: d.categorie, niveau: NIVEAUX[d.niveau], operateur: d.operateur_nom ?? '',
        region: d.region ?? null, stades: d.stades, beneficiaires: d.beneficiaires, montant: fourchette(d.montant_min, d.montant_max) ?? montantIndicatif(d), max: d.montant_max,
        page: urlDispositif(d.id), officiel: d.page_officielle ?? null, relu: d.derniere_verification ?? null, statuable: statuable(d),
      })),
    acteurs: (await getCollection('organisations'))
      .filter((o) => o.data.statut === 'active' && o.data.type in TYPES)
      .map((o) => ({ id: o.data.id, nom: o.data.nom ?? o.data.nom_complet ?? o.data.id, type: TYPES[o.data.type], region: o.data.region ?? null, ville: [o.data.ville ?? []].flat().join(', '), page: `/organisation/${o.data.id}` }))
      .sort((a, b) => a.nom.localeCompare(b.nom, 'fr')),
  };
  return new Response(JSON.stringify(donnees), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
