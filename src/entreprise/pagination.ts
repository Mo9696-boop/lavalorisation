/**
 * Mise en pages : répartit des unités mesurées dans des pages de hauteur fixe.
 * Module PUR. L'aperçu et le PDF montrent les mêmes pages, puisque rien n'est
 * laissé au découpage du navigateur.
 *
 *  - un titre (`lie`) part avec ce qui le suit : jamais seul en bas de page ;
 *  - une ligne de tableau n'est pas coupée ; l'en-tête est répété (`entete`) ;
 *  - `saut` : l'unité commence une page ;
 *  - une page n'est jamais vide.
 */
export interface Mesure { h: number; lie?: boolean; saut?: boolean; groupe?: string; entete?: number }

export function paginer(unites: Mesure[], hauteur: number, premiere = hauteur): number[][] {
  const pages: number[][] = [];
  let page: number[] = [];
  let reste = premiere;
  const neuve = () => {
    if (page.length) pages.push(page);
    page = [];
    reste = hauteur;
  };
  /** L'en-tête ne compte que si le tableau commence, ou reprend, sur cette page. */
  const cout = (i: number, precedent: number | undefined) => {
    const u = unites[i];
    const suite = u.groupe !== undefined && precedent !== undefined && unites[precedent].groupe === u.groupe;
    return u.h + (u.groupe !== undefined && !suite ? (u.entete ?? 0) : 0);
  };
  /** La hauteur à réserver pour ne pas séparer un titre de ce qu'il annonce. */
  const besoin = (i: number, precedent: number | undefined): number =>
    cout(i, precedent) + (unites[i].lie && i + 1 < unites.length && !unites[i + 1].saut ? besoin(i + 1, i) : 0);

  for (let i = 0; i < unites.length; i++) {
    if (unites[i].saut) neuve();
    const avant = page[page.length - 1];
    /* Déjà tenu avec le titre qui précède : ne pas re-couper entre les deux. */
    const tenu = avant !== undefined && unites[avant].lie;
    if (!tenu && page.length && besoin(i, avant) > reste) neuve();
    else if (tenu && cout(i, avant) > reste && page.some((k) => !unites[k].lie)) neuve();
    reste -= cout(i, page[page.length - 1]);
    page.push(i);
  }
  neuve();
  return pages;
}

/** Coupe un long texte en morceaux insécables d'une taille raisonnable, à la fin des phrases. */
export function morceaux(texte: string, max = 700): string[] {
  const out: string[] = [];
  for (const para of texte.split(/\n+/).map((x) => x.trim()).filter(Boolean)) {
    let bloc = '';
    for (const ph of para.match(/[^.!?…]+(?:[.!?…]+["»)]*\s*|$)/g) ?? [para]) {
      for (const bout of ph.length > max ? (ph.match(new RegExp(`.{1,${max}}(?:\\s|$)|.{1,${max}}`, 'gs')) ?? [ph]) : [ph]) {
        if (bloc && bloc.length + bout.length > max) { out.push(bloc.trim()); bloc = ''; }
        bloc += bout;
      }
    }
    if (bloc.trim()) out.push(bloc.trim());
  }
  return out;
}
