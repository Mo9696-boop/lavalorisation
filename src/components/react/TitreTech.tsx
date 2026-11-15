/*
 * Le titre de l'accueil, « La Valorisation », passé à l'effet Tech Text
 * (React Bits) : sous le curseur, la lettre devient un tracé en pointillés,
 * cadrée et étiquetée comme sur un dessin technique. Demande du propriétaire,
 * 2026-10-14.
 *
 * Le titre HTML reste en place, à sa taille et à sa position : c'est lui qui
 * tient la mise en page (la phrase et le paragraphe s'alignent sur
 * « Valorisation »), qui se lit sans JavaScript et que lisent les moteurs de
 * recherche. Ce composant mesure ses deux mots, pose un dessin exactement
 * par-dessus chacun, puis masque le texte (visibility, pas display : la place
 * reste prise). Sans JavaScript, rien ne change.
 */
import { useEffect, useRef, useState } from 'react';
import TechText from './TechText';

type Mot = { texte: string; couleur: string; gauche: number; haut: number; largeur: number; hauteur: number; ligne: number; taille: number };

/* Marge autour de chaque mot : le cadre et l'étiquette de Tech Text débordent
   de la lettre. */
const MARGE = 28;
const BLEU = '#275de5';
const ENCRE = '#17130c';

function mesurer(titre: HTMLElement, cadre: HTMLElement): Mot[] {
  const repere = cadre.getBoundingClientRect();
  const mots: Mot[] = [];
  for (const [selecteur, couleur] of [
    ['.accueil__la > span', BLEU],
    ['.accueil__valorisation > span', ENCRE],
  ] as const) {
    const mot = titre.querySelector<HTMLElement>(selecteur);
    if (!mot) continue;
    /* La ligne de base réelle du texte HTML : un repère de taille nulle posé
       sur elle, le temps de la lire. */
    const sonde = document.createElement('span');
    sonde.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    mot.append(sonde);
    const ligne = sonde.getBoundingClientRect().top;
    sonde.remove();
    const r = mot.getBoundingClientRect();
    mots.push({
      texte: mot.textContent ?? '',
      couleur,
      gauche: r.left - repere.left,
      haut: r.top - repere.top,
      largeur: r.width,
      hauteur: r.height,
      ligne: ligne - r.top,
      taille: parseFloat(getComputedStyle(mot).fontSize),
    });
  }
  return mots;
}

export default function TitreTech() {
  const racine = useRef<HTMLDivElement>(null);
  const [mots, setMots] = useState<Mot[]>([]);

  useEffect(() => {
    /* Le composant est posé juste après le <h1>, dans le même bloc
       (.accueil__contenu, positionné) : un <div> n'a pas sa place dans un titre. */
    const cadre = racine.current?.parentElement?.closest<HTMLElement>('.accueil__contenu');
    const titre = cadre?.querySelector<HTMLElement>('h1');
    if (!cadre || !titre) return;
    let fini = false;
    const relever = () => {
      if (fini) return;
      const m = mesurer(titre, cadre);
      if (m.length === 2 && m.every((x) => x.largeur > 0)) {
        setMots(m);
        titre.classList.add('titre-tech--pret');
      }
    };
    /* Après les polices, puis après le lever de rideau du titre (≈ 330 ms). */
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      relever();
      setTimeout(relever, 700);
    });
    const suivi = new ResizeObserver(relever);
    suivi.observe(titre);
    return () => {
      fini = true;
      suivi.disconnect();
    };
  }, []);

  return (
    <div
      ref={racine}
      className="titre-tech"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {mots.map((m) => (
        <TechText
          key={m.texte}
          text={m.texte}
          fontFamily="Archivo, 'Segoe UI', Arial, sans-serif"
          fontWeight={800}
          fontSize={m.taille}
          letterSpacing={-0.035}
          color={m.couleur}
          accentColor={BLEU}
          reveal="letter"
          dashLength={4}
          dashGap={2}
          specks={15}
          reach={200}
          softness={0.7}
          strokeWidth={1.5}
          speed={1}
          lineStyle="dashed"
          selection
          labels
          draggable
          /* Balayage automatique gardé : choix du propriétaire (2026-10-14),
             qui l'autorise malgré la règle « rien ne défile en boucle ». En
             mouvement réduit, Tech Text le coupe de lui-même. */
          sweep
          exactSize
          originX={MARGE}
          baselineY={m.ligne + MARGE}
          style={{
            position: 'absolute',
            pointerEvents: 'auto',
            left: m.gauche - MARGE,
            top: m.haut - MARGE,
            width: m.largeur + MARGE * 2,
            height: m.hauteur + MARGE * 2,
          }}
        />
      ))}
    </div>
  );
}
