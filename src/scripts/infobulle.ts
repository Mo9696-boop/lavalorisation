/**
 * Infobulle des graphiques (2026-12-07). Toute marque portant `data-ib`
 * (JSON : { t: titre, l: [lignes] }) dans une zone `[data-ib-zone]` montre une
 * bulle au survol, au clavier (focus) et au toucher. La bulle est un seul
 * élément par zone, posé en `position: absolute` près de la marque, gardé
 * dans la zone. Le texte est posé avec textContent : rien n'est interprété.
 */
type Info = { t: string; l?: string[] };

function bulleDe(zone: HTMLElement): HTMLElement {
  let b = zone.querySelector<HTMLElement>(':scope > .ib');
  if (!b) {
    b = document.createElement('div');
    b.className = 'ib';
    b.setAttribute('role', 'status');
    b.hidden = true;
    zone.append(b);
  }
  return b;
}

function montrer(zone: HTMLElement, marque: Element, x?: number, y?: number) {
  let info: Info;
  try {
    info = JSON.parse(marque.getAttribute('data-ib') ?? '');
  } catch {
    return;
  }
  const b = bulleDe(zone);
  const titre = document.createElement('strong');
  titre.textContent = info.t;
  b.replaceChildren(titre, ...(info.l ?? []).map((l) => Object.assign(document.createElement('span'), { textContent: l })));
  b.hidden = false;
  zone.querySelectorAll('.est-survole').forEach((m) => m.classList.remove('est-survole'));
  marque.classList.add('est-survole');

  const z = zone.getBoundingClientRect();
  const m = marque.getBoundingClientRect();
  const px = x ?? m.left + m.width / 2;
  const py = y ?? m.top;
  const bw = b.offsetWidth;
  const bh = b.offsetHeight;
  let left = px - z.left - bw / 2;
  left = Math.max(4, Math.min(left, z.width - bw - 4));
  let top = py - z.top - bh - 12;
  if (top < 4) top = (y ?? m.bottom) - z.top + 16;
  b.style.left = `${left}px`;
  b.style.top = `${top}px`;
}

function cacher(zone: HTMLElement) {
  const b = zone.querySelector<HTMLElement>(':scope > .ib');
  if (b) b.hidden = true;
  zone.querySelectorAll('.est-survole').forEach((m) => m.classList.remove('est-survole'));
}

export function activerInfobulles(racine: ParentNode = document) {
  racine.querySelectorAll<HTMLElement>('[data-ib-zone]').forEach((zone) => {
    if (zone.dataset.ibPret) return;
    zone.dataset.ibPret = '1';
    zone.addEventListener('pointermove', (e) => {
      const m = (e.target as Element).closest?.('[data-ib]');
      if (m && zone.contains(m)) montrer(zone, m, e.clientX, e.clientY);
      else cacher(zone);
    });
    zone.addEventListener('pointerleave', () => cacher(zone));
    zone.addEventListener('focusin', (e) => {
      const m = (e.target as Element).closest?.('[data-ib]');
      if (m) montrer(zone, m);
    });
    zone.addEventListener('focusout', () => cacher(zone));
    zone.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') cacher(zone);
    });
  });
}

activerInfobulles();
