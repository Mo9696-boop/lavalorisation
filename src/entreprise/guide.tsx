/**
 * Une étape de la ligne : une question à l'écran, avec tout de suite ce que la
 * réponse apporte. Après la dernière, on revient sur la ligne. Une étape déjà
 * remplie s'ouvre sur son résumé. Chaque réponse s'écrit dans le vrai projet. La
 * place est dans l'adresse (#guide/clients/2) : le « retour » du navigateur marche.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { type CategorieTache, type ModeleRevenu, type NatureProjet, type Projet } from './modele.ts';
import { aidesPour, structuresPour } from './donnees.ts';
import { introModule, NATURES_PROJET, nomModule, stadesPour } from './nature.ts';
import { planifier, versIso } from './calendrier.ts';
import { aVenir } from './planning.ts';
import { planDepart } from './plans.ts';
import { suggestions } from './regles.ts';
import { DOMAINES, MODELES_REVENU, QUESTIONS_PI_SIMPLES, type CleModule } from './reference.ts';
import { REGIONS } from '../lib/trouver.ts';
import { assurerSegment, basculerActuel, basculerClient, basculerVente, changerActuel, etapeIci, etapes, nomOffre, poserActuel, poserDepense, poserSalaire, titreQuestion, type ClePlus, type CleQuestion, type Etape } from './parcours.ts';
import { Choix, Grille, Mois, Nombre, ON, Reponses, Texte, useAtelier, Zone } from './champs.tsx';
import { Dessin, Picto } from './dessins.tsx';
import { Aussitot, Cartes, DejaDetaille, Resultat } from './guide-outils.tsx';
import { CorpsPlus, Richesse } from './details.tsx';
import { AllerVoir, Amorces, Conseil, Portrait, PortraitCartes, Puces } from './riche.tsx';
import { ACTUELS, CLIENTS, PROBLEMES } from './conseils.ts';
import { CarteFrance, Chemin, FlouClair, EssaiPrix, Livret, Montants, Offre, Parts, Reservoir, VraiFaux } from './activites.tsx';
import { dateCourte, pluriel } from './format.ts';

const FACONS: [ModeleRevenu, string, string][] = [
  ['vente', 'Vendre un produit', 'Le client paie chaque unité.'],
  ['abonnement', 'Un abonnement', 'Le client paie tous les mois.'],
  ['prestation', 'Un service', 'Le client paie une mission ou une analyse.'],
  ['licence', 'Une licence', 'Une entreprise paie pour utiliser votre technologie.'],
  ['usage', 'À l’utilisation', 'Le client paie chaque fois qu’il s’en sert.'],
];

const PICTOS_TACHES: Record<CategorieTache, string> = { technologie: 'engrenage', marche: 'bulles', pi: 'cle', equipe: 'groupe', financement: 'argent', creation: 'entreprise', commercial: 'vente', autre: 'agenda' };

function Corps({ q }: { q: CleQuestion }) {
  const { p, maj, donnees, aller, retirer } = useAtelier();
  const f = p.finance;
  const seg = p.segments.find((s) => s.id === p.segmentPrincipal) ?? p.segments[0];
  /* Cliquer ajoute ; recliquer retire, avec « Annuler » : une fiche peut contenir d'autres réponses. */
  const bascule = (apres: string[], avant: string[], f: (d: Projet, x: string) => void) => {
    const plus = apres.find((x) => !avant.includes(x)); const moins = avant.find((x) => x.trim() && !apres.includes(x));
    if (plus) maj((d) => f(d, plus)); else if (moins) retirer(`« ${moins} » supprimé.`, (d) => f(d, moins));
  };
  switch (q) {
    case 'nom':
      return <Texte l="Nom du projet" v={p.nom} ch={(nom) => maj((d) => { d.nom = nom; })} max={120} />;
    case 'nature':
      return <Cartes images legende="D’où part votre projet" v={p.nature} ch={(v) => maj((d) => { d.nature = v as NatureProjet; })} options={NATURES_PROJET.map((n) => [n.cle, n.nom, n.dit])} />;
    case 'resultat':
      return <><Zone large lignes={4} l="Votre projet en quelques mots" v={p.resultat.description} ch={(v) => maj((d) => { d.resultat.description = v; })} ph={p.nature === 'recherche' ? 'Un capteur qui mesure la salinité d’un sol en continu.' : 'Une application qui prévient l’équipe technique dès qu’une panne est signalée.'} />
        {p.nature === 'recherche' ? <FlouClair flou="Une nouvelle approche de l’analyse des sols." clair="Un boîtier planté dans le champ, qui dit chaque matin où arroser." /> : <FlouClair flou="Une solution innovante pour l’hôtellerie." clair="Une liste partagée des chambres à réparer, mise à jour depuis le téléphone." />}</>;
    case 'stade':
      return <Chemin legende="Votre stade" v={p.resultat.stade} ch={(v) => maj((d) => { d.resultat.stade = v; })} options={stadesPour(p)} />;
    case 'lieu': {
      const aides = donnees && p.region ? aidesPour(donnees, p).length : 0;
      const pres = donnees && p.region ? structuresPour(donnees, p).length : 0;
      return (
        <>
          <Grille>
            <Choix l="Domaine" v={p.domaine} ch={(v) => maj((d) => { d.domaine = v; })} options={DOMAINES} vide="Choisir" />
            <Choix l="Région" v={p.region} ch={(v) => maj((d) => { d.region = v; })} options={[...REGIONS]} vide="Choisir" />
          </Grille>
          <CarteFrance v={p.region} ch={(v) => maj((d) => { d.region = v; })} />
          {(aides > 0 || pres > 0) && <Aussitot><p>Déjà trouvé pour vous : <b>{pluriel(aides, 'aide')}</b> à regarder et <b>{pluriel(pres, 'structure')}</b> dans votre région. Vous les retrouverez dans cette étape.</p></Aussitot>}
        </>
      );
    }
    case 'droits':
      return (
        <>
          <Reponses l="Le résultat vient-il d’un établissement public (université, organisme de recherche, hôpital) ?" v={p.pi.origine} ch={(v) => maj((d) => { d.pi.origine = v; })} options={ON} />
          <Reponses l="Allez-vous bientôt le publier ou le présenter en public ?" v={p.pi.publication} ch={(v) => maj((d) => { d.pi.publication = v; })} options={ON} />
          {p.pi.publication === 'oui' && <Aussitot ton="attention"><p><b>Contactez d’abord le service de valorisation de votre établissement.</b> Une présentation publique peut empêcher un dépôt de brevet.</p></Aussitot>}
          {p.pi.publication !== 'oui' && p.pi.origine === 'oui' && <Aussitot><p>Un résultat né dans un établissement public lui appartient souvent, seul ou avec d’autres. Vous ferez le point plus tard, dans cette étape.</p></Aussitot>}
          <VraiFaux cles={['presenter', 'brevet']} />
        </>
      );
    case 'client':
      return <><Puces libre={false} l="Plutôt…" v={p.segments.map((s) => s.nom)} options={CLIENTS} ch={(v) => bascule(v, p.segments.map((s) => s.nom), basculerClient)} />
        <Texte l="Votre premier groupe de clients" v={seg?.nom ?? ''} ph="Les laboratoires de contrôle qualité" ch={(nom) => maj((d) => { assurerSegment(d).nom = nom; })} />
        {p.segments.filter((s) => s !== seg).map((s, k) => <Texte key={s.id} l={`Groupe de clients n° ${k + 2}`} v={s.nom} ch={(nom) => maj((d) => { d.segments.find((x) => x.id === s.id)!.nom = nom; })} />)}</>;
    case 'probleme':
      return <Amorces l="Aujourd’hui…" v={p.resultat.probleme} poser={(d, x) => { d.resultat.probleme = x; }} options={PROBLEMES}><Zone large lignes={2} l="Le problème de vos clients, avec vos mots" v={p.resultat.probleme} ch={(v) => maj((d) => { d.resultat.probleme = v; })} ph="Ils perdent une journée à rassembler leurs mesures avant chaque audit." /></Amorces>;
    case 'actuel':
      return <><Puces libre={false} l="Avec…" v={p.concurrents.map((c) => c.nom)} options={ACTUELS} ch={(v) => bascule(v, p.concurrents.map((c) => c.nom), basculerActuel)} />
        <Texte l="Ce qu’ils utilisent aujourd’hui" v={p.concurrents[0]?.nom ?? ''} ph="Un cahier à la réception" ch={(nom) => maj((d) => poserActuel(d, nom))} />
        {p.concurrents.slice(1).map((c, k) => <Texte key={c.id} l={`Solution n° ${k + 2}`} v={c.nom} ch={(nom) => maj((d) => changerActuel(d, (l) => { l.find((x) => x.id === c.id)!.nom = nom; }))} />)}</>;
    case 'propriete':
      return <>{QUESTIONS_PI_SIMPLES.slice(0, 2).map((x) => <Reponses key={x.cle} l={x.q} aide={x.aide} v={p.pi[x.cle] as Projet['pi']['origine']} ch={(v) => maj((d) => { (d.pi as unknown as Record<string, string>)[x.cle] = v; })} options={ON} />)}<VraiFaux cles={['prestataire', 'logiciel']} /></>;
    case 'planning': {
      if (p.taches.length) return <Aussitot><p>Votre planning contient <b>{pluriel(p.taches.length, 'tâche ou jalon', 'tâches et jalons')}</b>. Revenez au parcours, ou ouvrez-le pour changer les dates.</p><button type="button" className="ate-btn" onClick={() => aller('route')}>Ouvrir mon planning</button></Aussitot>;
      const l = planDepart(p);
      return (
        <>
          <ol className="gui-taches">{l.map((t) => <li key={t.id}><Picto n={PICTOS_TACHES[t.categorie]} /><b>{t.titre}</b><span>{dateCourte(t.debut)}</span></li>)}</ol>
          <p className="ate-note">Les durées sont des suppositions. Vous changerez les dates ensuite.</p>
          <div className="ate-boutons"><button type="button" className="ate-btn ate-btn--fort" onClick={() => retirer('Planning créé.', (d) => { d.taches.push(...l); })}>Créer ce planning</button><button type="button" className="ate-lien" onClick={() => aller('route')}>Partir de zéro</button></div>
        </>
      );
    }
    case 'document':
      return (<>
        <Livret />
        <ul className="acc-cadres">{([['studio', 'Un document à envoyer', 'Une fiche d’une page, un dossier ou une présentation. En PDF ou en PowerPoint.'], ['visuel', 'Un schéma', 'Votre projet en une image, à montrer ou à glisser dans un message.']] as [CleModule, string, string][]).map(([m, n, t]) => <li key={m}><button type="button" onClick={() => aller(m)}><b>{n}</b><span>{t}</span></button></li>)}</ul>
        <Richesse />
      </>);
    case 'caisse':
      return <><Montants l="Environ…" v={f.tresorerieInitiale} ch={(v) => maj((d) => { d.finance.tresorerieInitiale = v; })} options={[0, 2000, 5000, 10000, 30000, 100000]} />
        <Nombre l="Argent disponible aujourd’hui" unite="€" min={-1e9} v={f.tresorerieInitiale} ch={(v) => maj((d) => { d.finance.tresorerieInitiale = v; })} /></>;
    case 'depenses': {
      const plusieurs = p.equipe.length > 1; const autres = f.depenses.length > 1 || f.depenses[0]?.nature === 'ponctuelle';
      return (
        <>
          <Grille>
            {plusieurs ? <DejaDetaille module="equipe" bouton="Modifier l’équipe">Vous avez déjà décrit {pluriel(p.equipe.length, 'personne ou poste', 'personnes ou postes')}.</DejaDetaille>
              : <Nombre l="Salaires par mois, cotisations comprises" unite="€" v={p.equipe[0]?.cout ?? null} aide="0 si personne n’est payé au départ." ch={(cout) => maj((d) => poserSalaire(d, cout))} />}
            {autres ? <DejaDetaille module="finances" bouton="Modifier les dépenses">Vous avez déjà détaillé vos dépenses.</DejaDetaille>
              : <Nombre l="Autres dépenses par mois" unite="€" v={f.depenses[0]?.montant ?? null} aide="Matériel, locaux, déplacements, prestataires." ch={(montant) => maj((d) => poserDepense(d, montant))} />}
          </Grille>
          {f.tresorerieInitiale !== null && (p.equipe.some((m) => m.cout) || f.depenses.some((d) => d.montant)) && <><Resultat /><Reservoir /></>}
        </>
      );
    }
    case 'vente': {
      const pris = f.revenus.map((r) => r.modele);
      const options = [...FACONS, ...(['redevance', 'hybride'] as const).filter((k) => pris.includes(k)).map((k): [ModeleRevenu, string, string] => [k, MODELES_REVENU[k].nom, `${MODELES_REVENU[k].formule}.`])];
      const cocher = (k: ModeleRevenu) => { const n = pris.filter((x) => x === k).length; if (n) retirer(n > 1 ? `${n} offres supprimées.` : `« ${options.find(([x]) => x === k)![1]} » supprimé.`, (d) => basculerVente(d, k)); else maj((d) => basculerVente(d, k)); };
      return (
        <>
          <Cartes images legende="Vos façons de vendre" v={pris} options={options} ch={(v) => cocher(v as ModeleRevenu)} />
          {f.revenus.length > 0 && <Grille>{f.revenus.map((r) => <Mois key={r.id} l={f.revenus.length > 1 ? `${nomOffre(r)} : première vente` : 'Première vente prévue'} v={r.debut} ch={(debut) => maj((d) => { d.finance.revenus.find((x) => x.id === r.id)!.debut = debut; })} />)}</Grille>}
        </>
      );
    }
    case 'prix':
      return (
        <>
          {f.revenus.map((r) => {
            const m = MODELES_REVENU[r.modele]; const U = (patch: Partial<typeof r>) => maj((d) => { Object.assign(d.finance.revenus.find((x) => x.id === r.id)!, patch); });
            return <Offre key={r.id} r={r} seule={f.revenus.length === 1}><Grille>
              {r.modele === 'redevance' ? <Nombre l="Taux de redevance" unite="%" max={100} v={r.taux} ch={(taux) => U({ taux })} /> : <Nombre l={m.prix} unite="€" v={r.prix} ch={(prix) => U({ prix })} />}
              {r.modele === 'hybride' && <Nombre l="Mise en service, par nouveau client" unite="€" v={r.prixEntree} ch={(prixEntree) => U({ prixEntree })} />}
              <Nombre l={m.volume} v={r.volume} ch={(volume) => U({ volume })} />
              <Nombre l="De plus chaque mois" min={-100} v={r.croissance} ch={(croissance) => U({ croissance })} aide={r.evolution === 'pct' ? 'En pourcentage.' : `En ${m.unite}. 0 si les ventes restent stables.`} />
            </Grille></Offre>;
          })}
          <Parts />
          <EssaiPrix />
        </>
      );
    default: return <CorpsPlus q={q as ClePlus} />;
  }
}

/** L'étape dont on revient : sa carte s'anime sur la ligne. */
export const retour: { cle: string } = { cle: '' };

/** Toutes les questions d'une étape, l'essentiel d'abord : leur rang est dans l'adresse. */
const toutes = (e: Etape) => [...e.questions, ...e.plus];
/** « clients/2 » : la deuxième question de l'étape. Sans numéro : la première sans réponse, ou le résumé. */
function ou(p: Projet, suite: string) {
  const [cle, n] = suite.split('/'); const l = etapes(p);
  const e = l.find((x) => x.cle === cle) ?? etapeIci(p) ?? l[0];
  const k = Number(n) - 1; const manque = e.questions.findIndex((q) => !q.repondu(p));
  return { cle: e.cle, i: Number.isInteger(k) && toutes(e)[k] ? k : manque };
}

/** Ce que l'étape donne, une fois remplie. */
function Fruit({ e }: { e: Etape }) {
  const { p, aller, donnees } = useAtelier();
  const aides = useMemo(() => (donnees && e.cle === 'aides' ? aidesPour(donnees, p) : []), [donnees, p, e.cle]);
  const plan = useMemo(() => planifier(p.taches, p.finance.debut), [p]);
  if (e.cle === 'argent') return p.finance.tresorerieInitiale !== null ? <><Resultat courbe /><Reservoir /></> : null;
  if (e.cle === 'ventes') return p.finance.tresorerieInitiale !== null || p.finance.revenus.length ? <Resultat courbe /> : null;
  if (e.cle === 'aides') return <>
    <ul className="pil-lignes gui-fruit">{aides.slice(0, 5).map((x) => <li key={x.d.id}><b>{x.d.nom}</b><span>{x.d.operateur}</span></li>)}</ul>
    <button type="button" className="ate-btn" onClick={() => aller('aides')}>{aides.length ? `Voir ${pluriel(aides.length, 'aide')} et ${pluriel(donnees ? structuresPour(donnees, p).length : 0, 'structure')}` : 'Chercher une aide'}</button></>;
  if (e.cle === 'planning') return <>
    <ul className="pil-lignes gui-fruit">{aVenir(plan, 5).map((x) => <li key={x.tache.id}><b>{x.tache.titre || 'Sans titre'}</b><span>{dateCourte(versIso(x.debut))} au {dateCourte(versIso(x.fin))}</span></li>)}</ul>
    <button type="button" className="ate-btn" onClick={() => aller('route')}>Ouvrir mon planning</button></>;
  if (e.cle === 'dossier') return <><Livret /><button type="button" className="ate-btn" onClick={() => aller('studio')}>Ouvrir mes documents</button><Richesse /></>;
  return null;
}

/** L'étape remplie : les réponses, ce qu'elles donnent, et de quoi aller plus loin. */
function Resume({ e }: { e: Etape }) {
  const { p, aller } = useAtelier();
  const conseils = useMemo(() => suggestions(p).filter((s) => e.modules.includes(s.module)).slice(0, 2), [p, e.modules]);
  return (
    <>
      <PortraitCartes cle={e.cle} />
      <Fruit e={e} />
      {conseils.length > 0 && <section className="gui-plus"><h3>À faire dans cette étape</h3><ul className="pil-lignes">{conseils.map((s) => <li key={s.id}><b>{s.titre}</b><span>{s.pourquoi}</span><button type="button" className="ate-lien" onClick={() => aller(s.module)}>Le faire</button></li>)}</ul></section>}
      <section className="gui-plus"><h3>Pour détailler</h3><ul className="acc-cadres">{e.modules.map((m) => <li key={m}><button type="button" onClick={() => aller(m)}><b>{nomModule(m, p)}</b><span>{introModule(m, p)}</span></button></li>)}</ul></section>
    </>
  );
}

export function Guide({ suite }: { suite: string }) {
  const { p, aller, dire } = useAtelier();
  /* L'écran est remonté à chaque question : la place est fixée à l'arrivée, pas pendant qu'on écrit. */
  const [{ cle, i }] = useState(() => ou(p, suite));
  const l = etapes(p); const e = l.find((x) => x.cle === cle)!;
  const l1 = toutes(e); const q = i < 0 ? null : l1[Math.min(i, l1.length - 1)];
  const plus = i >= e.questions.length;
  /* `modif` : on corrige une réponse déjà donnée, on revient donc au résumé de l'étape. */
  const [avant] = useState({ finie: e.finie, modif: !!q && (plus ? q.repondu(p) : e.finie), seul: !p.nom.trim() });
  const apres = l[l.indexOf(e) + 1];
  const zone = useRef<HTMLFormElement>(null);
  useEffect(() => {
    /* Au clavier d'ordinateur, on écrit tout de suite. Sur téléphone, le clavier cacherait la question. */
    const champ = matchMedia('(pointer: fine)').matches ? zone.current?.querySelector<HTMLElement>('.gui-corps :is(input[type=text], textarea)') : null;
    (champ ?? zone.current?.querySelector<HTMLElement>('h2'))?.focus({ preventScroll: true });
    /* On ne bouge la page que si le haut de la question n'est plus en vue. */
    const haut = zone.current?.getBoundingClientRect().top ?? 0;
    if (haut < 60 || haut > innerHeight / 2) zone.current?.closest('.ate')?.scrollIntoView({ block: 'start' });
  }, []);
  const valider = () => {
    if (!q) return apres ? aller('guide', apres.cle) : aller('accueil');
    if (avant.modif) return aller('guide', e.cle);
    if (q.cle === 'nom' && avant.seul) return aller('accueil');
    if (e.finie && !avant.finie) { retour.cle = e.cle; dire(`Étape remplie : ${e.nom.toLowerCase()}.`); }
    /* L'essentiel d'abord ; quand il est dit, les questions facultatives s'enchaînent. */
    const n = l1.findIndex((x, k) => k > i && !x.repondu(p) && (k < e.questions.length || e.finie));
    if (n < 0) aller('accueil'); else aller('guide', `${e.cle}/${n + 1}`);
  };
  const repondu = !!q?.repondu(p);
  /* La toute première question reste seule à l'écran : un nom, et c'est parti. */
  const riche = !!q && !avant.seul;
  return (
    <form className={`gui ate-centre${q ? '' : ' gui--resume'}${riche ? ' gui--riche' : ''}`} ref={zone} style={{ viewTransitionName: 'etape-' + e.cle }} onSubmit={(x) => { x.preventDefault(); valider(); }}>
      <header>
        <Dessin e={e.cle} />
        <p className="ate-sur">{q && plus ? `${e.nom}, pour aller plus loin` : q ? `${e.nom}${e.questions.length > 1 ? `, question ${i + 1} sur ${e.questions.length}` : ''}` : `Étape ${l.indexOf(e) + 1} sur ${l.length}`}</p>
        <h2 tabIndex={-1}>{q ? titreQuestion(q, p) : e.nom}</h2>
        {q && <p className="gui-aide">{q.aide}</p>}
      </header>
      <div className="gui-corps">{q ? <Corps q={q.cle} /> : <Resume e={e} />}</div>
      {riche && <Conseil q={q.cle} />}
      <div className="gui-suite">
        {q && i > 0 && !avant.modif && !plus && <button type="button" className="ate-btn" onClick={() => aller('guide', `${e.cle}/${i}`)}>Retour</button>}
        {(!q || plus) && <button type="button" className={`ate-btn${q ? '' : ' ate-btn--fort'}`} onClick={() => aller('accueil')}>Revenir au parcours</button>}
        {(q || apres) && <button type="submit" className={`ate-btn${q && repondu ? ' ate-btn--fort' : ''}`}>{!q ? `Étape suivante : ${apres.nom.toLowerCase()}` : avant.modif ? 'Valider' : repondu ? 'Continuer' : 'Passer'}</button>}
      </div>
      {riche && <div className="ri-bas"><Portrait ici={q.cle} /><AllerVoir q={q.cle} /></div>}
      {avant.seul && <p className="ate-note">Ce que vous écrivez reste sur votre appareil. Nous ne recevons rien.</p>}
    </form>
  );
}
