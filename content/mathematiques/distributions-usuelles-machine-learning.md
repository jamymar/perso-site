---
id: math-common-distributions-ml
subject: "01 — Mathématiques appliquées à l'IA"
title: "Distributions usuelles en machine learning"
duration: "4 h (cours, calculs et exercices)"
prerequisites:
  - "Probabilités élémentaires, espérance et variance"
  - "Probabilités multivariées et calcul de vraisemblance"
objectives:
  - "Reconnaître les lois discrètes et continues usuelles et leurs supports."
  - "Lire correctement les paramètres, calculer des probabilités et des moments."
  - "Relier une loi à une vraisemblance, une fonction de perte ou un modèle probabiliste en ML."
  - "Éviter les confusions entre densité, masse, échelle et taux."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Distributions usuelles en machine learning

> **Convention.** Une variable aléatoire discrète est décrite par une fonction de masse $p(k)=\Pr(X=k)$. Une variable continue est décrite, lorsqu'elle possède une densité, par $f(x)$ et les probabilités s'obtiennent par intégration. Pour une loi continue, $f(x)$ n'est pas la probabilité de l'événement $X=x$ : cette probabilité vaut zéro. Dans tout le chapitre, les paramètres sont annoncés avec leur paramétrisation, car des lettres identiques désignent parfois des taux, des échelles ou des écarts-types selon les ouvrages et bibliothèques.

## I. Pourquoi choisir une loi

Un modèle probabiliste précise quelles observations sont plausibles et comment les paramètres du modèle déterminent leur probabilité. En apprentissage supervisé, maximiser la vraisemblance revient souvent à minimiser une perte négative logarithmique. Le choix de la loi fixe donc des hypothèses : support possible des données, forme du bruit, dispersion et comportement dans les queues.

Quelques correspondances fréquentes : une sortie binaire avec une loi de Bernoulli mène à l'entropie croisée binaire; une classe parmi $K$ avec une loi catégorielle mène à l'entropie croisée; un compte d'événements peut être modélisé par Poisson; une régression gaussienne à variance fixée mène au carré des résidus; un bruit de Laplace mène à une perte absolue. Ces liens sont exacts pour les modèles et hypothèses écrits; ils ne prouvent pas que les données réelles suivent ces lois.

## II. Notations et paramétrisations

- Le **support** indique les valeurs admissibles (ou, pour une densité, la région où elle peut être non nulle).
- Une **fonction de masse** additionne à 1 sur un support dénombrable. Une **densité** s'intègre à 1 par rapport à la mesure annoncée, souvent Lebesgue.
- $\mathbb E[X]$ et $\operatorname{Var}(X)$ désignent les moments lorsqu'ils existent. Une loi peut ne pas avoir une espérance ou une variance finie.
- $\Gamma(a)=\int_0^\infty t^{a-1}e^{-t}\,dt$ pour $a>0$, et $B(a,b)=\Gamma(a)\Gamma(b)/\Gamma(a+b)$.
- Les paramètres d'échelle sont positifs. Dans les formules continues, une translation $\ell$ et une échelle $s$ transforment une variable standard $Z$ en $X=\ell+sZ$; $s$ n'est pas nécessairement l'écart-type.

**Masse et densité ne sont pas interchangeables.** Une masse est une probabilité ponctuelle sans dimension. Une densité a l'unité inverse de celle de $X$; sa valeur peut dépasser 1. Par exemple une densité uniforme sur un intervalle de longueur $0{,}2$ vaut 5, sans contradiction puisque son intégrale vaut 1.

## III. Lois discrètes

### 1. Bernoulli : une réponse binaire

Pour $p\in[0,1]$, $X\sim\operatorname{Bernoulli}(p)$ prend ses valeurs dans $\{0,1\}$ et
\[
\Pr(X=x)=p^x(1-p)^{1-x},\qquad x\in\{0,1\}.
\]
Ainsi $\mathbb E[X]=p$ et $\operatorname{Var}(X)=p(1-p)$. Une sortie de classifieur $p_\theta(x)$ peut représenter $\Pr(Y=1\mid x)$; pour une cible $y\in\{0,1\}$, la perte négative logarithmique vaut
\[
-\log p_\theta(y\mid x)=-y\log p_\theta(x)-(1-y)\log(1-p_\theta(x)).
\]
En pratique, on calcule cette expression à partir des logits avec une opération numérique stable, plutôt que de former des probabilités extrêmes puis de prendre leur logarithme.

**Exemple.** Pour $p=0{,}3$, $\Pr(X=1)=0{,}3$, $\Pr(X=0)=0{,}7$, l'espérance vaut $0{,}3$ et la variance $0{,}3\times0{,}7=0{,}21$. Pour la cible $y=1$, la perte est $-\ln(0{,}3)\approx1{,}204$.

### 2. Binomiale : nombre de succès sur $n$ essais

Si $X_1,\ldots,X_n$ sont indépendantes et de loi Bernoulli$(p)$, leur somme $K=\sum_{i=1}^nX_i$ suit la loi binomiale $\operatorname{Bin}(n,p)$ :
\[
\Pr(K=k)=\binom nk p^k(1-p)^{n-k},\quad k=0,\ldots,n,
\qquad \mathbb E[K]=np,\quad \operatorname{Var}(K)=np(1-p).
\]
L'indépendance et la probabilité constante $p$ par essai font partie du modèle. Pour des probabilités différentes, la somme suit en général une loi de Poisson-binomial, pas une binomiale ordinaire.

**Démonstration.** Pour un ensemble fixé de $k$ essais réussis, l'indépendance donne la probabilité $p^k(1-p)^{n-k}$. Il existe $\binom nk$ ensembles de $k$ positions, disjoints et équiprobables, d'où la masse ci-dessus. Par linéarité de l'espérance, $\mathbb E[K]=\sum_i p=np$. Les covariances entre essais indépendants étant nulles, $\operatorname{Var}(K)=\sum_i p(1-p)=np(1-p)$.

**Calcul.** Si $n=5$ et $p=0{,}4$, alors
\[
\Pr(K=2)=\binom52(0{,}4)^2(0{,}6)^3=10\times0{,}16\times0{,}216=0{,}3456,
\]
avec moyenne 2 et variance 1,2.

### 3. Catégorielle : une classe parmi $K$

Soit $p=(p_1,\ldots,p_K)$ avec $p_j\ge0$ et $\sum_jp_j=1$. Une variable de classe $C$ prend une catégorie $j$ avec probabilité $p_j$. Pour les calculs vectoriels, on représente souvent la catégorie par le vecteur indicateur $Z=e_C\in\mathbb R^K$ :
\[
\Pr(Z=e_j)=p_j,\qquad \mathbb E[Z]=p,\qquad
\operatorname{Cov}(Z)=\operatorname{diag}(p)-pp^\top.
\]
Le label entier $j$ est un code de catégorie; sa moyenne numérique dépend de l'ordre arbitraire des étiquettes. L'espérance ci-dessus porte sur le codage one-hot, pas sur un numéro de classe arbitrairement ordonné.

**Exemple.** Pour $p=(0{,}2,0{,}5,0{,}3)^\top$, la covariance du vecteur one-hot est
\[
\begin{bmatrix}
0{,}16&-0{,}10&-0{,}06\\
-0{,}10&0{,}25&-0{,}15\\
-0{,}06&-0{,}15&0{,}21
\end{bmatrix}.
\]
Chaque ligne somme à zéro, car les coordonnées one-hot somment toujours à 1.

### 4. Multinomiale : comptes par catégorie

Pour $n$ essais catégoriels indépendants de probabilités $p$, le vecteur de comptes $N=(N_1,\ldots,N_K)$ vérifie $\sum_jN_j=n$ et
\[
\Pr(N=k)=\frac{n!}{\prod_j k_j!}\prod_{j=1}^Kp_j^{k_j},
\quad k_j\in\mathbb N,\quad \sum_jk_j=n.
\]
Ses moments sont $\mathbb E[N]=np$ et
\[
\operatorname{Cov}(N)=n\bigl(\operatorname{diag}(p)-pp^\top\bigr).
\]
Les comptes sont dépendants à cause de la contrainte de somme fixe : augmenter un compte réduit la place disponible pour les autres.

**Calcul.** Avec $n=4$, $p=(0{,}2,0{,}5,0{,}3)$ et $k=(1,2,1)$,
\[
\Pr(N=k)=\frac{4!}{1!2!1!}(0{,}2)(0{,}5)^2(0{,}3)=12\times0{,}015=0{,}18.
\]
L'espérance des comptes est $(0{,}8,2,1{,}2)^\top$.

### 5. Poisson : compte d'événements

Pour $\lambda\ge0$, $K\sim\operatorname{Poisson}(\lambda)$ a pour support $\mathbb N$ et
\[
\Pr(K=k)=e^{-\lambda}\frac{\lambda^k}{k!},\quad \mathbb E[K]=\operatorname{Var}(K)=\lambda.
\]
Un modèle de comptage à taux constant $\rho$ par unité de temps sur une exposition $t$ utilise $\lambda=\rho t$. C'est un modèle simple d'événements rares lorsque les occurrences sont approximativement indépendantes et que le taux est stable. Une surdispersion observée (variance empirique supérieure à la moyenne) peut signaler une hétérogénéité ou une dépendance que le Poisson ne représente pas.

**Dérivation des moments.** En décalant l'indice de la série, $\mathbb E[K]=\sum_{k\ge1} k e^{-\lambda}\lambda^k/k!=\lambda$. De même, $\mathbb E[K(K-1)]=\lambda^2$; donc $\mathbb E[K^2]=\lambda^2+\lambda$ et $\operatorname{Var}(K)=\lambda$. Pour $\lambda=2{,}5$, $\Pr(K=0)=e^{-2{,}5}\approx0{,}0821$.

## IV. Lois continues

### 1. Uniforme sur un intervalle

Pour $a<b$, $X\sim\operatorname{Uniforme}(a,b)$ a pour densité
\[
f(x)=\frac{1}{b-a}\mathbf1_{[a,b]}(x),\quad
\mathbb E[X]=\frac{a+b}{2},\quad \operatorname{Var}(X)=\frac{(b-a)^2}{12}.
\]
Sur $[2,6]$, la densité vaut $1/4$, l'espérance 4 et la variance $4/3$. La probabilité que $X\in[3,5]$ vaut la longueur $2$ divisée par $4$, soit $1/2$. L'uniforme sert notamment à modéliser un tirage borné ou à injecter un jitter; cette dernière utilisation est une méthode de régularisation/augmentation, pas une preuve que le bruit réel est uniforme.

### 2. Exponentielle et Gamma : temps d'attente et variables positives

Avec un **taux** $\lambda>0$, la loi exponentielle a pour densité
\[
f(x)=\lambda e^{-\lambda x}\mathbf1_{x\ge0},\qquad
\mathbb E[X]=\lambda^{-1},\quad \operatorname{Var}(X)=\lambda^{-2}.
\]
Sa fonction de survie est $\Pr(X>t)=e^{-\lambda t}$. Si l'on préfère un paramètre **échelle** $\theta=1/\lambda$, la densité est $\theta^{-1}e^{-x/\theta}$, l'espérance vaut $\theta$ et la variance $\theta^2$. L'exponentielle décrit un temps d'attente sous hypothèse de taux constant (et possède la propriété sans mémoire).

La Gamma avec forme $\alpha>0$ et **taux** $\beta>0$ possède la densité
\[
f(x)=\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}\mathbf1_{x>0},\qquad
\mathbb E[X]=\frac\alpha\beta,\quad \operatorname{Var}(X)=\frac\alpha{\beta^2}.
\]
En paramétrisation forme-échelle $\theta=1/\beta$, sa densité devient $x^{\alpha-1}e^{-x/\theta}/(\Gamma(\alpha)\theta^\alpha)$, avec moyenne $\alpha\theta$ et variance $\alpha\theta^2$. L'exponentielle est le cas $\alpha=1$. La Gamma est utile pour des quantités positives et comme prior de taux dans certains modèles de comptage, mais le choix dépend du mécanisme et des données.

**Exemple.** Pour forme $\alpha=3$ et taux $\beta=2$, la moyenne est $3/2=1{,}5$, la variance $3/4=0{,}75$, et $f(1)=2^3e^{-2}/\Gamma(3)=4e^{-2}\approx0{,}5413$.

### 3. Bêta et Dirichlet : probabilités et vecteurs de probabilités

Pour $\alpha,\beta>0$, la loi Bêta est portée par $(0,1)$ :
\[
f(x)=\frac{x^{\alpha-1}(1-x)^{\beta-1}}{B(\alpha,\beta)},\qquad
\mathbb E[X]=\frac{\alpha}{\alpha+\beta},\quad
\operatorname{Var}(X)=\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}.
\]
Elle modélise une incertitude sur une probabilité inconnue $p$. Avec un prior $p\sim\operatorname{Beta}(\alpha,\beta)$ et des observations Bernoulli indépendantes contenant $s$ succès et $f$ échecs, le posterior est $\operatorname{Beta}(\alpha+s,\beta+f)$.

**Démonstration de conjugaison.** À constante indépendante de $p$ près, la vraisemblance est $p^s(1-p)^f$. La densité a priori est proportionnelle à $p^{\alpha-1}(1-p)^{\beta-1}$. Leur produit est proportionnel à $p^{\alpha+s-1}(1-p)^{\beta+f-1}$, qui est le noyau d'une densité Bêta. Avec un prior $\operatorname{Beta}(2,2)$, 8 succès et 2 échecs donnent le posterior $\operatorname{Beta}(10,4)$, de moyenne $10/14=5/7\approx0{,}7143$.

La Dirichlet généralise la Bêta aux vecteurs $p=(p_1,\ldots,p_K)$ du simplexe $p_j>0$, $\sum_jp_j=1$. Pour $\alpha_j>0$ et $\alpha_0=\sum_j\alpha_j$,
\[
f(p)=\frac{\Gamma(\alpha_0)}{\prod_j\Gamma(\alpha_j)}\prod_jp_j^{\alpha_j-1},\qquad
\mathbb E[p_j]=\frac{\alpha_j}{\alpha_0},
\]
\[
\operatorname{Cov}(p_i,p_j)=\frac{\alpha_i(\alpha_0\mathbf1_{i=j}-\alpha_j)}{\alpha_0^2(\alpha_0+1)}.
\]
Un prior Dirichlet conjugué à une vraisemblance multinomiale reçoit les comptes catégorie par catégorie : $\alpha_j$ devient $\alpha_j+n_j$. Les tirages de probabilité somment à 1; les composantes ne sont pas indépendantes.

### 4. Normale : bruit symétrique et régression

La normale $X\sim\mathcal N(\mu,\sigma^2)$, avec $\sigma>0$, a densité
\[
f(x)=\frac{1}{\sigma\sqrt{2\pi}}\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right),\qquad
\mathbb E[X]=\mu,\quad \operatorname{Var}(X)=\sigma^2.
\]
Le second paramètre de cette notation est la **variance**; beaucoup d'API prennent plutôt un paramètre `scale=σ`, l'écart-type. Une observation continue n'a toujours pas de probabilité ponctuelle. En régression, supposer $Y\mid x\sim\mathcal N(\mu_\theta(x),\sigma^2)$ avec $\sigma$ constant rend la partie dépendant de $\theta$ de la négative log-vraisemblance proportionnelle à $\sum_i(y_i-\mu_\theta(x_i))^2$. Si $\sigma$ est apprise ou varie avec $x$, le terme $\log\sigma$ doit aussi être conservé.

Pour $\mu=1$, $\sigma=2$ et $x=3$, la densité vaut $e^{-1/2}/(2\sqrt{2\pi})\approx0{,}1210$. Ce nombre est une densité, pas une probabilité de l'observation exacte.

### 5. Student-t et Laplace : queues lourdes et résidus robustes

La Student-$t$ à $\nu>0$ degrés de liberté, position $\mu$ et échelle $s>0$ a pour densité
\[
f(x)=\frac{\Gamma((\nu+1)/2)}{\Gamma(\nu/2)\sqrt{\nu\pi}\,s}
\left(1+\frac{1}{\nu}\left(\frac{x-\mu}{s}\right)^2\right)^{-(\nu+1)/2}.
\]
Sa moyenne vaut $\mu$ seulement si $\nu>1$; sa variance vaut $s^2\nu/(\nu-2)$ seulement si $\nu>2$. Pour $\nu\le1$, la moyenne absolue diverge; pour $1<\nu\le2$, la moyenne existe mais la variance infinie. La Student-$t$ a des queues plus lourdes que la normale pour un nombre fini de degrés de liberté et peut convenir à une vraisemblance robuste, sous réserve de vérifier l'adéquation.

La Laplace de position $\mu$ et échelle $b>0$ a densité
\[
f(x)=\frac1{2b}\exp\left(-\frac{|x-\mu|}{b}\right),\qquad
\mathbb E[X]=\mu,\quad \operatorname{Var}(X)=2b^2.
\]
Elle a un pic central et des queues exponentielles. Une vraisemblance Laplace à échelle fixe conduit à une perte proportionnelle à $\sum_i|y_i-\mu_\theta(x_i)|$; minimiser cette perte seule estime une médiane conditionnelle. Pour $\mu=0,b=1$, $f(0)=1/2$ et la variance vaut 2.

## V. Carte de choix : quelle structure les données imposent-elles ?

```mermaid
flowchart TD
  A[Variable observée] --> B{Valeurs possibles ?}
  B -->|0 ou 1| C[Bernoulli]
  B -->|compte de succès sur n essais| D[Binomiale]
  B -->|une catégorie| E[Catégorielle]
  B -->|comptes de K catégories| F[Multinomiale]
  B -->|compte d'événements sur une exposition| G[Poisson, si taux stable]
  B -->|réelle bornée| H[Uniforme ou autre densité bornée]
  B -->|positive / temps d'attente| I[Exponentielle ou Gamma]
  B -->|probabilité inconnue / simplex| J[Bêta / Dirichlet]
  B -->|réelle non bornée| K{Hypothèse sur résidus}
  K -->|symétrie, bruit gaussien| L[Normale]
  K -->|queues lourdes| M[Student-t]
  K -->|pénalité absolue| N[Laplace]
```

Ce diagramme est un premier filtre par support et forme, pas un algorithme automatique de sélection. Il faut confronter le modèle aux données, aux mécanismes de production, aux dépendances et aux objectifs de décision. En particulier, un bon ajustement marginal ne valide pas une hypothèse d'indépendance entre observations.

## VI. Tableau de révision

| Loi et paramètres | Support | Espérance | Variance | Usage ou précaution |
|---|---|---:|---:|---|
| Bernoulli$(p)$ | $\{0,1\}$ | $p$ | $p(1-p)$ | Cible binaire et BCE |
| Binomiale$(n,p)$ | $\{0,\ldots,n\}$ | $np$ | $np(1-p)$ | $n$ essais IID de même $p$ |
| Catégorielle$(p_1,\ldots,p_K)$ | catégories $1,\ldots,K$ | vecteur one-hot $p$ | $\operatorname{diag}(p)-pp^\top$ | Classification multi-classe |
| Multinomiale$(n,p)$ | $k_j\ge0,\sum k_j=n$ | $np$ | $n(\operatorname{diag}(p)-pp^\top)$ | Comptes par classe |
| Poisson$(\lambda)$ | $\mathbb N$ | $\lambda$ | $\lambda$ | Comptage à taux/exposition homogènes |
| Uniforme$(a,b)$ | $[a,b]$ | $(a+b)/2$ | $(b-a)^2/12$ | Tirage borné, jitter simple |
| Exponentielle$(\lambda\ \text{taux})$ | $[0,\infty)$ | $1/\lambda$ | $1/\lambda^2$ | Temps d'attente à taux constant |
| Gamma$(\alpha,\beta\ \text{taux})$ | $(0,\infty)$ | $\alpha/\beta$ | $\alpha/\beta^2$ | Quantité positive, prior sur un taux |
| Bêta$(\alpha,\beta)$ | $(0,1)$ | $\alpha/(\alpha+\beta)$ | $\alpha\beta/[(\alpha+\beta)^2(\alpha+\beta+1)]$ | Incertitude sur une probabilité |
| Dirichlet$(\alpha)$ | simplexe | $\alpha_j/\alpha_0$ | formule section IV.3 | Incertitude sur un vecteur de probabilités |
| Normale$(\mu,\sigma^2)$ | $\mathbb R$ | $\mu$ | $\sigma^2$ | Bruit gaussien, carré des résidus si échelle fixe |
| Student-$t$(\nu,\mu,s)$ | $\mathbb R$ | $\mu$ si $\nu>1$ | $s^2\nu/(\nu-2)$ si $\nu>2$ | Queues lourdes; variance parfois infinie |
| Laplace$(\mu,b)$ | $\mathbb R$ | $\mu$ | $2b^2$ | Bruit à queues exponentielles, L1 à échelle fixe |

## VII. Paramétrisations en SciPy et NumPy

Dans `scipy.stats`, les lois continues suivent souvent une convention générique `loc` + `scale`. Cela ne rend pas `scale` égal à l'écart-type pour toutes les lois : pour `norm`, `scale=σ`; pour `expon`, `scale=1/λ`; pour `gamma`, `scale=1/β` si le chapitre utilise le taux $\beta$; pour `laplace`, `scale=b`; pour `t`, `scale=s`. `scipy.stats.gamma(a, scale=...)` nomme `a` le paramètre de forme, tandis que le cours l'écrit $\alpha$. Pour `scipy.stats.dirichlet`, la dimension est portée par le tableau de concentration $\alpha$.

**À vérifier avant d'appeler une bibliothèque :** l'ordre des paramètres, leur nom et unité, le support, et la convention variance/écart-type ou taux/échelle. Une fonction appelée `scale` n'est pas un taux. NumPy fournit des méthodes d'échantillonnage sur un générateur (`rng = np.random.default_rng(seed)`); SciPy fournit aussi des fonctions de masse, densité, moments et quantiles. Les objets mathématiques et le comportement de l'API doivent être distingués.

### Bloc NumPy/SciPy reproductible

Le bloc suivant vérifie les valeurs calculées plus haut et plusieurs moments. Il utilise un générateur à graine explicite pour rendre l'échantillonnage reproductible dans un environnement compatible; les calculs de masse/densité sont déterministes.

```python
import numpy as np
from scipy import stats

# Bernoulli, binomiale et multinomiale
assert np.isclose(stats.bernoulli.mean(0.3), 0.3)
assert np.isclose(stats.bernoulli.var(0.3), 0.21)
assert np.isclose(stats.binom.pmf(2, n=5, p=0.4), 0.3456)
p = np.array([0.2, 0.5, 0.3])
assert np.isclose(stats.multinomial.pmf([1, 2, 1], n=4, p=p), 0.18)

# Poisson et loi uniforme
assert np.isclose(stats.poisson.pmf(0, mu=2.5), np.exp(-2.5))
assert np.isclose(stats.poisson.var(mu=2.5), 2.5)
u = stats.uniform(loc=2, scale=4)  # intervalle [2, 6]
assert np.isclose(u.mean(), 4.0)
assert np.isclose(u.var(), 4.0 / 3.0)
assert np.isclose(u.cdf(5) - u.cdf(3), 0.5)

# Exponentielle : SciPy prend scale=1/taux
exp = stats.expon(scale=1 / 2)
assert np.isclose(exp.mean(), 0.5)
assert np.isclose(exp.sf(1), np.exp(-2))

# Gamma : forme a=3 et échelle 1/taux=1/2
gamma = stats.gamma(a=3, scale=1 / 2)
assert np.isclose(gamma.mean(), 1.5)
assert np.isclose(gamma.var(), 0.75)
assert np.isclose(gamma.pdf(1), 4 * np.exp(-2))

# Bêta, moyenne postérieure et Dirichlet
beta = stats.beta(a=2, b=3)
assert np.isclose(beta.mean(), 0.4)
assert np.isclose(beta.var(), 0.04)
posterior = stats.beta(a=2 + 8, b=2 + 2)
assert np.isclose(posterior.mean(), 5 / 7)
alpha = np.array([2.0, 3.0, 1.0])
assert np.allclose(stats.dirichlet.mean(alpha), [1 / 3, 1 / 2, 1 / 6])
assert np.isclose(stats.dirichlet.mean(alpha).sum(), 1.0)

# Normale, Student-t et Laplace
normal = stats.norm(loc=1, scale=2)  # scale est l'écart-type
assert np.isclose(normal.pdf(3), np.exp(-0.5) / (2 * np.sqrt(2 * np.pi)))
t_dist = stats.t(df=3, loc=0, scale=2)
assert np.isclose(t_dist.var(), 12.0)
laplace = stats.laplace(loc=0, scale=1)
assert np.isclose(laplace.pdf(0), 0.5)
assert np.isclose(laplace.var(), 2.0)

# Tirage NumPy reproductible et support vérifié
rng = np.random.default_rng(2026)
sample = rng.binomial(n=1, p=0.3, size=1000)
assert sample.shape == (1000,)
assert set(np.unique(sample)).issubset({0, 1})

print("Toutes les assertions de distributions passent.")
```

## VIII. Erreurs fréquentes

1. **Lire une densité comme une probabilité ponctuelle.** Pour une loi continue, intégrer sur un intervalle ou calculer une fonction de répartition.
2. **Confondre variance et écart-type.** Dans $\mathcal N(\mu,\sigma^2)$, le second paramètre est la variance; `scipy.stats.norm(scale=...)` reçoit $\sigma$.
3. **Confondre taux et échelle.** Exponentielle de taux $\lambda$ correspond à `scale=1/λ`; Gamma de taux $\beta$ correspond à `scale=1/β`.
4. **Appliquer la binomiale avec des essais non identiques.** La formule binomiale suppose des Bernoulli indépendantes de paramètre commun $p$.
5. **Traiter des comptes multinomiaux comme indépendants.** Leur somme fixée induit des covariances négatives entre catégories distinctes.
6. **Prendre un label numérique pour une quantité ordonnée.** Les entiers d'une classification sont des identifiants, sauf si un ordre/une distance a un sens scientifique.
7. **Utiliser une variance qui n'existe pas.** La variance Student-$t$ est infinie pour $0<\nu\le2$; la moyenne n'existe pas pour $0<\nu\le1$.
8. **Choisir une loi uniquement parce qu'elle donne une perte familière.** La perte induit une vraisemblance et des hypothèses de bruit; vérifier support, dépendances, dispersion et calibrage.
9. **Ajouter un epsilon sans comprendre son rôle.** Les probabilités exactement nulles peuvent donner une log-vraisemblance infinie; le clipping est une décision numérique qui modifie le calcul, tandis que les logits et fonctions `logpmf`/`logpdf` évitent souvent les sous-flux.

## IX. Exercices progressifs et corrigés

### Exercice 1 — Bernoulli

Une cible est modélisée par Bernoulli$(0{,}8)$. Calculer sa moyenne, sa variance et la perte négative logarithmique d'une observation $y=0$.

**Correction.** La moyenne vaut $0{,}8$, la variance $0{,}8(0{,}2)=0{,}16$. Pour $y=0$, la probabilité observée vaut $1-p=0{,}2$, donc la perte est $-\ln(0{,}2)\approx1{,}6094$.

### Exercice 2 — Binomiale

Pour $K\sim\operatorname{Bin}(8,0{,}25)$, calculer $\mathbb E[K]$, $\operatorname{Var}(K)$ et $\Pr(K=0)$.

**Correction.** $\mathbb E[K]=8(0{,}25)=2$; $\operatorname{Var}(K)=8(0{,}25)(0{,}75)=1{,}5$. La probabilité nulle est $(0{,}75)^8\approx0{,}1001$.

### Exercice 3 — Catégorielle contre multinomiale

Un classifieur a $p=(0{,}1,0{,}6,0{,}3)$. Donner la covariance du vecteur one-hot d'une observation, puis l'espérance des comptes sur $n=10$ essais indépendants.

**Correction.** $\operatorname{diag}(p)-pp^\top$ vaut
\[
\begin{bmatrix}0{,}09&-0{,}06&-0{,}03\\-0{,}06&0{,}24&-0{,}18\\-0{,}03&-0{,}18&0{,}21\end{bmatrix}.
\]
Les comptes suivent une multinomiale et leur espérance est $10p=(1,6,3)^\top$.

### Exercice 4 — Poisson

Un capteur enregistre des événements à taux $3$ par heure pendant 20 minutes. Sous le modèle de Poisson homogène, donner $\lambda$, la moyenne, la variance et la probabilité d'aucun événement.

**Correction.** L'exposition vaut $1/3$ heure, donc $\lambda=3(1/3)=1$. Moyenne et variance valent 1; $\Pr(K=0)=e^{-1}\approx0{,}3679$. Ce calcul dépend de l'hypothèse de taux stable.

### Exercice 5 — Exponentielle ou Gamma

Une durée est modélisée par une exponentielle de taux $4$ par minute. Calculer sa moyenne, sa variance et $\Pr(X>0{,}5)$.

**Correction.** Moyenne $1/4=0{,}25$ minute; variance $1/16=0{,}0625$ minute$^2$; survie $e^{-4(0{,}5)}=e^{-2}\approx0{,}1353$.

### Exercice 6 — Bêta-Bernoulli

Un prior Beta$(1,1)$ est mis à jour avec 6 succès et 4 échecs. Donner le posterior et sa moyenne.

**Correction.** Le posterior est Beta$(1+6,1+4)=$ Beta$(7,5)$. Sa moyenne vaut $7/12\approx0{,}5833$. Le prior uniforme a fourni une pseudo-contribution d'un succès et d'un échec dans cette paramétrisation, mais son interprétation dépend du modèle bayésien choisi.

### Exercice 7 — Normale et échelle

Soit $X\sim\mathcal N(2,9)$. Quel `scale` transmettre à `scipy.stats.norm`? Quelle est la variance? Calculer le score standardisé en $x=5$.

**Correction.** $\sigma^2=9$, donc l'écart-type et le `scale` SciPy sont $3$. La variance reste 9. Le score standardisé vaut $(5-2)/3=1$.

### Exercice 8 — Student-t

Pour une Student-t de degrés de liberté $\nu=1{,}5$, position $\mu=0$ et échelle $s=2$, la moyenne et la variance existent-elles?

**Correction.** La moyenne existe car $\nu>1$ et vaut 0. La variance n'existe pas comme quantité finie, car $\nu\le2$; il ne faut pas substituer $s^2\nu/(\nu-2)$ comme une variance ordinaire positive.

### Exercice 9 — Loi adaptée

Associer un modèle initial à chaque observation (sans prétendre que l'ajustement est validé) : (a) classe parmi 12; (b) nombre d'incidents dans une fenêtre de durée fixée; (c) fraction inconnue de clics; (d) résidu réel avec valeurs aberrantes.

**Correction.** (a) catégorielle pour une observation, multinomiale pour des comptes; (b) Poisson si le taux est raisonnablement stable, sinon envisager un modèle plus riche; (c) Bêta pour l'incertitude sur une probabilité binaire, ou Dirichlet pour plusieurs catégories; (d) une Student-t ou une Laplace peut être comparée à une normale. Les données, l'objectif et les diagnostics déterminent la suite.

## X. Périmètre et limites

Ce chapitre donne les lois de base à un paramètre ou à faible dimension et leurs moments usuels. Il ne couvre pas en détail les familles binomiale négative, hypergéométrique, log-normale, Weibull, les lois tronquées/censurées, les mélanges, les lois conditionnelles à dépendances, ni les procédures d'inférence et tests d'adéquation. Une formule marginale ou une vraisemblance à observation indépendante ne traite pas à elle seule une structure temporelle, spatiale ou hiérarchique.

Une distribution paramétrique est une hypothèse de travail. Il faut examiner les résidus, la calibration, les queues, la surdispersion et les mécanismes de collecte; ajuster une loi marginale ne suffit pas à vérifier l'indépendance. Les paramètres Bêta/Dirichlet n'impliquent pas une fréquence observée exacte en petit échantillon, et les pertes négatives logarithmiques deviennent sensibles aux prédictions confiantes erronées. Enfin, un modèle peut être utile comme approximation prédictive sans être une description mécaniste fidèle.

## Sources consultées et vérification

Le 27 décembre 2026, les pages officielles SciPy listées ci-dessous ont été consultées pour les supports, les noms de paramètres, les méthodes de masse/densité et les conventions d'échelle; chacune a répondu HTTP GET 200. La documentation NumPy a été consultée pour le générateur et la graine explicite. Ces références documentent les API et formules associées; elles ne valident pas l'adéquation d'une loi à un jeu de données ni ne remplacent les démonstrations du chapitre.

| Référence | URL | Utilisation |
|---|---|---|
| SciPy `bernoulli` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bernoulli.html | Support et paramètre de Bernoulli |
| SciPy `binom` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.binom.html | Loi binomiale et fonctions de masse/moments |
| SciPy `multinomial` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.multinomial.html | Comptes catégoriels et somme des probabilités |
| SciPy `poisson` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.poisson.html | Paramètre de compte et fonctions de masse |
| SciPy `uniform` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.uniform.html | Convention `loc`/`scale` |
| SciPy `expon` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.expon.html | Échelle de l'exponentielle |
| SciPy `gamma` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gamma.html | Paramètre de forme et convention d'échelle |
| SciPy `beta` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.beta.html | Paramètres de forme et moments |
| SciPy `dirichlet` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.dirichlet.html | Concentrations, support simplex, moyenne et covariance |
| SciPy `norm` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.norm.html | `loc` et écart-type `scale` |
| SciPy `t` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.t.html | Degrés de liberté, position et échelle |
| SciPy `laplace` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.laplace.html | Position et échelle Laplace |
| NumPy `Generator` | https://numpy.org/doc/stable/reference/random/generator.html | Tirages pseudo-aléatoires et générateur explicite |

## Vérification interne

Le bloc NumPy/SciPy a été exécuté et ses assertions passent. Les valeurs d'exemple et les neuf corrigés ont été recalculés. La revue scientifique indépendante a accepté les formules, paramétrisations, dimensions et références sans demander de correction; son rapport est `reviews/distributions-usuelles-machine-learning-review.md`.
