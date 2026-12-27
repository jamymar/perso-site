# Méridien

Plateforme personnelle de cours d’intelligence artificielle et de mathématiques appliquées. Le site est statique, sans service d’IA ni backend obligatoire. Le programme prévoit 16 matières et 423 chapitres; le tableau de bord distingue les contenus rédigés des chapitres encore prévus.

## Utiliser le site

Après activation de GitHub Pages, le site statique pourra être servi à partir de `main` et `/ (root)`. Pour travailler en local, servir le dossier par HTTP (le catalogue et les contenus sont chargés par `fetch`) :

```sh
python3 -m http.server 8000
```

Ouvrir ensuite `http://localhost:8000`. Aucun `npm install` n’est requis. Node.js est utilisé uniquement pour les tests :

```sh
npm test
python3 scripts/check_coverage.py
```

GitHub Actions exécute aussi ces vérifications sur chaque push vers `main`, chaque pull request et les lancements manuels.

## Structure

- `index.html`, `styles.css`, `app.js`, `calculators.js`, `homework.js` : interface, calculs locaux et catalogue dynamique des devoirs.
- `content/catalog.json` : matières, chapitres, statuts et références de départ.
- `content/transformers/`, `content/mathematiques/` et `content/fondements-deep-learning/` : trente-neuf cours historiques acceptés après revue indépendante. `content/courses/` contient le pilote 02.14 au format natif, rendu directement dans le site et accepté après revue indépendante. Les 39 sources historiques `.md` restent à migrer vers cette trame.
- `content/devoirs/` : quatre sujets et corrigés LaTeX séparés, huit PDFs compilés et inspectés, vérificateurs de calculs; le devoir Régularisation et Dropout complète le chapitre 02.12.
- `COVERAGE.csv` : inventaire exhaustif et statut réel de chaque chapitre.
- `PROGRESS.md`, `QUALITY.md`, `SOURCES.md`, `AGENTS.md` : état, vérifications, références et consignes de reprise.
- `docs/brief-plateforme.md` : brief utilisateur conservé pour les reprises.
- `reviews/` : rapports de revue indépendante.

## Données personnelles

Progression, tâches, notes, favoris, diagnostic et cahier d’erreurs sont enregistrés dans le stockage local du navigateur. Les données ne sont pas envoyées à un serveur. Utilisez **Exporter ma progression** pour créer une sauvegarde JSON et **Importer une sauvegarde** pour la restaurer sur ce navigateur.

## Publication

Dépôt GitHub : [jamymar/perso-site](https://github.com/jamymar/perso-site).

La configuration GitHub Pages doit être activée dans **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**. Le dépôt `jamymar/perso-site` est privé; l’accessibilité de Pages dépend des réglages et de l’offre GitHub du compte. L’API Pages a renvoyé un refus de permission pendant cette session, donc la publication du site n’est pas déclarée active.
