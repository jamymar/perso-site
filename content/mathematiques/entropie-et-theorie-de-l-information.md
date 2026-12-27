---
id: math-entropy-information-theory
subject: "01 — Mathématiques appliquées à l'IA"
title: "Entropie et théorie de l'information"
duration: "4 h (cours, démonstrations et exercices)"
prerequisites:
  - "Probabilités discrètes et continues"
  - "Divergence KL et espérance conditionnelle"
objectives:
  - "Calculer l'entropie discrète, l'entropie conditionnelle et appliquer la règle de chaîne."
  - "Distinguer entropie croisée, divergence KL et information mutuelle."
  - "Démontrer la non-négativité de KL et relier information mutuelle à l'indépendance."
  - "Interpréter l'entropie différentielle en tenant compte des unités et de ses limites."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Entropie et théorie de l'information

> **Conventions.** Les variables aléatoires sont notées en majuscules, leurs réalisations en minuscules. Pour une loi discrète $p$ sur un alphabet fini, les sommes sont prises sur cet alphabet et les termes $0\log 0$ valent 0 par continuité. Un logarithme en base 2 donne des bits; le logarithme naturel donne des nats. Sauf indication contraire, les exemples numériques utilisent les bits pour les lois discrètes et les nats pour les densités continues.

## I. Entropie discrète : une moyenne de longueurs d'information

Pour une variable discrète $X$ de masse $p(x)=\Pr(X=x)$, l'entropie de Shannon est
\[
H(X)=H(p)=-\sum_xp(x)\log p(x)=\mathbb E\left[-\log p(X)\right].
\]
Une réalisation rare a une surprise $-\log p(x)$ plus grande qu'une réalisation courante. L'entropie en fait la moyenne sous la loi de $X$. Sur un alphabet de taille $K$, $0\le H(X)\le\log K$; le maximum est atteint par la loi uniforme. Pour un alphabet dénombrable, l'entropie peut être infinie.

La base du logarithme fixe l'unité :
\[
H_{\mathrm{nats}}(X)=\ln(2)H_{\mathrm{bits}}(X).
\]
Pour une pièce équilibrée, $H=1$ bit ou $\ln2\approx0{,}6931$ nat. L'incertitude est nulle si une seule valeur a probabilité 1.

**Exemple chiffré.** Si $p=(1/2,1/4,1/4)$,
\[
H(p)=-\tfrac12\log_2\tfrac12-2\left(\tfrac14\log_2\tfrac14\right)
=\tfrac12+1=1{,}5\ \text{bits}.
\]
La loi uniforme sur trois valeurs aurait une entropie $\log_2 3\approx1{,}585$ bits, légèrement supérieure.

### Entropie et codage

Pour une source discrète, $H(X)$ est une borne inférieure sur la longueur moyenne d'un code préfixe mesurée en bits; des codes de Shannon/Huffman peuvent atteindre une longueur moyenne inférieure à $H(X)+1$ bit par symbole sous les hypothèses usuelles de codage sans perte. C'est une affirmation sur un coût moyen de représentation pour une source et un code, pas sur la longueur exacte de chaque message.

En langage, une moyenne de négative log-vraisemblance par token en base 2 est exprimée en **bits/token**. La perplexité associée est $2^{H_{\mathrm{bits}}}$; en nats/token elle est $e^{H_{\mathrm{nats}}}$. Ces quantités dépendent de la tokenisation, du corpus, de la normalisation et du modèle d'évaluation. Une perplexité plus petite n'est comparable entre systèmes que si le protocole et la tokenisation sont compatibles.

## II. Entropie conditionnelle et règle de chaîne

Pour deux variables discrètes $X,Y$,
\[
H(X\mid Y)=\sum_{y:p(y)>0}p(y)H(X\mid Y=y)
=-\sum_{x,y}p(x,y)\log p(x\mid y).
\]
C'est la moyenne de l'entropie de la loi conditionnelle, pondérée par les probabilités des valeurs observées de $Y$. Les valeurs $y$ de masse nulle ne contribuent pas.

La règle de chaîne s'écrit
\[
\boxed{H(X,Y)=H(Y)+H(X\mid Y)=H(X)+H(Y\mid X)}.
\]
**Démonstration.** Pour toute paire de probabilité non nulle, $p(x,y)=p(y)p(x\mid y)$. En prenant $-\log$ puis l'espérance sous la loi jointe,
\[
-\mathbb E\log p(X,Y)=-\mathbb E\log p(Y)-\mathbb E\log p(X\mid Y).
\]
On obtient l'identité. Par répétition, $H(X_1,\ldots,X_n)=\sum_iH(X_i\mid X_1,\ldots,X_{i-1})$.

En moyenne, conditionner ne peut pas augmenter l'entropie discrète : $H(X\mid Y)\le H(X)$. L'égalité a lieu si $X$ et $Y$ sont indépendantes. Cette assertion porte sur les entropies discrètes finies; les entropies différentielles exigent des conditions d'existence et de finitude plus prudentes.

**Exemple.** Soit $X$ un bit uniforme et $Y$ sa copie retournée avec probabilité d'erreur $\varepsilon=0{,}1$. Alors $H(X)=1$ bit et
\[
H(X\mid Y)=h_2(0{,}1)=-0{,}1\log_2(0{,}1)-0{,}9\log_2(0{,}9)\approx0{,}4690\ \text{bit}.
\]
Observer $Y$ réduit donc l'incertitude moyenne sur $X$ de $1-0{,}4690=0{,}5310$ bit.

## III. Entropie croisée et divergence de Kullback–Leibler

Soient deux distributions discrètes $p$ et $q$ sur le même alphabet. L'entropie croisée est
\[
H(p,q)=-\sum_xp(x)\log q(x).
\]
Elle mesure la négative log-probabilité moyenne lorsque les données suivent $p$ et le modèle attribue la masse $q$. Pour être finie, il faut que $q(x)>0$ chaque fois que $p(x)>0$ et que la somme soit finie.

La divergence KL (Kullback–Leibler), ou divergence relative, est
\[
D_{\mathrm{KL}}(p\|q)=\sum_{x:p(x)>0}p(x)\log\frac{p(x)}{q(x)}.
\]
Si $p(x)>0$ et $q(x)=0$ pour une valeur, on définit $D_{\mathrm{KL}}(p\|q)=+\infty$ : le modèle interdit un événement que la loi cible autorise. Les termes avec $p(x)=0$ valent 0. En base 2, KL s'exprime en bits; en base $e$, en nats.

Les deux quantités sont reliées par
\[
\boxed{H(p,q)=H(p)+D_{\mathrm{KL}}(p\|q)}.
\]
Cette identité explique pourquoi, pour une distribution cible fixée, minimiser l'entropie croisée minimise aussi KL. En apprentissage, une moyenne empirique de log-pertes estime une quantité associée à la distribution de données, avec une erreur d'échantillonnage et un possible biais fini.

### Preuve de non-négativité de KL

Supposons d'abord $q(x)>0$ sur le support de $p$. Pour $u\ge0$, la fonction $\phi(u)=u\ln u$ est convexe (avec $\phi(0)=0$). En prenant les poids $q(x)$ sur les positions où $q(x)>0$,
\[
D_{\mathrm{KL}}(p\|q)
=\sum_xq(x)\phi\!\left(\frac{p(x)}{q(x)}\right)
\ge \phi\!\left(\sum_xq(x)\frac{p(x)}{q(x)}\right)
=\phi(1)=0.
\]
Si $q$ a une masse là où $p=0$, on peut traiter ces positions avec $\phi(0)=0$; si $q=0$ et $p>0$, KL vaut $+\infty$, donc reste non négative. L'égalité dans Jensen, pour une loi non dégénérée et une base $>1$, impose $p=q$ partout. Le changement de base multiplie KL naturelle par un facteur positif $1/\ln b$ et préserve le signe.

KL n'est pas symétrique en général et ne satisfait pas l'inégalité triangulaire : ce n'est pas une distance métrique. Elle compare une loi cible $p$ à une loi de référence $q$ dans un ordre qui compte; échanger les arguments peut produire une autre valeur, voire l'infini.

**Exemple chiffré.** Avec $p=(0{,}75,0{,}25)$ et $q=(0{,}5,0{,}5)$,
\[
H(p)\approx0{,}8113\ \text{bit},\quad H(p,q)=1\ \text{bit},\quad
D_{\mathrm{KL}}(p\|q)=1-0{,}8113\approx0{,}1887\ \text{bit}.
\]
Si le second événement avait $q=0$ tout en gardant $p=0{,}25$, KL deviendrait infinie.

## IV. Information mutuelle et indépendance

L'information mutuelle entre $X$ et $Y$ est
\[
I(X;Y)=D_{\mathrm{KL}}(p_{XY}\|p_Xp_Y)
=\sum_{x,y}p(x,y)\log\frac{p(x,y)}{p_X(x)p_Y(y)}.
\]
Elle compare la loi jointe à la loi qu'on obtiendrait si les mêmes marginales étaient indépendantes. La non-négativité de KL donne $I(X;Y)\ge0$; l'égalité vaut exactement lorsque $p_{XY}=p_Xp_Y$, donc lorsque $X$ et $Y$ sont indépendantes.

Pour des variables discrètes d'entropies finies, la règle de chaîne donne
\[
\boxed{I(X;Y)=H(X)-H(X\mid Y)=H(Y)-H(Y\mid X)
=H(X)+H(Y)-H(X,Y)}.
\]
L'information mutuelle mesure une dépendance statistique et une réduction moyenne d'incertitude. Elle ne donne pas une direction causale : l'expression est symétrique et une cause commune peut rendre deux variables dépendantes.

**Exemple du canal binaire.** Si $X$ est équiprobable et $Y$ est obtenu par une erreur binaire indépendante de probabilité $0{,}1$, alors $I(X;Y)=1-h_2(0{,}1)\approx0{,}5310$ bit. Si l'on fait ensuite passer $Y$ par un second canal binaire indépendant de probabilité d'erreur $0{,}2$, l'erreur totale vaut $0{,}1(0{,}8)+0{,}9(0{,}2)=0{,}26$ et
\[
I(X;Z)=1-h_2(0{,}26)\approx0{,}1733\ \text{bit},
\]
inférieure à l'information conservée dans $Y$.

### Inégalité de traitement des données

Si $X\to Y\to Z$ forme une chaîne de Markov, c'est-à-dire si $X$ et $Z$ sont conditionnellement indépendantes sachant $Y$, alors
\[
\boxed{I(X;Z)\le I(X;Y)}.
\]
**Démonstration.** La règle de chaîne de l'information mutuelle donne
\[
I(X;Y,Z)=I(X;Y)+I(X;Z\mid Y)=I(X;Y)
\]
par l'indépendance conditionnelle. En changeant l'ordre,
\[
I(X;Y,Z)=I(X;Z)+I(X;Y\mid Z)\ge I(X;Z),
\]
car l'information mutuelle conditionnelle est une divergence moyenne non négative. Ces égalités sont valables lorsque les quantités sont définies; la formulation générale utilise des mesures et des kernels conditionnels appropriés. L'inégalité dit qu'un traitement aléatoire ne peut créer de l'information sur $X$ qui n'était pas dans $Y$, sous la chaîne supposée. Elle ne dit pas que tout algorithme pratique conserve l'information de manière optimale.

## V. Entropie différentielle : la prudence sur les unités

Si une variable continue possède une densité $f$, son entropie différentielle est
\[
h(X)=-\int_{\mathbb R} f(x)\log f(x)\,dx
=\mathbb E[-\log f(X)],
\]
lorsque l'intégrale est définie. Contrairement à $H(X)$, $h(X)$ peut être négative, positive, infinie ou ne pas exister. Une densité a une unité inverse de celle de $X$; son logarithme et l'entropie différentielle dépendent donc du choix d'unité.

Pour $Y=aX+b$ avec $a\ne0$,
\[
h(Y)=h(X)+\log|a|.
\]
En effet, $f_Y(y)=f_X((y-b)/a)/|a|$; substituer cette densité dans l'intégrale ajoute $\log|a|$. Changer les mètres en centimètres correspond à une mise à l'échelle par 100 et ajoute $\ln100$ nats. Il est donc imprudent de comparer directement des entropies différentielles calculées dans des unités différentes.

**Uniforme.** Pour $X\sim\operatorname{Uniforme}(a,b)$,
\[
h(X)=\log(b-a).
\]
Sur un intervalle de longueur $0{,}5$, $h=\ln(0{,}5)\approx-0{,}6931$ nat. Une entropie négative n'est pas une probabilité négative; elle reflète une densité supérieure à 1 dans l'unité choisie.

**Gaussienne.** Pour $X\sim\mathcal N(\mu,\sigma^2)$,
\[
h(X)=\frac12\log(2\pi e\sigma^2).
\]
À écart-type $\sigma=0{,}5$, $h=\tfrac12\ln(2\pi e\times0{,}25)\approx0{,}7258$ nat. La formule varie avec $\sigma$ et l'unité; la moyenne $\mu$ n'y intervient pas.

La divergence KL et l'information mutuelle restent des comparaisons entre distributions et ne subissent pas le même changement d'unité lorsque les variables sont transformées bijectivement de façon cohérente. L'identité $I(X;Y)=h(X)-h(X\mid Y)$ n'est sûre que lorsque les entropies différentielles qui y figurent sont bien définies et finies; la définition par KL est plus fondamentale.

## VI. Figure de synthèse

```mermaid
flowchart TD
  P[Distribution vraie p] -->|surprise moyenne| H[Entropie H(p)]
  P --> CE[Entropie croisée H(p,q)]
  Q[Modèle q] --> CE
  CE --> KL[H(p,q) = H(p) + D_KL(p || q)]
  J[Distribution jointe p_XY] --> MI[I(X;Y) = D_KL(p_XY || p_X p_Y)]
  M[Produit des marginales p_X p_Y] --> MI
  X[Information X] --> Y[Observation Y]
  Y --> Z[Traitement Z]
  X -. chaîne de Markov .-> Z
  Y --> DPI[I(X;Z) ≤ I(X;Y)]
```

L'entropie décrit une loi seule, l'entropie croisée compare une cible et un modèle, KL mesure leur divergence dans un ordre spécifié, et l'information mutuelle compare une loi jointe au produit de ses marginales. Les liens ne rendent pas ces notions interchangeables.

## VII. Liens prudents avec le machine learning

- **Classification.** Minimiser la cross-entropie empirique ajuste des probabilités qui donnent une forte masse aux classes observées. Une perte faible n'assure pas à elle seule une bonne calibration, une bonne représentation des classes rares ou une performance hors distribution.
- **Modèles de langage.** La NLL par token est une estimation de surprise sous le modèle évalué. Bits/token et perplexité dépendent du jeu de données et de la tokenisation; l'écart de perplexité n'est pas une mesure universelle de qualité de génération.
- **Compression.** Les probabilités de modèle peuvent guider des codes courts; des probabilités mal calibrées rendent des messages surprenants coûteux à coder. La limite entropique concerne une moyenne et un protocole de codage, pas la qualité sémantique.
- **Information mutuelle.** Elle peut détecter une dépendance statistique ou servir d'objectif de représentation. Une association élevée n'est pas une preuve de causalité, d'utilité prédictive ou de robustesse.
- **Mesure empirique.** Sur un échantillon fini, une estimation plug-in de l'entropie discrète peut être biaisée vers le bas; les petits effectifs, grandes cardinalités et probabilités rares demandent prudence, correction ou régularisation. Une estimation de MI subit aussi une erreur statistique et dépend de la méthode d'estimation.

## VIII. Bloc NumPy/SciPy reproductible

Le bloc vérifie l'entropie, l'entropie croisée, KL, l'information mutuelle d'un canal binaire et les entropies différentielles de l'uniforme et de la gaussienne. Les formules continues sont calculées directement avec NumPy; SciPy calcule l'entropie discrète et la KL.

```python
import numpy as np
from scipy.stats import entropy

# Entropie discrète : base 2 en bits, base e par défaut en nats.
p = np.array([0.5, 0.25, 0.25])
H_bits = entropy(p, base=2)
H_nats = entropy(p)
np.testing.assert_allclose(H_bits, 1.5)
np.testing.assert_allclose(H_nats, 1.5 * np.log(2))

# Cross-entropy = H(p) + KL(p || q).
p = np.array([0.75, 0.25])
q = np.array([0.5, 0.5])
H_p = entropy(p, base=2)
cross_entropy = -np.sum(p * np.log2(q))
kl_pq = entropy(p, q, base=2)
np.testing.assert_allclose(H_p, 0.8112781244591328)
np.testing.assert_allclose(cross_entropy, 1.0)
np.testing.assert_allclose(kl_pq, 0.1887218755408672)
np.testing.assert_allclose(cross_entropy, H_p + kl_pq)
assert kl_pq >= 0.0

# Canal binaire symétrique : X uniforme, probabilité d'erreur 0.1.
pxy = np.array([[0.45, 0.05], [0.05, 0.45]])
px = pxy.sum(axis=1)
py = pxy.sum(axis=0)
ratio = pxy / (px[:, None] * py[None, :])
mutual_information = np.sum(pxy * np.log2(ratio))
np.testing.assert_allclose(mutual_information, 0.5310044064107189)

# Deuxième canal binaire de probabilité d'erreur 0.2 : erreur totale 0.26.
error_total = 0.1 * (1.0 - 0.2) + 0.9 * 0.2
binary_entropy = entropy([1.0 - error_total, error_total], base=2)
mi_after_processing = 1.0 - binary_entropy
np.testing.assert_allclose(error_total, 0.26)
np.testing.assert_allclose(mi_after_processing, 0.1732536275073822)
assert mi_after_processing <= mutual_information

# Entropie différentielle en nats.
h_uniform = np.log(0.5)
h_gaussian = 0.5 * np.log(2.0 * np.pi * np.e * 0.5**2)
np.testing.assert_allclose(h_uniform, -0.6931471805599453)
np.testing.assert_allclose(h_gaussian, 0.7257913526447274)

print("Toutes les assertions d'information passent.")
```

## IX. Erreurs fréquentes

1. **Confondre entropie, cross-entropie et KL.** $H(p)$ concerne une seule loi; $H(p,q)$ évalue $q$ sous $p$; $D_{KL}(p\|q)=H(p,q)-H(p)$.
2. **Oublier la base du logarithme.** Passer des bits aux nats multiplie par $\ln2$; les valeurs et unités doivent être annoncées.
3. **Évaluer un terme $0\log0$ comme une erreur.** Par continuité, un événement de probabilité nulle contribue zéro à son entropie; en revanche $p>0,q=0$ rend KL infinie.
4. **Inverser les arguments de KL.** $D(p\|q)$ et $D(q\|p)$ ne sont généralement pas égales et peuvent différer par une infinité.
5. **Appeler KL une distance.** Elle n'est ni symétrique ni soumise à l'inégalité triangulaire.
6. **Prendre une entropie différentielle négative pour une impossibilité.** $h(X)$ n'est pas une probabilité; elle dépend des unités et peut être négative.
7. **Appliquer $H(X)-H(X\mid Y)$ sans contrôler les valeurs.** Pour des variables continues, cette différence exige des entropies différentielles finies; la définition MI par KL est plus générale.
8. **Interpréter MI comme causalité.** L'information mutuelle est symétrique et dépend de la loi observée; elle ne donne pas le sens causal.
9. **Comparer des bits/token entre tokenisations différentes.** Les unités de compte et les alphabets changent; un classement direct peut être trompeur.
10. **Croire qu'une faible cross-entropie garantit la calibration.** La moyenne peut masquer les groupes mal calibrés, la rareté des classes ou un décalage entre les données évaluées et déployées.

## X. Exercices progressifs et corrigés

### Exercice 1 — Entropie d'une loi à trois issues

Calculer l'entropie en bits de $p=(1/2,1/4,1/4)$ et vérifier qu'elle est inférieure à $\log_2 3$.

**Correction.** $H=1/2+1=1{,}5$ bits. Comme $\log_2 3\approx1{,}585$, la borne est respectée; l'égalité ne vaut que pour la loi uniforme.

### Exercice 2 — Entropie conditionnelle et chaîne

Soit $X$ uniforme sur $\{0,1\}$ et $Y=X$ retourné avec probabilité $0{,}1$, indépendamment de $X$. Calculer $H(X\mid Y)$, $I(X;Y)$ et $H(X,Y)$.

**Correction.** La loi conditionnelle a erreur $0{,}1$, donc $H(X\mid Y)=h_2(0{,}1)\approx0{,}4690$ bit. $I(X;Y)=H(X)-H(X\mid Y)=0{,}5310$ bit. La sortie $Y$ est uniforme et $H(X,Y)=H(Y)+H(X\mid Y)=1{,}4690$ bits.

### Exercice 3 — Cross-entropie et KL

Pour $p=(0{,}8,0{,}2)$ et $q=(0{,}5,0{,}5)$, calculer $H(p)$, $H(p,q)$ et $D(p\|q)$ en bits.

**Correction.** $H(p)=h_2(0{,}2)\approx0{,}7219$ bit. Comme $q$ est uniforme, $H(p,q)=1$ bit. Donc $D(p\|q)=1-0{,}7219\approx0{,}2781$ bit.

### Exercice 4 — Support de KL

Soit $p=(0{,}1,0{,}9)$ et $q=(1,0)$. Quelle est $D(p\|q)$?

**Correction.** La deuxième issue a une probabilité positive sous $p$ mais une probabilité nulle sous $q$. Donc $D(p\|q)=+\infty$.

### Exercice 5 — Non-négativité

Indiquer pourquoi une divergence KL ne peut pas être négative et quand elle vaut zéro.

**Correction.** Avec $q(x)>0$ sur le support de $p$, Jensen appliqué à la fonction convexe $u\mapsto u\ln u$ donne $D(p\|q)=\sum_xq(x)\phi(p(x)/q(x))\ge\phi(1)=0$. Par stricte convexité, égalité exige $p=q$; si le support de $q$ exclut un événement de masse positive sous $p$, la divergence est infinie.

### Exercice 6 — Information mutuelle et indépendance

$X$ prend deux valeurs avec probabilité $1/2$ chacune et $Y$ est un tirage indépendant de même loi. Quelle est $I(X;Y)$?

**Correction.** La loi jointe factorise en $p_Xp_Y$, donc la divergence KL correspondante est nulle : $I(X;Y)=0$. L'indépendance est une propriété de la loi jointe, pas une affirmation de non-causalité.

### Exercice 7 — Traitement des données

Sous $X\to Y\to Z$ markovien, peut-on avoir $I(X;Z)>I(X;Y)$? Justifier.

**Correction.** Non. Par règle de chaîne, $I(X;Y,Z)=I(X;Y)$ car $I(X;Z\mid Y)=0$, mais aussi $I(X;Y,Z)=I(X;Z)+I(X;Y\mid Z)\ge I(X;Z)$. Donc $I(X;Z)\le I(X;Y)$.

### Exercice 8 — Entropie différentielle et changement d'unité

Une variable uniforme est exprimée en mètres sur un intervalle de longueur $0{,}5$ m. Donner son entropie différentielle en nats, puis après conversion en centimètres.

**Correction.** En mètres, $h=\ln(0{,}5)\approx-0{,}6931$ nat. La conversion multiplie par 100, donc l'entropie devient $h+\ln100=\ln50\approx3{,}9120$ nats. La variation d'unité explique le changement; il ne s'agit pas d'une augmentation d'incertitude physique.

### Exercice 9 — Gaussienne

Quelle est l'entropie différentielle en nats de $\mathcal N(0,1)$?

**Correction.** $h=\frac12\ln(2\pi e)\approx1{,}41894$ nat. Si l'écart-type devient $\sigma$, ajouter $\ln\sigma$ à cette valeur, ce qui équivaut à $\frac12\ln(2\pi e\sigma^2)$.

### Exercice 10 — Perplexité

Une NLL moyenne vaut 1,2 nat/token. Donner la perplexité dans la même convention.

**Correction.** En nats, la perplexité est $e^{1{,}2}\approx3{,}3201$. La conversion en bits est $1{,}2/\ln2\approx1{,}7312$ bits/token, et $2^{1{,}7312}$ donne la même valeur à l'arrondi près.

## XI. Périmètre et limites

Le chapitre couvre l'entropie discrète, sa règle de chaîne, l'entropie croisée, KL, l'information mutuelle, l'inégalité de traitement des données et quelques entropies différentielles. Il ne traite pas la capacité complète des canaux, les codes optimaux en détail, l'entropie des processus stationnaires, la théorie débit-distorsion, les estimateurs avancés d'entropie/MI ni les raffinements mesure-théoriques pour des alphabets arbitraires.

Une entropie ou une MI estimée sur un échantillon fini a une incertitude et peut être biaisée. Des probabilités prédites nulles, des supports mal alignés et les choix de lissage changent les résultats. En continu, l'entropie différentielle varie avec une transformation d'échelle; KL et MI nécessitent des hypothèses d'absolue continuité ou sont infinies. Enfin, les mesures d'information décrivent des lois, pas des mécanismes causaux, une qualité sémantique, une calibration ou une robustesse hors distribution.

## Sources consultées et liens vérifiés

Les ressources suivantes ont été consultées le 27 décembre 2026; les pages et PDF listés ont répondu HTTP GET 200. Les chapitres MIT 6.441 ont été lus pour les définitions de l'entropie, la convention des unités, KL et sa non-négativité, l'information mutuelle, la règle de chaîne et le traitement des données. SciPy documente le calcul des entropies et divergences utilisé dans le bloc. Les exemples et démonstrations de ce chapitre sont rédigés ici.

| Référence | URL | Utilisation et portée |
|---|---|---|
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 1: “Information measures: Entropy and divergence” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/2243edffb30f57181ed97dcb77691580_MIT6_441S16_chapter_1.pdf | Entropie, unités, KL, supports, entropie différentielle |
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 2: “Information measures: Mutual information” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/184197ca5d5418da2415d37e929860b9_MIT6_441S16_chapter_2.pdf | Information mutuelle, indépendance, règles de chaîne et inégalité de traitement des données |
| SciPy, `scipy.stats.entropy` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.entropy.html | Entropie de Shannon, KL discrète et paramètre de base logarithmique |
| Goodfellow, Bengio et Courville, *Deep Learning* (2016), chapitre 5 | https://www.deeplearningbook.org/contents/ml.html | NLL/cross-entropie en apprentissage et précautions d'interprétation |

## Vérification interne

Le bloc NumPy/SciPy passe. Les valeurs d’entropie, KL, information mutuelle, bits/nats et entropies différentielles ainsi que les dix corrigés ont été vérifiés. La revue indépendante confirme les supports, les preuves de non-négativité et de traitement des données, et les quatre références sans demander de correction. Rapport : `reviews/entropie-et-theorie-de-l-information-review.md`.
