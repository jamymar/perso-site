# Relecture indépendante — Processus stochastiques et mouvement brownien

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/processus-stochastiques-mouvement-brownien.md`

## Périmètre

Contrôle des définitions de processus, filtration/adaptation et Markov, des axiomes et covariance du Brownien, de la propriété de martingale, des coefficients de dérive/échelle/diffusivité, de la simulation et variation quadratique, des exemples et dix exercices, du bloc NumPy et des cinq sources consultées.

## Vérifications et éléments de preuve

- **Processus, filtration et Markov :** les distinctions processus/trajectoire/lois finidimensionnelles sont justes. La filtration est croissante, l’adaptation est définie par mesurabilité au temps courant, et la propriété markovienne est correctement exprimée. L’indépendance d’un incrément brownien futur de la filtration naturelle passée est compatible avec l’augmentation usuelle annoncée.
- **Brownien :** les quatre propriétés du Brownien standard impliquent `E[B_t]=0`, `Var(B_t)=t` et la covariance `Cov(B_s,B_t)=min(s,t)`. La démonstration par `B_t=B_s+(B_t−B_s)` est valide. La loi de transition `N(x,t−s)` et l’exemple de corrélation `Corr(B₁,B₃)=1/√3` sont corrects.
- **Dérive, échelle et diffusivité :** pour `X_t=x₀+μt+σB_t`, espérance, variance et covariance ont les bonnes formes. Sous la convention PDE `∂ₜp=D∂ₓₓp`, `σ²=2D` et la variance du déplacement est `2Dt`. L’auto-similarité en loi est correctement formulée.
- **Martingale et variation quadratique :** le Brownien centré est une martingale pour sa filtration naturelle; avec dérive non nulle, `X_t` ne l’est pas, mais `X_t−μt` l’est. Pour les incréments indépendants `N(0,h)`, `E[Q_n]=T` et `Var(Q_n)=2T²/n`; sur `n=2ᵏ`, Chebyshev donne une série sommable et Borel–Cantelli la convergence presque sûre vers `T`. La comparaison avec une trajectoire `C¹` exclut correctement cette régularité, sans prétendre que cet argument seul démontre la non-dérivabilité en tout point.
- **Simulation :** les incréments `√Δt Zᵢ` donnent exactement la loi jointe brownienne aux points de grille; la réserve sur l’interpolation linéaire est juste.
- **Exercices :** les dix corrigés ont été recalculés. Transitions, covariance, indépendance des incréments, diffusivité, martingale, corrélation et échelle de simulation sont correctes.
- **Code NumPy :** j’ai extrait et exécuté le bloc du Markdown. Toutes les assertions passent; `P²` et `π₂` correspondent aux valeurs affichées, moyenne/variance des incréments standardisés sont `0,00729` et `1,00510`, covariance simulée visée `0,5` vaut `0,50196`. Ce contrôle est cohérent avec les tolérances statistiques du code et ne constitue pas une preuve probabiliste.
- **Références :** GET effectué le 27 décembre 2026 sur les cinq URL : Encyclopedia of Mathematics (Wiener et Markov), MIT OCW lectures 1 et 15, et NumPy `standard_normal` répondent toutes HTTP `200` (PDFs MIT en HTML de ressource et pages/documents accessibles; NumPy en HTML). Ce contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de définition, de covariance, de filtration, d’échelle ou de calcul numérique n’a été relevée. L’argument de variation quadratique est correctement borné et sa portée est annoncée. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « en attente de revue indépendante ».
