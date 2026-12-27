---
id: math-statistical-estimation
subject: "01 — Mathématiques appliquées à l'IA"
title: "Estimation statistique et incertitude d'échantillonnage"
duration: "4 h (cours, preuves et exercices)"
prerequisites:
  - "Espérance, variance et lois usuelles"
  - "Notions de convergence en probabilité et de loi normale"
objectives:
  - "Distinguer paramètre, estimateur aléatoire, estimation observée et erreur standard."
  - "Calculer biais, variance, erreur quadratique moyenne et propriétés d'estimateurs simples."
  - "Démontrer l'absence de biais de la moyenne et de la variance d'échantillon corrigée."
  - "Distinguer loi des grands nombres, théorème central limite et couverture d'un intervalle de confiance."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Estimation statistique et incertitude d'échantillonnage

> **Cadre.** Les observations sont modélisées comme un échantillon aléatoire issu d'une population ou d'un mécanisme de production. Une estimation résume les données observées; ses propriétés se définissent avant d'observer l'échantillon, par rapport à la répétition de l'expérience d'échantillonnage. Les hypothèses sur ce mécanisme sont distinctes des valeurs effectivement mesurées.

## I. Population, échantillon et hypothèses

Soit $X_1,\ldots,X_n$ un échantillon IID (*independent and identically distributed*) de loi commune $P_\theta$, où $\theta$ désigne un paramètre inconnu. IID signifie que les variables sont indépendantes et ont la même loi. On note $x_1,\ldots,x_n$ les valeurs observées après le tirage.

Les données observées ne sont pas aléatoires une fois enregistrées; dans l'analyse fréquentiste, leur variabilité avant collecte rend aléatoires les statistiques calculées. L'hypothèse IID peut être raisonnable pour des unités tirées indépendamment d'une population homogène; elle échoue notamment dans des séries temporelles, des grappes, des mesures répétées sur une personne, des échantillons sélectionnés ou des données adaptatives. Ces situations demandent une méthode d'échantillonnage ou un modèle de dépendance approprié.

Le paramètre $\theta$ est fixe dans l'approche fréquentiste. Un **estimateur** $T_n=T_n(X_1,\ldots,X_n)$ est une variable aléatoire qui vise $\theta$. Une fois les données $x_1,\ldots,x_n$ obtenues, la valeur numérique $t_n=T_n(x_1,\ldots,x_n)$ est une **estimation**. Par exemple, $\bar X_n=n^{-1}\sum_iX_i$ est l'estimateur de la moyenne $\mu$; $\bar x_n$ est son estimation sur les données présentes.

## II. Biais, variance, erreur quadratique moyenne et erreur standard

Pour un estimateur $T$ de $\theta$ ayant un second moment fini :
\[
\operatorname{Biais}_\theta(T)=\mathbb E_\theta[T]-\theta,
\qquad
\operatorname{Var}_\theta(T)=\mathbb E_\theta[(T-\mathbb E_\theta T)^2].
\]
L'espérance et la variance portent sur des échantillons répétés sous le modèle $P_\theta$, et non sur les coordonnées d'un unique résultat comme si chaque observation était un tirage de l'estimateur.

L'erreur quadratique moyenne (EQM, ou MSE) mesure le risque sous perte quadratique :
\[
\operatorname{EQM}_\theta(T)=\mathbb E_\theta[(T-\theta)^2]
=\operatorname{Var}_\theta(T)+\operatorname{Biais}_\theta(T)^2.
\]
**Démonstration.** Écrire $T-\theta=(T-\mathbb E T)+(\mathbb E T-\theta)$, développer le carré, puis utiliser $\mathbb E[T-\mathbb E T]=0$. La décomposition rend explicite le compromis possible entre variance et biais. Un estimateur sans biais n'est pas nécessairement celui de plus faible EQM.

L'**erreur standard** (ES) est l'écart-type de la distribution d'échantillonnage de l'estimateur. Si $T=\bar X_n$ sous IID de variance $\sigma^2<\infty$, alors $\operatorname{ES}(\bar X_n)=\sigma/\sqrt n$. Comme $\sigma$ est généralement inconnue, on l'estime par $S/\sqrt n$, où $S$ est l'écart-type corrigé de l'échantillon. L'erreur standard mesure l'incertitude d'un estimateur entre échantillons; l'écart-type $\sigma$ décrit la dispersion des observations individuelles. Ce ne sont pas la même quantité.

Un estimateur peut être biaisé mais plus précis au sens de l'EQM; inversement, le biais nul ne garantit ni stabilité ni précision. Une petite erreur standard n'inclut pas automatiquement l'erreur de mesure, le biais de sélection ou le décalage entre la population observée et la population cible.

## III. Moyenne et variance d'échantillon

### 1. Moyenne : absence de biais et variance

Supposons $X_1,\ldots,X_n$ IID de moyenne finie $\mu$ et de variance $\sigma^2<\infty$. Pour
\[
\bar X_n=\frac1n\sum_{i=1}^nX_i,
\]
la linéarité de l'espérance donne
\[
\mathbb E[\bar X_n]=\frac1n\sum_i\mathbb E[X_i]=\mu.
\]
L'estimateur $\bar X_n$ est sans biais. Sous indépendance et variance commune,
\[
\operatorname{Var}(\bar X_n)=\frac1{n^2}\sum_i\operatorname{Var}(X_i)=\frac{\sigma^2}{n},
\qquad \operatorname{EQM}(\bar X_n)=\frac{\sigma^2}{n}.
\]
Si les observations sont corrélées, il faut ajouter les covariances : $\operatorname{Var}(\bar X_n)=n^{-2}\sum_{i,j}\operatorname{Cov}(X_i,X_j)$. La formule $\sigma^2/n$ ne s'applique alors pas telle quelle.

### 2. Variance corrigée : pourquoi $n-1$ ?

La variance d'échantillon corrigée est
\[
S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X_n)^2,\qquad n\ge2.
\]
Sous IID de moyenne $\mu$ et variance finie $\sigma^2$, $S^2$ est sans biais pour $\sigma^2$.

**Démonstration.** Pour chaque observation,
\[
X_i-\mu=(X_i-\bar X_n)+(\bar X_n-\mu).
\]
Après élévation au carré et sommation, le terme croisé disparaît parce que $\sum_i(X_i-\bar X_n)=0$ :
\[
\sum_i(X_i-\mu)^2=\sum_i(X_i-\bar X_n)^2+n(\bar X_n-\mu)^2.
\]
En prenant l'espérance, le membre de gauche vaut $n\sigma^2$; le dernier terme à droite vaut $n\operatorname{Var}(\bar X_n)=\sigma^2$. Donc
\[
\mathbb E\left[\sum_i(X_i-\bar X_n)^2\right]=(n-1)\sigma^2,
\quad\text{et}\quad \mathbb E[S^2]=\sigma^2.
\]
Le dénominateur $n-1$ corrige ainsi l'effet d'avoir centré les données autour de $\bar X_n$ estimée plutôt qu'autour de la vraie moyenne $\mu$. Le diviseur $n$ donne un estimateur biaisé vers le bas pour cette cible, mais peut être approprié à d'autres tâches, par exemple un maximum de vraisemblance gaussien avec moyenne estimée.

### 3. Exemple numérique sur un échantillon observé

Pour les données $x=(2,3,7,8)$, on a $n=4$ et
\[
\bar x=5,\qquad \sum_i(x_i-\bar x)^2=9+4+4+9=26,
\qquad s^2=\frac{26}{3}\approx8{,}6667.
\]
L'écart-type observé corrigé est $s=\sqrt{26/3}\approx2{,}9439$ et l'erreur standard estimée de la moyenne est $s/\sqrt4\approx1{,}4720$. Le nombre $s$ décrit la dispersion des quatre observations; $s/\sqrt4$ estime l'écart-type de la moyenne d'échantillons de taille quatre sous le modèle IID.

## IV. Consistance, loi des grands nombres et théorème central limite

### 1. Consistance et loi des grands nombres

Un estimateur $T_n$ est **consistant** pour $\theta$ si, pour tout $\varepsilon>0$,
\[
\mathbb P_\theta(|T_n-\theta|>\varepsilon)\longrightarrow0
\quad\text{quand }n\to\infty.
\]
C'est la convergence en probabilité vers la cible; elle ne dit pas que l'estimation est exacte pour un petit échantillon. Pour la moyenne IID, la loi faible des grands nombres assure $\bar X_n\to\mu$ en probabilité si les conditions correspondantes sont satisfaites. Sous la condition simple $\sigma^2<\infty$, l'inégalité de Bienaymé–Tchebychev donne directement
\[
\mathbb P(|\bar X_n-\mu|\ge\varepsilon)
\le\frac{\operatorname{Var}(\bar X_n)}{\varepsilon^2}
=\frac{\sigma^2}{n\varepsilon^2}\longrightarrow0.
\]
La loi forte donne une convergence presque sûre sous des hypothèses telles que l'intégrabilité $\mathbb E|X_1|<\infty$ pour un échantillon IID. La convergence presque sûre est plus forte que la convergence en probabilité.

### 2. TCL : approximation de la distribution d'échantillonnage

Le théorème central limite (TCL) affirme que, pour un échantillon IID de moyenne $\mu$ et variance finie non nulle $\sigma^2$,
\[
\frac{\sqrt n(\bar X_n-\mu)}{\sigma}
\xrightarrow{\mathcal D}\mathcal N(0,1).
\]
Il décrit la forme asymptotique de la fluctuation **après remise à l'échelle par $\sqrt n$**. La loi des grands nombres dit que la moyenne s'approche de $\mu$; le TCL dit comment ses fluctuations centrées et normalisées se distribuent à grande taille. Le TCL ne dit pas que les données elles-mêmes deviennent normales, ni que $\bar X_n$ suit exactement une normale pour tout $n$.

**Exemple d'échelle.** Si $\sigma=12$ et $n=36$, l'erreur standard théorique de $\bar X$ vaut $12/6=2$. Si l'on quadruple la taille à $n=144$, elle vaut $12/12=1$: doubler la précision en erreur standard demande en général de multiplier la taille par quatre, toutes choses égales et sous ce modèle.

### Schéma : de l'échantillon à l'incertitude sur l'estimateur

```mermaid
flowchart LR
  P[Population ou mécanisme P_theta] -->|tirage IID de taille n| S[Echantillon X_1,...,X_n]
  S -->|statistique T_n| T[Estimation observée t_n]
  P -->|répéter les tirages| D[Distribution d'échantillonnage de T_n]
  D --> B[Biais et variance]
  D --> E[Erreur standard]
  E --> C[Intervalle de confiance avec couverture annoncée]
```

La distribution d'échantillonnage est une distribution théorique entre répétitions, même si on ne dispose en pratique que d'un échantillon. La représentation ne remplace ni une validation des hypothèses ni un plan d'échantillonnage adapté.

## V. Intervalles de confiance fréquentistes

### 1. Interprétation de la couverture

Un intervalle aléatoire $C(X_1,\ldots,X_n)=[L,U]$ a un niveau de confiance $1-\alpha$ si, sous le modèle et la procédure spécifiés,
\[
\mathbb P_\theta(\theta\in C(X_1,\ldots,X_n))=1-\alpha
\]
(exactement) ou si cette probabilité tend vers $1-\alpha$ (asymptotiquement). Avant de tirer les données, l'intervalle est aléatoire et la couverture porte sur les répétitions. Une fois les données observées, les bornes sont fixes dans l'interprétation fréquentiste; on ne dit pas que le paramètre fixe a 95 % de probabilité d'être dans cet intervalle. Un intervalle particulier contient ou ne contient pas la valeur vraie.

### 2. Moyenne avec écart-type de population connu : intervalle $z$

Si $X_i\overset{IID}{\sim}\mathcal N(\mu,\sigma^2)$ et que $\sigma$ est connu, alors
\[
\frac{\bar X_n-\mu}{\sigma/\sqrt n}\sim\mathcal N(0,1).
\]
Pour un niveau $1-\alpha$, on obtient l'intervalle exact
\[
\boxed{\bar x\pm z_{1-\alpha/2}\frac{\sigma}{\sqrt n}},
\]
où $z_q$ est le quantile d'ordre $q$ de la normale standard. Si la population n'est pas normale mais que les observations sont IID avec variance finie et que $n$ est suffisamment grand dans le contexte, la même formule peut être une approximation asymptotique via le TCL; elle n'est alors pas exacte par construction.

Pour $x=(2,3,7,8)$, supposons à titre d'exemple que $\sigma=3$ soit connu et que les données soient IID normales. À 95 %, $z_{0{,}975}\approx1{,}96$, l'erreur standard vaut $3/\sqrt4=1{,}5$, donc l'intervalle est
\[
5\pm1{,}96(1{,}5)=[2{,}06,7{,}94]\quad\text{(arrondi)}.
\]

### 3. Moyenne avec écart-type inconnu : intervalle $t$

Quand $\sigma$ est inconnu, on utilise $S$. Si les observations sont IID normales, alors
\[
\frac{\bar X_n-\mu}{S/\sqrt n}\sim t_{n-1},
\]
exactement, et
\[
\boxed{\bar x\pm t_{n-1,1-\alpha/2}\frac{s}{\sqrt n}}
\]
est un intervalle exact de niveau $1-\alpha$. Pour des données non normales, l'intervalle $t$ peut être justifié approximativement à grand échantillon sous des conditions de moments, mais sa couverture en petit échantillon n'est pas garantie par la seule formule. Les dépendances ou un échantillonnage biaisé ne sont pas réparés en remplaçant $z$ par $t$.

Pour les quatre valeurs précédentes, si elles proviennent d'une population normale à variance inconnue, $s/\sqrt n\approx1{,}4720$, $t_{3,0{,}975}\approx3{,}1824$ et l'intervalle à 95 % vaut environ $[0{,}3156,9{,}6844]$. Il est plus large que l'intervalle $z$ de l'exemple car l'échantillon est petit et $\sigma$ est estimé.

### 4. Proportion : approximation et précautions

Pour $n$ essais Bernoulli IID de probabilité $p$, $\hat p=K/n$ est sans biais et
\[
\operatorname{Var}(\hat p)=\frac{p(1-p)}{n}.
\]
L'erreur standard théorique dépend de $p$ inconnu; on la remplace souvent par $\sqrt{\hat p(1-\hat p)/n}$. L'intervalle de Wald $\hat p\pm z_{1-\alpha/2}\widehat{\mathrm{ES}}$ est une approximation qui peut mal couvrir, surtout pour petit $n$ ou $p$ proche de 0 ou 1; il peut même sortir de $[0,1]$. Les intervalles de Wilson ou exacts binomiaux sont souvent préférables dans ces cas et répondent à leurs propres choix de couverture.

**Calcul.** Pour $18$ succès sur $30$, $\hat p=0{,}6$ et l'erreur standard plug-in est $\sqrt{0{,}6(0{,}4)/30}\approx0{,}08944$. Le Wald à 95 % est approximativement $[0{,}4247,0{,}7753]$. Cette largeur ne prend pas en compte une éventuelle sélection des répondants ou dépendance entre essais.

### 5. Bootstrap : principe et limites

Le bootstrap non paramétrique rééchantillonne avec remise dans l'échantillon observé, calcule à chaque fois la statistique d'intérêt et utilise la distribution ainsi obtenue pour approcher sa distribution d'échantillonnage. Il peut aider pour des statistiques dont la loi exacte est difficile à obtenir et pour construire des intervalles percentile ou BCa.

Ce n'est pas un correctif universel : il suppose que l'échantillon empirique représente raisonnablement la population, peut échouer en petit échantillon ou pour des statistiques non régulières, et ne crée pas d'information absente. Pour des séries temporelles ou des données en grappes, rééchantillonner les lignes indépendamment détruit la dépendance; il faut une variante respectant la structure. Un grand nombre de rééchantillonnages réduit le bruit Monte-Carlo du bootstrap, mais ne supprime pas le biais de collecte ni l'erreur de spécification.

## VI. Lien avec l'estimation des modèles

En machine learning, les données d'entraînement sont souvent traitées comme un échantillon d'une distribution cible. Les métriques et paramètres appris varient d'un échantillon à l'autre; l'erreur standard ou un intervalle peut quantifier une partie de cette variation si le protocole de rééchantillonnage reflète le mécanisme de données. Le découpage train/validation, l'ajustement d'hyperparamètres et la sélection du meilleur modèle ajoutent des dépendances et un biais de sélection : un intervalle calculé comme si un modèle avait été choisi à l'avance peut être trop optimiste après sélection.

L'estimation d'un paramètre ne se réduit pas à une moyenne empirique. Les chapitres suivants préciseront notamment l'estimateur du maximum de vraisemblance (MLE) et l'estimation bayésienne/MAP. Les outils de ce chapitre — biais, variance, consistance et incertitude d'échantillonnage — serviront à comparer ces méthodes sans présumer qu'elles sont exactes ou sans biais pour tout modèle.

## VII. Bloc NumPy/SciPy reproductible

Le bloc reproduit l'exemple $x=(2,3,7,8)$, calcule les intervalles normal et Student, puis vérifie l'approximation de Wald sur une proportion. Les assertions portent sur des formules déterministes et des quantiles de distributions; il n'y a pas de tirage aléatoire.

```python
import numpy as np
from scipy import stats

x = np.array([2.0, 3.0, 7.0, 8.0])
n = x.size
x_bar = x.mean()
s2 = x.var(ddof=1)  # dénominateur n - 1
s = np.sqrt(s2)
se = s / np.sqrt(n)
np.testing.assert_allclose(x_bar, 5.0)
np.testing.assert_allclose(s2, 26.0 / 3.0)
np.testing.assert_allclose(se, np.sqrt(26.0 / 3.0) / 2.0)

# Intervalle z à 95 % si sigma=3 est connu et la population normale.
z = stats.norm.ppf(0.975)
ci_z = x_bar + np.array([-1.0, 1.0]) * z * 3.0 / np.sqrt(n)
np.testing.assert_allclose(z, 1.959963984540054, rtol=1e-12)
np.testing.assert_allclose(ci_z, [2.0600540232, 7.9399459768], atol=1e-9)

# Intervalle t exact à 95 % sous échantillonnage IID normal, sigma inconnu.
t_crit = stats.t.ppf(0.975, df=n - 1)
ci_t = x_bar + np.array([-1.0, 1.0]) * t_crit * se
np.testing.assert_allclose(t_crit, 3.182446305283708, rtol=1e-12)
np.testing.assert_allclose(ci_t, [0.31556587697, 9.68443412303], atol=1e-9)

# Proportion observée : intervalle de Wald à lire comme approximation.
k = 18
n_trials = 30
p_hat = k / n_trials
se_hat = np.sqrt(p_hat * (1.0 - p_hat) / n_trials)
ci_wald = p_hat + np.array([-1.0, 1.0]) * z * se_hat
np.testing.assert_allclose(p_hat, 0.6)
np.testing.assert_allclose(se_hat, 0.0894427191, atol=1e-10)
np.testing.assert_allclose(ci_wald, [0.4246954919, 0.7753045081], atol=1e-9)

print("Toutes les assertions d'estimation statistique passent.")
```

## VIII. Erreurs fréquentes

1. **Confondre estimateur et estimation.** $T_n$ varie d'un échantillon possible à l'autre; $t_n$ est la valeur calculée sur l'échantillon recueilli.
2. **Confondre dispersion des données et erreur standard.** L'écart-type des observations mesure leur hétérogénéité; l'erreur standard concerne la variation de l'estimateur entre échantillons.
3. **Prendre un estimateur sans biais pour un estimateur parfait.** Il peut avoir grande variance, grande EQM, être instable ou cibler un mauvais paramètre si le modèle d'échantillonnage est erroné.
4. **Diviser la variance d'échantillon par $n$ pour estimer sans biais $\sigma^2$.** Quand on centre sur la moyenne estimée, le diviseur $n-1$ corrige le biais sous IID; le diviseur $n$ correspond à un autre objectif/estimateur.
5. **Confondre loi des grands nombres et TCL.** La première donne une convergence de l'estimation; le second décrit une distribution limite de ses fluctuations normalisées.
6. **Interpréter un IC à 95 % comme une probabilité postérieure.** En fréquentisme, 95 % est la couverture de la procédure sur des répétitions sous hypothèses.
7. **Utiliser automatiquement un intervalle $t$ sur des données dépendantes ou fortement atypiques.** Le quantile t exact suppose un échantillon IID normal; une approximation asymptotique demande d'autres conditions.
8. **Supposer que plus de rééchantillonnages bootstrap corrigent le biais d'échantillonnage.** Ils réduisent surtout l'erreur Monte-Carlo de l'approximation bootstrap, pas les défauts de représentativité.
9. **Lire un intervalle après sélection comme s'il était préspécifié.** Recherche de modèles, de variables et d'hyperparamètres peut modifier la couverture.

## IX. Exercices progressifs et corrigés

### Exercice 1 — Moyenne et variance observées

Pour les données $x=(1,3,4,8)$, calculer $\bar x$, $s^2$ avec le diviseur $n-1$, et l'erreur standard estimée.

**Correction.** $n=4$, $\bar x=4$. Les écarts sont $-3,-1,0,4$ et leurs carrés somment à 26. Donc $s^2=26/3\approx8{,}6667$ et $s/\sqrt n=\sqrt{26/3}/2\approx1{,}4720$.

### Exercice 2 — Biais et variance de la moyenne

Soient $X_i$ IID de moyenne $\mu$ et variance $\sigma^2$. Déterminer le biais, la variance et l'EQM de $\bar X_n$.

**Correction.** La linéarité donne $\mathbb E\bar X_n=\mu$, donc biais nul. L'indépendance donne $\operatorname{Var}(\bar X_n)=\sigma^2/n$. L'EQM est alors $\sigma^2/n$.

### Exercice 3 — Bessel

Sous les hypothèses IID et variance finie, pourquoi $S^2$ utilise-t-il $n-1$ au dénominateur ?

**Correction.** L'identité
$\sum_i(X_i-\mu)^2=\sum_i(X_i-\bar X)^2+n(\bar X-\mu)^2$
donne à l'espérance $n\sigma^2=\mathbb E\sum_i(X_i-\bar X)^2+\sigma^2$, car $\operatorname{Var}(\bar X)=\sigma^2/n$. La somme centrée a donc espérance $(n-1)\sigma^2$ et sa division par $n-1$ est sans biais.

### Exercice 4 — EQM d'un estimateur biaisé

On observe $\bar X_n$ de moyenne $\mu$ et variance $\sigma^2/n$. Pour une constante $c$, considérer $T_n=\bar X_n+c/n$. Calculer biais et EQM.

**Correction.** Le biais vaut $c/n$. L'EQM vaut $\sigma^2/n+c^2/n^2$. Pour $c\ne0$, $T_n$ est biaisé à taille finie mais reste consistant puisque le biais tend vers zéro et la variance aussi.

### Exercice 5 — LLN ou TCL ?

Associer chaque affirmation : (a) $\bar X_n$ converge vers $\mu$ en probabilité; (b) $\sqrt n(\bar X_n-\mu)/\sigma$ converge en loi vers une normale standard.

**Correction.** (a) est une forme de loi faible des grands nombres. (b) est le théorème central limite sous IID et variance finie positive. Le TCL précise une loi limite à l'échelle $1/\sqrt n$; il ne remplace pas l'énoncé de consistance.

### Exercice 6 — Intervalle z

Un échantillon normal de taille $n=64$ a moyenne $\bar x=12$. L'écart-type de population connu vaut $\sigma=4$. Donner l'intervalle exact à 95 %.

**Correction.** L'erreur standard vaut $4/8=0{,}5$. Avec $z_{0{,}975}\approx1{,}96$, la marge vaut $0{,}98$ et l'intervalle est $[11{,}02,12{,}98]$.

### Exercice 7 — Intervalle t

Un échantillon IID normal a $n=9$, $\bar x=10$ et $s=3$. Avec $t_{8,0{,}975}\approx2{,}306$, calculer l'intervalle à 95 %.

**Correction.** $s/\sqrt n=1$, donc l'intervalle est $10\pm2{,}306=[7{,}694,12{,}306]$. Son exactitude dépend de l'hypothèse d'échantillon IID normal.

### Exercice 8 — Proportion

Parmi 100 observations Bernoulli, on compte 63 succès. Donner $\hat p$, son erreur standard plug-in et l'intervalle de Wald à 95 %; nommer une réserve.

**Correction.** $\hat p=0{,}63$ et $\widehat{\mathrm{ES}}=\sqrt{0{,}63(0{,}37)/100}\approx0{,}04828$. Wald donne environ $[0{,}5354,0{,}7246]$. C'est une approximation; elle peut mal couvrir près des bornes ou à petit effectif. Un intervalle de Wilson est une alternative courante.

### Exercice 9 — Bootstrap et dépendance

On veut un intervalle bootstrap pour la moyenne d'une série temporelle fortement autocorrélée. Pourquoi le bootstrap IID ligne par ligne est-il problématique ?

**Correction.** Le rééchantillonnage indépendant détruit les dépendances temporelles et estime la mauvaise distribution d'échantillonnage. Il faut envisager une procédure qui conserve localement la dépendance, par exemple un bootstrap par blocs, puis vérifier ses conditions et sa stabilité. Multiplier le nombre de tirages bootstrap ne répare pas cette hypothèse.

## X. Périmètre et limites

Le chapitre analyse des estimateurs scalaires élémentaires, l'échantillon IID, la moyenne, la variance et des intervalles classiques. Les résultats d'absence de biais supposent les moments indiqués; les intervalles exacts z/t requièrent les modèles décrits. Pour les données complexes, l'échantillonnage stratifié, les grappes, les séries temporelles, les poids, les valeurs manquantes, les distributions à queues très lourdes et la sélection de modèle demandent des méthodes dédiées.

LLN et TCL sont des résultats asymptotiques, pas des diagnostics automatiques de données. Le bootstrap dépend lui aussi du plan d'échantillonnage. Un intervalle étroit ne capture que les incertitudes intégrées dans le modèle choisi; biais de mesure, sélection, étiquettes bruitées, fuite de données et décalage de distribution peuvent dominer l'erreur d'échantillonnage. L'absence de biais concerne une répétition sous un paramètre fixe et ne garantit pas la qualité pour une population cible différente.

## Sources consultées et liens vérifiés

Les ressources suivantes ont été consultées le 27 décembre 2026; chacune a répondu HTTP GET 200. Les notes MIT ont été consultées pour variance, loi faible des grands nombres et TCL; NIST explicite la formule t et l'interprétation fréquentiste de la couverture; NumPy documente `ddof=1`; SciPy documente les quantiles utilisés par le bloc et les principes de rééchantillonnage bootstrap. Les preuves et les exercices de ce chapitre sont rédigés ici, pas repris textuellement des références.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Scott Sheffield, MIT 18.600, lecture 10, “Variance” (2019) | https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/f5c595c2001a0e5527677fa6648d6c2f_MIT18_600F19_lec10.pdf | Variance et identités élémentaires |
| Scott Sheffield, MIT 18.600, lecture 27, “Weak law of large numbers” (2019) | https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/c23341155f6563814bbdd0cdfd37a18d_MIT18_600F19_lec27.pdf | Loi faible et contrôle par variance |
| Scott Sheffield, MIT 18.600, lecture 30, “Central limit theorem” (2019) | https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/45f12dabc0e715494cc10eb0b03fd0fd_MIT18_600F19_lec30.pdf | Distribution asymptotique de sommes normalisées |
| NIST/SEMATECH e-Handbook, “Confidence Limits for the Mean” | https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm | Intervalle t, erreur standard et interprétation de couverture |
| NumPy, `numpy.var` | https://numpy.org/doc/stable/reference/generated/numpy.var.html | Convention `ddof`, variance empirique et dénominateur $N-1$ |
| SciPy, `scipy.stats.norm` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.norm.html | Quantile normal et paramètres `loc`/`scale` |
| SciPy, `scipy.stats.t` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.t.html | Quantile de Student selon degrés de liberté |
| SciPy, `scipy.stats.bootstrap` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html | Distribution bootstrap, rééchantillonnage avec remise et intervalles |

## Vérification interne

Le bloc NumPy/SciPy a été exécuté, les calculs des exemples et neuf corrigés ont été vérifiés. La revue indépendante confirme les hypothèses, la preuve de l’absence de biais de $S^2$, les intervalles, les limites bootstrap et les huit références sans demander de correction. Rapport : `reviews/estimation-statistique-review.md`.
