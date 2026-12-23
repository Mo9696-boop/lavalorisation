/** Écrans « Pistes et idées » et « Bibliothèque ». */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { FAMILLES_IDEE, neuf, type CategorieTache, type FamilleIdee, type Idee, type ModeleRevenu, type RessourceGardee, type StatutIdee } from './modele.ts';
import { CHAMPS_IA, croiser, DEMANDES, demandeIA, FAMILLES, lireReponse, pistes, SECTEURS, type ChampIA, type Demande, type Piste } from './pistes.ts';
import { GROUPES_ACTEURS, type Bibliotheque as TBibliotheque, type FichierStartups, type GroupeActeur } from './donnees.ts';
import { MODELES_REVENU } from './reference.ts';
import { REGIONS } from '../lib/trouver.ts';
import { Avis, Bloc, Case, Choix, Fiches, Grille, Lien, Texte, Vide, Zone, titreOu, useAtelier } from './champs.tsx';
import { ajouterTache } from './modules-projet.tsx';
import { useLargeur, TEINTES } from './graphes.tsx';
import { dateLongue, nombre, pluriel } from './format.ts';

const CAT: Record<FamilleIdee, CategorieTache> = { usage: 'marche', client: 'marche', revenu: 'commercial', partenaire: 'commercial', financement: 'financement', risque: 'technologie', autre: 'autre' };
const STATUTS_IDEE: Record<StatutIdee, string> = { 'a-explorer': 'À explorer', 'en-test': 'En test', retenue: 'Retenue', ecartee: 'Écartée' };
const NOTES = { '': 'Pas encore noté', 1: '1, très faible', 2: '2, faible', 3: '3, moyen', 4: '4, fort', 5: '5, très fort' } as Record<string, string>;

/** Attrait × facilité : en haut à droite, les idées à tester d'abord. */
function CarteIdees({ idees }: { idees: Idee[] }) {
  const [ref, L] = useLargeur();
  const H = 330; const g = 34; const bas = 40;
  const X = (v: number) => g + 24 + ((v - 1) / 4) * (L - g - 48); const Y = (v: number) => 24 + (1 - (v - 1) / 4) * (H - bas - 48);
  const vues = idees.map((x, i) => ({ x, n: i + 1 })).filter(({ x }) => x.attrait !== null && x.faisabilite !== null && x.statut !== 'ecartee');
  const rang = new Map<string, number>();
  return (
    <div ref={ref} className="gr-zone">
      <svg viewBox={`0 0 ${L} ${H}`} width={L} height={H} role="img" aria-label={`Idées notées : ${vues.map(({ x, n }) => `${n}, ${x.titre}, intérêt ${x.attrait}, facilité ${x.faisabilite}`).join(' ; ')}`}>
        <rect x={(L + g) / 2} y="2" width={(L - g) / 2 - 2} height={(H - bas) / 2} fill="#e3eaf7" />
        <rect x={g} y="2" width={L - g - 2} height={H - bas} fill="none" stroke="#a69d8e" />
        <text x={L - 12} y="20" textAnchor="end" className="gr-txt gr-txt--fort">À tester d’abord</text>
        {vues.map(({ x, n }) => { const c = `${x.attrait}-${x.faisabilite}`; const k = rang.get(c) ?? 0; rang.set(c, k + 1); return <g key={x.id}><title>{x.titre}</title><circle cx={X(x.faisabilite!) + (k % 3) * 22} cy={Y(x.attrait!) + Math.floor(k / 3) * 22} r="11" fill={x.statut === 'retenue' ? '#17130c' : TEINTES[0]} stroke="#fcf9f2" strokeWidth="2" /><text x={X(x.faisabilite!) + (k % 3) * 22} y={Y(x.attrait!) + Math.floor(k / 3) * 22 + 4} textAnchor="middle" className="pil-num" fill="#fff">{n}</text></g>; })}
        <text x={(L + g) / 2} y={H - 12} textAnchor="middle" className="gr-txt gr-txt--fort">Facile à essayer, de 1 à 5</text>
        <text transform={`translate(16 ${(H - bas) / 2}) rotate(-90)`} textAnchor="middle" className="gr-txt gr-txt--fort">Intérêt, de 1 à 5</text>
      </svg>
    </div>
  );
}

function FichePiste({ x }: { x: Piste }) {
  const { p, maj, dire, garder } = useAtelier();
  const [fait, setFait] = useState('');
  const garde = (extra?: (d: Parameters<Parameters<typeof maj>[0]>[0]) => void) => maj((d) => { d.idees.push({ ...neuf.idee(), titre: x.titre, famille: x.famille, pourquoi: x.pourquoi, test: x.test, origine: 'outil' }); extra?.(d); });
  const secteur = SECTEURS.find((s) => x.id === `usage-${s.cle}` || x.id.startsWith(`croise-${s.cle}-`));
  const modele = x.famille === 'revenu' && x.id.slice(7) in MODELES_REVENU ? (x.id.slice(7) as ModeleRevenu) : null;
  return (
    <li className="pil-piste">
      <span className="ate-sur">{FAMILLES[x.famille].nom}</span>
      <h4>{x.titre}</h4>
      <p>{x.pourquoi}</p>
      <p className="pil-essai"><b>Premier essai</b> {x.test}</p>
      {x.acteurs && <div className="pil-qui"><b>À qui en parler</b><ul>{x.acteurs.map((a) => <li key={a.id}><Lien url={a.page}>{a.nom}</Lien><span>{a.type}{a.region ? `, ${a.region}` : ''}</span><button type="button" className="ate-lien" onClick={() => garder({ titre: a.nom, url: a.page, type: 'acteur' })}>Garder</button></li>)}</ul></div>}
      <div className="ate-boutons">
        <button type="button" className="ate-btn" onClick={() => { garde(); dire('Idée gardée. Notez-la plus bas.'); }}>Garder l’idée</button>
        {fait === 'tache' ? <span className="ate-fait">Essai ajouté</span> : <button type="button" className="ate-btn" onClick={() => { maj((d) => ajouterTache(d, { titre: x.test.slice(0, 160), description: `Pour tester : ${x.titre}`, categorie: CAT[x.famille], duree: 14 })); setFait('tache'); dire('Essai ajouté à la feuille de route.'); }}>Planifier l’essai</button>}
        {secteur && <button type="button" className="ate-btn" onClick={() => { garde((d) => { d.segments.push({ ...neuf.segment(), nom: secteur.nom, situation: `Piste à étudier chez ${secteur.gens}` }); if (!d.segmentPrincipal) d.segmentPrincipal = d.segments[0].id; }); dire('Groupe de clients créé dans « Du laboratoire au besoin ».'); }}>Créer ce groupe de clients</button>}
        {modele && <button type="button" className="ate-btn" onClick={() => { garde((d) => { d.finance.revenus.push({ ...neuf.revenu(), libelle: MODELES_REVENU[modele].nom, modele, debut: 12, evolution: modele === 'usage' || modele === 'redevance' ? 'pct' : 'unites' }); }); dire('Revenu créé. Donnez-lui un prix dans « Modèle économique ».'); }}>Ajouter à mes revenus</button>}
        <button type="button" className="ate-lien" onClick={() => maj((d) => { d.suggestionsIgnorees.push(`piste:${x.id}`); })}>Ignorer</button>
      </div>
      {p.idees.length >= 200 && <p className="ate-note">Votre liste est très longue. Écartez quelques idées.</p>}
    </li>
  );
}

function AvecIA() {
  const { p, maj, dire } = useAtelier();
  const [demande, setDemande] = useState<Demande>('usages');
  const [champs, setChamps] = useState<Record<ChampIA, boolean>>({ domaine: true, probleme: true, solution: false, clients: true, concurrents: true, revenus: true, terrain: false, equipe: false });
  const [reponse, setReponse] = useState('');
  const [copie, setCopie] = useState('');
  const texte = useMemo(() => demandeIA(p, demande, champs), [p, demande, champs]);
  const lues = useMemo(() => lireReponse(reponse).filter((x) => !p.idees.some((i) => i.titre === x.titre)), [reponse, p.idees]);
  const [sauf, setSauf] = useState<string[]>([]);
  const prises = lues.filter((x) => !sauf.includes(x.titre));
  return (
    <Bloc titre="Avec l’assistant IA de votre choix" intro="L’outil écrit une demande complète à partir de votre projet. Vous la collez dans l’assistant que vous utilisez déjà, puis vous rapportez sa réponse ici : chaque idée devient une fiche.">
      <ol className="pil-etapes">
        <li><b>Votre question, et ce que vous acceptez de montrer</b>
          <Choix l="Votre question" v={demande} ch={setDemande} options={Object.fromEntries(Object.entries(DEMANDES).map(([k, d]) => [k, d.nom]))} />
          <div className="ate-deps">{(Object.keys(CHAMPS_IA) as ChampIA[]).map((k) => <Case key={k} l={CHAMPS_IA[k]} v={champs[k]} ch={(v) => setChamps({ ...champs, [k]: v })} />)}</div>
          <Avis ton="attention">Ce que vous collez dans un assistant part chez son éditeur. Laissez décoché tout ce qui touche à une invention non déposée.</Avis>
        </li>
        <li><b>Copiez la demande</b>
          <div className="ch"><label htmlFor="ia-demande">La demande</label><textarea id="ia-demande" rows={9} readOnly value={texte} /></div>
          <div className="ate-boutons"><button type="button" className="ate-btn ate-btn--fort" onClick={async () => { try { await navigator.clipboard.writeText(texte); setCopie('Copiée.'); } catch { setCopie('La copie a échoué : sélectionnez le texte et copiez-le.'); } }}>Copier la demande</button><span role="status">{copie}</span></div>
        </li>
        <li><b>Collez la réponse</b>
          <Zone l="La réponse de l’assistant" lignes={5} v={reponse} ch={setReponse} />
          {reponse.trim() !== '' && (lues.length ? (
            <><p className="ate-note">{pluriel(lues.length, 'idée trouvée', 'idées trouvées')}. Décochez celles qui ne vous intéressent pas.</p>
              <ul className="pil-lues">{lues.map((x) => <li key={x.titre}><Case l={<><b>{x.titre}</b>{x.pourquoi && <small>{x.pourquoi}</small>}</>} v={!sauf.includes(x.titre)} ch={(v) => setSauf(v ? sauf.filter((y) => y !== x.titre) : [...sauf, x.titre])} /></li>)}</ul>
              <button type="button" className="ate-btn ate-btn--fort" disabled={!prises.length} onClick={() => { maj((d) => { for (const x of prises) d.idees.push({ ...neuf.idee(), ...x, titre: x.titre.slice(0, 300), famille: demande === 'usages' ? 'usage' : demande === 'clients' ? 'client' : demande === 'modeles' ? 'revenu' : demande === 'critique' ? 'risque' : 'autre', origine: 'assistant' }); }); setReponse(''); setSauf([]); dire(`${pluriel(prises.length, 'idée ajoutée', 'idées ajoutées')}.`); }}>Ajouter à mes idées</button></>
          ) : <Avis ton="attention">Aucune idée reconnue. Collez la réponse entière, avec ses lignes « IDÉE | … ».</Avis>)}
        </li>
      </ol>
      <p className="ate-note">Une IA peut se tromper ou inventer. Traitez chaque réponse comme une question à poser au terrain.</p>
    </Bloc>
  );
}

export function Pistes() {
  const { p, maj, donnees, dire } = useAtelier();
  const [graine, setGraine] = useState(1);
  const [fam, setFam] = useState<FamilleIdee | ''>('');
  const [secteur, setSecteur] = useState(SECTEURS[0].cle);
  const [modele, setModele] = useState<ModeleRevenu>('prestation');
  const [plus, setPlus] = useState(false);
  const [croisee, setCroisee] = useState<Piste | null>(null);
  const acteurs = donnees?.acteurs ?? [];
  const toutes = useMemo(() => pistes(p, acteurs, graine), [p, acteurs, graine]);
  const liste = toutes.filter((x) => !p.suggestionsIgnorees.includes(`piste:${x.id}`));
  const ignorees = p.suggestionsIgnorees.filter((x) => x.startsWith('piste:')).length;
  const parFamille = liste.filter((x) => !fam || x.famille === fam);
  /* Une piste de chaque genre d'abord : l'écran d'accueil montre toute la variété. */
  const rang = new Map(parFamille.map((x) => [x.id, parFamille.filter((y) => y.famille === x.famille).indexOf(x)]));
  const vues = fam ? parFamille : [...parFamille].sort((a, b) => rang.get(a.id)! - rang.get(b.id)!);
  const pret = !!(p.resultat.solution || p.resultat.description);
  return (
    <>
      <Bloc titre="Ce que vos réponses suggèrent" intro="Chaque piste dit d’où elle vient et comment l’essayer. Ce sont des questions à poser, pas des études de marché.">
        {!pret && <Vide vers={['science', 'Décrire mon résultat']}>Décrivez votre résultat et votre solution : l’outil pourra chercher d’autres usages.</Vide>}
        {liste.length > 0 && <div className="ate-onglets" role="group" aria-label="Genre de piste">
          <button type="button" aria-pressed={!fam} onClick={() => setFam('')}>Toutes ({liste.length})</button>
          {FAMILLES_IDEE.filter((f) => liste.some((x) => x.famille === f)).map((f) => <button key={f} type="button" aria-pressed={fam === f} onClick={() => setFam(f)}>{FAMILLES[f].nom} ({liste.filter((x) => x.famille === f).length})</button>)}
        </div>}
        <ul className="pil-pistes-grille">{vues.slice(0, fam || plus ? undefined : 9).map((x) => <FichePiste key={x.id} x={x} />)}</ul>
        <div className="ate-boutons">
          {!fam && !plus && vues.length > 9 && <button type="button" className="ate-btn" onClick={() => setPlus(true)}>Voir les {vues.length - 9} autres</button>}
          {pret && <button type="button" className="ate-btn" onClick={() => { setGraine(graine + 1); setFam('usage'); }}>Proposer d’autres usages</button>}
          {ignorees > 0 && <button type="button" className="ate-lien" onClick={() => maj((d) => { d.suggestionsIgnorees = d.suggestionsIgnorees.filter((x) => !x.startsWith('piste:')); })}>Revoir les pistes ignorées ({ignorees})</button>}
        </div>
      </Bloc>
      <Bloc titre="Croiser un secteur et une façon de vendre" intro="Prenez un secteur auquel vous n’avez jamais pensé, et imaginez votre résultat dedans.">
        <Grille>
          <Choix l="Secteur" v={secteur} ch={setSecteur} options={Object.fromEntries(SECTEURS.map((s) => [s.cle, s.nom]))} />
          <Choix l="Façon de vendre" v={modele} ch={setModele} options={Object.fromEntries(Object.entries(MODELES_REVENU).map(([k, m]) => [k, m.nom]))} />
        </Grille>
        <div className="ate-boutons">
          <button type="button" className="ate-btn ate-btn--fort" onClick={() => setCroisee(croiser(p, SECTEURS.find((s) => s.cle === secteur)!, MODELES_REVENU[modele].nom, acteurs))}>Croiser</button>
          <button type="button" className="ate-btn" onClick={() => { const s = SECTEURS[Math.floor(Math.random() * SECTEURS.length)]; const m = Object.keys(MODELES_REVENU)[Math.floor(Math.random() * 7)] as ModeleRevenu; setSecteur(s.cle); setModele(m); setCroisee(croiser(p, s, MODELES_REVENU[m].nom, acteurs)); }}>Tirer au hasard</button>
        </div>
        {croisee && !p.idees.some((i) => i.titre === croisee.titre) && <ul className="pil-pistes-grille" aria-live="polite"><FichePiste key={croisee.id} x={croisee} /></ul>}
      </Bloc>
      <Bloc titre={`Mes idées (${p.idees.length})`} intro="Donnez à chaque idée une note d’intérêt et une note de facilité. La carte montre lesquelles essayer en premier.">
        {p.idees.some((x) => x.attrait !== null && x.faisabilite !== null && x.statut !== 'ecartee') && <CarteIdees idees={p.idees} />}
        <Fiches<Idee> items={p.idees} cle={(d) => d.idees} creer={neuf.idee} nom="cette idée" ajout="Ajouter une idée à moi" vide="Aucune idée gardée."
          titre={(x) => `${p.idees.indexOf(x) + 1}. ${titreOu(x.titre, 'Idée sans titre')}`} dit={(x) => `${FAMILLES[x.famille].nom}, ${STATUTS_IDEE[x.statut].toLowerCase()}${x.origine === 'assistant' ? ', proposée par un assistant IA' : ''}`}
          champs={(x, U) => (
            <>
              <Texte l="L’idée" v={x.titre} ch={(titre) => U({ titre })} />
              <Zone l="Pourquoi elle vaut un essai" lignes={2} v={x.pourquoi} ch={(pourquoi) => U({ pourquoi })} />
              <Zone l="Le premier essai" lignes={2} v={x.test} ch={(test) => U({ test })} />
              <Grille>
                <Choix l="Intérêt" v={String(x.attrait ?? '')} ch={(v) => U({ attrait: v ? Number(v) : null })} options={NOTES} /><Choix l="Facilité" v={String(x.faisabilite ?? '')} ch={(v) => U({ faisabilite: v ? Number(v) : null })} options={NOTES} />
                <Choix l="Genre" v={x.famille} ch={(famille) => U({ famille })} options={Object.fromEntries(FAMILLES_IDEE.map((f) => [f, FAMILLES[f].nom]))} /><Choix l="Où en est-elle ?" v={x.statut} ch={(statut) => U({ statut })} options={STATUTS_IDEE} />
              </Grille>
              {x.test && <button type="button" className="ate-btn" onClick={() => { maj((d) => { ajouterTache(d, { titre: x.test.slice(0, 160), description: `Pour tester : ${x.titre}`, categorie: CAT[x.famille], duree: 14 }); d.idees.find((y) => y.id === x.id)!.statut = 'en-test'; }); dire('Essai ajouté à la feuille de route.'); }}>Planifier l’essai</button>}
            </>
          )} />
      </Bloc>
      <AvecIA />
    </>
  );
}

/* ================================================================== */
/* Bibliothèque                                                         */
/* ================================================================== */

const simple = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const RAYONS = { structures: 'Structures', outils: 'Outils', contrats: 'Contrats-types', formations: 'Formations', metiers: 'Métiers', startups: 'Start-up de la recherche' };
type Rayon = keyof typeof RAYONS;
/** Un lot par état : chargé une fois par ouverture de page. */
const tiroir = new Map<string, unknown>();
function useFichier<T>(url: string, actif: boolean): { d: T | null; rate: boolean } {
  const [d, setD] = useState<T | null>((tiroir.get(url) as T) ?? null);
  const [rate, setRate] = useState(false);
  const lance = useRef(false);
  useEffect(() => {
    if (!actif || d || lance.current) return;
    lance.current = true;
    fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))).then((x: T) => { tiroir.set(url, x); setD(x); }).catch(() => setRate(true));
  }, [url, actif, d]);
  return { d, rate };
}

function Item({ titre, url, sur, children, type, tache }: { titre: string; url: string; sur?: string; children?: ReactNode; type: RessourceGardee['type']; tache?: string }) {
  const { p, garder, maj, dire } = useAtelier();
  const deja = p.ressources.some((r) => r.url === url);
  return (
    <li className="pil-item">
      {sur && <span className="ate-sur">{sur}</span>}
      <h4><Lien url={url}>{titre}</Lien></h4>
      {children}
      <div className="ate-boutons">
        {deja ? <span className="ate-fait">Gardé</span> : <button type="button" className="ate-lien" onClick={() => garder({ titre, url, type })}>Garder</button>}
        {tache && <button type="button" className="ate-lien" onClick={() => { maj((d) => { ajouterTache(d, { titre: tache, description: url.startsWith('/') ? `https://lavalorisation.com${url}` : url, categorie: 'autre', duree: 7 }); }); dire('Ajouté à la feuille de route.'); }}>En faire une tâche</button>}
      </div>
    </li>
  );
}

export function Bibliotheque() {
  const { p, donnees, erreurDonnees } = useAtelier();
  const [rayon, setRayon] = useState<Rayon>('structures');
  const [q, setQ] = useState('');
  const [region, setRegion] = useState(p.region);
  const [groupe, setGroupe] = useState<GroupeActeur | ''>('');
  const [secteur, setSecteur] = useState('');
  const [brevet, setBrevet] = useState(false);
  const [n, setN] = useState(24);
  const { d: bib, rate: r1 } = useFichier<TBibliotheque>('/creer-votre-entreprise/bibliotheque.json', rayon !== 'structures' && rayon !== 'startups');
  const { d: su, rate: r2 } = useFichier<FichierStartups>('/donnees/startups-esr.json', rayon === 'startups');
  const mots = simple(q).split(/\s+/).filter(Boolean);
  const va = (t: string) => { const s = simple(t); return mots.every((m) => s.includes(m)); };
  const change = (f: () => void) => { f(); setN(24); };
  const sect = SECTEURS.find((s) => s.cle === secteur);
  const liste: ReactNode[] = useMemo(() => {
    if (rayon === 'structures') return (donnees?.acteurs ?? []).filter((a) => (!region || a.region === region) && (!groupe || a.groupe === groupe) && (!sect || a.domaines.some((d) => sect.cherche.test(d))) && va(`${a.nom} ${a.type} ${a.ville} ${a.domaines.join(' ')}`))
      .map((a) => <Item key={a.id} titre={a.nom} url={a.page} sur={[a.type, a.ville, a.region].filter(Boolean).join(' · ')} type="acteur" tache={`Contacter ${a.nom}`}>{a.domaines.length > 0 && <p>{a.domaines.slice(0, 4).join(', ')}</p>}</Item>);
    if (rayon === 'startups') return (su?.s ?? []).filter((s) => (!region || s[9] === region) && (!brevet || s[4].includes('Brevet')) && va(`${s[0]} ${s[8]} ${s[5].map((i) => su!.etabs[i]).join(' ')}`))
      .map((s, i) => <li key={`${s[0]}-${i}`} className="pil-item"><span className="ate-sur">{[s[1] && `Créée en ${s[1]}`, s[8], s[9]].filter(Boolean).join(' · ')}</span><h4>{s[0]}</h4>{s[5].length > 0 && <p>Née avec : {s[5].slice(0, 3).map((k) => su!.etabs[k]).join(', ')}{s[5].length > 3 ? '…' : ''}</p>}{s[4].length > 0 && <p>Résultats de recherche cités : {s[4].join(', ').toLowerCase()}</p>}<Lien url={`https://annuaire-entreprises.data.gouv.fr/rechercher?terme=${encodeURIComponent(s[0])}`}>Chercher dans l’Annuaire des Entreprises</Lien></li>);
    if (!bib) return [];
    if (rayon === 'outils') return bib.outils.filter((o) => va(`${o.nom} ${o.organisme} ${o.famille} ${o.question} ${o.resume}`)).map((o) => <Item key={o.id} titre={o.question || o.nom} url={o.page} sur={o.famille} type="outil" tache={`Utiliser ${o.nom}`}><p><b>{o.nom}</b>{o.organisme && o.organisme !== o.nom ? `, ${o.organisme}` : ''}. {o.resume}</p><p className="ate-note">{[o.acces, o.etapes > 0 && `mode d’emploi en ${pluriel(o.etapes, 'étape')}`].filter(Boolean).join(', ')}</p></Item>);
    if (rayon === 'contrats') return bib.contrats.filter((c) => va(`${c.titre} ${c.sert} ${c.groupe} ${c.editeur}`)).map((c) => <Item key={c.titre + c.url} titre={c.titre} url={c.url} sur={c.groupe} type="officiel" tache={`Lire : ${c.titre}`}><p>{c.sert}</p><p className="ate-note">{[c.editeur, c.date, c.format].filter(Boolean).join(', ')}</p></Item>);
    if (rayon === 'formations') return bib.formations.filter((f) => va(`${f.titre} ${f.par} ${f.ce} ${f.voie}`)).map((f) => <Item key={f.titre + f.url} titre={f.titre} url={f.url} sur={f.voie} type="officiel"><p>{f.ce}</p><p className="ate-note">{f.par}</p></Item>);
    return bib.metiers.filter((m) => va(`${m.nom} ${m.mission}`)).map((m) => <Item key={m.id} titre={m.nom} url={m.page} type="outil"><p>{m.mission}</p></Item>);
  }, [rayon, donnees, su, bib, region, groupe, sect, brevet, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const rate = rayon === 'structures' ? erreurDonnees : rayon === 'startups' ? r2 : r1;
  const attend = !rate && (rayon === 'structures' ? !donnees : rayon === 'startups' ? !su : !bib);
  return (
    <>
      <div className="ate-onglets" role="group" aria-label="Rayon">{(Object.keys(RAYONS) as Rayon[]).map((k) => <button key={k} type="button" aria-pressed={rayon === k} onClick={() => change(() => setRayon(k))}>{RAYONS[k]}</button>)}</div>
      <Grille>
        <Texte l="Chercher" v={q} ch={(v) => change(() => setQ(v))} />
        {(rayon === 'structures' || rayon === 'startups') && <Choix l="Région" v={region} ch={(v) => change(() => setRegion(v))} vide="Toute la France" options={[...REGIONS]} />}
        {rayon === 'structures' && <><Choix l="Pour quoi faire" v={groupe} ch={(v) => change(() => setGroupe(v))} vide="Tout" options={GROUPES_ACTEURS} /><Choix l="Secteur" v={secteur} ch={(v) => change(() => setSecteur(v))} vide="Tous" options={Object.fromEntries(SECTEURS.map((s) => [s.cle, s.nom]))} aide="Selon les domaines écrits dans chaque fiche." /></>}
        {rayon === 'startups' && <Case l="Seulement celles qui citent un brevet" v={brevet} ch={(v) => change(() => setBrevet(v))} />}
      </Grille>
      {rate ? <Avis ton="attention">Ces fiches n’ont pas pu être chargées. Vérifiez votre connexion, puis rechargez la page.</Avis> : attend ? <Vide>Chargement…</Vide> : (
        <>
          <p aria-live="polite" className="pil-gros"><b>{nombre(liste.length)}</b> {liste.length > 1 ? 'résultats' : 'résultat'}</p>
          {rayon === 'startups' && su && <p className="ate-note">Annuaire des start-up issues de la recherche publique, ministère chargé de la recherche, données du {dateLongue(su.maj)}.</p>}
          {!liste.length && <Vide>Rien ne correspond. Retirez un mot ou élargissez la région.</Vide>}
          <ul className="pil-items">{liste.slice(0, n)}</ul>
          {liste.length > n && <button type="button" className="ate-btn" onClick={() => setN(n + 24)}>En voir plus</button>}
        </>
      )}
    </>
  );
}
