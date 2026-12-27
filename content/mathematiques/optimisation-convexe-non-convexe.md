---
id: math-convex-and-nonconvex-optimization
subject: "01 — Mathématiques appliquées à l'IA"
title: "Optimisation convexe et non convexe"
duration: "4 h (cours, preuves et exercices)"
prerequisites:
  - "Algèbre linéaire, dérivées et matrices symétriques PSD"
  - "Fonctions de plusieurs variables et points stationnaires"
objectives:
  - "Vérifier si un ensemble ou une fonction est convexe à partir de définitions et dérivées."
  - "Relier convexité, minima globaux, stationnarité et forte convexité sous hypothèses explicites."
  - "Analyser des objectifs quadratiques et logistiques, puis distinguer leurs propriétés des réseaux neuronaux."
  - "Appliquer Jensen et reconnaître les limites de conclusions fondées sur la seule convexité."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Optimisation convexe et non convexe

> **À garder distinct.** Un ensemble est convexe si tous les segments entre ses points restent dans l'ensemble. Une fonction est convexe si son graphe reste sous les cordes entre deux points de son domaine. La convexité d'une perte en ses **prédictions** ne garantit pas sa convexité en ses **paramètres** si le modèle qui produit ces prédictions est non linéaire.

## I. Ensembles convexes et combinaisons convexes

Un ensemble $C\subseteq\mathbb R^d$ est **convexe** si, pour tous $x,y\in C$ et tout $t\in[0,1]$,
\[
tx+(1-t)y\in C.
\]
Le point $tx+(1-t)y$ parcourt le segment fermé reliant $x$ et $y$. Une **combinaison convexe** de points $x_1,\ldots,x_k$ est
\[
\sum_{i=1}^k\lambda_ix_i,\qquad \lambda_i\ge0,\quad \sum_i\lambda_i=1.
\]
Un ensemble est convexe exactement lorsqu'il contient toutes les combinaisons convexes finies de ses points. Les demi-espaces, les boules, les intervalles, les sous-espaces affines et les simplexes sont convexes. Le cercle sans son disque intérieur ne l'est pas : deux points opposés sont sur le cercle, mais leur milieu est le centre, qui n'y appartient pas. L'union de deux boules séparées est généralement non convexe.

**Exemple.** Dans la boule unité euclidienne, $x=(1,0)$ et $y=(0,1)$ ont norme 1. Pour $t=1/4$, leur combinaison vaut $(1/4,3/4)$ et sa norme est $\sqrt{10}/4\approx0{,}7906\le1$; elle reste dans la boule. Sur le cercle unité, les points $(1,0)$ et $(-1,0)$ ont un milieu $(0,0)$ qui n'est pas sur le cercle.

La convexité des ensembles permet d'interpréter un problème d'optimisation : un segment entre deux solutions admissibles reste admissible. Ce chapitre traite principalement des fonctions sans contraintes; le traitement systématique des contraintes convexes et des conditions de Lagrange viendra plus tard.

## II. Fonctions convexes : définition, stricte convexité et Jensen

Soit $C$ un domaine convexe et $f:C\to\mathbb R$. La fonction $f$ est **convexe** si, pour tous $x,y\in C$ et $t\in[0,1]$,
\[
\boxed{f(tx+(1-t)y)\le tf(x)+(1-t)f(y)}.
\]
Géométriquement, la corde reliant $(x,f(x))$ à $(y,f(y))$ est au-dessus du graphe. Elle est **strictement convexe** si l'inégalité est stricte pour tous $x\ne y$ et $0<t<1$. Une fonction affine est à la fois convexe et concave avec égalité partout.

### Inégalité de Jensen

Par itération de la définition, pour des poids $\lambda_i\ge0$ de somme 1,
\[
f\left(\sum_i\lambda_ix_i\right)\le\sum_i\lambda_if(x_i).
\]
Si $X$ est une variable aléatoire dont le support appartient à $C$ et si les espérances existent, la version intégrale est
\[
\boxed{f(\mathbb E[X])\le\mathbb E[f(X)]}.
\]
**Démonstration pour deux points.** C'est exactement la définition avec $t=\lambda_1$ et $1-t=\lambda_2$. La version finie s'obtient par induction sur le nombre de points; la version probabiliste s'étend par intégration sous des hypothèses d'intégrabilité.

**Calcul.** Soit $X$ égal à $-1$ ou $1$ avec probabilité $1/2$, et $f(x)=x^2$. Alors $f(\mathbb E X)=f(0)=0$ tandis que $\mathbb E f(X)=1$. L'inégalité $0\le1$ est stricte car $f$ est strictement convexe et $X$ n'est pas constante.

### Forte convexité

Une fonction différentiable est **fortement convexe** de paramètre $m>0$ si
\[
f(y)\ge f(x)+\nabla f(x)^\top(y-x)+\frac m2\|y-x\|_2^2
\quad\text{pour tous }x,y\in C.
\]
Pour une fonction deux fois différentiable sur un domaine convexe ouvert, la condition $\nabla^2f(x)\succeq mI$ partout est une caractérisation équivalente. La forte convexité implique la stricte convexité et pénalise quantitativement les éloignements; la stricte convexité seule n'impose pas de courbure uniforme. Par exemple $x\mapsto x^4$ est strictement convexe sur $\mathbb R$, mais sa dérivée seconde s'annule à 0 et il n'existe pas de constante $m>0$ valable globalement.

## III. Caractérisations par les dérivées

Les conditions différentielles ci-dessous supposent un **domaine convexe ouvert**. La convexité du domaine ne peut pas être omise.

### 1. Condition de premier ordre

Si $f$ est différentiable sur $C$, alors elle est convexe si et seulement si
\[
\boxed{f(y)\ge f(x)+\nabla f(x)^\top(y-x)\quad\text{pour tous }x,y\in C.}
\]
Le membre de droite est l'approximation affine tangente en $x$ : pour une fonction convexe, cette tangente reste sous le graphe.

**Dérivation de la nécessité.** Pour $0<t\le1$, la convexité donne
$f(x+t(y-x))\le(1-t)f(x)+tf(y)$. On soustrait $f(x)$, on divise par $t$ puis on fait tendre $t$ vers 0; la dérivée directionnelle en $x$ conduit à l'inégalité. La suffisance s'obtient en appliquant l'inégalité tangentielle au point $z=tx+(1-t)y$ vers $x$ et $y$, puis en pondérant les deux inégalités.

### 2. Condition de second ordre

Si $f$ est deux fois différentiable sur un domaine convexe ouvert, alors
\[
\boxed{f\text{ convexe}\iff \nabla^2f(x)\succeq0\text{ pour tout }x\in C.}
\]
En effet, restreindre $f$ à n'importe quelle droite donne une fonction univariée; sa dérivée seconde est $v^\top\nabla^2 f(x)v$. Une courbure non négative dans chaque direction équivaut à une Hessienne PSD et à la convexité le long de toute droite.

Si la Hessienne est définie positive partout, $f$ est strictement convexe, mais cette condition est suffisante et non nécessaire : $x^4$ est strictement convexe alors que sa Hessienne vaut 0 à l'origine. Une Hessienne uniformément minorée par $mI$ donne une forte convexité. Il faut une Hessienne symétrique, ce qui est assuré pour une fonction $C^2$ par l'égalité des dérivées croisées.

**Exemple de domaine important.** $f(x)=1/x^2$ a $f''(x)=6/x^4>0$ pour tout $x\ne0$, mais son domaine $\mathbb R\setminus\{0\}$ n'est pas convexe. Le seul signe de la dérivée seconde ne suffit donc pas à établir la convexité de la fonction sur ce domaine.

## IV. Minima, stationnarité et points selles

Un **minimum global** $x^\star$ satisfait $f(x^\star)\le f(x)$ pour tout $x$ admissible. Un **minimum local** satisfait la même inégalité seulement dans un voisinage. En non-convexe, un minimum local peut être plus élevé que le minimum global.

### 1. Tout minimum local d'une fonction convexe est global

Supposons $f$ convexe sur $C$ et $x^\star$ un minimum local. Si un point $y\in C$ avait $f(y)<f(x^\star)$, alors, pour $0<t<1$ assez petit, le point $x_t=(1-t)x^\star+ty$ resterait près de $x^\star$ et
\[
f(x_t)\le(1-t)f(x^\star)+tf(y)<f(x^\star),
\]
ce qui contredit le minimum local. Donc $x^\star$ est global.

Si $f$ est strictement convexe, elle a **au plus un** minimiseur : deux minimiseurs distincts violeraient l'inégalité stricte au milieu. L'existence d'un minimiseur n'est pas automatique; elle dépend notamment du domaine, de la continuité et du comportement aux frontières ou à l'infini.

### 2. Gradient nul : nécessaire ou suffisant ?

Pour $f$ différentiable sur un domaine ouvert, un minimum local intérieur vérifie la condition nécessaire $\nabla f(x^\star)=0$. Si $f$ est aussi convexe, cette condition est suffisante pour un minimum global : la condition de premier ordre donne
\[
f(y)\ge f(x^\star)+\nabla f(x^\star)^\top(y-x^\star)=f(x^\star).
\]
Pour une fonction strictement convexe, ce minimiseur est unique. Si l'optimum se trouve sur le bord d'un domaine contraint, le gradient n'est pas nécessairement nul; les conditions de contraintes sont hors périmètre ici.

Dans le cas non convexe, $\nabla f(x)=0$ n'est pas suffisant. Pour $f(u,v)=u^2-v^2$, l'origine est stationnaire, mais la fonction augmente sur l'axe $u$ et diminue sur l'axe $v$ : c'est un **point selle**. La Hessienne $\operatorname{diag}(2,-2)$ a des valeurs propres de signes opposés. Pour une fonction $C^2$, une Hessienne indéfinie à un point stationnaire certifie un point selle local; une Hessienne PSD y est seulement une condition nécessaire de minimum local, pas une preuve suffisante. Par exemple $x^3$ a une dérivée nulle à 0 sans minimum, et $x^4$ a une dérivée seconde nulle en 0 tout en ayant un minimum.

## V. Exemples analytiques

### 1. Fonction quadratique

Soit
\[
f(x)=\tfrac12x^\top Ax+b^\top x+c,
\]
où $A=A^\top$. Alors $\nabla f(x)=Ax+b$ et $\nabla^2 f(x)=A$. La fonction est convexe si $A\succeq0$, strictement convexe si $A\succ0$, et fortement convexe avec paramètre $m$ si $A\succeq mI$.

Prenons $A=\operatorname{diag}(2,4)$, $b=(-2,4)^\top$ et $c=0$. Le gradient est $(2x_1-2,4x_2+4)^\top$, nul en $x^\star=(1,-1)^\top$. Les valeurs propres de $A$ sont 2 et 4, donc $f$ est fortement convexe de paramètre 2; $x^\star$ est son unique minimum global. La valeur minimale est
\[
f(1,-1)=\tfrac12(2+4)-2-4=-3.
\]

### 2. Normes

Toute norme $x\mapsto\|x\|$ est convexe par l'inégalité triangulaire et l'homogénéité positive. La norme $\|x\|_2$ n'est pas strictement convexe comme fonction sur $\mathbb R^d$ : deux vecteurs distincts sur la même demi-droite peuvent donner égalité. Elle n'est pas différentiable en 0. En revanche $\frac12\|x\|_2^2$ est strictement et fortement convexe, de Hessienne $I$.

Cette différence compte en régularisation : une pénalité quadratique donne une courbure qui stabilise l'objectif; une pénalité L1 est convexe mais non différentiable sur certaines coordonnées nulles et n'est pas strictement convexe en général. Les méthodes numériques correspondantes seront étudiées ailleurs.

### 3. Régression logistique : convexité dans les paramètres linéaires

Avec $x_i\in\mathbb R^d$, $y_i\in\{0,1\}$ et le score affine $z_i=x_i^\top w$, la négative log-vraisemblance Bernoulli est
\[
L(w)=\sum_{i=1}^n\left[\log(1+e^{x_i^\top w})-y_i x_i^\top w\right].
\]
Pour $\sigma(z)=1/(1+e^{-z})$, la dérivée seconde scalaire de $\log(1+e^z)-yz$ vaut $\sigma(z)(1-\sigma(z))\ge0$. Par composition avec le score affine,
\[
\nabla^2L(w)=X^\top\operatorname{diag}(p_i(1-p_i))X\succeq0,
\qquad p_i=\sigma(x_i^\top w).
\]
Donc $L$ est convexe en $w$. Elle est strictement convexe si la matrice de conception a plein rang colonne et les poids $p_i(1-p_i)$ sont positifs; dans un échantillon fini et pour $w$ fini, ils le sont, mais leur infimum peut tendre vers zéro quand les scores croissent en valeur absolue. La perte non régularisée n'est donc pas nécessairement fortement convexe sur tout $\mathbb R^d$. Ajouter $\frac\lambda2\|w\|_2^2$ avec $\lambda>0$ donne une Hessienne au moins $\lambda I$ et une forte convexité.

**Exemple numérique.** Pour
\[
X=\begin{bmatrix}1&2\\-1&1\\2&0\end{bmatrix},\quad y=(1,0,1)^\top,\quad w=(0{,}2,-0{,}4)^\top,
\]
les probabilités sont approximativement $(0{,}3543,0{,}3543,0{,}5987)$ et les valeurs propres de la Hessienne sont environ $1{,}0144$ et $1{,}5481$, donc positives à ce point. La preuve générale reste $X^\top D X\succeq0$, pas cette seule vérification numérique. Si les classes sont séparables, la logistique reste convexe mais son infimum peut ne pas être atteint par des paramètres finis; convexité n'implique pas existence.

## VI. Non-convexité en apprentissage

La convexité dépend de la fonction optimisée et des variables choisies. Une perte quadratique est convexe en une prédiction $\hat y$; si cette prédiction est une fonction non linéaire des paramètres, la composition peut ne plus être convexe. La régression linéaire avec perte quadratique est convexe en ses coefficients, mais un réseau neuronal multicouche est généralement non convexe en l'ensemble de ses poids à cause des compositions et produits entre paramètres.

**Petit exemple factorisé.** Pour une entrée et une cible égales à 1, un modèle linéaire à deux facteurs prédit $ab$ et a la perte
\[
g(a,b)=(ab-1)^2.
\]
À $(0,0)$, $g=1$ et $\nabla g=0$, mais
\[
\nabla^2g(0,0)=\begin{bmatrix}0&-2\\-2&0\end{bmatrix}
\]
a les valeurs propres $-2$ et 2 : l'origine est un point selle, et l'objectif n'est pas convexe. Pourtant la valeur zéro est atteinte dès que $ab=1$. Cette géométrie illustre comment une paramétrisation multiplicative peut rendre non convexe un problème dont la prédiction dépend seulement du produit.

Les réseaux surparamétrés peuvent aussi posséder des symétries (par permutation de neurones) et des directions plates. Ces propriétés ne permettent pas de conclure que tous les minima locaux sont mauvais, ni que l'entraînement trouvera toujours un optimum global. Certaines architectures ont des résultats particuliers; ils ne s'étendent pas à tous les réseaux et jeux de données. Le diagnostic et les méthodes d'optimisation pratique nécessitent des hypothèses au-delà de la seule convexité.

## VII. Figure de synthèse

```mermaid
flowchart TD
  C[Ensemble convexe : segments admissibles] --> F[Fonction convexe sur domaine convexe]
  F --> J[Jensen et tangentes sous le graphe]
  J --> O[Gradient nul intérieur ⇒ minimum global]
  S[Fonction strictement convexe] --> U[Au plus un minimiseur]
  SC[Fonction fortement convexe] --> Q[Courbure uniforme et minimiseur unique]
  N[Objectif non convexe] --> P[Stationnaire peut être selle ou minimum local]
  P --> H[Hessienne indéfinie : directions de hausse et de baisse]
  M[Paramètres d'un modèle non linéaire] --> N
```

La conclusion « gradient nul implique optimum global » appartient au cas convexe différentiable sur un domaine ouvert sans contraintes; elle ne s'applique pas telle quelle à un objectif non convexe ou à un optimum sur une frontière.

## VIII. Erreurs fréquentes

1. **Confondre ensemble convexe et fonction convexe.** La première propriété concerne les segments de points admissibles; la seconde compare la valeur au point mélangé aux valeurs aux extrémités.
2. **Oublier la convexité du domaine.** Une Hessienne positive partout sur un domaine non convexe ne suffit pas à rendre la fonction convexe sur ce domaine.
3. **Dire qu'une fonction strictement convexe a forcément un minimiseur.** Elle a au plus un minimiseur; l'existence demande une hypothèse supplémentaire.
4. **Dire qu'une Hessienne définie positive est nécessaire à la stricte convexité.** C'est suffisant sous les hypothèses usuelles, mais $x^4$ est strictement convexe avec Hessienne nulle à l'origine.
5. **Conclure qu'un gradient nul est toujours un minimum.** En non-convexe, un point stationnaire peut être un maximum, une selle ou un point dégénéré.
6. **Confondre forte convexité et stricte convexité.** La première exige une borne uniforme de courbure; la seconde impose seulement l'inégalité stricte entre points distincts.
7. **Transférer automatiquement la convexité de la perte en sortie aux poids.** La composition avec un réseau non linéaire peut rendre l'objectif non convexe.
8. **Affirmer que tout réseau non convexe est impossible à entraîner.** Non-convexité élimine certaines garanties simples, mais n'implique pas que toute solution soit mauvaise.
9. **Utiliser une vérification numérique ponctuelle comme preuve globale.** Quelques valeurs propres évaluées ne prouvent pas que la Hessienne est PSD partout.
10. **Oublier les frontières et les contraintes.** Au bord, un optimum peut avoir gradient non nul; les conditions d'optimalité avec contraintes sont différentes.

## IX. Exercices progressifs et corrigés

### Exercice 1 — Combinaison convexe

Montrer que si $x_1,x_2,x_3\in C$ et $C$ est convexe, alors $\frac12x_1+\frac14x_2+\frac14x_3\in C$.

**Correction.** Le point $u=\frac12x_1+\frac12x_2$ appartient à $C$ par convexité. Alors $\frac12u+\frac12x_3=\frac12x_1+\frac14x_2+\frac14x_3\in C$, encore par convexité.

### Exercice 2 — Jensen

Pour $X=\pm2$ équiprobable et $f(x)=x^2$, comparer $f(\mathbb E X)$ et $\mathbb E f(X)$.

**Correction.** $\mathbb E X=0$, donc $f(\mathbb E X)=0$. Chaque valeur vérifie $f(X)=4$, donc $\mathbb E f(X)=4$. Jensen donne $0\le4$.

### Exercice 3 — Quadratique

Soit $f(x)=\frac12x^\top A x+b^\top x+c$ avec $A$ symétrique. Quelle condition sur $A$ donne convexité et quel est le point stationnaire si $A\succ0$ ?

**Correction.** $\nabla^2f=A$, donc $f$ est convexe si $A\succeq0$; si $A\succ0$, elle est strictement et fortement convexe. Le point stationnaire résout $Ax+b=0$, soit $x^\star=-A^{-1}b$, et c'est l'unique minimum global.

### Exercice 4 — Critère de premier ordre

Une fonction différentiable convexe sur un domaine ouvert a $\nabla f(x^\star)=0$. Que peut-on conclure ?

**Correction.** Pour tout $y$ du domaine, le critère de premier ordre donne $f(y)\ge f(x^\star)+0=f(x^\star)$. $x^\star$ est donc un minimum global. Sans convexité, cette conclusion n'est pas valide.

### Exercice 5 — Point selle

Classer l'origine pour $f(x,y)=x^2-y^2$.

**Correction.** Le gradient s'annule à l'origine. La Hessienne est $\operatorname{diag}(2,-2)$; elle a une valeur propre positive et une négative. La fonction augmente dans la direction $x$ et diminue dans la direction $y$ : l'origine est une selle.

### Exercice 6 — Logistique

Pour la perte logistique $\ell(w)=\sum_i[\log(1+e^{x_i^\top w})-y_ix_i^\top w]$, écrire sa Hessienne et expliquer son signe.

**Correction.** Avec $p_i=\sigma(x_i^\top w)$, $\nabla^2\ell=X^\top\operatorname{diag}(p_i(1-p_i))X$. La diagonale est non négative; pour tout $v$, $v^\top\nabla^2\ell v=(Xv)^\top D(Xv)\ge0$. La perte est convexe en $w$.

### Exercice 7 — Norme et carré de norme

Laquelle de $\|x\|_2$ et $\frac12\|x\|_2^2$ est fortement convexe sur $\mathbb R^d$ ?

**Correction.** $\|x\|_2$ est convexe mais non différentiable en 0 et non strictement convexe le long d'une demi-droite. $\frac12\|x\|_2^2$ a Hessienne $I$ et est fortement convexe avec paramètre 1.

### Exercice 8 — Domaine non convexe

Pourquoi $f''(x)>0$ sur $\mathbb R\setminus\{0\}$ ne prouve-t-il pas que $f(x)=1/x^2$ est convexe sur tout son domaine ?

**Correction.** Le domaine $\mathbb R\setminus\{0\}$ n'est pas convexe : il contient $-1$ et 1 mais pas leur milieu 0. Les caractérisations par dérivées supposent un domaine convexe; la courbure positive sur chacune des deux composantes ne remplace pas cette hypothèse.

### Exercice 9 — Non-convexité d'une factorisation

Pour $g(a,b)=(ab-1)^2$, calculer le gradient et la Hessienne en l'origine et classifier ce point.

**Correction.** $\nabla g(0,0)=0$ et $\nabla^2g(0,0)=\begin{bmatrix}0&-2\\-2&0\end{bmatrix}$, de valeurs propres $-2,2$. C'est un point selle, ce qui démontre que $g$ n'est pas convexe.

## X. Bloc NumPy/SciPy reproductible

Le bloc vérifie les valeurs propres d'une quadratique, l'inégalité de Jensen sur deux points, la PSD d'une Hessienne logistique échantillonnée et l'indéfinition au point selle factorisé. La vérification numérique soutient les exemples; la convexité globale est démontrée analytiquement dans le texte.

```python
import numpy as np
from scipy.special import expit

# Quadratique fortement convexe : f(x)=1/2 x^T A x + b^T x.
A = np.diag([2.0, 4.0])
b = np.array([-2.0, 4.0])
x_star = -np.linalg.solve(A, b)
value = 0.5 * x_star @ A @ x_star + b @ x_star
np.testing.assert_allclose(x_star, [1.0, -1.0])
np.testing.assert_allclose(value, -3.0)
np.testing.assert_allclose(np.linalg.eigvalsh(A), [2.0, 4.0])
assert np.linalg.eigvalsh(A).min() > 0.0

# Jensen pour f(x)=x² et X équiprobable dans {-1,1}.
values = np.array([-1.0, 1.0])
weights = np.array([0.5, 0.5])
left = np.average(values, weights=weights) ** 2
right = np.average(values ** 2, weights=weights)
assert left <= right
np.testing.assert_allclose([left, right], [0.0, 1.0])

# Hessienne de la log-vraisemblance logistique négative.
X = np.array([[1.0, 2.0], [-1.0, 1.0], [2.0, 0.0]])
y = np.array([1.0, 0.0, 1.0])
w = np.array([0.2, -0.4])
pred = expit(X @ w)
hessian = X.T @ ((pred * (1.0 - pred))[:, None] * X)
assert np.linalg.eigvalsh(hessian).min() >= -1e-12
lam = 0.1
regularized_hessian = hessian + lam * np.eye(X.shape[1])
assert np.linalg.eigvalsh(regularized_hessian).min() >= lam - 1e-12

# Facteur à deux paramètres : origine stationnaire mais Hessienne indéfinie.
hessian_saddle = np.array([[0.0, -2.0], [-2.0, 0.0]])
np.testing.assert_allclose(np.linalg.eigvalsh(hessian_saddle), [-2.0, 2.0])
assert np.linalg.eigvalsh(hessian_saddle).min() < 0.0
assert np.linalg.eigvalsh(hessian_saddle).max() > 0.0

print("Toutes les assertions de convexité passent.")
```

## XI. Périmètre et limites

Le chapitre traite les définitions de base, Jensen, les critères différentiels, minima sans contraintes, quadratiques, logistique linéaire et exemples de non-convexité. Il n'entre pas dans les méthodes numériques de descente, les conditions de Lagrange, les méthodes proximales, les régions de confiance, les preuves de convergence des algorithmes ni les garanties propres à une architecture précise.

Les conditions par gradient/Hessienne supposent les domaines et la régularité annoncés. Une Hessienne numérique calculée sur quelques points ne certifie pas la convexité globale. Les exemples de réseaux indiquent que la paramétrisation peut produire des objectifs non convexes; ils ne démontrent pas que tous les réseaux ont le même paysage, que tous les points selles sont difficiles à éviter ou que la surparamétrisation assure une bonne généralisation.

## Sources consultées et liens vérifiés

Les références suivantes ont été consultées le 27 décembre 2026 et leurs URL ont répondu HTTP GET 200. Boyd et Vandenberghe ont été consultés pour les définitions d'ensembles/fonctions convexes, les critères du premier et du second ordre, Jensen et la forte convexité. Goodfellow et al. ont été consultés pour la discussion des selles en optimisation de modèles profonds. SciPy documente la fonction sigmoïde numérique utilisée dans le bloc; les preuves et exemples sont développés dans ce chapitre.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Boyd, S. et Vandenberghe, L. (2004), *Convex Optimization*, chap. 2, 3 et 9 | https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf | Ensembles convexes, fonctions convexes, Jensen, critères différentiel et forte convexité |
| Goodfellow, I., Bengio, Y. et Courville, A. (2016), *Deep Learning*, chap. 8 “Optimization for Training Deep Models” | https://www.deeplearningbook.org/contents/optimization.html | Points selles et précautions sur les paysages d'optimisation profonde |
| SciPy, `scipy.special.expit` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.special.expit.html | Sigmoïde stable utilisée pour évaluer la Hessienne logistique |

## Vérification interne

Le bloc NumPy/SciPy passe. Les calculs de la quadratique, Jensen, la Hessienne logistique et le point selle factorisé ont été vérifiés. La revue indépendante confirme les hypothèses, les neuf corrigés et les trois références sans demander de correction. Rapport : `reviews/optimisation-convexe-non-convexe-review.md`.
