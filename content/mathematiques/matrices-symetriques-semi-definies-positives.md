---
id: math-symmetric-positive-semidefinite-matrices
subject: "01 — Mathématiques appliquées à l'IA"
title: "Matrices symétriques et semi-définies positives"
duration: "2 h 45 (cours, démonstrations et exercices)"
prerequisites:
  - "Formes bilinéaires et quadratiques élémentaires"
  - "Valeurs propres, vecteurs propres, Gram et covariance"
objectives:
  - "Distinguer symétrie, semi-définie positivité et définie positivité."
  - "Relier une forme quadratique aux valeurs propres et à des tests de petites matrices."
  - "Appliquer Cholesky en énonçant ses hypothèses et traiter le cas singulier."
  - "Comprendre pourquoi Gram et covariance sont PSD et quand ils sont singuliers."
status: "Chapitre rédigé; démonstrations, calculs, corrigés et code vérifiés; revue indépendante acceptée dans le périmètre indiqué"
---

# Matrices symétriques et semi-définies positives

> **Fil conducteur.** La symétrie est une propriété des coefficients; la positivité semi-définie est une propriété de toutes les valeurs d'une forme quadratique. Une covariance et une matrice de Gram sont des exemples structurés de matrices PSD, mais le mot PSD ne donne pas à lui seul une interprétation statistique.

## I. Pourquoi ces matrices sont importantes en IA

Les matrices symétriques et semi-définies positives (PSD) apparaissent dans les covariances, matrices de Gram, noyaux, problèmes quadratiques, méthodes de moindres carrés et approximations locales par Hessienne. Leurs valeurs propres sont réelles; les critères PSD permettent de vérifier qu'une quantité appelée « variance », « énergie » ou « courbure » ne prend pas de valeur négative.

Les confusions ont des conséquences concrètes. Une matrice symétrique peut être indéfinie. Une matrice PSD peut avoir des valeurs propres nulles et ne pas être inversible. Une covariance est PSD par construction, mais peut être singulière lorsque certaines variables sont dépendantes ou qu'il y a trop peu d'observations.

## II. Prérequis et conventions

Le chapitre porte sur les matrices réelles $A\in\mathbb R^{n\times n}$. Une matrice est **symétrique** si $A=A^\top$. Toute mention de PSD ou définie positive concerne ici une matrice réelle symétrique. Pour les matrices complexes, il faut remplacer la symétrie par la propriété hermitienne $A=A^*$ et la forme $x^\top Ax$ par $z^*Az$; les critères s'étendent à ce cadre, mais nous ne mélangeons pas les deux corps dans les démonstrations.

Un vecteur $x$ est une colonne. La **forme quadratique** associée à une matrice symétrique $A$ est $q_A(x)=x^\top Ax$. Une **forme bilinéaire** symétrique associée est $B_A(x,y)=x^\top Ay$. Les coordonnées d'un vecteur peuvent dépendre d'une base; le signe de $q_A(x)$ ne dépend pas du choix d'une base inversible.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, il faut pouvoir :

1. Construire une forme bilinéaire et une forme quadratique à partir d'une matrice.
2. Classer une matrice réelle symétrique comme PSD, PD ou indéfinie.
3. Relier cette classification au spectre et aux tests de petites matrices.
4. Construire et interpréter une décomposition de Cholesky, y compris singulière.
5. Justifier la positivité d'une matrice de Gram et d'une covariance.
6. Décrire les limites d'une positivité exacte en calcul flottant et en application.

## IV. Formes bilinéaires et quadratiques

Une application $B:\mathbb R^n\times\mathbb R^n\to\mathbb R$ est **bilinéaire** si elle est linéaire en chaque argument pris séparément. Tout choix de matrice $A$ définit
\[
B_A(x,y)=x^\top Ay.
\]
Cette forme est symétrique, $B_A(x,y)=B_A(y,x)$ pour tous $x,y$, exactement lorsque $A=A^\top$. En effet, $x^\top Ay=y^\top Ax=x^\top A^\top y$ pour tout $x,y$ implique $A=A^\top$.

La forme quadratique associée est
\[
q_A(x)=B_A(x,x)=x^\top Ax.
\]
Si $A$ n'est pas symétrique, cette expression ne voit que sa partie symétrique $S=(A+A^\top)/2$ :
\[
x^\top Ax=x^\top Sx.
\]
La partie antisymétrique $K=(A-A^\top)/2$ vérifie $K^\top=-K$ et $x^\top Kx=0$, car ce scalaire est égal à son opposé. Ainsi, on peut associer une forme quadratique à une matrice quelconque, mais les critères « PSD/PD de $A$ » sont formulés ici pour une matrice symétrique. Il ne faut pas conclure de $x^\top Ax\ge0$ que la matrice non symétrique originale est PSD au sens symétrique.

Pour une forme bilinéaire symétrique, la forme quadratique détermine $B$ par polarisation :
\[
B(x,y)=\frac14\big(q(x+y)-q(x-y)\big).
\]
L'identité vient du développement de $q(x+y)$ et $q(x-y)$; leur différence vaut $4B(x,y)$.

Lors d'un changement de coordonnées $x=Pz$ avec $P$ inversible, on obtient $q(x)=z^\top(P^\top A P)z$. La nouvelle matrice de forme est $A'=P^\top A P$ (congruence); la symétrie et les propriétés PSD/PD sont conservées. En général, les valeurs propres ne sont pas conservées sous une congruence arbitraire, même si le nombre de signes positifs/négatifs est invariant (loi d'inertie de Sylvester).

## V. PSD, PD et indéfinitude

Pour une matrice réelle symétrique $A$ :

- **semi-définie positive (PSD)** : $x^\top Ax\ge0$ pour tout $x$;
- **définie positive (PD)** : $x^\top Ax>0$ pour tout $x\ne0$;
- **semi-définie négative** : $x^\top Ax\le0$ pour tout $x$;
- **définie négative** : $x^\top Ax<0$ pour tout $x\ne0$;
- **indéfinie** : il existe $u,v$ tels que $u^\top Au>0$ et $v^\top Av<0$.

La matrice nulle est à la fois PSD et semi-définie négative, mais n'est ni PD ni définie négative. Une matrice PD est automatiquement PSD; la réciproque échoue lorsque l'on a une direction non nulle d'énergie nulle.

### Critère spectral — seulement pour une matrice symétrique réelle

Le théorème spectral donne une matrice orthogonale $Q$ et une diagonale réelle $\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$ telles que $A=Q\Lambda Q^\top$. En posant $y=Q^\top x$,
\[
q_A(x)=x^\top Q\Lambda Q^\top x
=y^\top\Lambda y=\sum_{i=1}^{n}\lambda_i y_i^2.
\]
Comme $Q$ parcourt bijectivement les vecteurs, on en déduit :

| Propriété de $A=A^\top$ | Critère sur ses valeurs propres |
|---|---|
| PSD | toutes $\lambda_i\ge0$ |
| PD | toutes $\lambda_i>0$ |
| semi-définie négative | toutes $\lambda_i\le0$ |
| définie négative | toutes $\lambda_i<0$ |
| indéfinie | au moins une positive et une négative |

Un zéro propre caractérise une direction non nulle de forme quadratique nulle et rend $A$ singulière. Pour une matrice PSD, $x^\top Ax=0$ équivaut même à $Ax=0$, car dans la base propre seuls les coefficients $y_i$ correspondant à $\lambda_i>0$ doivent être nuls.

### Exemple — symétrique ne veut pas dire PSD

Soit $A=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$. Elle est symétrique, mais pour $e_1=(1,0)^\top$, $q(e_1)=1$, tandis que $q(e_2)=-1$. Elle est indéfinie. En revanche, $G=\begin{bmatrix}1&1\\1&1\end{bmatrix}$ est symétrique PSD car $q_G(x,y)=(x+y)^2\ge0$; ses valeurs propres sont $2$ et $0$, donc elle est singulière et pas PD.

## VI. Critères pratiques et tests pour petites matrices

### Matrice symétrique $2\times2$

Pour $A=\begin{bmatrix}a&b\\b&c\end{bmatrix}$, on a
\[
q_A(x,y)=ax^2+2bxy+cy^2.
\]
Les critères équivalents sont :

- **PSD** si et seulement si $a\ge0$, $c\ge0$ et $ac-b^2\ge0$;
- **PD** si et seulement si $a>0$ et $ac-b^2>0$ (critère de Sylvester pour le cas défini positif).

Quand $a>0$, compléter le carré donne $q_A=a(x+(b/a)y)^2+(c-b^2/a)y^2$, ce qui montre les conditions strictes. Pour le cas PSD avec $a=0$, le déterminant impose $b=0$, puis il faut $c\ge0$; la condition symétrique avec $c=0$ est analogue. On peut aussi employer le critère spectral.

### Mineurs principaux : une différence importante

Pour une matrice réelle symétrique, PSD équivaut à la non-négativité de **tous les mineurs principaux**, pas uniquement des mineurs principaux dominants. PD équivaut à la positivité stricte de tous les mineurs principaux dominants (critère de Sylvester). Une condition nécessaire n'est pas automatiquement suffisante : pour
\[
A=\begin{bmatrix}0&0\\0&-1\end{bmatrix},
\]
les deux mineurs dominants valent $0$ et $0$, mais $e_2^\top A e_2=-1$; $A$ n'est pas PSD. Il serait donc erroné d'accepter « tous les mineurs dominants sont non négatifs » comme test général PSD.

Pour des matrices plus grandes, le calcul du spectre ou une factorisation adaptée est généralement plus praticable qu'énumérer tous les mineurs. En flottant, une valeur propre calculée de $-10^{-14}$ peut être un bruit d'arrondi autour de zéro ou un signe réel; annoncer l'échelle et la tolérance.

## VII. Décomposition de Cholesky

Pour une matrice réelle symétrique **définie positive**, il existe une unique matrice triangulaire inférieure $L$ à diagonale strictement positive telle que
\[
A=LL^\top.
\]
Cette décomposition évite de calculer explicitement les vecteurs propres pour résoudre certains systèmes. Si $A=LL^\top$ avec $L$ inversible, alors $x^\top Ax=\|L^\top x\|_2^2>0$ pour $x\ne0$, ce qui explique la nécessité de la positivité stricte dans le cas d'un facteur inversible.

Une matrice PSD singulière admet également un facteur triangulaire inférieur dans la théorie exacte, mais les pivots n'ont plus tous besoin d'être strictement positifs. Le Cholesky classique des bibliothèques attend généralement une matrice PD et peut échouer sur une matrice PSD singulière; un algorithme semidéfini ou avec pivotage doit traiter les pivots nuls de façon contrôlée. Les facteurs ne sont plus uniques si l'on autorise une diagonale nulle :
\[
\begin{bmatrix}0&0\\0&1\end{bmatrix}
=\begin{bmatrix}0&0\\t&\sqrt{1-t^2}\end{bmatrix}
\begin{bmatrix}0&t\\0&\sqrt{1-t^2}\end{bmatrix},\qquad 0\le t\le1.
\]
Le facteur de rang révélateur issu d'une SVD ou d'une factorisation pivotée peut être plus utile si la matrice est singulière ou presque.

### Exemple — Cholesky d'une matrice PD

Pour $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$, les mineurs dominants sont $2>0$ et $\det A=3>0$, donc elle est PD. Le calcul donne
\[
L=\begin{bmatrix}\sqrt2&0\\1/\sqrt2&\sqrt{3/2}\end{bmatrix},\qquad
LL^\top=\begin{bmatrix}2&1\\1&2\end{bmatrix}.
\]
La diagonale de $L$ est strictement positive. La même matrice est Gram : $A=X^\top X$ pour $X=\begin{bmatrix}1&1\\1&0\\0&1\end{bmatrix}$.

## VIII. Matrices de Gram et covariances

### Matrice de Gram

Pour des vecteurs $z_1,\ldots,z_N\in\mathbb R^d$, leur matrice de Gram est $G_{ij}=z_i^\top z_j$. Si $Z$ est la matrice dont les lignes sont $z_i^\top$, alors $G=ZZ^\top$. Pour tout $c\in\mathbb R^N$,
\[
c^\top Gc=c^\top ZZ^\top c=\|Z^\top c\|_2^2\ge0.
\]
Donc une matrice de Gram est toujours PSD. Elle est PD exactement lorsque les vecteurs $z_i$ sont linéairement indépendants; si $N>d$, ils ne peuvent pas être tous indépendants et $G$ est nécessairement singulière. Les matrices de noyau en méthodes à noyaux suivent le même principe, à condition que la fonction de noyau soit effectivement positive définie au sens requis.

### Matrice de covariance

Pour un vecteur aléatoire réel $X\in\mathbb R^d$ de moyenne finie $\mu$ et de second moment fini, sa covariance est
\[
\operatorname{Cov}(X)=\mathbb E[(X-\mu)(X-\mu)^\top].
\]
Elle est symétrique, et pour tout $a$,
\[
a^\top\operatorname{Cov}(X)a=\mathbb E[(a^\top(X-\mu))^2]
=\operatorname{Var}(a^\top X)\ge0.
\]
La covariance est donc PSD. Elle est PD si et seulement si aucune combinaison linéaire non nulle de coordonnées n'est constante presque sûrement; des variables redondantes ou constantes la rendent singulière.

Pour des données centrées $Z\in\mathbb R^{N\times d}$, la covariance empirique a la forme $Z^\top Z/(N-1)$ (convention non biaisée, $N>1$) ou $Z^\top Z/N$ (convention population). Les deux sont PSD, car ce sont des multiples positifs d'une matrice de Gram. Le centrage impose une dépendance entre les lignes et le rang est au plus $N-1$; si $d>N-1$, la covariance empirique ne peut pas être PD. Une matrice PSD quelconque ne porte toutefois pas, à elle seule, une interprétation de covariance : il faut une variable ou un jeu de données et une convention d'estimation.

### Applications avec leurs limites

- En PCA, les directions propres d'une covariance PSD sont des axes de variance; les valeurs propres sont des variances non négatives. Une covariance singulière peut être normale en grande dimension ou avec des variables redondantes.
- En optimisation, une Hessienne symétrique PSD indique une courbure locale non négative dans toutes les directions. Au minimum local intérieur d'une fonction deux fois différentiable, la Hessienne est nécessairement PSD, mais cette condition seule ne prouve pas qu'on a un minimum (par exemple $f(x)=x^3$ a Hessienne nulle en 0 sans minimum). Pour une fonction $C^2$, une Hessienne PD en un point stationnaire ($\nabla f=0$) est une condition suffisante de minimum local strict. La condition de stationnarité est essentielle : une Hessienne positive ne compense pas une pente non nulle.
- Une matrice de Gram ou de noyau PSD garantit des produits quadratiques non négatifs, mais un noyau calculé/approché peut perdre cette propriété à cause d'une mauvaise définition ou d'erreurs numériques.
- Cholesky est pratique pour les systèmes et certaines distributions gaussiennes, mais les variances nulles demandent un traitement singulier explicite; ajouter arbitrairement un terme diagonal change le modèle et doit être justifié.

## IX. Figure — de la forme quadratique aux facteurs

```mermaid
flowchart LR
  A["A = Aᵀ réel"] --> Q["q(x) = xᵀ A x"]
  Q --> E["Spectre réel λᵢ"]
  E --> P["λᵢ ≥ 0 ⇔ PSD"]
  E --> D["λᵢ > 0 ⇔ PD"]
  P --> G["Gram / covariance : q(x) ≥ 0"]
  D --> C["Cholesky unique : A = LLᵀ, diag(L) > 0"]
  P -. "si singulière : pivots nuls" .-> S["facteur semidéfini / pivoté"]
```

La première case est une hypothèse : le critère spectral affiché ne s'applique pas en tant que tel à une matrice non symétrique générale.

## X. Vérification NumPy reproductible

```python
import numpy as np

# Symétrique PD : spectre positif et Cholesky
A = np.array([[2., 1.], [1., 2.]])
assert np.array_equal(A, A.T)
np.testing.assert_allclose(np.linalg.eigvalsh(A), [1., 3.])
L = np.linalg.cholesky(A)
np.testing.assert_allclose(L @ L.T, A)
np.testing.assert_allclose(L, [[np.sqrt(2.), 0.],
                               [1. / np.sqrt(2.), np.sqrt(1.5)]])

# PSD singulière : Gram et covariance d'échantillons centrés
G = np.array([[1., 1.], [1., 1.]])
np.testing.assert_allclose(np.linalg.eigvalsh(G), [0., 2.])
assert np.linalg.matrix_rank(G) == 1
Z = np.array([[1., -1.], [0., 0.], [-1., 1.]])
assert np.allclose(Z.mean(axis=0), [0., 0.])
cov = Z.T @ Z / (len(Z) - 1)
np.testing.assert_allclose(cov, [[1., -1.], [-1., 1.]])
np.testing.assert_allclose(np.linalg.eigvalsh(cov), [0., 2.])

# Indéfinie : la forme quadratique prend les deux signes
H = np.diag([1., -1.])
assert np.array_equal(H, H.T)
assert np.array_equal(np.linalg.eigvalsh(H), [-1., 1.])
assert np.array_equal(np.array([1., 0.]) @ H @ np.array([1., 0.]), 1.)
assert np.array_equal(np.array([0., 1.]) @ H @ np.array([0., 1.]), -1.)

# Une matrice PSD singulière peut avoir plusieurs facteurs triangulaires
L0 = np.array([[0., 0.], [0.6, 0.8]])
np.testing.assert_allclose(L0 @ L0.T, np.diag([0., 1.]))
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.` `eigvalsh` est conçu pour les matrices symétriques/Hermitiennes. Dans le code flottant, la symétrie peut être altérée par arrondi; il faut contrôler l'écart $\|A-A^\top\|$ et l'échelle avant de symétriser ou de tolérer une petite valeur propre négative. Ne remplacer une valeur négative par zéro que si le modèle d'erreur et l'usage le justifient.

## XI. Méthode de diagnostic et erreurs fréquentes

1. **Vérifier la symétrie avant les critères PSD.** Pour une matrice non symétrique, diagonaliser ses valeurs propres ne répond pas directement à la positivité de $x^\top Ax$; cette forme dépend de sa partie symétrique.
2. **Tester tous les vecteurs, pas quelques directions.** Deux ou trois essais numériques ne prouvent pas $x^\top Ax\ge0$ pour tout $x$; utiliser le critère spectral ou une factorisation exacte.
3. **Distinguer PSD de PD.** Une seule valeur propre nulle peut préserver la positivité tout en rendant la matrice singulière; elle empêche Cholesky avec pivots strictement positifs.
4. **Ne pas utiliser les mineurs dominants non négatifs pour PSD.** Ce critère est suffisant pour PD si les mineurs dominants sont strictement positifs; PSD exige tous les mineurs principaux non négatifs ou un critère équivalent.
5. **Ne pas confondre Gram, covariance et PSD.** Gram et covariance sont PSD par construction; PSD est une propriété algébrique plus large et ne décrit pas l'origine des données.
6. **Traiter une petite valeur propre négative avec prudence.** Elle peut venir d'un arrondi, d'une erreur de construction, d'un mauvais centrage ou d'une matrice réellement indéfinie.
7. **Annoncer les conventions d'échantillonnage.** Pour une covariance empirique, nommer le dénominateur $N$ ou $N-1$, le centrage, les unités et les dimensions.
8. **Nommer le corps.** Les critères présentés supposent une matrice réelle symétrique; dans le cas complexe, employer une matrice hermitienne et $z^*Az$.

## XII. Exercices progressifs et corrigés

### Exercice 1 — forme quadratique et spectre

Classer $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$ et écrire sa forme quadratique sous une forme qui montre sa positivité.

**Corrigé.** Les valeurs propres sont 1 et 3, donc $A$ est PD. La forme vaut $2x^2+2xy+2y^2$. On peut écrire $x^2+y^2+(x+y)^2$, qui est strictement positif dès que $(x,y)\ne(0,0)$.

### Exercice 2 — symétrique et indéfinie

Classer $B=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$ et donner des vecteurs témoins des deux signes.

**Corrigé.** $B$ est symétrique, mais son spectre est $(1,-1)$; elle est indéfinie. $e_1^\top Be_1=1>0$, alors que $e_2^\top Be_2=-1<0$.

### Exercice 3 — PSD singulière

Pour $G=\begin{bmatrix}1&1\\1&1\end{bmatrix}$, calculer $q_G(x,y)$, le spectre et le rang. Est-elle PD ?

**Corrigé.** $q_G=x^2+2xy+y^2=(x+y)^2\ge0$. Les valeurs propres sont 2 et 0; le rang vaut 1. Elle est PSD mais pas PD, car $G(1,-1)^\top=0$ pour un vecteur non nul.

### Exercice 4 — test $2\times2$

Classer $C=\begin{bmatrix}4&2\\2&1\end{bmatrix}$. Utiliser les mineurs et une forme factorisée.

**Corrigé.** $a=4\ge0$, $c=1\ge0$, et $ac-b^2=4-4=0$, donc PSD. Sa forme est $4x^2+4xy+y^2=(2x+y)^2$. Elle est singulière (rang 1), donc pas PD.

### Exercice 5 — Gram et covariance

Soient des données centrées $Z=\begin{bmatrix}1&-1\\0&0\\-1&1\end{bmatrix}$. Calculer la covariance empirique non biaisée, son rang et expliquer sa singularité.

**Corrigé.** $Z^\top Z=\begin{bmatrix}2&-2\\-2&2\end{bmatrix}$; diviser par $N-1=2$ donne $S=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$. Ses valeurs propres sont 0 et 2, donc son rang est 1. La deuxième caractéristique est l'opposée exacte de la première; il n'existe qu'une seule direction de variation.

### Exercice 6 — Cholesky

Construire un facteur de Cholesky pour $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$ et vérifier les conditions d'existence de la version classique.

**Corrigé.** Les mineurs dominants sont $2>0$ et $3>0$; $A$ est PD. Un facteur triangulaire inférieur est $L=\begin{bmatrix}\sqrt2&0\\1/\sqrt2&\sqrt{3/2}\end{bmatrix}$, dont la diagonale est strictement positive. Le produit $LL^\top$ reconstitue $A$.

### Exercice 7 — partie symétrique

Soit $M=\begin{bmatrix}1&2\\-2&3\end{bmatrix}$. Calculer $x^\top Mx$ pour $x=(1,2)^\top$ et comparer à sa partie symétrique.

**Corrigé.** $Mx=(5,4)^\top$, donc $x^\top Mx=1\cdot5+2\cdot4=13$. La partie symétrique vaut $S=(M+M^\top)/2=\operatorname{diag}(1,3)$; $x^\top Sx=1+3\cdot4=13$. La partie antisymétrique ne contribue pas. Cela ne permet pas de qualifier $M$ elle-même de matrice PSD, car $M\ne M^\top$.

## XIII. Synthèse, sources et limites

- La symétrie ne suffit pas à rendre une matrice PSD; il faut contrôler la forme quadratique ou les valeurs propres.
- Pour une matrice réelle symétrique, PSD équivaut à $\lambda_i\ge0$, et PD à $\lambda_i>0$.
- Cholesky classique avec diagonale strictement positive exige la définie positivité; un cas PSD singulier requiert un traitement des pivots nuls.
- Les matrices de Gram et de covariance sont PSD par construction; leur singularité a des interprétations de dépendance/rang.
- Un calcul flottant avec une petite valeur propre négative doit être interprété en fonction de l'échelle, de la tolérance et du modèle.

**Références consultées le 27 décembre 2026.** Les propriétés des formes quadratiques et des matrices positives s'inscrivent dans Goodfellow, Bengio et Courville, *Deep Learning* (2016), chapitre 2, [Linear Algebra](https://www.deeplearningbook.org/contents/linear_algebra.html), ainsi que MIT OpenCourseWare, *18.06 Linear Algebra*, Spring 2010 ([cours](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)). Les conventions de calcul sont documentées dans NumPy [`numpy.linalg.eigvalsh`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.eigvalsh.html), [`numpy.linalg.cholesky`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.cholesky.html) et [`numpy.cov`](https://numpy.org/doc/stable/reference/generated/numpy.cov.html). Les URLs ont répondu HTTP 200 au contrôle. Les exemples et démonstrations sont originaux; l'accès HTTP ne valide pas toute l'interprétation scientifique.

**Périmètre.** Le chapitre traite des matrices réelles symétriques de dimension finie et des formes quadratiques associées. Il ne couvre pas les matrices hermitiennes en détail, la loi d'inertie de Sylvester et ses démonstrations, les noyaux de Mercer en dimension infinie, ni les algorithmes de factorisation à grande échelle. Les tests de positivité numérique dépendent des tolérances et de la précision machine.

## Vérification interne des nombres affichés

Les spectres et formes quadratiques des exemples, la factorisation de Cholesky, le Gram, la covariance centrée et le facteur singulier ont été recalculés. Le bloc NumPy vérifie les cas PD, PSD singulier, indéfini et le calcul empirique; deux relectures indépendantes ont accepté les démonstrations, les sept exercices, le code et les cinq références.
