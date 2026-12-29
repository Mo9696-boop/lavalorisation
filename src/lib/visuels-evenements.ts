/**
 * Les visuels officiels de la page Événements (2026-12-29, demande du
 * propriétaire : l'image d'origine quand elle existe). Chaque image vient du
 * site de l'organisateur, qui en garde les droits ; `source` garde l'adresse
 * d'origine. Écartés : images vides, logos de partenaires, affiches datées de
 * 2026. Sans visuel, la page montre le dessin de motifs-evenements.ts.
 */
export interface Visuel {
  fichier: string;
  l: number;
  h: number;
  /** Une photo remplit le cadre ; une affiche ou un logo se montre en entier. */
  photo: boolean;
  source: string;
}

export const VISUELS: Record<string, Visuel> = {
  'phd-impact-nancy-2027': { fichier: 'phd-impact-nancy.webp', l: 720, h: 414, photo: false, source: 'https://doctorat.univ-lorraine.fr/sites/default/files/user/global/PhD-impact-transfert-v2-1024x589.png' },
  'lille-webinaire-programme-2027': { fichier: 'lille-programme.webp', l: 300, h: 333, photo: false, source: 'https://pui-lille.univ-lille.fr/fileadmin/_processed_/e/1/csm_Visuels_-_Programme_CD_PUI_Lille_3__01ba2b5b7b.png' },
  'lille-recherche-usages-2027': { fichier: 'lille-programme.webp', l: 300, h: 333, photo: false, source: 'https://pui-lille.univ-lille.fr/fileadmin/_processed_/e/1/csm_Visuels_-_Programme_CD_PUI_Lille_3__01ba2b5b7b.png' },
  'lille-projet-entrepreneurial-2027': { fichier: 'lille-programme.webp', l: 300, h: 333, photo: false, source: 'https://pui-lille.univ-lille.fr/fileadmin/_processed_/e/1/csm_Visuels_-_Programme_CD_PUI_Lille_3__01ba2b5b7b.png' },
  'lille-entrepreneurial-project-2027': { fichier: 'lille-programme.webp', l: 300, h: 333, photo: false, source: 'https://pui-lille.univ-lille.fr/fileadmin/_processed_/e/1/csm_Visuels_-_Programme_CD_PUI_Lille_3__01ba2b5b7b.png' },
  'lille-orienter-creer-2027': { fichier: 'lille-programme.webp', l: 300, h: 333, photo: false, source: 'https://pui-lille.univ-lille.fr/fileadmin/_processed_/e/1/csm_Visuels_-_Programme_CD_PUI_Lille_3__01ba2b5b7b.png' },
  'parcours-valorisation-saclay-2027': { fichier: 'parcours-valorisation-saclay.webp', l: 533, h: 467, photo: true, source: 'https://sciencessociete.universite-paris-saclay.fr/content/uploads/2026/11/961be1d2bd624fe98ab516380acb0d0a.base_.image_-533x467.jpg' },
  'pepites-des-pepite-2027': { fichier: 'pepites-des-pepite.webp', l: 720, h: 405, photo: false, source: 'https://pepite-normandie.pepitizy.fr/storage/upload/images/calls_for_projects/6218b0617ccfc.png' },
  '4yfn-2027': { fichier: '4yfn.webp', l: 720, h: 378, photo: false, source: 'https://event-assets.gsma.com/4YFN/logos/_1200x630_crop_center-center_82_none/4yfn-logo-card-800x533.jpg?mtime=1750066362' },
  'astp-2027': { fichier: 'astp.webp', l: 720, h: 288, photo: false, source: 'https://astp4kt.eu/assets/images/news/AC27%20Open%20for%20registrations.png' },
  'atelier-mer-la-seyne-2027': { fichier: 'atelier-mer-sete.webp', l: 576, h: 407, photo: false, source: 'https://polemermediterranee.com/app/uploads/2023/10/pole-mer-med-png-1-1-9.png-9.png' },
  'atelier-mer-sete-2027': { fichier: 'atelier-mer-sete.webp', l: 576, h: 407, photo: false, source: 'https://polemermediterranee.com/app/uploads/2023/10/pole-mer-med-png-1-1-9.png-9.png' },
  'atlanpole-collaborer-2027': { fichier: 'atlanpole-collaborer.webp', l: 720, h: 462, photo: false, source: 'https://www.atlanpole.fr/wp-content/uploads/2026/12/Atelier_Atlanpole_Oser-collaborer-avec-la-recherche_2027.png' },
  'autm-2027': { fichier: 'autm.webp', l: 720, h: 476, photo: false, source: 'https://autm.net/AUTM/media/Annual-Meeting/AM27/AM27-Digital-Assets_Homepage_1600x1058.png?ext=.png' },
  'b-to-health-2027': { fichier: 'b-to-health.webp', l: 720, h: 480, photo: true, source: 'https://btohealth.fr/wp-content/uploads/2026/10/DSC00032.jpg' },
  'big-2027': { fichier: 'big.webp', l: 720, h: 480, photo: true, source: 'https://cdn-assets.inwink.com/2a004b88-6081-ef11-8473-6045bd8a2c5d-public/assets/pictures/logos/Big-image%2520previsualisation.jpg' },
  'bio-convention-2027': { fichier: 'bio-convention.webp', l: 720, h: 486, photo: false, source: 'https://cdn.asp.events/CLIENT_BIO_7BB99CBA_BAD1_B8C8_CF9F25DA29A80CC6/sites/BIOIC-2026/media/philly.png' },
  'bio-europe-2027': { fichier: 'bio-europe.webp', l: 720, h: 480, photo: true, source: 'https://knect365.imgix.net/uploads/BIO-Europe-Keynotes-4e9c30485df0b640930dfb8782fb4a3d.jpg?auto=format&fit=max' },
  'biofit-2027': { fichier: 'biofit.webp', l: 720, h: 270, photo: false, source: 'https://www.biofit-event.com/wp-content/uploads/2024/01/Logo-BioFIT.png' },
  'blue-day-algues-2027': { fichier: 'blue-day-algues.webp', l: 720, h: 378, photo: false, source: 'https://www.pole-mer-bretagne-atlantique.com/themes/custom/front/static/og-image.jpg' },
  'bootcamp-phd-provence-2027': { fichier: 'bootcamp-phd-provence.webp', l: 720, h: 405, photo: false, source: 'https://pepiteprovence.fr/wp-content/uploads/2026/11/Bannier_site_2027-Support-de-communication-PhD-Provence-Bootcamp-scaled.png' },
  'changenow-2027': { fichier: 'changenow.webp', l: 720, h: 572, photo: false, source: 'https://www.changenow.world/wp-content/uploads/2026/10/logo-10-ans-5.png' },
  'cim-2027': { fichier: 'cim.webp', l: 590, h: 354, photo: false, source: 'https://www.cfmetrologie.com/images/cfm/Page%20d%20accueil/Agenda/CIM%202027.png' },
  'cosmetic-360-2027': { fichier: 'cosmetic-360.webp', l: 720, h: 486, photo: false, source: 'https://mobicheckin-assets.s3.eu-west-1.amazonaws.com/uploads/events/6ae34515a2f93cbe8e6b5bab/assets-folder6ae3453ca2f93cbe8e6b5f8c/CopiedeVisueln3REGENERATIONS_a5d9a021-7c8a-4a24-baaa-7df4043d3610.png' },
  'cphi-2027': { fichier: 'cphi.webp', l: 720, h: 177, photo: false, source: 'https://knect365.imgix.net/uploads/CPHI-logo-print-CMYK-Frankfurt-Indigo-fb7edec8ff8a15c40d1f771868f19c82.png?auto=format&fit=max' },
  'deeptech-tour-nantes-2027': { fichier: 'deeptech-tour-nantes.webp', l: 720, h: 462, photo: false, source: 'https://www.atlanpole.fr/wp-content/uploads/2026/11/Deeptech-Tour-2027_visuel-Nantes.jpg' },
  'doctinnov-angers-2027': { fichier: 'doctinnov-angers.webp', l: 720, h: 360, photo: false, source: 'https://www.pepite-pdl.fr/app/uploads/2026/12/EVENTBRITE148.png' },
  'doctinnov-le-mans-2027': { fichier: 'doctinnov-angers.webp', l: 720, h: 360, photo: false, source: 'https://www.pepite-pdl.fr/app/uploads/2026/12/EVENTBRITE148.png' },
  'doctinnov-nantes-janvier-2027': { fichier: 'doctinnov-angers.webp', l: 720, h: 360, photo: false, source: 'https://www.pepite-pdl.fr/app/uploads/2026/12/EVENTBRITE148.png' },
  'doctinnov-nantes-mars-2027': { fichier: 'doctinnov-angers.webp', l: 720, h: 360, photo: false, source: 'https://www.pepite-pdl.fr/app/uploads/2026/12/EVENTBRITE148.png' },
  'doctoriales-pdl-2027': { fichier: 'doctoriales-pdl.webp', l: 720, h: 360, photo: false, source: 'https://www.pepite-pdl.fr/app/uploads/2025/02/EVENTBRITE94.png' },
  'eacr-2027': { fichier: 'eacr.webp', l: 656, h: 656, photo: false, source: 'https://www.eacr.org/user_uploads/images/Congresses/EACR_2027_logos2.png' },
  'energaia-2027': { fichier: 'energaia.webp', l: 720, h: 301, photo: true, source: 'https://www.energaia.fr/images/event/47f982f8-1e2c-f111-9a49-0022487fb441/asset/f4537bdd-985a-f111-8fcb-6045bd954326/file/fr/homepage.webp?mw=1600&stamp=2026-05-28T13%3A26%3A43.75' },
  'expobiogaz-2027': { fichier: 'expobiogaz.webp', l: 720, h: 480, photo: true, source: 'https://api-frontassets.inwink.com/event/d7da9df3-4ea4-f011-8e60-6045bd8d9978/asset/a6afc487-eb21-f111-9a49-6045bd9541be/file/design-20sans-20titre-20-202026-03-17t112448-571' },
  'forum-atlantique-2027': { fichier: 'blue-day-algues.webp', l: 720, h: 378, photo: false, source: 'https://www.pole-mer-bretagne-atlantique.com/themes/custom/front/static/og-image.jpg' },
  'forum-labo-paris-2027': { fichier: 'forum-labo-paris.webp', l: 720, h: 490, photo: false, source: 'https://api-frontassets.inwink.com/event/c12d3d90-5433-f111-8ef3-000d3abfc306/asset/383b51e2-c134-f111-8ef2-6045bd954320/file/logo_forum_labo_paris' },
  'france-quantum-2027': { fichier: 'france-quantum.webp', l: 562, h: 180, photo: false, source: 'https://www.francequantum.fr/images/event/2e59377e-8dbe-ed11-8aae-cc60c8a8d892/asset/3ab101c5-893b-f011-a5f1-6045bda07d25/file/logo-2520france-2520quantum-2520conference-2520-2520couleurs-2520web-2520-1-png.webp?mh=180' },
  'global-industrie-2027': { fichier: 'global-industrie.webp', l: 720, h: 509, photo: true, source: 'https://www.global-industrie.com/storage/file_manager_files/2026/12/sous-titre.png' },
  'go-entrepreneurs-lyon-2027': { fichier: 'go-entrepreneurs-paris.webp', l: 720, h: 390, photo: true, source: 'https://cdn-ext.prsmedia.fr/GOE/go-head-4.jpg' },
  'go-entrepreneurs-paris-2027': { fichier: 'go-entrepreneurs-paris.webp', l: 720, h: 390, photo: true, source: 'https://cdn-ext.prsmedia.fr/GOE/go-head-4.jpg' },
  'hannover-messe-2027': { fichier: 'hannover-messe.webp', l: 720, h: 303, photo: false, source: 'https://www.hannovermesse.de/files-fs/live/2497635/media/bilder/hannover-messe/messe-allgemein/keyvisual/think-tech-forward-5926x2500.jpg?lc=1794367218675' },
  'hello-tomorrow-2027': { fichier: 'hello-tomorrow.webp', l: 720, h: 378, photo: false, source: 'https://cdn.prod.website-files.com/6abe385434fe0b39abf462c9/6ae484ab9bc870734761b7ac_Opengraph.png' },
  'hyvolution-2027': { fichier: 'hyvolution.webp', l: 720, h: 209, photo: false, source: 'https://paris.hyvolution.com/sites/default/files/styles/media_demi/public/assets/2025-09/logohyvolution-parisbleupng.png.webp?itok=LqjLomtA' },
  'incyber-2027': { fichier: 'incyber.webp', l: 720, h: 214, photo: false, source: 'https://europe.forum-incyber.com/wp-content/uploads/2025/08/INCYBER_Logotype_Original.png' },
  'investival-2027': { fichier: 'investival.webp', l: 400, h: 225, photo: false, source: 'https://knect365.imgix.net/uploads/Untitled---November-24-2026-at-11.36.48-1--1-deba6de599999fd95fec523502e48b75.png?auto=format&fit=max&w=400' },
  'jec-world-2027': { fichier: 'jec-world.webp', l: 588, h: 626, photo: true, source: 'https://cdn.asp.events/CLIENT_JEC_Grou_6AF8533B_A785_E68C_038072A9950C5023/sites/jec-world-english/media/homepage_welcome.png/fit-in/2048x9999/filters:no_upscale()' },
  'laser-photonics-2027': { fichier: 'laser-photonics.webp', l: 484, h: 323, photo: true, source: 'https://d2n1n6byqxibyi.cloudfront.net/image/933560888063/image_rp68v0p1bh71p4fvor5n36g076/-Ro:middle_center,w:484,h:323,n:default-FJPG' },
  'medfit-2027': { fichier: 'medfit.webp', l: 720, h: 259, photo: false, source: 'https://www.medfit-event.com/wp-content/uploads/2023/07/MedFIT_Logo-03-e1639648613506.png' },
  'medica-2027': { fichier: 'medica.webp', l: 720, h: 425, photo: false, source: 'https://www.medica-tradefair.com/medicacache/pica/9/9/9/8/8/9/1/2505691795528438/MEDICA26_Wall_Banner_Meet_again_2027.jpg' },
  'medinov-2027': { fichier: 'medinov.webp', l: 720, h: 378, photo: false, source: 'https://cdn.prod.website-files.com/6968bfc240ce0e582f779ea3/696f8ee32d854a7876ee0179_b3d561aab83313bff16c58483506977d_OG_MediNov.avif' },
  'minalogic-2027': { fichier: 'minalogic.webp', l: 720, h: 439, photo: false, source: 'https://www.minalogic.com/wp-content/uploads/2026/11/slider-minalogic-business-meetings-mbm-2027.jpg' },
  'mystartup-sorbonne-2027': { fichier: 'mystartup-sorbonne.webp', l: 549, h: 310, photo: true, source: 'https://www.sorbonne-universite.fr/sites/default/files/media/2026-10/10e_mystartup_program.jpg' },
  'ocean-btob-2027': { fichier: 'ocean-btob.webp', l: 720, h: 360, photo: false, source: 'https://as.assets-cdn.io/HjWPnfgqhh86Ux1LkUXP2d51' },
  'paris-space-week-2027': { fichier: 'paris-space-week.webp', l: 600, h: 315, photo: false, source: 'https://cdn.prod.website-files.com/68a34604fdf86c291c62ff2c/68b6a09f5d98c926a0d572d6_721aa3e309ffb3a4a6329dac8ec7f1d1_OG_PSW_2026.jpg' },
  'pepite-deeptech-montpellier-2027': { fichier: 'pepite-deeptech-montpellier.webp', l: 578, h: 389, photo: false, source: 'https://www.icgm.fr/wp-content/uploads/2026/12/Capture-decran-2026-12-15-102312.png' },
  'pharmapack-2027': { fichier: 'pharmapack.webp', l: 720, h: 480, photo: true, source: 'https://knect365.imgix.net/uploads/PHAR-2-0661-cc54162a41c1e5a6ac3b4c8259dc07cc.jpg?auto=format&fit=max' },
  'phd-impact-besancon-2027': { fichier: 'phd-impact-dijon.webp', l: 720, h: 414, photo: false, source: 'https://medias1.sayens.fr/2026/11/visuel_impact_transfert_pui_bfc_2026.jpg' },
  'phd-impact-dijon-2027': { fichier: 'phd-impact-dijon.webp', l: 720, h: 414, photo: false, source: 'https://medias1.sayens.fr/2026/11/visuel_impact_transfert_pui_bfc_2026.jpg' },
  'pollutec-2027': { fichier: 'pollutec.webp', l: 592, h: 183, photo: false, source: 'https://www.pollutec.com/content/dam/sitebuilder/ref/pollutec/metadata/pollutec2025-logo-with-tagline-en-white-1620x500.png/_jcr_content/renditions/original.image_file.592.183.file/422281792/pollutec2025-logo-with-tagline-en-white-1620x500.png' },
  'produrable-2027': { fichier: 'produrable.webp', l: 720, h: 233, photo: false, source: 'https://mobicheckin-assets.s3.eu-west-1.amazonaws.com/uploads/events/67ed2f375936f7749743a317/assets-folder6810f82938724f05b3ea620b/produrable_logo_RVB_ecran_0-11_3141483b-8f1e-4f81-b93c-89c8dfb5385a.png' },
  'salon-agriculture-2027': { fichier: 'salon-agriculture.webp', l: 720, h: 272, photo: true, source: 'https://www.salon-agriculture.com/-/media/Project/Comexposium-Master1/Master1-Agri/carrousel-home-visiteurs/reveal-vache-egerie.jpg?rev=e009a474c97a41dd9276a818bd9fa762&w=2000&hash=AFF6AEA0EA6F05F07BA86CA4D7A6E6E2' },
  'santexpo-2027': { fichier: 'santexpo.webp', l: 720, h: 720, photo: true, source: 'https://www.santexpo.com/images/event/d1bf39be-aac7-f111-bf5b-6045bd90b245/asset/a2fe3019-e6d1-f111-bf5c-000d3a2339c7/file/fr/salon-secteur-innovation.webp?mw=900&stamp=2026-10-27T09%3A10%3A09.05' },
  'seanergy-2027': { fichier: 'seanergy.webp', l: 720, h: 513, photo: false, source: 'https://api-frontassets.inwink.com/event/78192350-9d5d-f111-8fcb-6045bd954326/asset/1ea9121f-5fc2-f111-bf5b-000d3a20cb52/file/capture-20d-e2-80-99e-cc-81cran-202026-10-07-20a-cc-80-2016-55.webp?mw=1920' },
  'siae-2027': { fichier: 'siae.webp', l: 414, h: 284, photo: true, source: 'https://www.siae.fr/wp-content/uploads/2026/11/Acces_transports_2_414x284px.webp' },
  'sifer-2027': { fichier: 'sifer.webp', l: 720, h: 317, photo: true, source: 'https://www.sifer-expo.com/content/dam/sitebuilder/rxmb/sifer/2025/images/heros/hero-train-6.jpg/_jcr_content/renditions/original.image_file.2400.1057.file/851007685/hero-train-6.jpg' },
  'sival-2027': { fichier: 'sival.webp', l: 720, h: 329, photo: true, source: 'https://www.sival-angers.com/app/uploads/sites/2/2024/06/sival_exposant_semences__plants_photo_regine_lemarchand_janv_2024-64-scaled-aspect-ratio-2560-1170.jpg' },
  'south-summit-2027': { fichier: 'south-summit.webp', l: 720, h: 360, photo: false, source: 'https://api-frontassets.inwink.com/community/935bc689-e26d-f011-8dca-0022488a3cad/asset/57e0a431-905a-f111-8fca-000d3a3a75fd/file/logo-20madrid-20gradiente' },
  'space-2027': { fichier: 'space.webp', l: 720, h: 220, photo: false, source: 'https://mobicheckin-assets.s3.eu-west-1.amazonaws.com/uploads/events/696a6b620e6838683ae46d75/assets-folder696a7296fa58aecc8d4c4fb8/Logo2027_3dc644e2-c868-4853-844a-708afa162428.png' },
  'tech-fest-2027': { fichier: 'tech-fest.webp', l: 720, h: 409, photo: true, source: 'https://www.tech-fest.fr/images/event/1b81b34d-b308-f011-aaa7-002248839f20/asset/783217a1-ea97-f111-9b34-000d3a20c276/file/fr/1.webp?mw=900&stamp=2026-08-14T14%3A15%3A41.58' },
  'techbbq-2027': { fichier: 'techbbq.webp', l: 720, h: 378, photo: false, source: 'https://techbbq.dk/wp-content/uploads/2026/07/OpenGraph-3.png' },
  'techinnov-2027': { fichier: 'techinnov.webp', l: 720, h: 378, photo: false, source: 'https://cdn.prod.website-files.com/68f8850ad0ebc6ab28d94ec3/6904e767512c3286a9dd4324_3bf223e6cb9d5222c7d121bb75a57e2b_OG_Techinnov%202026.jpg' },
  'vivatech-2027': { fichier: 'vivatech.webp', l: 720, h: 378, photo: false, source: 'https://storage.googleapis.com/cdn.vivatechnology.com/vt-all/assets/images/opengraph/default.png' },
  'web-summit-2027': { fichier: 'web-summit.webp', l: 720, h: 480, photo: true, source: 'https://websummit.com/wp-media/2024/11/54133374805_c24a6cbeb2_o-scaled.jpg' },
  'wne-2027': { fichier: 'wne.webp', l: 592, h: 592, photo: false, source: 'https://www.world-nuclear-exhibition.com/content/dam/sitebuilder/ref/wne/wne-2025/Logo%20WNE%20non%20millesime.png/_jcr_content/renditions/original.image_file.592.592.file/174260475/Logo%20WNE%20non%20millesime.png' },
};
