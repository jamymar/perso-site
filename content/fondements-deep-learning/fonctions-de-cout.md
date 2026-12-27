---
id: deep-learning-cost-functions
title: "Fonctions de coût"
duration: "4 h (dérivations, choix statistiques et exercices)"
prerequisites:
  - "Régression et classification supervisées"
  - "Probabilités de base et dérivation par chaîne"
  - "Logits, sigmoid et softmax"
objectives:
  - "Distinguer perte par exemple, risque empirique, réduction de lot et régularisation."
  - "Relier MSE, MAE, Huber et entropie croisée à leurs hypothèses statistiques."
  - "Dériver les gradients de BCE et de l’entropie croisée depuis les logits."
  - "Traiter classes déséquilibrées, lissage d’étiquettes, masques et stabilité numérique."
status: "Rédigé — revue scientifique indépendante acceptée"
---

# Fonctions de coût

> **Idée centrale.** Une fonction de coût dit quelles erreurs le modèle doit éviter et à quelle échelle. Son choix encode des hypothèses sur les observations, les probabilités et le coût des erreurs. Sa réduction (somme, moyenne, masque ou pondération) détermine aussi l’échelle du gradient.

## I. Perte, risque et objectif d’apprentissage

Pour un exemple $(x,y)$ et des paramètres $\theta$, notons $f_\theta(x)$ la prédiction et
\[
\ell(\theta;x,y)=\ell(f_\theta(x),y)
\]
la **perte par exemple**. Elle mesure une erreur ou une incompatibilité locale entre prédiction et cible. La perte n’est pas encore une règle d’agrégation sur les données.

Si $(X,Y)$ suit une distribution inconnue $P$, le **risque de population** est
\[
R(\theta)=\mathbb E_{(X,Y)\sim P}[\ell(\theta;X,Y)].
\]
Avec un échantillon d’entraînement $(x_i,y_i)_{i=1}^N$, le risque empirique moyen est
\[
\widehat R_N(\theta)=\frac1N\sum_{i=1}^N \ell(\theta;x_i,y_i).
\]
L’optimisation minimise en pratique une estimation empirique, éventuellement complétée par une pénalisation explicite :
\[
J(\theta)=\widehat R_N(\theta)+\lambda\,\Omega(\theta).
\]
La régularisation $\Omega$ n’est pas une perte par exemple; son coefficient $\lambda$ règle son poids relatif.

Pour un lot $B$ uniformément échantillonné, la moyenne $B^{-1}\sum_{i\in B}\ell_i$ estime le risque empirique moyen. La somme $\sum_{i\in B}\ell_i$ a un gradient $B$ fois plus grand si le lot est de taille $B$ et que les exemples sont les mêmes. Cela change le taux effectif d’apprentissage et, à coefficient $\lambda$ fixé, le rapport entre perte et régularisation. Les deux conventions sont possibles; il faut annoncer laquelle est utilisée.

Pour une sortie vectorielle de dimension $d$, le terme « moyenne » peut signifier moyenne sur $B$ exemples, sur $d$ coordonnées, ou sur les $Bd$ éléments. Dans ce chapitre, nous indiquons la réduction. Les bibliothèques peuvent définir ces réductions et leurs dénominateurs différemment en présence de poids ou de masques.

## II. Régression : MSE, MAE et Huber

Posons le résidu $r=\hat y-y$. Il a les mêmes unités que la cible. Les unités de la perte dépendent de la fonction choisie.

### 1. Erreur quadratique moyenne (MSE)

Pour une cible scalaire,
\[
\ell_{\rm MSE}(\hat y,y)=r^2=(\hat y-y)^2,
\qquad
\frac{\partial\ell_{\rm MSE}}{\partial\hat y}=2r.
\]
Pour une cible $d$-dimensionnelle, une convention par exemple est $d^{-1}\sum_{j=1}^d r_j^2$; une autre est la somme non divisée par $d$. La MSE a les unités de $y^2$. Son gradient croît linéairement avec le résidu, tandis que sa pénalité croît quadratiquement; les erreurs extrêmes peuvent donc dominer l’ajustement.

La MSE correspond au maximum de vraisemblance d’un modèle gaussien à variance fixe. Si
\[
Y\mid X=x\sim\mathcal N(\mu_\theta(x),\sigma^2),
\]
alors la négative log-vraisemblance par exemple est
\[
-\log p(y\mid x,\theta)=\frac{(y-\mu_\theta(x))^2}{2\sigma^2}+\frac12\log(2\pi\sigma^2).
\]
Lorsque $\sigma^2$ est fixe, minimiser cette expression revient à minimiser la MSE. La moyenne conditionnelle $\mathbb E[Y\mid X=x]$ minimise le risque quadratique lorsque le second moment conditionnel est fini. Si la variance dépend de $x$, une MSE seule n’est plus la NLL gaussienne complète : le terme $\log\sigma_\theta^2(x)$ compte également. Dans PyTorch 2.16, `GaussianNLLLoss` utilise `full=False` par défaut et omet la constante $\tfrac12\log(2\pi)$; `full=True` l’ajoute. Pour variance fixée, cette constante ne change pas le minimiseur.

**Facteur $1/2$.** On utilise parfois la perte $\tfrac12r^2$, dont la dérivée est $r$. Elle a le même minimiseur que la MSE, mais sa valeur et son gradient sont deux fois plus petits. Comparer des valeurs sans relever ce facteur est trompeur.

### 2. Erreur absolue moyenne (MAE)

\[
\ell_{\rm MAE}(\hat y,y)=|r|,
\qquad
\frac{\partial\ell_{\rm MAE}}{\partial\hat y}=\begin{cases}
-1,&r<0,\\
1,&r>0.
\end{cases}
\]
En $r=0$, la dérivée classique n’existe pas; un sous-gradient valide appartient à $[-1,1]$. La MAE a les unités de $y$ et son gradient ne croît pas avec la taille du résidu. Elle est moins sensible aux grandes erreurs que la MSE, mais son paysage n’est pas lisse au résidu nul.

Sous un modèle Laplace de centre $\mu_\theta(x)$ et d’échelle fixe $b>0$,
\[
-\log p(y\mid x,\theta)=\frac{|y-\mu_\theta(x)|}{b}+\log(2b).
\]
La minimisation de la MAE correspond donc à une NLL Laplace à échelle fixe, à un facteur et une constante près. La médiane conditionnelle minimise le risque absolu, contrairement à la moyenne conditionnelle pour le risque quadratique.

### 3. Perte de Huber

Avec un seuil $\delta>0$,
\[
\rho_\delta(r)=\begin{cases}
\tfrac12r^2,&|r|\leq\delta,\\
\delta\bigl(|r|-\tfrac12\delta\bigr),&|r|>\delta.
\end{cases}
\]
Sa dérivée par rapport à la prédiction est
\[
\frac{\partial\rho_\delta}{\partial\hat y}=\begin{cases}
r,&|r|\leq\delta,\\
\delta\,\operatorname{sign}(r),&|r|>\delta.
\end{cases}
=\operatorname{clip}(r,-\delta,\delta).
\]
La valeur et la première dérivée coïncident aux seuils $\pm\delta$; la dérivée seconde change de 1 à 0. Près de zéro, Huber a le gradient du demi-carré; dans les queues, sa perte est linéaire et son gradient est borné. $\delta$ a les mêmes unités que $y$, tandis que Huber a les unités de $y^2$. Si les cibles sont redimensionnées, le seuil devrait l’être aussi.

Exemple avec $y=3$, $\hat y=2$ et $\delta=2$ : $r=-1$, MSE $=1$, MAE $=1$, Huber $=0{,}5$; les gradients par rapport à $\hat y$ sont respectivement $-2$, $-1$ et $-1$. Pour une erreur $r=5$ et $\delta=2$, MSE $=25$ et gradient $10$, alors que Huber $=2(5-1)=8$ et gradient $2$. Le seuil modifie l’équilibre entre précision locale et robustesse aux grandes erreurs.

## III. Classification binaire : Bernoulli et BCE

Un logit $z\in\mathbb R$ définit la probabilité
\[
p=\sigma(z)=\frac1{1+e^{-z}}.
\]
Pour une cible binaire $y\in\{0,1\}$, la loi de Bernoulli attribue $p^y(1-p)^{1-y}$. La négative log-vraisemblance, ou **binary cross-entropy** (BCE), est
\[
\ell_{\rm BCE}(z,y)=-y\log p-(1-y)\log(1-p).
\]
En substituant $p=\sigma(z)$, on obtient
\[
\ell_{\rm BCE}(z,y)=\log(1+e^z)-yz,
\qquad
\frac{\partial\ell_{\rm BCE}}{\partial z}=\sigma(z)-y.
\]
La formule de gradient est particulièrement simple : probabilité prédite moins cible. La BCE est sans dimension; avec le logarithme naturel, elle se mesure en nats. Pour des étiquettes souples $y\in[0,1]$, elle reste une cross-entropy de Bernoulli, mais l’interprétation du target devient une proportion ou une probabilité cible.

Pour plusieurs étiquettes indépendantes (multi-label), on applique une BCE par étiquette, souvent avec un logit distinct par classe. Ces probabilités ne sont pas contraintes à sommer à 1. Pour une seule classe parmi $K$ catégories mutuellement exclusives, on utilise plutôt une distribution catégorielle et un softmax.

### Logits ou probabilités ?

Un **logit** est une entrée réelle non normalisée. `BCEWithLogitsLoss` attend des logits et combine sigmoid et BCE de manière stable. `BCELoss` attend des probabilités déjà calculées. Appliquer sigmoid puis donner ces probabilités à une loss qui applique elle-même sigmoid double la transformation.

## IV. Classification multiclasse : softmax et entropie croisée

Pour $K$ logits $z_1,\ldots,z_K$, le softmax produit
\[
p_k=\operatorname{softmax}(z)_k=\frac{e^{z_k}}{\sum_{j=1}^K e^{z_j}}.
\]
Soit $q$ une distribution cible ($q_k\geq0$, $\sum_kq_k=1$). L’entropie croisée est
\[
\ell_{\rm CE}(z,q)=-\sum_{k=1}^K q_k\log p_k.
\]
En notant $\operatorname{LSE}(z)=\log\sum_j e^{z_j}$,
\[
\ell_{\rm CE}(z,q)=\operatorname{LSE}(z)-\sum_kq_kz_k,
\qquad
\nabla_z\ell_{\rm CE}=p-q.
\]
La dérivée suit de $\log p_k=z_k-\operatorname{LSE}(z)$ et $\partial\operatorname{LSE}/\partial z_j=p_j$. Pour une cible one-hot de classe $c$, $q_c=1$, la perte se réduit à $-\log p_c=\operatorname{LSE}(z)-z_c$.

**Logits ou probabilités ?** `CrossEntropyLoss` prend directement des logits. Elle inclut log-softmax et NLL; ne pas appliquer softmax en amont. Pour une API qui attend des log-probabilités, calculer `log_softmax`, puis l’associer à une perte NLL. Passer des probabilités à une entrée logits les interpréterait comme des nombres non normalisés, et appliquer deux fois softmax changerait le modèle.

Exemple avec $z=(2,1,-1)$ et la classe 1 comme cible (index 0) :
\[
p\approx(0{,}70538,0{,}25950,0{,}03512),
\quad \ell_{\rm CE}\approx0{,}34901,
\quad \nabla_z\ell\approx(-0{,}29462,0{,}25950,0{,}03512).
\]
Ajouter la même constante aux logits ne change pas $p$ ni la perte. Cela motive la soustraction du maximum avant l’exponentiation.

## V. Déséquilibre de classes et pondérations

Si les classes sont déséquilibrées, une perte moyenne non pondérée peut être dominée par les classes majoritaires. Une pondération peut refléter un coût d’erreur asymétrique ou augmenter la contribution d’exemples rares. Elle ne modifie pas seulement la vitesse d’apprentissage : elle change l’objectif et généralement l’optimum probabiliste.

Pour BCE, donnons un poids $w_+>0$ au terme positif et $w_->0$ au terme négatif :
\[
\ell_w(p,y)=-w_+y\log p-w_-(1-y)\log(1-p).
\]
Si $\eta=P(Y=1\mid X=x)$ est la vraie probabilité, le risque conditionnel pondéré est
\[
R(p\mid x)=-w_+\eta\log p-w_-(1-\eta)\log(1-p).
\]
Sa dérivée vaut $-w_+\eta/p+w_-(1-\eta)/(1-p)$. En l’égalant à zéro, on obtient le minimiseur
\[
p_w^*(x)=\frac{w_+\eta}{w_+\eta+w_-(1-\eta)}.
\]
Quand $w_-=1$ et $w_+=4$, une vraie probabilité $\eta=0{,}2$ devient $p_w^*=0{,}5$. Un seuil de $0{,}5$ sur ce score équivaut alors à un seuil de $0{,}2$ sur la probabilité non pondérée. La pondération positive peut améliorer le rappel selon le seuil, mais le score n’est plus directement la postérieure calibrée d’origine. Si l’on a besoin de probabilités fiables, il faut tenir compte de la pondération à l’évaluation ou calibrer sur des données séparées représentatives.

En multiclasse, avec vrais postérieurs $\eta_k$ et poids de classe $w_k$, minimiser $-\sum_k w_k\eta_k\log p_k$ sous $\sum_kp_k=1$ donne, par multiplicateur de Lagrange $\lambda$, $-w_k\eta_k/p_k+\lambda=0$. Donc $p_k=w_k\eta_k/\lambda$; la normalisation impose $\lambda=\sum_jw_j\eta_j$, soit
\[
p_k^*=\frac{w_k\eta_k}{\sum_jw_j\eta_j}.
\]
Les poids modifient donc les probabilités optimales. Choisir les poids inversement aux fréquences n’est pas une règle universelle : elle encode une politique d’erreur et peut accroître la variance des gradients rares.

Les poids par classe et les poids d’exemple sont différents. Un masque ignore des éléments; un poids de classe change leur contribution. Avec `BCEWithLogitsLoss`, `pos_weight` multiplie le terme positif. Avec `CrossEntropyLoss`, un poids de classe multiplie la perte de la classe cible. Le dénominateur de la réduction moyenne dépend de l’API et du type de target; il faut lire la convention de la version utilisée.

## VI. Lissage des étiquettes : régularisation du target

Pour une classe cible one-hot $q$ sur $K$ classes, une convention de lissage est
\[
q_k^{(\varepsilon)}=(1-\varepsilon)q_k+\frac{\varepsilon}{K},
\qquad 0\leq\varepsilon\leq1.
\]
La perte reste une entropie croisée $-\sum_kq_k^{(\varepsilon)}\log p_k$ et son gradient devient $p-q^{(\varepsilon)}$. Par exemple, avec $K=3$, cible de classe 1 et $\varepsilon=0{,}1$, le target est $(0{,}9333,0{,}0333,0{,}0333)$.

Le lissage évite d’exiger une probabilité exactement 1 sur la classe observée et peut agir comme régularisation. Il n’est pas une correction universelle des labels : il déplace aussi les targets vrais, et $\varepsilon=1$ remplace toutes les cibles par l’uniforme, qui ne contient plus l’identité de classe. Les résultats dépendent de la tâche et du protocole; Müller, Kornblith et Hinton observent à la fois une amélioration de calibration dans leurs expériences et une distillation moins efficace depuis des modèles lissés. Si les targets représentent déjà des probabilités réelles, un lissage supplémentaire peut être mal spécifié. Signaler $\varepsilon$ et la convention exacte, car certains systèmes répartissent autrement la masse hors classe.

## VII. Stabilité numérique : log-sum-exp et logits extrêmes

Calculer naïvement $\log(\sum_ke^{z_k})$ peut déborder si un logit est grand; exponentier des logits négatifs peut aussi sous-déborder. Pour des logits finis, poser $m=\max_kz_k$ donne la forme stable
\[
\operatorname{LSE}(z)=m+\log\sum_ke^{z_k-m}.
\]
Au moins un terme exponentiel vaut 1 et les autres sont dans $(0,1]$. Le softmax s’obtient de façon stable par
\[
p_k=\frac{e^{z_k-m}}{\sum_je^{z_j-m}},
\]
et les log-probabilités par $z_k-m-\log\sum_je^{z_j-m}$. Pour la classe cible $c$, calculer directement `logsumexp(z) - z[c]` plutôt que `-log(softmax(z)[c])` évite une probabilité arrondie à zéro. Les bibliothèques fournissent des opérateurs fusionnés; préférer `BCEWithLogitsLoss` et `CrossEntropyLoss` aux compositions naïves sigmoid/softmax + log.

Avec $z=(1000,999,998)$,
\[
\operatorname{LSE}(z)=1000+\log(1+e^{-1}+e^{-2})\approx1000{,}40761,
\]
et le softmax vaut environ $(0{,}66524,0{,}24473,0{,}09003)$. L’expression naïve exponentierait $e^{1000}$, hors de la plage des flottants usuels.

## VIII. Masques, padding et réduction

Soient $\ell_i$ les pertes élémentaires et $m_i\in\{0,1\}$ un masque de validité. Une moyenne sur éléments valides est
\[
L_{\rm valid}=\frac{\sum_im_i\ell_i}{\sum_im_i},
\]
si $\sum_im_i>0$. Si aucun élément n’est valide, il faut définir un comportement explicite (ignorer le lot ou produire une perte nulle avec gradient nul) plutôt que diviser par zéro.

Avec poids non négatifs $a_i$, une moyenne pondérée normalisée peut être définie comme
\[
L_{\rm wmean}=\frac{\sum_im_ia_i\ell_i}{\sum_im_ia_i},
\]
mais cette convention n’est pas la seule. Une somme pondérée non normalisée conserve la somme du numérateur. Les gradients et la comparaison aux expériences dépendent du choix.

Pour des séquences de longueurs différentes, moyenner tous les tokens valides donne plus de poids aux séquences longues. D’abord moyenner les tokens de chaque séquence, puis moyenner les séquences, donne le même poids total à chaque séquence. Il s’agit de deux objectifs différents. Masquer seulement les valeurs de perte sans retirer les éléments du dénominateur sous-estime le gradient quand des paddings sont présents.

### Réductions usuelles

- `none` : conserver la perte par exemple ou par élément; utile pour appliquer un masque ou des poids avant réduction.
- `sum` : additionner; le gradient grandit avec le nombre d’éléments valides.
- `mean` : moyenne; préciser si elle porte sur exemples, tokens valides, éléments de sortie ou poids cibles.

Dans PyTorch 2.16, `MSELoss`, `L1Loss` et `HuberLoss` avec `reduction='mean'` divisent par le nombre d’éléments de sortie. Pour `CrossEntropyLoss` avec indices de classes et poids, la moyenne est normalisée par la somme des poids des targets non ignorés; sans poids, par le nombre de targets non ignorés. Pour des targets probabilistes, `reduction='mean'` dans PyTorch 2.16 divise explicitement la somme des pertes par $N$, le nombre de positions (exemples, ou éléments spatiaux en cas de perte multidimensionnelle), même si les termes par classe sont pondérés; il ne divise pas par la somme des poids de classes. À l’inverse, avec des targets en indices et des poids de classe, le dénominateur est la somme des poids des targets non ignorés. `ignore_index` ne s’applique qu’aux targets en indices. `BCEWithLogitsLoss` réduit par moyenne des éléments, même lorsque `pos_weight` intervient dans la partie positive. Ces distinctions expliquent pourquoi deux implémentations qui affichent « mean » peuvent avoir des échelles différentes.

## IX. Choisir la perte selon l’hypothèse

| Situation et hypothèse | Perte de départ | Ce qu’elle privilégie | Limite à vérifier |
|---|---|---|---|
| Bruit de régression gaussien, variance fixe | MSE / NLL gaussienne | moyenne conditionnelle; fortes erreurs coûteuses | valeurs aberrantes dominantes; unités au carré |
| Bruit Laplace ou cible médiane robuste | MAE | médiane conditionnelle; gradient borné | non-différentiable au résidu nul; optimisation parfois moins lisse |
| Petite erreur quadratique, queue moins influente | Huber | gradient linéaire près de zéro, borné au-delà de $\delta$ | seuil dépend de l’échelle de la cible |
| Étiquette binaire ou multi-label | BCE avec logits | NLL Bernoulli, probabilités par label | ne convient pas à des classes exclusives sans adaptation |
| Une classe parmi $K$ | CE avec logits | NLL catégorielle et distribution normalisée | logit brut attendu; pondération modifie calibration |
| Cibles probabilistes ou ambiguës | CE avec distribution cible | correspondance aux probabilités fournies | vérifier que target somme à 1 et n’est pas lissée deux fois |
| Classe rare ou coût asymétrique | poids de classe / seuil adapté | compromis rappel-précision ou coût métier | score pondéré pas nécessairement calibré |

Le meilleur choix dépend de la distribution des erreurs, de l’objectif décisionnel et de la sémantique du target, pas seulement de la convention la plus fréquente. Le choix de perte n’est pas un remplacement de la validation : comparer des métriques cohérentes avec l’usage final.

### Figure : familles de pertes et calcul stable

```mermaid
flowchart LR
  R[Erreur de regression] --> M[MSE quadratique]
  R[Erreur de regression] --> A[MAE lineaire]
  R[Erreur de regression] --> H[Huber quadratique puis lineaire]
  Z[Logits] --> B[BCE Bernoulli stable]
  Z[Logits] --> C[CE softmax et logsumexp]
  K[Masque des cibles] --> Q[Reduction sur elements valides]
```

La branche de régression choisit une forme de pénalisation du résidu. Pour la classification, on conserve les logits et on calcule une perte probabiliste stable. Un masque modifie les éléments et le dénominateur de réduction.

## X. Contre-exemples et erreurs fréquentes

1. **Confondre perte et risque.** Une formule par exemple ne fixe ni l’échantillon, ni la réduction, ni la régularisation.
2. **Comparer des valeurs de losses de réduction différente.** Somme, moyenne par exemple et moyenne par token donnent des échelles différentes.
3. **Oublier le facteur $1/2$.** Le demi-carré et MSE ont le même minimiseur, mais gradients et valeurs diffèrent d’un facteur deux.
4. **Prétendre que MAE et MSE optimisent la même statistique.** Sous les conditions usuelles, la première vise une médiane conditionnelle, la seconde une moyenne.
5. **Choisir Huber sans redimensionner $\delta$.** Le seuil est dans les unités du résidu.
6. **Prendre BCE multi-label pour une distribution catégorielle.** Sigmoids indépendants ne somment pas à 1.
7. **Appliquer sigmoid/softmax avant une loss qui attend des logits.** La transformation serait faite deux fois et la stabilité perdue.
8. **Calculer $\log(\operatorname{softmax}(z))$ naïvement.** Une petite probabilité peut s’arrondir à zéro; utiliser log-softmax ou log-sum-exp.
9. **Lire un score pondéré comme une postérieure calibrée.** Les poids déplacent l’optimum probabiliste.
10. **Croire que label smoothing améliore toute tâche.** Il modifie les cibles et peut nuire quand elles sont déjà informatives ou probabilistes.
11. **Moyenner le padding.** Le dénominateur doit suivre le masque ou le choix d’objectif par séquence.
12. **Ajouter un poids positif sans vérifier la réduction.** `pos_weight`, poids d’exemple et normalisation par lot sont des opérations distinctes.

## XI. Exercices progressifs et corrigés

### Exercice 1 — Moyenne ou somme

Un lot contient des pertes $[1,2,5,4]$. Donner leur somme et leur moyenne.

**Correction.** La somme vaut 12 et la moyenne 3. À données identiques, le gradient de la somme est quatre fois celui de la moyenne.

### Exercice 2 — Unités de la MSE

Une cible est mesurée en mètres et un résidu vaut $0{,}3$ m. Quelle est la MSE scalaire et son unité ?

**Correction.** $r^2=0{,}09\,\mathrm{m}^2$. La MAE aurait valu $0{,}3\,\mathrm m$.

### Exercice 3 — MSE et bruit gaussien

Pour $r=2$ et une variance gaussienne fixe $\sigma^2=4$, calculer la partie quadratique de la NLL gaussienne.

**Correction.** $r^2/(2\sigma^2)=4/8=0{,}5$, plus la constante $\tfrac12\log(2\pi\sigma^2)$ indépendante de la moyenne prédite.

### Exercice 4 — MAE et point anguleux

Pour $y=2$ et $\hat y=1$, donner la MAE et un gradient par rapport à $\hat y$. Que se passe-t-il si $\hat y=y$ ?

**Correction.** $r=-1$, MAE $=1$ et gradient $-1$. Au résidu nul la dérivée classique n’existe pas; un sous-gradient, par exemple 0, est utilisé.

### Exercice 5 — Huber au-delà du seuil

Avec $r=-3$ et $\delta=2$, calculer Huber et son gradient par rapport à $\hat y$.

**Correction.** $\rho_2(-3)=2(3-1)=4$; le gradient vaut $-2$.

### Exercice 6 — BCE depuis le logit

Avec $z=2$ et $y=1$, calculer la probabilité, la BCE et le gradient par rapport à $z$.

**Correction.** $p=\sigma(2)\approx0{,}88080$. La perte vaut $-\log p=\log(1+e^{-2})\approx0{,}12693$ et le gradient $p-y\approx-0{,}11920$.

### Exercice 7 — Softmax et cible one-hot

Pour $z=(2,1,-1)$ et la première classe cible, calculer le softmax, la CE et le gradient.

**Correction.** $p\approx(0{,}70538,0{,}25950,0{,}03512)$, $\ell=-\log p_1\approx0{,}34901$, et $\nabla_z\ell=p-(1,0,0)\approx(-0{,}29462,0{,}25950,0{,}03512)$.

### Exercice 8 — Lissage

Sur $K=4$ classes, cible de classe 2 (indexation humaine commençant à 1) et $\varepsilon=0{,}2$, donner le target lissé.

**Correction.** La classe vraie reçoit $0{,}8+0{,}05=0{,}85$; les trois autres reçoivent $0{,}05$. Le vecteur est $(0{,}05,0{,}85,0{,}05,0{,}05)$.

### Exercice 9 — Effet d’un poids positif

La vraie probabilité d’une classe positive vaut $\eta=0{,}1$. En BCE, le poids positif vaut $w_+=9$ et $w_-=1$. Quel optimum de score pondéré prédit la formule ?

**Correction.** $p_w^*=9(0{,}1)/(0{,}9+0{,}9)=0{,}5$. Le score pondéré ne restitue pas directement la postérieure $0{,}1$.

### Exercice 10 — Log-sum-exp stable

Calculer $\operatorname{LSE}(1000,999,998)$ sous forme décalée.

**Correction.** $1000+\log(1+e^{-1}+e^{-2})\approx1000{,}40761$. La forme naïve exponentie $1000$ et déborde.

### Exercice 11 — Masque et dénominateur

Les pertes sont $(0{,}4,1{,}2,0{,}2)$ et le masque $(1,1,0)$. Donner la moyenne valide et la moyenne fautive si l’on divise par 3 après avoir mis à zéro le dernier terme.

**Correction.** La moyenne valide est $(0{,}4+1{,}2)/2=0{,}8$. La division fautive par 3 donne environ $0{,}5333$ et réduit le gradient.

### Exercice 12 — Choix statistique

Une mesure continue contient quelques très grandes erreurs dues à des valeurs aberrantes; on veut une perte lisse près de zéro mais moins sensible aux queues que la MSE. Quel choix peut-on tester, et quel paramètre doit être rapporté ?

**Correction.** Huber est un choix raisonnable à comparer à MSE et MAE. Il faut rapporter $\delta$, dans les unités de la cible, et l’évaluer sur validation avec la métrique métier.

## XII. Bloc NumPy reproductible : losses et différences finies

Le bloc teste des formes stables pour BCE et CE à partir des logits, ainsi que les gradients de MSE et Huber par différences finies. Il vérifie aussi le lissage, le masque et l’effet analytique d’un poids positif. Les différences finies contrôlent des exemples déterminés; elles ne prouvent pas les identités pour toutes les entrées.

```python
import numpy as np


def sigmoid_stable(z):
    z = np.asarray(z, dtype=float)
    out = np.empty_like(z)
    positive = z >= 0.0
    out[positive] = 1.0 / (1.0 + np.exp(-z[positive]))
    exp_z = np.exp(z[~positive])
    out[~positive] = exp_z / (1.0 + exp_z)
    return out


def bce_logits_mean(logits, targets):
    logits = np.asarray(logits, dtype=float)
    targets = np.asarray(targets, dtype=float)
    return float(np.mean(np.logaddexp(0.0, logits) - targets * logits))


def softmax_stable(logits):
    logits = np.asarray(logits, dtype=float)
    shifted = logits - np.max(logits)
    exp_shifted = np.exp(shifted)
    return exp_shifted / np.sum(exp_shifted)


def logsumexp_stable(logits):
    logits = np.asarray(logits, dtype=float)
    maximum = np.max(logits)
    return float(maximum + np.log(np.sum(np.exp(logits - maximum))))


def cross_entropy_logits(logits, target):
    logits = np.asarray(logits, dtype=float)
    target = np.asarray(target, dtype=float)
    return logsumexp_stable(logits) - float(np.dot(target, logits))


def mse_mean(prediction, target):
    error = np.asarray(prediction, dtype=float) - np.asarray(target, dtype=float)
    return float(np.mean(error**2))


def huber_mean(prediction, target, delta):
    error = np.asarray(prediction, dtype=float) - np.asarray(target, dtype=float)
    absolute = np.abs(error)
    terms = np.where(absolute <= delta, 0.5 * error**2,
                     delta * (absolute - 0.5 * delta))
    return float(np.mean(terms))


def central_difference(fn, x, index, eps=1e-6):
    plus = np.array(x, dtype=float, copy=True)
    minus = np.array(x, dtype=float, copy=True)
    plus[index] += eps
    minus[index] -= eps
    return (fn(plus) - fn(minus)) / (2.0 * eps)

# BCE-with-logits: gradient (sigmoid(z)-y)/N.
logits_b = np.array([-2.3, 0.7, 5.0])
targets_b = np.array([0.0, 1.0, 0.0])
bce_value = bce_logits_mean(logits_b, targets_b)
bce_grad = (sigmoid_stable(logits_b) - targets_b) / targets_b.size
bce_fd = np.array([central_difference(
    lambda z: bce_logits_mean(z, targets_b), logits_b, j)
    for j in range(logits_b.size)])
np.testing.assert_allclose(bce_grad, bce_fd, rtol=2e-6, atol=2e-8)
assert np.isfinite(bce_logits_mean(np.array([1000.0]), np.array([1.0])))
assert np.isclose(bce_logits_mean(np.array([1000.0]), np.array([0.0])), 1000.0)

# Categorical CE from logits; gradient is softmax(z)-q.
logits_c = np.array([2.0, 1.0, -1.0])
target_c = np.array([1.0, 0.0, 0.0])
ce_value = cross_entropy_logits(logits_c, target_c)
ce_grad = softmax_stable(logits_c) - target_c
ce_fd = np.array([central_difference(
    lambda z: cross_entropy_logits(z, target_c), logits_c, j)
    for j in range(logits_c.size)])
np.testing.assert_allclose(ce_grad, ce_fd, rtol=2e-6, atol=2e-8)
assert np.isclose(logsumexp_stable(np.array([1000.0, 999.0, 998.0])),
                  1000.4076059644444)

# MSE and Huber means: finite-difference checks away from Huber's kink locations.
pred = np.array([-0.7, 0.4, 2.2])
truth = np.array([0.1, 0.0, 0.0])
mse_grad = 2.0 * (pred - truth) / pred.size
mse_fd = np.array([central_difference(
    lambda p: mse_mean(p, truth), pred, j) for j in range(pred.size)])
np.testing.assert_allclose(mse_grad, mse_fd, rtol=2e-6, atol=2e-8)

delta = 1.0
huber_grad = np.clip(pred - truth, -delta, delta) / pred.size
huber_fd = np.array([central_difference(
    lambda p: huber_mean(p, truth, delta), pred, j)
    for j in range(pred.size)])
np.testing.assert_allclose(huber_grad, huber_fd, rtol=2e-6, atol=2e-8)

# Label smoothing and masked reduction.
smoothed = 0.9 * np.array([1.0, 0.0, 0.0]) + 0.1 / 3.0
np.testing.assert_allclose(smoothed, [0.9333333333333333,
                                      0.03333333333333333,
                                      0.03333333333333333])
losses = np.array([0.4, 1.2, 0.2])
mask = np.array([1.0, 1.0, 0.0])
masked_mean = np.sum(mask * losses) / np.sum(mask)
assert np.isclose(masked_mean, 0.8)

# Conditional optimum for weighted binary cross-entropy.
eta, positive_weight, negative_weight = 0.2, 4.0, 1.0
weighted_optimum = (positive_weight * eta) / (
    positive_weight * eta + negative_weight * (1.0 - eta))
assert np.isclose(weighted_optimum, 0.5)

print("BCE logits loss/gradients:", bce_value, bce_grad)
print("CE logits loss/gradient:", ce_value, ce_grad)
print("MSE and Huber finite-difference gradients agree")
print("masked mean and weighted optimum:", masked_mean, weighted_optimum)
```

## XIII. Sources primaires et documentation versionnée

| Référence | Lien vérifié | Apport consulté |
|---|---|---|
| PyTorch 2.16, `MSELoss`, `L1Loss`, `HuberLoss` et `GaussianNLLLoss` | [MSELoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.MSELoss.html) · [L1Loss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.L1Loss.html) · [HuberLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.HuberLoss.html) · [GaussianNLLLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.GaussianNLLLoss.html) | Définitions et réductions MSE/MAE/Huber; seuil $\delta$; NLL gaussienne. Pages versionnées consultées, HTTP 200. |
| PyTorch 2.16, `BCEWithLogitsLoss` | [API versionnée](https://docs.pytorch.org/docs/2.16/generated/torch.nn.BCEWithLogitsLoss.html) | Logits, formule positive pondérée, `pos_weight`, réduction et usage du log-sum-exp pour la stabilité; consultée, HTTP 200. |
| PyTorch 2.16, `CrossEntropyLoss` | [API versionnée](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html) | Logits attendus, targets indices ou probabilités, poids de classes, `ignore_index`, `label_smoothing` et dénominateurs de réduction; consultée, HTTP 200. |
| Müller, R., Kornblith, S. et Hinton, G. (2019), “When Does Label Smoothing Help?”, NeurIPS 2019 | [Article et PDF](https://proceedings.neurips.cc/paper_files/paper/2019/hash/f1748d6b0fd9d439f71450117eba2725-Abstract.html) | Résultats sur calibration, généralisation et distillation avec label smoothing; article/PDF consultés, HTTP 200. Les constats expérimentaux sont attribués aux expériences des auteurs. |
| Blanchard, P., Higham, N. J. et Higham, D. J. (2021), “Accurately computing the log-sum-exp and softmax functions”, *IMA Journal of Numerical Analysis* | [arXiv:1909.03469](https://arxiv.org/abs/1909.03469) | Analyse du débordement/sous-débordement et des formes décalées de log-sum-exp/softmax; PDF consulté, HTTP 200. |

Les pertes et gradients sont dérivés à partir des densités/probabilités et des définitions d’API. Les liens cités ont été vérifiés par requête GET; la page Project Euclid de l’article historique de Huber 1964 a renvoyé un contrôle anti-robot et n’est donc pas utilisée ici comme source consultée. Les propriétés statistiques de MSE/MAE sont données avec leurs hypothèses; le bloc numérique ne remplace pas ces dérivations.

## XIV. Limites et statut

Les équivalences MSE–gaussienne, MAE–Laplace et CE–vraisemblance supposent les modèles conditionnels et paramètres de bruit annoncés. Les pondérations encodent un objectif cost-sensitive et peuvent dégrader la calibration si elles sont lues comme des probabilités naturelles. Les réductions dépendent de la structure batch/sequence et de l’API. Les formules log-sum-exp supposent des logits finis; des valeurs `NaN` ou des entrées toutes infinies doivent être détectées séparément.

Une bonne perte ne garantit ni optimisation facile, ni calibration, ni généralisation. Il faut préciser les unités, la paramétrisation, les réductions, les poids, les masques et les métriques de validation qui correspondent à l’usage final.

**Statut : rédigé et vérifié après revue scientifique indépendante.**
