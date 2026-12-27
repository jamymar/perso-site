# Revue scientifique — Formalisation mathématique de l’apprentissage supervisé

> Portée historique : revue de l’ancienne source Markdown 02.01, désormais remplacée par la leçon native regroupée avec 02.14. Son acceptation ne remplace pas la revue de cette leçon, consignée dans `reviews/02-01-erreur-observee-risque-futur-revue-independante.md`.

**Verdict : ACCEPTÉ**  
**Périmètre :** chapitre 02.01, espaces et loi jointe, hypothèses IID, risques, Hoeffding, protocole d’évaluation, shift, OLS, exercices, code NumPy et sources.

## Vérifications scientifiques

- La distinction entre espaces de valeurs, loi jointe $P_{XY}$ et échantillon réalisé est juste. Le chapitre traite l’IID comme hypothèse de collecte et distingue correctement l’IID interne à l’échantillon de l’hypothèse supplémentaire que les données futures suivent la même loi.
- La démonstration de non-biais de $\widehat R_S(\theta)$ est correcte pour un prédicteur fixé à l’avance et une perte intégrable. L’indépendance n’est effectivement pas nécessaire à cette identité d’espérance si chaque observation a la même loi; le chapitre ne l’invoque que pour la concentration. La nuance concernant $\widehat\theta(S)$ est nécessaire et bien explicitée.
- La borne bilatérale de Hoeffding $2\exp(-2n\varepsilon^2)$ est correctement conditionnée par des pertes IID bornées dans $[0,1]$ et un prédicteur indépendant de l’échantillon d’évaluation. La généralisation de l’exposant à $[a,b]$, la réserve pour les pertes non bornées et la distinction entre test intact et sélection répétée sont correctes.
- Les conseils de séparation train/validation/test, prévention des fuites et adaptation à la structure temporelle ou groupée sont cohérents. La distinction entre risque sous $P$ et risque sous $Q$, ainsi que les descriptions du covariate shift et du concept shift, sont exactes et suffisamment réservées.
- Le calcul des moindres carrés est correct : $X^TX=\begin{bmatrix}3&3\\3&5\end{bmatrix}$, $X^Ty=(8,11)^T$, $\theta=(7/6,3/2)$, résidus $(1/6,-1/3,1/6)$, SSE $1/6$ et MSE $1/18$.
- Les dix corrigés d’exercices concordent avec les définitions et calculs du chapitre.

## Exécution et preuves

Le bloc NumPy complet a été extrait puis exécuté; toutes les assertions passent. Résultats observés :

- OLS : `theta = [1.16666667, 1.5]`, MSE `0.05555555555555556`;
- moyenne Monte Carlo du risque empirique : `0.24964`, contre le risque exact `0.25`;
- marge Hoeffding pour $n=1000$, $\delta=0{,}05$ : `0.04294694083467376`;
- écart empirique illustratif : `0.07999999999999999`.

Les quatre références ont été récupérées par GET avec HTTP 200 : Stanford CS229, MIT OCW 6.7960, et les chapitres « Machine Learning Basics » et « Regularization » de Goodfellow et al. Le PDF CS229 contient explicitement les définitions risque empirique/généralisation, l’hypothèse IID et la démonstration Hoeffding; les diapositives MIT portent bien sur la généralisation des réseaux profonds.

Aucune correction scientifique requise. Je n’ai pas modifié le chapitre.
