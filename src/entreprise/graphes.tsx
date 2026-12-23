/**
 * Graphiques de l'outil : SVG écrits ici, sans bibliothèque. Ils servent à
 * l'écran (largeur mesurée, infobulle) et dans les documents (largeur fixe,
 * donc nets à l'impression). Chaque valeur vient de finance.ts.
 * Couleurs, vérifiées pour les daltoniens : bleu (argent reçu, trésorerie),
 * orange (argent dépensé), prune (équipe), vert (avec les financements non
 * confirmés), gris. Jamais le rouge (logo) ; tirets en plus de la couleur.
 */
import { useLayoutEffect, useId, useState, type ReactNode } from 'react';
import { euroCourt, euros, graduations, moisCourt, moisLong, pourcent } from './format.ts';

export const TEINTES = ['#2256bb', '#c26a12', '#85356e', '#0f8a72', '#5f6673'];
export const TIRETS = ['', '7 4', '2 4', '10 3 2 3', '4 2'];
const AXE = '#a69d8e';
export const GRILLE = '#e4ddd0';

/** Référence par fonction : la mesure suit l'élément, même s'il apparaît plus tard. */
export function useLargeur(fixe?: number): [(e: HTMLDivElement | null) => void, number] {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  const [l, setL] = useState(fixe ?? 640);
  /* Mesuré avant l'affichage : le graphique n'apparaît jamais à une largeur qui n'est pas la sienne. */
  useLayoutEffect(() => {
    if (fixe || !el) return;
    const poser = (w: number) => setL(Math.max(240, Math.round(w)));
    poser(el.clientWidth);
    const o = new ResizeObserver(([e]) => poser(e.contentRect.width));
    o.observe(el);
    return () => o.disconnect();
  }, [fixe, el]);
  return [setEl, fixe ?? l];
}

export interface Serie { nom: string; valeurs: number[]; couleur?: string; tirets?: string; epaisseur?: number }

function Legende({ series, forme = 'ligne' }: { series: Serie[]; forme?: 'ligne' | 'carre' }) {
  return (
    <ul className="gr-legende">
      {series.map((s, i) => (
        <li key={s.nom}>
          <svg width="26" height="12" aria-hidden="true">
            {forme === 'ligne'
              ? <line x1="1" x2="25" y1="6" y2="6" stroke={s.couleur ?? TEINTES[i % 5]} strokeWidth="3" strokeDasharray={s.tirets ?? TIRETS[i % 5]} />
              : <rect x="6" width="13" height="12" rx="2" fill={s.couleur ?? TEINTES[i % 5]} />}
          </svg>
          {s.nom}
        </li>
      ))}
    </ul>
  );
}

/** Titre, unité, légende, dessin, et le même contenu en tableau (à l'écran). */
export function Figure({ titre, unite, children, legende, table, note }: { titre: string; unite: string; children: ReactNode; legende?: ReactNode; table?: ReactNode; note?: string }) {
  return (
    <figure className="gr">
      <figcaption><strong>{titre}</strong> <span>{unite}</span></figcaption>
      {legende}
      {children}
      {note && <p className="gr-note">{note}</p>}
      {table && <details className="gr-table"><summary>Voir les valeurs en tableau</summary><div className="ate-defile">{table}</div></details>}
    </figure>
  );
}

function TableSeries({ entetes, series, format = euros }: { entetes: string[]; series: Serie[]; format?: (n: number) => string }) {
  return (
    <table>
      <thead><tr><th scope="col">Période</th>{series.map((s) => <th key={s.nom} scope="col">{s.nom}</th>)}</tr></thead>
      <tbody>{entetes.map((d, i) => <tr key={i}><th scope="row">{d}</th>{series.map((s) => <td key={s.nom}>{format(s.valeurs[i])}</td>)}</tr>)}</tbody>
    </table>
  );
}

/* ------------------------------------------------------------------ */

/** Courbes mensuelles (trésorerie). `dates` : AAAA-MM. */
export function Courbes({ titre, unite = 'en euros, fin de mois', series, dates, largeur, hauteur = 280, note }: { titre: string; unite?: string; series: Serie[]; dates: string[]; largeur?: number; hauteur?: number; note?: string }) {
  const [ref, L] = useLargeur(largeur);
  const [i, setI] = useState<number | null>(null);
  const fixe = largeur !== undefined;
  const tout = series.flatMap((s) => s.valeurs).concat(0);
  const grad = graduations(Math.min(...tout), Math.max(...tout, 1));
  const [a, b] = [grad[0], grad[grad.length - 1]];
  const g = 62; const d = 10; const h0 = 10; const bas = 28;
  const n = dates.length;
  const X = (k: number) => g + (k / (n - 1)) * (L - g - d);
  const Y = (v: number) => h0 + ((b - v) / (b - a)) * (hauteur - h0 - bas);
  const pas = L < 420 ? 12 : L < 760 ? 6 : 3;
  const survol = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setI(Math.min(n - 1, Math.max(0, Math.round((((e.clientX - r.left) / r.width) * L - g) / ((L - g - d) / (n - 1))))));
  };
  const clavier = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') setI((x) => Math.min(n - 1, (x ?? -1) + 1));
    else if (e.key === 'ArrowLeft') setI((x) => Math.max(0, (x ?? n) - 1));
    else if (e.key === 'Escape') setI(null);
    else return;
    e.preventDefault();
  };
  return (
    <Figure titre={titre} unite={unite} note={note} legende={<Legende series={series} />} table={fixe ? undefined : <TableSeries entetes={dates.map(moisLong)} series={series} />}>
      <div ref={ref} className="gr-zone">
        <svg viewBox={`0 0 ${L} ${hauteur}`} width={L} height={hauteur} role="img" aria-label={`${titre}. Valeurs dans le tableau.`} tabIndex={fixe ? undefined : 0}
          onPointerMove={fixe ? undefined : survol} onPointerLeave={() => setI(null)} onKeyDown={fixe ? undefined : clavier} onBlur={() => setI(null)}>
          {a < 0 && <rect x={g} y={Y(0)} width={L - g - d} height={Y(a) - Y(0)} fill="#efe1cb" opacity=".65" />}
          {grad.map((v) => (
            <g key={v}>
              <line x1={g} x2={L - d} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? '#17130c' : GRILLE} strokeWidth={v === 0 ? 1.5 : 1} />
              <text x={g - 8} y={Y(v) + 4} textAnchor="end" className="gr-txt">{euroCourt(v)}</text>
            </g>
          ))}
          {dates.map((x, k) => k % pas === 0 && <text key={x} x={X(k)} y={hauteur - 8} textAnchor={k === 0 ? 'start' : 'middle'} className="gr-txt">{moisCourt(x)}</text>)}
          {a < 0 && <text x={L - d - 6} y={Y(a) - 8} textAnchor="end" className="gr-txt">sous zéro</text>}
          {[...series].reverse().map((s) => {
            const k = series.indexOf(s);
            return <path key={s.nom} d={s.valeurs.map((v, x) => `${x ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(v).toFixed(1)}`).join('')} fill="none" stroke={s.couleur ?? TEINTES[k % 5]} strokeWidth={s.epaisseur ?? 2.5} strokeDasharray={s.tirets ?? TIRETS[k % 5]} strokeLinejoin="round" />;
          })}
          {i !== null && (
            <g>
              <line x1={X(i)} x2={X(i)} y1={h0} y2={hauteur - bas} stroke={AXE} />
              {series.map((s, k) => <circle key={s.nom} cx={X(i)} cy={Y(s.valeurs[i])} r="4.5" fill={s.couleur ?? TEINTES[k % 5]} stroke="#fcf9f2" strokeWidth="2" />)}
            </g>
          )}
        </svg>
        {i !== null && (
          <div className="gr-bulle" role="status" style={X(i) > L / 2 ? { right: L - X(i) + 14 } : { left: X(i) + 14 }}>
            <strong>{moisLong(dates[i])}</strong>
            {series.map((s) => <span key={s.nom}>{s.nom} : {euros(s.valeurs[i])}</span>)}
          </div>
        )}
      </div>
    </Figure>
  );
}

/** Colonnes groupées ou empilées. */
export function Colonnes({ titre, unite, series, noms, empile = false, largeur, hauteur = 250, note }: { titre: string; unite: string; series: Serie[]; noms: string[]; empile?: boolean; largeur?: number; hauteur?: number; note?: string }) {
  const [ref, L] = useLargeur(largeur);
  const [i, setI] = useState<number | null>(null);
  const fixe = largeur !== undefined;
  const sommets = noms.map((_, k) => (empile ? series.reduce((s, x) => s + x.valeurs[k], 0) : Math.max(...series.map((x) => x.valeurs[k]))));
  const grad = graduations(0, Math.max(...sommets, 1));
  const max = grad[grad.length - 1];
  const g = 62; const h0 = 10; const bas = 28;
  const bande = (L - g - 6) / noms.length;
  const Y = (v: number) => h0 + (1 - v / max) * (hauteur - h0 - bas);
  const larg = empile ? Math.min(44, bande * 0.66) : Math.min(24, (bande * 0.78) / series.length);
  const pas = Math.max(1, Math.ceil(58 / bande));
  return (
    <Figure titre={titre} unite={unite} note={note} legende={series.length > 1 ? <Legende series={series} forme="carre" /> : undefined} table={fixe ? undefined : <TableSeries entetes={noms} series={series} />}>
      <div ref={ref} className="gr-zone">
        <svg viewBox={`0 0 ${L} ${hauteur}`} width={L} height={hauteur} role="img" aria-label={`${titre}. Valeurs dans le tableau.`} onPointerLeave={() => setI(null)}>
          {grad.map((v) => (
            <g key={v}>
              <line x1={g} x2={L - 6} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? '#17130c' : GRILLE} strokeWidth={v === 0 ? 1.5 : 1} />
              <text x={g - 8} y={Y(v) + 4} textAnchor="end" className="gr-txt">{euroCourt(v)}</text>
            </g>
          ))}
          {noms.map((nom, k) => {
            const x0 = g + k * bande;
            let cumul = 0;
            return (
              <g key={k} onPointerEnter={fixe ? undefined : () => setI(k)}>
                <rect x={x0} y={h0} width={bande} height={hauteur - h0 - bas} fill={i === k ? 'rgba(23,19,12,.05)' : 'transparent'} />
                {series.map((s, j) => {
                  const v = s.valeurs[k];
                  if (v <= 0) return null;
                  const bas0 = empile ? Y(cumul) : Y(0);
                  const haut = empile ? Y(cumul + v) : Y(v);
                  cumul += v;
                  const x = empile ? x0 + (bande - larg) / 2 : x0 + (bande - larg * series.length) / 2 + j * larg;
                  return <rect key={s.nom} x={x} y={haut} width={Math.max(1, larg - (empile ? 0 : 1.5))} height={Math.max(1, bas0 - haut - (empile && j > 0 ? 1.5 : 0))} fill={s.couleur ?? TEINTES[j % 5]} />;
                })}
                {k % pas === 0 && <text x={x0 + bande / 2} y={hauteur - 8} textAnchor="middle" className="gr-txt">{nom}</text>}
              </g>
            );
          })}
        </svg>
        {i !== null && (
          <div className="gr-bulle" role="status" style={g + i * bande > L / 2 ? { right: L - g - i * bande + 10 } : { left: g + (i + 1) * bande + 10 }}>
            <strong>{noms[i]}</strong>
            {series.map((s) => <span key={s.nom}>{s.nom} : {euros(s.valeurs[i])}</span>)}
          </div>
        )}
      </div>
    </Figure>
  );
}

/** Barres horizontales : la valeur et sa part, écrites au bout. */
export function Barres({ titre, unite, lignes, largeur, note }: { titre: string; unite: string; lignes: { nom: string; valeur: number; couleur?: string }[]; largeur?: number; note?: string }) {
  const max = Math.max(...lignes.map((l) => l.valeur), 1);
  const total = lignes.reduce((s, l) => s + l.valeur, 0) || 1;
  return (
    <Figure titre={titre} unite={unite} note={note}>
      <ul className="gr-barres" style={largeur ? { width: largeur } : undefined}>
        {lignes.map((l) => (
          <li key={l.nom}>
            <span>{l.nom}</span>
            <span className="gr-piste"><i style={{ width: `${(l.valeur / max) * 100}%`, background: l.couleur ?? TEINTES[0] }} /></span>
            <b>{euros(l.valeur)}<small>{pourcent((l.valeur / total) * 100)}</small></b>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

/** Hachures : une part « non confirmée » se lit aussi sans la couleur. */
export function BarreEmpilee({ titre, unite, lignes }: { titre: string; unite: string; lignes: { nom: string; parts: { nom: string; valeur: number; couleur: string; hachure?: boolean }[] }[] }) {
  const id = useId().replace(/:/g, '');
  const totaux = lignes.map((l) => l.parts.reduce((s, p) => s + p.valeur, 0));
  const max = Math.max(...totaux, 1);
  return (
    <Figure titre={titre} unite={unite}>
      <div className="gr-emp">
        {lignes.map((l, k) => (
          <div key={l.nom}>
            <p><b>{l.nom}</b> {euros(totaux[k])}</p>
            <svg viewBox="0 0 1000 34" preserveAspectRatio="none" role="img" aria-label={`${l.nom} : ${l.parts.map((p) => `${p.nom} ${euros(p.valeur)}`).join(', ')}`}>
              <defs><pattern id={`h${id}${k}`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#fcf9f2" /><rect width="6" height="12" fill={l.parts.find((p) => p.hachure)?.couleur ?? TEINTES[0]} /></pattern></defs>
              {l.parts.map((p, j) => {
                const x = (l.parts.slice(0, j).reduce((s, q) => s + q.valeur, 0) / max) * 1000;
                return p.valeur > 0 && <rect key={p.nom} x={x} width={Math.max(2, (p.valeur / max) * 1000 - 2)} height="34" fill={p.hachure ? `url(#h${id}${k})` : p.couleur} stroke={p.hachure ? p.couleur : 'none'} vectorEffect="non-scaling-stroke" />;
              })}
            </svg>
            <ul>{l.parts.filter((p) => p.valeur > 0).map((p) => <li key={p.nom}><i style={p.hachure ? { background: `repeating-linear-gradient(45deg, ${p.couleur} 0 3px, #fcf9f2 3px 6px)`, outline: `1px solid ${p.couleur}` } : { background: p.couleur }} />{p.nom} : {euros(p.valeur)}</li>)}</ul>
          </div>
        ))}
      </div>
    </Figure>
  );
}
