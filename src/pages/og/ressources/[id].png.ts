/**
 * /og/ressources/<id>.png — l'image de partage d'une fiche (voir lib/og-ressources.ts).
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { toutesLesRessources, type Ressource } from '../../../lib/ressources';
import { enPng, svgRessource } from '../../../lib/og-ressources';

export const getStaticPaths: GetStaticPaths = async () =>
  (await toutesLesRessources()).map((r) => ({ params: { id: r.id }, props: { r } }));

export const GET: APIRoute = async ({ props }) => {
  const png = await enPng(svgRessource((props as { r: Ressource }).r));
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
