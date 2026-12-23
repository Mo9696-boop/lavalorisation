/** Ce qui est renseigné, sujet par sujet : cinq points chacun. */
import { useMemo } from 'react';
import { profil } from './analyse.ts';
import { useAtelier } from './champs.tsx';
import { Radar } from './graphes-pilotage.tsx';

export function Profil() {
  const { p, aller } = useAtelier();
  const dims = useMemo(() => profil(p), [p]);
  return (
    <div className="pil-profil">
      <Radar dims={dims} largeur={340} />
      <div>
        <ul className="pil-dims">{dims.map((d) => <li key={d.nom}><button type="button" onClick={() => aller(d.module)}><span>{d.nom}</span><i><i style={{ width: `${d.pct}%` }} /></i><b>{d.points.filter((x) => x.fait).length} sur {d.points.length}</b></button></li>)}</ul>
        <p className="ate-note">Points renseignés, sur cinq par sujet. Ce n’est ni une note, ni une chance de réussite.</p>
      </div>
    </div>
  );
}
