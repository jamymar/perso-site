---
id: math-conditional-expectation
subject: "01 — Mathématiques appliquées à l'IA"
title: "Espérance conditionnelle"
duration: "4 h (cours, preuves et exercices)"
prerequisites:
  - "Espérance, variance et probabilités conditionnelles"
  - "Notions d'espace probabilisé et de variable aléatoire"
objectives:
  - "Définir l'espérance conditionnelle par rapport à une tribu et distinguer une version de sa valeur ponctuelle."
  - "Calculer des espérances conditionnelles dans les cas discrets et à densités."
  - "Démontrer les lois de l'espérance et de la variance totales, y compris leur forme vectorielle."
  - "Relier l'espérance conditionnelle à la projection L² et à l'estimateur MMSE."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Espérance conditionnelle

> **Idée centrale.** Conditionner sur une information signifie remplacer une variable $X$ par la meilleure moyenne de $X$ compatible avec cette information. Mathématiquement, cette moyenne est une variable aléatoire mesurable par rapport à la tribu observée. Elle est définie à égalité presque sûre près; une formule en $Y=y$ n'est qu'une représentation d'une version, valable presque partout sous la loi de $Y$.

## I. Pourquoi conditionner ?

Avant d'observer une covariable $Y$, la moyenne pertinente de $X$ est $\mathbb E[X]$. Après avoir observé $Y$, la moyenne peut dépendre de sa valeur : $m(Y)=\mathbb E[X\mid Y]$. La fonction $m$ décrit une prédiction moyenne et sa variabilité indique comment l'information observée déplace cette prédiction.

Cette notion apparaît dans les estimateurs sous perte quadratique, les modèles de régression, les chaînes de Markov, les filtres et les modèles probabilistes. Elle ne dit pas, à elle seule, que $Y$ cause $X$ : elle formalise une prédiction à partir de l'information disponible.

## II. Définition rigoureuse par une tribu

Soit $(\Omega,\mathcal F,\mathbb P)$ un espace probabilisé, $\mathcal G\subseteq\mathcal F$ une sous-tribu qui représente l'information observée, et $X$ une variable intégrable ($\mathbb E|X|<\infty$). Une **espérance conditionnelle de $X$ sachant $\mathcal G$** est une variable $M$ telle que :

1. $M$ est $\mathcal G$-mesurable;
2. pour tout événement $A\in\mathcal G$, $\int_A M\,d\mathbb P=\int_A X\,d\mathbb P$.

On la note $M=\mathbb E[X\mid\mathcal G]$. La première condition impose que $M$ n'utilise que l'information codée par $\mathcal G$. La deuxième garantit que sur chacun des événements observables, la moyenne de $M$ reproduit celle de $X$.

Pour l'existence, la mesure signée $\nu(A)=\int_A X\,d\mathbb P$ définie sur $\mathcal G$ est absolument continue par rapport à la restriction de $\mathbb P$ à $\mathcal G$; le théorème de Radon–Nikodym fournit sa densité $M$, qui satisfait la définition. Pour l'unicité presque sûre, si $M$ et $M'$ satisfont la définition, alors $D=M-M'$ est $\mathcal G$-mesurable et $\int_A D\,d\mathbb P=0$ pour tout $A\in\mathcal G$. En prenant $A=\{D>1/n\}$ puis $A=\{D<-1/n\}$, on obtient une probabilité nulle pour ces ensembles pour tout entier $n\ge1$; donc $D=0$ p.s. Deux versions peuvent différer sur un événement de probabilité nulle sans être considérées comme distinctes en théorie de la probabilité. La définition ne requiert pas que chaque réalisation de l'information ait une probabilité positive.

Si $Y$ est une variable aléatoire réelle ou à valeurs dans un espace borélien standard, $\mathbb E[X\mid Y]$ est l'abréviation de $\mathbb E[X\mid\sigma(Y)]$, où $\sigma(Y)$ est la tribu engendrée par $Y$. Elle peut s'écrire $g(Y)$ presque sûrement pour une fonction mesurable $g$ (théorème de Doob-Dynkin). Il faut distinguer :

- $\mathbb E[X\mid\sigma(Y)]$, une variable aléatoire qui varie avec $Y$;
- une version $g(y)$ évaluée pour une valeur $y$ donnée, sous réserve que la version soit définie à cet endroit.

### Conditionner sur un événement

Pour un événement $A$ tel que $\mathbb P(A)>0$, on peut définir le nombre
\[
\mathbb E[X\mid A]=\frac{\mathbb E[X\mathbf1_A]}{\mathbb P(A)}.
\]
Ce nombre est la moyenne de $X$ dans le sous-échantillon où $A$ se produit. Il ne faut pas confondre cette notation avec la variable $\mathbb E[X\mid\mathcal G]$.

## III. Calculs dans les cas usuels

### 1. Information discrète

Si $Y$ prend des valeurs dénombrables, alors, pour toute valeur $y$ telle que $\mathbb P(Y=y)>0$,
\[
\mathbb E[X\mid Y=y]=\sum_x x\,\mathbb P(X=x\mid Y=y)
\]
si $X$ est discrète, ou l'intégrale contre la loi conditionnelle si $X$ est continu. La variable conditionnelle est alors
\[
\mathbb E[X\mid Y]=g(Y),\qquad g(y)=\mathbb E[X\mid Y=y].
\]
La formule ne définit pas la moyenne sur une valeur $y$ de probabilité nulle à partir d'une simple division par $\mathbb P(Y=y)$; on choisit une version définie presque sûrement.

**Exemple discret résolu.** Soit $Y\in\{A,B\}$ avec $\mathbb P(A)=1/4$ et $\mathbb P(B)=3/4$. Conditionnellement à $A$, $X$ vaut 0 ou 4 avec probabilité $1/2$ chacune; conditionnellement à $B$, $X$ vaut 1 ou 5 avec probabilité $1/2$ chacune. Alors
\[
\mathbb E[X\mid Y=A]=2,\qquad \mathbb E[X\mid Y=B]=3,
\]
soit $\mathbb E[X\mid Y]=2\mathbf1_{\{Y=A\}}+3\mathbf1_{\{Y=B\}}$. La moyenne globale est $\mathbb E[X]=(1/4)2+(3/4)3=11/4=2{,}75$.

### 2. Variables continues et densités

Supposons que $(X,Y)$ possède une densité jointe $f_{X,Y}$ et que la marginale $f_Y(y)>0$. Une version de la densité conditionnelle est
\[
f_{X\mid Y}(x\mid y)=\frac{f_{X,Y}(x,y)}{f_Y(y)},\qquad
f_Y(y)=\int_{\mathbb R}f_{X,Y}(x,y)\,dx.
\]
On obtient une version de l'espérance conditionnelle en intégrant :
\[
g(y)=\mathbb E[X\mid Y=y]=\int_{\mathbb R}x\,f_{X\mid Y}(x\mid y)\,dx,
\qquad \mathbb E[X\mid Y]=g(Y).
\]
La formule en $y$ est déterminée pour $f_Y$-presque tout $y$; là où $f_Y(y)=0$, le quotient est indéfini et la valeur de la version peut être choisie arbitrairement sans changer la variable aléatoire à égalité presque sûre près.

L'événement $\{Y=y\}$ a généralement probabilité nulle lorsque $Y$ est continue. On ne calcule donc pas naïvement $\mathbb E[X\mathbf1_{\{Y=y\}}]/\mathbb P(Y=y)$. La formule de densité conditionnelle fournit une version de la loi conditionnelle; elle n'est pas le conditionnement d'un événement ponctuel de probabilité positive.

**Exemple continu résolu.** Soit $Y\sim\operatorname{Uniforme}(0,1)$, puis, conditionnellement à $Y=y$, $X\sim\operatorname{Uniforme}(y,y+2)$. Alors
\[
f_{X\mid Y}(x\mid y)=\tfrac12\mathbf1_{[y,y+2]}(x),
\quad g(y)=\int_y^{y+2}\frac{x}{2}\,dx=y+1.
\]
Donc $\mathbb E[X\mid Y]=Y+1$, $\mathbb E[X]=3/2$, et $\operatorname{Var}(X\mid Y)=2^2/12=1/3$ presque sûrement.

### 3. Propriétés fondamentales

Pour des variables intégrables $X,Z$ et une sous-tribu $\mathcal G$ :

- **Linéarité :** $\mathbb E[aX+bZ\mid\mathcal G]=a\mathbb E[X\mid\mathcal G]+b\mathbb E[Z\mid\mathcal G]$ pour les constantes réelles $a,b$.
- **Positivité et monotonie :** si $X\ge0$ p.s., alors $\mathbb E[X\mid\mathcal G]\ge0$ p.s.; si $X\le Z$ p.s., alors leurs espérances conditionnelles respectent le même ordre.
- **Variable déjà connue :** si $X$ est $\mathcal G$-mesurable et intégrable, $\mathbb E[X\mid\mathcal G]=X$ p.s. En particulier, les constantes sont conservées.
- **Sortie d'un facteur connu :** pour une variable $H$ $\mathcal G$-mesurable et bornée, $\mathbb E[HX\mid\mathcal G]=H\mathbb E[X\mid\mathcal G]$. Des hypothèses d'intégrabilité adaptées permettent d'étendre l'identité à certains $H$ non bornés.
- **Indépendance :** si $X$ est indépendante de $\mathcal G$ et intégrable, alors $\mathbb E[X\mid\mathcal G]=\mathbb E[X]$ p.s.
- **Espérance totale :** $\mathbb E[\mathbb E[X\mid\mathcal G]]=\mathbb E[X]$, obtenue en prenant $A=\Omega$ dans la définition.

### 4. Propriété de la tour

Si $\mathcal H\subseteq\mathcal G\subseteq\mathcal F$, alors
\[
\boxed{\mathbb E[\mathbb E[X\mid\mathcal G]\mid\mathcal H]=\mathbb E[X\mid\mathcal H]}.\]
La moyenne conditionnelle sur une information plus fine peut être moyennée de nouveau avec une information plus grossière. Pour tout $A\in\mathcal H$, l'intégrale du membre de gauche sur $A$ vaut $\int_A\mathbb E[X\mid\mathcal G]d\mathbb P=\int_A Xd\mathbb P$; il est en outre $\mathcal H$-mesurable. Il satisfait donc la définition de $\mathbb E[X\mid\mathcal H]$.

En particulier, avec $\mathcal H=\{\varnothing,\Omega\}$, on retrouve la loi de l'espérance totale. Une version par étapes est utile dans les modèles séquentiels : si $X$ dépend d'une trajectoire, on peut d'abord moyenner sachant l'état ou l'information complète, puis moyenner cet état sachant les seules variables disponibles.

## IV. Variance totale et covariance totale

Supposons maintenant $X\in L^2$, donc $\mathbb E[X^2]<\infty$. Posons $M=\mathbb E[X\mid\mathcal G]$. La variance conditionnelle est la variable $\mathcal G$-mesurable
\[
\operatorname{Var}(X\mid\mathcal G)
=\mathbb E[(X-M)^2\mid\mathcal G]
=\mathbb E[X^2\mid\mathcal G]-M^2.
\]
La première formule définit la variance conditionnelle; la seconde découle de la linéarité et du fait que $M$ est $\mathcal G$-mesurable.

### Décomposition de la variance totale

On a
\[
\boxed{\operatorname{Var}(X)
=\mathbb E[\operatorname{Var}(X\mid\mathcal G)]
+\operatorname{Var}(\mathbb E[X\mid\mathcal G])}.
\]
**Dérivation.** La loi de l'espérance totale donne $\mathbb E[M]=\mathbb E[X]$. Puis
\[
\mathbb E[X^2]=\mathbb E[\mathbb E[X^2\mid\mathcal G]]
=\mathbb E[\operatorname{Var}(X\mid\mathcal G)+M^2].
\]
En retranchant $\mathbb E[X]^2=\mathbb E[M]^2$, on obtient l'identité. Le premier terme est la variabilité résiduelle moyenne après observation de $\mathcal G$; le second est la variabilité de la moyenne prédite à travers les informations possibles.

**Suite de l'exemple discret.** Pour $Y=A$, $X$ prend 0 et 4 avec probabilité égale, donc $\operatorname{Var}(X\mid A)=4$. Pour $Y=B$, les valeurs 1 et 5 donnent aussi une variance conditionnelle 4. Alors
\[
\mathbb E[\operatorname{Var}(X\mid Y)]=4,
\quad \operatorname{Var}(\mathbb E[X\mid Y])=\frac14(2-2{,}75)^2+\frac34(3-2{,}75)^2=\frac3{16}.
\]
La variance totale vaut $4+3/16=67/16=4{,}1875$. Vérification directe : $\mathbb E[X^2]=47/4$ et $\mathbb E[X]^2=121/16$, donc $\operatorname{Var}(X)=67/16$.

**Suite de l'exemple continu.** Pour $X\mid Y=y\sim\operatorname{Uniforme}(y,y+2)$, la variance conditionnelle vaut $1/3$. La moyenne conditionnelle $Y+1$ a variance $\operatorname{Var}(Y)=1/12$. Ainsi $\operatorname{Var}(X)=1/3+1/12=5/12$.

### Formule vectorielle de covariance totale

Pour $X\in\mathbb R^d$ de second moment fini, on définit
\[
\operatorname{Cov}(X\mid\mathcal G)
=\mathbb E[(X-M)(X-M)^\top\mid\mathcal G]\in\mathbb R^{d\times d},
\quad M=\mathbb E[X\mid\mathcal G]\in\mathbb R^d.
\]
Alors
\[
\boxed{\operatorname{Cov}(X)
=\mathbb E[\operatorname{Cov}(X\mid\mathcal G)]
+\operatorname{Cov}(\mathbb E[X\mid\mathcal G])}.
\]
Pour le voir, écrire $X-\mu=(X-M)+(M-\mu)$ et développer le produit extérieur. Les deux termes croisés ont espérance nulle, car
$\mathbb E[X-M\mid\mathcal G]=0$ et $M-\mu$ est $\mathcal G$-mesurable. La formule scalaire est le cas $d=1$.

**Exemple vectoriel.** Supposons $Y\in\{A,B\}$ équiprobables, $\mathbb E[X\mid A]=(0,0)^\top$, $\mathbb E[X\mid B]=(2,1)^\top$, et $\operatorname{Cov}(X\mid A)=\operatorname{Cov}(X\mid B)=I_2$. La moyenne globale vaut $(1,1/2)^\top$. Le terme moyen conditionnel est $I_2$; le terme entre les groupes vaut
\[
\tfrac12\begin{bmatrix}-1\\-1/2\end{bmatrix}\begin{bmatrix}-1&-1/2\end{bmatrix}
+\tfrac12\begin{bmatrix}1\\1/2\end{bmatrix}\begin{bmatrix}1&1/2\end{bmatrix}
=\begin{bmatrix}1&1/2\\1/2&1/4\end{bmatrix}.
\]
Donc $\operatorname{Cov}(X)=\begin{bmatrix}2&1/2\\1/2&5/4\end{bmatrix}$.

## V. Projection dans $L^2$ et estimateur MMSE

Pour $X\in L^2$, l'ensemble $L^2(\mathcal G)$ des variables $\mathcal G$-mesurables de carré intégrable est un sous-espace fermé de l'espace de Hilbert $L^2$. La variable $M=\mathbb E[X\mid\mathcal G]$ est la projection orthogonale de $X$ sur ce sous-espace.

### Preuve d'orthogonalité

La définition implique $\mathbb E[X-M\mid\mathcal G]=0$. Pour toute variable bornée $Z$ $\mathcal G$-mesurable, la propriété de sortie d'un facteur donne
\[
\mathbb E[(X-M)Z]=\mathbb E[\mathbb E[X-M\mid\mathcal G]Z]=0.
\]
Pour $Z\in L^2(\mathcal G)$ non bornée, on tronque $Z$ à $[-n,n]$ et on passe à la limite par Cauchy-Schwarz; l'identité reste vraie. Ainsi $X-M$ est orthogonal à tout $Z\in L^2(\mathcal G)$.

Pour tout estimateur $Z$ $\mathcal G$-mesurable de carré intégrable,
\[
X-Z=(X-M)+(M-Z)
\]
et les deux termes sont orthogonaux. Le théorème de Pythagore donne
\[
\boxed{\mathbb E[(X-Z)^2]
=\mathbb E[(X-M)^2]+\mathbb E[(M-Z)^2]}.
\]
Le premier terme ne dépend pas de $Z$; le second est positif et vaut zéro exactement lorsque $Z=M$ presque sûrement. Donc $M$ minimise le risque quadratique moyen.

Si l'information disponible est $Y$, l'estimateur MMSE (minimum mean squared error) parmi toutes les fonctions mesurables $h(Y)$ de carré intégrable est $\hat X=\mathbb E[X\mid Y]$. Pour un vecteur et le coût $\mathbb E[\|X-h(Y)\|_2^2]$, la projection s'applique coordonnée par coordonnée. Sous perte absolue, l'optimiseur est une médiane conditionnelle; sous perte quantile, un quantile conditionnel. L'espérance conditionnelle est caractéristique de la perte quadratique, pas de toute notion d'erreur.

**Exemple non linéaire et limite de la régression linéaire.** Soit $Y\sim\operatorname{Uniforme}(-1,1)$ et $X=Y^2$. Comme $X$ est déterminé par $Y$, $\mathbb E[X\mid Y]=Y^2$ et le risque quadratique de ce prédicteur est nul. Or $\mathbb E[X]=1/3$, $\operatorname{Cov}(X,Y)=\mathbb E[Y^3]=0$ et $\operatorname{Var}(Y)=1/3$. Le meilleur prédicteur affine $a+bY$ a donc $a=1/3,b=0$. Son risque vaut
\[
\mathbb E[(Y^2-1/3)^2]=\mathbb E[Y^4]-(\mathbb E[Y^2])^2=1/5-1/9=4/45.
\]
La meilleure prédiction conditionnelle peut être non linéaire; une régression linéaire ne projette que sur le sous-espace affine engendré par les entrées.

## VI. Figure de synthèse

```mermaid
flowchart LR
  X[Variable X dans L²] -->|projection orthogonale| M[Conditionnelle M = E(X | G)]
  G[Information G] -->|définit le sous-espace L²(G)| M
  M --> R[Résidu X − M]
  R -->|orthogonal à toute variable G-mesurable| P[Erreur irréductible sous perte quadratique]
  M -->|variance| B[Variabilité expliquée par l'information]
  B --> T[Var(X) = E Var(X | G) + Var E(X | G)]
  P --> T
```

La flèche d'orthogonalité exprime une propriété en moyenne, pas une indépendance. Le terme $\mathbb E[\operatorname{Var}(X\mid\mathcal G)]$ n'est pas une garantie que la variance conditionnelle est plus petite pour chaque valeur observée; c'est sa moyenne qui entre dans la décomposition.

## VII. Usage prudent en régression et en modélisation de l'incertitude

- Une régression bien spécifiée pour le carré des erreurs cible $m(y)=\mathbb E[X\mid Y=y]$, souvent appelée moyenne conditionnelle. Un modèle à capacité limitée n'atteint que le meilleur prédicteur dans sa classe de fonctions.
- La variance conditionnelle $\operatorname{Var}(X\mid Y)$ décrit la dispersion restante après observation de $Y$. Elle peut varier avec les entrées (hétéroscédasticité); un modèle qui ne prédit que la moyenne ne fournit pas automatiquement une distribution d'incertitude calibrée.
- La décomposition totale sépare la variation intra-conditionnelle moyenne et la variation des moyennes entre contextes. Elle motive certaines lectures de variance « expliquée », mais un score de régression ou une covariance ne démontre ni causalité ni stabilité hors distribution.
- L'espérance conditionnelle ne suffit pas à caractériser la loi conditionnelle. Deux lois peuvent avoir même moyenne et variances différentes; prévoir une distribution exige d'estimer davantage que $m(y)$.
- Pour des observations dépendantes, la moyenne conditionnelle reste définie, mais les formules de vraisemblance IID et les erreurs-types usuelles réclament des hypothèses supplémentaires.

## VIII. Bloc NumPy reproductible

Le bloc vérifie les exemples discret et vectoriel, la variance totale et le contre-exemple de prédiction linéaire. Il calcule les identités à partir de leurs formules fermées, sans simulation Monte-Carlo ni dépendance à un générateur aléatoire.

```python
import numpy as np

# Exemple discret : P(A)=1/4, P(B)=3/4.
p_y = np.array([0.25, 0.75])
conditional_means = np.array([2.0, 3.0])
conditional_variances = np.array([4.0, 4.0])
mean_x = p_y @ conditional_means
within = p_y @ conditional_variances
between = p_y @ (conditional_means - mean_x) ** 2
variance_total = within + between
np.testing.assert_allclose(mean_x, 2.75)
np.testing.assert_allclose(within, 4.0)
np.testing.assert_allclose(between, 3.0 / 16.0)
np.testing.assert_allclose(variance_total, 67.0 / 16.0)

# Calcul direct depuis les quatre couples (X,Y) décrits dans le texte.
x = np.array([0.0, 4.0, 1.0, 5.0])
p_joint = np.array([0.125, 0.125, 0.375, 0.375])
np.testing.assert_allclose(p_joint.sum(), 1.0)
np.testing.assert_allclose(p_joint @ x, mean_x)
np.testing.assert_allclose(p_joint @ (x - mean_x) ** 2, variance_total)

# Exemple vectoriel : covariance totale = moyenne conditionnelle + covariance des moyennes.
means = np.array([[0.0, 0.0], [2.0, 1.0]])
weights = np.array([0.5, 0.5])
mu = weights @ means
within_cov = np.eye(2)
centered_means = means - mu
between_cov = sum(weights[i] * np.outer(centered_means[i], centered_means[i])
                  for i in range(2))
total_cov = within_cov + between_cov
np.testing.assert_allclose(mu, [1.0, 0.5])
np.testing.assert_allclose(between_cov, [[1.0, 0.5], [0.5, 0.25]])
np.testing.assert_allclose(total_cov, [[2.0, 0.5], [0.5, 1.25]])

# X=Y², Y uniforme(-1,1): moyenne conditionnelle non linéaire.
mean_y2 = 1.0 / 3.0
mean_y4 = 1.0 / 5.0
best_affine_intercept = mean_y2
best_affine_slope = 0.0  # Cov(Y²,Y)=E[Y³]=0, Var(Y)>0.
affine_mse = mean_y4 - mean_y2**2
conditional_mse = 0.0
np.testing.assert_allclose(best_affine_intercept, 1.0 / 3.0)
np.testing.assert_allclose(best_affine_slope, 0.0)
np.testing.assert_allclose(affine_mse, 4.0 / 45.0)
np.testing.assert_allclose(conditional_mse, 0.0)

print("Toutes les assertions d'espérance conditionnelle passent.")
```

## IX. Erreurs fréquentes

1. **Réduire $\mathbb E[X\mid\mathcal G]$ à une formule ponctuelle.** La définition est une variable mesurable qui vérifie des identités d'intégrales; les valeurs ponctuelles sont des versions.
2. **Conditionner naïvement sur $Y=y$ continu.** En général $\mathbb P(Y=y)=0$; utiliser une densité conditionnelle ou une version de la loi conditionnelle, valable presque partout.
3. **Diviser par une marginale nulle.** La formule $f_{X,Y}/f_Y$ n'est valable que là où $f_Y>0$; les valeurs hors support n'affectent pas l'égalité p.s.
4. **Oublier l'information portée par la tribu.** $\mathbb E[X\mid\mathcal G]$ est $\mathcal G$-mesurable; une estimation qui dépend d'une variable non observable ne satisfait pas la contrainte.
5. **Confondre espérance totale et variance totale.** $\mathbb E[\mathbb E[X\mid\mathcal G]]=\mathbb E[X]$; la variance totale contient deux termes non négatifs.
6. **Interpréter covariance conditionnelle nulle comme indépendance.** L'orthogonalité du résidu à toute variable connue de $\mathcal G$ est une propriété L², elle ne suffit pas à établir l'indépendance.
7. **Croire que chaque variance conditionnelle est plus petite que la variance globale.** C'est l'espérance de la variance conditionnelle qui ne dépasse pas la variance globale; certaines sous-populations peuvent être plus dispersées.
8. **Dire que la moyenne conditionnelle est toujours le meilleur prédicteur.** C'est vrai pour le risque quadratique et les fonctions mesurables admissibles; la médiane minimise le risque absolu.
9. **Assimiler régression à causalité.** Une conditionnelle décrit l'association prédictive sous la loi observée; une interprétation causale requiert des hypothèses et un plan d'identification supplémentaires.

## X. Exercices progressifs et corrigés

### Exercice 1 — Variable connue ou indépendante

Soit $X\in L^1$. Calculer $\mathbb E[X\mid\sigma(X)]$. Si $X$ est indépendante de $\mathcal G$, que vaut $\mathbb E[X\mid\mathcal G]$ ?

**Correction.** $X$ est déjà $\sigma(X)$-mesurable, donc $\mathbb E[X\mid\sigma(X)]=X$ p.s. Si $X$ est indépendante de $\mathcal G$, l'espérance conditionnelle est constante et vaut $\mathbb E[X]$ p.s.

### Exercice 2 — Conditionnement discret

Soit $Y\in\{0,1\}$, $\mathbb P(Y=1)=0{,}4$, avec $\mathbb E[X\mid Y=0]=1$ et $\mathbb E[X\mid Y=1]=4$. Calculer $\mathbb E[X\mid Y]$ et $\mathbb E[X]$.

**Correction.** $\mathbb E[X\mid Y]=1\mathbf1_{\{Y=0\}}+4\mathbf1_{\{Y=1\}}=1+3Y$. Par espérance totale, $\mathbb E[X]=0{,}6(1)+0{,}4(4)=2{,}2$.

### Exercice 3 — Densité conditionnelle continue

$Y\sim\operatorname{Uniforme}(0,1)$ et $X\mid Y=y\sim\operatorname{Uniforme}(0,y)$. Calculer une version de $\mathbb E[X\mid Y]$ et son espérance totale.

**Correction.** Pour $y>0$, $f_{X\mid Y}(x\mid y)=1/y$ sur $[0,y]$, donc
$g(y)=\int_0^y x/y\,dx=y/2$. Ainsi $\mathbb E[X\mid Y]=Y/2$ p.s. et $\mathbb E[X]=\mathbb E[Y]/2=1/4$. La valeur en $y=0$ est indifférente, car $\mathbb P(Y=0)=0$.

### Exercice 4 — Tour

Supposons $\mathcal H\subseteq\mathcal G$ et $X\in L^1$. Écrire une identité qui permet de moyenner l'information fine $\mathcal G$ vers $\mathcal H$.

**Correction.** $\mathbb E[\mathbb E[X\mid\mathcal G]\mid\mathcal H]=\mathbb E[X\mid\mathcal H]$ p.s. En prenant $\mathcal H$ triviale, on obtient $\mathbb E[\mathbb E[X\mid\mathcal G]]=\mathbb E[X]$.

### Exercice 5 — Variance totale

Dans l'exemple discret principal, les moyennes conditionnelles sont 2 et 3 pour des probabilités $1/4$ et $3/4$, et les variances conditionnelles valent 4. Calculer les deux termes de la variance totale.

**Correction.** Le terme intra-groupe est $\mathbb E[\operatorname{Var}(X\mid Y)]=4$. La moyenne globale est $2{,}75$ et le terme inter-groupe vaut $\frac14(2-2{,}75)^2+\frac34(3-2{,}75)^2=3/16$. Donc $\operatorname{Var}(X)=67/16=4{,}1875$.

### Exercice 6 — Covariance totale

Une variable vectorielle $X\in\mathbb R^2$ a deux groupes équiprobables, de moyennes $(0,0)^\top$ et $(2,1)^\top$, et de covariance conditionnelle $I_2$ dans chacun. Trouver $\operatorname{Cov}(X)$.

**Correction.** La moyenne globale est $(1,1/2)^\top$. La covariance moyenne conditionnelle vaut $I_2$. La covariance des moyennes est $\begin{bmatrix}1&1/2\\1/2&1/4\end{bmatrix}$. Leur somme vaut $\begin{bmatrix}2&1/2\\1/2&5/4\end{bmatrix}$.

### Exercice 7 — Projection MMSE

Soit $Y\sim\operatorname{Uniforme}(-1,1)$ et $X=Y^2$. Donner l'estimateur MMSE connaissant $Y$, puis le meilleur prédicteur affine et son risque quadratique.

**Correction.** L'estimateur MMSE mesurable en $Y$ est $Y^2$, avec risque nul. Le meilleur prédicteur affine a pente $\operatorname{Cov}(Y^2,Y)/\operatorname{Var}(Y)=0$ et intercept $\mathbb E[Y^2]=1/3$. Son risque est $\operatorname{Var}(Y^2)=1/5-1/9=4/45$.

### Exercice 8 — Fonction de perte

Quelle statistique conditionnelle minimise le risque moyen absolu $\mathbb E[|X-a(Y)|]$ en général? Est-ce nécessairement $\mathbb E[X\mid Y]$?

**Correction.** Une médiane conditionnelle minimise la perte absolue (avec éventuellement plusieurs minimiseurs). Ce n'est pas nécessairement la moyenne conditionnelle; celle-ci est caractérisée par la perte quadratique.

### Exercice 9 — Valeur conditionnelle sur un point nul

Si $Y$ a une densité continue, peut-on calculer $\mathbb E[X\mid Y=y_0]$ comme $\mathbb E[X\mathbf1_{\{Y=y_0\}}]/\mathbb P(Y=y_0)$ ?

**Correction.** Non : le dénominateur est généralement nul et le quotient est indéfini. On définit une version via la loi/densité conditionnelle, pour presque tout $y$ sous la loi marginale de $Y$. Une valeur particulière hors support peut être choisie sans modifier la variable conditionnelle p.s.

## XI. Périmètre et limites

Le chapitre traite l'espérance conditionnelle pour $X\in L^1$, les identités de variance/covariance et la projection lorsque $X\in L^2$. Les cas discrets et à densité sont présentés, mais la construction générale des probabilités conditionnelles régulières sur des espaces mesurables arbitraires, les théorèmes de convergence conditionnelle, les martingales, les filtrations continues et l'inférence causale sont hors périmètre.

La formule avec une densité conditionnelle nécessite une marginale positive au point considéré et n'identifie une version que presque partout. Les propriétés de projection utilisent la perte quadratique et des seconds moments finis. Pour un modèle appris, le prédicteur calculé peut être approximatif, biaisé par les données, mal calibré ou instable hors distribution. Les décompositions de variance sont des identités probabilistes sous une loi fixée, pas une attribution causale de l'incertitude.

## Sources consultées et liens vérifiés

Les ressources suivantes ont été consultées le 27 décembre 2026. Les trois URL ont répondu HTTP GET 200 au contrôle. Les notes MIT fournissent la définition par mesurabilité et égalité d'intégrales, ainsi que l'unicité presque sûre; Statlect expose les calculs discrets/continus, la loi de l'espérance totale et un exercice sur la variance conditionnelle. La preuve de projection L² et les exemples numériques ci-dessus sont rédigés dans le chapitre; ils ne sont pas présentés comme une transcription de ces supports.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Scott Sheffield, MIT 18.175, Lecture 25, “Reflections and martingales” (2014) | https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/f33e55917467aa3cf5afa57ec32f4a6a_MIT18_175S14_Lecture25.pdf | Définition générale, mesurabilité, intégrales sur les événements et unicité p.s. |
| Scott Sheffield, MIT 18.175, Lecture 5, “More integration and expectation” (2014) | https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/1c016821763783c34c48816b1ac66969_MIT18_175S14_Lecture5.pdf | Intégrabilité, espérance, variance et propriétés de l'intégrale |
| Marco Taboga, “Conditional expectation”, *Lectures on probability theory and mathematical statistics* (2021) | https://www.statlect.com/fundamentals-of-probability/conditional-expectation | Calculs discrets et à densités, tour et relation avec la variance conditionnelle; la page annonce explicitement une présentation non entièrement mesure-théorique |

## Vérification interne

Le bloc NumPy et les exemples numériques ont été exécutés ou recalculés. La revue indépendante a vérifié la définition mesure-théorique, l’égalité presque sûre, les décompositions de variance, la projection L², les neuf corrigés et les trois références sans demander de correction. Rapport : `reviews/esperance-conditionnelle-review.md`.
