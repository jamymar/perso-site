# Revue indépendante — Dérivation automatique

**Décision : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Fichier examiné :** `content/mathematiques/derivation-automatique.md`

## Périmètre

Revue indépendante des conventions et dimensions JVP/VJP, de l’accumulation des adjoints sur un DAG, des comparaisons entre AD, dérivation symbolique et différences finies, des remarques de coût et de non-lissité, de l’exemple numérique, des sept exercices et corrigés, ainsi que du mini-moteur Python. Les trois références citées ont été ouvertes avec une requête HTTP GET.

## Vérifications et éléments de preuve

- **Dimensions et conventions :** pour `F : R^n → R^m`, `J_F` est `m × n`, `J_F u` est dans `R^m`, et `J_Fᵀ v` est dans `R^n`. Pour une sortie scalaire, le gradient colonne est bien le transposé de la Jacobienne ligne. Les exercices 1 et 2 appliquent ces conventions correctement.
- **Accumulation et exemple :** pour `f(x,y)=xy+sin(x)`, le calcul donne `J_f=[y+cos(x), x]`. En `(2,3)`, le gradient est `(3+cos(2), 2) ≈ (2,583853, 2)` et la JVP pour `(1,-1)` est `1+cos(2) ≈ 0,583853`. Les deux chemins issus de `x` sont additionnés en mode arrière. L’explication de la règle de chaîne, l’illustration et les exercices 3 et 4 sont cohérents avec ce calcul.
- **Mini-moteur :** j’ai extrait et exécuté le bloc Python directement depuis le Markdown. Il termine sans exception et affiche `Tous les tests du chapitre passent.` Les assertions vérifient les valeurs, la JVP, les deux adjoints et les différences finies centrées. L’ordre topologique suivi de son parcours inverse accumule correctement les contributions des parents, y compris les nœuds partagés.
- **Distinctions et coût :** la distinction entre composition de dérivées locales, manipulation symbolique et perturbations finies est juste. Les nombres de directions annoncés pour une Jacobienne dense (`n` JVP ou `m` VJP) sont exacts; pour `R^1000 → R^3`, trois VJP suffisent en nombre de directions contre mille JVP. Le texte nuance correctement le coût réel et signale la conservation d’activations et le compromis du checkpointing.
- **Non-lissité :** l’absence de dérivée classique de ReLU en zéro est correctement expliquée (dérivées unilatérales 0 et 1). Le texte distingue explicitement une convention de bibliothèque d’une dérivée classique et réserve les propriétés de sous-gradient convexe au cadre où elles s’appliquent.
- **Sept exercices :** les corrigés 1 à 7 sont cohérents avec les dimensions, les règles de dérivation, le coût des passages, la vérification par différences finies, le cas ReLU et le rôle du checkpointing.
- **Références :** GET effectué le 27 décembre 2026, statut HTTP `200` pour les trois URL : JMLR, chapitre 6 de *Deep Learning*, et documentation NumPy `assert_allclose`. Le titre de la page JMLR correspond à l’article cité; les deux autres URL sont accessibles. Ce contrôle confirme l’accès, pas chaque affirmation du chapitre par étude exhaustive des sources.

## Conclusion

Je n’ai relevé aucune erreur mathématique ou fonctionnelle nécessitant une correction. Le chapitre peut quitter l’état « revue indépendante en attente ». La portée limitée du mini-moteur scalaire et celle du contrôle HTTP sont déjà précisées dans le chapitre.
