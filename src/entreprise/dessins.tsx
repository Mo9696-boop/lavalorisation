/**
 * Les dessins de l'atelier : un par étape, et de petits pictogrammes pour les
 * réponses à cliquer. Une étape vide est au trait ; elle prend ses couleurs une
 * fois remplie. Dessins décoratifs : le texte à côté dit tout, ils sont donc muets.
 */
import type { ReactNode } from 'react';
import type { CleEtape } from './parcours.ts';

/** Couleur vive, couleur douce, fond. Le rouge reste au logo. */
export const COULEURS: Record<CleEtape, [string, string, string]> = {
  idee: ['#f0b32e', '#fbe3a3', '#fdf0cc'],
  clients: ['#2256bb', '#a9c0ea', '#dfe8f8'],
  protection: ['#0f8a72', '#93d0c2', '#d8efe9'],
  ventes: ['#d9771c', '#f3c08e', '#fbe6d0'],
  argent: ['#4f8f3a', '#b3d6a4', '#e2f0dc'],
  aides: ['#85356e', '#d7a3c8', '#f3e0ed'],
  planning: ['#3a8fb7', '#a8d3e6', '#dceef5'],
  dossier: ['#6b5bb0', '#c0b6e4', '#e8e4f5'],
};
const B = '#fffdf8';
const Piece = ({ x, y, f }: { x: number; y: number; f: string }) => <rect x={x} y={y} width="26" height="9" rx="4.5" fill={f} />;
const Personne = ({ x, y, f, k = 1 }: { x: number; y: number; f: string; k?: number }) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-18 40v-9a18 16 0 0 1 36 0v9z" fill={f} /><circle r="11" cy="2" fill={B} /></g>;

const SCENES: Record<CleEtape, (c: string, p: string, trait: [string, string]) => ReactNode> = {
  idee: (c, p) => <>
    <path d="M18 88V50l26-6v44z" fill={B} /><path d="M24 58l14-3M24 67l14-3M24 76l9-2" />
    <path d="M66 66c0-9-11-13-11-28a25 25 0 0 1 50 0c0 15-11 19-11 28z" fill={c} /><path d="M73 65V47l7 6 7-6v18" />
    <path d="M67 66h26v8H67zM71 74h18v7H71z" fill={p} />
    <path d="M80 8V4M46 14l-6-5M114 14l6-5M42 38h-8M118 38h8" />
    <path d="M124 88l4-13 16-22 8 6-16 22z" fill={p} /><path d="M128 75l8 6" />
  </>,
  clients: (c, p) => <>
    <Personne x={40} y={46} f={p} /><Personne x={120} y={46} f={p} /><Personne x={80} y={42} f={c} k={1.16} />
    <path d="M92 6h42a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5h-28l-9 8v-8h-5a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z" fill={B} /><path d="M97 14h30M97 21h20" />
  </>,
  protection: (c, p, [, clair]) => <>
    <path d="M80 8l32 10v28c0 20-13 33-32 41-19-8-32-21-32-41V18z" fill={p} /><path d="M80 8l32 10v28c0 20-13 33-32 41z" fill={c} />
    <path d="M65 46l11 12 20-24" strokeWidth={clair === B ? 6 : 2.5} stroke={clair} /><path d="M80 8l32 10v28c0 20-13 33-32 41-19-8-32-21-32-41V18z" />
    <circle cx="134" cy="54" r="9" fill={p} /><path d="M134 63v25M134 80h8M134 87h6" />
    <rect x="14" y="62" width="24" height="26" rx="3" fill={B} /><path d="M20 70h12M20 77h8" />
  </>,
  ventes: (c, p) => <>
    <path d="M38 38h84v50H38z" fill={B} /><path d="M32 62h96v10H32z" fill={p} />
    <path d="M38 12h84l10 22H28z" fill={B} /><path d="M38 12h17l-6 22H28zM72 12h16l2 22H70zM105 12h17l10 22h-21z" fill={c} />
    <path d="M28 34a10.500 9 0 0 0 21 0 10.500 9 0 0 0 21 0 10 9 0 0 0 20 0 10.500 9 0 0 0 21 0 10.500 9 0 0 0 21 0" fill={B} />
    <path d="M56 48h16v14H56z" fill={c} /><path d="M64 48v14" /><circle cx="96" cy="54" r="8" fill={p} /><path d="M50 72v16M110 72v16" />
  </>,
  argent: (c, p) => <>
    {[79].map((y) => <Piece key={y} x={22} y={y} f={p} />)}{[79, 70, 61].map((y) => <Piece key={y} x={54} y={y} f={p} />)}{[79, 70, 61, 52, 43].map((y) => <Piece key={y} x={86} y={y} f={c} />)}{[79, 70, 61, 52, 43, 34, 25].map((y) => <Piece key={y} x={118} y={y} f={c} />)}
    <path d="M20 58C48 52 70 34 92 10" /><path d="M78 11l15-3 2 15" /><circle cx="34" cy="26" r="13" fill={p} /><path d="M39 20a8 8 0 1 0 0 12M26 24h9M26 28h9" strokeWidth="2.2" />
  </>,
  aides: (c, p, [vif]) => <>
    <path d="M94 66h38l-5 22H99z" fill={c} /><path d="M90 58h46v9H90z" fill={p} /><path d="M113 58V28" />
    <path d="M113 46c-16 2-22-8-22-18 14 0 22 6 22 18zM113 36c0-14 8-20 22-20 0 12-7 20-22 20z" fill={p} />
    <path d="M18 30h34v32H18z" fill={c} /><path d="M52 50l18-24M66 20l12 9M18 36c-14 0-14 20 0 20M22 30c0-16 26-16 26 0" />
    <path d="M78 38v5M84 46v5M75 50v5" stroke={vif} />
  </>,
  planning: (c, p) => <>
    <rect x="34" y="16" width="82" height="72" rx="5" fill={B} /><path d="M34 34V21a5 5 0 0 1 5-5h72a5 5 0 0 1 5 5v13z" fill={c} /><path d="M54 9v13M96 9v13" />
    <path d="M44 43h12v11H44zM69 43h12v11H69z" fill={p} /><path d="M94 43h12v11H94zM44 65h12v11H44zM69 65h12v11H69z" fill={B} /><path d="M46 48l3 4 6-8M71 48l3 4 6-8" strokeWidth="2.2" />
    <path d="M128 88V46" /><path d="M128 46l22 8-22 9z" fill={c} />
  </>,
  dossier: (c, p, [vif]) => <>
    <path d="M48 50V8h46l14 14v28z" fill={B} /><path d="M94 8v14h14" fill={p} /><path d="M58 40V30M68 40V22M78 40V27M88 40V18" stroke={vif} strokeWidth={vif === c ? 6 : 2} strokeLinecap="butt" />
    <path d="M28 88V38h26l8 8h70v42z" fill={c} /><path d="M28 88l12-32h106l-14 32z" fill={p} /><path d="M70 72h36" />
  </>,
};

/** `trait` : le trait en couleur, puis le trait clair, redevenus gris quand le dessin est au trait. `plein` : en couleurs. Sinon, au trait. */
export function Dessin({ e, plein = true, className = '' }: { e: CleEtape; plein?: boolean; className?: string }) {
  const [c, p, fond] = COULEURS[e];
  return (
    <svg className={`dessin ${className}`} viewBox="0 0 160 100" width="80" height="50" aria-hidden="true" focusable="false" style={{ background: plein ? fond : 'transparent' }}
      fill="none" stroke={plein ? '#17120c' : '#7a7061'} strokeWidth={plein ? 2.8 : 2} strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 88h144" />
      {SCENES[e](plein ? c : B, plein ? p : B, plein ? [c, B] : ['#7a7061', '#7a7061'])}
    </svg>
  );
}

const J = '#fbe3a3', V = '#a9c0ea', O = '#f3c08e', T = '#93d0c2', M = '#d7a3c8';
const PICTOS: Record<string, ReactNode> = {
  recherche: <><path d="M19 6h10M21 6v13L9 38a3 3 0 0 0 3 4h24a3 3 0 0 0 3-4L27 19V6" fill="#fffdf8" /><path d="M14.500 30h19L39 38a3 3 0 0 1-3 4H12a3 3 0 0 1-3-4z" fill={T} /></>,
  logiciel: <><rect x="5" y="8" width="38" height="28" rx="3" fill={V} /><path d="M5 16h38M17 42h14M24 36v6M13 23l5 4-5 4M23 31h9" /></>,
  idee: <><path d="M18 32c0-6-6-8-6-16a12 12 0 0 1 24 0c0 8-6 10-6 16z" fill={J} /><path d="M18 32h12v5H18zM21 42h6" /></>,
  besoin: <><path d="M8 7h32a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H23l-9 9v-9H8a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z" fill={M} /><path d="M24 13v9M24 27v.1" strokeWidth="4" /></>,
  vente: <><path d="M6 16l18-9 18 9v18l-18 9-18-9z" fill={O} /><path d="M6 16l18 9 18-9M24 25v18" /></>,
  abonnement: <><path d="M40 20A17 17 0 0 0 9 16M8 28a17 17 0 0 0 31 4" /><path d="M9 6v10h10M39 42V32H29" /><circle cx="24" cy="24" r="6" fill={V} /></>,
  prestation: <><rect x="5" y="15" width="38" height="26" rx="3" fill={T} /><path d="M17 15V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M5 26h38M21 23h6v6h-6z" /></>,
  licence: <><path d="M9 5h22l8 8v18H9z" fill="#fffdf8" /><path d="M16 14h12M16 21h16" /><circle cx="30" cy="33" r="7" fill={M} /><path d="M26 39v6l4-2 4 2v-6" /></>,
  usage: <><path d="M6 36a18 18 0 1 1 36 0z" fill={J} /><path d="M24 36l9-14M12 34h2M24 20v2" /></>,
};
export const Picto = ({ n }: { n: string }) => (PICTOS[n] ? <svg className="picto" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false" fill="none" stroke="#17120c" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">{PICTOS[n]}</svg> : null);
