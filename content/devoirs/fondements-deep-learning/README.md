# DM — Fondements des réseaux d’apprentissage

Le dossier contient un énoncé et un corrigé LaTeX séparés, deux PDFs compilés, ainsi qu’un vérificateur NumPy des calculs de propagation, de rétropropagation et d’interpolation ReLU.

## Vérification

Depuis la racine du dépôt :

```sh
python3 content/devoirs/fondements-deep-learning/verifier_calculs.py
latexmk -pdf -interaction=nonstopmode -halt-on-error -cd content/devoirs/fondements-deep-learning/enonce.tex
latexmk -pdf -interaction=nonstopmode -halt-on-error -cd content/devoirs/fondements-deep-learning/corrige.tex
```

L’énoncé vaut 20 points et ne contient pas les solutions. Le corrigé détaille les dimensions, l’approximation quadratique et les limites des théorèmes. Les références et hypothèses de cours figurent dans les chapitres 02.01 à 02.04; les questions, chiffres et corrigés de ce devoir sont originaux.

## Résultats de contrôle

Le réseau $2\to2\to1$ produit $z_1=(1,1)$, $\widehat y=1{,}5$ et une perte $0{,}125$. Les gradients vérifiés sont
\[
\nabla_{W_1}\mathcal L=\begin{bmatrix}1&-1\\-0{,}5&0{,}5\end{bmatrix},\qquad
\nabla_{W_2}\mathcal L=\begin{bmatrix}0{,}5&0{,}5\end{bmatrix},\qquad
\nabla_x\mathcal L=\begin{bmatrix}1{,}5\\1{,}5\end{bmatrix}.
\]
Pour l’interpolant de $x^2$ sur quatre intervalles de longueur $0{,}5$, le vérificateur retrouve les pentes $(-1{,}5,-0{,}5,0{,}5,1{,}5)$ et une erreur uniforme de $0{,}0625$ aux milieux des segments. Le script contrôle aussi les sorties de Leaky ReLU et de la GELU à l’origine.

Les PDFs finaux sont au format A4, deux pages chacun. Le sujet donne la durée, le barème sur 20, les hypothèses, les questions et l’indication que les solutions sont dans un document séparé; les réponses numériques détaillées n’apparaissent que dans le corrigé. Les vérifications portent sur ces valeurs ciblées et ne prétendent pas mesurer l’optimisation d’un réseau entraîné ni sa généralisation.
