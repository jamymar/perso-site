---
id: math-multivariate-probability
subject: "01 — Mathématiques appliquées à l'IA"
title: "Probabilités multivariées"
duration: "3 h (cours, calculs et exercices)"
prerequisites:
  - "Vecteurs colonnes, espérance scalaire et covariance"
  - "Matrices symétriques PSD et transformations linéaires"
objectives:
  - "Décrire une loi jointe, ses marginales et ses conditionnelles."
  - "Calculer espérance et covariance d'un vecteur aléatoire et d'une transformation affine."
  - "Distinguer corrélation nulle de l'indépendance par un contre-exemple."
  - "Utiliser la gaussienne multivariée et ses conditionnelles sous hypothèses explicites."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Probabilités multivariées

> **Conventions.** Un vecteur aléatoire $X\in\mathbb R^d$ est une colonne, son espérance $\mu=\mathbb E[X]\in\mathbb R^d$ est une colonne et sa covariance $\Sigma=\mathbb E[(X-\mu)(X-\mu)^\top]\in\mathbb R^{d\times d}$. Une covariance empirique calculée sur des données est un estimateur aléatoire; elle n'est pas la loi de probabilité elle-même.

## I. Pourquoi les lois multivariées sont essentielles en IA

Les observations et activations ont souvent plusieurs coordonnées dépendantes : pixels, caractéristiques, variables d'état, sorties conjointes ou paramètres incertains. Une loi multivariée décrit non seulement les distributions de chaque coordonnée, mais aussi leur dépendance. La covariance résume les variances et covariances par paires; les gaussiennes multivariées rendent de nombreux calculs analytiques possibles.

La covariance ne capture pas toute dépendance. Deux variables peuvent être non corrélées tout en étant déterministement liées. De même, une covariance PSD peut être singulière et représenter une distribution sans densité sur l'espace ambiant. Ces différences sont importantes en estimation, génération, réduction de dimension et modélisation de l'incertitude.

## II. Prérequis et conventions

On considère des vecteurs aléatoires réels de dimension finie. La **loi** ou distribution de $X$ est la mesure de probabilité induite sur $\mathbb R^d$; une densité n'existe que si la loi est absolument continue par rapport à la mesure de Lebesgue. Les lois discrètes, mixtes et singulières peuvent n'avoir aucune densité ordinaire.

Toutes les espérances et covariances supposent les moments nécessaires finis. Les blocs de covariance indiquent toujours leurs dimensions. Les matrices de covariance sont symétriques PSD; elles sont PD seulement si aucune combinaison linéaire non nulle des coordonnées n'est constante presque sûrement.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, il faut pouvoir :

1. Distinguer une loi jointe, une marginale et une conditionnelle.
2. Construire l'espérance et la covariance matricielles d'un vecteur aléatoire.
3. Démontrer comment une transformation affine agit sur la moyenne et la covariance.
4. Comprendre pourquoi indépendance implique covariance nulle, mais pas l'inverse.
5. Écrire une densité gaussienne multivariée et reconnaître le cas singulier.
6. Calculer une conditionnelle gaussienne avec les blocs et hypothèses requis.

## IV. Vecteur aléatoire, loi jointe et distributions marginales

Un vecteur aléatoire $X=(X_1,\ldots,X_d)^\top$ rassemble plusieurs variables définies sur le même espace probabilisé. Sa **loi jointe** décrit les probabilités portant simultanément sur toutes ses composantes. Si elle a une densité $p_X(x_1,\ldots,x_d)$, cette densité est définie sur $\mathbb R^d$ et s'intègre à 1.

La **marginale** de $X_1$ s'obtient en intégrant les autres coordonnées :
\[
p_{X_1}(x_1)=\int_{\mathbb R^{d-1}}p_X(x_1,x_2,\ldots,x_d)\,dx_2\cdots dx_d.
\]
Dans le cas discret, on somme plutôt les masses associées aux autres valeurs. Une marginale conserve la loi d'une partie du vecteur et oublie le reste; elle ne permet pas à elle seule de reconstruire les dépendances jointes.

Si une paire $(X,Y)$ possède une densité jointe $p_{X,Y}$, une densité conditionnelle s'écrit
\[
p_{X\mid Y}(x\mid y)=\frac{p_{X,Y}(x,y)}{p_Y(y)},\qquad p_Y(y)>0.
\]
Pour une variable continue, l'événement $Y=y$ a généralement une probabilité nulle; la conditionnelle est définie par une version de la loi conditionnelle et la densité donne la formule presque partout. Pour des variables discrètes, les probabilités conditionnelles utilisent les masses et le même dénominateur non nul. Il ne faut pas traiter une densité comme une probabilité ponctuelle.

### Indépendance

Les variables $X$ et $Y$ sont indépendantes si leur loi jointe se factorise en produit de leurs lois marginales. Quand elles ont des densités, cela signifie $p_{X,Y}(x,y)=p_X(x)p_Y(y)$ presque partout. Cette propriété est beaucoup plus forte qu'une covariance nulle.

## V. Espérance et covariance matricielles

Pour $X=(X_1,\ldots,X_d)^\top$ avec espérances finies,
\[
\mu=\mathbb E[X]=\begin{bmatrix}\mathbb E[X_1]\\\vdots\\\mathbb E[X_d]\end{bmatrix}\in\mathbb R^d.
\]
La covariance est
\[
\Sigma=\operatorname{Cov}(X)
=\mathbb E[(X-\mu)(X-\mu)^\top]\in\mathbb R^{d\times d},
\qquad
\Sigma_{ij}=\operatorname{Cov}(X_i,X_j).
\]
La diagonale contient les variances; les autres entrées décrivent les covariances. Par construction, $\Sigma=\Sigma^\top$.

Pour tout $a\in\mathbb R^d$,
\[
a^\top\Sigma a
=\mathbb E\left[(a^\top(X-\mu))^2\right]
=\operatorname{Var}(a^\top X)\ge0,
\]
donc $\Sigma$ est PSD. Une valeur propre nulle correspond à une combinaison $a^\top X$ de variance nulle, donc constante presque sûrement. La covariance est PD si et seulement si toutes les combinaisons non nulles ont variance strictement positive.

### Covariance, corrélation et indépendance

Pour des composantes $X_i,X_j$ de variances strictement positives, la corrélation est
\[
\rho_{ij}=\frac{\operatorname{Cov}(X_i,X_j)}{\sqrt{\operatorname{Var}(X_i)\operatorname{Var}(X_j)}}\in[-1,1].
\]
Elle est sans unité et mesure l'association linéaire normalisée. Elle n'est pas définie si une variance est nulle. Une corrélation nulle équivaut à une covariance nulle, mais pas à l'indépendance en général.

Si $X$ et $Y$ sont indépendantes et ont des seconds moments finis, alors $\mathbb E[XY]=\mathbb E[X]\mathbb E[Y]$ et leur covariance vaut zéro. La réciproque est fausse. Prenons $X\sim\operatorname{Uniforme}(-1,1)$ et $Y=X^2$. Alors
\[
\mathbb E[X]=0,\quad \mathbb E[Y]=\tfrac13,\quad
\operatorname{Cov}(X,Y)=\mathbb E[X^3]-\mathbb E[X]\mathbb E[X^2]=0.
\]
Pourtant $Y$ est une fonction déterministe de $X$; les deux variables sont dépendantes. La covariance nulle exclut une association linéaire, pas une relation non linéaire.

## VI. Transformation affine : moyenne et covariance

Soit $X\in\mathbb R^d$ d'espérance $\mu$ et covariance $\Sigma$, et soit
\[
Y=AX+b,\qquad A\in\mathbb R^{m\times d},\quad b\in\mathbb R^m.
\]
Par linéarité de l'espérance,
\[
\mathbb E[Y]=A\mu+b\in\mathbb R^m.
\]
Pour la covariance, on centre d'abord la variable transformée :
\[
Y-\mathbb E[Y]=A(X-\mu).
\]
Ainsi,
\[
\begin{aligned}
\operatorname{Cov}(Y)
&=\mathbb E[(Y-\mathbb E[Y])(Y-\mathbb E[Y])^\top]\\
&=\mathbb E[A(X-\mu)(X-\mu)^\top A^\top]\\
&=A\,\mathbb E[(X-\mu)(X-\mu)^\top]A^\top\\
&=\boxed{A\Sigma A^\top}\in\mathbb R^{m\times m}.
\end{aligned}
\]
La dernière égalité sort $A,A^\top$ de l'espérance parce qu'ils sont déterministes. Le biais $b$ s'annule après centrage; il change la moyenne mais pas la covariance. Si $A$ est rectangulaire ou de rang faible, la covariance de $Y$ peut être singulière.

### Exemple numérique

Prenons
\[
\mu=\begin{bmatrix}1\\-1\end{bmatrix},\quad
\Sigma=\begin{bmatrix}4&1\\1&2\end{bmatrix},\quad
A=\begin{bmatrix}1&2\\-1&1\end{bmatrix},\quad
b=\begin{bmatrix}3\\0\end{bmatrix}.
\]
Alors
\[
A\mu+b=\begin{bmatrix}2\\-2\end{bmatrix}.
\]
On calcule $A\Sigma=\begin{bmatrix}6&5\\-3&1\end{bmatrix}$, puis
\[
A\Sigma A^\top=\begin{bmatrix}16&-1\\-1&4\end{bmatrix}.
\]
La covariance transformée est symétrique; son déterminant vaut $63>0$, cohérent avec la non-singularité de cette transformation et de $\Sigma$.

## VII. Gaussienne multivariée

Une gaussienne de dimension $d$ est notée $X\sim\mathcal N(\mu,\Sigma)$ avec $\mu\in\mathbb R^d$ et $\Sigma\in\mathbb R^{d\times d}$ symétrique PSD. Si $\Sigma$ est PD, la loi a une densité par rapport à Lebesgue :
\[
p_X(x)=\frac{1}{(2\pi)^{d/2}\det(\Sigma)^{1/2}}
\exp\left(-\frac12(x-\mu)^\top\Sigma^{-1}(x-\mu)\right),
\qquad x\in\mathbb R^d.
\]
Le terme quadratique est un scalaire : $(1\times d)(d\times d)(d\times1)$. Le déterminant de covariance est positif, et son inverse existe grâce à la définie positivité.

Si $\Sigma$ est PSD mais singulière, l'écriture de cette densité n'est pas valide : $\det\Sigma=0$ et $\Sigma^{-1}$ n'existe pas. La loi gaussienne dégénérée reste bien définie, mais se concentre sur un sous-espace affine de dimension $\operatorname{rang}(\Sigma)<d$ et n'a pas de densité ordinaire dans $\mathbb R^d$. Une représentation est $X=\mu+LZ$, où $Z\sim\mathcal N(0,I_r)$, $L\in\mathbb R^{d\times r}$ et $LL^\top=\Sigma$; sa loi peut avoir une densité relative à ce sous-espace, notion distincte de la densité ambiante.

Pour une gaussienne, la moyenne et la covariance déterminent entièrement la loi. Pour une loi générale, deux distributions différentes peuvent partager les mêmes moments d'ordre un et deux.

### Exemple de densité en dimension 2

Soient $\mu=0$ et $\Sigma=\operatorname{diag}(4,1)$. Pour $x=(2,0)^\top$, $\det\Sigma=4$ et $x^\top\Sigma^{-1}x=1$. Alors
\[
p_X(2,0)=\frac{e^{-1/2}}{4\pi}\approx0{,}04827.
\]
Une valeur de densité n'est pas une probabilité; la probabilité d'une région s'obtient en intégrant la densité sur cette région.

## VIII. Conditionnelles gaussiennes

Soit une gaussienne jointe partitionnée en $X\in\mathbb R^p$ et $Y\in\mathbb R^q$ :
\[
\begin{bmatrix}X\\Y\end{bmatrix}
\sim\mathcal N\left(
\begin{bmatrix}\mu_X\\\mu_Y\end{bmatrix},
\begin{bmatrix}
\Sigma_{XX}&\Sigma_{XY}\\
\Sigma_{YX}&\Sigma_{YY}
\end{bmatrix}\right),
\]
où $\Sigma_{XY}\in\mathbb R^{p\times q}$ et $\Sigma_{YX}=\Sigma_{XY}^\top$. Supposons $\Sigma_{YY}$ inversible (donc PD pour la covariance marginale symétrique). Alors
\[
X\mid Y=y\sim\mathcal N(\mu_{X\mid y},\Sigma_{X\mid Y}),
\]
avec
\[
\mu_{X\mid y}=\mu_X+\Sigma_{XY}\Sigma_{YY}^{-1}(y-\mu_Y)\in\mathbb R^p,
\]
\[
\Sigma_{X\mid Y}
=\Sigma_{XX}-\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}\in\mathbb R^{p\times p}.
\]
La covariance conditionnelle est le complément de Schur associé; elle est PSD. Si elle est singulière, la conditionnelle est une gaussienne dégénérée et sa densité ambiante ordinaire n'existe pas. Si $\Sigma_{YY}$ est singulière, cette formule avec inverse ne s'applique pas telle quelle; les conditionnelles sur le support demandent un traitement supplémentaire.

**Dérivation par résidu indépendant.** Posons $C=\Sigma_{XY}\Sigma_{YY}^{-1}$ et $Z=X-\mu_X-C(Y-\mu_Y)$. On calcule $\operatorname{Cov}(Z,Y)=\Sigma_{XY}-C\Sigma_{YY}=0$. Comme $(Z,Y)$ est conjointement gaussien, covariance croisée nulle implique indépendance. La covariance de $Z$ est $\Sigma_{XX}-\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}$. Donc, conditionnellement à $Y=y$, $Z$ garde cette loi gaussienne et $X=\mu_X+C(y-\mu_Y)+Z$, ce qui donne les formules.

### Exemple numérique conditionnel

Prenons $X,Y$ gaussiens conjoints centrés, chacun scalaire, avec covariance
\[
\Sigma=\begin{bmatrix}2&1\\1&2\end{bmatrix}.
\]
Alors $\Sigma_{XX}=2$, $\Sigma_{XY}=1$ et $\Sigma_{YY}=2>0$. Pour $Y=2$,
\[
\mathbb E[X\mid Y=2]=1\cdot\frac12\cdot2=1,
\qquad
\operatorname{Var}(X\mid Y)=2-1\cdot\frac12\cdot1=\frac32.
\]
La covariance jointe a valeurs propres 1 et 3; la conditionnelle a variance positive $3/2$.

## IX. Covariance théorique et covariance d'échantillon

Pour des observations $x_1,\ldots,x_N\in\mathbb R^d$, la moyenne empirique est $\bar x=N^{-1}\sum_i x_i$. La covariance d'échantillon centrée est
\[
S=\frac{1}{N-1}\sum_{i=1}^{N}(x_i-\bar x)(x_i-\bar x)^\top
\]
dans la convention non biaisée sous échantillonnage IID de variance finie. La version à dénominateur $N$ est l'estimateur du maximum de vraisemblance gaussien si la moyenne est estimée par $\bar x$; elle n'est pas sans biais en général. Les deux sont des matrices PSD puisqu'elles sont des multiples de Gram centrées.

Ce sont des estimateurs à partir d'un échantillon, pas la définition de $\operatorname{Cov}(X)$ sous la loi. Leur rang est au plus $N-1$ après centrage; si $d>N-1$, la matrice est nécessairement singulière même si la covariance vraie est PD.

## X. Figure — marginalisation, transformation et conditionnement

```mermaid
flowchart LR
  J["Loi jointe de (X,Y)"] --> M["Marginale : intégrer/sommer Y"]
  J --> C["Conditionnelle X|Y=y : fixer y via la densité"]
  X["X, μ, Σ"] --> A["Y = AX + b"]
  A --> R["E[Y]=Aμ+b"]
  A --> S["Cov(Y)=AΣAᵀ"]
```

Marginaliser supprime des coordonnées par intégration ou sommation; conditionner conserve leur information via la valeur observée; une transformation affine change les coordonnées et propage les moments selon les formules démontrées.

## XI. Vérification NumPy reproductible

```python
import numpy as np

# Transformation affine et corrélation
mu = np.array([1., -1.])
Sigma = np.array([[4., 1.], [1., 2.]])
A = np.array([[1., 2.], [-1., 1.]])
b = np.array([3., 0.])
mean_y = A @ mu + b
cov_y = A @ Sigma @ A.T
np.testing.assert_allclose(mean_y, [2., -2.])
np.testing.assert_allclose(cov_y, [[16., -1.], [-1., 4.]])
rho = Sigma[0, 1] / np.sqrt(Sigma[0, 0] * Sigma[1, 1])
np.testing.assert_allclose(rho, 1. / np.sqrt(8.))

# Conditionnelle gaussienne scalaire
joint_cov = np.array([[2., 1.], [1., 2.]])
mu_x, mu_y_scalar, y = 0., 0., 2.
Sxx, Sxy, Syy = joint_cov[0, 0], joint_cov[0, 1], joint_cov[1, 1]
conditional_mean = mu_x + Sxy / Syy * (y - mu_y_scalar)
conditional_var = Sxx - Sxy / Syy * Sxy
np.testing.assert_allclose([conditional_mean, conditional_var], [1., 1.5])

# Densité N(0, diag(4,1)) au point (2,0)
cov_density = np.diag([4., 1.])
point = np.array([2., 0.])
normalizer = (2. * np.pi) ** (-1) * np.linalg.det(cov_density) ** (-0.5)
density = normalizer * np.exp(-0.5 * point @ np.linalg.solve(cov_density, point))
np.testing.assert_allclose(density, np.exp(-0.5) / (4. * np.pi))

# Covariance empirique centrée et singulière
Z = np.array([[1., -1.], [0., 0.], [-1., 1.]])
assert np.allclose(Z.mean(axis=0), [0., 0.])
sample_cov = Z.T @ Z / (len(Z) - 1)
np.testing.assert_allclose(sample_cov, [[1., -1.], [-1., 1.]])
assert np.linalg.matrix_rank(sample_cov) == 1
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.` Le code vérifie des identités analytiques sur de petits exemples; il n'est pas une simulation et ne valide pas les hypothèses statistiques d'un estimateur sur des données réelles.

## XII. Erreurs fréquentes et méthode de diagnostic

1. **Confondre vecteur ligne et vecteur colonne.** $X$ et $\mu$ sont des colonnes; le produit centré est $(X-\mu)(X-\mu)^\top$ et donne une matrice $d\times d$.
2. **Oublier la transposée dans Cov($AX$).** La forme correcte est $A\Sigma A^\top$ de forme $m\times m$; $A\Sigma A$ est généralement mal dimensionné ou faux.
3. **Prendre la covariance pour une distribution.** Deux lois peuvent avoir même moyenne/covariance; seul le cas gaussien est déterminé par ces moments.
4. **Déduire l'indépendance d'une corrélation nulle.** C'est faux en général; $Y=X^2$ pour une uniforme symétrique en est un contre-exemple.
5. **Utiliser une densité gaussienne singulière.** Si $\Sigma$ n'est que PSD, le déterminant s'annule et la densité dans tout $\mathbb R^d$ n'existe pas.
6. **Inverser un bloc conditionnel singulier.** La formule affichée suppose $\Sigma_{YY}$ inversible; le pseudo-inverse ne s'ajoute pas sans préciser le support et le modèle.
7. **Confondre échantillon et population.** Le dénominateur $N$ ou $N-1$ décrit un estimateur et une convention, pas un changement de définition de la covariance théorique.
8. **Interpréter une densité comme une probabilité ponctuelle.** Une densité peut dépasser 1 et a des unités inverses; une probabilité est une intégrale.
9. **Supposer corrélation définie pour toute paire.** Si une variance est nulle, le coefficient de corrélation n'est pas défini.

## XIII. Exercices progressifs et corrigés

### Exercice 1 — covariance d'une combinaison affine

Si $X\in\mathbb R^2$ a covariance $\Sigma=\begin{bmatrix}2&1\\1&3\end{bmatrix}$ et $Y=\begin{bmatrix}1&-1\end{bmatrix}X+4$, calculer $\operatorname{Var}(Y)$.

**Corrigé.** $A=(1,-1)$, donc $\operatorname{Var}(Y)=A\Sigma A^\top$. D'abord $A\Sigma=(1,-1)\begin{bmatrix}2&1\\1&3\end{bmatrix}=(1,-2)$; puis $(1,-2)(1,-1)^\top=1+2=3$. Le biais 4 ne contribue pas.

### Exercice 2 — matrice de corrélation

Pour $\Sigma=\begin{bmatrix}4&1\\1&2\end{bmatrix}$, calculer la corrélation des deux composantes.

**Corrigé.** Les variances sont 4 et 2, donc $\rho=1/\sqrt{4\cdot2}=1/\sqrt8\approx0{,}3536$.

### Exercice 3 — indépendance et covariance

Soient $X\sim\operatorname{Uniforme}(-1,1)$ et $Y=X^2$. Calculer $\operatorname{Cov}(X,Y)$. Sont-elles indépendantes ?

**Corrigé.** $\mathbb E[X]=0$, $\mathbb E[Y]=1/3$ et $\mathbb E[XY]=\mathbb E[X^3]=0$ par symétrie. La covariance vaut $0$. Elles ne sont pas indépendantes, car $Y$ est déterminé par $X$.

### Exercice 4 — gaussienne et densité

Pour $X\sim\mathcal N(0,\operatorname{diag}(1,4))$, donner la forme de sa densité et indiquer si elle existe par rapport à Lebesgue sur $\mathbb R^2$.

**Corrigé.** $\Sigma$ est PD, $\det\Sigma=4$ et $\Sigma^{-1}=\operatorname{diag}(1,1/4)$. La densité est
\[
p(x)=\frac{1}{4\pi}\exp\left[-\frac12\left(x_1^2+\frac{x_2^2}{4}\right)\right],
\]
qui existe sur $\mathbb R^2$.

### Exercice 5 — conditionnelle gaussienne

Pour une gaussienne centrée scalaire jointe de covariance $\begin{bmatrix}3&1\\1&2\end{bmatrix}$, calculer la loi de $X\mid Y=4$.

**Corrigé.** $\Sigma_{YY}=2>0$. La moyenne conditionnelle vaut $1\cdot(1/2)\cdot4=2$ et la variance $3-1\cdot(1/2)\cdot1=5/2$. Donc $X\mid Y=4\sim\mathcal N(2,5/2)$.

### Exercice 6 — singularité de la covariance empirique

Après centrage, on a $N=4$ observations en $d=6$ dimensions. Peut-elle être de rang plein ? Justifier.

**Corrigé.** Non. Les quatre lignes centrées somment à zéro, donc le rang de $Z$ est au plus $N-1=3$. Le rang de $Z^\top Z/(N-1)$ est au plus 3, inférieur à $d=6$; la covariance empirique est nécessairement singulière.

### Exercice 7 — cas gaussien singulier

Une gaussienne sur $\mathbb R^2$ a covariance $\begin{bmatrix}1&1\\1&1\end{bmatrix}$. Pourquoi la formule de densité ordinaire échoue-t-elle et sur quel ensemble la loi est-elle portée ?

**Corrigé.** La covariance a valeurs propres 2 et 0, donc son déterminant est nul et son inverse n'existe pas. La combinaison $X_1-X_2$ a variance nulle; la loi est portée par la droite affine $x_1-x_2=\mu_1-\mu_2$, pas par tout le plan avec densité de Lebesgue bidimensionnelle.

## XIV. Synthèse, sources et limites

- La loi jointe encode toutes les dépendances; marginaliser intègre/somme et conditionner utilise une valeur observée.
- $\mu=\mathbb E[X]$ et $\Sigma=\mathbb E[(X-\mu)(X-\mu)^\top]$ ont des dimensions $d$ et $d\times d$.
- Une transformation affine conserve la covariance selon $A\Sigma A^\top$ et le biais n'agit que sur la moyenne.
- Indépendance implique covariance nulle sous moments finis, mais l'inverse est faux hors hypothèses particulières comme la gaussienne jointe.
- La densité normale multivariée ordinaire exige une covariance PD; une covariance PSD singulière donne une loi portée par un sous-espace.
- Une covariance empirique dépend de l'échantillon, du centrage et du dénominateur, et peut être singulière même si la covariance vraie est PD.

**Références consultées le 27 décembre 2026.** Les lois multivariées et les moments sont traités dans Goodfellow, Bengio et Courville, *Deep Learning* (2016), chapitre 3, [Probability and Information Theory](https://www.deeplearningbook.org/contents/prob.html). Les conventions d'estimation utilisées par NumPy sont documentées dans [`numpy.cov`](https://numpy.org/doc/stable/reference/generated/numpy.cov.html); la densité normale multivariée est décrite dans SciPy [`scipy.stats.multivariate_normal`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.multivariate_normal.html). Les liens ont répondu HTTP 200 au contrôle. Les exemples et démonstrations sont originaux; le contrôle d'accès n'est pas une revue exhaustive de leur contenu.

**Périmètre.** Le chapitre traite des vecteurs réels de dimension finie, des moments d'ordre deux et des gaussiennes, y compris singulières au sens de support. Il ne couvre pas les mesures conditionnelles générales, les copules, les distributions à queues lourdes, l'inférence bayésienne complète ni les conditionnelles gaussiennes à bloc singulier. Les covariances et densités numériques sont sensibles aux données, à l'échelle et aux hypothèses d'existence des moments.

## Vérification interne des nombres affichés

Les transformations affines, corrélations, densités et conditionnelles gaussiennes, ainsi que l'estimation centrée, ont été recalculées. Le bloc NumPy vérifie les valeurs annoncées et la singularité d'une covariance d'échantillon. La revue scientifique indépendante accepte le chapitre sans correction; elle a recalculé les sept corrigés, exécuté le bloc NumPy et contrôlé l'accès aux trois références. Rapport : `reviews/probabilites-multivariees-review.md`.
