# Relecture indépendante — Espérance conditionnelle

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/esperance-conditionnelle.md`

## Périmètre

Contrôle de la définition mesure-théorique, de l’existence/unicité à égalité presque sûre, des versions et des valeurs ponctuelles, des propriétés de conditionnement et de la tour, de la variance/covariance totales, de la projection L²/MMSE, des exemples et neuf corrigés, du bloc NumPy, ainsi que des trois références indiquées.

## Résultats et preuves de contrôle

- **Définition et versions :** pour `X ∈ L¹`, la mesure signée `ν(A)=∫_A X dP` sur `G` est absolument continue par rapport à `P|G`; Radon–Nikodym fournit une densité `G`-mesurable intégrable. L’argument d’unicité sur les ensembles `{D>1/n}` et `{D<−1/n}` démontre bien l’égalité presque sûre. La distinction entre `E[X|σ(Y)]` et une version `g(y)` respecte le théorème de Doob–Dynkin sous l’hypothèse standard borélienne énoncée.
- **Propriétés et tour :** la linéarité, positivité, sortie d’un facteur borné mesurable, cas déjà mesurable, indépendance et loi de l’espérance totale sont correctement énoncés avec les conditions d’intégrabilité pertinentes. La preuve de la tour satisfait la caractérisation par intégrales sur chaque `A ∈ H`.
- **Calculs conditionnels :** l’exemple discret donne bien `E[X|A]=2`, `E[X|B]=3`, `E[X]=11/4`. Pour l’exemple continu, `E[X|Y=y]=y+1`, `Var(X|Y)=1/3` et `E[X]=3/2`. La réserve presque partout et le cas des points de marginale nulle sont corrects.
- **Variance et covariance totales :** sous `X ∈ L²`, les définitions et les deux décompositions sont valides. Dans l’exemple discret, `E[Var(X|Y)]=4`, la variance des moyennes vaut `3/16`, et la variance totale `67/16`; le calcul direct confirme `E[X²]=47/4`. La forme vectorielle supprime correctement les termes croisés par conditionnement. L’exemple vectoriel donne bien `[[2, 1/2], [1/2, 5/4]]`.
- **Projection L²/MMSE :** `L²(G)` est un sous-espace fermé; l’orthogonalité est justifiée pour les variables bornées puis par troncature et Cauchy–Schwarz pour les variables de `L²(G)`. Pythagore établit le minimum quadratique. L’exemple `X=Y²`, avec `Y~Uniforme(-1,1)`, donne bien prédiction conditionnelle de risque nul, meilleure affine `1/3` et risque `4/45`. La distinction entre moyenne, médiane et estimateur de capacité limitée est adéquate.
- **Exercices :** les neuf corrigés ont été recalculés; les réponses de l’espérance totale, de la tour, de la variance/covariance, du MMSE et des valeurs conditionnelles sur un point nul sont correctes.
- **Code NumPy :** j’ai extrait le bloc du Markdown et l’ai exécuté tel quel. Toutes les assertions passent et la sortie est `Toutes les assertions d'espérance conditionnelle passent.` Les exemples scalaire, direct, vectoriel et de projection sont tous vérifiés.
- **Références :** GET effectué le 27 décembre 2026 : les deux PDF MIT OCW répondent `200` avec type `application/pdf`; la page Statlect répond `200` avec type `text/html`. Les ressources sont accessibles. Ce contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de définition, de calcul, de condition d’intégrabilité ou de corrigé n’a été relevée. Le calcul de variance totale révisé est cohérent. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « revue indépendante en attente ».
