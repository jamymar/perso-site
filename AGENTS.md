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
- Chaque nouveau chapitre doit suivre la structure des 16 rubriques du brief lorsque pertinente. Les démonstrations et chiffres doivent être vérifiés.
- Conserver les cours en fichiers séparés de l’interface, sous `content/<matiere>/`. Ajouter les métadonnées et le chemin au catalogue.
- N’utiliser `status: available` que si le fichier de cours est présent et le lecteur fonctionne. Refléter le statut de la relecture dans `COVERAGE.csv`.
- Pour les devoirs, maintenir `enonce.tex` et `corrige.tex` séparés; compiler réellement les PDFs, recalculer les résultats et ne jamais mettre les solutions dans le sujet.
- Ne pas copier des supports universitaires. Noter les références réellement consultées et leurs limites dans `SOURCES.md`.
- Préférer une revue scientifique indépendante avant d’accepter un chapitre ou un devoir. Conserver les rapports sous `reviews/`.

## Interface et données

- `index.html`, `styles.css`, `app.js`, `calculators.js` constituent le client statique.
- `content/catalog.json` est le sommaire de l’application; `COVERAGE.csv` est l’inventaire détaillé.
- La progression utilisateur reste locale dans `localStorage`. Toute nouvelle clé doit être exportée/importée dans `app.js`.
- Éviter les boutons qui pointent vers des fichiers inexistants. Les liens de devoirs sont affichés après contrôle d’existence.
- Les fonctions de calcul partagées vont dans `calculators.js`; ajouter des tests dans `tests/`.

## Vérifications et suivi

Exécuter `npm test`, `python3 scripts/check_coverage.py` et `python3 content/devoirs/vit-industriel/verifier_calculs.py` après changement pertinent. Pour LaTeX, compiler avec `latexmk -pdf -interaction=nonstopmode -halt-on-error <fichier>.tex`, vérifier `pdfinfo`, les logs, le texte extrait et les pages. Mettre à jour `PROGRESS.md`, `QUALITY.md` et `COVERAGE.csv` avec les résultats réellement observés.

## Priorités suivantes

1. Inspecter le rendu de l’application dans un navigateur (desktop et mobile), corriger interactions et accessibilité.
2. Terminer l’intégration du chapitre Self-attention, puis écrire le chapitre complet Vision Transformer et un décodeur Transformer complet.
3. Produire des chapitres avec exercices/corrigés vérifiés en gardant la matrice de couverture à jour.
4. Ajouter des visualisations interactives supplémentaires et des PDFs réellement compilés.
5. Activer Pages depuis les réglages GitHub si les permissions le permettent; le 403 de l’API Pages est documenté et aucune publication n’est à supposer.
