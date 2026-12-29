/**
 * Les affiches de la page Événements : un dessin au trait par sujet
 * (2026-12-29, demande du propriétaire). Dessins faits pour le site : les
 * visuels des organisateurs leur appartiennent, 29 sites sur 70 n'en publient
 * pas, et beaucoup des autres montrent un logo ou l'édition 2026.
 *
 * Cadre 96 × 96, trait `currentColor` ; la classe `p` remplit une forme.
 */
import type { Evenement, Theme } from './evenements';

const MOTIFS = {
  algue: '<path d="M48 86C40 72 56 62 48 48S56 24 48 10M26 86c-6-12 6-20 0-32s4-16 2-24M70 86c6-12-6-20 0-32s-4-16-2-24"/><path d="M48 66c10 0 14-6 14-12M48 44c-10 0-14-6-14-12M14 86h68"/>',
  pousse: '<path d="M48 84V42M48 54C28 54 18 42 18 24c20 0 30 12 30 30ZM48 44c0-18 10-30 30-30 0 18-10 30-30 30ZM20 84h56"/>',
  ble: '<path d="M48 88V24M48 24c-7-5-7-11 0-16 7 5 7 11 0 16ZM48 42c-12 0-17-6-17-16 12 0 17 6 17 16ZM48 42c12 0 17-6 17-16-12 0-17 6-17 16ZM48 60c-12 0-17-6-17-16 12 0 17 6 17 16ZM48 60c12 0 17-6 17-16-12 0-17 6-17 16ZM48 78c-12 0-17-6-17-16 12 0 17 6 17 16ZM48 78c12 0 17-6 17-16-12 0-17 6-17 16Z"/>',
  vache: '<path d="M30 30c-2 30 4 52 18 52s20-22 18-52c-8-8-28-8-36 0ZM30 34c-12-2-18 2-20 10 8 4 16 2 20-2M66 34c12-2 18 2 20 10-8 4-16 2-20-2M32 28c-8-4-10-10-8-16M64 28c8-4 10-10 8-16M34 64c8-6 20-6 28 0"/><circle class="p" cx="40" cy="44" r="3"/><circle class="p" cx="56" cy="44" r="3"/><circle class="p" cx="43" cy="71" r="2.5"/><circle class="p" cx="53" cy="71" r="2.5"/>',
  mer: '<path d="M48 12v44M48 16l24 34H48M42 24 26 50h16M16 58h64l-9 14H25ZM10 84c6-5 12-5 19 0s13 5 19 0 13-5 19 0 13 5 19 0"/>',
  eolienne: '<circle class="p" cx="48" cy="36" r="4"/><path d="M48 32c-5-8-4-18 0-24 4 6 5 16 0 24ZM51 38c10 0 18 6 21 12-7 1-17-3-21-12ZM45 38c-10 0-18 6-21 12 7 1 17-3 21-12ZM47 42l-3 44h8l-3-44M20 86h56"/>',
  soleil: '<circle cx="48" cy="40" r="14"/><path d="M48 10v8M48 62v6M18 40h8M70 40h8M27 19l5 5M64 56l5 5M69 19l-5 5M32 56l-5 5M16 86l8-12h48l8 12ZM40 74l-3 12M56 74l3 12"/>',
  hydrogene: '<circle cx="30" cy="48" r="20"/><circle cx="66" cy="48" r="20"/><path d="M23 40v16M37 40v16M23 48h14M59 40v16M73 40v16M59 48h14"/>',
  flamme: '<path d="M50 10c4 16 24 24 24 46 0 18-12 30-26 30S22 74 22 58c0-12 8-18 10-28 6 4 9 8 10 14 6-8 10-20 8-34Z"/><path d="M48 86c-8 0-12-6-12-13 0-8 8-11 11-19 7 6 13 11 13 19 0 7-4 13-12 13Z"/>',
  terre: '<circle cx="48" cy="48" r="36"/><path d="M12 48h72M48 12c-22 22-22 50 0 72M48 12c22 22 22 50 0 72M18 30h60M18 66h60"/>',
  atome: '<circle class="p" cx="48" cy="48" r="5"/><ellipse cx="48" cy="48" rx="38" ry="14"/><ellipse cx="48" cy="48" rx="38" ry="14" transform="rotate(60 48 48)"/><ellipse cx="48" cy="48" rx="38" ry="14" transform="rotate(120 48 48)"/>',
  recyclage: '<path d="M22 42a28 28 0 0 1 50-10M74 54a28 28 0 0 1-50 10M74 16v17H57M22 80V63h17"/>',
  fusee: '<path d="M48 8c14 10 18 26 16 48H32C30 34 34 18 48 8ZM32 40 18 56v14l14-8M64 40l14 16v14l-14-8M40 66l-4 14M56 66l4 14M48 66v20"/><circle cx="48" cy="34" r="7"/>',
  ampoule: '<path d="M36 64c-10-8-14-16-14-26a26 26 0 0 1 52 0c0 10-4 18-14 26v8H36ZM38 80h20M42 88h12M40 44l8 8 8-8M48 52v20"/>',
  scene: '<path d="M14 14h68v40H14ZM48 54v10M34 64h28"/><path d="M26 42l12-12 10 8 20-16M58 22h10v10"/><circle class="p" cx="24" cy="80" r="6"/><circle class="p" cx="48" cy="80" r="6"/><circle class="p" cx="72" cy="80" r="6"/>',
  mobile: '<rect x="30" y="8" width="36" height="80" rx="7"/><path d="M44 78h8M48 26v28M38 44l10 10 10-10"/>',
  qubit: '<circle cx="48" cy="48" r="36"/><ellipse cx="48" cy="48" rx="36" ry="12"/><path d="M48 12v72M48 48l20-22M58 26h10v10"/>',
  montagne: '<path d="M8 82 38 26l16 28 10-14 24 42ZM28 46l10 6 8-10"/><circle cx="72" cy="22" r="8"/>',
  euro: '<circle cx="48" cy="48" r="36"/><path d="M64 34c-14-12-32-4-32 14s18 26 32 14M26 43h26M26 53h24"/>',
  puce: '<rect x="26" y="26" width="44" height="44" rx="4"/><rect x="39" y="39" width="18" height="18"/><path d="M36 12v14M48 12v14M60 12v14M36 70v14M48 70v14M60 70v14M12 36h14M12 48h14M12 60h14M70 36h14M70 48h14M70 60h14"/>',
  donnees: '<path d="M12 84h72M20 84V58h12v26M42 84V42h12v42M64 84V24h12v60M20 40l20-16 14 8 22-20"/>',
  reseau: '<path d="M48 48 22 22M48 48l28-24M48 48 20 72M48 48l26 26M22 22l54 2M20 72l54 2"/><circle class="p" cx="48" cy="48" r="9"/><circle class="p" cx="22" cy="22" r="6"/><circle class="p" cx="76" cy="24" r="6"/><circle class="p" cx="20" cy="72" r="6"/><circle class="p" cx="74" cy="74" r="6"/>',
  bouclier: '<path d="M48 8 80 20v24c0 22-14 36-32 44C30 80 16 66 16 44V20Z"/><rect x="34" y="44" width="28" height="22" rx="3"/><path d="M39 44v-6a9 9 0 0 1 18 0v6"/>',
  engrenage: '<circle cx="48" cy="48" r="12"/><circle cx="48" cy="48" r="26"/><path d="M48 22V10M48 74v12M22 48H10M74 48h12M30 30l-9-9M66 66l9 9M66 30l9-9M30 66l-9 9" stroke-width="9" stroke-linecap="butt"/>',
  laser: '<path d="M8 48h30M58 48l30-24M58 48h32M58 48l30 24M48 14c14 20 14 48 0 68-14-20-14-48 0-68Z"/>',
  composite: '<path d="M48 12 86 30 48 48 10 30ZM10 46l38 18 38-18M10 62l38 18 38-18"/>',
  mesure: '<path d="M14 66a34 34 0 0 1 68 0ZM48 66l16-24M22 48l6 4M34 36l4 6M48 32v7M74 48l-6 4M14 80h68"/><circle class="p" cx="48" cy="66" r="4"/>',
  satellite: '<path d="M36 48 48 36l12 12-12 12ZM40 44 24 28M56 52l16 16M10 26l16-16 14 14-16 16ZM56 72l16-16 14 14-16 16ZM18 18l14 14M64 64l14 14M22 62a14 14 0 0 0 14 14M12 62a24 24 0 0 0 24 24"/>',
  avion: '<path d="M48 8c6 6 7 14 7 24l31 20v9L55 52v20l11 9v7l-18-5-18 5v-7l11-9V52L10 61v-9l31-20c0-10 1-18 7-24Z"/>',
  train: '<path d="M30 10h36c8 0 12 6 12 14v34c0 8-6 12-12 12H30c-6 0-12-4-12-12V24c0-8 4-14 12-14ZM18 44h60M48 18v26M26 18h44M32 70 20 88M64 70l12 18M26 80h44"/><circle class="p" cx="32" cy="57" r="4"/><circle class="p" cx="64" cy="57" r="4"/>',
  robot: '<path d="M16 86h34M24 86V72h18v14M33 72 24 44M24 44l32-22M56 22l18 16M74 38v10M66 58V48h16v10"/><circle class="p" cx="24" cy="44" r="6"/><circle class="p" cx="56" cy="22" r="6"/>',
  cube: '<path d="M48 30 72 42v26L48 82 24 68V42ZM24 42l24 14 24-14M48 56v26M24 55l24 14 24-14M40 8h16v8l-8 10-8-10Z"/>',
  sante: '<path d="M48 84C22 66 10 50 10 34c0-20 26-26 38-8 12-18 38-12 38 8 0 16-12 32-38 50Z"/><path d="M16 48h18l7-14 10 26 8-12h20"/>',
  adn: '<path d="M30 8c0 26 36 28 36 54 0 10-6 18-14 26M66 8c0 26-36 28-36 54 0 10 6 18 14 26M33 20h30M39 30h18M36 50h24M31 62h34M35 74h26"/>',
  pilule: '<rect x="8" y="32" width="80" height="32" rx="16" transform="rotate(-40 48 48)"/><path d="m38 38 21 24M56 28l8 8"/>',
  fiole: '<path d="M38 10h20M42 10v26L20 76c-3 6 0 10 6 10h44c6 0 9-4 6-10L54 36V10M30 60h36"/><circle class="p" cx="42" cy="72" r="4"/><circle class="p" cx="56" cy="68" r="3"/>',
  cellule: '<circle cx="48" cy="48" r="36"/><circle class="p" cx="42" cy="46" r="11"/><path d="M66 30c4 4 6 8 6 12M30 70c6 4 12 6 18 5"/><circle cx="66" cy="60" r="5"/><circle cx="58" cy="26" r="4"/>',
  hopital: '<path d="M18 86V26h60v60M10 86h76M40 86V70h16v16M48 34v18M39 43h18M28 60h8M60 60h8M36 26V12h24v14"/>',
  goutte: '<path d="M48 8c16 22 26 34 26 50a26 26 0 0 1-52 0c0-16 10-28 26-50Z"/><path d="M34 60a14 14 0 0 0 14 14"/>',
  seringue: '<path d="m60 12 24 24M72 24 62 34M46 26l24 24-28 28-24-24ZM30 66 10 86M54 34l-8 8M62 42l-8 8M36 48l-4-4M46 60l-6-6"/>',
  echange: '<path d="M18 34h54M58 18l16 16-16 16M78 64H24M38 48 22 64l16 16"/>',
  toque: '<path d="M48 18 90 38 48 58 6 38ZM24 47v20c8 11 40 11 48 0V47M84 41v26"/><circle class="p" cx="84" cy="72" r="4"/>',
  webinaire: '<rect x="10" y="14" width="76" height="52" rx="5"/><path d="M34 84h28M48 66v18M41 29v22l19-11Z"/>',
  idees: '<path d="M10 14h46v32H30L18 58V46h-8ZM64 34h22v32h-8v14L64 66H42V54"/><path d="M22 26h22M22 34h14"/>',
} as const;
export type Motif = keyof typeof MOTIFS;

/** Le sujet dessiné, quand il est plus précis que le thème. */
const PAR_EVENEMENT: Record<string, Motif> = {
  'blue-day-algues-2027': 'algue', 'sival-2027': 'pousse', 'forum-atlantique-2027': 'mer', 'deeptech-tour-nantes-2027': 'fusee',
  'atelier-mer-sete-2027': 'euro', 'hyvolution-2027': 'hydrogene', 'atlanpole-collaborer-2027': 'reseau', 'forum-innovation-sante-2027': 'sante',
  'atelier-mer-la-seyne-2027': 'euro', 'pharmapack-2027': 'pilule', 'photonics-west-2027': 'laser', 'tech-fest-2027': 'montagne',
  'ocean-btob-2027': 'mer', 'autm-2027': 'echange', 'salon-agriculture-2027': 'ble', '4yfn-2027': 'mobile', 'jec-world-2027': 'composite',
  'incyber-2027': 'bouclier', 'seanergy-2027': 'eolienne', 'minalogic-2027': 'puce', 'global-industrie-2027': 'engrenage', 'cim-2027': 'mesure',
  'dataquitaine-2027': 'donnees', 'forum-labo-paris-2027': 'fiole', 'techinnov-2027': 'idees', 'west-data-festival-2027': 'donnees',
  'dijinnov-2027': 'reseau', 'paris-space-week-2027': 'satellite', 'bepositive-2027': 'soleil', 'bio-europe-spring-2027': 'adn',
  'hannover-messe-2027': 'robot', 'b-to-health-2027': 'sante', 'investival-2027': 'euro', 'forum-atlanpole-2027': 'reseau',
  'forum-clara-2027': 'cellule', 'skin-summit-2027': 'goutte', 'changenow-2027': 'terre', 'go-entrepreneurs-paris-2027': 'ampoule',
  'astp-2027': 'echange', 'santexpo-2027': 'hopital', 'hello-tomorrow-2027': 'fusee', 'south-summit-2027': 'scene', 'expobiogaz-2027': 'flamme',
  'bio-convention-2027': 'adn', 'eacr-2027': 'cellule', 'siae-2027': 'avion', 'france-quantum-2027': 'qubit', 'vivatech-2027': 'scene',
  'laser-photonics-2027': 'laser', 'sifer-2027': 'train', 'medinov-2027': 'seringue', 'techbbq-2027': 'scene', 'space-2027': 'vache',
  'sido-lyon-2027': 'robot', '3d-print-2027': 'cube', 'go-entrepreneurs-lyon-2027': 'ampoule', 'big-data-ai-2027': 'donnees', 'big-2027': 'scene',
  'sommet-elevage-2027': 'vache', 'pollutec-2027': 'recyclage', 'cosmetic-360-2027': 'goutte', 'produrable-2027': 'terre', 'bio-europe-2027': 'adn',
  'web-summit-2027': 'reseau', 'cphi-2027': 'pilule', 'medica-2027': 'seringue', 'biofit-2027': 'adn', 'medfit-2027': 'sante',
  'wne-2027': 'atome', 'energaia-2027': 'eolienne', 'jed-2027': 'toque', 'starthese-brest-2027': 'ampoule',
  'bootcamp-phd-provence-2027': 'fusee', 'pepite-deeptech-montpellier-2027': 'pousse', 'lille-recherche-usages-2027': 'fiole', 'mystartup-sorbonne-2027': 'fusee',
  'doctinnov-nantes-janvier-2027': 'idees', 'doctinnov-angers-2027': 'idees', 'doctinnov-nantes-mars-2027': 'idees', 'doctinnov-le-mans-2027': 'idees',
  'phd-impact-dijon-2027': 'echange', 'phd-impact-besancon-2027': 'echange', 'lille-projet-entrepreneurial-2027': 'ampoule',
  'first-ticket-2027': 'fusee', 'compedoc-lille-2027': 'toque',
  'doctoriales-pdl-2027': 'toque', 'deeptech-connect-2027': 'reseau',
};

const PAR_THEME: Record<Theme, Motif> = {
  deeptech: 'fusee', sante: 'sante', numerique: 'puce', industrie: 'engrenage', environnement: 'pousse', metier: 'echange', docteurs: 'webinaire',
};

export const motifDe = (e: Pick<Evenement, 'id' | 'theme'>): string => MOTIFS[PAR_EVENEMENT[e.id] ?? PAR_THEME[e.theme]];
