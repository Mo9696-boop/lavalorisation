/** Vue « Ma feuille de route » : calendrier, tâches, démarches de création. */
import { useMemo, useState } from 'react';
import { neuf, nouvelId, type CategorieTache, type Projet, type Tache } from './modele.ts';
import { avancement, creeraitCycle, planifier, versIso, versJour, type Prevue } from './calendrier.ts';
import { CATEGORIES_TACHE, DEMARCHES, JALONS_PROPOSES, LU_LE, SOURCES, STATUTS_TACHE } from './reference.ts';
import { Avis, Bloc, Case, Choix, Grille, Lien, Nombre, ON, Reponses, Texte, Vide, Zone, useAtelier } from './champs.tsx';
import { Gantt, reperesSimulation } from './schemas.tsx';
import { useLargeur } from './graphes.tsx';
import { dateCourte, moisLong, pluriel, typo } from './format.ts';

const NATURES = { estimation: 'Votre estimation', officiel: 'Délai officiel', cible: 'Date visée' };

function Editeur({ x, fermer }: { x: Prevue; fermer: () => void }) {
  const { p, maj, retirer, dire } = useAtelier();
  const t = x.tache;
  const U = (patch: Partial<Tache>) => maj((d) => { Object.assign(d.taches.find((y) => y.id === t.id)!, patch); });
  const jalon = t.type === 'jalon';
  const depense = p.finance.depenses.find((d) => d.tache === t.id);
  const basculer = (id: string, v: boolean) => {
    if (v && creeraitCycle(p.taches, t.id, id)) return dire('Impossible : ces deux tâches s’attendraient l’une l’autre.');
    U({ dependances: v ? [...t.dependances, id] : t.dependances.filter((y) => y !== id) });
  };
  return (
    <div className="ate-fiche-corps">
      <Grille>
        <Texte l="Titre" v={t.titre} ch={(titre) => U({ titre })} max={140} />
        <Choix l="Type" v={t.type} ch={(type) => U({ type, duree: type === 'jalon' ? 0 : t.duree || 30 })} options={{ tache: 'Tâche, avec une durée', jalon: 'Jalon, à une date' }} />
        <Texte type="date" l={jalon ? 'Date souhaitée' : 'Début souhaité'} v={t.debut} ch={(debut) => U({ debut })} />
        {!jalon && <Nombre l="Durée" unite="jours" min={1} max={3650} v={t.duree} ch={(n) => U({ duree: Math.round(n ?? 1) })} />}
        <Choix l="D’où vient ce délai ?" v={t.nature} ch={(nature) => U({ nature })} options={NATURES} />
        <Choix l="Catégorie" v={t.categorie} ch={(categorie) => U({ categorie })} options={CATEGORIES_TACHE} />
        <Choix l="Avancement" v={t.statut} ch={(statut) => U({ statut })} options={STATUTS_TACHE} />
        <Texte l="Responsable" v={t.responsable} ch={(responsable) => U({ responsable })} options={p.equipe.map((m) => m.nom || m.role).filter(Boolean)} />
        <Texte l="Preuve que c’est terminé" v={t.preuve} ch={(preuve) => U({ preuve })} />
        <Nombre l="Coût estimé" unite="€" v={t.cout} ch={(cout) => maj((d) => { d.taches.find((y) => y.id === t.id)!.cout = cout; const dep = d.finance.depenses.find((y) => y.tache === t.id); if (dep) dep.montant = cout; })} />
      </Grille>
      {t.cout !== null && t.cout > 0 && <Case l="Compter ce coût dans la trésorerie, au mois de la tâche" v={!!depense} ch={(v) => maj((d) => {
        if (v) d.finance.depenses.push({ ...neuf.depense(), libelle: t.titre, categorie: 'autre', nature: 'ponctuelle', montant: t.cout, tache: t.id });
        else d.finance.depenses = d.finance.depenses.filter((y) => y.tache !== t.id);
      })} />}
      <Zone large lignes={2} l="Description" v={t.description} ch={(description) => U({ description })} />
      {t.source && <p className="ate-note">Source : <Lien url={t.source}>page officielle</Lien>, lue le {dateCourte(LU_LE)}.</p>}
      {p.taches.length > 1 && <details className="ate-plus" open={t.dependances.length > 0}><summary>Cette {jalon ? 'étape' : 'tâche'} attend… ({t.dependances.length})</summary>
        <div className="ate-deps">{p.taches.filter((y) => y.id !== t.id).map((y) => <Case key={y.id} l={y.titre || 'Sans titre'} v={t.dependances.includes(y.id)} ch={(v) => basculer(y.id, v)} />)}</div></details>}
      <div className="ate-boutons"><button type="button" className="ate-btn" onClick={fermer}>Fermer</button>
        <button type="button" className="ate-suppr" onClick={() => { fermer(); retirer(`« ${t.titre || 'Sans titre'} » supprimé.`, (d) => { d.taches = d.taches.filter((y) => y.id !== t.id).map((y) => ({ ...y, dependances: y.dependances.filter((z) => z !== t.id) })); d.finance.depenses = d.finance.depenses.filter((y) => y.tache !== t.id); }); }}>Supprimer</button></div>
    </div>
  );
}

export function Route() {
  const { p, maj } = useAtelier();
  const plan = useMemo(() => planifier(p.taches, p.finance.debut), [p]);
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [filtre, setFiltre] = useState<CategorieTache | ''>('');
  const [ref, L] = useLargeur();
  const av = avancement(p.taches);
  const nom = (id: string) => plan.parId.get(id)?.tache.titre || 'Sans titre';
  const retiennent = plan.prevues.filter((x) => x.tache.statut !== 'fait' && plan.prevues.some((y) => y.attend.includes(x.tache.id)));
  const tri = plan.prevues.filter((x) => !filtre || x.tache.categorie === filtre).sort((a, b) => a.debut - b.debut);
  const auj = versJour(new Date().toISOString());
  const reperes = reperesSimulation(p);
  const ajouter = (o: Partial<Tache>) => { const id = nouvelId('t'); maj((d) => { d.taches.push({ ...neuf.tache(), debut: new Date().toISOString().slice(0, 10), ...o, id }); }); setOuvert(id); setFiltre(''); setTimeout(() => document.getElementById(`t-${id}`)?.scrollIntoView({ block: 'center' }), 60); };
  const proposes = JALONS_PROPOSES.filter((j) => !p.taches.some((t) => t.titre === j.titre));
  return (
    <>
      {plan.cycles.map((c, i) => <Avis key={i} ton="attention"><b>Ces tâches s’attendent en boucle :</b> {[...c, c[0]].map(nom).join(' → ')}. Ouvrez l’une d’elles et retirez une dépendance.</Avis>)}
      <Bloc titre="Le calendrier" intro={av.total ? `${av.faites} sur ${av.total} terminés. Barres : tâches. Losanges : jalons. Traits fins : dépendances.` : undefined}>
        <div ref={ref}>{p.taches.length ? <div className="ate-defile"><Gantt p={p} plan={plan} largeur={Math.max(L, 520)} ouvrir={(id) => { setFiltre(''); setOuvert(id); setTimeout(() => document.getElementById(`t-${id}`)?.scrollIntoView({ block: 'center' }), 60); }} /></div>
          : <Vide vers={['creation', 'Voir les démarches de création']}>Votre feuille de route est vide. Ajoutez une première tâche, un jalon proposé, ou les démarches de création.</Vide>}</div>
        {p.taches.length > 0 && <ul className="gr-legende ate-legende-gantt">{([['À faire', '#9db4e3'], ['En cours', '#2256bb'], ['Fait', '#a69d8e'], ['Bloqué', '#a35200']] as const).map(([n, c]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul>}
      </Bloc>
      {retiennent.length > 0 && <Bloc titre="Ce qui retient la suite"><ul className="ate-liste">{retiennent.map((x) => <li key={x.tache.id}><b>{x.tache.titre || 'Sans titre'}</b>{x.tache.statut === 'bloque' ? ' (bloqué)' : x.fin < auj ? ' (en retard)' : ''} : attendu par {plan.prevues.filter((y) => y.attend.includes(x.tache.id)).map((y) => typo(`« ${y.tache.titre || 'Sans titre'} »`)).join(', ')}.</li>)}</ul></Bloc>}
      <Bloc titre="Tâches et jalons" intro="Les durées sont vos estimations : ajustez-les dès que vous en savez plus.">
        {p.taches.length > 0 && <Choix l="Montrer" v={filtre} vide="Toutes les catégories" ch={(v) => setFiltre(v)} options={CATEGORIES_TACHE} />}
        <div className="ate-fiches">{tri.map((x) => (
          <div key={x.tache.id} id={`t-${x.tache.id}`} className={`ate-fiche ate-fiche--${x.tache.statut}${ouvert === x.tache.id ? ' est-ouverte' : ''}`}>
            <button type="button" className="ate-fiche-tete" aria-expanded={ouvert === x.tache.id} onClick={() => setOuvert(ouvert === x.tache.id ? null : x.tache.id)}>
              <b>{x.tache.type === 'jalon' ? '◆ ' : ''}{x.tache.titre || 'Sans titre'}</b>
              <span>{dateCourte(versIso(x.debut))}{x.tache.type === 'jalon' ? '' : ` au ${dateCourte(versIso(x.fin))}`} · {STATUTS_TACHE[x.tache.statut]}{x.retard > 0 ? ` · décalé de ${pluriel(x.retard, 'jour')}` : ''}</span>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
            </button>
            {ouvert === x.tache.id && <Editeur x={x} fermer={() => setOuvert(null)} />}
          </div>
        ))}</div>
        <div className="ate-boutons"><button type="button" className="ate-ajout" onClick={() => ajouter({ duree: 30 })}>+ Ajouter une tâche</button><button type="button" className="ate-ajout" onClick={() => ajouter({ type: 'jalon', duree: 0, nature: 'cible' })}>+ Ajouter un jalon</button></div>
        {proposes.length > 0 && <details className="ate-plus"><summary>Jalons souvent utiles</summary><div className="ate-boutons">{proposes.map((j) => <button key={j.titre} type="button" className="ate-btn" onClick={() => ajouter({ type: 'jalon', duree: 0, nature: 'cible', titre: j.titre, categorie: j.categorie, preuve: j.preuve })}>+ {j.titre}</button>)}</div></details>}
      </Bloc>
      {reperes.length > 0 && <Bloc titre="Repères venus de vos simulations" intro="Ces dates viennent de l’équipe et des finances. Changez-les là-bas.">
        <ul className="ate-liste">{reperes.map((r, i) => <li key={i}><b>{moisLong(versIso(r.jour))}</b> : {r.titre} <small>({r.genre.toLowerCase()})</small></li>)}</ul></Bloc>}
    </>
  );
}

/* ================================================================== */
/* 12. Création et lancement                                            */
/* ================================================================== */

export function Creation() {
  const { p, maj, dire, aller } = useAtelier();
  const [depart, setDepart] = useState(new Date().toISOString().slice(0, 10));
  const liste = DEMARCHES.filter((d) => (d.si === 'public' ? p.pi.origine !== 'non' : d.si === 'reglemente' ? p.secteurReglemente !== 'non' : true));
  const id = (cle: string) => `dem-${cle}`;
  const presente = (cle: string) => p.taches.some((t) => t.id === id(cle));
  const ajouter = (cles: string[]) => maj((d: Projet) => {
    for (const x of DEMARCHES) if (cles.includes(x.cle) && !d.taches.some((t) => t.id === id(x.cle)))
      d.taches.push({ ...neuf.tache(), id: id(x.cle), titre: x.titre, description: x.description, categorie: x.categorie, type: x.type, duree: x.duree, debut: depart, preuve: x.preuve, source: x.source ? SOURCES[x.source].url : '', dependances: x.apres.map(id) });
    /* Une dépendance vers une démarche jamais ajoutée ne retient rien : on l'enlève. */
    for (const t of d.taches) t.dependances = t.dependances.filter((y) => d.taches.some((z) => z.id === y));
    /* Et on la remet quand les deux bouts existent. */
    for (const x of DEMARCHES) { const t = d.taches.find((y) => y.id === id(x.cle)); if (t && cles.includes(x.cle)) t.dependances = x.apres.map(id).filter((y) => d.taches.some((z) => z.id === y)); }
  });
  const restantes = liste.filter((d) => !presente(d.cle));
  return (
    <>
      <Bloc titre="Votre situation">
        <Grille>
          <Reponses l="Votre activité est-elle réglementée ?" aide="Santé, dispositifs médicaux, chimie, alimentation, transport, énergie… sont souvent concernés." v={p.secteurReglemente} ch={(v) => maj((d) => { d.secteurReglemente = v; })} options={ON} />
          <Reponses l="Le résultat vient-il d’un établissement public ?" aide="La même question que dans « Propriété intellectuelle »." v={p.pi.origine} ch={(v) => maj((d) => { d.pi.origine = v; })} options={ON} />
        </Grille>
        {p.secteurReglemente !== 'non' && <Avis ton="attention">{p.secteurReglemente === 'oui' ? 'Des autorisations peuvent être nécessaires avant de commencer.' : 'Vérifiez ce point avant de commencer.'} L’INPI demande de contrôler les règles de la profession avant la création. Interrogez aussi l’autorité de votre secteur.</Avis>}
        {p.pi.origine !== 'non' && <Avis>Si vous êtes agent public, demandez à votre établissement quelles autorisations il vous faut avant de créer une entreprise ou d’y travailler.</Avis>}
      </Bloc>
      <Bloc titre="Les démarches, dans l’ordre" intro="Les durées sont des ordres de grandeur à ajuster, pas des délais officiels." action={restantes.length > 0 ? undefined : <button type="button" className="ate-btn" onClick={() => aller('route')}>Voir ma feuille de route</button>}>
        {restantes.length > 0 && <div className="ate-ajout-dem"><Texte type="date" l="Commencer le" v={depart} ch={setDepart} /><button type="button" className="ate-btn ate-btn--fort" onClick={() => { ajouter(liste.map((d) => d.cle)); dire(`${pluriel(restantes.length, 'démarche ajoutée', 'démarches ajoutées')} à la feuille de route.`); }}>Ajouter {restantes.length === liste.length ? 'toutes les démarches' : `les ${restantes.length} restantes`}</button></div>}
        <ol className="ate-demarches">{liste.map((d) => { const t = p.taches.find((x) => x.id === id(d.cle)); const s = d.source && SOURCES[d.source]; return (
          <li key={d.cle} className={t?.statut === 'fait' ? 'est-fait' : ''}>
            <h4>{d.titre}</h4><p>{d.description}</p>
            <p className="ate-note">Preuve : {d.preuve.toLowerCase()}.{d.duree > 0 && ` Durée proposée : ${pluriel(d.duree, 'jour')}.`}{s && <> Source : <Lien url={s.url}>{s.editeur}</Lien>, page lue le {dateCourte(LU_LE)}.</>}{d.lien && <> <Lien url={d.lien}>Voir sur LaValorisation.com</Lien></>}</p>
            {t ? <Choix l="Avancement" v={t.statut} ch={(statut) => maj((q) => { q.taches.find((x) => x.id === t.id)!.statut = statut; })} options={STATUTS_TACHE} /> : <button type="button" className="ate-btn" onClick={() => ajouter([d.cle])}>Ajouter à ma feuille de route</button>}
          </li>); })}</ol>
        <p className="ate-note">Repères pour créer une société en France. Un avocat, un notaire ou un expert-comptable peut adapter ces étapes à votre cas.</p>
      </Bloc>
    </>
  );
}
