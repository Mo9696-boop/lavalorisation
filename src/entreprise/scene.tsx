/**
 * Le projet en une image : une boutique, ou un laboratoire si le projet part de la
 * recherche. Tout est là au crayon ; chaque étape remplie colorie sa partie, dans
 * n'importe quel ordre. La partie de l'étape en cours est cernée de bleu.
 * Cliquer une partie ouvre son étape ; au clavier, la ligne juste dessous fait pareil.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { CleEtape, Etape } from './parcours.ts';
import type { Projet } from './modele.ts';

const f = (c: string) => ({ '--f': c }) as CSSProperties;
const LAMPE = <><path className="l" d="M160 246V126" /><path style={f('#f0b32e')} d="M146 126l5-26h18l5 26z" /><path className="l" d="M136 98l-8-6M184 98l8-6M160 90v-9" /></>;

const BOUTIQUE: Partial<Record<CleEtape, ReactNode>> = {
  idee: <>
    <path style={f('#fdf0cc')} d="M232 34h216v52H232z" /><path style={f('#fbe3a3')} d="M210 86h260v160H210z" />
    <path style={f('#a9c0ea')} d="M252 46h38v30h-38zM390 46h38v30h-38z" /><path className="l" d="M271 46v30M409 46v30" /><path style={f('#d9771c')} d="M224 34l14-16h204l14 16z" />{LAMPE}
  </>,
  ventes: <>
    <path style={f('#dfe8f8')} d="M298 166h152v58H298z" /><path style={f('#f3c08e')} d="M290 224h168v10H290z" />
    <path style={f('#d9771c')} d="M312 200h24v24h-24z" /><path className="l" d="M324 200v24" /><circle style={f('#85356e')} cx="362" cy="212" r="12" /><path style={f('#0f8a72')} d="M390 192h18v32h-18z" /><path style={f('#f0b32e')} d="M420 206h20v18h-20z" />
    <path d="M214 126h252l14 28H200z" /><path style={f('#d9771c')} d="M214 126h36l-6 28h-44zM286 126h36v28h-40zM358 126h36l4 28h-40zM430 126h36l14 28h-42z" />
  </>,
};
const LABO: Partial<Record<CleEtape, ReactNode>> = {
  idee: <>
    <path style={f('#0f8a72')} d="M388 28a30 24 0 0 1 60 0z" /><path style={f('#d8efe9')} d="M210 40h260v206H210z" /><path style={f('#0f8a72')} d="M200 28h280v12H200z" />
    <path style={f('#a8d3e6')} d="M228 48h76v28h-76zM376 48h76v28h-76z" /><path className="l" d="M253 48v28M279 48v28M401 48v28M427 48v28" />{LAMPE}
  </>,
  ventes: <>
    <path style={f('#dceef5')} d="M298 136h152v88H298z" /><path style={f('#93d0c2')} d="M290 224h168v10H290z" />
    <path style={f('#0f8a72')} d="M317 172h16v18l14 34h-44l14-34z" /><path className="l" d="M312 172h26" />
    <path style={f('#f0b32e')} d="M358 184h9v28h-9zM384 184h9v28h-9z" /><path style={f('#85356e')} d="M371 184h9v28h-9z" /><path style={f('#f3c08e')} d="M352 206h47v18h-47z" />
    <path className="l" d="M408 224h34M424 224c18-2 20-28 6-36" /><path style={f('#2256bb')} d="M410 168l13-5 13 32-13 5z" /><path className="l" d="M412 210h16" />
  </>,
};
const COMMUN: Record<Exclude<CleEtape, 'idee' | 'ventes'>, ReactNode> = {
  protection: <><path style={f('#0f8a72')} d="M232 168h46v78h-46z" /><path style={f('#93d0c2')} d="M255 180l13 4v12c0 9-6 14-13 18-7-4-13-9-13-18v-12z" /><path className="l" d="M249 197l5 5 8-10" /><circle style={f('#f0b32e')} cx="270" cy="226" r="3" /></>,
  argent: <><path style={f('#4f8f3a')} d="M488 236h30v10h-30zM488 226h30v10h-30zM488 216h30v10h-30zM488 206h30v10h-30z" /><path style={f('#b3d6a4')} d="M522 236h30v10h-30zM522 226h30v10h-30z" /><circle style={f('#b3d6a4')} cx="503" cy="186" r="14" /><path className="l" d="M508 181a7 7 0 1 0 0 10M495 184h8M495 188h8" /></>,
  aides: <><path style={f('#85356e')} d="M56 214h48l-6 32H62z" /><path className="l" d="M80 214v-52" /><path style={f('#93d0c2')} d="M80 196c-20 2-28-10-28-24 18 0 28 8 28 24zM80 178c0-18 10-26 28-26 0 16-9 26-28 26z" /><path style={f('#d7a3c8')} d="M108 226h22v20h-22z" /><path className="l" d="M130 236l12-13M108 230c-9 0-9 12 0 12" /></>,
  planning: <><circle cx="340" cy="60" r="21" /><path className="l" d="M340 46v14l9 6" /></>,
  dossier: null,
  clients: <><path style={f('#a9c0ea')} d="M566 246v-22a16 16 0 0 1 32 0v22z" /><circle cx="582" cy="196" r="11" /><path style={f('#2256bb')} d="M602 246v-30a18 18 0 0 1 36 0v30z" /><circle cx="620" cy="185" r="12" /><path d="M574 134h62a5 5 0 0 1 5 5v17a5 5 0 0 1-5 5h-12l-8 9v-9h-42a5 5 0 0 1-5-5v-17a5 5 0 0 1 5-5z" /><path className="l" d="M581 144h48M581 152h30" /></>,
};
const ORDRE: CleEtape[] = ['idee', 'protection', 'ventes', 'argent', 'aides', 'planning', 'dossier', 'clients'];

/** Le nom sur l'enseigne : coupé après un mot entier s'il est long, pour rester lisible sur un téléphone. */
function Enseigne({ nom }: { nom: string }) {
  const n = nom.trim() || 'Votre projet'; const t = n.length <= 17 ? n : `${(n.slice(0, 17).replace(/(?:\s+\S{1,3})?\s+\S*$/, '') || n).slice(0, 16)}…`;
  return <><path className="l" d="M456 28V6" /><path style={f('#c0b6e4')} d="M456 6l28 9-28 10z" /><rect style={f('#6b5bb0')} x="240" y="86" width="200" height="32" rx="4" /><text x="340" y="109" fontSize={Math.min(21, 184 / (t.length * 0.58))}>{t}</text></>;
}

/** La même image, toute en couleurs et sans clic : la couverture des documents. */
export function SceneFixe({ p }: { p: Projet }) {
  const labo = p.nature === 'recherche' || (!p.nature && p.resultat.trl !== null);
  return (
    <div className="scene doc-scene"><svg viewBox="36 0 620 256" width="620" height="256" role="img" aria-label={labo ? 'Dessin d’un laboratoire' : 'Dessin d’une boutique'}>
      <path className="sol" d="M44 246H648" />
      {ORDRE.map((cle) => <g key={cle} className="est-pleine">{cle === 'dossier' ? <Enseigne nom={p.nom} /> : cle === 'idee' || cle === 'ventes' ? (labo ? LABO : BOUTIQUE)[cle] : COMMUN[cle]}</g>)}
    </svg></div>
  );
}

export function Scene({ p, l, ici, neuve, ouvrir }: { p: Projet; l: Etape[]; ici?: CleEtape; neuve?: CleEtape; ouvrir: (cle: CleEtape) => void }) {
  const labo = p.nature === 'recherche'; const lieu = labo ? 'laboratoire' : 'boutique';
  const n = l.filter((e) => e.finie).length;
  const dit = n === l.length ? `Votre ${lieu} est ${labo ? 'ouvert' : 'ouverte'}.` : '';
  return (
    <figure className="scene">
      <svg viewBox="36 0 620 256" width="310" height="128" role="img" aria-label={`Votre ${lieu} : ${n} ${n < 2 ? 'partie coloriée' : 'parties coloriées'} sur ${l.length}`}>
        <path className="sol" d="M44 246H648" />
        {ORDRE.map((cle) => { const e = l.find((x) => x.cle === cle)!; return (
          <g key={cle} data-partie={cle} className={`${e.finie ? 'est-pleine' : ''}${cle === ici ? ' est-ici' : ''}${cle === neuve ? ' est-neuve' : ''}`} onClick={() => ouvrir(cle)}>
            <title>{e.nom}</title>
            {cle === 'dossier' ? <Enseigne nom={p.nom} /> : cle === 'idee' || cle === 'ventes' ? (labo ? LABO : BOUTIQUE)[cle] : COMMUN[cle]}
          </g>); })}
      </svg>
      {dit && <figcaption>{dit}</figcaption>}
    </figure>
  );
}
