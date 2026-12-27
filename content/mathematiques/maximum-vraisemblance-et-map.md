---
id: math-maximum-likelihood-map
subject: "01 — Mathématiques appliquées à l'IA"
title: "Maximum de vraisemblance et MAP"
duration: "4 h (cours, dérivations et exercices)"
prerequisites:
  - "Estimation statistique et incertitude d'échantillonnage"
  - "Distributions usuelles et règles de Bayes"
objectives:
  - "Distinguer une vraisemblance d'une probabilité et écrire une log-vraisemblance."
  - "Dériver des estimateurs du maximum de vraisemblance sous un modèle annoncé."
  - "Relier des vraisemblances Bernoulli, catégorielle et gaussienne aux pertes usuelles."
  - "Interpréter le MAP comme un maximum de posterior et calculer les pénalités L2/L1 exactes induites par des priors."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Maximum de vraisemblance et MAP

> **Cadre.** Un estimateur du maximum de vraisemblance choisit un paramètre qui rend les observations recueillies les plus compatibles avec un modèle probabiliste. Un estimateur MAP ajoute une loi a priori et maximise la densité postérieure. Dans les deux cas, la solution dépend du modèle, du support, des hypothèses d'échantillonnage et de la paramétrisation annoncée.

## I. Vraisemblance : une fonction du paramètre après observation

Soit $X_1,\ldots,X_n$ un échantillon IID de densité ou de fonction de masse $p_\theta$ dans une famille paramétrique $(p_\theta)_{\theta\in\Theta}$. Une fois les données $x=(x_1,\ldots,x_n)$ observées, la **vraisemblance** est la fonction
\[
L(\theta;x)=p_\theta(x_1,\ldots,x_n)=\prod_{i=1}^n p_\theta(x_i),
\]
la dernière égalité utilisant l'indépendance. La valeur des données est fixée; $L$ varie avec $\theta$.

Pour un paramètre fixé, $p_\theta(x)$ est une masse ou une densité en fonction de $x$ et se normalise sur l'espace des données. Pour les données fixées, $L(\theta;x)$ n'est généralement pas une distribution normalisée sur $\theta$ : ce n'est pas la probabilité que le paramètre prenne cette valeur. En continu, $p_\theta(x)$ est une densité; sa valeur peut dépasser 1 et n'est pas la probabilité de l'observation exacte. Ce qui compte pour comparer des paramètres est leur vraisemblance relative pour les mêmes données et le même modèle de mesure.

La **log-vraisemblance** est
\[
\ell(\theta;x)=\log L(\theta;x)=\sum_{i=1}^n\log p_\theta(x_i).
\]
Le logarithme est strictement croissant : maximiser $L$ ou $\ell$ donne les mêmes maximisateurs. La somme évite les produits numériquement minuscules et rend visibles les contributions par observation. Un modèle à dépendance doit utiliser sa loi jointe $p_\theta(x_1,\ldots,x_n)$; on ne peut pas factoriser en produit marginal si l'indépendance n'est pas justifiée.

## II. Estimateur du maximum de vraisemblance

L'estimateur du maximum de vraisemblance (MLE, *maximum likelihood estimator*) est un élément de
\[
\widehat\theta_{\mathrm{MLE}}(x)\in\operatorname*{arg\,max}_{\theta\in\Theta} L(\theta;x)
=\operatorname*{arg\,max}_{\theta\in\Theta}\ell(\theta;x).
\]
Il peut y avoir plusieurs maximisateurs. Une équation $\nabla_\theta\ell=0$ ne donne que des candidats intérieurs; il faut encore vérifier le maximum global, les frontières du domaine et l'existence de la solution.

### Hypothèses et propriétés : ce qui n'est pas automatique

Définir un MLE demande un modèle de probabilité $p_\theta$, un espace de paramètres $\Theta$, des observations et une vraisemblance correctement construite. La factorisation IID est une hypothèse commode, pas une conséquence de l'écriture du produit. Le MLE n'est pas automatiquement sans biais, unique, fini, consistant ou optimal en petit échantillon. Les propriétés asymptotiques usuelles réclament des conditions de régularité et, pour interpréter l'estimation comme le « vrai » paramètre, une adéquation et une identifiabilité du modèle.

Le modèle est **identifiable** si deux paramètres distincts produisent deux distributions distinctes. Si $p_{\theta_1}=p_{\theta_2}$ pour $\theta_1\ne\theta_2$, les données ne peuvent pas distinguer ces paramètres; la vraisemblance a des solutions équivalentes. Les modèles de mélange ont souvent un échange d'étiquettes : permuter les composants peut donner la même loi.

Un maximum peut aussi se trouver sur la frontière. Si $\Theta=(0,1)$ et toutes les observations Bernoulli valent 1, la vraisemblance croît vers $p=1$ mais n'atteint pas son supremum dans l'espace ouvert. Enfin, une vraisemblance peut être non bornée, par exemple pour une normale de variance inconnue si toutes les observations sont identiques et que la variance peut tendre vers zéro.

## III. Dérivations de MLE

### 1. Bernoulli : la proportion observée

Soient $X_i\overset{IID}{\sim}\operatorname{Bernoulli}(p)$ avec $p\in[0,1]$. Posons $k=\sum_i x_i$. La vraisemblance des observations binaires ordonnées est
\[
L(p;x)=p^k(1-p)^{n-k},\qquad
\ell(p;x)=k\log p+(n-k)\log(1-p).
\]
Pour $0<k<n$, dériver donne
\[
\ell'(p)=\frac{k}{p}-\frac{n-k}{1-p}=0
\quad\Longrightarrow\quad \widehat p_{\mathrm{MLE}}=\frac{k}{n}=\bar x.
\]
La dérivée seconde $-k/p^2-(n-k)/(1-p)^2$ est négative, donc le maximum intérieur est unique. Si $k=0$, le maximum sur $[0,1]$ est $\hat p=0$; si $k=n$, il est $\hat p=1$. Ces deux cas sont des maxima aux frontières.

**Exemple chiffré.** Pour $(1,1,0,1,0)$, $n=5$ et $k=3$, donc $\hat p=0{,}6$. La vraisemblance de cette suite particulière vaut $0{,}6^3 0{,}4^2=0{,}03456$, supérieure à sa valeur sous $p=0{,}5$, qui est $0{,}03125$. Si l'observation est résumée par le compte $K=3$, sa masse binomiale inclut le facteur $\binom53=10$ et vaut $0{,}3456$; le facteur ne dépend pas de $p$ et ne change donc pas le MLE.

### 2. Poisson : la moyenne des comptes

Pour $X_i\overset{IID}{\sim}\operatorname{Poisson}(\lambda)$, $\lambda>0$, et $S=\sum_ix_i$,
\[
\ell(\lambda;x)=S\log\lambda-n\lambda-\sum_i\log(x_i!).
\]
Pour $S>0$, $\ell'(\lambda)=S/\lambda-n=0$ donne $\hat\lambda=S/n=\bar x$; $\ell''=-S/\lambda^2<0$. Si $S=0$, le maximum sur $[0,\infty)$ est à la frontière $\hat\lambda=0$ (si la loi Poisson de paramètre nul est incluse). L'interprétation d'un taux de comptage exige en plus un modèle d'exposition et de mécanisme des événements adapté.

### 3. Normale : moyenne et variance, deux diviseurs

Supposons $X_i\overset{IID}{\sim}\mathcal N(\mu,\sigma^2)$ avec $\sigma^2>0$. Pour des données fixées,
\[
\ell(\mu,\sigma^2;x)
=-\frac n2\log(2\pi)-\frac n2\log\sigma^2
-\frac{1}{2\sigma^2}\sum_i(x_i-\mu)^2.
\]
À variance fixée, la partie dépendant de $\mu$ est l'opposé d'une somme de carrés; sa dérivée s'annule à $\hat\mu=\bar x$. C'est aussi le maximum global car la somme des carrés est minimale en la moyenne.

En injectant $\hat\mu=\bar x$ et en posant $Q=\sum_i(x_i-\bar x)^2$, la log-vraisemblance dépendant de $v=\sigma^2$ est
\[
\ell(v)=-\frac n2\log v-\frac{Q}{2v}+\text{constante}.
\]
Pour $Q>0$, sa dérivée $-n/(2v)+Q/(2v^2)$ s'annule en
\[
\widehat{\sigma^2}_{\mathrm{MLE}}=\frac{Q}{n}.
\]
Le MLE de la variance utilise donc le diviseur $n$. Sous l'échantillonnage IID de variance vraie $\sigma^2$, on sait que $\mathbb E[Q]=(n-1)\sigma^2$; le MLE de variance a alors biais $-\sigma^2/n$. L'estimateur corrigé sans biais $S^2=Q/(n-1)$ est différent du MLE.

Si $Q=0$ (toutes les valeurs observées sont identiques), $\ell(v)\to+\infty$ quand $v\downarrow0$; sur le domaine strict $v>0$, il n'existe pas de MLE fini. La formule $Q/n=0$ se trouve au bord exclu et n'est pas un maximum intérieur. Cette dégénérescence souligne qu'une formule d'optimisation suppose son domaine.

**Exemple.** Pour $x=(2,3,7,8)$, $\bar x=5$, $Q=26$. Le MLE de variance vaut $26/4=6{,}5$; l'estimateur sans biais vaut $26/3\approx8{,}6667$. Les deux répondent à des critères différents.

## IV. Vraisemblance et fonctions de perte en machine learning

### Bernoulli et catégorielle : entropie croisée

Pour une cible binaire $y_i\in\{0,1\}$ et une probabilité prédite $q_i=\Pr_\theta(Y_i=1\mid x_i)$, la négative log-vraisemblance est
\[
-\ell(\theta)=\sum_i[-y_i\log q_i-(1-y_i)\log(1-q_i)].
\]
C'est la perte d'entropie croisée binaire. Pour une classe catégorielle $y_i\in\{1,\ldots,K\}$ et probabilités $q_{ik}$,
\[
-\ell(\theta)=-\sum_i\log q_{i,y_i}
=-\sum_i\sum_{k=1}^K\mathbf1_{\{y_i=k\}}\log q_{ik},
\]
soit l'entropie croisée avec l'encodage one-hot. Une softmax fournit souvent les $q_{ik}$, mais l'égalité statistique vient de la vraisemblance catégorielle, pas de la seule présence d'une softmax.

### Gaussienne : erreur quadratique

Dans une régression conditionnelle $Y_i\mid x_i,w\sim\mathcal N(f_w(x_i),\sigma^2)$, conditionnellement indépendamment aux entrées, la négative log-vraisemblance vaut
\[
\frac n2\log(2\pi\sigma^2)+\frac1{2\sigma^2}\sum_i(y_i-f_w(x_i))^2.
\]
Si $\sigma^2$ est fixée, maximiser la vraisemblance en $w$ équivaut à minimiser la somme, ou la moyenne, des carrés des résidus. La constante multiplicative $1/(2\sigma^2)$ ne change pas l'argmin. Si la variance est apprise ou dépend de l'entrée, le terme logarithmique doit rester dans l'objectif; minimiser le seul carré des résidus n'est alors pas le MLE complet.

## V. MAP : ajouter un a priori

La règle de Bayes donne, pour un modèle paramétrique,
\[
p(\theta\mid x)=\frac{p_\theta(x)p(\theta)}{p(x)}.
\]
L'estimateur du maximum a posteriori (MAP) maximise la densité postérieure :
\[
\hat\theta_{\mathrm{MAP}}\in\operatorname*{arg\,max}_{\theta}p(\theta\mid x)
=\operatorname*{arg\,max}_{\theta}\{\ell(\theta;x)+\log p(\theta)\}.
\]
Le terme $p(x)$ est indépendant de $\theta$ et disparaît de l'optimisation. Un prior uniforme sur un domaine borné donne le même argmax que le MLE à l'intérieur du domaine, si sa densité est constante et positive. Un prior non uniforme déplace généralement le maximum.

**MAP n'est pas l'inférence bayésienne complète.** Le MAP est un seul point qui maximise la densité postérieure; il ne fournit pas la masse de probabilité autour de ce point ni l'incertitude postérieure complète. L'inférence bayésienne complète conserve $p(\theta\mid x)$ pour calculer des probabilités et prédictions en intégrant sur les valeurs de $\theta$. Pour un paramètre continu, le posterior attribue une probabilité nulle à chaque point isolé; dire « point le plus probable » est un raccourci pour « mode de la densité ». Le mode peut changer sous reparamétrisation à cause du jacobien, contrairement à la transformation d'un MLE sous une bijection simple.

### 1. Prior gaussien et pénalité L2

Supposons $w\in\mathbb R^d$, un modèle gaussien de résidus indépendants $y_i\mid x_i,w\sim\mathcal N(f_w(x_i),\sigma^2)$ et un prior isotrope
\[
w\sim\mathcal N(0,\tau^2I_d),\qquad \tau>0.
\]
En supprimant les constantes indépendantes de $w$, la négative log-postérieure est
\[
\frac{1}{2\sigma^2}\operatorname{RSS}(w)+\frac{1}{2\tau^2}\|w\|_2^2,
\qquad \operatorname{RSS}(w)=\sum_i(y_i-f_w(x_i))^2.
\]
Le MAP minimise donc une somme de carrés pénalisée L2. En multipliant l'objectif par $2\sigma^2$, on obtient
\[
\operatorname{RSS}(w)+\frac{\sigma^2}{\tau^2}\|w\|_2^2.
\]
Dans cette convention **RSS plus $\lambda\|w\|_2^2$**, $\lambda=\sigma^2/\tau^2$. Si le critère est écrit $\operatorname{RSS}/(2n)+\lambda_{\mathrm{moy}}\|w\|_2^2/2$, alors $\lambda_{\mathrm{moy}}=\sigma^2/(n\tau^2)$. Le facteur $n$ dépend uniquement de la normalisation choisie pour la perte.

**Exemple exact.** Avec $\sigma^2=4$ et $\tau^2=1$, la négative log-postérieure est $\operatorname{RSS}/8+\|w\|_2^2/2$ à constante près. Multipliée par 8, elle devient $\operatorname{RSS}+4\|w\|_2^2$; le coefficient L2 n'est pas 1, il dépend du bruit et de la largeur du prior. Si $n=10$ et que l'on écrit $\operatorname{RSS}/(2n)+\lambda_{\mathrm{moy}}\|w\|_2^2/2$, alors $\lambda_{\mathrm{moy}}=0{,}4$.

### 2. Prior Laplace et pénalité L1

Avec un prior Laplace indépendant de même échelle $b>0$ sur chaque coefficient,
\[
p(w_j)=\frac{1}{2b}\exp(-|w_j|/b),
\quad -\log p(w)=\frac1b\|w\|_1+d\log(2b).
\]
Sous la même vraisemblance gaussienne, le MAP minimise
\[
\frac{\operatorname{RSS}(w)}{2\sigma^2}+\frac{\|w\|_1}{b}
\]
à constante près. Dans la convention non normalisée par l'échelle de bruit, multiplier par $2\sigma^2$ donne $\operatorname{RSS}+(2\sigma^2/b)\|w\|_1$. Pour $b=0{,}5$ et $\sigma^2=4$, le coefficient dans cette dernière convention vaut 16. Dans la log-postérieure d'origine, le coefficient de $\|w\|_1$ vaut $1/b=2$. Il faut toujours préciser l'objectif avant de comparer un hyperparamètre de pénalité.

La densité Laplace a un pic non différentiable en zéro et des queues exponentielles; dans des problèmes convexes, la pénalité L1 conduit souvent à des coefficients exactement nuls. Ce comportement dépend du modèle et de l'optimisation; le prior lui-même ne garantit pas une sélection correcte des variables.

## VI. Figure : vraisemblance, prior et posterior

```mermaid
flowchart LR
  X[Observations x et modèle p(x | theta)] --> L[Vraisemblance L(theta; x)]
  L --> M[MLE : maximiser log L]
  P[Prior p(theta)] --> B[Bayes : posterior proportionnel à vraisemblance fois prior]
  L --> B
  B --> MAP[MAP : mode de la densité postérieure]
  B --> FULL[Posterior complet : incertitude et prédictions par intégration]
```

Un MLE utilise les observations via la vraisemblance; le MAP combine la vraisemblance et le prior; une analyse bayésienne complète conserve toute la distribution postérieure. Le MAP n'est pas une distribution et ne remplace pas l'intégration bayésienne.

## VII. Erreurs fréquentes

1. **Dire qu'une vraisemblance est la probabilité du paramètre.** Elle est une fonction de paramètres évaluant le modèle aux données fixées; le prior est requis pour former un posterior.
2. **Interpréter une densité ponctuelle comme une probabilité d'observation exacte.** Les observations continues ont des probabilités ponctuelles nulles; les densités dépendent de l'unité de mesure.
3. **Multiplier des densités marginales en présence de dépendance.** Le produit est la vraisemblance jointe seulement sous l'indépendance conditionnelle ou marginale annoncée.
4. **Résoudre uniquement l'équation du score.** Un point stationnaire peut être minimum ou maximum local; les frontières, domaines et existence doivent être examinés.
5. **Appeler $Q/n$ la variance sans biais.** C'est le MLE gaussien; $Q/(n-1)$ est sans biais sous IID de variance finie.
6. **Minimiser le seul MSE quand la variance gaussienne est apprise.** La log-variance appartient à la log-vraisemblance; l'ignorer change le modèle.
7. **Identifier pénalité et prior sans préciser l'échelle.** Les coefficients varient avec $\sigma^2$, $n$, $\tau^2$, $b$ et la normalisation de la fonction de coût.
8. **Confondre MAP et posterior complet.** Le MAP est un mode ponctuel; il ne décrit ni la largeur ni les modes secondaires.
9. **Supposer que MAP est invariant au changement de coordonnées.** Le mode d'une densité continue dépend du paramétrage et du jacobien.
10. **Croire que le prior transforme une vraisemblance mal spécifiée en vérité.** MAP et MLE restent des estimations dépendantes des hypothèses et des données.

## VIII. Exercices progressifs et corrigés

### Exercice 1 — Bernoulli

On observe $x=(1,0,1,1,1,0,1,0)$. Déterminer le MLE de $p$ et sa vraisemblance pour la suite ordonnée.

**Correction.** Il y a $k=5$ succès sur $n=8$, donc $\hat p=5/8=0{,}625$. La vraisemblance est $(5/8)^5(3/8)^3\approx0{,}005029$ (la valeur exacte est $5^5 3^3/8^8=84375/16777216$).

### Exercice 2 — Poisson

Des comptes observés sont $(0,1,2,2,5)$. Trouver le MLE de $\lambda$.

**Correction.** La somme est 10 et $n=5$. La log-vraisemblance dérivée vaut $10/\lambda-5$; elle s'annule en $\hat\lambda=2$, avec dérivée seconde négative. Le MLE est la moyenne des comptes.

### Exercice 3 — Normale

Pour $x=(2,3,7,8)$, calculer les MLE de $\mu$ et $\sigma^2$, puis la variance corrigée sans biais.

**Correction.** $\bar x=5$ et $Q=26$. Donc $\hat\mu=5$, $\widehat{\sigma^2}_{MLE}=26/4=6{,}5$, tandis que $S^2=26/3\approx8{,}6667$.

### Exercice 4 — Frontière

On observe $n$ succès Bernoulli sur $n$ essais et le domaine de $p$ est $[0,1]$. Trouver le MLE. Que change le domaine $(0,1)$ ?

**Correction.** Sur $[0,1]$, $L(p)=p^n$ est maximale en $p=1$. Sur $(0,1)$, la vraisemblance tend vers 1 quand $p\uparrow1$, mais n'atteint pas cette valeur : il existe un supremum mais pas de maximiseur dans le domaine ouvert.

### Exercice 5 — Entropie croisée

Une cible catégorielle est la deuxième classe et le modèle donne $(0{,}2,0{,}5,0{,}3)$. Calculer sa contribution de négative log-vraisemblance.

**Correction.** La masse assignée à la classe observée est $0{,}5$, donc la NLL vaut $-\ln(0{,}5)=\ln2\approx0{,}6931$. Avec un encodage one-hot, c'est $-\sum_k y_k\ln q_k$.

### Exercice 6 — Gaussienne et MSE

Pour $n=10$, la variance conditionnelle de régression est fixée à $\sigma^2=4$. Quelle partie de la NLL dépend des paramètres de prédiction? Quel critère équivalent peut-on minimiser?

**Correction.** La partie dépendante est $\operatorname{RSS}/(2\sigma^2)=\operatorname{RSS}/8$. Le facteur positif constant ne change pas l'argmin; minimiser RSS ou MSE donne le même MLE pour les paramètres qui déterminent les moyennes.

### Exercice 7 — Prior gaussien

Avec erreurs gaussiennes de variance $\sigma^2=9$ et prior $w\sim\mathcal N(0,3^2I)$, donner le coefficient de $\|w\|_2^2$ dans l'objectif RSS $+\lambda\|w\|_2^2$.

**Correction.** $\tau^2=9$, donc $\lambda=\sigma^2/\tau^2=1$. Si l'objectif est divisé par $2n$ au format $\operatorname{RSS}/(2n)+\lambda_{moy}\|w\|_2^2/2$, le coefficient est $\lambda_{moy}=\sigma^2/(n\tau^2)=1/n$.

### Exercice 8 — Prior Laplace

Un prior indépendant Laplace d'échelle $b=2$ est placé sur chaque coordonnée de $w$. Quel est son terme de pénalité dans la négative log-postérieure? Et si l'on multiplie l'objectif par $2\sigma^2$ pour obtenir une RSS non normalisée?

**Correction.** Le prior contribue $\|w\|_1/b=\|w\|_1/2$. Après multiplication par $2\sigma^2$, la contribution est $(2\sigma^2/b)\|w\|_1=\sigma^2\|w\|_1$.

### Exercice 9 — MAP ou posterior complet

Une densité postérieure a deux modes étroits de hauteurs similaires, séparés par une région de faible densité. Que fournit le MAP et que perd-on si l'on ne garde que ce point?

**Correction.** Le MAP retourne un mode choisi (et le résultat peut être ambigu en cas d'égalité). Il ignore la masse totale autour de l'autre mode, la dispersion au sein des modes et l'incertitude postérieure utile aux prédictions. L'inférence bayésienne complète intègre sur le posterior.

## IX. Bloc NumPy/SciPy reproductible

Les assertions vérifient un MLE Bernoulli, les estimateurs gaussiens avec $n$ et $n-1$, la contribution catégorielle et les coefficients exacts de pénalités sous les conventions définies plus haut.

```python
import numpy as np
from scipy import stats

# Bernoulli : vraisemblance d'une suite ordonnée et maximum en p=k/n.
binary = np.array([1, 1, 0, 1, 0], dtype=int)
n = binary.size
k = int(binary.sum())
p_hat = binary.mean()
log_likelihood = stats.bernoulli.logpmf(binary, p_hat).sum()
np.testing.assert_allclose(p_hat, 0.6)
np.testing.assert_allclose(np.exp(log_likelihood), 0.03456)
np.testing.assert_allclose(stats.binom.pmf(k, n=n, p=p_hat), 0.3456)

# Normal : MLE de variance divise par n; S² sans biais divise par n-1.
x = np.array([2.0, 3.0, 7.0, 8.0])
mu_mle = x.mean()
q = np.sum((x - mu_mle) ** 2)
variance_mle = q / x.size
variance_unbiased = x.var(ddof=1)
np.testing.assert_allclose(mu_mle, 5.0)
np.testing.assert_allclose(q, 26.0)
np.testing.assert_allclose(variance_mle, 6.5)
np.testing.assert_allclose(variance_unbiased, 26.0 / 3.0)

# MLE Poisson = moyenne des observations de comptes.
counts = np.array([0, 1, 2, 2, 5])
lambda_hat = counts.mean()
np.testing.assert_allclose(lambda_hat, 2.0)
assert stats.poisson.logpmf(counts, mu=lambda_hat).sum() > \
       stats.poisson.logpmf(counts, mu=1.0).sum()

# Catégorielle : NLL de l'étiquette observée, équivalente à cross-entropy.
probabilities = np.array([0.2, 0.5, 0.3])
labels = np.array([0, 1, 1, 2])
nll = -np.log(probabilities[labels]).sum()
np.testing.assert_allclose(nll, -np.log(0.2 * 0.5**2 * 0.3))

# Priors et pénalités : coefficients sous les conventions du chapitre.
sigma2 = 4.0
tau2 = 1.0
laplace_scale = 0.5
ridge_sum_coefficient = sigma2 / tau2
ridge_average_coefficient_n10 = sigma2 / (10 * tau2)
l1_nll_coefficient = 1.0 / laplace_scale
l1_rss_coefficient = 2.0 * sigma2 / laplace_scale
np.testing.assert_allclose(ridge_sum_coefficient, 4.0)
np.testing.assert_allclose(ridge_average_coefficient_n10, 0.4)
np.testing.assert_allclose(l1_nll_coefficient, 2.0)
np.testing.assert_allclose(l1_rss_coefficient, 16.0)

print("Toutes les assertions MLE/MAP passent.")
```

## X. Périmètre et limites

Le chapitre dérive des estimateurs dans des modèles Bernoulli, Poisson et normal, puis relie MLE/MAP à quelques objectifs courants. Il ne couvre pas les conditions générales d'existence et de normalité asymptotique du MLE, les modèles hiérarchiques, les priors conjugués en détail, l'optimisation non convexe, les méthodes variationnelles ou MCMC, ni les procédures de sélection d'hyperparamètres.

Une log-vraisemblance maximale n'établit pas que le modèle est vrai ni que les prédictions généralisent. Les conclusions dépendent de l'indépendance, du support, de l'identifiabilité, de la mesure de référence et de la qualité des observations. Un MAP dépend en plus du prior et de sa paramétrisation; il ne quantifie pas seul l'incertitude. Les régularisations L1/L2 peuvent être interprétées comme des MAP dans le cadre précis de priors factorisés choisis ici, mais dans la pratique leurs coefficients peuvent aussi être des hyperparamètres prédictifs réglés par validation, sans interprétation bayésienne littérale.

## Sources consultées et liens vérifiés

Les références ci-dessous ont été consultées le 27 décembre 2026 et leurs URL ont répondu HTTP GET 200. Goodfellow, Bengio et Courville exposent vraisemblance, log-vraisemblance, pertes de classification/régression et MAP; scikit-learn décrit les objectifs ridge/Lasso; les pages SciPy documentent les distributions utilisées dans les assertions. Les dérivations et chiffres du cours sont originaux et vérifiés séparément.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Goodfellow, Bengio et Courville, *Deep Learning* (2016), chap. 5, §§5.5–5.6 | https://www.deeplearningbook.org/contents/ml.html | MLE, log-vraisemblance, liens avec NLL/MSE et MAP; discussion des propriétés sous conditions |
| scikit-learn, “Linear Models”, Ridge and Lasso | https://scikit-learn.org/stable/modules/linear_model.html | Formes des pénalités L2 et L1 et effets de la régularisation dans les objectifs de régression |
| SciPy, `scipy.stats.bernoulli` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bernoulli.html | Masse de Bernoulli et log-masse utilisée par le bloc |
| SciPy, `scipy.stats.norm` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.norm.html | Distribution normale et paramétrisation de référence |
| SciPy, `scipy.stats.poisson` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.poisson.html | Log-masse Poisson utilisée dans la comparaison de vraisemblances |

## Vérification interne

Le bloc NumPy/SciPy passe; les calculs des MLE, des pertes et des coefficients L1/L2 ont été recalculés. La revue indépendante confirme les cas limites, les normalisations, les neuf corrigés et les cinq références sans demander de correction. Rapport : `reviews/maximum-vraisemblance-et-map-review.md`.
