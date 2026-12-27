# Revue indépendante — Devoir « Chaînes de Markov et diffusion brownienne »

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Dossier :** `content/devoirs/processus-stochastiques/`

## Vérifications scientifiques

- **Chaîne de Markov :** les lignes de `P` somment à 1. Le calcul donne `P²=[[31/48,17/48],[17/36,19/36]]`; depuis `A`, `π₃=(347/576,229/576)`, somme égale à 1. La stationnaire est `(4/7,3/7)` et sa substitution dans `πP=π` est correcte.
- **Brownien :** `Cov(B₀,₄,B₁,₂)=0,4`, les variances sont `0,4` et `1,2`, et la corrélation vaut `1/√3≈0,577`; les deux valeurs ne sont donc pas indépendantes. L’incrément est `N(0,0,8)`, indépendant du passé, et la loi conditionnelle demandée est `N(0,5,0,8)`.
- **Variation quadratique :** avec `h=1,6/400=0,004`, les incréments indépendants sont `N(0,h)`. Ainsi `E[Qₙ]=nh=1,6`, `Var(Qₙ)=2nh²=2T²/n=0,0128`. La limite en probabilité et la remarque sur la convergence presque sûre le long des subdivisions dyadiques sont correctes.
- **Diffusion affine :** `X₂~N(2,6;4,5)`, écart-type `√4,5≈2,12132`, intervalle central `[−1,558;6,758]` et `P(X₂>0)=Φ(2,6/√4,5)=0,889835123…`, en accord avec l’arrondi de l’énoncé et du corrigé.
- **Simulation :** les deux normales standard indépendantes donnent `B₀,₄=√0,4 Z₁` et `B₂=B₀,₄+√1,6 Z₂`, donc la bonne loi jointe et covariance. `verifier_calculs.py` passe. Avec seed 2026, il imprime `cov=0,39426733`, `moyenne=2,60011209`, `variance=4,44565718`, `proportion=0,89178`, conformes aux nombres du corrigé et aux tolérances.

## Compilation et rendu

- `latexmk -pdf -g -interaction=nonstopmode -halt-on-error -cd` a recompilé `enonce.tex` et `corrige.tex` avec succès; chacun produit un PDF A4 de deux pages.
- Les journaux ne contiennent pas d’avertissement de débordement `Overfull`/`Underfull`, d’avertissement LaTeX ou d’erreur.
- Les PDFs ont été extraits et inspectés visuellement. Le sujet est séparé du corrigé : aucun résultat du corrigé n’apparaît dans `enonce.pdf`; `corrige.pdf` affiche explicitement « Corrigé » en titre. Mise en page lisible, code de simulation contenu sur la seconde page.
- Le titre PDF metadata est commun aux deux fichiers, mais la page de titre visible distingue clairement le corrigé. Cela ne nuit pas à la séparation des livrables.

## Sources et script

Les deux sources indiquées dans le README sont accessibles : Encyclopedia of Mathematics « Wiener process » et la page MIT OCW 18.445 répondent toutes deux HTTP `200`. Le script du vérificateur a été exécuté depuis la racine du dépôt et passe toutes ses assertions.

## Ajustement éditorial après revue

La consigne de III.3 a été reformulée pour indiquer d’exécuter le code complet, de comparer les estimations aux valeurs théoriques et de commenter les écarts. L’énoncé PDF a été recompilé; il reste à deux pages A4 sans avertissement de débordement. Cette modification éditoriale ne change pas les calculs acceptés par la revue.

## Conclusion

Les calculs analytiques, la simulation, la séparation sujet/corrigé et les PDFs sont cohérents et vérifiés. **Aucune correction bloquante n’est nécessaire.**
