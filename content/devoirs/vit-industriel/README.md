# DM — Étude industrielle d'un Vision Transformer

Deux documents distincts sont fournis : `enonce.tex` pour l'étudiant et `corrige.tex` pour la correction. La mise en page partagée est dans `meridien-dm.sty`. Le cas industriel est original; les chiffres du tableau de performances de l'énoncé sont explicitement simulés pour l'exercice et ne sont pas présentés comme des mesures réelles.

## Vérification arithmétique

Commande exécutée depuis la racine du dépôt :

```sh
python content/devoirs/vit-industriel/verifier_calculs.py
```

Le script stdlib recalcule les longueurs de séquence, scores d'attention, paramètres, MAC/FLOP, mémoire des poids et des cartes d'attention FP16. Il vérifie par assertions les valeurs publiées pour `p=16` et `p=32`, ainsi que les poids et sorties de l'exemple numérique miniature. Résultat observé : `All arithmetic assertions passed.`

Conventions : `1 MiB = 2^20 octets`, `1 GiB = 2^30 octets`, `1 MAC = 2 FLOP`. Le compte mémoire des cartes suppose qu'une matrice d'attention FP16 par tête est explicitement matérialisée. Ce n'est pas le pic mémoire complet et il ne s'applique pas tel quel aux kernels memory-efficient.

## Références

- Dosovitskiy et al. (2021), *An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale*, ICLR. [arXiv:2010.11929](https://arxiv.org/abs/2010.11929).
- Stanford, [CS231n: Deep Learning for Computer Vision](https://cs231n.stanford.edu/).
- Vaswani et al. (2017), *Attention Is All You Need*, NeurIPS. [Proceedings](https://papers.nips.cc/paper/7181-attention-is-all-you-need).

Ces sources sont des références de départ citées par le sujet; la validation d'un cas industriel réel exigerait des données et mesures de terrain indépendantes.

## Compilation vérifiée

Les deux sources ont été compilées localement avec `latexmk -pdf -interaction=nonstopmode -halt-on-error` (TeX Live, pdfTeX). `enonce.pdf` fait 3 pages A4; `corrige.pdf` fait 5 pages A4. Les journaux n'ont signalé ni débordement horizontal/vertical ni référence non résolue. Les PDF sont placés à côté des sources; le sous-dossier `build/` contient les auxiliaires de compilation et les extractions de contrôle.
