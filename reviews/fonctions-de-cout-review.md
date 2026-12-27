# Revue indépendante — Fonctions de coût

> Portée historique : revue de l’ancienne source Markdown 02.09. La page a été remplacée par le module natif regroupé avec 02.12; sa revue indépendante est dans `reviews/couts-regularisation-site-natif-revue-independante.md`.

**Verdict : ACCEPTÉ.**  
**Version examinée :** brouillon courant, incluant la précision ajoutée sur la réduction de `CrossEntropyLoss` en PyTorch 2.16.

## Dérivations, hypothèses et unités

Les distinctions entre perte par exemple, risque de population, risque empirique, réduction de lot et régularisation sont correctes. L’effet d’une somme plutôt que d’une moyenne sur l’échelle du gradient et sur le rapport à la pénalisation est bien formulé.

Pour la régression, les gradients de MSE, MAE et Huber sont corrects, notamment le signe par rapport à $\hat y$ et le sous-gradient de MAE au résidu nul. Les liens statistiques sont correctement conditionnés : MSE/NLL gaussienne à variance fixe et moyenne conditionnelle; MAE/NLL Laplace à échelle fixe et médiane conditionnelle. Les unités annoncées sont cohérentes : MAE et $\delta$ ont les unités de la cible, MSE/Huber celles de son carré. La note PyTorch 2.16 indiquant que `GaussianNLLLoss(full=False)` omet la constante $\tfrac12\log(2\pi)$ et que `full=True` l’ajoute est exacte.

Les dérivations BCE depuis les logits et CE depuis le log-sum-exp donnent bien $\sigma(z)-y$ et $p-q$. L’hypothèse que $q$ est une distribution cible est explicite. Le traitement des labels souples, des classes exclusives et multi-label, des logits, des poids de classes et du lissage est cohérent. Les optima conditionnels pondérés binaire et multiclasse sont dérivés correctement; la réserve sur la calibration des scores pondérés est justifiée.

La formule décalée de log-sum-exp et le softmax stable sont corrects pour des logits finis. Les formules de masque et de moyennes par token ou par séquence décrivent bien des objectifs distincts. La version finale de la section VIII correspond à la documentation PyTorch 2.16 : MSE/L1/Huber et BCE divisent par le nombre d’éléments; CE avec indices de classes utilise la somme des poids des targets non ignorés (ou leur nombre sans poids); CE avec targets probabilistes somme les termes pondérés par classe puis divise par le nombre de targets, sans normaliser par la somme des poids de classe. `ignore_index` est bien limité aux targets en indices.

## Exercices, code et figure

Les douze corrigés ont été vérifiés. Résultats numériques clés : somme/moyenne $12/3$; MSE $0{,}09\,\mathrm m^2$; terme quadratique gaussien $0{,}5$; Huber $4$ et gradient $-2$; BCE à $z=2$ de $0{,}126928$ et gradient $-0{,}119203$; CE de $0{,}349012$ avec le gradient indiqué; target lissé $(0{,}05,0{,}85,0{,}05,0{,}05)$; optimum pondéré $0{,}5$; log-sum-exp $1000{,}407606$; moyennes masquée/fausse $0{,}8/0{,}533333$. L’exercice de choix de perte est raisonnable et demande de rapporter $\delta$.

Le bloc Python a été extrait sans modification et exécuté avec `python3 -I`. Il termine avec succès; les différences finies BCE, CE, MSE et Huber satisfont les assertions. Les contrôles de stabilité, de label smoothing, de moyenne masquée et de l’optimum pondéré passent. Sorties observées : BCE moyenne $1{,}8351489539908463$; CE $0{,}34901221676818617$; gradient CE $(-0{,}29461549,0{,}25949646,0{,}03511903)$.

Les six arêtes Mermaid respectent les formes reconnues par `renderFlowchart` dans `app.js`; les identifiants et libellés sont reconnus et le schéma représente correctement les branches régression, classification et masque.

## Références

Les six pages PyTorch versionnées 2.16 (`MSELoss`, `L1Loss`, `HuberLoss`, `GaussianNLLLoss`, `BCEWithLogitsLoss`, `CrossEntropyLoss`) ont répondu HTTP 200 en GET et leur contenu a été consulté pour les formules et réductions. L’article NeurIPS de Müller, Kornblith et Hinton a répondu 200; son résumé confirme les constats attribués au lissage sur calibration et distillation. Le PDF de Blanchard, Higham et Higham (arXiv:1909.03469) a répondu 200 et a été extrait; il étaye les risques de dépassement/sous-dépassement et l’usage des formes décalées. Les références et les limites de portée expérimentale sont décrites avec justesse.

**Aucune modification du chapitre n’a été effectuée.**
