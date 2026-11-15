# Mettre le site en ligne sur Netlify

## Ce qu'il faut déposer

Le dossier **`dist`**, dans le dossier `lavalorisation`. Rien d'autre.

## Les étapes

1. Ouvrir https://app.netlify.com et se connecter.
2. Cliquer sur votre site.
3. Ouvrir l'onglet **Deploys**.
4. Glisser le dossier `dist` dans la zone de dépôt, en bas de la page.
5. Attendre la fin de l'envoi (environ 111 Mo). Le site est en ligne.

## Ce que le dossier contient déjà

- **Les 901 pages du site et la recherche.**
- **`_redirects`** : les 122 redirections 301 des pages retirées. Netlify ne lit pas `netlify.toml` quand on dépose un dossier à la main ; il lit ce fichier.
- **`_headers`** : les réglages de cache et de sécurité.
- **`404.html`** : la page « Cette page n'existe pas », à la place de celle de Netlify.

## Après une modification du site

Le dossier `dist` doit être refabriqué avant d'être déposé. Pour cela, demander à Claude « refais le dossier dist », ou lancer `npm run build` dans le dossier `lavalorisation`.

La construction vérifie toute seule, avant de finir :
- que chaque redirection mène à une page qui existe ;
- que la page d'erreur est présente ;
- que la recherche est présente.

S'il y a une erreur, elle s'arrête et l'écrit.

## Bon à savoir (offre gratuite, lue le 16 octobre 2026 sur netlify.com)

- Vous avez 300 crédits par mois.
  - Chaque dépôt coûte 15 crédits.
  - Chaque Go envoyé aux visiteurs coûte 20 crédits.
- Si les crédits sont épuisés, rien n'est facturé. En revanche, le site est mis en pause jusqu'au mois suivant.
- Regrouper les changements, plutôt que déposer souvent.
