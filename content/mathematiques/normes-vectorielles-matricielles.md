---
id: math-vector-matrix-norms
subject: "01 — Mathématiques appliquées à l'IA"
title: "Normes vectorielles et matricielles"
duration: "2 h 30 (cours, calculs et exercices)"
prerequisites:
  - "Espaces vectoriels et transformations linéaires"
  - "Produit matriciel, transposée et valeurs propres élémentaires"
objectives:
  - "Vérifier les axiomes d'une norme et calculer les principales p-normes."
  - "Expliquer l'équivalence des normes en dimension finie et sa limite en dimension infinie."
  - "Définir une norme d'opérateur induite et l'utiliser pour borner une transformation."
  - "Distinguer normes spectrale et Frobenius, rang et nombre de paramètres."
status: "Chapitre rédigé; calculs, corrigés et code vérifiés; revue indépendante acceptée dans le périmètre indiqué"
---

# Normes vectorielles et matricielles

> **Fil conducteur.** Une norme mesure la taille d'un vecteur dans une géométrie choisie. Une norme d'opérateur mesure l'amplification maximale d'une transformation entre deux géométries. Pour une matrice, le rang décrit une dimension et le nombre de paramètres décrit un stockage; ni l'un ni l'autre n'est une mesure de taille.

## I. Pourquoi mesurer une taille en IA ?

Les normes servent à quantifier une erreur, borner l'effet d'une perturbation, définir une pénalité d'entraînement et contrôler la sensibilité d'un modèle. Le choix de la norme compte : l'Euclidienne mesure une longueur familière, la norme $\ell_1$ favorise des solutions parcimonieuses dans certains problèmes d'optimisation, et la norme spectrale borne l'amplification maximale d'une transformation linéaire.

Il faut distinguer le rôle de ces mesures. $\|x\|$ est une valeur non négative associée à un vecteur. $\operatorname{rang}(A)$ est la dimension de l'image de $A$. Le compte de paramètres d'une couche est le nombre de scalaires qu'elle stocke. Une matrice peut avoir beaucoup de paramètres, être de rang faible et avoir une petite ou grande norme selon ses coefficients.

## II. Prérequis et conventions

On travaille sur des espaces vectoriels réels de dimension finie, principalement $\mathbb R^d$ et les matrices $A\in\mathbb R^{m\times n}$. Pour un réel $a$, sa taille est sa valeur absolue $|a|$. Les normes sont notées avec une paire de barres, par exemple $\|x\|_2$.

Pour une matrice, plusieurs conventions coexistent. La **norme d'opérateur** $\|A\|_1$ signifie ici la norme induite par $\ell_1$, soit la plus grande somme absolue de colonne. La **norme entrée par entrée** $\sum_{ij}|a_{ij}|$ est différente; nous l'appellerons explicitement « somme des valeurs absolues des entrées ». Dans le code, `np.linalg.norm(A, ord=1)` suit la première convention pour une matrice.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, il faut pouvoir :

1. Énoncer et tester les trois axiomes d'une norme vectorielle.
2. Calculer $\ell_1$, $\ell_2$, $\ell_p$ et $\ell_\infty$ et reconnaître les cas non normés.
3. Utiliser des inégalités entre normes sans oublier leur dépendance à la dimension.
4. Définir les normes induites $1$, $2$ et $\infty$ et vérifier une borne de produit.
5. Calculer et interpréter norme de Frobenius et norme spectrale.
6. Ne pas confondre norme, rang et nombre de paramètres.

## IV. Norme vectorielle : définition et axiomes

Une **norme** sur un espace vectoriel réel $V$ est une fonction $\|\cdot\|:V\to[0,\infty)$ qui satisfait, pour tous $x,y\in V$ et $a\in\mathbb R$ :

1. **Positivité définie :** $\|x\|\ge0$ et $\|x\|=0$ si et seulement si $x=0$.
2. **Homogénéité absolue :** $\|ax\|=|a|\,\|x\|$.
3. **Inégalité triangulaire :** $\|x+y\|\le\|x\|+\|y\|$.

La valeur absolue sur le scalaire est nécessaire : une longueur ne devient pas négative quand on remplace $x$ par $-x$. Les deux premières propriétés donnent notamment $\|0\|=0$.

La norme permet de définir une distance $d(x,y)=\|x-y\|$. Une boule de rayon $r$ et de centre $x_0$ est $\{x:\|x-x_0\|\le r\}$. Des normes différentes donnent des boules de formes différentes, tout en pouvant décrire les mêmes notions de convergence en dimension finie.

## V. Normes $p$ sur $\mathbb R^d$

Pour $1\le p<\infty$, la norme $p$ est
\[
\|x\|_p=\left(\sum_{i=1}^{d}|x_i|^p\right)^{1/p}.
\]
La limite usuelle $p=\infty$ est
\[
\|x\|_\infty=\max_{1\le i\le d}|x_i|.
\]
Les cas les plus fréquents sont $\|x\|_1=\sum_i|x_i|$ et $\|x\|_2=\sqrt{\sum_i x_i^2}$. Pour $p\ge1$, ces fonctions satisfont les axiomes; l'inégalité triangulaire générale est l'inégalité de Minkowski. Pour $p=2$, elle résulte aussi de Cauchy–Schwarz.

### Exemple numérique

Pour $x=(3,-4)\in\mathbb R^2$ :
\[
\|x\|_1=3+4=7,\qquad
\|x\|_2=\sqrt{3^2+(-4)^2}=5,\qquad
\|x\|_\infty=4.
\]
Pour $p=3$, $\|x\|_3=\sqrt[3]{3^3+4^3}=\sqrt[3]{91}\approx4{,}498$. Les valeurs ne sont pas toutes identiques, car elles pondèrent différemment les coordonnées.

### Pourquoi $0<p<1$ ne donne pas une norme

La formule $\left(\sum_i|x_i|^p\right)^{1/p}$ est parfois appelée quasi-norme pour $0<p<1$, mais elle viole l'inégalité triangulaire. Prenons $x=(1,0)$ et $y=(0,1)$, en dimension 2, pour $p=\tfrac12$ :
\[
\|x+y\|_{1/2}=(1+1)^2=4,
\qquad \|x\|_{1/2}+\|y\|_{1/2}=1+1=2.
\]
Comme $4\not\le2$, ce n'est pas une norme. La quantité souvent notée $\|x\|_0$ compte le nombre de coordonnées non nulles; ce n'est pas une norme non plus, car pour $a\ne0$, $\|ax\|_0=\|x\|_0$ et non $|a|\|x\|_0$. Le nom « norme $\ell_0$ » est un usage informel courant en apprentissage automatique.

## VI. Comparer les normes : dimension finie et limite

Sur $\mathbb R^d$, si $1\le p\le q\le\infty$, alors
\[
\boxed{\|x\|_q\le\|x\|_p\le d^{\,1/p-1/q}\|x\|_q}
\]
avec la convention $1/\infty=0$. En particulier,
\[
\|x\|_\infty\le\|x\|_2\le\sqrt d\,\|x\|_\infty,
\qquad
\|x\|_2\le\|x\|_1\le\sqrt d\,\|x\|_2.
\]
Pour $x=(3,-4)$, ces bornes donnent $4\le5\le\sqrt2\cdot4$ et $5\le7\le\sqrt2\cdot5$.

Plus généralement, deux normes $\|\cdot\|_a$ et $\|\cdot\|_b$ sur un même espace de dimension finie sont **équivalentes** : il existe $c,C>0$ tels que
\[
c\|x\|_a\le\|x\|_b\le C\|x\|_a\quad\text{pour tout }x.
\]
Les constantes peuvent dépendre de l'espace et de sa dimension. Elles impliquent que les deux normes définissent les mêmes suites convergentes et les mêmes ensembles fermés ou ouverts, mais pas les mêmes valeurs numériques, boules ou solutions d'optimisation.

**Idée de démonstration.** Fixons une base $(e_i)_{i=1}^d$. Par l'inégalité triangulaire et l'homogénéité, $\|x\|_a\le\sum_i|x_i|\|e_i\|_a\le C\|x\|_2$ pour une constante finie $C$. Sur la sphère Euclidienne compacte $\{x:\|x\|_2=1\}$, la fonction $\|x\|_a$ est continue et strictement positive; elle possède donc un minimum $c_0>0$. Par homogénéité, $c_0\|x\|_2\le\|x\|_a\le C\|x\|_2$. En appliquant ces deux comparaisons aux deux normes, on obtient leur équivalence.

Les constantes ne sont pas en général uniformes lorsque la dimension augmente. Le vecteur $\mathbf 1_d=(1,\ldots,1)$ vérifie $\|\mathbf 1_d\|_1=d$ et $\|\mathbf 1_d\|_2=\sqrt d$ : leur rapport $\sqrt d$ devient arbitrairement grand. Sur l'espace des suites à support fini, les normes $\ell_1$ et $\ell_2$ ne sont donc pas équivalentes par une constante indépendante de la longueur du support. L'équivalence en dimension finie ne doit pas être transposée sans preuve aux espaces infinis.

## VII. Norme d'opérateur induite

Soient des espaces vectoriels normés $X,Y$ et une application linéaire $A:X\to Y$. En dimension finie, toute application linéaire est bornée; en dimension infinie, on suppose ici $A$ bornée (sinon le supremum ci-dessous peut être infini et $A$ n'a pas de norme d'opérateur finie). Sa **norme d'opérateur induite** est
\[
\|A\|_{X\to Y}
=\sup_{x\ne0}\frac{\|Ax\|_Y}{\|x\|_X}
=\sup_{\|x\|_X=1}\|Ax\|_Y.
\]
Dans les cas bornés considérés, elle est le plus petit réel $L$ tel que $\|Ax\|_Y\le L\|x\|_X$ pour tout $x$. Pour une matrice $A\in\mathbb R^{m\times n}$, prendre une norme vectorielle sur $\mathbb R^n$ et une sur $\mathbb R^m$ spécifie la norme matricielle.

Quelques propriétés (les espaces et dimensions doivent être compatibles; en dimension infinie, les applications composées doivent être bornées) :

- $\|Ax\|_Y\le\|A\|_{X\to Y}\|x\|_X$ par définition.
- $\|A+B\|_{X\to Y}\le\|A\|_{X\to Y}+\|B\|_{X\to Y}$.
- Si $A:X\to Y$ et $B:Y\to Z$, alors $\|BA\|_{X\to Z}\le\|B\|_{Y\to Z}\|A\|_{X\to Y}$.

La dernière propriété vient de $\|BAx\|_Z\le\|B\|\|Ax\|_Y\le\|B\|\|A\|\|x\|_X$, puis du supremum sur $x\ne0$. Pour un endomorphisme avec la même norme d'entrée et de sortie, cela s'appelle la sous-multiplicativité $\|BA\|\le\|B\|\|A\|$.

### Formules des normes matricielles induites usuelles

Pour $A=(a_{ij})\in\mathbb R^{m\times n}$ :
\[
\|A\|_1=\max_{1\le j\le n}\sum_{i=1}^m|a_{ij}|,
\qquad
\|A\|_\infty=\max_{1\le i\le m}\sum_{j=1}^n|a_{ij}|.
\]
La norme 1 est la plus grande somme absolue d'une colonne; la norme $\infty$ est la plus grande somme absolue d'une ligne. Ce sont les normes induites par les vecteurs $\ell_1$ et $\ell_\infty$, respectivement.

La norme induite par $\ell_2$ est la **norme spectrale** ou norme opérateur 2 :
\[
\|A\|_2=\max_{\|x\|_2=1}\|Ax\|_2=\sigma_{\max}(A)
=\sqrt{\lambda_{\max}(A^\top A)}.
\]
Ici $\sigma_{\max}$ est la plus grande valeur singulière et $A^\top A$ est symétrique semi-définie positive. Cette définition vaut pour les matrices rectangulaires comme pour les carrées.

## VIII. Norme de Frobenius et norme spectrale

La **norme de Frobenius** est
\[
\|A\|_F=\sqrt{\sum_{i=1}^m\sum_{j=1}^n a_{ij}^2}
=\sqrt{\operatorname{tr}(A^\top A)}
=\sqrt{\sum_k\sigma_k(A)^2}.
\]
C'est la norme Euclidienne du vecteur formé en empilant toutes les entrées de $A$. Elle mesure l'énergie globale des coefficients.

La **norme spectrale** $\|A\|_2=\sigma_{\max}(A)$ mesure l'amplification maximale d'un vecteur de norme Euclidienne 1. Elle contrôle la sensibilité d'une couche linéaire à une perturbation d'entrée : $\|A(x+\delta)-Ax\|_2\le\|A\|_2\|\delta\|_2$. Pour une application affine $x\mapsto Ax+b$, la différence des sorties est encore $A\delta$; le décalage $b$ n'affecte donc pas la constante de Lipschitz.

Les valeurs singulières sont non négatives; le nombre de valeurs singulières strictement positives est le rang de $A$. On a
\[
\|A\|_2\le\|A\|_F\le\sqrt{\operatorname{rang}(A)}\,\|A\|_2
\le\sqrt{\min(m,n)}\,\|A\|_2.
\]
La première inégalité compare le maximum des valeurs singulières à la racine de la somme de leurs carrés. Pour la seconde, il y a au plus $\operatorname{rang}(A)$ termes non nuls, chacun au plus $\sigma_{\max}$. Si $A=0$, les deux normes sont nulles et l'inégalité reste vraie.

La Frobenius n'est généralement pas la norme d'opérateur 2. Pour l'identité $I_n$ avec $n>1$, $\|I_n\|_2=1$ tandis que $\|I_n\|_F=\sqrt n$. Elle est toutefois une norme matricielle et elle est sous-multiplicative : $\|AB\|_F\le\|A\|_F\|B\|_F$ pour des matrices dont le produit est défini. Des bornes mixtes utiles sont $\|AB\|_F\le\|A\|_2\|B\|_F$ et $\|AB\|_F\le\|A\|_F\|B\|_2$.

### Exemple matriciel entièrement calculé

Considérons
\[
A=\begin{bmatrix}1&-2\\2&0\end{bmatrix}.
\]
Les sommes absolues des colonnes sont $3$ et $2$; celles des lignes sont $3$ et $2$. Donc $\|A\|_1=3$ et $\|A\|_\infty=3$. La norme de Frobenius est $\sqrt{1+4+4}=3$. Pour la norme spectrale,
\[
A^\top A=\begin{bmatrix}5&-2\\-2&4\end{bmatrix},
\quad \det(\lambda I-A^\top A)=\lambda^2-9\lambda+16,
\]
d'où $\lambda_{\max}=(9+\sqrt{17})/2$ et
\[
\|A\|_2=\sqrt{(9+\sqrt{17})/2}\approx2{,}562.
\]
Le rang vaut 2 (déterminant $4\ne0$), et il y a 4 entrées, donc 4 paramètres si chaque entrée est un paramètre distinct. La somme des valeurs absolues entrée par entrée vaut $5$, différente de $\|A\|_1=3$. Ces nombres répondent à des questions différentes.

## IX. Inégalités utiles et lecture côté IA

### Cauchy–Schwarz et dualité

Pour des vecteurs réels $x,y$ de même dimension,
\[
|x^\top y|\le\|x\|_2\|y\|_2.
\]
Plus généralement, si $1/p+1/q=1$ avec $1\le p,q\le\infty$, Hölder donne $|x^\top y|\le\|x\|_p\|y\|_q$. Pour $p=1$, l'exposant dual est $q=\infty$.

Pour une matrice et un vecteur, la définition de la norme induite donne $\|Ax\|_2\le\|A\|_2\|x\|_2$. Pour une composition de couches linéaires,
\[
\|A_k\cdots A_2A_1\|_2\le\prod_{j=1}^k\|A_j\|_2.
\]
Cette borne peut être lâche, mais elle donne un contrôle déterministe de l'amplification maximale. Pour un réseau avec des activations, il faut aussi inclure les constantes de Lipschitz des activations; par exemple ReLU est 1-Lipschitz en norme Euclidienne. Le produit des normes des matrices est alors une borne de la constante de Lipschitz du réseau, sans être nécessairement la constante exacte.

### Pénalités et précautions d'interprétation

- Une pénalité $\lambda\|W\|_F^2$ est une somme pondérée de carrés des paramètres (weight decay usuel). La quantité $\|W\|_F^2$ n'est pas une norme car $\|aW\|_F^2=a^2\|W\|_F^2$, pas $|a|\|W\|_F^2$.
- Une pénalité entrée par entrée $\sum_{ij}|w_{ij}|$ est appelée pénalité $L_1$ dans de nombreux modèles et favorise souvent des coefficients nuls, mais elle n'est pas la norme matricielle induite $\|W\|_1$ définie plus haut.
- Contraindre $\|W\|_2$ borne l'amplification Euclidienne de la couche, ce qui intervient dans certaines méthodes de contrôle de la Lipschitzianité.
- La norme ne compte pas les coefficients indépendants. Une matrice nulle a norme et rang nuls, mais peut tout de même réserver $mn$ emplacements de stockage. Un modèle à partage de poids peut stocker moins de paramètres que le nombre d'entrées de ses tableaux temporaires.

## X. Schéma — une norme d'opérateur est une borne d'amplification

```mermaid
flowchart LR
  X["x ∈ Rⁿ<br/>taille ||x||₂"] --> A["A : Rⁿ → Rᵐ<br/>amplification max ||A||₂"]
  A --> Y["Ax ∈ Rᵐ<br/>taille ||Ax||₂ ≤ ||A||₂ ||x||₂"]
  F["||A||F : énergie globale des entrées"] -. "autre mesure" .-> A
  R["rang(A) : dim Im(A)"] -. "dimension, pas taille" .-> A
```

La même matrice peut ainsi recevoir plusieurs mesures (norme 1, norme spectrale, Frobenius); le rang décrit plutôt la dimension de ses sorties atteignables. L'annotation $n$ en entrée et $m$ en sortie rappelle que $A$ peut être rectangulaire.

## XI. Vérification NumPy reproductible

```python
import numpy as np

x = np.array([3., -4.])
assert np.linalg.norm(x, ord=1) == 7.
assert np.linalg.norm(x, ord=2) == 5.
assert np.linalg.norm(x, ord=np.inf) == 4.
np.testing.assert_allclose(np.linalg.norm(x, ord=3), 91. ** (1. / 3.))

A = np.array([[1., -2.], [2., 0.]])
np.testing.assert_allclose(np.linalg.norm(A, ord=1), 3.)
np.testing.assert_allclose(np.linalg.norm(A, ord=np.inf), 3.)
np.testing.assert_allclose(np.linalg.norm(A, ord="fro"), 3.)
spectral = np.sqrt((9. + np.sqrt(17.)) / 2.)
np.testing.assert_allclose(np.linalg.norm(A, ord=2), spectral)
assert np.linalg.matrix_rank(A) == 2
assert A.size == 4  # quatre entrées stockées dans cette matrice dense
assert np.sum(np.abs(A)) == 5.  # entrée par entrée, distinct de ||A||_1

v = np.array([1., 0.])
assert np.linalg.norm(A @ v, ord=2) <= np.linalg.norm(A, ord=2) + 1e-12
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.` Les petits coefficients sont exactement représentables en virgule flottante binaire; pour le calcul spectral, le test utilise une tolérance numérique. `np.linalg.matrix_rank` applique une tolérance aux valeurs singulières : le rang numérique d'une matrice presque singulière dépend du seuil.

## XII. Méthode de diagnostic et erreurs fréquentes

1. **Identifier l'objet.** Une norme vectorielle agit sur un vecteur; une norme induite agit sur une application; la Frobenius mesure les entrées d'une matrice.
2. **Déclarer les normes d'entrée et de sortie.** Écrire $\|A\|_{X\to Y}$ lorsqu'elles ne sont pas évidentes; le même opérateur peut avoir des normes différentes selon ces choix.
3. **Vérifier la définition NumPy selon le rang.** Pour un vecteur, `ord=1` somme les valeurs absolues; pour une matrice, `ord=1` prend le maximum des sommes de colonnes.
4. **Ne pas confondre `ord=2` et `ord="fro"`.** Sur une matrice, le premier donne la plus grande valeur singulière, le second la racine de la somme des carrés de toutes les entrées.
5. **Ne pas appeler la norme l1 d'une matrice la somme de ses entrées sans préciser.** La somme entrée par entrée et la norme induite 1 sont distinctes.
6. **Ne pas déduire le rang ou le compte de paramètres de la norme.** Le rang compte des directions indépendantes; le nombre de paramètres compte des scalaires stockés; la norme donne une taille relative à une géométrie.
7. **Conserver les hypothèses.** Les inégalités de normes $p$ affichées utilisent $1\le p\le q\le\infty$ et une dimension $d$ finie; les normes d'opérateur composées exigent des espaces intermédiaires compatibles.

## XIII. Exercices progressifs et corrigés

### Exercice 1 — calcul des normes d'un vecteur

Pour $x=(2,-1,2)\in\mathbb R^3$, calculer $\|x\|_1$, $\|x\|_2$ et $\|x\|_\infty$. Vérifier une des inégalités dimensionnelles du cours.

**Corrigé.** $\|x\|_1=2+1+2=5$, $\|x\|_2=\sqrt{4+1+4}=3$ et $\|x\|_\infty=2$. On a $\|x\|_\infty\le\|x\|_2\le\sqrt3\|x\|_\infty$, soit $2\le3\le2\sqrt3$.

### Exercice 2 — distinguer norme, quasi-norme et pseudo-mesure

Montrer que la formule $\|x\|_{1/2}$ ne satisfait pas l'inégalité triangulaire sur $\mathbb R^2$. Expliquer pourquoi le compte de coordonnées non nulles n'est pas une norme.

**Corrigé.** Pour $e_1=(1,0)$ et $e_2=(0,1)$, on a $\|e_1+e_2\|_{1/2}=2^2=4$ alors que $\|e_1\|_{1/2}+\|e_2\|_{1/2}=2$. Le triangle est violé. Le compte $\ell_0$ vérifie $\|2e_1\|_0=\|e_1\|_0=1$, contrairement à l'homogénéité qui demanderait $2\|e_1\|_0=2$.

### Exercice 3 — plusieurs mesures d'une matrice

Pour $A=\begin{bmatrix}1&-2\\2&0\end{bmatrix}$, calculer $\|A\|_1$, $\|A\|_\infty$, $\|A\|_F$, $\operatorname{rang}(A)$, le nombre d'entrées et $\sum_{ij}|a_{ij}|$.

**Corrigé.** Les sommes des colonnes sont $(3,2)$; celles des lignes sont $(3,2)$. Donc $\|A\|_1=3$ et $\|A\|_\infty=3$. La Frobenius vaut $\sqrt{9}=3$. Comme $\det A=4\ne0$, le rang est 2. Il y a 4 entrées stockées et la somme entrée par entrée vaut $1+2+2+0=5$. Ces valeurs ne sont pas interchangeables.

### Exercice 4 — calcul d'une norme spectrale simple

Pour $D=\operatorname{diag}(3,-2)$, calculer la norme spectrale, la norme de Frobenius et le rang. Vérifier $\|D\|_2\le\|D\|_F\le\sqrt{\operatorname{rang}(D)}\|D\|_2$.

**Corrigé.** Les valeurs singulières sont $3$ et $2$, donc $\|D\|_2=3$, $\|D\|_F=\sqrt{3^2+2^2}=\sqrt{13}$ et le rang vaut 2. On vérifie $3\le\sqrt{13}\le3\sqrt2$ (en élevant au carré dans la dernière comparaison : $13\le18$).

### Exercice 5 — la norme induite est une borne

Soient $A\in\mathbb R^{m\times n}$ et $x\in\mathbb R^n$. À partir de la définition de $\|A\|_2$, montrer que $\|Ax\|_2\le\|A\|_2\|x\|_2$. Que signifie la borne pour une perturbation $\delta$ d'une couche affine $f(x)=Ax+b$ ?

**Corrigé.** Si $x=0$, les deux membres valent 0. Sinon, écrire $u=x/\|x\|_2$, avec $\|u\|_2=1$. Alors $\|Ax\|_2=\|x\|_2\|Au\|_2\le\|x\|_2\sup_{\|z\|_2=1}\|Az\|_2=\|A\|_2\|x\|_2$. Pour une perturbation, $f(x+\delta)-f(x)=A\delta$, donc l'écart de sortie est au plus $\|A\|_2\|\delta\|_2$; le biais s'annule dans la différence.

### Exercice 6 — dimension et équivalence

Les normes $\ell_1$ et $\ell_2$ sont-elles équivalentes sur chaque $\mathbb R^d$ ? Existe-t-il une constante $C$ indépendante de $d$ telle que $\|x\|_1\le C\|x\|_2$ pour tous les $d$ ?

**Corrigé.** Pour chaque dimension fixée, oui : $\|x\|_2\le\|x\|_1\le\sqrt d\|x\|_2$. Il n'existe pas de constante commune pour toutes les dimensions : pour $x=\mathbf1_d$, le rapport vaut $d/\sqrt d=\sqrt d$, sans borne lorsque $d$ augmente.

## XIV. Synthèse, sources et limites

- Une norme vectorielle vérifie positivité définie, homogénéité absolue et triangle.
- Les normes $p$ sont des normes pour $p\ge1$; $0<p<1$ donne une quasi-norme et le compte $\ell_0$ n'est pas une norme.
- En dimension finie, toutes les normes sont équivalentes, mais leurs constantes peuvent croître avec la dimension.
- Une norme d'opérateur induite est une amplification maximale; $\|A\|_2$ est la plus grande valeur singulière.
- La Frobenius agrège les carrés des entrées; elle n'est pas généralement la norme d'opérateur 2.
- Le rang, la norme et le nombre de paramètres mesurent respectivement une dimension, une taille et un stockage.

**Références consultées le 27 décembre 2026.** Pour les normes en algèbre linéaire et leur usage en apprentissage, voir Goodfellow, Bengio et Courville, *Deep Learning* (2016), chapitre 2, en particulier §2.5 « Norms » et §2.6 « Special Kinds of Matrices », [texte du chapitre](https://www.deeplearningbook.org/contents/linear_algebra.html). MIT OpenCourseWare, *18.06 Linear Algebra*, Spring 2010, donne le contexte du cours d'algèbre linéaire ([page du cours](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)). Les conventions logicielles de l'exemple sont décrites par NumPy [`numpy.linalg.norm`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.norm.html) et [`numpy.linalg.matrix_rank`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.matrix_rank.html). Les preuves et exemples numériques de ce chapitre sont rédigés ici; les liens ont répondu HTTP 200 au contrôle, sans que cela prouve l'examen exhaustif de chaque ressource.

**Périmètre.** Les résultats concernent les espaces vectoriels réels de dimension finie et les matrices denses de taille finie. Le chapitre ne développe pas la géométrie des espaces de fonctions, les normes de Sobolev, la théorie complète des normes matricielles subordonnées ni les méthodes numériques de calcul de valeurs singulières à grande échelle. Les rangs calculés en flottant sont sensibles à la tolérance.

## Vérification interne des nombres affichés

Les p-normes du vecteur, les sommes de lignes et colonnes, la norme de Frobenius, les valeurs singulières de $A$ et les inégalités des exercices ont été recalculés. Le bloc NumPy vérifie les valeurs numériques par `numpy.linalg.norm` et `matrix_rank`; la revue indépendante a accepté les formules, calculs, corrigés, sources et bloc de code dans le périmètre indiqué.
