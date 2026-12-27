# Revue indépendante — mesurer l’action d’une matrice (01.04–01.06)

## Verdict : ACCEPTÉ

J’ai contrôlé indépendamment `content/courses/01-04-mesurer-l-action-d-une-matrice.json`, le SVG lié et les références avant de consulter le contrôle auteur. Aucun défaut mathématique, pédagogique ou visuel bloquant n’a été relevé.

## Contrôle des identités et exemples

Pour `A=diag(3,1)`, les deux axes sont des directions propres avec valeurs propres `3` et `1`. De plus,

`AᵀA=diag(9,1)`, donc ses valeurs propres sont `9,1` et les valeurs singulières de `A` sont `3,1`. Sur `‖x‖₂=1`, `‖Ax‖₂²=9x₁²+x₂²≤9`, avec égalité sur `e₁`; la norme opérateur vaut donc `3`. La norme de Frobenius est `√(3²+1²)=√10`.

Le calcul NumPy indépendant a renvoyé `AᵀA=diag(9,1)`, les valeurs singulières `[3,1]`, `‖A‖₂=3` et `‖A‖F≈3,1622776602`. Le quiz est également juste : avec les valeurs singulières `4,2`, la norme opérateur vaut `4` et la Frobenius vaut `√20`.

La preuve relie correctement le maximum de `xᵀAᵀAx` sur la sphère unité à la plus grande valeur propre de la matrice symétrique positive `AᵀA`. Les distinctions entre valeurs propres et valeurs singulières sont exactes; la SVD s’applique aux matrices rectangulaires et ses valeurs singulières sont réelles et non négatives. La formule de Frobenius est cohérente avec cette décomposition.

## Pédagogie, figure et accessibilité

La progression de la mesure de l’étirement vers valeurs propres puis SVD est concise et cohérente. L’exemple donne le maximum de la norme opérateur par une inégalité contrôlable, et le rappel précise correctement ce que la SVD ajoute pour les matrices rectangulaires.

Le SVG est bien formé et comporte `role="img"`, `title`, `desc` et un texte alternatif correspondant. Le rendu inspecté est lisible : le cercle unité, l’ellipse, les directions principales, les facteurs `3` et `1` et la norme opérateur `3` sont visibles et cohérents. La figure est explicitement un exemple diagonal; elle n’induit pas que toute matrice a ses axes singuliers alignés sur les axes de coordonnées.

## Références

- MIT OpenCourseWare, *18.06 Linear Algebra* : la page du cours est accessible (HTTP 200) et couvre valeurs propres et SVD.
- Documentation NumPy, `numpy.linalg.svd` : l’URL de référence est accessible (HTTP 200 avec un agent utilisateur standard); elle documente les conventions de sorties SVD mentionnées par le cours.

## Périmètre

Revue limitée au contenu mathématique/pédagogique, au SVG associé et aux références. Aucun fichier du cours ou de l’intégration n’a été modifié.
