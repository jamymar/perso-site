# Relecture indépendante — Probabilités multivariées (01.11)

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/probabilites-multivariees.md`

## Périmètre

Relecture des conventions et dimensions, des démonstrations, des exemples numériques, des hypothèses de moments et de régularité, des sept exercices et corrigés, ainsi que du bloc Python NumPy. Les trois URL de référence ont été contrôlées par GET.

## Résultats

- **Lois, densités et conditionnelles :** les distinctions entre loi jointe, marginale, conditionnelle et densité sont correctes. La formule conditionnelle est accompagnée des conditions de positivité et de la réserve « presque partout » appropriée au cas continu.
- **Espérance et covariance :** la covariance est bien définie comme matrice `d × d`; `aᵀΣa = Var(aᵀX) ≥ 0` établit correctement qu’elle est PSD. L’équivalence entre singularité et existence d’une combinaison linéaire non constante de variance nulle est correcte sous les hypothèses de moments indiquées. Le contre-exemple `Y=X²`, `X ~ Uniforme(-1,1)` donne bien `Cov(X,Y)=0` sans indépendance.
- **Transformation affine :** les dimensions de `A`, `b`, de la moyenne et de la covariance sont cohérentes. Le développement donne bien `Cov(AX+b)=AΣAᵀ`. Dans l’exemple, `AΣ=[[6,5],[-3,1]]`, la moyenne transformée vaut `(2,-2)ᵀ` et `AΣAᵀ=[[16,-1],[-1,4]]`, de déterminant 63.
- **Gaussiennes :** la densité ordinaire est réservée au cas PD. Le traitement de la covariance PSD singulière et de son support affine est correct. Pour `N(0,diag(4,1))` au point `(2,0)`, le terme quadratique vaut 1 et la densité annoncée `e^{-1/2}/(4π)` est correcte.
- **Conditionnelles gaussiennes :** les dimensions des blocs et les formules de la moyenne et du complément de Schur sont justes sous l’hypothèse explicite `ΣYY` inversible. La preuve par résidu indépendant est valide : covariance nulle implique indépendance pour les variables conjointement gaussiennes. Dans l’exemple scalaire, les paramètres conditionnels sont bien `(1, 3/2)`.
- **Covariance empirique :** les distinctions entre définition théorique, estimateur non biaisé sous IID, convention de maximum de vraisemblance gaussien et perte de rang après centrage sont exactes.
- **Exercices :** les sept corrigés ont été recalculés. Les réponses aux transformations, corrélations, non-indépendance, densité, conditionnelle, borne de rang et support singulier sont correctes.
- **Code NumPy :** j’ai extrait le bloc Python depuis le Markdown et l’ai exécuté tel quel. Toutes les assertions passent et la sortie est `Tous les tests du chapitre passent.` Les tests couvrent les calculs annoncés, la covariance empirique et son rang.
- **Références :** GET du 27 décembre 2026 : `200` pour les pages Goodfellow *Probability and Information Theory*, `numpy.cov` et `scipy.stats.multivariate_normal`. Les pages NumPy et SciPy affichent bien les titres attendus. La page Goodfellow est accessible; son HTML n’expose pas de titre `<title>` dans la réponse contrôlée. Le statut HTTP confirme l’accès, pas une vérification exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de fond, de calcul, de dimension ou d’hypothèse n’a été relevée. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « revue indépendante en attente ».
