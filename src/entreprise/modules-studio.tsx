/** Vue « Studio de présentation » : schémas du projet, documents, versions. */
import { useCallback, useMemo, useRef, useState } from 'react';
import { docVide, donneesSeules, empreinte, nouvelId, type DocConfig, type Format, type Projet } from './modele.ts';
import { contexte, FORMATS, sousTitreDe, sections, sectionsChoisies, reecrivables, sujetsAbsents, texteDe } from './documents.ts';
import { Avis, Bloc, Case, Choix, Texte, Vide, useAtelier } from './champs.tsx';
import { Canevas, Chemin, Gantt, Maturite, Organigramme, Trl } from './schemas.tsx';
import { useLargeur } from './graphes.tsx';
import { GrapheFinancements, GrapheTresorerie } from './modules-simulation.tsx';
import { useSimulation } from './modules-projet.tsx';
import { enImage, policeIntegree, syntheseSvg } from './synthese.ts';
import { estDiapo, imprimer, PagesDoc } from './pages.tsx';
import { fabriquerPptx, lireDiapos } from './pptx.ts';
import { nomFichier, telecharger } from './stockage.ts';
import { dateCourte, dateLongue, pluriel } from './format.ts';

/* ================================================================== */
/* Visualiser mon projet                                                */
/* ================================================================== */

const VUES = { chemin: 'De l’idée au marché', maturite: 'Maturité', equipe: 'Équipe', modele: 'Modèle économique', finances: 'Finances', calendrier: 'Calendrier', synthese: 'Synthèse' };
export function Visuel() {
  const { p, aller, dire } = useAtelier();
  const [vue, setVue] = useState<keyof typeof VUES>('chemin');
  const { sans, avec } = useSimulation(p);
  const [ref, l] = useLargeur();
  const c = useMemo(() => contexte(p, docVide()), [p]);
  const sortir = async (genre: 'svg' | 'png') => {
    const svg = syntheseSvg(c, await policeIntegree());
    const nom = `${nomFichier(p.nom)}-synthese.${genre}`;
    try {
      telecharger(nom, genre === 'svg' ? svg : await enImage(svg), genre === 'svg' ? 'image/svg+xml' : 'image/png');
    } catch { dire('L’image n’a pas pu être fabriquée. Essayez la version vectorielle.'); }
  };
  return (
    <Bloc>
      <div className="ate-onglets" role="group" aria-label="Schéma">{(Object.keys(VUES) as (keyof typeof VUES)[]).map((k) => <button key={k} type="button" aria-pressed={vue === k} onClick={() => setVue(k)}>{VUES[k]}</button>)}</div>
      <div className="ate-visuel" ref={ref}>
        {vue === 'chemin' && <Chemin p={p} aller={aller} />}
        {vue === 'maturite' && <><Trl p={p} /><p className="ate-intro">Cinq dimensions, lues séparément. Elles ne s’additionnent pas en une note.</p><Maturite p={p} aller={aller} /></>}
        {vue === 'equipe' && <Organigramme p={p} />}
        {vue === 'modele' && <Canevas p={p} />}
        {vue === 'finances' && <><GrapheTresorerie sans={sans} avec={avec} /><GrapheFinancements p={p} r={sans} /></>}
        {vue === 'calendrier' && <div className="ate-defile"><Gantt p={p} largeur={Math.max(l, 520)} /></div>}
        {vue === 'synthese' && <>
          <div className="ate-synthese-svg" dangerouslySetInnerHTML={{ __html: syntheseSvg(c) }} />
          <div className="ate-boutons"><button type="button" className="ate-btn ate-btn--fort" onClick={() => sortir('png')}>Télécharger l’image (PNG)</button><button type="button" className="ate-btn" onClick={() => sortir('svg')}>Télécharger en vectoriel (SVG)</button></div>
        </>}
      </div>
    </Bloc>
  );
}

/* ================================================================== */
/* Mon dossier entreprise                                               */
/* ================================================================== */

const GRAPHIQUES: Record<string, string> = { tresorerie: 'Trésorerie', 'revenus-depenses': 'Ventes et dépenses', couts: 'Répartition des dépenses', equipe: 'Coût de l’équipe', financements: 'Besoins et ressources' };

async function reduireLogo(f: File): Promise<string> {
  const url = URL.createObjectURL(f);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, 480 / img.naturalWidth, 200 / img.naturalHeight);
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/png');
  } finally { URL.revokeObjectURL(url); }
}

export function Studio() {
  const { p, maj, retirer, dire } = useAtelier();
  const [format, setFormat] = useState<Format>('fiche');
  const cfg = p.documents[format];
  const inst = cfg.instantane;
  const C = (f: (x: DocConfig) => void) => maj((d) => f(d.documents[format]));
  const figer = () => maj((d) => {
    const x = d.documents[format];
    /* La version précédente est gardée avant d'être remplacée ; six au plus par format. */
    if (x.instantane) {
      d.versions.unshift({ id: nouvelId('v'), format, date: new Date().toISOString(), numero: x.instantane.numero, note: '', config: structuredClone(x) });
      let n = 0;
      d.versions = d.versions.filter((v) => v.format !== format || ++n <= 6);
    }
    const numero = Math.max(0, x.instantane?.numero ?? 0, ...d.versions.filter((v) => v.format === format).map((v) => v.numero)) + 1;
    x.instantane = { date: new Date().toISOString(), numero, empreinte: empreinte(d), donnees: structuredClone(donneesSeules(d)) };
  });
  const c = useMemo(() => (inst ? contexte({ ...inst.donnees, logo: p.logo }, cfg) : null), [inst, cfg, p.logo]);
  const change = useMemo(() => !!inst && empreinte(p) !== inst.empreinte, [p, inst]);
  const zone = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const noter = useCallback((x: number) => setN(x), []);
  const [occupe, setOccupe] = useState(false);
  const powerpoint = async () => {
    if (!zone.current) return;
    setOccupe(true);
    try {
      const titre = `${p.nom || 'Projet'} - ${FORMATS[format].nom}`;
      telecharger(`${nomFichier(p.nom)}-presentation-v${inst!.numero}.pptx`, fabriquerPptx(await lireDiapos(zone.current), titre), 'application/vnd.openxmlformats-officedocument.presentationml.presentation');
      dire('Fichier PowerPoint téléchargé.');
    } catch { dire('Le fichier PowerPoint n’a pas pu être fabriqué. Téléchargez le PDF.'); } finally { setOccupe(false); }
  };
  const [ref, L] = useLargeur();
  const zoom = Math.min(1, (L - 2) / (estDiapo(format) ? 1280 : 794));
  const toutes = c ? sections(format, c) : [];
  const ordre = c ? [...sectionsChoisies(format, { ...c, cfg: { ...cfg, masquees: [] } })] : [];
  const bouger = (id: string, s: -1 | 1) => C((x) => { const l = ordre.map((y) => y.id); const i = l.indexOf(id); const j = i + s; if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; x.ordre = l; });
  const textes = c ? sectionsChoisies(format, c).flatMap((s) => reecrivables(s).map((b) => ({ s: b.dit ?? s.titre, cle: `${format}.${b.cle}`, genere: b.texte }))) : [];
  const perimes = textes.filter((t) => texteDe(cfg, t.cle, t.genere).perime);
  const absents = c && format !== 'feuille' ? sujetsAbsents(c.p) : [];
  const versions = p.versions.filter((v) => v.format === format);
  return (
    <>
      <Bloc titre="Quel document ?">
        <ul className="ate-formats">{(Object.keys(FORMATS) as Format[]).map((f) => (
          <li key={f}><button type="button" aria-pressed={format === f} onClick={() => setFormat(f)}><b>{FORMATS[f].nom}</b><span>{FORMATS[f].dit}</span><small>{p.documents[f].instantane ? `Version ${p.documents[f].instantane!.numero}, ${dateCourte(p.documents[f].instantane!.date)}` : 'Aucune version'}</small></button></li>
        ))}</ul>
      </Bloc>
      {!inst || !c ? (
        <Bloc titre={FORMATS[format].nom} intro="Le document reprend vos données telles qu’elles sont aujourd’hui. Vous pourrez ensuite choisir les sections et réécrire les textes.">
          <button type="button" className="ate-btn ate-btn--fort" onClick={figer}>Créer ce document</button>
        </Bloc>
      ) : (
        <>
          <Bloc titre={`${FORMATS[format].nom}, version ${inst.numero}`} intro={`Données du ${dateLongue(inst.date)}. ${n ? pluriel(n, estDiapo(format) ? 'diapositive' : 'page') : ''}`}>
            {change && <Avis ton="attention"><b>Vos données ont changé depuis cette version.</b> Le document garde les anciennes jusqu’à ce que vous l’actualisiez. Vos textes réécrits seront conservés. <button type="button" className="ate-btn" onClick={figer}>Actualiser le document</button></Avis>}
            {absents.length > 0 && <Avis>Le document ne parle que de ce que vous avez rempli. Vous pouvez encore y ajouter : {absents.join(', ')}.</Avis>}
            {perimes.length > 0 && <Avis ton="attention">{pluriel(perimes.length, 'texte réécrit ne correspond', 'textes réécrits ne correspondent')} plus aux données : {perimes.map((t) => t.s).join(', ')}. Relisez dans « Textes ».</Avis>}
            <div className="ate-boutons">
              <button type="button" className="ate-btn ate-btn--fort" disabled={!n || toutes.length === 0} onClick={() => zone.current && imprimer(zone.current, format, `${p.nom || 'Projet'} - ${FORMATS[format].nom} - v${inst.numero}`)}>Télécharger le PDF</button>
              {estDiapo(format) && <button type="button" className="ate-btn" disabled={!n || occupe || toutes.length === 0} onClick={powerpoint}>{occupe ? 'Fabrication…' : 'Télécharger en PowerPoint'}</button>}
              {!change && <button type="button" className="ate-btn" onClick={() => { figer(); dire('Version précédente gardée, nouvelle version créée.'); }}>Créer une nouvelle version</button>}
            </div>
            <p className="ate-note">Votre navigateur ouvre sa fenêtre d’impression : choisissez « Enregistrer au format PDF ». Le PDF contient les pages ci-dessous.{estDiapo(format) && ' Dans PowerPoint, les textes et les tableaux se modifient ; les graphiques sont des images.'}</p>
          </Bloc>
          <div className="ate-reglages">
            <details className="ate-plus" open><summary>Titre et mentions</summary>
              <Texte l="Titre" v={cfg.titre} ch={(v) => C((x) => { x.titre = v; })} ph={p.nom || 'Nom du projet'} max={90} />
              <Texte l="Sous-titre" v={cfg.sousTitre} ch={(v) => C((x) => { x.sousTitre = v; })} ph={sousTitreDe(format, p)} max={140} />
              <Texte l="Mention de confidentialité" v={cfg.confidentialite} ch={(v) => C((x) => { x.confidentialite = v; })} options={['Confidentiel', 'Diffusion restreinte', 'Document de travail']} max={80} aide="La mention informe le lecteur. Elle ne remplace pas un accord de confidentialité." />
              <Choix l="Scénario financier" v={cfg.scenario} ch={(v) => C((x) => { x.scenario = v; })} options={{ reference: 'Scénario de référence', ...Object.fromEntries(inst.donnees.scenarios.map((s) => [s.id, s.nom])) }} />
              <div className="ch"><label htmlFor="logo-projet">Logo du projet</label><input id="logo-projet" type="file" accept="image/png,image/jpeg,image/webp" onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (!f) return; try { const u = await reduireLogo(f); maj((d) => { d.logo = u; }); } catch { dire('Cette image est illisible. Essayez un PNG ou un JPEG.'); } }} />
                {p.logo && <button type="button" className="ate-suppr" onClick={() => maj((d) => { d.logo = ''; })}>Retirer le logo</button>}</div>
            </details>
            <details className="ate-plus"><summary>Sections et ordre</summary>
              <ol className="ate-ordre">{ordre.map((s, i) => <li key={s.id}><Case l={s.titre} v={!cfg.masquees.includes(s.id)} ch={(v) => C((x) => { x.masquees = v ? x.masquees.filter((y) => y !== s.id) : [...x.masquees, s.id]; })} />
                <button type="button" disabled={i === 0} aria-label={`Monter ${s.titre}`} onClick={() => bouger(s.id, -1)}>↑</button><button type="button" disabled={i === toutes.length - 1} aria-label={`Descendre ${s.titre}`} onClick={() => bouger(s.id, 1)}>↓</button></li>)}</ol>
            </details>
            {(format === 'dossier' || format === 'presentation') && <details className="ate-plus"><summary>Graphiques et données</summary>
              {Object.entries(GRAPHIQUES).filter(([k]) => format === 'dossier' || k === 'tresorerie').map(([k, nom]) => <Case key={k} l={nom} v={cfg.graphiques.includes(k)} ch={(v) => C((x) => { x.graphiques = v ? [...x.graphiques, k] : x.graphiques.filter((y) => y !== k); })} />)}
              {format === 'dossier' && <><Case l="Montrer le coût de chaque poste" v={cfg.montrerCouts} ch={(v) => C((x) => { x.montrerCouts = v; })} /><Case l="Montrer la répartition du capital" v={cfg.montrerCapital} ch={(v) => C((x) => { x.montrerCapital = v; })} /></>}
            </details>}
            {textes.length > 0 && <details className="ate-plus"><summary>Textes ({textes.length})</summary>
              {textes.map((t) => { const r = texteDe(cfg, t.cle, t.genere); return (
                <div key={t.cle} className="ate-texte">
                  <label htmlFor={`tx-${t.cle}`}>{t.s}{r.perime ? ' : à relire' : r.retouche ? ' : réécrit par vous' : ''}</label>
                  <textarea id={`tx-${t.cle}`} rows={5} value={r.texte} maxLength={6000} onChange={(e) => C((x) => { if (e.target.value === t.genere) delete x.textes[t.cle]; else x.textes[t.cle] = { texte: e.target.value, base: x.textes[t.cle]?.base ?? t.genere }; })} />
                  {r.perime && <details><summary>Voir le texte tiré des nouvelles données</summary><p>{t.genere}</p></details>}
                  {r.retouche && <div className="ate-boutons">{r.perime && <button type="button" className="ate-btn" onClick={() => C((x) => { x.textes[t.cle].base = t.genere; })}>Mon texte est encore juste</button>}<button type="button" className="ate-lien" onClick={() => C((x) => { delete x.textes[t.cle]; })}>Reprendre le texte proposé</button></div>}
                </div>); })}
            </details>}
            {versions.length > 0 && <details className="ate-plus"><summary>Versions gardées ({versions.length})</summary>
              <ul className="ate-versions">{versions.map((v) => <li key={v.id}><span>Version {v.numero}, données du {dateLongue(v.config.instantane!.date)}</span>
                <button type="button" className="ate-btn" onClick={() => { maj((d) => { const x = d.versions.find((y) => y.id === v.id)!; const actuel = d.documents[format]; d.documents[format] = structuredClone(x.config); d.versions = d.versions.filter((y) => y.id !== v.id); d.versions.unshift({ id: nouvelId('v'), format, date: new Date().toISOString(), numero: actuel.instantane!.numero, note: '', config: structuredClone(actuel) }); }); dire(`Version ${v.numero} rouverte.`); }}>Rouvrir</button>
                <button type="button" className="ate-suppr" onClick={() => retirer(`Version ${v.numero} supprimée.`, (d: Projet) => { d.versions = d.versions.filter((y) => y.id !== v.id); })}>Supprimer</button></li>)}</ul>
            </details>}
          </div>
          <div className="ate-apercu" ref={ref} aria-label="Aperçu du document" role="region">
            {toutes.length === 0 ? <Vide vers={['science', 'Décrire mon projet']}>Il n’y a encore rien à présenter. Décrivez votre problème, votre solution et vos clients, puis actualisez ce document.</Vide> : ordre.every((s) => cfg.masquees.includes(s.id)) ? <Vide>Toutes les sections sont retirées. Remettez-en au moins une.</Vide> : <div ref={zone} style={{ ['--zoom' as string]: zoom }}><PagesDoc format={format} c={c} edition={inst} dire={noter} /></div>}
          </div>
        </>
      )}
    </>
  );
}
