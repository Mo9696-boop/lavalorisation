/**
 * L'atelier « Créer votre entreprise » : la coquille (navigation, sauvegarde,
 * ressources, fenêtres). Le seul îlot React du site ; rien ne quitte le
 * navigateur, sauf la lecture de /creer-votre-entreprise/donnees.json.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import './atelier.css';
import './documents.css';
import { lireFichier, nouvelId, projetVide, type Projet } from './modele.ts';
import { MODULES, RESSOURCES, VUES, type CleModule } from './reference.ts';
import { charger, CLE_ILLISIBLE, CLE_PROJET, effacer, enregistrer, nomFichier, telecharger } from './stockage.ts';
import type { DonneesAtelier } from './donnees.ts';
import { messageContact, type ChoixContact } from './contact.ts';
import { Contexte, Case, Lien, useAtelier, type Atelier as TAtelier } from './champs.tsx';
import { Besoin, Clients, Equipe, Marche, Modele, Pi, Science, Voies } from './modules-projet.tsx';
import { Tableau } from './modules-tableau.tsx';
import { Analyses, Risques } from './modules-analyses.tsx';
import { Bibliotheque, Pistes } from './modules-pistes.tsx';
import { Aides, EtSi, Finances } from './modules-simulation.tsx';
import { Creation, Route } from './modules-route.tsx';
import { Studio, Visuel } from './modules-studio.tsx';

const ECRANS: Record<CleModule, () => ReactNode> = {
  tableau: Tableau, science: Science, besoin: Besoin, marche: Marche, clients: Clients, pi: Pi, voie: Voies, equipe: Equipe, modele: Modele, pistes: Pistes,
  finances: Finances, etsi: EtSi, analyses: Analyses, aides: Aides, bibliotheque: Bibliotheque, route: Route, risques: Risques, creation: Creation, visuel: Visuel, studio: Studio,
};
/** Ces écrans prennent toute la largeur : les ressources passent en dessous. */
const LARGES = new Set<CleModule>(['tableau', 'analyses', 'pistes', 'bibliotheque', 'risques']);
const moduleDuHash = (): CleModule | null => { const h = location.hash.slice(1); return h in ECRANS ? (h as CleModule) : null; };

/** Lu une seule fois, à l'ouverture : la case du navigateur et l'adresse. */
function ouverture() {
  const depart = new URLSearchParams(location.search).get('depart');
  const c = charger();
  let avis = '';
  let p: Projet;
  if (c.etat === 'ok') {
    p = c.projet;
    if (depart) avis = 'Vous avez déjà un projet ici : il est rouvert. Pour en commencer un autre, ouvrez le menu « Mon fichier ».';
  } else {
    p = projetVide(depart === 'resultat' || depart === 'idee' || depart === 'en-cours' ? depart : '');
    if (c.etat === 'illisible') avis = `${c.erreur} Une copie est gardée : ouvrez « Mon fichier » pour la télécharger.`;
    if (c.etat === 'bloque') avis = 'Ce navigateur refuse l’enregistrement. Exportez votre projet avant de fermer la page.';
  }
  const premier: CleModule = c.etat === 'ok' ? 'tableau' : depart === 'idee' ? 'besoin' : depart === 'en-cours' ? 'tableau' : 'science';
  if (location.search) history.replaceState(history.state, '', location.pathname + location.hash);
  return { p, avis, module: moduleDuHash() ?? premier };
}

function Fenetre({ titre, fermer, children }: { titre: string; fermer: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} className="ate-fenetre" aria-label={titre} onClose={fermer} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div><header><h2>{titre}</h2><button type="button" className="ate-btn" onClick={() => ref.current?.close()}>Fermer</button></header>{children}</div>
    </dialog>
  );
}

function Contact({ p }: { p: Projet }) {
  const [ch, setCh] = useState<ChoixContact>({ nom: false, etablissement: true, domaine: true, stade: true, probleme: true, solution: false, besoin: true });
  const [genere, setGenere] = useState(() => messageContact(p, ch));
  const [texte, setTexte] = useState(genere);
  const [copie, setCopie] = useState('');
  const NOMS: Record<keyof ChoixContact, string> = { nom: 'Le nom du projet', etablissement: 'L’établissement', domaine: 'Le domaine et la région', stade: 'Le stade et le TRL', probleme: 'Le problème', solution: 'La solution', besoin: 'Ce que vous cherchez' };
  const modifie = texte !== genere;
  return (
    <>
      <p>Cochez ce que vous acceptez de dire. Le message n’est envoyé à personne : vous le copiez, puis vous l’envoyez vous-même.</p>
      <div className="ate-deps">{(Object.keys(NOMS) as (keyof ChoixContact)[]).map((k) => <Case key={k} l={NOMS[k]} v={ch[k]} ch={(v) => { const n = { ...ch, [k]: v }; setCh(n); const g = messageContact(p, n); if (!modifie) { setTexte(g); } setGenere(g); }} />)}</div>
      {modifie && <p className="ate-note">Vous avez modifié le message : vos choix ne le changent plus. <button type="button" className="ate-lien" onClick={() => setTexte(genere)}>Reprendre le message proposé</button></p>}
      <div className="ch ch--large"><label htmlFor="msg-contact">Votre message</label><textarea id="msg-contact" rows={14} value={texte} onChange={(e) => setTexte(e.target.value)} /></div>
      <div className="ate-boutons"><button type="button" className="ate-btn ate-btn--fort" onClick={async () => { try { await navigator.clipboard.writeText(texte); setCopie('Copié.'); } catch { setCopie('La copie a échoué : sélectionnez le texte et copiez-le.'); } }}>Copier le message</button><span role="status">{copie}</span></div>
    </>
  );
}

function PanneauRessources({ module, ouvrirContact }: { module: CleModule; ouvrirContact: () => void }) {
  const { p, garder, maj } = useAtelier();
  const liste = RESSOURCES[module] ?? [];
  return (
    <aside className="ate-ressources" aria-label="Ressources pour cette étape">
      <details open>
        <summary>Ressources pour cette étape</summary>
        <ul>{liste.map((r) => (
          <li key={r.url}><Lien url={r.url}>{r.titre}</Lien><p>{r.sert}</p><p className="ate-note">{r.quand} Publié par : {r.editeur}. Accès libre.</p>
            {p.ressources.some((x) => x.url === r.url) ? <span className="ate-fait">Gardée</span> : <button type="button" className="ate-lien" onClick={() => garder({ titre: r.titre, url: r.url, type: r.url.startsWith('/') ? 'outil' : 'officiel' })}>Garder</button>}</li>
        ))}</ul>
        <button type="button" className="ate-btn" onClick={ouvrirContact}>Préparer un message de prise de contact</button>
      </details>
      {p.ressources.length > 0 && <details><summary>Mes ressources gardées ({p.ressources.length})</summary><ul>{p.ressources.map((r) => <li key={r.id}><Lien url={r.url}>{r.titre}</Lien><button type="button" className="ate-lien" onClick={() => maj((d) => { d.ressources = d.ressources.filter((x) => x.id !== r.id); })}>Retirer</button></li>)}</ul></details>}
    </aside>
  );
}

export default function Atelier() {
  const [debut] = useState(ouverture);
  const [p, setP] = useState<Projet>(debut.p);
  const [module, setModule] = useState<CleModule>(debut.module);
  const [avis, setAvis] = useState(debut.avis);
  const [toast, setToast] = useState<{ texte: string; avant?: Projet; n: number } | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [etat, setEtat] = useState<'' | 'attente' | 'ok'>('');
  const [autre, setAutre] = useState(false);
  const [fenetre, setFenetre] = useState<null | 'fichier' | 'donnees' | 'contact' | 'effacer' | 'nouveau'>(null);
  const [donnees, setDonnees] = useState<DonneesAtelier | null>(null);
  const [erreurDonnees, setErreurDonnees] = useState(false);
  const dernier = useRef(p);
  const sale = useRef(false);
  const titre = useRef<HTMLHeadingElement>(null);
  dernier.current = p;

  const ecrire = useCallback(() => {
    if (!sale.current) return;
    sale.current = false;
    const e = enregistrer(dernier.current);
    setErreur(e);
    setEtat(e ? '' : 'ok');
  }, []);
  useEffect(() => {
    if (!sale.current) return;
    setEtat('attente');
    const t = setTimeout(ecrire, 400);
    return () => clearTimeout(t);
  }, [p, ecrire]);
  useEffect(() => {
    const cache = () => document.visibilityState === 'hidden' && ecrire();
    const hash = () => { const m = moduleDuHash(); if (m) setModule(m); };
    /* Le même projet modifié dans un autre onglet : on prévient, on n'écrase pas. */
    const st = (e: StorageEvent) => { if (e.key === CLE_PROJET && e.newValue) setAutre(true); };
    addEventListener('pagehide', ecrire); document.addEventListener('visibilitychange', cache); addEventListener('hashchange', hash); addEventListener('storage', st);
    return () => { removeEventListener('pagehide', ecrire); document.removeEventListener('visibilitychange', cache); removeEventListener('hashchange', hash); removeEventListener('storage', st); };
  }, [ecrire]);
  useEffect(() => {
    fetch('/creer-votre-entreprise/donnees.json').then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))).then(setDonnees).catch(() => setErreurDonnees(true));
  }, []);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), toast.avant ? 9000 : 4000); return () => clearTimeout(t); }, [toast]);

  const maj = useCallback((f: (d: Projet) => void) => setP((x) => { const d = structuredClone(x); f(d); d.maj = new Date().toISOString(); sale.current = true; return d; }), []);
  const dire = useCallback((texte: string) => setToast({ texte, n: Date.now() }), []);
  const aller = useCallback((m: CleModule) => {
    if (location.hash !== `#${m}`) history.pushState(null, '', `#${m}`);
    setModule(m);
    requestAnimationFrame(() => { titre.current?.focus({ preventScroll: true }); titre.current?.scrollIntoView({ block: 'start' }); });
  }, []);
  useEffect(() => { const retour = () => { const m = moduleDuHash(); if (m) setModule(m); }; addEventListener('popstate', retour); return () => removeEventListener('popstate', retour); }, []);
  const remplacer = useCallback((x: Projet, m: CleModule = 'tableau') => { ecrire(); setP(x); sale.current = true; setAutre(false); setFenetre(null); setAvis(''); aller(m); }, [aller, ecrire]);

  const atelier: TAtelier = useMemo(() => ({
    p, maj, dire, aller, donnees, erreurDonnees,
    retirer: (texte, f) => { const avant = dernier.current; maj(f); setToast({ texte, avant, n: Date.now() }); },
    garder: (r) => { if (dernier.current.ressources.some((x) => x.url === r.url)) return dire('Déjà dans vos ressources.'); maj((d) => { d.ressources.push({ ...r, id: nouvelId('g') }); }); dire('Gardée dans « Mes ressources ».'); },
  }), [p, maj, dire, aller, donnees, erreurDonnees]);

  const importer = async (f: File | undefined) => {
    if (!f) return;
    const r = lireFichier(await f.text());
    if (!r.ok) return setAvis(`Import impossible. ${r.erreur} Votre projet n’a pas changé.`);
    const avant = dernier.current;
    remplacer(r.projet);
    setToast({ texte: 'Projet importé.', avant, n: Date.now() });
  };
  const exporter = () => telecharger(`${nomFichier(p.nom || 'projet')}-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(p, null, 1), 'application/json');
  const copieIllisible = (() => { try { return localStorage.getItem(CLE_ILLISIBLE); } catch { return null; } })();
  const Ecran = ECRANS[module];
  const vue = VUES.find((v) => v.modules.includes(module))!;

  return (
    <Contexte.Provider value={atelier}>
      <div className="ate">
        <div className="ate-barre">
          <p className="ate-projet"><b>{p.nom || 'Projet sans nom'}</b><span role="status">{erreur ? 'Non enregistré' : etat === 'attente' ? 'Enregistrement…' : etat === 'ok' ? 'Enregistré sur votre appareil. Nous ne recevons rien.' : 'Privé : gardé sur votre appareil. Nous ne recevons rien.'}</span></p>
          <div className="ate-boutons"><button type="button" className="ate-btn" onClick={() => setFenetre('fichier')}>Mon fichier</button><button type="button" className="ate-btn" onClick={() => setFenetre('donnees')}>Où vont mes données ?</button></div>
        </div>
        {erreur && <div className="ate-avis ate-avis--attention" role="alert">{erreur} <button type="button" className="ate-btn" onClick={exporter}>Exporter mon projet</button></div>}
        {autre && <div className="ate-avis ate-avis--attention" role="alert">Ce projet a été modifié dans un autre onglet. <button type="button" className="ate-btn" onClick={() => { const c = charger(); if (c.etat === 'ok') { sale.current = false; setP(c.projet); } setAutre(false); }}>Charger cette version</button> <button type="button" className="ate-lien" onClick={() => setAutre(false)}>Garder celle-ci</button></div>}
        {avis && <div className="ate-avis ate-avis--info" role="status">{avis} <button type="button" className="ate-lien" onClick={() => setAvis('')}>Fermer</button></div>}
        <div className={`ate-corps${LARGES.has(module) ? ' ate-corps--large' : ''}`}>
          <nav className="ate-nav" aria-label="Étapes de l’atelier">
            <div className="ate-nav-vues">{VUES.map((v) => <button key={v.cle} type="button" aria-current={v === vue ? 'true' : undefined} onClick={() => aller(v.modules[0])}>{v.nom}</button>)}</div>
            <label className="ate-nav-choix"><span className="ate-cache">Étape</span><select value={module} onChange={(e) => aller(e.target.value as CleModule)}>{vue.modules.map((m) => <option key={m} value={m}>{MODULES[m].nom}</option>)}</select></label>
            {VUES.map((v) => <div key={v.cle} className="ate-nav-groupe"><p>{v.nom}</p><ul>{v.modules.map((m) => <li key={m}><a href={`#${m}`} aria-current={m === module ? 'page' : undefined} onClick={(e) => { e.preventDefault(); aller(m); }}>{MODULES[m].nom}</a></li>)}</ul></div>)}
          </nav>
          <div className="ate-centre">
            <header className="ate-tete"><h2 ref={titre} tabIndex={-1}>{MODULES[module].nom}</h2><p>{MODULES[module].intro}</p></header>
            <Ecran key={`${module}-${p.id}`} />
            {(() => { const l = VUES.flatMap((v) => v.modules); const s = l[l.indexOf(module) + 1]; return s && <button type="button" className="ate-suivant" onClick={() => aller(s)}><span>Ensuite</span><b>{MODULES[s].nom}</b></button>; })()}
          </div>
          <PanneauRessources module={module} ouvrirContact={() => setFenetre('contact')} />
        </div>
        {toast && <div className="ate-toast" role="status" key={toast.n}>{toast.texte}{toast.avant && <button type="button" onClick={() => { sale.current = true; setP(toast.avant!); setToast(null); }}>Annuler</button>}</div>}
        {fenetre === 'fichier' && <Fenetre titre="Mon fichier" fermer={() => setFenetre(null)}>
          <ul className="ate-menu">
            <li><button type="button" className="ate-btn ate-btn--fort" onClick={exporter}>Exporter mon projet</button><p>Un fichier à garder en lieu sûr, ou à ouvrir sur un autre ordinateur. Il contient tout ce que vous avez écrit.</p></li>
            <li><label className="ate-btn ate-btn--fichier">Importer un projet<input type="file" accept=".json,application/json" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; void importer(f); }} /></label><p>Remplace le projet affiché. Exportez-le d’abord si vous y tenez.</p></li>
            <li><button type="button" className="ate-btn" onClick={() => setFenetre('nouveau')}>Commencer un autre projet</button><p>Un seul projet est gardé à la fois dans ce navigateur.</p></li>
            {copieIllisible && <li><button type="button" className="ate-btn" onClick={() => telecharger('sauvegarde-illisible.json', copieIllisible, 'application/json')}>Télécharger la sauvegarde illisible</button><p>La copie d’un ancien projet que l’outil n’a pas su relire.</p></li>}
            <li><button type="button" className="ate-suppr" onClick={() => setFenetre('effacer')}>Supprimer mon projet</button><p>Efface tout de ce navigateur.</p></li>
          </ul>
        </Fenetre>}
        {(fenetre === 'effacer' || fenetre === 'nouveau') && <Fenetre titre={fenetre === 'effacer' ? 'Supprimer mon projet ?' : 'Commencer un autre projet ?'} fermer={() => setFenetre(null)}>
          <p>« {p.nom || 'Projet sans nom'} » sera effacé de ce navigateur. Sans export, personne ne pourra le retrouver, même nous.</p>
          <div className="ate-boutons"><button type="button" className="ate-btn ate-btn--fort" onClick={exporter}>Exporter d’abord</button><button type="button" className="ate-btn" onClick={() => { sale.current = false; effacer(); setP(projetVide()); setEtat(''); setErreur(null); setFenetre(null); aller('science'); }}>{fenetre === 'effacer' ? 'Supprimer définitivement' : 'Effacer et recommencer'}</button></div>
        </Fenetre>}
        {fenetre === 'donnees' && <Fenetre titre="Où vont mes données ?" fermer={() => setFenetre(null)}>
          <ul className="ate-liste"><li><b>Elles restent dans ce navigateur, sur cet appareil.</b> Rien n’est envoyé à LaValorisation.com ni à un autre site, et vos réponses n’entrent pas dans nos statistiques de visite.</li><li>Une personne qui utilise la même session de cet ordinateur peut les lire.</li><li>Elles disparaissent si vous effacez les données du navigateur, et souvent en navigation privée. Exportez votre projet régulièrement.</li><li>Un fichier exporté ou un PDF n’est pas chiffré : choisissez à qui vous l’envoyez.</li></ul>
          <div className="ate-avis ate-avis--attention"><b>N’écrivez pas de secret.</b> Pas de formule, de code source, de détail d’une invention non déposée, ni de donnée de santé. Un pseudonyme suffit pour les personnes et le projet.</div>
        </Fenetre>}
        {fenetre === 'contact' && <Fenetre titre="Préparer un message" fermer={() => setFenetre(null)}><Contact p={p} /></Fenetre>}
      </div>
    </Contexte.Provider>
  );
}
