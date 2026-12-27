---
id: math-vector-spaces-linear-maps
subject: "01 — Mathématiques appliquées à l'IA"
title: "Espaces vectoriels et transformations linéaires"
duration: "2 h 30 (cours, démonstrations et exercices)"
prerequisites:
  - "Vecteurs, systèmes linéaires et opérations sur les matrices"
  - "Sommes, produits scalaires et fonctions de plusieurs variables"
objectives:
  - "Reconnaître un espace vectoriel et caractériser un sous-espace."
  - "Construire une base et utiliser la dimension sans la confondre avec une représentation."
  - "Caractériser une application linéaire par son noyau, son image et son rang."
  - "Construire la matrice d'une application dans des bases fixées et expliquer son changement de base."
status: "Chapitre rédigé; calculs, corrigés et code vérifiés; revue indépendante acceptée dans le périmètre indiqué"
---

# Espaces vectoriels et transformations linéaires

> **Fil conducteur.** Un espace vectoriel décrit les objets que l'on peut additionner et multiplier par des scalaires. Une application linéaire respecte ces opérations. Les vecteurs et les applications sont les objets mathématiques; une liste de coordonnées et une matrice sont leurs représentations après le choix de bases.

## I. Pourquoi ces notions reviennent en IA

Les entrées, activations et paramètres d'un modèle sont souvent représentés par des vecteurs ou des matrices. Une couche dense sans biais applique une transformation linéaire; une couche avec biais applique une transformation affine. Les embeddings, les projections et les changements de coordonnées se comprennent comme des applications entre espaces vectoriels. Le noyau décrit les directions invisibles pour une application, et l'image les sorties atteignables.

Ces notions évitent plusieurs confusions fréquentes : une même transformation peut avoir des matrices différentes dans des bases différentes; un tableau de nombres n'est pas à lui seul la signification de ses axes; un biais non nul rompt la linéarité. Elles fournissent aussi un vocabulaire précis pour étudier dimensions, identifiabilité et compressions de représentation.

## II. Prérequis et conventions

Le corps des scalaires est $\mathbb R$, sauf mention contraire. Un vecteur est un élément d'un espace vectoriel, tandis que ses coordonnées sont un $n$-uplet de réels obtenu relativement à une base ordonnée. Les exemples sont de dimension finie, situation usuelle dans les calculs numériques. Les résultats d'algèbre linéaire abstraite s'étendent en partie aux dimensions infinies, mais il faut alors préciser des notions supplémentaires comme la continuité et la topologie.

Un espace vectoriel $V$ possède une addition $u+v$ et une multiplication par un scalaire $\lambda u$ qui satisfont les axiomes usuels : associativité et commutativité de l'addition, vecteur nul, opposé, distributivité, compatibilité du produit des scalaires et $1u=u$. Les exemples de départ sont $\mathbb R^n$ avec ses opérations coordonnées par coordonnées, les matrices de taille fixée et les polynômes de degré au plus $d$.

## III. Objectifs pédagogiques

À la fin du chapitre, il faut pouvoir :

1. Vérifier si un ensemble de vecteurs forme un espace ou un sous-espace.
2. Relier base, coordonnées et dimension en dimension finie.
3. Vérifier la linéarité d'une fonction et distinguer une fonction affine.
4. Calculer noyau, image, rang et appliquer le théorème du rang.
5. Construire et transformer la matrice d'une application dans des bases annoncées.
6. Traduire ces idées en vérifications NumPy élémentaires.

## IV. Sous-espaces : garder les mêmes opérations

Un sous-ensemble $U\subseteq V$ est un sous-espace vectoriel si, avec les opérations héritées de $V$, il est lui-même un espace vectoriel. Dans la pratique, on vérifie le critère équivalent :

- $0\in U$;
- pour tous $u,v\in U$ et $a,b\in\mathbb R$, on a $au+bv\in U$.

Le deuxième point regroupe fermeture par addition et par multiplication scalaire. Un ensemble défini par des équations linéaires homogènes est un sous-espace : par exemple $U=\{(x,y)\in\mathbb R^2:y=2x\}$ est le noyau de la fonction linéaire $(x,y)\mapsto y-2x$. En revanche, la droite $y=2x+1$ ne contient pas l'origine et n'est pas un sous-espace; c'est un sous-ensemble affine.

### Exemple numérique — paramétrer une droite

Si $(x,y)\in U$, alors $y=2x$. En posant $t=x$,
\[
(x,y)=(t,2t)=t(1,2).
\]
Ainsi $U=\operatorname{span}\{(1,2)\}$, l'ensemble des multiples du vecteur $(1,2)$. Le vecteur n'est pas nul; il forme donc une base de $U$, et $\dim U=1$. La droite passe par l'origine, contrairement à $y=2x+1$.

Le **sous-espace engendré** par $v_1,\ldots,v_k$ est
\[
\operatorname{span}(v_1,\ldots,v_k)
=\left\{\sum_{j=1}^k a_jv_j:a_j\in\mathbb R\right\}.
\]
C'est le plus petit sous-espace contenant les vecteurs. L'union de deux sous-espaces n'est généralement pas un sous-espace : dans $\mathbb R^2$, les deux axes ont chacun une direction, mais leur union ne contient pas $(1,1)$, qui est la somme $(1,0)+(0,1)$.

## V. Indépendance, base et dimension

La famille $(v_1,\ldots,v_k)$ est **linéairement indépendante** si
\[
a_1v_1+\cdots+a_kv_k=0
\quad\Longrightarrow\quad a_1=\cdots=a_k=0.
\]
Sinon, elle est dépendante : au moins un vecteur est combinaison des autres. Une **base** de $V$ est une famille à la fois indépendante et génératrice. Chaque $x\in V$ s'écrit alors de manière unique comme $x=\sum_j c_jv_j$; le tuple $(c_j)$ est le vecteur de coordonnées de $x$ dans cette base ordonnée.

En dimension finie, toutes les bases d'un même espace ont le même nombre d'éléments; ce nombre est sa **dimension**. La dimension appartient à l'espace, pas à une représentation particulière. Par exemple, $\mathbb R^2$ a dimension 2 dans la base canonique $((1,0),(0,1))$ comme dans la base $((1,1),(1,-1))$. L'espace nul $\{0\}$ a pour base la famille vide et dimension 0.

### Exemple — changer les coordonnées, pas le vecteur

Fixons la base $\mathcal B=((1,1),(1,-1))$. La matrice dont les colonnes sont les vecteurs de la base dans les coordonnées canoniques est
\[
P=\begin{bmatrix}1&1\\1&-1\end{bmatrix},\qquad \det(P)=-2\ne0.
\]
Les colonnes sont donc indépendantes et forment une base de $\mathbb R^2$. Pour $x=(3,1)$, résoudre
\[
P\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}3\\1\end{bmatrix}
\]
donne $a=2,b=1$, donc $[x]_{\mathcal B}=(2,1)$ alors que $[x]_{\mathrm{can}}=(3,1)$. Le vecteur géométrique n'a pas changé; seule sa liste de coordonnées a changé.

Dans $\mathbb R^n$, une famille de $n$ vecteurs est une base exactement lorsque la matrice qui les a pour colonnes est inversible. Pour une famille de taille différente de $n$, on examine indépendance et génération séparément; le seul nombre de vecteurs ne suffit pas à conclure.

## VI. Applications linéaires

Une fonction $T:V\to W$ est **linéaire** si, pour tous $u,v\in V$ et $a,b\in\mathbb R$,
\[
T(au+bv)=aT(u)+bT(v).
\]
De façon équivalente, elle préserve l'addition et la multiplication scalaire séparément. En particulier, $T(0)=0$ et $T(-v)=-T(v)$. Les projections linéaires, rotations autour de l'origine, dérivations de polynômes et produits par une matrice sont des exemples.

Une fonction $F(x)=Ax+c$ est **affine**. Si $c\ne0$, elle n'est pas linéaire car $F(0)=c\ne0$. Les couches usuelles `x @ W + b` sont donc affines en leur entrée avant l'application d'une activation. On peut les représenter comme linéaires en dimension augmentée : $F(x)=Ax+c$ s'écrit
\[
\begin{bmatrix}A&c\end{bmatrix}
\begin{bmatrix}x\\1\end{bmatrix}.
\]
Cela ne rend pas la fonction $x\mapsto Ax+c$ linéaire sur le domaine initial $\mathbb R^n$; le point supplémentaire fixé à 1 change l'espace représenté.

### Une application est déterminée par l'image d'une base

Soit $(v_1,\ldots,v_n)$ une base de $V$. Pour tout $x=\sum_jx_jv_j$, la linéarité impose
\[
T(x)=\sum_{j=1}^n x_jT(v_j).
\]
Ainsi, connaître les images des vecteurs de base détermine entièrement $T$. Réciproquement, choisir librement $w_j\in W$ pour chaque $v_j$ définit une unique application linéaire en posant $T(\sum_jx_jv_j)=\sum_jx_jw_j$. L'unicité des coordonnées assure que la définition ne dépend pas d'une écriture ambiguë.

## VII. Noyau, image, rang et théorème du rang

Le **noyau** et l'**image** d'une application linéaire $T:V\to W$ sont
\[
\ker T=\{x\in V:T(x)=0\},\qquad
\operatorname{Im}T=\{T(x):x\in V\}\subseteq W.
\]
Ils sont des sous-espaces : pour le noyau, si $T(u)=T(v)=0$, alors $T(au+bv)=0$; pour l'image, $aT(u)+bT(v)=T(au+bv)$ est encore image d'un vecteur. Le noyau vit dans le domaine, l'image dans le codomaine — deux espaces qu'il faut nommer avant de les comparer.

Le **rang** de $T$ est $\dim(\operatorname{Im}T)$. Pour un domaine de dimension finie,
\[
\boxed{\dim V=\dim(\ker T)+\dim(\operatorname{Im}T)}
\]
est le théorème du rang (ou théorème noyau-image).

### Démonstration du théorème du rang

Choisissons une base $(k_1,\ldots,k_r)$ de $\ker T$ et complétons-la en une base $(k_1,\ldots,k_r,u_1,\ldots,u_s)$ de $V$. Les vecteurs $T(u_1),\ldots,T(u_s)$ engendrent l'image : pour tout $x=\sum a_ik_i+\sum b_ju_j$, on a $T(x)=\sum b_jT(u_j)$. Ils sont également indépendants. En effet, si $\sum b_jT(u_j)=0$, alors $\sum b_ju_j\in\ker T=\operatorname{span}(k_1,\ldots,k_r)$; l'indépendance de la base complète force $b_1=\cdots=b_s=0$. Ils forment donc une base de l'image. Par conséquent $\dim V=r+s=\dim\ker T+\dim\operatorname{Im}T$.

### Exemple numérique — application surjective de $\mathbb R^3$ vers $\mathbb R^2$

Définissons
\[
T(x,y,z)=(x+y,\ y+z),\qquad
A=\begin{bmatrix}1&1&0\\0&1&1\end{bmatrix}.
\]
Le système $T(x,y,z)=0$ donne $x+y=0$ et $y+z=0$, donc $(x,y,z)=t(-1,1,-1)$. Ainsi
\[
\ker T=\operatorname{span}\{(-1,1,-1)\},\qquad \dim\ker T=1.
\]
Les colonnes de $A$ sont $(1,0)$, $(1,1)$ et $(0,1)$. Les première et troisième forment la base canonique de $\mathbb R^2$; elles engendrent le codomaine. Donc $\operatorname{Im}T=\mathbb R^2$, $\operatorname{rang}(T)=2$ et $3=1+2$. Chaque sortie $(a,b)$ est atteignable, par exemple avec l'entrée $(a,0,b)$.

Une application injective a un noyau réduit à $\{0\}$. Une application surjective a une image égale au codomaine. Si $V,W$ sont de même dimension finie, ces deux conditions sont équivalentes et équivalent à l'inversibilité. En dimensions différentes, injectivité et surjectivité sont distinctes : $T:\mathbb R^3\to\mathbb R^2$ de l'exemple est surjective, mais ne peut pas être injective.

## VIII. Matrice d'une application dans des bases fixées

Soient $\mathcal U=(u_1,\ldots,u_n)$ une base du domaine $V$ et $\mathcal W=(w_1,\ldots,w_m)$ une base du codomaine $W$. La matrice $[T]_{\mathcal W\leftarrow\mathcal U}$ a pour $j$-ième colonne les coordonnées de $T(u_j)$ dans $\mathcal W$. Si $x$ a coordonnées $[x]_{\mathcal U}$, alors
\[
[T(x)]_{\mathcal W}=[T]_{\mathcal W\leftarrow\mathcal U}[x]_{\mathcal U}.
\]
Sa forme est $(m,n)$ : nombre de coordonnées de sortie par nombre de coordonnées d'entrée. Avec les bases canoniques, c'est la matrice souvent nommée simplement $A$ dans $T(x)=Ax$.

**Pourquoi les colonnes sont les images des vecteurs de base.** Si $[x]_{\mathcal U}=(x_1,\ldots,x_n)$, alors $x=\sum_jx_ju_j$. Par linéarité $T(x)=\sum_jx_jT(u_j)$. En coordonnées de $\mathcal W$, cette combinaison est précisément le produit de la matrice formée des colonnes $[T(u_j)]_{\mathcal W}$ par le vecteur $(x_j)$. Cela démontre la formule de représentation.

La transformation $T$ ne dépend pas des bases choisies. Sa matrice, elle, en dépend. Supposons que $\mathcal U'$ soit une autre base du domaine et $\mathcal W'$ une autre base du codomaine. Soient $P$ et $Q$ les matrices de changement de coordonnées définies par
\[
[x]_{\mathcal U}=P[x]_{\mathcal U'},\qquad
[y]_{\mathcal W}=Q[y]_{\mathcal W'}.
\]
Alors
\[
[T]_{\mathcal W'\leftarrow\mathcal U'}=Q^{-1}[T]_{\mathcal W\leftarrow\mathcal U}P.
\]
Pour un endomorphisme avec le même changement de base des deux côtés, cela devient $A'=P^{-1}AP$. Cette formule est une conjugaison, pas une égalité générale de matrices.

### Exemple — même application, deux matrices

Sur $\mathbb R^2$, prenons $T(x,y)=(2x,y)$. Dans la base canonique, $A=\begin{bmatrix}2&0\\0&1\end{bmatrix}$. Avec la base $\mathcal B=((1,1),(1,-1))$, la matrice de passage de coordonnées est $P=\begin{bmatrix}1&1\\1&-1\end{bmatrix}$. On obtient
\[
A_{\mathcal B}=P^{-1}AP=
\begin{bmatrix}\tfrac32&\tfrac12\\[2pt]\tfrac12&\tfrac32\end{bmatrix}.
\]
Vérification par les colonnes : $T(1,1)=(2,1)=\frac32(1,1)+\frac12(1,-1)$ et $T(1,-1)=(2,-1)=\frac12(1,1)+\frac32(1,-1)$. Les colonnes de $A_{\mathcal B}$ sont bien ces coordonnées dans $\mathcal B$.

## IX. Schéma de l'action d'une application

```mermaid
flowchart LR
  V["Domaine V<br/>base U<br/>coordonnées [x]U"] --> T["Application linéaire T<br/>matrice [T]W←U"]
  T --> W["Codomaine W<br/>base W<br/>coordonnées [T(x)]W"]
  K["ker T ⊂ V<br/>envoyé sur 0"] -. "sous-espace invisible" .-> T
  I["Im T ⊂ W<br/>sorties atteignables"] -. "sous-espace image" .-> W
```

Le schéma sépare le domaine et le codomaine : le noyau est un sous-espace du premier; l'image, du second. Les bases attachées aux flèches servent à représenter les coordonnées, pas à définir l'application.

## X. Petit bloc NumPy reproductible

NumPy manipule ici les matrices de coordonnées dans les bases choisies. Le code confirme le noyau, le rang, les coordonnées du changement de base et la matrice de l'application dans cette base.

```python
import numpy as np

# T(x,y,z) = (x+y, y+z)
A = np.array([[1., 1., 0.], [0., 1., 1.]])
kernel_vector = np.array([-1., 1., -1.])
np.testing.assert_allclose(A @ kernel_vector, [0., 0.])
assert np.linalg.matrix_rank(A) == 2

# Coordonnées de x=(3,1) dans B=((1,1),(1,-1))
P = np.array([[1., 1.], [1., -1.]])
x_standard = np.array([3., 1.])
x_basis = np.linalg.solve(P, x_standard)
np.testing.assert_allclose(x_basis, [2., 1.])

# T(x,y)=(2x,y), représentée dans la base B
S = np.array([[2., 0.], [0., 1.]])
S_basis = np.linalg.solve(P, S @ P)  # P^{-1} S P
np.testing.assert_allclose(S_basis, [[1.5, 0.5], [0.5, 1.5]])
np.testing.assert_allclose(P @ S_basis @ x_basis, S @ x_standard)
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.` Les tests NumPy vérifient des conséquences numériques des formules; ils ne remplacent pas les démonstrations générales du chapitre. `matrix_rank` utilise une tolérance numérique pour les valeurs singulières et peut classer différemment des matrices presque singulières selon le seuil et l'échelle.

## XI. Méthode de diagnostic et erreurs fréquentes

1. **Nommer le domaine et le codomaine.** Une matrice $(m,n)$ représente une application de coordonnées d'entrée en $n$ composantes vers des sorties en $m$ composantes.
2. **Tester d'abord $T(0)$.** Si $T(0)\ne0$, la fonction n'est pas linéaire. Pour confirmer, vérifier l'additivité et l'homogénéité.
3. **Préciser les bases.** Les colonnes ne sont les images des vecteurs canoniques que lorsque la base du domaine est canonique; elles sont toujours les coordonnées des images des vecteurs de la base déclarée.
4. **Résoudre le noyau par un système homogène.** Les solutions sont un sous-espace du domaine; une solution particulière d'un système non homogène n'est pas le noyau.
5. **Trouver l'image via les colonnes.** Dans les bases fixées, l'image est l'espace engendré par les colonnes de la matrice. Le rang est la dimension de cet espace, pas nécessairement le nombre de colonnes non nulles avant réduction.
6. **Contrôler le théorème du rang.** Pour un domaine de dimension $n$, vérifier $\dim\ker T+\operatorname{rang}(T)=n$.
7. **Ne pas confondre linéaire et affine.** Une couche avec biais non nul est affine sur son entrée; une activation non linéaire compose ensuite cette transformation avec une fonction qui n'est généralement pas linéaire.

Autres pièges : une famille qui engendre n'est pas forcément une base si elle est dépendante; un sous-espace doit contenir l'origine; le rang de tableau d'un ndarray (nombre d'axes) n'est pas le rang matriciel d'une transformation; un changement de coordonnées ne change pas le vecteur mais change son tuple de coordonnées.

## XII. Exercices progressifs et corrigés

### Exercice 1 — reconnaître un sous-espace

Dans $\mathbb R^2$, déterminer lesquels des ensembles suivants sont des sous-espaces : (a) $U=\{(x,y):y=2x\}$; (b) $L=\{(x,y):y=2x+1\}$; (c) $Q=\{(x,y):xy=0\}$.

**Corrigé.** (a) Oui : $U=\operatorname{span}\{(1,2)\}$, donc il contient $0$ et est stable par combinaisons linéaires. (b) Non : $(0,0)\notin L$. (c) Non : $(1,0),(0,1)\in Q$ mais leur somme $(1,1)\notin Q$.

### Exercice 2 — base et coordonnées

La famille $\mathcal B=((1,1),(1,-1))$ est-elle une base de $\mathbb R^2$ ? Donner les coordonnées de $x=(4,2)$ dans cette base.

**Corrigé.** La matrice des colonnes est $P=\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, de déterminant $-2\ne0$; c'est une base. Résoudre $a+b=4$, $a-b=2$ donne $a=3$, $b=1$. Ainsi $[x]_{\mathcal B}=(3,1)$ et $3(1,1)+(1,-1)=(4,2)$.

### Exercice 3 — linéaire ou affine

Pour $F:\mathbb R^2\to\mathbb R^2$, $F(x,y)=(x+2y+3,\,y)$, déterminer si $F$ est linéaire. Donner sa partie linéaire.

**Corrigé.** $F(0,0)=(3,0)\ne(0,0)$, donc $F$ n'est pas linéaire. Elle est affine : $F(x,y)=A(x,y)+(3,0)$ avec $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$. La partie $A(x,y)$ est linéaire.

### Exercice 4 — noyau, image et rang

Soit $T(x,y,z)=(x+y,y+z)$. Calculer une base de $\ker T$, une base de $\operatorname{Im}T$ et vérifier le théorème du rang.

**Corrigé.** Les équations du noyau donnent $x=-y$ et $z=-y$, donc $\ker T=\operatorname{span}\{(-1,1,-1)\}$ et dimension 1. Les colonnes $(1,0)$ et $(0,1)$ de la matrice sont indépendantes et forment la base canonique de $\mathbb R^2$; elles forment une base de l'image, de dimension 2. On vérifie $3=1+2$.

### Exercice 5 — matrice dans une nouvelle base

L'application $S(x,y)=(2x,y)$ a matrice $D=\operatorname{diag}(2,1)$ dans la base canonique. Pour $\mathcal B=((1,1),(1,-1))$, construire sa matrice $[S]_{\mathcal B}$ en calculant l'image de chaque vecteur de base.

**Corrigé.** $S(1,1)=(2,1)=\frac32(1,1)+\frac12(1,-1)$ et $S(1,-1)=(2,-1)=\frac12(1,1)+\frac32(1,-1)$. Les coordonnées forment les colonnes : $[S]_{\mathcal B}=\begin{bmatrix}3/2&1/2\\1/2&3/2\end{bmatrix}$. Elles concordent avec $P^{-1}DP$.

### Exercice 6 — une dimension empêche l'injectivité

Une application linéaire $R:\mathbb R^4\to\mathbb R^2$ peut-elle être injective ? Justifier sans connaître ses coefficients.

**Corrigé.** Non. Le rang est au plus la dimension du codomaine, donc $\operatorname{rang}(R)\le2$. Le théorème du rang donne $\dim\ker R=4-\operatorname{rang}(R)\ge2$, donc le noyau contient un vecteur non nul et $R$ n'est pas injective.

## XIII. Synthèse, sources et limites

- Un sous-espace contient l'origine et reste stable par toute combinaison linéaire de ses éléments.
- Une base associe des coordonnées uniques à chaque vecteur; en dimension finie, la dimension est indépendante de la base.
- Une application linéaire est déterminée par l'image d'une base; sa matrice est la représentation de ces images dans les bases choisies.
- Le noyau est dans le domaine, l'image dans le codomaine, et leurs dimensions vérifient le théorème du rang.
- Un changement de base modifie les coordonnées et la matrice, pas l'application ni le vecteur abstrait.

**Références consultées le 27 décembre 2026.** Les notions de sous-espace, base, rang et transformations linéaires s'inscrivent dans MIT OpenCourseWare, *18.06 Linear Algebra*, Spring 2010, [page du cours](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Les comportements NumPy employés pour les tests sont documentés dans [`numpy.linalg.matrix_rank`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.matrix_rank.html) et [`numpy.linalg.solve`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.solve.html). Les démonstrations et exercices de ce chapitre sont rédigés ici; la consultation de pages de documentation ne constitue pas une validation par MIT des exemples de ce cours. La disponibilité des URLs a été vérifiée par requêtes HTTP GET.

**Périmètre.** Le chapitre traite des espaces vectoriels réels de dimension finie, des applications linéaires entre eux, des bases, des matrices de coordonnées et du théorème du rang. Il ne couvre pas la dualité, les espaces vectoriels topologiques, les opérateurs non bornés, ni l'algèbre des formes bilinéaires et quadratiques. Les considérations sur les rangs NumPy sont numériques et sensibles aux tolérances.

## Vérification interne des nombres affichés

Les résolutions de systèmes, images de vecteurs de base, rangs et changements de base des exemples ont été recalculés à la main. Le bloc NumPy ci-dessus vérifie les calculs dans une implémentation indépendante; la revue scientifique indépendante a accepté le chapitre dans le périmètre indiqué et son rapport figure sous `reviews/`.
