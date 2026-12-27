# Revue indépendante — Régularisation et Dropout

> Portée historique : revue de l’ancienne source Markdown 02.12, remplacée par le module natif regroupé avec 02.09. La revue de la leçon actuellement servie est dans `reviews/couts-regularisation-site-natif-revue-independante.md`.

**Verdict : ACCEPTÉ.**  
La révision de l’exercice 11 distingue correctement la sélection sur validation, le test qui doit rester intact et l’augmentation qui change la cible. Les dérivations, le code, la figure, les exercices et les références sont corrects dans le périmètre vérifié.

## Vérifications scientifiques et numériques

- **Objectif et échelle.** Les conventions de perte moyenne/somme sont correctement distinguées. Multiplier l’objectif moyen pénalisé par $N$ multiplie aussi le coefficient de pénalité; les explications sont cohérentes.
- **L1/L2 et MAP.** Avec $\Omega_2=\|\theta\|^2/2$, le gradient est $\theta$. Pour un prior gaussien isotrope de variance $\sigma^2$ et une moyenne de $N$ pertes négatives log-vraisemblances, le coefficient vaut $1/(N\sigma^2)$. Pour un prior Laplace coordonnée par coordonnée d’échelle $b$, le coefficient L1 vaut $1/(Nb)$. Les hypothèses de vraisemblance, d’indépendance conditionnelle et de réduction sont annoncées; le texte distingue correctement MAP et posterior complet.
- **SGD, L2 et AdamW.** Pour SGD sans momentum, $\theta-\eta(g+\lambda\theta)=(1-\eta\lambda)\theta-\eta g$ est exact. La réserve sur momentum et optimiseurs adaptatifs est appropriée. L’écriture AdamW découple le shrinkage des moments adaptatifs; le texte ne prétend pas à l’équivalence de trajectoire avec une pénalité L2 couplée.
- **Dropout inversé.** Pour $q=1-p$ et une activation fixe, $\widetilde h=mh/q$ donne $\mathbb E[\widetilde h\mid h]=h$ et $\operatorname{Var}(\widetilde h\mid h)=h^2p/q$. L’exemple $h=2,p=0{,}25$ donne espérance $2$ et variance $4/3$. La distinction avec la variance totale quand $h$ est aléatoire est explicite.
- **Stochastic depth et MC dropout.** Les deux conventions de stochastic depth sont cohérentes et distinguées. L’usage d’une moyenne de prédictions MC, la différence entre entropie de la moyenne et moyenne des entropies, les hypothèses de l’interprétation variationnelle et le risque de réactiver BatchNorm sont traités prudemment.
- **Validation et augmentation.** Le test final reste réservé; les fuites via preprocessing et doublons sont signalées. L’objectif d’augmentation suppose une invariance de label et précise la transformation conjointe des annotations lorsque nécessaire.
- **Exercices.** Les 12 corrigés ont été vérifiés. Les nombres L2/L1, MAP, mise à jour SGD, variance dropout et convention stochastic depth sont exacts. L’exercice 11 distingue maintenant le surajustement possible par sélections répétées sur validation, l’usage indu du test pour retoucher le choix, et le retournement qui change le sens du texte sans transformation du label. Il précise aussi que sélectionner le meilleur checkpoint depuis la validation est, à lui seul, une pratique normale.

## Code, figure et liens

Le bloc Python a été extrait sans modification et exécuté. Toutes les assertions passent. Avec la graine `20250308`, les moyennes dropout empiriques observées sont $[1{,}99967,-0{,}99763,0{,}49968]$ contre $[2,-1,0{,}5]$; les variances sont $[1{,}33377,0{,}33491,0{,}08344]$ contre $[1{,}33333,0{,}33333,0{,}08333]$. Le gradient analytique est $[2{,}131,-0{,}13825]$ et correspond aux différences finies. L’identité de mise à jour SGD/decay vérifiée par le code donne $[1{,}954,-0{,}972]$.

Les 10 arêtes Mermaid sont compatibles avec la syntaxe du renderer, chacune sous la forme `ID[label] --> ID[label]`. Les 14 URL distinctes du chapitre ont été requêtées par GET; toutes répondent HTTP 200 : articles/PDFs JMLR et PMLR, arXiv et PDFs, documentation PyTorch 2.16 et documentation Torchvision 0.19.

**Aucune modification du chapitre n’a été effectuée.**

