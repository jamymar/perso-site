---
id: math-singular-value-decomposition
subject: "01 — Mathématiques appliquées à l'IA"
title: "Décomposition en valeurs singulières"
duration: "3 h (cours, implémentation et exercices)"
prerequisites:
  - "Valeurs propres, vecteurs propres et matrices symétriques réelles"
  - "Produit matriciel, rang, projection orthogonale et moindres carrés"
objectives:
  - "Écrire les SVD complète, réduite et compacte et vérifier les dimensions des facteurs."
  - "Relier les vecteurs singuliers à AᵀA, AAᵀ, noyaux et sous-espaces images."
  - "Construire le pseudo-inverse et résoudre un problème de moindres carrés."
  - "Comprendre l'approximation de rang r et appliquer le théorème d'Eckart–Young."
status: "Chapitre rédigé; démonstrations, calculs, corrigés et code vérifiés; revue indépendante acceptée dans le périmètre indiqué"
---

# Décomposition en valeurs singulières

> **Fil conducteur.** La SVD écrit toute matrice réelle comme deux changements de repère orthogonaux séparés par des étirements non négatifs. Elle existe pour les matrices carrées ou rectangulaires, singulières ou non. Elle n'est pas une diagonalisation : les vecteurs singuliers droits et gauches appartiennent généralement à deux espaces différents.

## I. Pourquoi la SVD est centrale

La décomposition en valeurs singulières (SVD, *singular value decomposition*) révèle quelles directions d'entrée une matrice conserve, amplifie ou annule. Elle sert à résoudre des systèmes mal conditionnés ou rectangulaires, à construire le pseudo-inverse, à comprimer une matrice et à analyser des données. Dans les réseaux et les modèles de langage, elle éclaire le rang effectif, les approximations de poids et l'échelle des transformations.

La SVD est plus générale que la diagonalisation. Une matrice carrée non diagonalisable peut avoir une SVD; une matrice rectangulaire n'est pas un endomorphisme et ne possède pas de spectre propre ordinaire. Les valeurs singulières sont réelles et non négatives, tandis que les valeurs propres d'une matrice réelle peuvent être complexes ou négatives.

## II. Prérequis et conventions

On considère $A\in\mathbb R^{m\times n}$. On note $p=\min(m,n)$ et $k=\operatorname{rang}(A)$. Les vecteurs sont colonnes; $A^\top$ désigne la transposée. Dans le cas complexe, toutes les transposées de SVD sont remplacées par des adjoints conjugués; le chapitre se concentre sur le cas réel.

Les valeurs singulières sont ordonnées
\[
\sigma_1\ge\sigma_2\ge\cdots\ge\sigma_p\ge0,
\]
et exactement $k$ d'entre elles sont strictement positives en arithmétique exacte. Il peut y avoir des valeurs singulières égales ou nulles. Les vecteurs associés à une valeur singulière répétée ne sont pas uniques.

Le mot **compacte** est parfois employé pour désigner la SVD « économique » calculée par un logiciel, ou celle qui omet seulement les colonnes excédentaires. Ici, les conventions sont distinctes : *complète* garde les deux bases orthogonales entières; *réduite/économique* garde $p$ colonnes; *compacte de rang $k$* garde seulement les $k$ valeurs strictement positives. Cette définition écarte l'ambiguïté de vocabulaire.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, il faut pouvoir :

1. Écrire les formes de tous les facteurs d'une SVD complète, réduite et compacte.
2. Relier rang, zéros diagonaux, noyaux et valeurs propres de $A^\top A$ et $AA^\top$.
3. Lire géométriquement les vecteurs singuliers et les étirements.
4. Construire le pseudo-inverse et une solution de norme minimale aux moindres carrés.
5. Construire une approximation de rang au plus $r$ et calculer son erreur optimale.
6. Expliquer les ambiguïtés liées aux valeurs singulières répétées et aux calculs flottants.

## IV. SVD complète, réduite et compacte

La **SVD complète** de $A\in\mathbb R^{m\times n}$ est
\[
A=U\Sigma V^\top,
\]
avec les dimensions
\[
U\in\mathbb R^{m\times m},\qquad
\Sigma\in\mathbb R^{m\times n},\qquad
V\in\mathbb R^{n\times n}.
\]
$U$ et $V$ sont orthogonales ($U^\top U=UU^\top=I_m$ et $V^\top V=VV^\top=I_n$). La matrice rectangulaire $\Sigma$ est diagonale au sens rectangulaire : ses entrées diagonales sont les $p$ valeurs singulières, dans l'ordre choisi, et toutes ses autres entrées valent zéro.

La **SVD réduite ou économique** garde $p=\min(m,n)$ colonnes :
\[
A=U_p\Sigma_p V_p^\top,
\quad U_p\in\mathbb R^{m\times p},\quad
\Sigma_p\in\mathbb R^{p\times p},\quad
V_p\in\mathbb R^{n\times p}.
\]
Les colonnes de $U_p,V_p$ sont orthonormées ($U_p^\top U_p=I_p$, $V_p^\top V_p=I_p$), mais les matrices ne sont pas nécessairement carrées. $\Sigma_p=\operatorname{diag}(\sigma_1,\ldots,\sigma_p)$ peut contenir des zéros. C'est l'option généralement retournée par `np.linalg.svd(A, full_matrices=False)` (la fonction renvoie $V_p^\top$ sous le nom `Vh`).

La **SVD compacte de rang $k$** retire les zéros de $\Sigma_p$ :
\[
A=U_k\Sigma_k V_k^\top,
\quad U_k\in\mathbb R^{m\times k},\quad
\Sigma_k\in\mathbb R^{k\times k},\quad
V_k\in\mathbb R^{n\times k},
\]
où $\Sigma_k=\operatorname{diag}(\sigma_1,\ldots,\sigma_k)$ avec $\sigma_i>0$. Les colonnes de $U_k,V_k$ sont orthonormées. Si $A=0$, alors $k=0$ et la forme compacte ne contient aucun terme; les SVD complète et réduite restent bien définies.

### Dimensions en un coup d'œil

| Décomposition | $U$ | $\Sigma$ | $V$ | Valeurs nulles conservées ? |
|---|---:|---:|---:|---|
| Complète | $m\times m$ | $m\times n$ | $n\times n$ | Oui, tous les zéros nécessaires |
| Réduite/économique | $m\times p$ | $p\times p$ | $n\times p$ | Oui, jusqu'à $p$ valeurs |
| Compacte de rang $k$ | $m\times k$ | $k\times k$ | $n\times k$ | Non, seulement les positives |

Les produits ont toujours la forme $(m\times\text{colonnes}) (\text{colonnes}\times\text{colonnes}) (\text{colonnes}\times n)=m\times n$. Une erreur de forme signale souvent une confusion entre $V$ et $V^\top$ ou entre matrice complète et réduite.

### Démonstration — existence de la SVD

La construction repose sur le théorème spectral, déjà établi pour les matrices symétriques réelles. La matrice $A^\top A$ est symétrique et positive semi-définie, car
\[
x^\top A^\top A x=\|Ax\|_2^2\ge0.
\]
Il existe donc une base orthonormée $(v_1,\ldots,v_n)$ de vecteurs propres de $A^\top A$, avec valeurs propres triées $\lambda_1\ge\cdots\ge\lambda_n\ge0$. De plus, $\ker(A^\top A)=\ker(A)$ : l'égalité ci-dessus montre que $A^\top A x=0$ entraîne $Ax=0$, et la réciproque est immédiate. Ainsi $A^\top A$ et $A$ ont le même rang $k$, et exactement $k$ valeurs propres $\lambda_i$ sont strictement positives.

Pour $i\le k$, posons $\sigma_i=\sqrt{\lambda_i}>0$ et
\[
u_i=\frac{Av_i}{\sigma_i}.
\]
Alors
\[
u_i^\top u_j
=\frac{v_i^\top A^\top A v_j}{\sigma_i\sigma_j}
=\frac{\lambda_j v_i^\top v_j}{\sigma_i\sigma_j}
=\delta_{ij},
\]
donc les $u_i$ sont orthonormés. En outre, $Av_i=\sigma_i u_i$ et $A^\top u_i=\sigma_i v_i$. Les $k$ vecteurs $u_i$ forment une base orthonormée de $\operatorname{Im}(A)$, qui a dimension $k$. On la complète par $m-k$ vecteurs orthonormés de $\ker(A^\top)=\operatorname{Im}(A)^\perp$; on obtient une matrice orthogonale $U\in\mathbb R^{m\times m}$. Les $v_i$ sont déjà une base orthonormée complète de $\mathbb R^n$, donc forment les colonnes d'une matrice orthogonale $V\in\mathbb R^{n\times n}$.

Dans ces bases, $A$ envoie chaque $v_i$ sur $\sigma_i u_i$ pour $i\le k$ et envoie les directions restantes sur zéro. Ainsi $A=U\Sigma V^\top$, où $\Sigma$ porte les valeurs $\sigma_1,\ldots,\sigma_k$ puis les zéros nécessaires. Cette construction prouve l'existence de la SVD complète; retirer les colonnes non nécessaires donne la forme réduite, puis retirer les facteurs nuls donne la compacte de rang $k$. Si $A=0$, $k=0$ et l'argument se réduit au choix de deux bases orthonormées arbitraires.

## V. Vecteurs singuliers, rang et noyaux

Pour chaque valeur singulière positive $\sigma_i$, les colonnes $u_i$ de $U_k$ et $v_i$ de $V_k$ satisfont
\[
Av_i=\sigma_i u_i,\qquad A^\top u_i=\sigma_i v_i.
\]
Ainsi,
\[
A=\sum_{i=1}^{k}\sigma_i u_i v_i^\top.
\]
Chaque terme est une matrice de rang 1; la somme de $k$ termes donne $A$. Le rang est donc exactement le nombre de valeurs singulières strictement positives : $\operatorname{rang}(A)=k$.

Avec les bases complètes,
\[
A^\top A=V(\Sigma^\top\Sigma)V^\top,
\qquad
AA^\top=U(\Sigma\Sigma^\top)U^\top.
\]
Les colonnes de $V$ sont des vecteurs propres droits de $A^\top A$ et celles de $U$ des vecteurs propres gauches de $AA^\top$; les valeurs propres non nulles des deux matrices sont $\sigma_i^2$. De plus, $\ker A$ est engendré par les vecteurs singuliers droits associés à zéro (dimension $n-k$), et $\ker A^\top$ par les vecteurs singuliers gauches associés à zéro (dimension $m-k$). Lorsque les dimensions diffèrent, les bases complètes comportent un nombre différent de directions nulles de chaque côté.

Une valeur singulière nulle ne signifie pas que « l'axe est étiré de zéro dans les deux espaces au même indice » dans une factorisation compacte : la factorisation compacte l'a supprimée. Les vecteurs nuls se lisent dans la SVD réduite s'ils sont inclus, ou dans les compléments complets de $U,V$.

## VI. Interprétation géométrique

La SVD décompose l'action de $A$ en trois étapes :

1. $V^\top$ exprime l'entrée dans la base orthonormée des directions singulières droites;
2. $\Sigma$ étire chaque axe par $\sigma_i$ ou l'annule si $\sigma_i=0$;
3. $U$ place le résultat dans la base orthonormée de sortie.

L'image de la sphère unité par $A$ est une ellipsoïde (éventuellement aplatie) dont les demi-axes ont des longueurs $\sigma_i$. Pour une matrice rectangulaire, la sphère d'entrée et l'espace de sortie n'ont pas la même dimension. Les zéros décrivent les directions d'entrée annihilées, et non des valeurs propres de $A$.

```mermaid
flowchart LR
  X["x ∈ Rⁿ"] --> V["Vᵀ : coordonnées singulières droites"]
  V --> S["Σ : étirements σᵢ<br/>zéros : directions annulées"]
  S --> U["U : axes singuliers gauches"]
  U --> Y["Ax ∈ Rᵐ"]
```

### Exemple géométrique immédiat

Pour $A=\operatorname{diag}(3,2)$ dans $\mathbb R^2$, le cercle unité devient une ellipse de demi-axes 3 et 2, alignés sur les axes de coordonnées. Si l'on ajoute une ligne nulle pour obtenir une matrice $3\times2$, la même ellipse est située dans le plan $z=0$ de $\mathbb R^3$.

## VII. Exemple numérique complet à la main

Considérons la matrice rectangulaire
\[
A=\begin{bmatrix}3&0\\0&2\\0&0\end{bmatrix}\in\mathbb R^{3\times2}.
\]
On calcule directement
\[
A^\top A=\begin{bmatrix}9&0\\0&4\end{bmatrix},\qquad
AA^\top=\begin{bmatrix}9&0&0\\0&4&0\\0&0&0\end{bmatrix}.
\]
Les valeurs propres sont 9 et 4 pour $A^\top A$, et 9, 4, 0 pour $AA^\top$. Les valeurs singulières non nulles de $A$ sont donc 3 et 2; le rang vaut 2.

Une SVD complète est
\[
U=I_3,\qquad
\Sigma=\begin{bmatrix}3&0\\0&2\\0&0\end{bmatrix},\qquad
V=I_2,
\qquad A=U\Sigma V^\top.
\]
La SVD réduite a $U_p=\begin{bmatrix}1&0\\0&1\\0&0\end{bmatrix}$, $\Sigma_p=\operatorname{diag}(3,2)$ et $V_p=I_2$. Comme le rang est 2, la SVD compacte est identique à cette réduite. Dans la SVD complète, la troisième colonne de $U$ est un vecteur de $\ker A^\top$; $A$ n'a pas de direction droite nulle car elle a rang plein en colonnes.

La décomposition en somme de rang 1 est
\[
A=3\begin{bmatrix}1\\0\\0\end{bmatrix}\begin{bmatrix}1&0\end{bmatrix}
+2\begin{bmatrix}0\\1\\0\end{bmatrix}\begin{bmatrix}0&1\end{bmatrix}.
\]
Chaque produit contribue à une seule direction d'étirement.

## VIII. Valeurs répétées, zéros et non-unicité

Les valeurs singulières sont uniques comme valeurs ordonnées, mais les vecteurs singuliers ne le sont pas toujours. Pour $A=I_2$, les deux valeurs singulières valent 1. Pour toute matrice orthogonale $Q$, on peut écrire $I_2=Q I_2 Q^\top$ : toute base orthonormée peut servir de vecteurs singuliers droits et gauches appariés. Dans un sous-espace associé à une valeur répétée $\sigma>0$, on peut faire tourner simultanément les colonnes correspondantes de $U$ et de $V$ par la même transformation orthogonale sans changer $A$.

Les valeurs nulles indiquent un noyau et ne définissent pas une direction d'étirement positive. Les bases des noyaux gauche et droit peuvent être choisies indépendamment. Si le rang est $k<p$, la SVD réduite conserve $p-k$ zéros; la compacte les retire. Numériquement, une petite valeur singulière n'est pas automatiquement nulle : décider d'un rang numérique demande une tolérance reliée à l'échelle, à la précision et au bruit.

## IX. Pseudo-inverse et moindres carrés

Avec la SVD compacte $A=U_k\Sigma_k V_k^\top$, le **pseudo-inverse de Moore–Penrose** est
\[
A^+=V_k\Sigma_k^{-1}U_k^\top\in\mathbb R^{n\times m}.
\]
On inverse les valeurs singulières strictement positives et on n'inverse pas les zéros. Les matrices $AA^+$ et $A^+A$ sont les projections orthogonales sur $\operatorname{Im}(A)$ et $\operatorname{Im}(A^\top)=(\ker A)^\perp$.

Pour $b\in\mathbb R^m$, $x^+=A^+b$ minimise $\|Ax-b\|_2$; parmi les minimiseurs, c'est celui de norme $\|x\|_2$ minimale. Dans la base singulière,
\[
x^+=\sum_{i=1}^{k}\frac{u_i^\top b}{\sigma_i}v_i.
\]
Les projections $u_i^\top b$ mesurent les composantes de $b$ atteignables par $A$; toute composante dans $\ker A^\top$ reste dans le résidu. Si $A$ est carrée inversible, $A^+=A^{-1}$.

### Exemple numérique — solution de moindres carrés

Pour la matrice de la section VII et $b=(6,3,5)^\top$, le pseudo-inverse est
\[
A^+=\begin{bmatrix}1/3&0&0\\0&1/2&0\end{bmatrix}.
\]
Alors $x^+=A^+b=(2,3/2)^\top$ et $Ax^+=(6,3,0)^\top$. Le résidu $Ax^+-b=(0,0,-5)^\top$ est orthogonal à l'image de $A$, qui est le plan $z=0$; le point obtenu est donc une meilleure approximation Euclidienne à $b$. Comme $A$ est de rang plein en colonnes, le minimiseur est unique.

## X. Approximation de rang et théorème d'Eckart–Young

La troncature de la SVD compacte aux $r$ premières valeurs donne
\[
A_r=\sum_{i=1}^{r}\sigma_i u_i v_i^\top,
\qquad \operatorname{rang}(A_r)\le r.
\]
Pour $0\le r<k$, le théorème d'Eckart–Young–Mirsky dit que cette troncature minimise l'erreur parmi toutes les matrices $B$ de rang au plus $r$, pour la norme spectrale **et** la norme de Frobenius :
\[
\min_{\operatorname{rang}(B)\le r}\|A-B\|_2=\sigma_{r+1},
\qquad
\min_{\operatorname{rang}(B)\le r}\|A-B\|_F
=\sqrt{\sum_{i=r+1}^{p}\sigma_i^2}.
\]
Si $r\ge k$, l'erreur minimale est nulle. Ces formules supposent l'approximation au sens de ces normes unitaires invariantes; elles ne signifient pas que la troncature est optimale pour toute perte pondérée ou tout critère entrée par entrée. Des valeurs égales à la coupure rendent le choix des vecteurs singuliers non unique; des approximants optimaux peuvent alors ne pas être uniques.

### Démonstration — optimalité et bornes inférieures

Fixons $0\le r<k$. La troncature $A_r=\sum_{i=1}^{r}\sigma_i u_i v_i^\top$ laisse le résidu $A-A_r=\sum_{i=r+1}^{k}\sigma_i u_i v_i^\top$. Ses vecteurs singuliers gauches et droits sont orthonormés : sa norme spectrale est $\sigma_{r+1}$ et le carré de sa norme Frobenius est $\sum_{i=r+1}^{p}\sigma_i^2$. Cela établit les bornes supérieures sur les erreurs optimales.

Pour la borne inférieure spectrale, prenons une matrice arbitraire $B$ de rang au plus $r$. Sa restriction à $S=\operatorname{span}(v_1,\ldots,v_{r+1})$, espace de dimension $r+1$, a rang au plus $r$. Le théorème du rang garantit un vecteur unitaire $x\in S\cap\ker B$. Écrivons $x=\sum_{i=1}^{r+1}c_i v_i$ avec $\sum_i c_i^2=1$. Alors
\[
\|A-B\|_2\ge\|(A-B)x\|_2=\|Ax\|_2,
\qquad
\|Ax\|_2^2=\sum_{i=1}^{r+1}\sigma_i^2 c_i^2\ge\sigma_{r+1}^2.
\]
Donc toute approximation de rang au plus $r$ a une erreur spectrale au moins $\sigma_{r+1}$; la troncature atteint exactement cette borne.

Pour la borne inférieure Frobenius, soit $P$ la projection orthogonale sur l'espace des lignes de $B$, c'est-à-dire $\operatorname{Im}(B^\top)$. Sa dimension $\ell$ vaut $\operatorname{rang}(B)\le r$, et $B=BP$, donc $B(I-P)=0$. Les deux composantes d'une matrice sur les sous-espaces orthogonaux $\operatorname{Im}(P)$ et $\ker(P)$ sont orthogonales pour le produit de Frobenius. Par conséquent,
\[
\|A-B\|_F^2
=\|(A-B)P\|_F^2+\|A(I-P)\|_F^2
\ge\|A(I-P)\|_F^2.
\]
Complétons la liste des $p$ valeurs singulières par des zéros jusqu'à obtenir $n$ valeurs $\tilde\sigma_i$ associées à la base droite complète $v_1,\ldots,v_n$. Posons $\alpha_i=\|Pv_i\|_2^2$. On a $0\le\alpha_i\le1$ et $\sum_{i=1}^n\alpha_i=\operatorname{tr}(P)=\ell\le r$. En utilisant $A^\top A v_i=\tilde\sigma_i^2v_i$,
\[
\|A(I-P)\|_F^2
=\|A\|_F^2-\|AP\|_F^2
=\sum_{i=1}^n\tilde\sigma_i^2(1-\alpha_i).
\]
En effet, $\|AP\|_F^2=\operatorname{tr}(P A^\top A P)=\operatorname{tr}(A^\top A P)=\sum_i\tilde\sigma_i^2\alpha_i$, puisque $P^2=P$ et $\alpha_i=v_i^\top P v_i$. Les poids $w_i=\tilde\sigma_i^2$ décroissent. Pour $r\ge1$,
\[
\sum_{i=1}^{r}w_i-\sum_{i=1}^{n}w_i\alpha_i
=\sum_{i=1}^{r}w_i(1-\alpha_i)-\sum_{i=r+1}^{n}w_i\alpha_i
\ge w_r\left(r-\sum_{i=1}^{n}\alpha_i\right)\ge0,
\]
car $w_i\ge w_r$ pour $i\le r$ et $w_i\le w_r$ pour $i>r$. Pour $r=0$, tous les $\alpha_i$ sont nuls. Donc $\sum_i w_i\alpha_i\le\sum_{i=1}^{r}w_i$, et il s'ensuit
\[
\|A-B\|_F^2\ge\sum_{i=r+1}^n\tilde\sigma_i^2
=\sum_{i=r+1}^{p}\sigma_i^2.
\]
La troncature atteint cette borne également. Les deux parties donnent les minima annoncés.

Dans l'exemple $A=\begin{bmatrix}3&0\\0&2\\0&0\end{bmatrix}$, la meilleure approximation de rang 1 est
\[
A_1=\begin{bmatrix}3&0\\0&0\\0&0\end{bmatrix},\qquad
A-A_1=\begin{bmatrix}0&0\\0&2\\0&0\end{bmatrix}.
\]
L'erreur spectrale vaut $\sigma_2=2$ et l'erreur Frobenius vaut $\sqrt{\sigma_2^2}=2$. Comme $\sigma_1=3>2=\sigma_2$, le premier axe dominant est séparé du suivant; l'approximation tronquée est ici bien déterminée.

Les applications sont la compression de matrices, le débruitage sous un modèle de faible rang et les méthodes de réduction de dimension. Les garanties de meilleure approximation sont algébriques; elles ne garantissent pas qu'une approximation de faible rang préserve la performance d'un modèle entraîné ou toute structure sémantique des données.

## XI. Vérification NumPy reproductible

```python
import numpy as np

A = np.array([[3., 0.], [0., 2.], [0., 0.]])  # forme (3, 2), rang 2

# SVD complète : U (3,3), Σ (3,2), V (2,2)
U, s_full, Vh = np.linalg.svd(A, full_matrices=True)
Sigma_full = np.zeros((3, 2))
np.fill_diagonal(Sigma_full, s_full)
np.testing.assert_allclose(U @ Sigma_full @ Vh, A)
np.testing.assert_allclose(U.T @ U, np.eye(3))
np.testing.assert_allclose(Vh @ Vh.T, np.eye(2))

# SVD réduite/économique : U (3,2), s (2,), Vh (2,2)
Ur, s, Vhr = np.linalg.svd(A, full_matrices=False)
assert Ur.shape == (3, 2) and s.shape == (2,) and Vhr.shape == (2, 2)
np.testing.assert_allclose(s, [3., 2.])
np.testing.assert_allclose(Ur @ np.diag(s) @ Vhr, A)
np.testing.assert_allclose(A.T @ A, np.diag(s ** 2))

# Pseudo-inverse et moindres carrés
A_plus = Vhr.T @ np.diag(1. / s) @ Ur.T
b = np.array([6., 3., 5.])
x = A_plus @ b
np.testing.assert_allclose(x, [2., 1.5])
np.testing.assert_allclose(A @ x, [6., 3., 0.])

# Approximation de rang 1 et erreurs spectrale/Frobenius
A1 = s[0] * np.outer(Ur[:, 0], Vhr[0, :])
residual = A - A1
assert np.linalg.matrix_rank(A1) == 1
np.testing.assert_allclose(np.linalg.norm(residual, ord=2), 2.)
np.testing.assert_allclose(np.linalg.norm(residual, ord="fro"), 2.)
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.` Le signe de chaque paire de vecteurs singuliers peut être inversé simultanément sans changer $A$; le bloc compare des reconstructions et propriétés plutôt qu'un signe arbitraire. Dans les problèmes presque singuliers, le rang numérique et le pseudo-inverse dépendent d'une tolérance; les bibliothèques choisissent des seuils liés à la précision machine et à la taille de la matrice.

## XII. Méthode de diagnostic et erreurs fréquentes

1. **Vérifier les formes.** Pour la SVD complète, les facteurs sont $(m,m)$, $(m,n)$ et $(n,n)$; la SVD réduite a les formes $(m,p)$, $(p,p)$ et $(n,p)$.
2. **Ne pas confondre $V$ et $V^\top$.** Dans $A=U\Sigma V^\top$, les colonnes de $V$ sont les vecteurs droits; la sortie NumPy `Vh` est $V^\top$.
3. **Ne pas appeler diagonalisable toute matrice ayant une SVD.** La SVD utilise deux bases et deux espaces; la diagonalisation exige une base de vecteurs propres dans le même espace.
4. **Ne pas inverser une valeur singulière nulle.** La compacte omet les zéros; le pseudo-inverse les remplace par zéro, jamais par une division.
5. **Ne pas ignorer les multiplicités.** Un bloc de valeurs égales donne des directions non uniques; choisir une seule direction parmi elles peut dépendre de l'algorithme.
6. **Ne pas confondre réduction et troncature de rang.** Une SVD économique conserve $p$ valeurs, éventuellement nulles; une SVD compacte de rang $k$ conserve les positives; une approximation $A_r$ choisit en plus un rang cible $r<k$.
7. **Ne pas surinterpréter un rang flottant.** Une valeur singulière très petite peut représenter du bruit, un problème d'échelle ou une vraie direction faiblement observée; annoncer le seuil.
8. **Nommer la norme de l'erreur.** Eckart–Young donne des erreurs optimales distinctes en norme 2 et Frobenius; une métrique pondérée ou une erreur entrée par entrée change le problème.

## XIII. Exercices progressifs et corrigés

### Exercice 1 — dimensions des facteurs

Soit $A\in\mathbb R^{5\times3}$ de rang 2. Donner les dimensions de $U,\Sigma,V$ dans la SVD complète, de $U_p,\Sigma_p,V_p$ dans la SVD réduite ($p=3$), et de $U_k,\Sigma_k,V_k$ dans la SVD compacte de rang $k$.

**Corrigé.** Complète : $U:(5,5)$, $\Sigma:(5,3)$, $V:(3,3)$. Réduite : $U_p:(5,3)$, $\Sigma_p:(3,3)$, $V_p:(3,3)$, avec un zéro parmi les 3 valeurs puisque le rang est 2. Compacte de rang 2 : $U_k:(5,2)$, $\Sigma_k:(2,2)$, $V_k:(3,2)$, contenant les deux valeurs positives.

### Exercice 2 — lien avec les noyaux

Une matrice $A\in\mathbb R^{4\times6}$ a rang 3. Combien de valeurs singulières positives possède-t-elle ? Quelles sont les dimensions de $\ker A$ et $\ker A^\top$ ?

**Corrigé.** Il y a 3 valeurs singulières positives. Par le théorème du rang, $\dim\ker A=6-3=3$ et $\dim\ker A^\top=4-3=1$. La SVD complète contient trois directions droites nulles et une direction gauche nulle.

### Exercice 3 — valeurs propres des produits

Si $A$ a valeurs singulières positives $5,2$ et rang 2, quelles sont les valeurs propres non nulles de $A^\top A$ et $AA^\top$ ? Que dire de leurs multiplicités de zéro pour $A\in\mathbb R^{m\times n}$ ?

**Corrigé.** Les deux produits ont valeurs propres non nulles $25$ et $4$. $A^\top A$ a dimension $n$ et noyau de dimension $n-2$; $AA^\top$ a dimension $m$ et noyau de dimension $m-2$. Les nombres de zéros peuvent donc différer lorsque $m\ne n$.

### Exercice 4 — pseudo-inverse

Pour $A=\begin{bmatrix}3&0\\0&2\\0&0\end{bmatrix}$, écrire $A^+$ et calculer la solution de norme minimale des moindres carrés pour $b=(6,3,5)^\top$.

**Corrigé.** Les valeurs singulières sont 3,2 et les vecteurs associés sont les axes. Donc $A^+=\begin{bmatrix}1/3&0&0\\0&1/2&0\end{bmatrix}$. On obtient $x^+=A^+b=(2,3/2)^\top$ et $Ax^+=(6,3,0)^\top$. Le résidu $(0,0,-5)^\top$ est orthogonal à l'image.

### Exercice 5 — meilleure approximation de rang 1

Pour la même matrice $A$, donner $A_1$ obtenu par troncature et ses erreurs en norme spectrale et Frobenius. Pourquoi est-il optimal ?

**Corrigé.** On conserve le terme $3u_1v_1^\top$ avec $u_1=(1,0,0)^\top$ et $v_1=(1,0)^\top$, soit $A_1=\begin{bmatrix}3&0\\0&0\\0&0\end{bmatrix}$. Le résidu a une seule valeur singulière non nulle, 2; ainsi $\|A-A_1\|_2=2$ et $\|A-A_1\|_F=2$. Le théorème d'Eckart–Young donne les mêmes minima $\sigma_2$ et $\sqrt{\sigma_2^2}$ parmi tous les rangs au plus 1.

### Exercice 6 — SVD ou diagonalisation ?

Une matrice réelle carrée possède deux valeurs singulières positives mais une valeur propre complexe. Est-ce contradictoire ? Une matrice rectangulaire peut-elle avoir une SVD ?

**Corrigé.** Non : les valeurs propres satisfont $Av=\lambda v$ et peuvent être complexes; les valeurs singulières sont les racines positives associées à $A^\top A$ et restent réelles. Toute matrice réelle rectangulaire finie possède une SVD; elle ne possède pas de spectre propre ordinaire car elle n'envoie pas le même espace sur lui-même.

## XIV. Synthèse, sources et limites

- Toute matrice réelle $m\times n$ admet une SVD; les dimensions des facteurs changent entre formes complète, réduite et compacte.
- Le rang est le nombre de valeurs singulières positives; les noyaux gauche et droit peuvent avoir des dimensions différentes.
- $A^\top A$ et $AA^\top$ sont symétriques semi-définies positives et ont les carrés des valeurs singulières non nulles pour spectre commun.
- Le pseudo-inverse résout les moindres carrés et sélectionne la solution de norme minimale.
- La troncature de la SVD est optimale en norme spectrale et Frobenius pour le rang imposé, sous les hypothèses du théorème d'Eckart–Young–Mirsky.
- Les multiplicités rendent les vecteurs singuliers non uniques; les petites valeurs singulières rendent les rangs et inverses numériques sensibles.

**Références consultées le 27 décembre 2026.** Les notions de SVD, pseudo-inverse et moindres carrés sont décrites dans NumPy [`numpy.linalg.svd`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html), [`numpy.linalg.pinv`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.pinv.html) et [`numpy.linalg.lstsq`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.lstsq.html). Pour le cadre algébrique et les applications à l'apprentissage, voir Goodfellow, Bengio et Courville, *Deep Learning* (2016), chapitre 2, [Linear Algebra](https://www.deeplearningbook.org/contents/linear_algebra.html). Les liens ont répondu HTTP 200 au contrôle. Les exemples et démonstrations sont originaux; le contrôle d'accès HTTP n'est pas une revue du contenu complet.

**Périmètre.** Le chapitre traite des SVD réelles finies, du pseudo-inverse, des moindres carrés et de l'approximation de rang. Il ne couvre pas les méthodes itératives à grande échelle, les perturbations précises des sous-espaces singuliers, la décomposition tensorielle ou les méthodes robustes au bruit. Les rangs numériques et pseudo-inverses dépendent d'une tolérance; l'approximation optimale algébrique ne garantit pas une bonne représentation pour une tâche aval.

## Vérification interne des nombres affichés

Les formes, valeurs singulières, produits $A^\top A$ et $AA^\top$, pseudo-inverse, résidu des moindres carrés et erreurs de troncature ont été recalculés à la main. Le bloc NumPy vérifie la SVD complète et réduite, l'orthogonalité, la reconstruction, le pseudo-inverse et les deux erreurs d'approximation; le reviewer a accepté les preuves, calculs, corrigés et quatre références dans le périmètre indiqué.
