# Instructions de reprise — Méridien

## Objectif

Développer une plateforme de cours IA en français. Le fichier `docs/brief-plateforme.md` est le brief de référence. Le programme indexé contient 16 matières et 423 chapitres. Ne pas appeler « terminé » un contenu simplement prévu ou esquissé.

## Démarrage

1. Lire `PROGRESS.md`, `COVERAGE.csv`, `QUALITY.md` et `SOURCES.md`.
2. Vérifier `git status --short --branch` pour préserver le travail local.
3. Exécuter `npm test` et `python3 scripts/check_coverage.py`.
4. Servir le dossier avec `python3 -m http.server 8000` pour une vérification HTTP locale. Le site est statique et aucun build n’est nécessaire.

## Règles de contenu

- Rédiger en français, définir les symboles avant usage, séparer intuition, hypothèse, démonstration et observation empirique.
- Ne pas rédiger de nouveau cours comme fichier Markdown. Un cours nouveau est un module de données structuré dans `content/courses/<id>.json`, rendu par les composants du site. Les chapitres Markdown historiques restent une dette de migration et ne servent pas de modèle pour les nouveaux.
- Suivre `docs/trame-cours-site-natif.md` : expliquer la matière comme à un collègue devant un tableau blanc, en langage direct et avec une question qui guide toute la leçon. Réunir les notions qui doivent être comprises ensemble; ne pas découper le programme en une notion isolée par page.
- Viser l’essentiel : intuition, hypothèses utiles, formule minimale, exemple refaisable, vérification active, trois à cinq points à retenir et références commentées. Placer les preuves longues et variantes expertes dans un encadré repliable; retirer les répétitions.
- Chaque leçon nouvelle doit comporter une figure SVG originale, éventuellement animée, ou une image web dont la source et la licence sont notées, avec texte alternatif et légende. Une animation sert une relation précise et respecte la préférence de mouvement réduit.
- Les démonstrations et chiffres doivent être vérifiés. Garder la preuve complète si elle est indispensable à l’objectif; sinon donner le raisonnement essentiel et proposer la référence primaire pour le détail.
- Ajouter le module au lecteur, au catalogue et à `COVERAGE.csv`; tester le rendu, la navigation clavier/mobile et le contrôle de connaissances avant de marquer le chapitre disponible.
- N’utiliser `status: available` que si le fichier de cours est présent et le lecteur fonctionne. Refléter le statut de la relecture dans `COVERAGE.csv`.
- Pour les devoirs, maintenir `enonce.tex` et `corrige.tex` séparés; compiler réellement les PDFs, recalculer les résultats et ne jamais mettre les solutions dans le sujet.
- Ne pas copier des supports universitaires. Noter les références réellement consultées et leurs limites dans `SOURCES.md`.
- Préférer une revue scientifique indépendante avant d’accepter un chapitre ou un devoir. Conserver les rapports sous `reviews/`.

## Interface et données

- `index.html`, `styles.css`, `app.js`, `calculators.js` constituent le client statique.
- `content/catalog.json` est le sommaire de l’application; `COVERAGE.csv` est l’inventaire détaillé. Le lecteur de cours rend les modules JSON de `content/courses/` avec des composants HTML accessibles; ne pas présenter une source Markdown comme page finale.
- La progression utilisateur reste locale dans `localStorage`. Toute nouvelle clé doit être exportée/importée dans `app.js`.
- Éviter les boutons qui pointent vers des fichiers inexistants. Les liens de devoirs sont affichés après contrôle d’existence.
- Les fonctions de calcul partagées vont dans `calculators.js`; ajouter des tests dans `tests/`.

## Vérifications et suivi

Exécuter `npm test`, `python3 scripts/check_coverage.py` et `python3 content/devoirs/vit-industriel/verifier_calculs.py` après changement pertinent. Pour LaTeX, compiler avec `latexmk -pdf -interaction=nonstopmode -halt-on-error <fichier>.tex`, vérifier `pdfinfo`, les logs, le texte extrait et les pages. Mettre à jour `PROGRESS.md`, `QUALITY.md` et `COVERAGE.csv` avec les résultats réellement observés.

## Priorités suivantes

1. Migrer les 34 pages de cours `.md` encore servies vers les quelque 24 unités natives de `docs/groupements-cours-natifs.md`; préserver les IDs du catalogue, valider le rendu et retirer les `.md` seulement après migration acceptée.
2. Recomposer Self-attention, Régularisation et Dropout, puis les leçons Transformer, selon la nouvelle trame avec calculateur, figures SVG et vérification active.
3. Inspecter le rendu responsive et l’accessibilité des nouveaux composants de cours.
4. Maintenir le déploiement GitHub Pages; vérifier les workflows et la page publiée après les changements de cours.
