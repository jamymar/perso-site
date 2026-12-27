# Revue indépendante — 02.02 « Du réseau au gradient »

## Verdict : ACCEPTÉ

Les dimensions, le passage avant, la perte et les gradients calculés sont corrects. Le retour des gradients vers les poids, biais et entrée applique bien la règle de chaîne, y compris l’addition des contributions pour une entrée réutilisée par deux neurones. Le SVG et l’intégration via le manifeste sont cohérents.

## Vérification des dimensions et calculs

Avec `x ∈ R²`, `W¹ ∈ R²ˣ²`, `b¹ ∈ R²`, `W² ∈ R¹ˣ²` et `b² ∈ R`, les formes sont compatibles. Le calcul avant donne
\[
W^{(1)}x=(-1,-2)^\top,\quad z^{(1)}=(1,1)^\top,\quad a^{(1)}=(1,1)^\top,
\]
\[
\widehat y=2-1+0{,}5=1{,}5,\qquad
\mathcal L=\tfrac12(1{,}5-1)^2=0{,}125.
\]
Comme les deux préactivations sont strictement positives, la dérivée de ReLU vaut 1 sans ambiguïté au coude :
\[
\delta^{(2)}=0{,}5,\quad
\nabla_{W^{(2)}}\mathcal L=(0{,}5,0{,}5),\quad
\nabla_{b^{(2)}}\mathcal L=0{,}5,
\]
\[
\delta^{(1)}=(1,-0{,}5)^\top,\quad
\nabla_{W^{(1)}}\mathcal L=
\begin{bmatrix}1&-1\\-0{,}5&0{,}5\end{bmatrix},\quad
\nabla_{b^{(1)}}\mathcal L=(1,-0{,}5)^\top,
\]
\[
\nabla_x\mathcal L=(W^{(1)})^\top\delta^{(1)}=(1{,}5,1{,}5)^\top.
\]
Les deux contributions de chemins sont bien additionnées : pour `x₁`, `1·1 + (−1)·(−0,5) = 1,5`; pour `x₂`, `2·1 + 1·(−0,5) = 1,5`.

J’ai recalculé les gradients par différences finies centrées avec `h=10⁻⁶`. Les erreurs maximales absolues sont d’environ `1,16×10⁻¹⁰` pour `x`, `6,30×10⁻¹¹` pour `W¹` et `b¹`, et `7,44×10⁻¹²` pour `W²` et `b²`.

## Graphe et figure

La formule locale `∇W L = δ aᵀ`, `∇a L = Wᵀδ` et l’accumulation des sensibilités sont correctes. Dans un graphe où un nœud est réutilisé plusieurs fois dans une même opération, `∂q/∂v` se lit comme la dérivée locale totale par rapport au nœud; la formule reste valide avec cette convention.

Le SVG est XML valide et a été rendu en PNG pour inspection. Les flèches du haut vont de l’entrée à la perte; celles du bas remontent de la perte vers l’entrée. Le nouvel encart montre deux branches dirigées vers le même nœud et étiquette explicitement le cumul `g₁ + g₂`. Les dimensions, libellés, couleurs et textes restent dans le cadre; la description accessible mentionne aussi la convergence.

## Intégration et références

- Le JSON est valide; l’identifiant du module, son chemin et ses `chapterIds` correspondent à l’entrée `content/courses/index.json`.
- Les deux chapitres `02-02-reseaux-multicouches` et `02-06-graphe-de-calcul-et-retropropagation` existent dans le catalogue. Le module fusionné reste cohérent avec ces identifiants.
- *Deep Learning*, chapitre 6, et la documentation PyTorch Autograd répondent `200`. Le DOI de Rumelhart, Hinton et Williams (1986) est valide; l’accès direct à Nature renvoie `503` dans cet environnement, tandis que Crossref répond `200` et confirme le titre, les auteurs et la date de l’article.
- Le correctif visuel de l’encart de convergence a été contrôlé; aucun changement n’a été apporté au module, au SVG ou à l’application pendant cette revue.
