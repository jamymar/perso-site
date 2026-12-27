# Contrôle d’auteur — cours natif Capacité et complexité (02.14)

> Portée historique : ce contrôle concerne le pilote autonome 02.14, intégré ensuite dans `content/courses/02-01-erreur-observee-au-risque-futur.json`. La revue indépendante de la leçon regroupée est dans `reviews/02-01-erreur-observee-risque-futur-revue-independante.md`.

## État

Ce contrôle porte sur `content/courses/02-14-capacite-complexite.json`. Le module est intégré au lecteur du site, marqué disponible et accepté après revue scientifique indépendante. La revue indépendante de l’ancienne ébauche Markdown demandait quatre corrections; ces points ont été intégrés au module natif. Le rapport final est `reviews/capacite-complexite-site-natif-revue-independante-finale.md`.

## Trame et clarté

- Durée annoncée : 10 minutes; question directe, exemple parlé au tableau, intuition visuelle, idée centrale, exemple calculé, contrôle actif et quatre points à retenir.
- Le fil réunit capacité, erreur d’entraînement, erreur sur de nouveaux exemples et borne de classe finie, car ces notions répondent ensemble à la question de départ.
- La dimension VC est reléguée dans l’approfondissement repliable et formulée avec les quantificateurs essentiels, sans développement de théorème qui interromprait le cours.
- Le module ne contient ni HTML libre ni Markdown de cours.

## Contrôle mathématique

Pour une famille finie `H` de `M` règles fixée avant l’échantillon, des exemples i.i.d. et une perte dans `[0,1]`, Hoeffding puis une union sur les `M` règles donnent `epsilon = sqrt(log(2M/delta)/(2n))` avec probabilité au moins `1-delta`. Si `h-hat` minimise la perte observée, la comparaison au meilleur élément de la famille donne le sur-risque `R(h-hat) - min R(h) <= 2 epsilon`.

Recalculs :

- `M=256`, `n=1000`, `delta=0.05` : `epsilon = 0.06794871926163693`, donc `2 epsilon = 0.13589743852327385`.
- La version native n’utilise plus le calcul inversé de l’ébauche; l’arrondi erroné de cette ébauche ne se trouve donc pas dans le cours livré.
- L’énoncé VC est qualitatif et indique que les bornes dépendent de la structure et des hypothèses des théorèmes. La dimension VC est décrite comme la taille maximale d’un ensemble de points pour lequel toutes les combinaisons d’étiquettes sont réalisables.

## Rendu et contrôles locaux

- `npm test` : 29 tests réussis, dont validation du module, rendu du quiz et du sommaire, échappement du texte, SVG et déclaration `prefers-reduced-motion`.
- `python3 scripts/check_coverage.py` : 423 lignes, 16 matières et IDs uniques; cours 02.14 relié au module JSON et à son SVG.
- `node --check app.js` et `node --check course-renderer.js` : syntaxe valide.
- Le fichier SVG est bien formé en XML et l’exemple numérique a été recalculé avec la bibliothèque standard Python.
- Serveur HTTP local : `index.html`, catalogue, module JSON, SVG animé et renderer répondent 200.

## Limite

Le contrôle valide le code et les assertions statiques. La revue indépendante a aussi confirmé les hypothèses, le rendu accessible et le calcul numérique.
