---
id: math-eigenvalues-eigenvectors
subject: "01 — Mathématiques appliquées à l'IA"
title: "Valeurs propres et vecteurs propres"
duration: "2 h 45 (cours, démonstrations et exercices)"
prerequisites:
  - "Matrices carrées, déterminant, noyau et changement de base"
  - "Produit scalaire, valeurs singulières et calcul numérique élémentaire"
objectives:
  - "Définir valeur propre, vecteur propre et espace propre et les relier au déterminant."
  - "Distinguer multiplicités algébrique et géométrique et caractériser la diagonalisation."
  - "Démontrer le théorème spectral réel et distinguer valeurs propres et valeurs singulières."
  - "Analyser avec prudence une itération de puissance ou une dynamique linéaire."
status: "Chapitre rédigé; calculs, corrigés et code vérifiés; revue indépendante acceptée dans le périmètre indiqué"
---

# Valeurs propres et vecteurs propres

> **Fil conducteur.** Une valeur propre décrit l'action d'un endomorphisme sur une direction qui reste inchangée. Les vecteurs propres, s'ils forment une base, simplifient les calculs de puissances et de dynamiques. Une matrice carrée n'a pas toujours une telle base réelle; les matrices symétriques réelles, elles, en ont toujours une orthonormée.

## I. Pourquoi les valeurs propres sont utiles en IA

Les valeurs propres décrivent les directions privilégiées d'une transformation linéaire : une itération répète une transformation, une covariance identifie des directions de variance, et des systèmes dynamiques discrets évoluent selon leurs modes propres. Elles aident également à comprendre l'inversibilité, la stabilité et certaines méthodes numériques.

Mais le vocabulaire doit rester précis. Une valeur propre appartient à une application d'un espace dans lui-même, donc à une matrice carrée. Une valeur singulière est définie pour toute matrice, même rectangulaire. Un spectre ne suffit pas toujours à prédire l'amplification à court terme : la géométrie des vecteurs propres et le conditionnement comptent aussi.

## II. Prérequis et conventions

On considère des matrices carrées $A\in\mathbb R^{n\times n}$, sauf mention d'un passage à $\mathbb C$. Une **valeur propre** est un scalaire $\lambda$ pour lequel il existe un vecteur non nul $v$ satisfaisant $Av=\lambda v$. Le vecteur nul appartient à l'espace propre mais n'est jamais appelé vecteur propre.

Les valeurs propres sont invariantes par changement de base : si $A'=P^{-1}AP$ avec $P$ inversible, les deux matrices représentent le même endomorphisme et ont le même polynôme caractéristique. Les calculs NumPy renvoient des approximations numériques; les démonstrations ci-dessous portent sur les valeurs exactes.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, il faut pouvoir :

1. Traduire $Av=\lambda v$ en équation de noyau puis en équation caractéristique.
2. Construire un espace propre et calculer ses dimensions.
3. Distinguer et comparer multiplicités algébrique et géométrique.
4. Dire quand une matrice est diagonalisable et fournir un contre-exemple.
5. Exploiter les propriétés spectrales d'une matrice symétrique réelle.
6. Distinguer valeurs propres, valeurs singulières et conclusions dynamiques.

## IV. Définition, espace propre et polynôme caractéristique

Pour $A\in\mathbb R^{n\times n}$, un vecteur $v\ne0$ est un vecteur propre associé à $\lambda\in\mathbb R$ si
\[
Av=\lambda v\quad\Longleftrightarrow\quad(A-\lambda I)v=0.
\]
L'**espace propre** associé à $\lambda$ est
\[
E_\lambda=\ker(A-\lambda I)=\{v\in\mathbb R^n:Av=\lambda v\}.
\]
C'est un sous-espace non réduit à $\{0\}$ lorsque $\lambda$ est valeur propre. Chaque multiple non nul d'un vecteur propre est encore propre; une direction propre contient une infinité de représentants.

Un système homogène $(A-\lambda I)v=0$ possède une solution non nulle exactement lorsque $A-\lambda I$ n'est pas inversible, soit
\[
\det(A-\lambda I)=0.
\]
Nous adoptons la convention
\[
\chi_A(t)=\det(tI-A)
\]
pour le **polynôme caractéristique**. Ses racines, prises dans $\mathbb C$, sont les valeurs propres complexes de $A$. La convention $\det(A-tI)$ diffère parfois d'un facteur $(-1)^n$; les racines restent les mêmes. Une matrice réelle peut avoir des valeurs propres complexes et ne posséder aucun vecteur propre réel pour ces valeurs.

Pour une matrice carrée, $0$ est valeur propre exactement lorsque $A$ est singulière : $Av=0$ a alors un vecteur non nul. Cela équivaut à un rang strictement inférieur à $n$.

### Exemple numérique — deux valeurs propres réelles

Soit
\[
A=\begin{bmatrix}2&1\\1&2\end{bmatrix}.
\]
Son polynôme caractéristique est
\[
\chi_A(t)=\det\begin{bmatrix}t-2&-1\\-1&t-2\end{bmatrix}
=(t-2)^2-1=t^2-4t+3=(t-1)(t-3).
\]
Les valeurs propres sont $1$ et $3$. Pour $\lambda=3$, $(A-3I)v=0$ impose $-v_1+v_2=0$, donc $E_3=\operatorname{span}\{(1,1)\}$. Pour $\lambda=1$, $(A-I)v=0$ impose $v_1+v_2=0$, donc $E_1=\operatorname{span}\{(1,-1)\}$. Vérification : $A(1,1)=(3,3)$ et $A(1,-1)=(1,-1)$.

## V. Multiplicités algébrique et géométrique

La **multiplicité algébrique** $m_a(\lambda)$ est l'ordre de la racine $\lambda$ dans $\chi_A$. La **multiplicité géométrique** $m_g(\lambda)$ est la dimension de l'espace propre $E_\lambda$. Sur le corps où la valeur propre est considérée,
\[
1\le m_g(\lambda)\le m_a(\lambda).
\]
L'inégalité de gauche vient de l'existence d'un vecteur propre non nul. Pour la droite, soit $g=\dim E_\lambda$ et choisissons une base de $E_\lambda$, complétée en une base de l'espace entier. Dans cette base, les $g$ premières colonnes de la matrice de l'application sont $\lambda e_1,\ldots,\lambda e_g$; la matrice a une forme par blocs
\[
\begin{bmatrix}\lambda I_g&*\\0&C\end{bmatrix}.
\]
Son polynôme caractéristique se factorise en $(t-\lambda)^g\det(tI-C)$, donc la racine a une multiplicité au moins $g$.

### Contre-exemple numérique — une valeur propre répétée sans assez de vecteurs

Prenons la matrice de Jordan
\[
J=\begin{bmatrix}1&1\\0&1\end{bmatrix},\qquad
\chi_J(t)=(t-1)^2.
\]
La valeur propre $1$ a multiplicité algébrique 2. Pourtant
\[
(J-I)v=0\quad\Longleftrightarrow\quad v_2=0,
\]
donc $E_1=\operatorname{span}\{(1,0)\}$ et $m_g(1)=1$. Il n'y a qu'une direction propre indépendante dans $\mathbb R^2$; $J$ n'est pas diagonalisable.

Si une matrice est réelle mais possède des racines non réelles, on calcule leurs espaces propres dans $\mathbb C^n$ (complexification). Les multiplicités et la diagonalisation doivent toujours être interprétées sur le corps annoncé.

## VI. Diagonalisation : condition, calcul et limite

Une matrice $A\in\mathbb K^{n\times n}$ est **diagonalisable sur $\mathbb K$** si elle est semblable à une matrice diagonale :
\[
A=PDP^{-1},
\]
où les colonnes de $P$ sont une base de vecteurs propres et $D$ contient les valeurs propres correspondantes. Il faut donc $n$ vecteurs propres linéairement indépendants. De façon équivalente, la somme des multiplicités géométriques de toutes les valeurs propres sur $\mathbb K$ vaut $n$. Une condition suffisante fréquente est d'avoir $n$ valeurs propres distinctes, car des vecteurs propres associés à des valeurs propres distinctes sont indépendants; elle n'est pas nécessaire.

Lorsque le polynôme caractéristique se scinde sur le corps $\mathbb K$, la condition pour diagonaliser sur $\mathbb K$ est $m_g(\lambda)=m_a(\lambda)$ pour chaque valeur propre. Le nombre d'occurrences sur la diagonale de $D$ est l'algébrique; le nombre de directions propres disponibles est le géométrique. L'exemple $J$ échoue donc à la condition.

### Exemple numérique — matrice triangulaire diagonalisable non symétrique

Considérons
\[
B=\begin{bmatrix}2&1\\0&3\end{bmatrix}.
\]
Comme $B$ est triangulaire, ses valeurs propres sont ses éléments diagonaux, $2$ et $3$, distincts. Pour $2$, un vecteur propre est $(1,0)$; pour $3$, l'équation $(-x+y)=0$ donne $(1,1)$. Ainsi
\[
P=\begin{bmatrix}1&1\\0&1\end{bmatrix},\qquad
D=\begin{bmatrix}2&0\\0&3\end{bmatrix},\qquad
P^{-1}=\begin{bmatrix}1&-1\\0&1\end{bmatrix},
\]
et le produit $PDP^{-1}=\begin{bmatrix}2&1\\0&3\end{bmatrix}=B$. La matrice est diagonalisable, même si elle n'est pas symétrique. La matrice $P$ n'est pas orthogonale, donc cette diagonalisation n'est pas orthogonale.

Une matrice carrée n'est donc pas automatiquement diagonalisable. Elle peut se décomposer en blocs de Jordan sur $\mathbb C$, mais cette forme plus générale n'est pas une diagonalisation et peut être numériquement sensible. En pratique, même lorsqu'une diagonalisation existe, une matrice $P$ mal conditionnée peut rendre $PDP^{-1}$ instable en calcul flottant.

## VII. Matrices symétriques réelles et théorème spectral

Si $A=A^\top$ est réelle symétrique, alors :

- toutes ses valeurs propres sont réelles;
- elle possède une base orthonormée de vecteurs propres;
- il existe une matrice orthogonale $Q$ et une diagonale réelle $D$ telles que
  \[
  A=QDQ^\top,\qquad Q^\top Q=I.
  \]

**Pourquoi les valeurs propres sont réelles.** Considérons une valeur propre complexe $\lambda$ avec vecteur $z\ne0$ dans $\mathbb C^n$. Comme $A$ est réelle symétrique, elle est hermitienne sur $\mathbb C^n$; $z^*Az$ est réel. Or $z^*Az=\lambda z^*z$, avec $z^*z>0$, donc $\lambda$ est réel. En écrivant $z=x+iy$, on a $Ax=\lambda x$ et $Ay=\lambda y$; au moins l'un de $x,y$ est non nul et fournit un vecteur propre réel.

**Pourquoi les directions distinctes sont orthogonales.** Si $Au=\lambda u$ et $Av=\mu v$, alors, par symétrie,
\[
\lambda u^\top v=(Au)^\top v=u^\top A^\top v=u^\top Av=\mu u^\top v.
\]
Si $\lambda\ne\mu$, $u^\top v=0$. En choisissant un vecteur propre réel unitaire, son orthogonal est invariant par $A$; l'application restreinte y est encore symétrique. Une récurrence en dimension construit une base orthonormée entière. Cela donne la factorisation spectrale $A=QDQ^\top$.

Dans l'exemple symétrique précédent, on peut prendre
\[
q_3=\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\qquad
q_1=\frac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix},\qquad
Q=\begin{bmatrix}q_3&q_1\end{bmatrix}.
\]
Alors $Q^\top Q=I$ et $A=Q\operatorname{diag}(3,1)Q^\top$. Une matrice symétrique est donc toujours diagonalisable, et même orthogonalement; les sous-espaces propres associés à des valeurs distinctes sont orthogonaux. Pour une valeur répétée, on choisit une base orthonormée à l'intérieur de son espace propre.

Si une matrice symétrique est positive semi-définie, ses valeurs propres sont non négatives; elle est définie positive si elles sont toutes strictement positives. Une covariance empirique centrée $C=Z^\top Z/N$ est symétrique positive semi-définie : ses directions propres donnent les composantes principales, et les valeurs propres donnent les variances correspondantes. La conclusion suppose la covariance construite ainsi et n'implique pas que toute matrice de données soit elle-même symétrique.

## VIII. Valeurs propres et valeurs singulières : deux questions distinctes

Pour une matrice carrée $A$, les valeurs propres satisfont $Av=\lambda v$ et peuvent être complexes. Pour n'importe quelle matrice $A\in\mathbb R^{m\times n}$, les **valeurs singulières** sont les $\min(m,n)$ nombres non négatifs obtenus à partir des racines carrées des valeurs propres de $A^\top A$, en gardant les valeurs non nulles et les zéros nécessaires, triés en ordre décroissant :
\[
\sigma_1(A)\ge\cdots\ge\sigma_{\min(m,n)}(A)\ge0.
\]
Elles mesurent l'étirement le long des axes singuliers et donnent la norme spectrale $\sigma_{\max}(A)$. Comme $A^\top A$ est symétrique positive semi-définie, ses valeurs propres sont toujours réelles et non négatives. Si $m<n$, $A^\top A$ possède $n-m$ zéros supplémentaires au-delà de la liste conventionnelle, sans changer les valeurs singulières positives.

Elles ne sont pas, en général, les valeurs propres de $A$. Pour une matrice symétrique positive semi-définie, elles sont égales aux valeurs propres comme multiensembles; pour une matrice symétrique quelconque, elles valent $|\lambda_i|$ comme multiensembles. Pour une matrice non symétrique, il n'y a pas d'égalité générale.

### Exemple — rotation : spectre complexe, valeurs singulières réelles

La rotation de 90 degrés
\[
R=\begin{bmatrix}0&-1\\1&0\end{bmatrix}
\]
a pour polynôme caractéristique $t^2+1$ et valeurs propres $i$ et $-i$ sur $\mathbb C$; elle n'a pas de vecteur propre réel non nul. Pourtant $R^\top R=I$, donc ses deux valeurs singulières sont $1$. Elles sont réelles et décrivent la conservation des longueurs, sans être ses valeurs propres.

## IX. Itération de puissance et dynamique linéaire

Pour un système discret $x_{k+1}=Ax_k$, on a $x_k=A^k x_0$. Si $A=PDP^{-1}$, alors
\[
A^k=PD^kP^{-1},\qquad D^k=\operatorname{diag}(\lambda_1^k,\ldots,\lambda_n^k).
\]
Les modules $|\lambda_i|$ indiquent les taux de croissance ou de décroissance des modes propres. Pour une matrice carrée de dimension finie, si le rayon spectral $\rho(A)=\max_i|\lambda_i|<1$, alors $A^k\to0$. Si $\rho(A)>1$, il existe des directions initiales avec croissance; une condition initiale située exactement dans un sous-espace stable peut toutefois éviter les modes instables. Si $\rho(A)=1$, la convergence et la bornitude dépendent des valeurs propres et des blocs de Jordan : un bloc non trivial associé à un module 1 peut produire une croissance polynomiale en $k$.

L'**itération de puissance** répète $x_{k+1}=Ax_k$ puis normalise $x_{k+1}$. Pour une matrice diagonalisable ayant une valeur propre dominante réelle, simple et strictement plus grande en module que les autres, un point initial avec une composante non nulle dans sa direction converge après normalisation vers cette direction (au signe près si la valeur propre dominante est négative). Un départ orthogonal à cette direction ne la découvrira pas; des valeurs dominantes de même module peuvent empêcher une convergence de direction unique.

### Exemple calculable — convergence pour une matrice diagonale

Prenons $A=\operatorname{diag}(3,1)$ et $x_0=(1,2)$. Après $k$ étapes sans normalisation,
\[
A^kx_0=(3^k,2).
\]
Après normalisation, la seconde coordonnée tend vers 0 et la direction tend vers $(1,0)$, vecteur propre de valeur propre dominante 3. Le rapport de la composante secondaire à la première est $2/3^k$; ici la convergence est exactement dictée par $|1/3|^k$.

Le spectre seul peut sous-estimer l'amplification transitoire d'une matrice non normale. Par exemple, $N=\begin{bmatrix}0&M\\0&0\end{bmatrix}$ a seulement la valeur propre 0 et $N^2=0$, mais $\|N(0,1)\|_2=|M|$. Un grand $M$ produit une forte amplification à la première étape malgré un rayon spectral nul. La stabilité asymptotique et la sensibilité à horizon fini sont donc deux questions différentes.

## X. Schéma — de la direction propre à la dynamique

```mermaid
flowchart LR
  A["A carré : V → V"] --> E["Av = λv, v ≠ 0"]
  E --> K["(A − λI)v = 0"]
  K --> C["det(λI − A) = 0"]
  C --> S["Valeurs propres et espaces propres"]
  S --> D["Si assez de directions indépendantes : A = PDP⁻¹"]
  D --> T["Aᵏ = PDᵏP⁻¹ : modes λᵏ"]
  S --> Q["Si A = Aᵀ réelle : Q orthogonale, A = QDQᵀ"]
```

Le diagramme donne les implications dans le sens du calcul : résoudre le déterminant identifie les valeurs possibles, mais il faut encore calculer les espaces propres et vérifier qu'ils fournissent assez de directions.

## XI. Vérification NumPy reproductible

```python
import numpy as np

# Exemple symétrique : valeurs propres réelles et vecteurs orthonormés
A = np.array([[2., 1.], [1., 2.]])
values, vectors = np.linalg.eigh(A)  # valeurs triées en ordre croissant
np.testing.assert_allclose(values, [1., 3.])
np.testing.assert_allclose(vectors.T @ vectors, np.eye(2), atol=1e-14)
np.testing.assert_allclose(A @ vectors, vectors * values)
np.testing.assert_allclose(np.poly(A), [1., -4., 3.])

# Matrice défective : algébrique 2, géométrique 1
J = np.array([[1., 1.], [0., 1.]])
np.testing.assert_allclose(np.linalg.eigvals(J), [1., 1.])
assert np.linalg.matrix_rank(J - np.eye(2)) == 1
geometric_multiplicity = 2 - np.linalg.matrix_rank(J - np.eye(2))
assert geometric_multiplicity == 1

# Matrice triangulaire non symétrique, mais diagonalisable
B = np.array([[2., 1.], [0., 3.]])
P = np.array([[1., 1.], [0., 1.]])
D_eig = np.diag([2., 3.])
np.testing.assert_allclose(P @ D_eig @ np.linalg.inv(P), B)
np.testing.assert_allclose(np.poly(B), [1., -5., 6.])

# Rotation : valeurs propres complexes, valeurs singulières égales à 1
R = np.array([[0., -1.], [1., 0.]])
eig_R = np.linalg.eigvals(R)
np.testing.assert_allclose(np.sort_complex(eig_R), [-1j, 1j])
np.testing.assert_allclose(np.linalg.svd(R, compute_uv=False), [1., 1.])

# Itération de puissance sur diag(3,1), départ avec composante dominante non nulle
D = np.diag([3., 1.])
x = np.array([1., 2.])
for _ in range(8):
    x = D @ x
x = x / np.linalg.norm(x)
assert x[0] > 0.999999
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.` Les signes des vecteurs propres renvoyés par un solveur ne sont pas uniques; l'ordre peut aussi varier selon la fonction et la plateforme. Le script teste des propriétés invariantes et des valeurs, pas une convention arbitraire de signe.

## XII. Méthode de diagnostic et erreurs fréquentes

1. **Vérifier que l'application est un endomorphisme.** Une matrice rectangulaire n'a pas de spectre propre ordinaire; étudier plutôt ses valeurs singulières ou une autre construction spécifiée.
2. **Exclure le vecteur nul.** La condition $Av=\lambda v$ avec $v=0$ est vraie pour tous les $\lambda$; un vecteur propre doit être non nul.
3. **Passer du déterminant à l'espace propre.** Les racines de $\chi_A$ donnent les valeurs propres; résoudre $(A-\lambda I)v=0$ donne les directions et leur multiplicité géométrique.
4. **Comparer les deux multiplicités.** Une racine répétée n'offre pas automatiquement plusieurs directions propres; vérifier le rang ou le noyau.
5. **Annoncer le corps.** Une matrice réelle peut avoir des valeurs propres complexes; la diagonalisation réelle et la diagonalisation complexe ne sont pas la même propriété.
6. **Ne pas remplacer valeur propre par valeur singulière.** Les valeurs propres peuvent être complexes ou négatives; les valeurs singulières sont réelles, non négatives et définies pour les matrices rectangulaires.
7. **Ne pas conclure de stabilité d'une seule étape.** Pour une dynamique, examiner le rayon spectral, les blocs propres, les projections de l'état initial et les effets transitoires.
8. **Tenir compte du conditionnement.** Des vecteurs propres presque colinéaires rendent la base $P$ mal conditionnée et amplifient les erreurs de calcul, même si la diagonalisation existe exactement.

## XIII. Exercices progressifs et corrigés

### Exercice 1 — polynôme caractéristique et espaces propres

Pour $A=\begin{bmatrix}4&0\\0&-1\end{bmatrix}$, donner $\chi_A(t)$, les valeurs propres et une base de chaque espace propre.

**Corrigé.** $\chi_A(t)=(t-4)(t+1)$. Les valeurs propres sont 4 et $-1$. $E_4=\operatorname{span}\{(1,0)\}$ et $E_{-1}=\operatorname{span}\{(0,1)\}$.

### Exercice 2 — multiplicité et diagonalisation

Pour $J=\begin{bmatrix}5&2\\0&5\end{bmatrix}$, calculer la multiplicité algébrique et géométrique de 5. Est-ce diagonalisable ?

**Corrigé.** $\chi_J(t)=(t-5)^2$, donc multiplicité algébrique 2. L'équation $(J-5I)v=0$ est $2v_2=0$, donc l'espace propre est engendré par $(1,0)$ et la multiplicité géométrique vaut 1. Il n'y a pas deux vecteurs propres indépendants : $J$ n'est pas diagonalisable.

### Exercice 3 — diagonalisable sans symétrie

Pour $B=\begin{bmatrix}2&1\\0&3\end{bmatrix}$, donner les valeurs propres et des vecteurs propres, puis construire $P,D$ tels que $B=PDP^{-1}$.

**Corrigé.** Les valeurs propres sont 2 et 3. On peut prendre $v_2=(1,0)$ et $v_3=(1,1)$. Alors $P=\begin{bmatrix}1&1\\0&1\end{bmatrix}$, $D=\operatorname{diag}(2,3)$ et $P^{-1}=\begin{bmatrix}1&-1\\0&1\end{bmatrix}$. Le calcul donne $PDP^{-1}=B$. La matrice est triangulaire mais pas symétrique; elle est néanmoins diagonalisable car ses valeurs propres sont distinctes.

### Exercice 4 — symétrie et orthogonalité

Pour $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$, calculer les valeurs propres et montrer que des vecteurs propres associés sont orthogonaux.

**Corrigé.** $\chi_A(t)=(t-1)(t-3)$. On peut choisir $v_1=(1,-1)$ pour $\lambda=1$ et $v_3=(1,1)$ pour $\lambda=3$. Leur produit scalaire vaut $1-1=0$. Après normalisation, ils forment les colonnes d'une matrice orthogonale $Q$, et $A=Q\operatorname{diag}(1,3)Q^\top$ si on choisit l'ordre correspondant.

### Exercice 5 — valeurs propres ou valeurs singulières

Pour $R=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$, calculer les valeurs propres sur $\mathbb C$ et les valeurs singulières.

**Corrigé.** $\chi_R(t)=t^2+1$, donc $\lambda=\pm i$. Comme $R^\top R=I$, les valeurs propres de $R^\top R$ sont toutes 1; les valeurs singulières sont leurs racines, soit $(1,1)$. La matrice n'a pas de vecteur propre réel non nul.

### Exercice 6 — puissance et condition initiale

Pour $A=\operatorname{diag}(3,1)$, comparer les directions de $A^k(1,2)$ et $A^k(0,2)$ lorsque $k$ augmente. Quelle hypothèse de l'itération de puissance échoue dans le second cas ?

**Corrigé.** $A^k(1,2)=(3^k,2)$; après normalisation, la direction tend vers $(1,0)$, l'espace propre dominant de valeur 3. En revanche $A^k(0,2)=(0,2)$ pour tout $k$ : l'état initial n'a aucune composante selon le vecteur propre dominant. La condition de projection non nulle sur le mode dominant échoue.

## XIV. Synthèse, sources et limites

- Les valeurs propres sont les racines du polynôme caractéristique et possèdent des espaces propres non triviaux.
- La multiplicité géométrique est entre 1 et la multiplicité algébrique; la diagonalisation exige assez de vecteurs propres indépendants.
- Une matrice réelle symétrique a des valeurs propres réelles et une base orthonormée de vecteurs propres.
- Les valeurs singulières viennent de $A^\top A$; elles sont réelles et non négatives, même lorsque les valeurs propres sont complexes.
- Les spectres éclairent les dynamiques mais ne suffisent pas à eux seuls pour la stabilité transitoire ou le conditionnement numérique.

**Références consultées le 27 décembre 2026.** Les notions spectrales et leurs applications en apprentissage sont mises en contexte par Goodfellow, Bengio et Courville, *Deep Learning* (2016), chapitre 2, [Linear Algebra](https://www.deeplearningbook.org/contents/linear_algebra.html). Les comportements numériques employés ici sont documentés par NumPy [`numpy.linalg.eig`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.eig.html), [`numpy.linalg.eigh`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.eigh.html), [`numpy.linalg.svd`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html) et [`numpy.poly`](https://numpy.org/doc/stable/reference/generated/numpy.poly.html). Les liens ont répondu HTTP 200 au contrôle. Les exemples et démonstrations sont originaux; la disponibilité d'une page ne valide pas toute son interprétation.

**Périmètre.** Le chapitre traite des matrices carrées réelles et de leur complexification, de la diagonalisation, du cas symétrique, des valeurs singulières et de dynamiques linéaires finies. Il ne couvre pas la forme de Jordan en détail, les opérateurs compacts, les problèmes aux valeurs propres généralisés ni les algorithmes numériques avancés. Les calculs NumPy sont approchés et la stabilité d'un algorithme dépend aussi de la précision, de l'échelle et du conditionnement.

## Vérification interne des nombres affichés

Les polynômes caractéristiques, vecteurs propres, factorisations de matrices, multiplicités et itération diagonale ont été recalculés à la main. Le bloc NumPy vérifie le cas symétrique, le contre-exemple défectif, le spectre complexe de la rotation et l'itération de puissance; la revue indépendante a vérifié ces calculs, les six corrigés et les cinq références dans le périmètre indiqué.
