# DM — Chaînes de Markov et diffusion brownienne

Le dossier contient un énoncé (`enonce.tex`) et un corrigé séparé (`corrige.tex`), ainsi que deux PDFs compilés. Les calculs exacts et la simulation Monte-Carlo sont vérifiés par `verifier_calculs.py`.

## Vérification

Depuis la racine du dépôt :

```sh
python3 content/devoirs/processus-stochastiques/verifier_calculs.py
latexmk -pdf -interaction=nonstopmode -halt-on-error -cd content/devoirs/processus-stochastiques/enonce.tex
latexmk -pdf -interaction=nonstopmode -halt-on-error -cd content/devoirs/processus-stochastiques/corrige.tex
```

La simulation emploie la graine NumPy `2026` et tolère les fluctuations Monte-Carlo autour des valeurs théoriques. Les segments qui relient les points d'une grille sont une interpolation, pas une trajectoire Brownienne exacte. Les conventions et démonstrations de référence figurent dans [le chapitre 01.23](../../mathematiques/processus-stochastiques-mouvement-brownien.md).

## Sources

- Encyclopedia of Mathematics, [Wiener process](https://encyclopediaofmath.org/wiki/Wiener_process).
- MIT OpenCourseWare, [18.445 Introduction to Stochastic Processes](https://ocw.mit.edu/courses/18-445-introduction-to-stochastic-processes-spring-2015/).

Ces références étayent les définitions de la chaîne et du Brownien; l'énoncé, les nombres et la correction sont originaux.
