# Relecture indépendante — Maximum de vraisemblance et MAP

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/maximum-vraisemblance-et-map.md`

## Périmètre

Contrôle de la définition de vraisemblance et des hypothèses IID, des dérivations Bernoulli/Poisson/Normale et de leurs frontières, de l’équivalence entre NLL et pertes usuelles, des coefficients L2/L1 sous chaque normalisation annoncée, de la distinction MLE/MAP/posterior, des exemples et neuf corrigés, du bloc Python et des cinq liens de référence.

## Vérifications

- **Vraisemblance et conditionnement IID :** la factorisation `∏ᵢ pθ(xᵢ)` est attribuée explicitement à l’indépendance. Le chapitre distingue correctement une fonction de vraisemblance des données fixées d’une distribution sur le paramètre, et rappelle le recours à la loi jointe pour des données dépendantes.
- **MLE et cas limites :** la dérivation Bernoulli donne `k/n`, avec maxima aux frontières pour `k=0` et `k=n`; le cas domaine ouvert est distingué du domaine fermé. La dérivation Poisson donne `S/n` pour `S>0`, et λ=0 comme frontière si la loi dégénérée est incluse. Pour la Normale, `μ̂=x̄`, `σ̂²=Q/n` et `S²=Q/(n−1)` ont les bonnes cibles; quand `Q=0`, la vraisemblance est non bornée lorsque `v↓0` sur le domaine `v>0`, donc il n’y a pas de MLE fini.
- **Liens avec les pertes :** la NLL Bernoulli/catégorielle est bien l’entropie croisée. Pour la régression gaussienne à variance fixe, minimiser NLL en les moyennes équivaut à minimiser RSS/MSE; le terme logarithmique reste requis si la variance est apprise ou varie.
- **MAP et coefficients :** le chapitre définit le MAP comme mode de densité postérieure et le distingue correctement de l’inférence bayésienne complète. Avec le prior `N(0,τ²I)`, la NLL pénalisée est `RSS/(2σ²)+||w||²/(2τ²)`. Après multiplication par `2σ²`, `λ_RSS=σ²/τ²`; sous `RSS/(2n)+λ_moy||w||²/2`, `λ_moy=σ²/(nτ²)`. Les exemples donnent bien 4 et 0,4. Pour Laplace d’échelle `b`, les coefficients sont `1/b` dans la NLL non redimensionnée et `2σ²/b` devant L1 après multiplication par `2σ²`; l’exemple donne bien 2 et 16. Les normalisations et facteurs 2/n sont explicités, sans ambiguïté.
- **Exercices :** les neuf corrigés ont été recalculés. Les vraisemblances Bernoulli/catégorielle, les estimateurs de Poisson et Normale, les cas de frontière, les équivalences MSE/NLL et les coefficients de prior sont cohérents.
- **Code Python :** le bloc unique a été extrait du Markdown et exécuté tel quel. Toutes les assertions passent et la sortie est `Toutes les assertions MLE/MAP passent.` Cela vérifie les valeurs MLE, log-masses, variance MLE vs corrigée, et coefficients de régularisation.
- **Références :** GET effectué le 27 décembre 2026 sur les cinq URL : Goodfellow, scikit-learn, SciPy Bernoulli, Normale et Poisson répondent toutes HTTP `200` avec type HTML. Le contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de définition, de dérivation, de coefficient de prior, de cas limite ou d’exercice n’a été relevée. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « revue indépendante en attente ».
