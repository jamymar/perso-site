# Revue indépendante — BatchNorm, LayerNorm et RMSNorm

**Verdict : ACCEPTÉ.**  
La clarification de la section II.4 distingue correctement les formes `B × C` et `B × C × T`, ainsi que le nombre effectif de valeurs par canal; les autres vérifications indépendantes restent valides.

## Passage vérifié après correction

La nouvelle phrase précise que PyTorch lève l’erreur pour `BatchNorm1d` sur `B × C` avec $B=1$, ou `B × C × T` avec $BT=1$, tandis que $B=1,T>1$ conserve plusieurs valeurs par canal. Elle précise aussi le cas `BatchNorm2d` par $BHW=1$. Cette nuance correspond aux axes de réduction et au comportement de l’API 2.6. La formule mathématique pour $m=1$ et l’exercice 8 restent correctement distingués du contrôle d’API.

## Vérifications scientifiques et numériques

- Les définitions de variance au diviseur $m$, du carré moyen RMS et de l’epsilon ont des unités cohérentes. Les axes sont explicités correctement : BatchNorm sur $B$ par caractéristique, BatchNorm2d sur $B,H,W$ par canal, BatchNorm1d 3D sur $B,T$ par canal; LayerNorm sur les dimensions de fin définies par `normalized_shape`; RMSNorm sur les dimensions normalisées sans recentrage.
- Le comportement BatchNorm de PyTorch 2.6 est bien décrit : variance biaisée au passage avant, variance non biaisée pour l’actualisation de `running_var`, moyenne mobile avec poids du lot égal à `momentum`, et statistiques de lot en évaluation lorsque `track_running_stats=False`. Le cas algébrique $m=1$ donne $\hat x=0$ avant affine; il est correctement distingué de l’erreur d’API en entraînement.
- Les gradients BN/LN/RMSNorm sont corrects. Pour LN, $J=r^{-1}(P-\hat x\hat x^\top/D)$; pour RMSNorm, $J=r^{-1}(I-\hat x\hat x^\top/D)$. La formule BN par groupe et les gradients des paramètres affines sont cohérents avec ces dérivations et avec la réduction indiquée.
- Les invariances sont bien conditionnées : translation LN exacte avec epsilon, invariance d’échelle LN/RMSNorm à epsilon nul et approximative si epsilon domine; RMSNorm ne retire pas le signal moyen. Les exemples numériques et la mise à jour mobile $(0{,}3,0{,}2)$ et $(1{,}3,1{,}3)$ sont exacts.
- Les 12 exercices ont été recalculés. Résultats représentatifs : variances BN $8/3$ et $4$; moyenne mobile $2$; LN de $(1,3,5)$ égale à $(-\sqrt{3/2},0,\sqrt{3/2})$; RMS $\sqrt{35/3}\approx3{,}41565$ et valeurs normalisées $(0{,}29277,0{,}87831,1{,}46385)$; affine $(-1{,}9,-0{,}2,0{,}8)$; `BHW=1024`; l’argument epsilon est correct.

## Code, figure et sources

Le bloc Python a été extrait sans modification puis exécuté avec `python3 -I`. Toutes les assertions passent. Les erreurs maximales absolues entre gradients analytiques et différences finies observées sont $1{,}25\times10^{-10}$ pour LN, $1{,}11\times10^{-10}$ pour RMSNorm et $1{,}82\times10^{-10}$ pour BN. Les contrôles de variance biaisée/non biaisée, statistiques mobiles, invariances et cas mathématique $m=1$ passent également.

Les six arêtes de la figure correspondent aux syntaxes prises en charge par `renderFlowchart` dans `app.js`; les identifiants répétés portent les mêmes libellés, et le graphe sépare clairement les trois branches.

Les quatre pages PyTorch 2.6 (BatchNorm1d/2d, LayerNorm et RMSNorm) ont répondu HTTP 200 en GET; leurs conventions d’axes, de variance, de momentum, de paramètres et d’epsilon ont été vérifiées. Les PDFs de Ioffe–Szegedy, Ba et al., et Zhang–Sennrich ont également répondu HTTP 200 et ont été consultés en texte extrait. Les sources soutiennent les définitions et sont utilisées sans transformer les résultats empiriques en garanties générales.

**Aucune modification du chapitre n’a été effectuée.**
