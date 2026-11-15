/**
 * /og/ressources.png — l'image de partage de /ressources et des pages de famille.
 */
import type { APIRoute } from 'astro';
import { famillesPeuplees, toutesLesRessources } from '../../lib/ressources';
import { enPng, svgHub } from '../../lib/og-ressources';

export const GET: APIRoute = async () => {
  const familles = await famillesPeuplees();
  const total = (await toutesLesRessources()).length;
  const png = await enPng(svgHub(familles.map((f) => f.question), total));
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
