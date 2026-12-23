/**
 * L'enregistrement dans le navigateur (localStorage). Rien ne part sur
 * Internet.
 */
import { lireProjet, type Projet } from './modele.ts';

export const CLE_PROJET = 'lv-entreprise';
/** Une copie de ce qu'on n'a pas su lire : jamais écrasée en silence. */
export const CLE_ILLISIBLE = 'lv-entreprise-illisible';

export type Charge = { etat: 'vide' } | { etat: 'ok'; projet: Projet } | { etat: 'illisible'; erreur: string } | { etat: 'bloque' };

export function charger(): Charge {
  let brut: string | null;
  try {
    brut = localStorage.getItem(CLE_PROJET);
  } catch {
    return { etat: 'bloque' };
  }
  if (!brut) return { etat: 'vide' };
  try {
    const r = lireProjet(JSON.parse(brut));
    if (r.ok) return { etat: 'ok', projet: r.projet };
    localStorage.setItem(CLE_ILLISIBLE, brut);
    return { etat: 'illisible', erreur: r.erreur };
  } catch {
    try { localStorage.setItem(CLE_ILLISIBLE, brut); } catch { /* plus de place : la case d'origine reste intacte */ }
    return { etat: 'illisible', erreur: 'La sauvegarde de ce navigateur est abîmée.' };
  }
}

/** null : enregistré. Sinon, un message à montrer. */
export function enregistrer(p: Projet): string | null {
  try {
    localStorage.setItem(CLE_PROJET, JSON.stringify(p));
    return null;
  } catch (e) {
    const plein = e instanceof DOMException && /quota/i.test(e.name);
    return plein
      ? 'La mémoire de ce navigateur est pleine : vos derniers changements ne sont pas enregistrés. Exportez votre projet, puis supprimez d’anciennes versions de documents ou le logo.'
      : 'Ce navigateur refuse l’enregistrement (navigation privée ou réglage). Exportez votre projet avant de fermer la page.';
  }
}
export function effacer(): void {
  try { localStorage.removeItem(CLE_PROJET); } catch { /* rien à effacer */ }
}

/** Propose un fichier au téléchargement, fabriqué sur place. */
export function telecharger(nom: string, contenu: BlobPart, type: string): void {
  const url = URL.createObjectURL(new Blob([contenu], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nom;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
export const nomFichier = (t: string) =>
  t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'projet';
