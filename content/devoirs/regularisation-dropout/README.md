# Devoir 4 — Régularisation et Dropout

Le dossier contient l’énoncé et son corrigé dans deux sources LaTeX séparées, leurs PDFs compilés et un vérificateur NumPy seedé. Le devoir vaut 20 points et couvre les réductions de perte et l’échelle de \(\lambda\), les pénalités L1/L2 et leur interprétation MAP, les moments du dropout inversé, la différence entre SGD avec L2 et AdamW, l’arrêt anticipé, les fuites de validation/test et l’augmentation.

## Fichiers

- `enonce.tex` : sujet, consignes, hypothèses, durée indicative et barème. Il ne contient pas les solutions.
- `corrige.tex` : calculs détaillés et barème de correction.
- `enonce.pdf`, `corrige.pdf` : rendus compilés des deux sources.
- `verifier_calculs.py` : calculs numériques et assertions reproductibles.

## Vérification

Depuis la racine du dépôt :

```sh
python3 content/devoirs/regularisation-dropout/verifier_calculs.py
latexmk -pdf -interaction=nonstopmode -halt-on-error -cd content/devoirs/regularisation-dropout/enonce.tex
latexmk -pdf -interaction=nonstopmode -halt-on-error -cd content/devoirs/regularisation-dropout/corrige.tex
```

Le devoir utilise des hypothèses didactiques explicites : pertes négatives log-vraisemblances par observation, objectif moyen, pénalités L2 écrites avec le facteur \(1/2\), vecteurs colonnes, masques de dropout indépendants, et jeu de test intact jusqu’à la fin des choix. La question adaptive utilise un dénominateur fixe pour isoler l’effet du préconditionnement; elle n’est pas une implémentation complète d’Adam. La question dropout donne des moments conditionnels à une activation fixée.

## Résultats vérifiés

Le script recalcule les coefficients \(N\lambda=3\) et \(m\lambda=0{,}6\), les pénalités et gradients sur \(\theta=(2,0,-1)\), les coefficients MAP gaussien \(0{,}005\) et Laplace \(0{,}04\), les moments du dropout, les deux mises à jour SGD (couplée et découplée), et l’exemple avec préconditionneur fixe. Il vérifie également que la meilleure époque de validation est la 2 et que la patience choisie mène à l’arrêt après la 4.

Le seed fixé est `20250308`. Les moments dropout empiriques sont comparés aux valeurs théoriques avec une tolérance explicite. Le gradient d’objectif quadratique du devoir n’est pas estimé par différences finies ici; la mise à jour SGD et les calculs des pénalités sont contrôlés par égalités et assertions numériques.

## Références consultées et limites

- Srivastava, N. et al. (2014), “Dropout: A Simple Way to Prevent Neural Networks from Overfitting”, *JMLR* 15. [Article](https://jmlr.org/papers/v15/srivastava14a.html), [PDF](https://jmlr.org/papers/volume15/srivastava14a/srivastava14a.pdf). Référence primaire pour le dropout; les résultats d’amélioration de généralisation rapportés sont empiriques et propres aux protocoles étudiés.
- Loshchilov, I. et Hutter, F. (2019), “Decoupled Weight Decay Regularization”, ICLR. [arXiv:1711.05101](https://arxiv.org/abs/1711.05101). Référence primaire pour le découplage du weight decay; les exemples du devoir sont algébriques et n’extrapolent pas ses performances empiriques.
- Documentation PyTorch 2.16 : [torch.nn.Dropout](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Dropout.html) et [torch.optim.AdamW](https://docs.pytorch.org/docs/2.16/generated/torch.optim.AdamW.html). Ces pages établissent les conventions de cette version, pas celles de tous les frameworks.

Les calculs ne mesurent pas la qualité de généralisation d’un modèle ni la performance d’un optimiseur sur une tâche réelle. Le choix de l’augmentation dépend de la sémantique et des étiquettes du jeu de données. Le coefficient MAP suppose explicitement le modèle de vraisemblance et le prior indiqués dans le sujet.
