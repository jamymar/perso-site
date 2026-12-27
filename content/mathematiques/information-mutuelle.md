---
id: math-mutual-information
subject: "01 — Mathématiques appliquées à l'IA"
title: "Information mutuelle"
duration: "4 h (cours, dérivations et exercices)"
prerequisites:
  - "Entropie et divergence de Kullback–Leibler"
  - "Probabilités conditionnelles et chaîne de Markov"
objectives:
  - "Définir l'information mutuelle comme divergence entre une loi jointe et le produit de ses marginales."
  - "Utiliser les équivalences d'entropie et les règles de chaîne sous leurs hypothèses."
  - "Calculer la MI d'un canal binaire et d'une gaussienne bivariée non dégénérée."
  - "Interpréter avec prudence le traitement des données et la borne contrastive InfoNCE."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Information mutuelle

> **Idée centrale.** L'information mutuelle mesure à quel point la loi jointe de deux variables diffère de la loi que l'on aurait si elles étaient indépendantes tout en gardant les mêmes marginales. Elle est définie par une divergence KL; les formules en différences d'entropie sont des conséquences valables lorsque les quantités sont bien définies. Elle décrit une dépendance probabiliste, pas une relation causale.

## I. Définition par la loi jointe

Soient $X$ et $Y$ deux variables aléatoires de lois marginales $P_X,P_Y$ et loi jointe $P_{XY}$. Leur information mutuelle est
\[
\boxed{I(X;Y)=D_{\mathrm{KL}}(P_{XY}\|P_X\otimes P_Y)}.
\]
Le premier argument est la vraie loi jointe; le second est le produit des marginales, qui correspondrait à l'indépendance. La KL peut être définie comme une valeur étendue $[0,+\infty]$. Si $P_{XY}$ n'est pas absolument continue par rapport à $P_X\otimes P_Y$, alors $I(X;Y)=+\infty$.

Pour des variables discrètes,
\[
I(X;Y)=\sum_{x,y:p(x,y)>0}p(x,y)
\log\frac{p(x,y)}{p_X(x)p_Y(y)}.
\]
Pour des variables continues ayant une densité jointe $f_{XY}$ et des marginales $f_X,f_Y$,
\[
I(X;Y)=\int f_{XY}(x,y)\log\frac{f_{XY}(x,y)}{f_X(x)f_Y(y)}\,dx\,dy,
\]
si l'intégrale est définie; la définition par KL reste première lorsque des densités ordinaires ne suffisent pas. Une transformation bijective mesurable appliquée à $X$ ou $Y$ conserve la MI, tandis qu'une transformation non injective peut en perdre.

Comme KL est non négative,
\[
I(X;Y)\ge0,
\qquad I(X;Y)=0\iff P_{XY}=P_X\otimes P_Y,
\]
soit l'indépendance, dans le cadre standard de lois et divergences bien définies. Si $X$ et $Y$ ont une relation déterministe continue, par exemple $Y=X$ avec $X$ non dégénérée et continue, la loi jointe est concentrée sur la diagonale tandis que le produit des marginales lui donne une masse nulle; la MI est alors infinie. Une formule formelle $h(X)+h(Y)-h(X,Y)$ ne doit pas servir à soustraire des entropies infinies.

## II. Équivalences avec les entropies

Pour des variables discrètes d'entropies finies, la règle de chaîne de l'entropie donne
\[
\boxed{I(X;Y)=H(X)-H(X\mid Y)
=H(Y)-H(Y\mid X)
=H(X)+H(Y)-H(X,Y)}.
\]
La première différence exprime la réduction moyenne d'incertitude sur $X$ après observation de $Y$. Par symétrie de la définition KL, l'échange de $X,Y$ ne change pas $I(X;Y)$.

Si $X$ est discret de $H(X)<\infty$ et $Y$ est continu ou mixte, une version $I(X;Y)=H(X)-H(X\mid Y)$ reste valable lorsque l'entropie conditionnelle est définie. Pour deux variables continues, on écrit parfois
\[
I(X;Y)=h(X)+h(Y)-h(X,Y)=h(X)-h(X\mid Y),
\]
mais seulement si les entropies différentielles concernées existent et sont finies. L'entropie différentielle dépend des unités; leur combinaison dans cette identité s'annule pour des changements d'échelle séparés, mais la définition de MI par KL évite des expressions indéfinies du type $+\infty-\infty$.

**Lecture probabiliste.** $I(X;Y)$ est une moyenne du log-rapport entre la loi conditionnelle et la marginale :
\[
I(X;Y)=\mathbb E_{(X,Y)\sim P_{XY}}
\left[\log\frac{dP_{Y\mid X}}{dP_Y}(Y)\right]
\]
lorsque les dérivées et intégrales sont définies. Une réalisation où $Y$ devient plus plausible après avoir vu $X$ contribue une surprise relative positive; une réalisation moins plausible peut contribuer négativement, mais la moyenne totale reste non négative.

## III. Exemple : canal binaire symétrique

Soit $X\sim\operatorname{Bernoulli}(1/2)$. Le canal produit $Y=X$ avec probabilité $1-\varepsilon$ et $Y=1-X$ avec probabilité $\varepsilon$, indépendamment de $X$. Les marginales de $X$ et $Y$ sont uniformes, donc $H(X)=H(Y)=1$ bit. Sachant $Y$, l'incertitude sur $X$ est l'entropie binaire
\[
h_2(\varepsilon)=-\varepsilon\log_2\varepsilon-(1-\varepsilon)\log_2(1-\varepsilon).
\]
Ainsi
\[
I(X;Y)=1-h_2(\varepsilon).
\]
Pour $\varepsilon=0{,}1$, $h_2(0{,}1)\approx0{,}4690$ bit et $I(X;Y)\approx0{,}5310$ bit. Si $\varepsilon=0$, $Y$ révèle entièrement $X$ et la MI vaut 1 bit; si $\varepsilon=1/2$, les sorties ne donnent aucune information et elle vaut zéro.

La MI mesure ici une dépendance statistique entre l'entrée et la sortie du canal. Le paramètre $\varepsilon$ décrit le mécanisme de bruit supposé; sa valeur ne se déduit pas de la seule formule sans observations ou hypothèse supplémentaire.

## IV. Information mutuelle conditionnelle

Pour une variable supplémentaire $Z$, l'information mutuelle conditionnelle est
\[
I(X;Y\mid Z)=\mathbb E_{Z}\left[
D_{\mathrm{KL}}(P_{XY\mid Z}\|P_{X\mid Z}\otimes P_{Y\mid Z})
\right]\ge0.
\]
La moyenne porte sur les valeurs de $Z$ selon sa loi. Elle vaut zéro si et seulement si $X$ et $Y$ sont conditionnellement indépendantes sachant $Z$, c'est-à-dire si leur loi jointe conditionnelle factorise presque sûrement. Pour des variables discrètes d'entropies finies,
\[
I(X;Y\mid Z)=H(X\mid Z)-H(X\mid Y,Z).
\]

Les règles de chaîne sont
\[
\boxed{I(X;Y,Z)=I(X;Y)+I(X;Z\mid Y)
=I(X;Z)+I(X;Y\mid Z)}
\]
et, pour un vecteur de variables discrètes à quantités finies,
\[
I(X_1,\ldots,X_n;Y)=\sum_{i=1}^{n}I(X_i;Y\mid X_1,\ldots,X_{i-1}).
\]
La première identité se démontre en écrivant les densités jointes comme produit marginal-conditionnel puis en séparant les log-rapports; la seconde suit par itération.

### Exemple de synergie par XOR

Soient $X,Y$ deux bits indépendants et uniformes, et $Z=X\oplus Y$ (XOR). La paire $(X,Z)$ est uniforme sur les quatre couples, donc $I(X;Z)=0$. Pourtant, si $Y$ est connu, $Z$ détermine $X$ : $I(X;Z\mid Y)=1$ bit. Cette situation montre que l'information conditionnelle n'est pas une simple répétition de la MI marginale; une variable peut révéler une relation qui n'existe pas dans les marginales prises seules.

## V. Cas gaussien bivarié

Supposons que $(X,Y)$ soit un vecteur gaussien centré de covariance
\[
\Sigma=\begin{bmatrix}
\sigma_X^2 & \rho\sigma_X\sigma_Y\\
\rho\sigma_X\sigma_Y & \sigma_Y^2
\end{bmatrix},
\qquad \sigma_X^2>0,\ \sigma_Y^2>0,\ |\rho|<1.
\]
La condition $|\rho|<1$ garantit $\det\Sigma=\sigma_X^2\sigma_Y^2(1-\rho^2)>0$ et une densité jointe non singulière. Pour une gaussienne d'entropie différentielle $h(\mathcal N(0,\Sigma))=\frac12\ln((2\pi e)^d\det\Sigma)$ en nats, les marges ont variances $\sigma_X^2,\sigma_Y^2$. En substituant dans $I=h(X)+h(Y)-h(X,Y)$,
\[
\begin{aligned}
I(X;Y)
&=\frac12\ln(2\pi e\sigma_X^2)
+\frac12\ln(2\pi e\sigma_Y^2)
-\frac12\ln((2\pi e)^2\det\Sigma)\\
&=\frac12\ln\frac{\sigma_X^2\sigma_Y^2}{\det\Sigma}
=\boxed{-\frac12\ln(1-\rho^2)}\quad\text{nats}.
\end{aligned}
\]
En bits, diviser par $\ln2$. La formule dépend uniquement de la corrélation pour cette famille gaussienne. Hors gaussiennes, une corrélation donnée ne détermine pas en général la MI.

**Exemple chiffré.** Pour $\rho=0{,}6$, $I=-\frac12\ln(0{,}64)\approx0{,}2231$ nat, soit $0{,}3219$ bit. Le signe de $\rho$ ne change pas la MI : la valeur absolue de la corrélation compte ici.

Quand $|\rho|=1$ et les variances sont non nulles, la covariance est singulière et l'une des variables est une fonction affine de l'autre presque sûrement. La loi jointe est concentrée sur une droite; la formule par densités ordinaires n'est plus applicable, et la MI est infinie dans ce cas non dégénéré. Si une variable est constante, elle ne porte au contraire aucune information sur l'autre; l'hypothèse $\sigma_X^2,\sigma_Y^2>0$ est donc essentielle.

## VI. Inégalité de traitement des données

Si $X\to R\to Y$ est une chaîne de Markov, c'est-à-dire si $X$ et $Y$ sont conditionnellement indépendantes sachant la représentation $R$, alors
\[
I(X;Y)\le I(X;R).
\]
En effet,
\[
I(X;R,Y)=I(X;R)+I(X;Y\mid R)=I(X;R),
\]
et aussi $I(X;R,Y)=I(X;Y)+I(X;R\mid Y)\ge I(X;Y)$. Pour une représentation déterministe $R=f(X)$, la chaîne à utiliser pour comparer l'information sur la cible est $Y\to X\to R$ : sachant $X$, $R$ ne dépend plus de $Y$. Le traitement des données donne donc $I(Y;R)\le I(Y;X)$, ou, par symétrie, $I(R;Y)\le I(X;Y)$. Cette chaîne est différente de $X\to R\to Y$, qui exige l'hypothèse supplémentaire que $Y$ dépend de $X$ seulement à travers $R$.

Cette borne ne dit pas que la représentation est inutile : elle peut retirer des détails non pertinents, réduire le coût de calcul et faciliter la tâche aval. Elle dit seulement qu'une transformation déterministe ne crée pas de MI avec la variable d'origine, sous le joint considéré. Les objectifs d'apprentissage et les critères de performance aval ne se réduisent pas à maximiser une MI brute.

## VII. Représentations et InfoNCE : une borne sous un protocole

Les méthodes contrastives apprennent souvent deux représentations de vues positives d'une même source et utilisent des paires négatives pour distinguer une correspondance correcte. Une forme courante d'InfoNCE, avec $N$ candidats, est
\[
\mathcal L_N=-\mathbb E\left[
\log\frac{\exp\!\left(s(x,y^+)/\tau\right)}
{\exp\!\left(s(x,y^+)/\tau\right)+\sum_{j=1}^{N-1}\exp\!\left(s(x,y_j^-)/\tau\right)}
\right],
\]
où $s$ est une fonction de score, $\tau>0$ une température, $(x,y^+)\sim P_{XY}$ un positif joint et les $y_j^-\overset{IID}{\sim}P_Y$ des négatifs tirés de la marginale indépendamment du couple positif et les uns des autres. Le candidat positif est choisi uniformément parmi les $N$ positions dans la formulation de classification.

Sous ce schéma de tirage et les hypothèses associées, la borne InfoNCE est
\[
\boxed{I(X;Y)\ge \log N-\mathcal L_N}.
\]
Les logarithmes naturels donnent des nats; en base 2, la borne est $\log_2N-\mathcal L_N$ en bits. Le score optimal de la classification contrastive est lié au rapport de densités $p(y\mid x)/p_Y(y)$. La borne se resserre en principe avec davantage de négatifs, mais elle ne peut dépasser $\log N$ puisque $\mathcal L_N\ge0$.

**Exemple de lecture.** Si $N=32$ candidats et que la perte moyenne vaut 2 nats, la borne numérique est $\ln32-2\approx1{,}4657$ nat. Ce n'est pas une estimation exacte de la MI : c'est une borne dépendante du nombre de candidats, du score et du protocole de négatifs.

En pratique, les négatifs dans un minibatch ne sont pas toujours des tirages indépendants exacts de $P_Y$; des exemples sémantiquement voisins peuvent être de faux négatifs; les vues positives définissent elles-mêmes ce que l'objectif encourage à conserver. InfoNCE peut fournir un objectif d'apprentissage utile sans démontrer que l'information apprise est causale, sémantiquement pertinente pour toutes les tâches, ni que la borne numérique est serrée.

## VIII. Figure de synthèse

```mermaid
flowchart LR
  XY[Loi jointe P_XY] --> KL[KL jointe vers produit]
  PX[Marginale P_X] --> PROD[Produit P_X × P_Y]
  PY[Marginale P_Y] --> PROD
  PROD --> KL
  KL --> MI[MI = I(X;Y)]
  MI --> H[H(X) − H(X | Y), si entropies finies]
  X[Information X] --> R[Représentation R]
  R --> Y[Vue/cible Y]
  R --> NCE[InfoNCE : borne ln N − L_N sous tirages spécifiés]
  NCE --> MI2[MI des variables encodées, sous le modèle de paires]
```

La définition par KL est le point commun. La différence d'entropies est une reformulation sous conditions; InfoNCE est une borne d'apprentissage construite avec un protocole positif/négatif.

## IX. Erreurs fréquentes

1. **Confondre MI et corrélation.** Une MI nulle équivaut à l'indépendance, alors qu'une covariance nulle n'exclut qu'une association linéaire en général; corrélation et MI ne sont pas interchangeables.
2. **Interpréter la MI comme causale ou directionnelle.** $I(X;Y)=I(Y;X)$; une cause commune, une sélection ou une fuite de données peut produire une dépendance.
3. **Soustraire des entropies différentielles infinies.** Pour des variables continues, utiliser la définition KL ou vérifier la finitude avant d'écrire $h(X)-h(X\mid Y)$.
4. **Oublier les supports continus singuliers.** Une relation déterministe entre variables continues peut donner une loi jointe sans densité ambiante et une MI infinie.
5. **Dire que conditionner réduit toujours une entropie différentielle.** L'assertion discrète $H(X\mid Y)\le H(X)$ est simple; pour les entropies différentielles, finitude et versions conditionnelles sont nécessaires.
6. **Confondre MI et information conditionnelle.** Une relation peut apparaître seulement après conditionnement, comme dans l'exemple XOR.
7. **Lire InfoNCE comme MI exacte.** C'est une borne sous un schéma de négatifs précis, plafonnée par $\log N$.
8. **Supposer que plus de négatifs est toujours meilleur en pratique.** La borne théorique dépend de tirages adéquats; les faux négatifs et les contraintes de calcul modifient l'objectif.
9. **Assimiler une représentation à une compression sans perte.** Le traitement des données borne l'information mutuelle, mais une représentation peut volontairement éliminer des détails.
10. **Comparer des MI empiriques sans tenir compte de l'estimation.** La dimension, le petit échantillon, la discrétisation et le biais de l'estimateur peuvent dominer le signal.

## X. Exercices progressifs et corrigés

### Exercice 1 — Canal binaire

Pour un bit uniforme transmis par un canal binaire symétrique de taux d'erreur $\varepsilon=0{,}1$, calculer $I(X;Y)$ en bits.

**Correction.** $I=H(X)-H(X\mid Y)=1-h_2(0{,}1)\approx1-0{,}4690=0{,}5310$ bit.

### Exercice 2 — Cas gaussien

Pour un vecteur gaussien bivarié non dégénéré de corrélation $\rho=0{,}5$, calculer la MI en nats.

**Correction.** $I=-\frac12\ln(1-0{,}25)=-\frac12\ln0{,}75\approx0{,}1438$ nat.

### Exercice 3 — Équivalence avec indépendance

Montrer à partir de la définition KL que $I(X;Y)=0$ implique l'indépendance, sous les conditions usuelles de finitude/mesures.

**Correction.** $I=D(P_{XY}\|P_X\otimes P_Y)$. KL est nulle si et seulement si ses deux arguments sont la même mesure. Donc $P_{XY}=P_X\otimes P_Y$, définition de l'indépendance.

### Exercice 4 — Information conditionnelle

Soient $X,Y$ des bits indépendants uniformes et $Z=X\oplus Y$. Calculer $I(X;Z)$ puis $I(X;Z\mid Y)$.

**Correction.** Marginalement, $X,Z$ sont indépendants, donc $I(X;Z)=0$. Conditionnellement à $Y$, $Z$ détermine $X$, donc $H(X\mid Y)=1$ et $H(X\mid Z,Y)=0$; ainsi $I(X;Z\mid Y)=1$ bit.

### Exercice 5 — Règle de chaîne

Écrire $I(X;Y,Z)$ de deux manières et identifier les termes non négatifs qui en résultent.

**Correction.** $I(X;Y,Z)=I(X;Y)+I(X;Z\mid Y)=I(X;Z)+I(X;Y\mid Z)$. Les MI conditionnelles sont non négatives parce qu'elles sont des moyennes de KL. En chaîne de Markov $X\to Y\to Z$, $I(X;Z\mid Y)=0$ et donc $I(X;Z)\le I(X;Y)$.

### Exercice 6 — Relation déterministe continue

Si $X$ est continue non dégénérée et $Y=X$, la loi jointe possède-t-elle une densité ordinaire sur $\mathbb R^2$ par rapport au produit des marginales? Que vaut la MI?

**Correction.** Non : la loi jointe est portée par la diagonale $y=x$, de mesure nulle sous $P_X\otimes P_Y$. Elle n'est pas absolument continue par rapport au produit; $I(X;Y)=+\infty$.

### Exercice 7 — Borne InfoNCE

Avec $N=16$ candidats et une perte InfoNCE de 1,5 nat, quelle borne inférieure obtient-on? Quelle est sa borne maximale possible avec ce nombre de candidats?

**Correction.** $I\ge\ln16-1{,}5\approx2{,}7726-1{,}5=1{,}2726$ nat. Puisque la perte est non négative, la borne $\ln16-\mathcal L_N$ ne peut dépasser $\ln16\approx2{,}7726$ nats.

### Exercice 8 — Traitement des données

Une représentation est une fonction déterministe $R=f(X)$. Quelle inégalité relie $I(R;Y)$ et $I(X;Y)$?

**Correction.** Comme $R=f(X)$, $Y\to X\to R$ est une chaîne de Markov. L'inégalité de traitement des données donne $I(Y;R)\le I(Y;X)$. Par symétrie de la MI, $I(R;Y)\le I(X;Y)$.

### Exercice 9 — Symétrie et causalité

Si $I(X;Y)>0$, peut-on conclure que $X$ cause $Y$?

**Correction.** Non. MI mesure une dépendance symétrique; elle n'identifie ni la direction causale, ni un mécanisme. Une cause commune ou un biais de sélection peut produire une MI positive.

## XI. Bloc NumPy/SciPy reproductible

Le bloc vérifie l'information d'un canal binaire, la formule gaussienne, un exemple XOR avec MI marginale nulle et MI conditionnelle positive, ainsi que l'inégalité de traitement sur une chaîne de deux canaux binaires.

```python
import numpy as np
from scipy.stats import entropy

def mutual_information_from_joint(joint, base=2):
    joint = np.asarray(joint, dtype=float)
    px = joint.sum(axis=1)
    py = joint.sum(axis=0)
    product = px[:, None] * py[None, :]
    mask = joint > 0
    return np.sum(joint[mask] * np.log(joint[mask] / product[mask])) / np.log(base)

# Canal binaire symétrique avec taux d'erreur 0.1.
error = 0.1
mi_bsc = 1.0 - entropy([1.0 - error, error], base=2)
np.testing.assert_allclose(mi_bsc, 0.5310044064107188)

# Gaussienne bivariée non dégénérée : rho=0.6.
rho = 0.6
mi_gaussian_nats = -0.5 * np.log1p(-(rho ** 2))
mi_gaussian_bits = mi_gaussian_nats / np.log(2.0)
np.testing.assert_allclose(mi_gaussian_nats, 0.2231435513142097)
np.testing.assert_allclose(mi_gaussian_bits, 0.32192809488736235)

# XOR : X,Y indépendants uniformes, Z=X xor Y.
xyz = np.zeros((2, 2, 2), dtype=float)
for x in (0, 1):
    for y in (0, 1):
        xyz[x, y, x ^ y] = 0.25
pxz = xyz.sum(axis=1)
py = xyz.sum(axis=(0, 2))
mi_xz = mutual_information_from_joint(pxz, base=2)
mi_xz_given_y = sum(
    py[y] * mutual_information_from_joint(xyz[:, y, :] / py[y], base=2)
    for y in (0, 1)
)
np.testing.assert_allclose(mi_xz, 0.0, atol=1e-14)
np.testing.assert_allclose(mi_xz_given_y, 1.0)

# Traitement des données : deux canaux binaires successifs, erreurs 0.1 puis 0.2.
error_total = error * (1.0 - 0.2) + (1.0 - error) * 0.2
mi_after = 1.0 - entropy([1.0 - error_total, error_total], base=2)
np.testing.assert_allclose(error_total, 0.26)
assert mi_after <= mi_bsc
np.testing.assert_allclose(mi_after, 0.17325362750738216)

print("Toutes les assertions d'information mutuelle passent.")
```

## XII. Périmètre et limites

Le chapitre traite la MI discrète et continue par KL, les formules conditionnelles, la gaussienne bivariée, le traitement des données et une version contrastive d'InfoNCE. Il ne couvre pas la capacité des canaux, les estimations de MI à grande dimension, les bornes variatonnelles alternatives, les processus temporels, les taux de convergence ni les garanties de généralisation des représentations contrastives.

La MI peut être infinie pour des lois jointes singulières; les différences d'entropies nécessitent des hypothèses supplémentaires. Les estimations empiriques dépendent du nombre d'observations, du support, des choix de discrétisation ou de l'estimateur. InfoNCE est une borne seulement sous un protocole de paires et de négatifs; un entraînement pratique peut s'en écarter. Une forte MI n'implique ni causalité, ni utilité pour chaque tâche, ni invariance souhaitée, ni calibration.

## Sources consultées et liens vérifiés

Les ressources suivantes ont été consultées le 27 décembre 2026 et leurs URL/PDF ont répondu HTTP GET 200. Le chapitre MIT 6.441 a servi pour la définition MI comme KL, les équivalences d'entropie, l'information conditionnelle, les règles de chaîne et le traitement des données. L'article CPC original a été lu pour le schéma positif/négatifs et la borne InfoNCE. SciPy documente les calculs d'entropie utilisés dans le bloc; les dérivations gaussiennes et exemples sont développés ici.

| Référence | URL | Utilisation et portée |
|---|---|---|
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 2: “Information measures: Mutual information” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/184197ca5d5418da2415d37e929860b9_MIT6_441S16_chapter_2.pdf | Définition de MI/KL, indépendance conditionnelle, règles de chaîne et inégalité de traitement des données |
| van den Oord, A., Li, Y. et Vinyals, O. (2018), “Representation Learning with Contrastive Predictive Coding” | https://arxiv.org/abs/1807.03748 | Objectif InfoNCE, négatifs tirés de la marginale et borne logarithme du nombre de candidats moins la perte |
| SciPy, `scipy.stats.entropy` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.entropy.html | Calcul de l'entropie discrète et base des logarithmes dans les assertions |

## Vérification interne

Le bloc NumPy/SciPy passe. Les calculs BSC, gaussien, XOR, traitement des données et InfoNCE ont été vérifiés avec les hypothèses de négatifs explicites. La revue indépendante confirme les cas singuliers, règles de chaîne, neuf corrigés et trois références sans demander de correction. Rapport : `reviews/information-mutuelle-review.md`.
