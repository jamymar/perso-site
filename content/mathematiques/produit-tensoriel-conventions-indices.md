---
id: math-tensor-product-index-conventions
subject: "01 — Mathématiques appliquées à l'IA"
title: "Produit tensoriel et conventions d'indices"
duration: "2 h 15 (cours, implémentation et exercices)"
prerequisites:
  - "Vecteurs, matrices et produits matriciels élémentaires"
  - "Sommes finies et lecture des indices de lignes et de colonnes"
objectives:
  - "Construire un produit tensoriel de vecteurs et de matrices et prédire sa forme."
  - "Distinguer produit tensoriel, produit extérieur, produit de Kronecker et contraction."
  - "Expliquer comment un ordre de linéarisation transforme une paire d'indices en un indice."
  - "Vérifier l'identité de produit mixte et la permutation des axes en NumPy."
status: "Chapitre rédigé; exemples, corrigés et code vérifiés; revue indépendante acceptée dans le périmètre indiqué"
---

# Produit tensoriel et conventions d'indices

> **Idée centrale.** Le produit tensoriel combine des axes sans les sommer. Une contraction apparie puis somme des axes. Une permutation change l'ordre des axes. Ces opérations peuvent donner des nombres de même forme dans certains cas, mais elles ne signifient pas la même chose.

## I. Pourquoi cette distinction compte en IA

Les équations d'un réseau profond mélangent souvent trois opérations : créer des interactions entre caractéristiques, sommer des indices et réordonner des axes. Par exemple, le produit extérieur de deux vecteurs construit une matrice d'interactions; un produit scalaire réduit un axe; une transposition échange les axes d'une matrice. Si l'on écrit seulement « multiplier deux tenseurs », le calcul reste ambigu.

Le produit tensoriel fournit le cadre mathématique pour combiner les espaces et leurs coordonnées. En calcul numérique, son cas matriciel est le **produit de Kronecker**, souvent noté `np.kron`. La notation indicée rend explicite la correspondance entre les paires d'indices et les axes aplatis. C'est utile pour les modèles factorisés, les opérateurs séparables, les produits de covariance et la lecture d'équations de réseaux.

## II. Prérequis et conventions

On suppose connus les produits matriciels, les formes de tableaux, les indices de lignes et de colonnes ainsi que la somme finie. Les équations sont écrites avec des indices mathématiques commençant à 1; les tableaux Python sont indexés à partir de 0.

Soient $V=\mathbb R^m$ et $W=\mathbb R^n$, munis des bases ordonnées $(e_1,\ldots,e_m)$ et $(f_1,\ldots,f_n)$. Un vecteur $u\in V$ a les coordonnées $(u_i)_{i=1}^{m}$; un vecteur $v\in W$ a les coordonnées $(v_j)_{j=1}^{n}$. L'ordre des bases est fixé : il déterminera l'ordre des composantes dans un tableau aplati.

## III. Objectifs

À l'issue de ce chapitre, il faut pouvoir :

1. Construire les coordonnées de $u\otimes v$ et expliquer le rôle de chaque indice.
2. Construire un produit de Kronecker de matrices et déterminer sa forme.
3. Distinguer une création d'axes (produit tensoriel), une réduction (contraction) et un réordonnancement (permutation).
4. Appliquer les identités de produit mixte sans perdre l'ordre des facteurs.
5. Lire et tester les conventions d'aplatissement en Python/NumPy.

## IV. Produit tensoriel de vecteurs : conserver les deux indices

Le produit tensoriel $u\otimes v$ est un élément de $V\otimes W$. Dans les bases fixées, les vecteurs $e_i\otimes f_j$ constituent une base de cet espace, de dimension $mn$. Les coordonnées d'un produit simple sont
\[
u\otimes v=\sum_{i=1}^{m}\sum_{j=1}^{n}u_i v_j\,(e_i\otimes f_j),
\qquad (u\otimes v)_{ij}=u_i v_j.
\]
Il n'y a pas de somme sur $i$ ou $j$ dans la coordonnée $(i,j)$ : les deux indices demeurent. Pour des vecteurs de coordonnées $u=(u_1,\ldots,u_m)$ et $v=(v_1,\ldots,v_n)$, on peut représenter les mêmes coordonnées par la matrice $uv^\top$ de forme $(m,n)$, ou par un vecteur de longueur $mn$ après avoir choisi un ordre de linéarisation.

Un **produit extérieur** $uv^\top$ est cette matrice de coordonnées. Il est lié au produit tensoriel, mais il garde deux axes visibles. Un **produit scalaire** $u^\top v=\sum_i u_i v_i$, lui, apparie puis somme les indices et ne se définit ainsi que si les dimensions sont compatibles. Le contraste est net : le produit extérieur crée une coordonnée pour chaque paire $(i,j)$; le produit scalaire réduit l'indice commun.

### Exemple numérique

Prenons $u=(1,-2)\in\mathbb R^2$ et $v=(3,4,0)\in\mathbb R^3$. Alors
\[
uv^\top=\begin{bmatrix}
1\cdot3&1\cdot4&1\cdot0\\
-2\cdot3&-2\cdot4&-2\cdot0
\end{bmatrix}
=\begin{bmatrix}3&4&0\\-6&-8&0\end{bmatrix}.
\]
La forme est $(2,3)$ et il y a six coordonnées. Ce produit est de rang matriciel 1 (sauf si l'un des vecteurs est nul), parce que chaque ligne est un multiple de l'autre. Un élément général de $V\otimes W$ est une somme de produits simples et ne doit pas nécessairement être un seul produit $u\otimes v$.

## V. De deux indices à un : ordre d'aplatissement

Pour stocker les coordonnées dans un vecteur, il faut décider comment une paire $(i,j)$ devient un indice unique. Avec l'ordre C (le dernier indice varie le plus vite), l'indexation à partir de zéro est
\[
k=i n+j,\quad 0\le i<m,\quad 0\le j<n.
\]
Dans ce chapitre, le vecteur aplati en ordre C s'écrit $u\otimes v$; ses coordonnées sont
\[
[u_1v_1,\ldots,u_1v_n,\;u_2v_1,\ldots,u_2v_n,\;\ldots,\;u_mv_n].
\]
L'ordre F (colonne d'abord) utilise plutôt $k=j m+i$ et donne une autre permutation des mêmes coordonnées. La convention doit être annoncée avant d'identifier une matrice aplatie à un produit tensoriel.

Pour l'exemple précédent, l'ordre C donne
\[
u\otimes v=(3,4,0,-6,-8,0),
\]
tandis que l'aplatissement F de la matrice $uv^\top$ donne $(3,-6,4,-8,0,0)$. Il ne s'agit pas de deux produits différents dans l'espace abstrait; ce sont deux listes de coordonnées qui utilisent des ordres de base différents.

Le produit tensoriel de deux vecteurs n'est pas le produit extérieur « aplati » au hasard : les coordonnées coïncident seulement après avoir précisé l'ordre. Une permutation des facteurs change aussi la convention de base. En dimensions finies, il existe une permutation qui relie $u\otimes v$ à $v\otimes u$ après échange des facteurs; cela ne rend pas les deux listes identiques position par position.

## VI. Produit de Kronecker de matrices

Pour $A\in\mathbb R^{m\times n}$ et $B\in\mathbb R^{p\times q}$, leur produit de Kronecker est la matrice
\[
A\otimes B=
\begin{bmatrix}
a_{11}B&a_{12}B&\cdots&a_{1n}B\\
a_{21}B&a_{22}B&\cdots&a_{2n}B\\
\vdots&\vdots&\ddots&\vdots\\
a_{m1}B&a_{m2}B&\cdots&a_{mn}B
\end{bmatrix}
\in\mathbb R^{(mp)\times(nq)}.
\]
Chaque coefficient de $A$ multiplie tout le bloc correspondant de $B$. Avec l'ordre C sur les paires de lignes et de colonnes, l'entrée se note
\[
(A\otimes B)_{(i,\alpha),(j,\beta)}=A_{ij}B_{\alpha\beta},
\]
où $i,j$ désignent les axes de $A$ et $\alpha,\beta$ ceux de $B$. En indices de tableau à partir de zéro, le couple de lignes $(i,\alpha)$ est rangé à l'indice $i p+\alpha$; le couple de colonnes $(j,\beta)$ à $j q+\beta$. La forme est donc $(mp,nq)$.

### Exemple calculé

Soient
\[
A=\begin{bmatrix}1&2\\0&-1\end{bmatrix},\qquad
B=\begin{bmatrix}3&4\\5&6\end{bmatrix}.
\]
Les matrices sont toutes deux de forme $(2,2)$. En remplaçant chacun des quatre coefficients de $A$ par ce coefficient multiplié par $B$,
\[
A\otimes B=
\begin{bmatrix}
3&4&6&8\\
5&6&10&12\\
0&0&-3&-4\\
0&0&-5&-6
\end{bmatrix}\in\mathbb R^{4\times4}.
\]
La première ligne vient du bloc $1B$ suivi de $2B$; la deuxième de la seconde ligne de blocs. Aucune somme n'a été effectuée.

## VII. Identités utiles et démonstration du produit mixte

Si les dimensions le permettent, les identités suivantes sont valides :
\[
(A\otimes B)^\top=A^\top\otimes B^\top,
\qquad
(A\otimes B)(C\otimes D)=(AC)\otimes(BD).
\]
La seconde formule suppose que $AC$ et $BD$ sont tous deux définis. L'ordre des facteurs est essentiel : on ne peut pas permuter $A$ et $B$ comme si le produit tensoriel était une multiplication scalaire.

**Démonstration de l'identité de produit mixte.** Notons une ligne de la matrice résultat par la paire $(i,\alpha)$ et une colonne par $(k,\gamma)$. La définition du produit matriciel et celle du produit de Kronecker donnent
\[
\begin{aligned}
[(A\otimes B)(C\otimes D)]_{(i,\alpha),(k,\gamma)}
&=\sum_{j,\beta} A_{ij}B_{\alpha\beta}C_{jk}D_{\beta\gamma}\\
&=\left(\sum_j A_{ij}C_{jk}\right)
  \left(\sum_\beta B_{\alpha\beta}D_{\beta\gamma}\right)\\
&=(AC)_{ik}(BD)_{\alpha\gamma}\\
&=[(AC)\otimes(BD)]_{(i,\alpha),(k,\gamma)}.
\end{aligned}
\]
La factorisation de la somme est valide car $j$ et $\beta$ parcourent des axes indépendants et les facteurs sont des scalaires. Les deux matrices ont les mêmes entrées; l'identité est démontrée.

Un cas particulier important est
\[
(A\otimes B)(x\otimes y)=(Ax)\otimes(By).
\]
Il exprime que l'opérateur $A$ agit sur le premier facteur et $B$ sur le second. Le vecteur produit à droite adopte l'ordre de facteurs $(V,W)$ fixé plus haut.

## VIII. Ce qui n'est pas un produit tensoriel

| Opération | Exemple | Indices de sortie | Action sur la forme |
|---|---|---|---|
| Produit tensoriel de vecteurs | $u_i v_j$ | $(i,j)$ | Conserve les deux axes |
| Produit extérieur | $uv^\top$ | $(i,j)$ | Matrice de coordonnées du précédent |
| Kronecker de matrices | $A_{ij}B_{\alpha\beta}$ | $((i,\alpha),(j,\beta))$ | Multiplie chacune des tailles correspondantes |
| Contraction | $\sum_j A_{ij}v_j$ | $i$ | Somme sur $j$, donc réduit cet axe |
| Permutation d'axes | $T_{ijk}\mapsto T_{kij}$ | $(k,i,j)$ | Réordonne les axes, sans sommer |
| Produit terme à terme | $A_{ij}B_{ij}$ | $(i,j)$ | Multiplie des entrées alignées |

Une contraction n'est pas une manière compacte d'écrire le produit tensoriel. Dans $u_i v_j$, les indices sont indépendants et demeurent tous les deux. Dans $\sum_i u_i v_i$, ils sont appariés puis réduits. Dans une notation d'Einstein, certaines disciplines somment implicitement un indice répété une fois en haut et une fois en bas; les bibliothèques et les articles n'adoptent pas tous la même convention. Ici, toute somme est écrite explicitement, sauf lorsque la syntaxe NumPy `einsum` l'indique.

## IX. Produit extérieur, aplatissement et une propriété de rang

Le produit extérieur $uv^\top$ a forme $(m,n)$. Pour l'aplatissement en ordre C, sa liste d'entrées est le produit de Kronecker des vecteurs aplatis :
\[
\operatorname{vec}_C(uv^\top)=u\otimes v.
\]
La preuve suit directement les indices : la case $(i,j)$ de la matrice vaut $u_i v_j$ et, par définition de l'ordre C, apparaît à la position $in+j$ de la liste. En ordre F,
\[
\operatorname{vec}_F(uv^\top)=v\otimes u.
\]

Une matrice $M\in\mathbb R^{m\times n}$ est un produit extérieur $uv^\top$ si et seulement si son rang vaut au plus 1. La direction « si » vient du fait que chaque colonne de $uv^\top$ est un multiple de $u$. Dans l'autre sens, si $M$ est non nulle et de rang 1, toutes ses colonnes sont des multiples d'une colonne non nulle $u$; les coefficients de ces multiples forment $v^\top$. Une matrice zéro s'écrit aussi $0v^\top$.

Exemple : $I_2=\begin{bmatrix}1&0\\0&1\end{bmatrix}$ a rang 2, donc l'élément de $\mathbb R^2\otimes\mathbb R^2$ associé à cette matrice n'est pas un produit simple $u\otimes v$. Il se décompose en somme $e_1\otimes f_1+e_2\otimes f_2$.

## X. Permuter des axes : garder les données, changer leur ordre

Si $T$ a forme $(B,T,D)$, l'expression `T.transpose(2, 0, 1)` produit une vue logique de forme $(D,B,T)$ : l'axe des caractéristiques passe devant le batch et la position. La permutation ne somme ni ne combine les valeurs. Elle change la correspondance entre positions du tableau et noms d'axes.

`reshape` a un autre rôle. Il change la forme de présentation en parcourant les éléments selon un ordre donné, et peut retourner une vue ou une copie selon les strides et la contiguïté. `reshape` ne signifie pas « permuter les axes ». Par exemple, passer de `(B,T,D)` à `(B,D,T)` en appelant `reshape` ne transpose pas les valeurs selon les axes; il redivise la suite ordonnée d'éléments. Pour échanger les axes, utiliser `transpose` ou `moveaxis`, puis vérifier `shape`.

```mermaid
flowchart LR
  A["T : (B, T, D)"] --> P["transpose(2, 0, 1)"]
  P --> B["vue : (D, B, T)"]
  A --> R["reshape(...)"]
  R --> C["forme regroupée; aucun échange sémantique d'axes"]
```

Une permutation d'axes peut être une vue non contiguë et ne pas déplacer immédiatement les données, mais ceci dépend de la représentation et de l'opération suivante. La forme logique ne suffit pas à prédire les coûts ou les copies.

## XI. Vérification NumPy reproductible

Le script suivant vérifie les valeurs des produits, leur forme, la propriété de produit mixte et une permutation d'axes. Les fonctions `np.outer` et `np.kron` exposent deux conventions de sortie différentes : matrice puis vecteur aplati.

```python
import numpy as np

u = np.array([1, -2])
v = np.array([3, 4, 0])
outer = np.outer(u, v)
tensor_c = np.kron(u, v)  # vecteur de 6 coordonnées, ordre C
np.testing.assert_array_equal(outer, [[3, 4, 0], [-6, -8, 0]])
np.testing.assert_array_equal(tensor_c, [3, 4, 0, -6, -8, 0])
np.testing.assert_array_equal(outer.reshape(-1, order="C"), tensor_c)

A = np.array([[1, 2], [0, -1]])
B = np.array([[3, 4], [5, 6]])
K = np.kron(A, B)
expected = np.array([[3, 4, 6, 8], [5, 6, 10, 12],
                     [0, 0, -3, -4], [0, 0, -5, -6]])
np.testing.assert_array_equal(K, expected)

x = np.array([2, 1])
y = np.array([1, 2])
M = np.array([[3, 0], [1, 2]])  # facteur du test d'action (différent de B ci-dessus)
left = np.kron(A, M) @ np.kron(x, y)
right = np.kron(A @ x, M @ y)
np.testing.assert_array_equal(left, [12, 20, -3, -5])
np.testing.assert_array_equal(left, right)

T = np.arange(24).reshape(2, 3, 4)
P = T.transpose(2, 0, 1)
assert T.shape == (2, 3, 4) and P.shape == (4, 2, 3)
assert P[1, 0, 2] == T[0, 2, 1] == 9
np.testing.assert_array_equal(P.transpose(1, 2, 0), T)
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.`

`np.kron` accepte des tableaux de rang supérieur; pour plusieurs axes, NumPy complète les formes à gauche par des 1 avant de multiplier les dimensions et les valeurs correspondantes. Les exemples ci-dessus restent en rang 1 ou 2 afin que l'ordre des facteurs soit visible sans convention implicite supplémentaire.

## XII. Coûts et limites

Le produit tensoriel de vecteurs de longueurs $m$ et $n$ contient $mn$ nombres. Celui de matrices $(m,n)$ et $(p,q)$ contient une matrice de forme $(mp,nq)$, donc $mpnq$ coefficients en stockage dense. Le produit de Kronecker peut donc grossir rapidement. Lorsqu'il décrit une structure, on peut parfois éviter de matérialiser tous ses coefficients et appliquer les facteurs séparément, comme le suggère $(A\otimes B)(x\otimes y)=(Ax)\otimes(By)$.

La factorisation en produits simples n'est pas toujours possible pour un tenseur arbitraire. Dans les matrices, le rang donne un critère exact pour un seul produit extérieur. Pour les tenseurs d'ordre supérieur, les différentes notions de rang tensoriel sont plus subtiles; le chapitre ne développe pas leurs algorithmes ni leurs difficultés numériques.

Enfin, des identités exactes sur les réels ne garantissent pas des résultats flottants bit à bit identiques dans tous les ordres d'évaluation. Les calculs peuvent différer par arrondi, dtype ou noyau. Les tests numériques ci-dessus utilisent des petits entiers représentables exactement en float64, mais une implémentation de production devrait tester avec une tolérance adaptée à son type.

## XIII. Méthode de diagnostic

Avant d'écrire du code, répondre à ces questions :

1. **Quels sont les facteurs ?** Donner leur espace ou, au minimum, le nom et la taille de chaque axe.
2. **Quels indices restent ?** Un produit tensoriel conserve les deux ensembles d'indices; une contraction en somme certains.
3. **Quel est l'ordre des facteurs ?** $u\otimes v$ et $v\otimes u$ se relient par échange des axes, et pas par égalité positionnelle générale.
4. **Quelle sortie est attendue ?** Calculer la forme avant le code, puis écrire `shape` dans l'assertion.
5. **Si un tableau est aplati, dans quel ordre ?** Déclarer C ou F et vérifier par un test de petite taille.
6. **Une permutation ou une contraction est-elle voulue ?** Utiliser `transpose` pour la première et `sum`, `tensordot` ou `einsum` pour la seconde.

Erreurs fréquentes :

- Remplacer un produit extérieur par un produit scalaire et perdre tous les axes libres.
- Croire que `np.kron(A, B)` est un produit terme à terme ou le produit matriciel `A @ B`.
- Supposer que changer l'ordre des facteurs ne change pas la liste des coordonnées.
- Aplatir une matrice et comparer son vecteur à un Kronecker sans spécifier l'ordre.
- Utiliser `reshape` à la place d'une permutation d'axes, puis attribuer les anciennes étiquettes aux nouvelles positions.
- Appliquer le produit mixte dans un ordre où `AC` ou `BD` n'est pas défini.

## XIV. Exercices progressifs et corrigés

### Exercice 1 — produit extérieur et aplatissement

Pour $u=(1,2)$ et $v=(3,-1,4)$, calculer $uv^\top$, puis donner le vecteur `np.kron(u, v)` en ordre C. Vérifier la forme de chacun.

**Corrigé.**
\[
uv^\top=\begin{bmatrix}3&-1&4\\6&-2&8\end{bmatrix},\qquad
\operatorname{vec}_C(uv^\top)=u\otimes v=(3,-1,4,6,-2,8).
\]
La matrice a forme $(2,3)$ et le vecteur forme $(6,)$. L'ordre F serait $(3,6,-1,-2,4,8)$.

### Exercice 2 — forme de Kronecker

Si $A$ est de forme $(3,2)$ et $B$ de forme $(4,5)$, quelle est la forme de $A\otimes B$ ? Combien de coefficients contient le résultat ?

**Corrigé.** La forme est $(3\cdot4,2\cdot5)=(12,10)$, soit $120$ coefficients. Chaque entrée $a_{ij}$ remplace un bloc de forme $(4,5)$.

### Exercice 3 — contraction ou produit tensoriel ?

Pour deux vecteurs $x,y\in\mathbb R^3$, comparer les formes et les éléments de $x\otimes y$ et de $x^\top y$. Que calcule `np.einsum("i,j->ij", x, y)` ?

**Corrigé.** $x\otimes y$ a $3\cdot3=9$ coordonnées (forme matricielle $(3,3)$ ou aplatie `(9,)`) et l'entrée $(i,j)$ vaut $x_i y_j$. $x^\top y=\sum_{i=1}^3x_i y_i$ est un scalaire (forme `()`). `einsum("i,j->ij", x, y)` calcule la matrice des coordonnées du produit tensoriel/produit extérieur; aucun axe n'est sommé.

### Exercice 4 — vérifier une action factorisée

Avec
\[
A=\begin{bmatrix}1&2\\0&-1\end{bmatrix},\quad x=\begin{bmatrix}2\\1\end{bmatrix},\quad
B=\begin{bmatrix}3&0\\1&2\end{bmatrix},\quad y=\begin{bmatrix}1\\2\end{bmatrix},
\]
calculer les deux côtés de $(A\otimes B)(x\otimes y)=(Ax)\otimes(By)$.

**Corrigé.** $Ax=(4,-1)$ et $By=(3,5)$. Leur produit tensoriel en ordre C est $(12,20,-3,-5)$. D'autre part, $x\otimes y=(2,4,1,2)$ et
\[
A\otimes B=\begin{bmatrix}3&0&6&0\\1&2&2&4\\0&0&-3&0\\0&0&-1&-2\end{bmatrix}.
\]
La multiplication donne $(12,20,-3,-5)$, comme attendu.

### Exercice 5 — permuter sans confondre avec reshape

Un tableau `T` a forme `(2,3,4)` et axes `(batch, temps, caractéristique)`. Quelle opération produit des axes `(caractéristique, batch, temps)` ? Quelle est la forme ? Pourquoi `T.reshape(4,2,3)` n'exprime-t-il pas la même opération ?

**Corrigé.** `T.transpose(2,0,1)` (ou `np.transpose(T, (2,0,1))`) a forme `(4,2,3)` et place les mêmes axes dans l'ordre demandé. `reshape(4,2,3)` redécoupe la séquence des éléments selon l'ordre choisi; il n'associe pas l'axe 0 de sortie à l'ancien axe « caractéristique » et peut donc mélanger les rôles.

### Exercice 6 — conditions du produit mixte

On a $A:(m,n)$, $C:(n,r)$, $B:(p,q)$ et $D:(q,s)$. Donner la forme des deux côtés de $(A\otimes B)(C\otimes D)=(AC)\otimes(BD)$.

**Corrigé.** $A\otimes B$ a forme $(mp,nq)$ et $C\otimes D$ forme $(nq,rs)$. Les dimensions intérieures $nq$ s'accordent. Le produit a forme $(mp,rs)$. À droite, $AC$ a forme $(m,r)$ et $BD$ forme $(p,s)$; leur Kronecker a bien forme $(mp,rs)$.

## XV. Synthèse, sources et limites

- Le produit tensoriel conserve les indices des deux facteurs; une contraction somme des axes appariés.
- Le produit de Kronecker est la représentation matricielle par blocs du produit tensoriel des applications linéaires.
- L'aplatissement et la permutation des axes exigent un ordre explicitement choisi.
- Les identités sont des règles de calcul, mais la signification des axes dépend toujours du problème.

**Références consultées le 27 décembre 2026.** La documentation NumPy définit les comportements logiciels utilisés pour `kron` ([`numpy.kron`](https://numpy.org/doc/stable/reference/generated/numpy.kron.html)), `outer` ([`numpy.outer`](https://numpy.org/doc/stable/reference/generated/numpy.outer.html)) et les permutations avec `transpose` ([`numpy.transpose`](https://numpy.org/doc/stable/reference/generated/numpy.transpose.html)). Les preuves et exemples mathématiques du chapitre sont originaux; la documentation est citée pour les conventions d'implémentation, pas comme preuve des théorèmes. Les références ont été vérifiées par requêtes HTTP GET; cela vérifie l'accessibilité des URL, pas l'intégralité du contenu de ces pages.

**Périmètre.** Le chapitre traite des espaces de dimension finie, des produits simples, du Kronecker dense, des conventions de coordonnées et des permutations d'axes. Il ne couvre pas les produits tensoriels d'espaces fonctionnels, les tenseurs métriques en géométrie différentielle, ni les algorithmes généraux de décomposition tensorielle.

## Vérification interne des nombres affichés

Les produits extérieurs, le produit de Kronecker, l'identité de produit mixte et la permutation d'axes ont été exécutés directement à partir du bloc NumPy du chapitre. Une revue indépendante a vérifié les formules, corrigés, calculs, références et le bloc NumPy; son rapport est dans `reviews/produit-tensoriel-conventions-indices-review.md`.
