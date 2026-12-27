---
id: math-matrix-tensors
subject: "01 — Mathématiques appliquées à l'IA"
title: "Calcul matriciel et tenseurs : formes, broadcasting et contractions"
duration: "2 h 30 (cours, implémentation et exercices)"
prerequisites:
  - "Vecteurs, matrices et systèmes de coordonnées"
  - "Somme, produit scalaire et fonctions Python élémentaires"
objectives:
  - "Lire une forme de tenseur et attribuer un sens à chacun de ses axes."
  - "Déduire les formes d'une addition, d'un produit matriciel et d'une contraction."
  - "Expliquer le broadcasting sans confondre axes égaux et axes de taille un."
  - "Traduire une somme indicée en np.einsum et vérifier son résultat."
status: "Chapitre rédigé; calculs et exemples NumPy vérifiés; revue scientifique indépendante acceptée"
---

# Calcul matriciel et tenseurs : formes, broadcasting et contractions

> **Convention de lecture.** Les formes indiquées sont des contrats sur les dimensions, et les valeurs numériques ci-dessous sont de petits exemples calculés directement. Une forme ne décrit ni le sens scientifique des axes, ni l'ordre physique des octets en mémoire. Les conventions d'axes sont donc nommées à chaque fois qu'elles comptent.

## I. Motivation — faire des dimensions un contrat

En apprentissage automatique, un calcul peut être algébriquement plausible et pourtant incorrect parce que deux axes ont été confondus. Un modèle reçoit souvent un tenseur $X\in\mathbb R^{B\times T\times D}$ : $B$ exemples, $T$ positions ou instants et $D$ caractéristiques. La projection d'une caractéristique doit contracter $D$, pas mélanger accidentellement les exemples $B$ ou les positions $T$.

Le calcul matriciel fournit les règles de composition des transformations linéaires. Les tenseurs généralisent les tableaux à plusieurs axes; les bibliothèques les manipulent comme des objets avec une forme, un type numérique et des strides. La notation indicée rend visibles les axes conservés et ceux qui sont sommés. Le broadcasting, lui, permet d'appliquer une valeur ou un vecteur sur des axes compatibles sans copier conceptuellement cette valeur.

Ces notions sont des outils de débogage autant que des règles de calcul. Avant de lancer une opération, on peut écrire ses formes d'entrée et de sortie, puis vérifier cette prédiction par le code.

## II. Prérequis

- Un vecteur colonne de $n$ composantes peut être noté $x\in\mathbb R^n$; une matrice $A\in\mathbb R^{m\times n}$ a $m$ lignes et $n$ colonnes.
- Le produit scalaire de deux vecteurs de taille $n$ est $x^\top y=\sum_{i=1}^{n}x_i y_i$, un scalaire.
- Une somme finie se distribue sur l'addition : $\sum_i(a_i+b_i)=\sum_i a_i+\sum_i b_i$.
- En Python/NumPy, `a.shape` est un tuple d'entiers et `a.ndim` est le nombre d'axes de l'objet.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, il faut pouvoir : (1) annoter les axes d'un tenseur avec leur rôle; (2) calculer la forme d'un produit matriciel, y compris avec des axes de batch; (3) appliquer les règles de broadcasting axe par axe; (4) écrire une contraction tensorielle en notation indicée et en `einsum`; (5) reconnaître les erreurs de forme qui passent parfois sans exception; (6) expliquer pourquoi forme logique et disposition mémoire ne sont pas la même chose.

## IV. Notation — un axe, un rôle et une taille

Un scalaire a zéro axe et une forme `()`. Un vecteur a un axe, par exemple forme `(D,)`. Une matrice a deux axes, par exemple `(M, N)`. Un tableau de rang 3 a trois axes, comme `(B, T, D)`. Les bibliothèques de calcul profond appellent couramment **rang** (`ndim`) le nombre d'axes; certains textes mathématiques emploient plutôt **ordre** ou **valence** pour un tenseur et réservent rang à un invariant algébrique. Dans ce chapitre, « rang de tableau » désigne toujours le nombre d'axes.

Une forme seule ne donne pas les unités ni le sens des axes. Par exemple `(32, 128, 768)` peut représenter un batch de 32 séquences de 128 tokens avec des vecteurs de 768 caractéristiques, ou tout autre arrangement de ces tailles. On adopte ici la convention fréquente *batch-first* :

| Symbole | Sens usuel | Exemple |
|---|---|---|
| B | nombre d'exemples dans un batch | 32 images |
| T | longueur, nombre de tokens ou pas de temps | 128 positions |
| D | nombre de caractéristiques par élément | 768 coordonnées |
| H | largeur de représentation de sortie | 1024 coordonnées |

Une matrice de poids $W\in\mathbb R^{D\times H}$ reçoit des vecteurs de $D$ caractéristiques et les transforme en $H$ caractéristiques. Avec $X\in\mathbb R^{B\times T\times D}$, le même $W$ peut être appliqué à chaque paire (exemple, position), ce qui donne $Y\in\mathbb R^{B\times T\times H}$.

## V. Opérations élémentaires et formes

### Addition et produit terme à terme

L'addition terme à terme $C=A+B$, ou le produit terme à terme $C=A\odot B$, exige des formes identiques ou compatibles par broadcasting. Cela ne réalise pas une multiplication matricielle. La différence est importante : `A * B` multiplie des éléments correspondants; `A @ B` contracte l'axe des colonnes de `A` avec l'axe des lignes de `B`.

La transposition d'une matrice échange ses axes : si $A$ a forme `(M, N)`, $A^\top$ a forme `(N, M)`. Pour un tenseur batché, `transpose` échange les axes indiqués; `swapaxes` ou `transpose` ne réduit pas le nombre d'axes et n'est pas un produit.

### Produit matriciel

Si $A\in\mathbb R^{M\times K}$ et $W\in\mathbb R^{K\times N}$, alors
\[
Y=AW\in\mathbb R^{M\times N},\qquad
Y_{mn}=\sum_{k=1}^{K} A_{mk}W_{kn}.
\]
La dimension intérieure $K$ est contractée et disparaît de la forme de sortie. Les axes extérieurs $M,N$ subsistent. Le produit matriciel n'est généralement pas commutatif : même quand $WA$ est défini, il n'est pas en général égal à $AW$.

Pour des tableaux à plusieurs axes, `matmul` (et l'opérateur Python `@` dans NumPy) traite les deux derniers axes comme les matrices à multiplier. Les axes précédents forment des lots et doivent être identiques ou broadcastables. De manière schématique,
\[
\ldots,M,K\;@\;\ldots,K,N\ \longrightarrow\ \ldots,M,N,
\]
avec broadcasting des préfixes `...`. Les vecteurs 1D font l'objet de règles particulières : une entrée 1D est temporairement promue pendant l'opération et l'axe ajouté est supprimé dans la sortie. Pour un code de modèle, il est souvent plus clair d'expliciter les axes avec `[:, None]`, `[..., None]` ou `einsum` que de dépendre d'une promotion implicite.

## VI. Broadcasting — répéter logiquement sans recopier l'axe

Le broadcasting compare les formes de droite à gauche. On complète la forme la plus courte par des dimensions de taille 1 à gauche. Pour chaque paire d'axes alignés, les tailles doivent être égales ou l'une d'elles doit valoir 1. L'axe de taille 1 est étendu pour correspondre à l'autre taille; si les deux tailles sont égales, cette taille est conservée. Sinon, l'opération est invalide. Cette formulation couvre aussi un axe vide de taille 0, qui reste de taille 0 lorsqu'il est diffusé contre une taille 1.

Exemple de forme : `(4, 1, 3)` et `(1, 5, 3)` donnent `(4, 5, 3)`. Sur l'axe central, la première entrée est étendue logiquement de 1 à 5; sur le premier axe, la seconde est étendue de 1 à 4; le dernier axe a déjà la même taille 3. NumPy n'a pas besoin de matérialiser une copie complète de l'entrée répétée pour définir l'opération, même si les résultats, intermédiaires ou contraintes d'un noyau peuvent ensuite demander de la mémoire.

Pour une activation `(B, T, D)` :

- un biais de caractéristique `(D,)` est aligné sur le dernier axe et s'applique à toutes les positions et tous les exemples;
- une matrice `(T, D)` s'applique à chaque exemple;
- un scalaire `()` s'applique à chaque élément;
- un vecteur `(B,)` n'est **pas** un biais par exemple dans ce contexte : il s'aligne sur `D`. Pour un scalaire par exemple, écrire une forme `(B, 1, 1)`, par exemple `scale[:, None, None]`.

Le dernier point est une source d'erreur silencieuse. Si `B == D`, ajouter un vecteur `(B,)` à `(B,T,D)` fonctionne mais applique chaque valeur à une caractéristique, pas à l'exemple portant le même indice. Une exécution sans exception ne valide donc pas la sémantique.

## VII. Contraction tensorielle — rendre la somme visible

Une contraction somme des axes dont les indices sont appariés. Dans
\[
Y_{bth}=\sum_{d=1}^{D}X_{btd}W_{dh},
\]
les indices b,t,h apparaissent dans le résultat; l'indice d est parcouru et sommé. Les formes sont `X: (B,T,D)`, `W: (D,H)` et `Y: (B,T,H)`. Cette expression est une projection appliquée indépendamment à chaque position de chaque exemple.

`numpy.einsum` encode ce calcul sous la forme `np.einsum("btd,dh->bth", X, W)`. Les lettres sont des étiquettes d'axes, pas des variables ayant une valeur numérique. L'étiquette `d` apparaît dans les deux opérandes mais pas à droite de `->`, donc NumPy la somme; les étiquettes `b`, `t`, `h` apparaissent à droite et restent. Une forme analogue pour le produit matriciel batched est `np.einsum("...ik,...kj->...ij", A, W)`.

Autres contractions utiles :

| Expression | Lecture | Forme de sortie |
|---|---|---|
| `einsum("i,i->", x, y)` | produit scalaire | `()` |
| `einsum("i,j->ij", x, y)` | produit extérieur | `(I,J)` |
| `einsum("ij->ji", A)` | transposition | `(N,M)` si `A` est `(M,N)` |
| `einsum("ii->", A)` | trace, somme diagonale | `()` |
| `einsum("bhtd,bhsd->bhts", Q, K)` | scores entre deux axes de positions | `(B,H,T,S)` |

La forme explicite `->` évite de dépendre de l'ordre implicite de sortie des indices. Des indices répétés **dans un même opérande**, comme `ii`, sélectionnent la diagonale avant la réduction. Pour des expressions complexes, documenter d'abord la signification des indices et vérifier ensuite leur taille.

## VIII. Démonstration — pourquoi la forme du produit est $(M,N)$

**Proposition.** Si $A$ a forme `(M,K)` et $W$ a forme `(K,N)`, la formule $Y_{mn}=\sum_{k=1}^{K}A_{mk}W_{kn}$ définit une matrice de forme `(M,N)`.

**Démonstration.** Pour fixer une entrée de $Y$, on choisit une ligne $m\in\{1,\ldots,M}$ et une colonne $n\in\{1,\ldots,N}$. Les deux facteurs sont alors définis pour tout $k\in\{1,\ldots,K}$ : $A_{mk}$ est l'élément de ligne $m$, colonne $k$, et $W_{kn}$ celui de ligne $k$, colonne $n$. Leur produit est sommé sur les $K$ valeurs de l'indice intérieur. Il existe donc une valeur $Y_{mn}$ pour chaque paire $(m,n)$, soit $M\times N$ sorties. Le nombre $K$ fixe la longueur de la somme; il n'est pas un axe de la sortie. Fin de démonstration.

La même preuve indique un diagnostic rapide : dans `X (B,T,D) @ W (D,H)`, la dernière dimension de `X` et la première de `W` doivent être $D$; les axes $B,T,H$ doivent rester visibles dans la sortie `(B,T,H)`.

## IX. Exemple numérique 1 — produit de matrices puis biais

Soient
\[
A=\begin{bmatrix}1&2&-1\\0&3&2\end{bmatrix}\in\mathbb R^{2\times3},\qquad
W=\begin{bmatrix}2&0\\1&-1\\3&4\end{bmatrix}\in\mathbb R^{3\times2}.
\]
Les dimensions intérieures $3$ coïncident et le résultat a forme `(2,2)`. Chaque entrée vaut
\[
AW=\begin{bmatrix}
1\cdot2+2\cdot1+(-1)\cdot3 & 1\cdot0+2\cdot(-1)+(-1)\cdot4\\
0\cdot2+3\cdot1+2\cdot3 & 0\cdot0+3\cdot(-1)+2\cdot4
\end{bmatrix}
=\begin{bmatrix}1&-6\\9&5\end{bmatrix}.
\]
Chaque produit scalaire de ligne par colonne est calculé séparément. Si un biais de sortie est $b=(10,20)$ de forme `(2,)`, alors le broadcasting est aligné sur le dernier axe :
\[
AW+b=\begin{bmatrix}1&-6\\9&5\end{bmatrix}+\begin{bmatrix}10&20\\10&20\end{bmatrix}
=\begin{bmatrix}11&14\\19&25\end{bmatrix}.
\]
Le biais est partagé par les deux lignes, ce qui correspond à un biais par caractéristique de sortie.

## X. Exemple numérique 2 — même projection sur batch et positions

Considérons `X` de forme `(2,2,3)` et `W` de forme `(3,2)`. On explicite les deux tranches batch :
\[
X_{0,:,:}=\begin{bmatrix}1&2&0\\0&1&1\end{bmatrix},\quad
X_{1,:,:}=\begin{bmatrix}-1&0&2\\2&1&0\end{bmatrix},\quad
W=\begin{bmatrix}1&0\\0&2\\-1&1\end{bmatrix}.
\]
Le crochet extérieur de $X$ indexe le batch $b$, le suivant la position $t$, le dernier les caractéristiques $d$. La somme sur $d$ est :
\[
Y_{bth}=\sum_{d=1}^{3}X_{btd}W_{dh},\quad
\texttt{einsum("btd,dh->bth", X, W)}.
\]
Calcul des quatre vecteurs, sans mélanger $b$ ou $t$ :

- $Y_{0,0}=[1,2,0]W=[1,4]$;
- $Y_{0,1}=[0,1,1]W=[-1,3]$;
- $Y_{1,0}=[-1,0,2]W=[-3,2]$;
- $Y_{1,1}=[2,1,0]W=[2,2]$;

La sortie est donc de forme `(2,2,2)` :
\[
Y_{0,:,:}=\begin{bmatrix}1&4\\-1&3\end{bmatrix},\qquad Y_{1,:,:}=\begin{bmatrix}-3&2\\2&2\end{bmatrix}.
\]
Le dernier axe $D=3$ a disparu parce qu'il est contracté; l'axe $H=2$ du poids le remplace. Les dimensions $B=2,T=2$ sont conservées.

## XI. Schéma — axes conservés et axe contracté

```mermaid
flowchart LR
  X["X : (B, T, D)"] --> P["Somme sur d : X[b,t,d] W[d,h]"]
  W["W : (D, H)"] --> P
  D["d : D valeurs appariées"] -. "sommé, disparaît" .-> P
  P --> Y["Y : (B, T, H)"]
```

La flèche pointillée marque l'axe de contraction; elle ne représente pas une copie de X ou W. Pour des opérations plus grandes, écrire les axes avec leurs noms aide à repérer une contraction ou une diffusion erronée.

## XII. Implémentation NumPy reproductible

Les opérations ci-dessous n'utilisent que NumPy et vérifient les formes ainsi que les valeurs calculées à la main. `@` est ici le produit matriciel et `einsum` exprime la même somme avec des indices explicites.

```python
import numpy as np

A = np.array([[1., 2., -1.], [0., 3., 2.]])       # (2, 3)
W = np.array([[2., 0.], [1., -1.], [3., 4.]])      # (3, 2)
Y = A @ W                                           # (2, 2)
assert Y.shape == (2, 2)
np.testing.assert_allclose(Y, [[1., -6.], [9., 5.]])

bias = np.array([10., 20.])                         # (2,)
np.testing.assert_allclose(Y + bias, [[11., 14.], [19., 25.]])

X = np.array([[[1., 2., 0.], [0., 1., 1.]],
              [[-1., 0., 2.], [2., 1., 0.]]])       # (2, 2, 3)
P = np.array([[1., 0.], [0., 2.], [-1., 1.]])       # (3, 2)
Y_at = np.einsum("btd,dh->bth", X, P)              # (2, 2, 2)
np.testing.assert_allclose(Y_at, [[[1., 4.], [-1., 3.]],
                                  [[-3., 2.], [2., 2.]]])
np.testing.assert_allclose(Y_at, X @ P)
print(Y_at)
```

Sortie attendue :

```text
[[[ 1.  4.]
  [-1.  3.]]

 [[-3.  2.]
  [ 2.  2.]]]
```

`np.einsum` ne remplace pas systématiquement `@`: `@` est plus concis pour un produit matriciel standard, tandis que `einsum` décrit explicitement les axes et peut fusionner plusieurs contractions. Pour des grandes expressions, `optimize=True` peut choisir un ordre de contraction différent. Cet ordre peut affecter le coût et les derniers bits d'un calcul flottant, car l'addition machine n'est pas parfaitement associative.

## XIII. Coût, stockage et limites

Un produit `(M,K) @ (K,N)` demande de l'ordre de $MKN$ multiplications et autant d'additions (souvent comptées ensemble comme environ $2MKN$ FLOPs). Ce compte omet le biais, les détails d'implémentation, le mouvement mémoire et l'utilisation éventuelle d'algorithmes spécialisés. Pour une projection batchée `(B,T,D) @ (D,H)`, l'ordre est $B T D H$ produits-accumulations.

Un tenseur dense de $n_1\times\cdots\times n_r$ éléments de taille $s$ octets nécessite $s\prod_i n_i$ octets de données si tout son contenu est matérialisé. Ainsi `(32,128,768)` en float16 représente $32\cdot128\cdot768\cdot2=6\,291,456$ octets, soit 6 MiB (avec 1 MiB = 2^20 octets). Ce n'est que la taille de l'activation seule : gradients, poids, états d'optimiseur, autres activations, alignement, copies et surcharge du runtime s'ajoutent.

La forme décrit les indices logiques. La mémoire réelle est décrite entre autres par le type numérique, les strides et le caractère contigu. Une transposition peut être une vue non contiguë sans déplacer les données; une opération ultérieure peut accepter cette vue, ralentir, ou créer une copie selon la bibliothèque et le noyau. Il ne faut donc pas conclure de `shape` seule au coût complet ou à une copie physique.

Le broadcasting clarifie le code, mais ne rend pas gratuit le résultat de toute opération : si `A` de forme `(B,1,D)` est combiné à `C` de forme `(1,T,D)`, le résultat matérialisé `(B,T,D)` peut être grand. De même, une contraction algébriquement valide peut être sémantiquement mauvaise si les axes ont été nommés de façon incohérente. Les formes sont nécessaires, pas suffisantes.

## XIV. Erreurs fréquentes et méthode de diagnostic

1. **Confondre `*` et `@`.** `*` multiplie élément par élément (avec broadcasting); `@` compose les axes matriciels. Écrire la formule indicée attendue avant de choisir l'opérateur.
2. **Oublier l'axe intérieur.** `(M,K) @ (N,K)` est incompatible en général. Transposer le second opérande donne `(M,K) @ (K,N)` si cela correspond à la formule visée; ne transposez pas pour faire taire une erreur sans vérifier le sens des axes.
3. **Prendre un axe batch pour une matrice.** Dans `(B,T,D)`, les deux derniers axes de `@` sont `(T,D)`, pas `(B,T)`. Les poids `(D,H)` produisent `(B,T,H)` par broadcasting du préfixe de poids.
4. **Ajouter un vecteur de batch au mauvais axe.** `(B,)` s'aligne à droite; pour appliquer une valeur par batch à `(B,T,D)`, utilisez `(B,1,1)`.
5. **Comparer des nombres sans vérifier l'ordre des axes.** `(B,T,D)` et `(B,D,T)` contiennent peut-être autant d'éléments mais ne sont pas interchangeables. Ajoutez des noms d'axes dans les commentaires et inspectez les sorties.
6. **Interpréter `einsum` au jugé.** Repérez les indices répétés entre opérandes (contraction), ceux qui ne sont pas à droite de `->` (réduction), puis écrivez la forme de chaque sortie.
7. **Croire que le nom « tenseur » implique un objet mathématique abstrait.** Un `ndarray` est un tableau typé avec forme et strides; ses axes n'acquièrent le sens de tenseur d'une application qu'avec les conventions du modèle.

Routine courte de débogage : (1) annoter chaque axe et sa taille; (2) traduire l'opération en indices; (3) déduire la forme de sortie; (4) faire un exemple minuscule calculable à la main; (5) vérifier `shape`, `dtype` et, si nécessaire, les strides; (6) comparer le code à la formule.

## XV. Exercices progressifs et corrigés

### Exercice 1 — formes d'une projection

Soient X de forme `(B,T,D)`, W de forme `(D,H)` et b de forme `(H,)`. Donner les formes de `X @ W`, puis de `X @ W + b`. Quel indice est contracté ?

**Corrigé.** Pour chaque `(b,t)`, la somme porte sur l'indice caractéristique d de taille D. `X @ W` a forme `(B,T,H)`. Le biais `(H,)` s'aligne sur le dernier axe et le résultat garde forme `(B,T,H)`. L'indice d disparaît; b,t,h demeurent.

### Exercice 2 — broadcasting sûr

`x` a forme `(5,7,3)`. Indiquer si les additions suivantes sont valides selon NumPy et leur forme de sortie : `x + np.ones((3,))`, `x + np.ones((7,3))`, `x + np.ones((5,))`, et `x + np.ones((5,1,1))`. Lesquelles décrivent un biais par caractéristique ou une valeur par exemple ?

**Corrigé.** `(3,)` donne `(5,7,3)` et est un biais par caractéristique. `(7,3)` donne `(5,7,3)` et applique un biais différent à chaque position et caractéristique, partagé sur le batch. `(5,)` échoue car aligné sur les tailles de droite il est comparé à `(3,)` et `5 != 3`. `(5,1,1)` donne `(5,7,3)` et ajoute une valeur par exemple, diffusée sur T,D. Si D valait accidentellement 5, `(5,)` fonctionnerait mais viserait l'axe D, pas le batch.

### Exercice 3 — calcul matriciel

Calculer
\[
\begin{bmatrix}2&-1&0\\1&1&3\end{bmatrix}
\begin{bmatrix}1&2\\0&-1\\2&1\end{bmatrix}.
\]

**Corrigé.** Les formes sont `(2,3)` et `(3,2)`; le résultat est `(2,2)`. Les quatre produits ligne-colonne valent respectivement $2$, $5$, $7$ et $4$ : $[2,-1,0]\cdot[1,0,2]=2$, $[2,-1,0]\cdot[2,-1,1]=5$, $[1,1,3]\cdot[1,0,2]=7$ et $[1,1,3]\cdot[2,-1,1]=4$. Résultat $\begin{bmatrix}2&5\\7&4\end{bmatrix}$.

### Exercice 4 — batch broadcasting de matrices

`A` a forme `(2,1,4,3)` et `C` forme `(1,5,3,6)`. La multiplication `A @ C` est-elle définie ? Donner la forme de sortie et expliquer quels axes sont contractés et broadcastés.

**Corrigé.** Oui. Les deux derniers axes sont `(4,3)` et `(3,6)` : l'axe de taille 3 est contracté et les axes matriciels de sortie sont `(4,6)`. Les formes de batch `(2,1)` et `(1,5)` se broadcastent en `(2,5)`. La sortie est `(2,5,4,6)`. Ce résultat représente 10 multiplications de matrices `4×3` par `3×6`.

### Exercice 5 — écrire `einsum`

Écrire une expression `einsum` avec sortie explicite pour (a) le produit scalaire de $x_i,y_i$, (b) le produit extérieur $x_i y_j$, (c) la trace $A_{ii}$, (d) une projection `X(B,T,D) @ W(D,H)`.

**Corrigé.** (a) `"i,i->"` donne un scalaire; (b) `"i,j->ij"` donne `(I,J)`; (c) `"ii->"` somme la diagonale; (d) `"btd,dh->bth"` somme `d` et conserve batch, position, sortie.

### Exercice 6 — attention aux indices

On souhaite les scores $S_{bhts}=\sum_d Q_{bhtd}K_{bhsd}$, avec `Q` de forme `(B,H,T,D)` et `K` de forme `(B,H,S,D)`. Donner la notation `einsum` et la forme de sortie. Pourquoi `"bhtd,bhsd->bhtd"` n'est-elle pas l'expression voulue ?

**Corrigé.** L'expression correcte est `"bhtd,bhsd->bhts"` et sa sortie est `(B,H,T,S)`. Le dernier `d` est apparié puis sommé. L'expression proposée conserve `d` au lieu de $s$, et élimine `s` parce que cet indice apparaît dans les entrées mais pas dans la sortie; elle demande donc une autre réduction, de forme `(B,H,T,D)`, qui ne représente pas les scores entre positions.

## XVI. Synthèse, sources et limites

Trois réflexes résument ce chapitre :

- Lire une forme comme une liste d'axes ordonnés et donner un sens à chaque axe.
- Pour `@`, apparier les deux derniers axes matriciels; pour `einsum`, apparier les lettres et identifier les sommes.
- Pour le broadcasting, aligner à droite et vérifier chaque paire de dimensions, puis contrôler la signification scientifique de l'axe diffusé.

**Références consultées le 27 décembre 2026.** Les exemples ont été confrontés à la documentation officielle NumPy : [Broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html), [numpy.matmul](https://numpy.org/doc/stable/reference/generated/numpy.matmul.html) et [numpy.einsum](https://numpy.org/doc/stable/reference/generated/numpy.einsum.html). Ces pages décrivent les conventions utilisées ici; leur disponibilité a été vérifiée par requête HTTP GET. Pour les fondements de l'algèbre linéaire et des tenseurs en apprentissage, voir Goodfellow, Bengio et Courville, *Deep Learning*, 2016, chapitre 2, [Linear Algebra](https://www.deeplearningbook.org/contents/linear_algebra.html), page consultée le même jour. Le chapitre synthétise ces conventions avec des exemples originaux; il ne reproduit aucun support de cours.

**Périmètre.** Les exercices couvrent les formes, le produit matriciel, le broadcasting et les contractions usuelles, pas toute l'algèbre tensorielle abstraite, les produits de Kronecker, les décompositions matricielles ou l'optimisation des noyaux GPU. Les coûts sont des estimations d'ordre de grandeur sous hypothèses denses; ils ne constituent pas une mesure de performance sur un matériel particulier.

## Vérification interne des nombres affichés

Les produits des sections IX et X ont été calculés directement en NumPy à partir des matrices affichées. Les exemples de forme ont été vérifiés avec les règles de broadcasting NumPy et la somme indicée correspond au code présenté. La revue scientifique indépendante a accepté le chapitre pour le périmètre indiqué dans `reviews/calcul-matriciel-tenseurs-review.md`.
