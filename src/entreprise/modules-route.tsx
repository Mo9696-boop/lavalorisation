/** « Créer la société » : les démarches, à poser sur le planning. */
import { useState } from 'react';
import { neuf, type Projet } from './modele.ts';
import { DEMARCHES, LU_LE, SOURCES, STATUTS_TACHE } from './reference.ts';
import { horsRecherche } from './nature.ts';
import { Avis, Bloc, Choix, Grille, Lien, ON, Reponses, Texte, useAtelier } from './champs.tsx';
import { dateCourte, pluriel } from './format.ts';

/* ================================================================== */
/* 12. Création et lancement                                            */
/* ================================================================== */

export function Creation() {
  const { p, maj, dire, aller } = useAtelier();
  const [depart, setDepart] = useState(new Date().toISOString().slice(0, 10));
  const liste = DEMARCHES.filter((d) => (d.si === 'public' ? !horsRecherche(p) : d.si === 'reglemente' ? p.secteurReglemente !== 'non' : true));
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
          {!p.nature && <Reponses l="Le résultat vient-il d’un établissement public ?" aide="La même question que dans « Propriété intellectuelle »." v={p.pi.origine} ch={(v) => maj((d) => { d.pi.origine = v; })} options={ON} />}
        </Grille>
        {p.secteurReglemente !== 'non' && <Avis ton="attention">{p.secteurReglemente === 'oui' ? 'Des autorisations peuvent être nécessaires avant de commencer.' : 'Vérifiez ce point avant de commencer.'} L’INPI demande de contrôler les règles de la profession avant la création. Interrogez aussi l’autorité de votre secteur.</Avis>}
        {!horsRecherche(p) && <Avis>Si vous êtes agent public, demandez à votre établissement quelles autorisations il vous faut avant de créer une entreprise ou d’y travailler.</Avis>}
      </Bloc>
      <Bloc titre="Les démarches, dans l’ordre" intro="Les durées sont des ordres de grandeur à ajuster, pas des délais officiels." action={restantes.length > 0 ? undefined : <button type="button" className="ate-btn" onClick={() => aller('route')}>Voir mon planning</button>}>
        {restantes.length > 0 && <div className="ate-ajout-dem"><Texte type="date" l="Commencer le" v={depart} ch={setDepart} /><button type="button" className="ate-btn ate-btn--fort" onClick={() => { ajouter(liste.map((d) => d.cle)); dire(`${pluriel(restantes.length, 'démarche ajoutée', 'démarches ajoutées')} au planning.`); }}>Ajouter {restantes.length === liste.length ? 'toutes les démarches' : `les ${restantes.length} restantes`}</button></div>}
        <ol className="ate-demarches">{liste.map((d) => { const t = p.taches.find((x) => x.id === id(d.cle)); const s = d.source && SOURCES[d.source]; return (
          <li key={d.cle} className={t?.statut === 'fait' ? 'est-fait' : ''}>
            <h4>{d.titre}</h4><p>{d.description}</p>
            <p className="ate-note">Preuve : {d.preuve.toLowerCase()}.{d.duree > 0 && ` Durée proposée : ${pluriel(d.duree, 'jour')}.`}{s && <> Source : <Lien url={s.url}>{s.editeur}</Lien>, page lue le {dateCourte(LU_LE)}.</>}{d.lien && <> <Lien url={d.lien}>Voir sur LaValorisation.com</Lien></>}</p>
            {t ? <Choix l="Avancement" v={t.statut} ch={(statut) => maj((q) => { q.taches.find((x) => x.id === t.id)!.statut = statut; })} options={STATUTS_TACHE} /> : <button type="button" className="ate-btn" onClick={() => ajouter([d.cle])}>Ajouter à mon planning</button>}
          </li>); })}</ol>
        <p className="ate-note">Repères pour créer une société en France. Un avocat, un notaire ou un expert-comptable peut adapter ces étapes à votre cas.</p>
      </Bloc>
    </>
  );
}
