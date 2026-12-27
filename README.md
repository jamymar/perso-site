# Méridien

Plateforme personnelle de cours d’intelligence artificielle et de mathématiques appliquées. Le site est statique, sans service d’IA ni backend obligatoire. Le programme prévoit 16 matières et 423 chapitres; le tableau de bord distingue les contenus rédigés des chapitres encore prévus.

## Utiliser le site

Le site est publié avec GitHub Pages à [jamymar.github.io/perso-site](https://jamymar.github.io/perso-site/). Pour travailler en local, servir le dossier par HTTP (le catalogue et les contenus sont chargés par `fetch`) :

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
- `content/transformers/`, `content/mathematiques/` et `content/fondements-deep-learning/` : cours historiques encore en migration. Quatre modules natifs regroupent 02.01/02.14, 02.02/02.06, 02.07/02.08 et 02.09/02.12; les quatre unités sont acceptées après revue indépendante. Les sept anciennes sources `.md` correspondantes ont été retirées; 32 pages historiques restent à migrer. Voir `docs/groupements-cours-natifs.md`.
- `content/devoirs/` : quatre sujets et corrigés LaTeX séparés, huit PDFs compilés et inspectés, vérificateurs de calculs; le devoir Régularisation et Dropout complète le chapitre 02.12.
- `COVERAGE.csv` : inventaire exhaustif et statut réel de chaque chapitre.
- `PROGRESS.md`, `QUALITY.md`, `SOURCES.md`, `AGENTS.md` : état, vérifications, références et consignes de reprise.
- `docs/brief-plateforme.md` : brief utilisateur conservé pour les reprises.
- `reviews/` : rapports de revue indépendante.

## Données personnelles

Progression, tâches, notes, favoris, diagnostic et cahier d’erreurs sont enregistrés dans le stockage local du navigateur. Les données ne sont pas envoyées à un serveur. Utilisez **Exporter ma progression** pour créer une sauvegarde JSON et **Importer une sauvegarde** pour la restaurer sur ce navigateur.

## Publication

Dépôt GitHub : [jamymar/perso-site](https://github.com/jamymar/perso-site).

Le commit `ece517a` est publié sur `main`. GitHub Actions a validé les 30 tests, puis GitHub Pages a terminé le déploiement avec succès; le site, le manifeste des cours, le module 02.02/02.06 et son SVG répondent HTTP 200. Le dépôt est [jamymar/perso-site](https://github.com/jamymar/perso-site).
