# Revue ciblée — Bibliothèque dynamique des devoirs

**Verdict : ACCEPTÉ**  
**Fichiers examinés :** `homework.js`, `app.js`, `tests/content.test.js`

## Résultat

`listAvailableHomework()` vérifie par `HEAD` les quatre artefacts exigés pour chacun des deux devoirs (`enonce.pdf`, `corrige.pdf`, `enonce.tex`, `corrige.tex`). Une entrée n’est renvoyée que si les quatre réponses ont `ok === true`. Les erreurs réseau de chaque requête sont interceptées séparément; un devoir incomplet n’empêche donc pas l’autre d’être affiché. `renderHomeworkEntries()` produit le message vide quand aucune entrée n’est disponible.

Les chemins des quatre liens de fichiers et du README passent par le résolveur fourni. Dans l’application, ce résolveur est `RESOURCE()`, utilisé aussi pour les requêtes `HEAD`; les liens pointent donc vers les mêmes ressources que celles vérifiées et respectent la racine de déploiement.

Les tests comportementaux couvrent les deux devoirs disponibles avec leurs quatre sources, l’exclusion d’un devoir sur 404 et rejet réseau sans masquer l’autre, et l’état vide quand les réponses échouent. Les liens PDF et TeX du devoir stochastique sont vérifiés dans le HTML rendu.

## Vérification

Commande exécutée : `npm test` — **14 tests réussis, 0 échec**.

Aucune modification de `homework.js`, `app.js` ou des tests dans cette revue.
