/**
 * Les documents en pages réelles : chaque bloc est mesuré, puis posé dans des
 * pages A4 (ou des diapositives 16:9) de taille fixe. L'aperçu EST le PDF : à
 * l'impression, le navigateur reçoit ces mêmes pages, sans rien recouper.
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Format } from './modele.ts';
import { FORMATS, sousTitreDe, NATURES, sectionsChoisies, sensibilite, texteDe, type Bloc, type Contexte, type Section } from './documents.ts';
import { morceaux, paginer, type Mesure } from './pagination.ts';
import { Canevas, Chemin, Gantt, Maturite, Organigramme, Trl } from './schemas.tsx';
import { GrapheCouts, GrapheEquipe, GrapheFinancements, GrapheRevenus, GrapheTresorerie } from './modules-simulation.tsx';
import { CarteConcurrents, Cascade, Frise, MatriceRisques, Tornade } from './graphes-pilotage.tsx';
import { etapesCascade } from './analyse.ts';
import { dateLongue, typo } from './format.ts';

export const estDiapo = (f: Format) => f === 'presentation';
/** Largeur et hauteur utiles, en px CSS (96 px par pouce) ; les mêmes valeurs sont dans atelier.css. */
const UTILE = { a4: { l: 656, h: 948 }, diapo: { l: 1136, h: 500 } };

export function LogoSite({ h = 22 }: { h?: number }) {
  return (
    <svg viewBox="0 0 300 40" height={h} width={(h * 300) / 40} role="img" aria-label="LaValorisation.com" className="doc-logo">
      <text x="0" y="30" fontFamily="Archivo, Segoe UI, Arial, sans-serif" fontWeight="700" fontSize="30" letterSpacing="-0.9"><tspan fill="#275de5">La</tspan><tspan fill="#17130c">Valorisation</tspan><tspan fill="#ff205e">.com</tspan></text>
    </svg>
  );
}

interface Unite { cle: string; section: number; noeud?: ReactNode; ligne?: string[]; table?: Extract<Bloc, { t: 'table' }>; puce?: string; mesure: Omit<Mesure, 'h'> }

function rendre(b: Bloc, c: Contexte, diapo: boolean): ReactNode {
  const l = diapo ? UTILE.diapo.l : UTILE.a4.l;
  const { p, sans, avec, plan } = c;
  switch (b.t) {
    case 'h': return <h3>{b.texte}</h3>;
    case 'manque': return <p className="doc-manque">{typo(b.texte)}</p>;
    case 'note': return <p className="doc-note">{typo(b.texte)}</p>;
    case 'chiffres': return <ul className="doc-chiffres">{b.items.map((i) => <li key={i.l}><b>{i.v}</b><span>{i.l}</span></li>)}</ul>;
    case 'gantt': return <Gantt p={p} plan={plan} largeur={l} lignes={[b.de, b.a]} />;
    case 'visuel': {
      const duo = diapo && !!b.items?.length;
      const w = duo ? 620 : l;
      const g = b.id === 'positionnement' ? <CarteConcurrents p={p} largeur={w} hauteur={diapo ? 262 : 300} />
        : b.id === 'matrice' ? <div className="doc-matrice"><MatriceRisques risques={p.risques} largeur={diapo ? 560 : 400} /></div>
        : b.id === 'cascade' ? <Cascade etapes={etapesCascade(sans)} largeur={w} hauteur={diapo ? 240 : 240} />
        : b.id === 'frise' ? <Frise p={p} plan={plan} largeur={w} />
        : <Tornade titre="Trésorerie la plus basse" unite="en euros, quand une hypothèse change" {...(({ base, barreaux }) => ({ base, barreaux: barreaux.slice(0, 6) }))(sensibilite(c))} largeur={w} />;
      return duo ? <div className="doc-duo"><div>{g}</div><ul>{b.items!.map((x) => <li key={x}>{typo(x)}</li>)}</ul></div> : g;
    }
    case 'schema': return b.id === 'chemin' ? <Chemin p={p} /> : b.id === 'maturite' ? <Maturite p={p} /> : b.id === 'trl' ? <Trl p={p} /> : b.id === 'organigramme' ? <Organigramme p={p} /> : <Canevas p={p} />;
    case 'graph': return b.id === 'tresorerie' ? <GrapheTresorerie sans={sans} avec={avec} largeur={l} hauteur={diapo ? 335 : 250} />
      : b.id === 'revenus-depenses' ? <GrapheRevenus r={sans} largeur={l} /> : b.id === 'couts' ? <GrapheCouts r={sans} largeur={l} /> : b.id === 'equipe' ? <GrapheEquipe r={sans} largeur={l} /> : <GrapheFinancements p={p} r={sans} />;
    default: return null;
  }
}

function construire(format: Format, c: Contexte, liste: Section[]): Unite[] {
  const diapo = estDiapo(format);
  const u: Unite[] = [];
  liste.forEach((s, i) => {
    let premier = diapo;
    const add = (x: Omit<Unite, 'section'>) => { u.push({ ...x, section: i, mesure: { ...x.mesure, saut: premier } }); premier = false; };
    if (!diapo) add({ cle: `${s.id}-t`, mesure: { lie: true }, noeud: <header className="doc-section"><h2>{s.titre}</h2>{s.nature && <span>{NATURES[s.nature]}</span>}</header> });
    s.blocs.forEach((b, j) => {
      const cle = `${s.id}-${j}`;
      if (b.t === 'p') morceaux(texteDe(c.cfg, `${format}.${b.cle}`, b.texte).texte, diapo ? 420 : 700).forEach((m, k) => add({ cle: `${cle}-${k}`, mesure: {}, noeud: <p>{typo(m)}</p> }));
      else if (b.t === 'liste') b.items.flatMap((x) => morceaux(x, 700)).forEach((m, k, l) => add({ cle: `${cle}-${k}`, mesure: { lie: l.length > 2 && k === l.length - 2 }, puce: typo(m) }));
      else if (b.t === 'table') b.lignes.forEach((l, k) => add({ cle: `${cle}-${k}`, mesure: { groupe: cle, lie: b.lignes.length > 1 && (k === 0 || k === b.lignes.length - 2) }, ligne: l.map(typo), table: b }));
      else add({ cle, mesure: { lie: b.t === 'h' }, noeud: rendre(b, c, diapo) });
    });
  });
  return u;
}

/** Pose des unités à la suite ; les lignes d'un même tableau se rejoignent. */
function Flux({ u, ids }: { u: Unite[]; ids: number[] }) {
  const out: ReactNode[] = [];
  for (let k = 0; k < ids.length; k++) {
    const x = u[ids[k]];
    if (x.table) {
      const lot = [ids[k]];
      while (k + 1 < ids.length && u[ids[k + 1]].mesure.groupe === x.mesure.groupe) lot.push(ids[++k]);
      const larg = x.table.largeurs ?? x.table.colonnes.map(() => 100 / x.table!.colonnes.length);
      out.push(
        <table key={`${x.cle}t`} className={x.table.chiffres ? 'est-nb' : ''}>
          <colgroup>{larg.map((w, i) => <col key={i} style={{ width: `${w}%` }} />)}</colgroup>
          <thead data-th={x.mesure.groupe}><tr>{x.table.colonnes.map((n) => <th key={n} scope="col">{n}</th>)}</tr></thead>
          <tbody>{lot.map((i) => <tr key={i} data-u={i}>{u[i].ligne!.map((v, j) => (j ? <td key={j}>{v}</td> : <th key={j} scope="row">{v}</th>))}</tr>)}</tbody>
        </table>,
      );
    } else if (x.puce !== undefined) out.push(<div key={x.cle} data-u={ids[k]} className="doc-u doc-puce" role="listitem">{x.puce}</div>);
    else out.push(<div key={x.cle} data-u={ids[k]} className="doc-u">{x.noeud}</div>);
  }
  return <>{out}</>;
}

const AVIS = 'Document établi à partir des informations fournies par le porteur du projet. Il ne vaut pas validation par LaValorisation.com.';

export interface Edition { date: string; numero: number }
export function PagesDoc({ format, c, edition, dire }: { format: Format; c: Contexte; edition: Edition; dire?: (n: number) => void }) {
  const diapo = estDiapo(format);
  const { p, cfg } = c;
  const liste = useMemo(() => sectionsChoisies(format, c), [format, c]);
  const u = useMemo(() => construire(format, c, liste), [format, c, liste]);
  const mes = useRef<HTMLDivElement>(null);
  const [polices, setPolices] = useState(false);
  const [mise, setMise] = useState<{ u: Unite[]; liste: Section[]; pages: number[][] } | null>(null);
  useEffect(() => {
    let vif = true;
    /* Les trois polices du document : sans elles, les hauteurs seraient fausses. */
    Promise.all(['700 16px Archivo', '400 16px Archivo', '400 16px "Source Serif 4"', '600 16px "Source Serif 4"'].map((f) => document.fonts.load(f))).finally(() => vif && setPolices(true));
    return () => { vif = false; };
  }, []);
  const tete = !diapo && format !== 'dossier';
  useLayoutEffect(() => {
    if (!polices || !mes.current) return;
    const h = new Map<number, number>();
    mes.current.querySelectorAll<HTMLElement>('[data-u]').forEach((e) => h.set(Number(e.dataset.u), e.getBoundingClientRect().height));
    const th = new Map<string, number>();
    /* + 18 : l'espace sous un tableau (atelier.css). */
    mes.current.querySelectorAll<HTMLElement>('[data-th]').forEach((e) => th.set(e.dataset.th!, e.getBoundingClientRect().height + 18));
    const H = diapo ? UTILE.diapo.h : UTILE.a4.h;
    const haut = mes.current.querySelector('.doc-tete')?.getBoundingClientRect().height ?? 0;
    const pages = paginer(u.map((x, i) => ({ ...x.mesure, h: Math.ceil((h.get(i) ?? 0) * 100) / 100, entete: x.mesure.groupe ? th.get(x.mesure.groupe) : 0 })), H, H - haut);
    setMise({ u, liste, pages });
  }, [u, liste, polices, diapo]);

  const titre = cfg.titre || p.nom || 'Projet sans nom';
  const sousTitre = cfg.sousTitre || sousTitreDe(format, p);
  const couverture = diapo || format === 'dossier';
  const sommaire = format === 'dossier';
  const avant = (couverture ? 1 : 0) + (sommaire ? 1 : 0);
  const total = avant + (mise?.pages.length ?? 0);
  useEffect(() => { if (mise) dire?.(total); }, [mise, total, dire]);

  const Tete = () => (
    <header className="doc-tete">
      <div><LogoSite h={24} />{p.logo && <img src={p.logo} alt="Logo du projet" />}</div>
      <p className="doc-type">{FORMATS[format].nom}</p>
      <h1>{titre}</h1>
      <p className="doc-sous">{sousTitre}</p>
      <p className="doc-meta">{[p.domaine, p.region, dateLongue(edition.date), `version ${edition.numero}`].filter(Boolean).join(' · ')}</p>
    </header>
  );
  const Pied = ({ n }: { n: number }) => (
    <footer className="doc-pied"><LogoSite h={14} /><span>{[cfg.confidentialite, n === 1 || (couverture && n === 2) ? AVIS : dateLongue(edition.date)].filter(Boolean).join(' · ')}</span><b>{n} / {total}</b></footer>
  );
  const cl = `doc-page ${diapo ? 'doc-page--diapo' : 'doc-page--a4'}`;
  return (
    <>
      <div className={`doc-mesure ${diapo ? 'doc-page--diapo' : ''}`} ref={mes} aria-hidden="true"><div className="doc-corps">{tete && <Tete />}<Flux u={u} ids={u.map((_, i) => i)} /></div></div>
      {mise ? (
        <div className="doc-pages" data-pages>
          {couverture && (
            <section className={`${cl} doc-page--couv`} aria-label="Couverture">
              <div className="doc-couv-haut"><LogoSite h={diapo ? 40 : 34} />{p.logo && <img src={p.logo} alt="Logo du projet" />}</div>
              <div className="doc-couv-titre"><p className="doc-type">{FORMATS[format].titre}</p><h1>{titre}</h1><p className="doc-sous">{sousTitre}</p></div>
              <dl>{([['Domaine', p.domaine], ['Date', dateLongue(edition.date)], ['Version', String(edition.numero)], ['Diffusion', cfg.confidentialite]] as const).filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <p className="doc-avis">{AVIS}</p>
            </section>
          )}
          {sommaire && (
            <section className={cl} aria-label="Sommaire">
              <div className="doc-corps"><header className="doc-section"><h2>Sommaire</h2></header>
                <ol className="doc-sommaire">{mise.liste.map((s, i) => { const pg = mise.pages.findIndex((l) => l.some((k) => mise.u[k].section === i)); return <li key={s.id}><span>{s.titre}</span><i /><b>{pg + 1 + avant}</b></li>; })}</ol>
              </div><Pied n={2} />
            </section>
          )}
          {mise.pages.map((ids, i) => {
            const s = mise.u[ids[0]].section;
            const suite = i > 0 && mise.u[mise.pages[i - 1][0]].section === s;
            return (
              <section key={i} className={cl} aria-label={`Page ${i + 1 + avant}`}>
                {!tete || i > 0 ? !diapo && <div className="doc-haut"><span>{titre}</span><span>{FORMATS[format].nom}</span></div> : null}
                {diapo && <header className="doc-diapo-titre"><h2>{mise.liste[s].titre}{suite ? ' (suite)' : ''}</h2>{mise.liste[s].nature && <span>{NATURES[mise.liste[s].nature!]}</span>}</header>}
                <div className="doc-corps">{tete && i === 0 && <Tete />}<Flux u={mise.u} ids={ids} /></div>
                <Pied n={i + 1 + avant} />
              </section>
            );
          })}
        </div>
      ) : <p className="ate-vide">Mise en page…</p>}
    </>
  );
}

/** Imprime les pages affichées, et elles seules. Le navigateur propose « Enregistrer au format PDF ». */
export function imprimer(racine: HTMLElement, format: Format, nom: string): void {
  const pages = racine.querySelector('[data-pages]');
  if (!pages) return;
  const zone = document.createElement('div');
  zone.id = 'impression';
  /* Identifiants SVG renommés : l'original, masqué à l'impression, ne peut plus servir de référence. */
  zone.innerHTML = pages.innerHTML.replace(/(id="|url\(#|url\(&quot;#)(?=h[^"]*)/g, '$1imp');
  const style = document.createElement('style');
  style.textContent = `@page{size:${estDiapo(format) ? '338.667mm 190.5mm' : 'A4 portrait'};margin:0}`;
  const titre = document.title;
  document.head.append(style);
  document.body.append(zone);
  document.documentElement.classList.add('imprime-doc');
  document.title = nom;
  let fini = false;
  const ranger = () => { if (fini) return; fini = true; zone.remove(); style.remove(); document.documentElement.classList.remove('imprime-doc'); document.title = titre; };
  addEventListener('afterprint', ranger, { once: true });
  window.print();
}
