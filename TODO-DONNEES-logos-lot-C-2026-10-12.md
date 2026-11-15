# Logos — lot C (pôles, technopoles, cabinets, financeurs, incubateurs) — 2026-10-12

46 fiches. **25 logos ajoutés**, **21 non trouvés**. Chaque image a été regardée, testée sur fond blanc (`visibles.mjs` : aucune image sous 2 % de pixels foncés) et vient du site de l'organisation elle-même. Aucun logo existant n'a été remplacé.

Les fichiers ont été déposés dans `public/logos/`. Le site sert bien ces fichiers (`/logos/<id>.<ext>` répond 200), mais **les pages des fiches ne les affichent pas encore** : `src/lib/organisations.ts` lit la liste des logos une seule fois, au démarrage du serveur. Le serveur d'aperçu (port 3700) doit donc être redémarré, ou le site reconstruit, pour que les fiches montrent leur logo. Je n'ai fait ni l'un ni l'autre, conformément aux consignes.

## Ajoutés

| id | fichier | image source | trouvée sur |
|---|---|---|---|
| cabinet-conseil-akteo | .png | https://akteo-conseil.fr/wp-content/uploads/2016/12/AKTEO-Logo-474x150_080716.png | https://akteo-conseil.fr/ (en-tête, alt « AKTEO ») |
| cabinet-conseil-capgemini-invent | .svg | https://www.capgemini.com/fr-fr/wp-content/themes/capgemini2025/assets/images/Logo_Capgemini_Invent.svg | page Capgemini Invent (alt « Capgemini Invent ») |
| cabinet-conseil-frs-consulting | .svg | SVG intégré dans le code de la page (version `--black` de l'en-tête) | https://www.frsconsulting.fr/ |
| financeur-anrs-mie | .png | https://anrs.fr/wp-content/uploads/2024/03/logo-anrs-quadri-hd.png | https://anrs.fr/ (logo officiel « anrs Maladies infectieuses émergentes Inserm ») |
| financeur-fondation-bettencourt-schueller | .svg | https://www.fondationbs.org/themes/custom/fondationbettencourtschueller/dist/images/logo-site.svg | https://www.fondationbs.org/ (en-tête) |
| financeur-fondation-de-france | .svg | https://www.fondationdefrance.org/images/2024/07/17/logo_fdf.svg | https://www.fondationdefrance.org/fr |
| financeur-fondation-loreal | .svg | https://www.fondationloreal.com/themes/custom/mazarine/assets/img/built/logo-black.svg | https://www.fondationloreal.com/fr (en-tête) |
| financeur-fondation-recherche-alzheimer | .png | https://alzheimer-recherche.org/wp-content/uploads/2025/01/1-logo_cartouche-RVB.png | https://alzheimer-recherche.org/ (en-tête) |
| financeur-fondation-recherche-cerveau | .svg | https://www.frcneurodon.org/app/themes/frc/dist/images/logo-frc-noir.svg | https://www.frcneurodon.org/ |
| financeur-fondation-vaincre-alzheimer | .jpg | https://cdn.vaincrealzheimer.org/wp-content/uploads/2021/12/ALZ-HORIZONTAL-BASELINE-2021VF-scaled-e1639033241923.jpg | https://www.vaincrealzheimer.org/ (en-tête, CDN du site) |
| financeur-inpi | .svg | https://www.inpi.fr/sites/default/files/2025-05/logo.svg | https://www.inpi.fr/ (en-tête `c-main-header__logo` ; c'est le logo propre de l'INPI, accolé au bloc République française comme le prévoit la charte de l'État) |
| incubateur-angers-technopole | .svg | https://angerstechnopole.com/wp-content/uploads/2025/12/logo.svg | https://angerstechnopole.com/ (alt « Logo d'Angers Technopole ») |
| incubateur-grand-e-nov | .jpg | https://www.grandestdeveloppement.fr/wp-content/uploads/2025/01/cropped-logo-ged.jpg | https://www.grandestdeveloppement.fr/ (en-tête ; Grand E-Nov+ a pris le nom de Grand Est Développement) |
| incubateur-helioparc | .png | image PNG intégrée dans https://cdn.prod.website-files.com/682075baa2bc29bb3fb63aaa/68809e2ec00b9d3d08976d63_H-Helioparc-Technopole-X-Couleur-Nuit-Horizontal_1200px%203.svg (version « couleur nuit » ; l'en-tête n'a qu'une version blanche) | https://www.helioparc.fr/ |
| incubateur-incubateur-paris-dauphine-d-incubator | .svg | https://incubator.dauphine-psl.com/wp-content/uploads/2021/01/logo-ipd.svg (seule correction : l'espace de noms SVG était mal écrit, `https://` au lieu de `http://`, et le fichier ne s'affichait pas) | https://incubator.dauphine-psl.com/ |
| incubateur-marseille-innovation | .png | https://www.marseille-innov.org/wp-content/uploads/2020/10/Logo-Marseille-Innovation.png | https://www.marseille-innov.org/ (logo déclaré dans les données de la page) |
| incubateur-technopole-quimper-cornouaille | .png | https://tech-quimper.bzh/wp-content/uploads/2023/11/logo_header.png | https://tech-quimper.bzh/ (en-tête ; le logo est posé sur un cartouche blanc ombré) |
| incubateur-tvt-innovation | .svg | https://www.tvt.fr/sites/default/files/icons/logo_1.svg | https://www.tvt.fr/ |
| incubateur-agropole | .webp | https://agropole.com/wp-content/uploads/2025/06/logo_agropole.jpg (le fichier est en réalité au format WebP) | https://agropole.com/ (logo déclaré dans les données de la page) |
| incubateur-orleans-val-de-loire-technopole | .png | https://www.tech-orleans.fr/wp-content/uploads/2022/09/technopole-orleans-logo-retina.png | https://www.tech-orleans.fr/ (logo déclaré dans les données de la page) |
| pole-aktantis | .png | https://www.aktantis.com/wp-content/themes/polescs/assets/images/logo-footer.png | https://www.aktantis.com/publications/espace-presse/ (pied de page ; l'en-tête n'a qu'une version blanche) |
| pole-avenia | .png | https://www.pole-avenia.com/wp-content/uploads/2024/05/logo-avenia-icon.png | https://www.pole-avenia.com/fr/ (logo déclaré dans les données de la page) |
| pole-medicen-paris-region | .svg | SVG intégré dans l'en-tête de la page (logo Medicen Paris Region) | https://medicen.org/ |
| pole-minalogic | .svg | SVG intégré dans l'en-tête de la page (classe `nq-i-logo`) | https://www.minalogic.com/ |
| pole-mer-bretagne-atlantique | .svg | https://www.pole-mer-bretagne-atlantique.com/themes/custom/front/dist/assets/8cd4d6825bb951582314.svg | https://www.pole-mer-bretagne-atlantique.com/ (en-tête, alt « Pôle Mer Bretagne Atlantique ») |

## Non trouvés

| id | raison |
|---|---|
| cabinet-conseil-astalia-innovation | Le seul logo publié (`logo-astalia.png`) a un texte blanc, invisible sur fond clair. Aucune version foncée trouvée. |
| cabinet-conseil-erdyn | Le seul logo publié (`logo-erdyn-small.svg`) est entièrement blanc. |
| cabinet-conseil-f-initiatives | Les logos du site (`logo.svg` et le SVG de l'en-tête) sont blancs. `logo-2.png` est celui de NeoPhi, une autre marque. |
| cabinet-conseil-finovup | Pas de `site_web`. La fiche ne renvoie qu'à l'annuaire des entreprises. |
| cabinet-conseil-mckinsey-et-company | Le logo n'apparaît pas dans le code de la page (il est affiché par un script). Rien de fiable à télécharger. |
| cabinet-conseil-neva | Douteux, donc écarté : le logo de l'en-tête associe deux marques, « NEVA × R4INNOV ». Aucun logo NEVA seul n'a été trouvé. |
| cabinet-conseil-noulin-bioconsulting | Le site affiche le nom en texte mis en forme, sans image de logo. |
| cabinet-conseil-toplink-innovation | Le logo (`logo.svg`) a un texte blanc. La médiathèque ne propose pas d'autre version. |
| cabinet-conseil-valmy-conseil | Douteux, donc écarté : la seule image (`logo-pied.png`, 243 px) réunit Valmy Conseil et Valmy Innovation. Recadrée, elle ne ferait plus qu'environ 120 px de large. |
| financeur-dgfip | impots.gouv.fr n'affiche que le bloc Marianne générique « République française ». Aucun logo propre à la DGFiP n'y est publié. |
| incubateur-7-technopoles-bretagne | Le seul logo propre (`logo_blanc.svg`) est blanc. L'autre image de l'en-tête est le logo de la Région Bretagne. |
| incubateur-ceei-nice-cote-d-azur | Le site est celui de la Métropole Nice Côte d'Azur. Le seul logo est celui de la Métropole, pas celui du CEEI. |
| incubateur-m3-technopole-bordeaux-montesquieu | Pas de `site_web`. La seule page est celle de la Communauté de communes de Montesquieu. |
| pole-aerospace-valley | Le logo (`logo1.svg`, `logo-aerospace-blanc.png`) a un texte blanc. |
| pole-agri-sud-ouest-innovation | Le site ne publie que des versions blanches (`Logo-Blanc-02*.png`, `logo-DD-transparent-blanc.png`). |
| pole-biovalley-france | Le logo du site (`logo_biovalley_white.svg`) est blanc. La page presse ne propose les versions en couleur que dans des archives .zip, que je n'ai pas téléchargées (la consigne limite les téléchargements aux images). |
| pole-cap-digital | Le logo de l'en-tête est un SVG intégré dont la couleur est réglée par la feuille de style du site ; seul, il est illisible (motif de carrés gris). Les autres images de l'en-tête sont celles des financeurs (Région, Préfecture, territoires). |
| pole-cara | Le logo (`logo.svg`) est blanc. `logo.png` sur le CDN du site est le logo d'IVECO GROUP, un adhérent. |
| pole-nextmove | Aucun logo NextMove trouvé dans la page. Toutes les images marquées « logo » sont celles d'adhérents ou de financeurs. |
| pole-nuclear-valley | Le logo de l'en-tête (`logo-nuclear-valley-header.svg`) a un texte blanc. |
| pole-vitagora | Le site ne publie que la version blanche (`vitagora_logo_horizontal_blanc.png`). |

## Pistes pour compléter

- Biovalley France : les kits de logos en .zip de l'espace presse (https://www.biovalley-france.com/pole/espace-presse/) contiennent sans doute une version en couleur. À ouvrir par une personne.
- Astalia, Erdyn, Toplink, Aerospace Valley, Nuclear Valley, CARA, Vitagora, Agri Sud-Ouest, 7 Technopoles, F-Initiatives : une version en couleur peut exister dans un dossier de presse. Il faudrait la demander à l'organisation.
