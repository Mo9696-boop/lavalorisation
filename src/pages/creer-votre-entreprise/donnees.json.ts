/**
 * Les données officielles de l'atelier « Créer votre entreprise » : les fiches
 * du site, telles quelles, en version courte. Le statut d'un appel n'est pas
 * écrit ici : l'atelier le calcule le jour de la visite (lib/echeances.ts).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CATEGORIES, NIVEAUX, fourchette, montantIndicatif, nomLong, statuable, tousLesDispositifs, urlDispositif } from '../../lib/financement';
import type { DonneesAtelier, GroupeActeur } from '../../entreprise/donnees.ts';

const TYPES: Record<string, [string, GroupeActeur]> = {
  satt: ['SATT', 'accompagnement'], pui: ['Pôle universitaire d’innovation', 'accompagnement'], incubateur: ['Incubateur de la recherche publique', 'accompagnement'], 'incubateur-autre': ['Incubateur', 'accompagnement'],
  'service-valorisation': ['Service de valorisation', 'accompagnement'], 'filiale-valorisation': ['Filiale de valorisation', 'accompagnement'], technopole: ['Technopole', 'accompagnement'], pepite: ['Pépite', 'accompagnement'], accelerateur: ['Accélérateur', 'accompagnement'], 'agence-innovation': ['Agence d’innovation', 'accompagnement'],
  'pole-competitivite': ['Pôle de compétitivité', 'industrie'], carnot: ['Institut Carnot', 'industrie'], irt: ['Institut de recherche technologique', 'industrie'], ite: ['Institut pour la transition énergétique', 'industrie'], critt: ['Centre technique', 'industrie'], biocluster: ['Biocluster', 'industrie'],
  financeur: ['Financeur', 'argent'], investisseur: ['Investisseur', 'argent'], 'cabinet-conseil': ['Cabinet de conseil', 'conseil'], 'cabinet-ie': ['Cabinet d’intelligence économique', 'conseil'], 'cabinet-recrutement': ['Cabinet de recrutement', 'recrutement'],
  chu: ['Centre hospitalier universitaire', 'sante'], ihu: ['Institut hospitalo-universitaire', 'sante'],
};
/** « 7. Greentech / climat » → « Greentech, climat » ; un domaine qui répète le type de structure est retiré. */
const domaineClair = (d: string) => { const x = d.replace(/^\d+\.\s*/, '').replace(/\s+\/\s+/g, ', '); return /^incubateurs/i.test(x) ? null : x.charAt(0).toUpperCase() + x.slice(1); };
const EXPERTISES: Record<string, string> = { strategie: 'Stratégie', 'financement-public': 'Financement public', pi: 'Propriété intellectuelle', reglementaire: 'Réglementation' };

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
      .map((o) => ({ id: o.data.id, nom: o.data.nom ?? o.data.nom_complet ?? o.data.id, type: TYPES[o.data.type][0], groupe: TYPES[o.data.type][1], domaines: (o.data.expertise.length ? o.data.expertise.map((x) => EXPERTISES[x]) : o.data.domaines.map(domaineClair).filter((x) => x !== null)).slice(0, 10), region: o.data.region ?? null, ville: [o.data.ville ?? []].flat().join(', '), page: `/organisation/${o.data.id}` }))
      .sort((a, b) => a.nom.localeCompare(b.nom, 'fr')),
  };
  return new Response(JSON.stringify(donnees), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
