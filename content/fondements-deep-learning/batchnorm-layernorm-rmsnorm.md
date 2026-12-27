---
id: deep-learning-batchnorm-layernorm-rmsnorm
title: "BatchNorm, LayerNorm et RMSNorm"
duration: "5 h (dérivations, mises en œuvre et exercices)"
prerequisites:
  - "Espérance, variance et statistiques d’échantillon"
  - "Calcul différentiel matriciel et rétropropagation"
  - "Réseaux multicouches et connexions résiduelles"
objectives:
  - "Définir précisément les axes statistiques et les dimensions des trois normalisations."
  - "Dériver les gradients de LayerNorm et RMSNorm et relier BatchNorm à la même formule par groupe."
  - "Expliquer le mode entraînement et inférence de BatchNorm ainsi que les effets des petits lots."
  - "Comparer invariances, paramètres appris, usages et limites en MLP, CNN et Transformer."
status: "Rédigé — revue scientifique indépendante acceptée"
---

# 02.11 — BatchNorm, LayerNorm et RMSNorm

> **Idée centrale.** Ces trois méthodes divisent des activations par une échelle calculée sur un groupe de composantes. BatchNorm centre et réduit chaque caractéristique à partir d’un lot (et éventuellement des positions spatiales); LayerNorm centre et réduit chaque exemple sur ses dimensions normalisées; RMSNorm réduit par une échelle quadratique sans soustraire la moyenne. Les axes choisis déterminent les dépendances, les paramètres et le comportement train/inférence.

## I. Prérequis, conventions et lien avec les chapitres voisins

Le [chapitre 02.07, Initialisation Xavier et He](#/chapitre/02-07-initialisation-xavier-et-he) analyse la propagation des moments au départ. Le [chapitre 02.08, Vanishing et Exploding Gradients](#/chapitre/02-08-vanishing-et-exploding-gradients) relie les gradients profonds aux produits de Jacobiennes. Ici, on étudie trois opérateurs qui recalibrent des groupes d’activations et leurs Jacobiennes locales. Les normalisations ne remplacent ni l’initialisation ni le diagnostic des gradients.

Les vecteurs sont colonnes dans les dérivations. Pour les exemples de tenseurs, on adopte les formes usuelles `B × D` pour un lot de vecteurs, `B × C × H × W` pour une image, et `B × T × D` pour une séquence de tokens. `B` est la taille du lot, `C` le nombre de canaux, `H,W` les dimensions spatiales, `T` le nombre de positions et `D` la largeur cachée. Les axes de réduction sont toujours écrits explicitement.

Pour un groupe $G$ de $m$ nombres $x_1,\ldots,x_m$, on définit la moyenne et la variance empirique avec diviseur $m$ par
\[
\mu_G=\frac1m\sum_{i=1}^m x_i,
\qquad
v_G=\frac1m\sum_{i=1}^m(x_i-\mu_G)^2.
\]
La valeur normalisée est $\hat x_i=(x_i-\mu_G)/\sqrt{v_G+\varepsilon}$, où $\varepsilon>0$ évite une division par zéro. Pour RMSNorm, on remplace la variance centrée par le carré moyen
\[
q_G=\frac1m\sum_{i=1}^m x_i^2,
\qquad
r_G=\sqrt{q_G+\varepsilon}.
\]
$\varepsilon$ a les unités d’une activation au carré dans le radicand; sa valeur et la précision d’accumulation ont donc un effet sur les petites échelles.

## II. BatchNorm : statistiques d’un lot par caractéristique

### 1. Définition pour un lot de vecteurs

Soit $X\in\mathbb R^{B\times D}$, avec composantes $x_{bj}$. BatchNorm calcule, pour chaque caractéristique $j$, les statistiques sur l’axe du lot :
\[
\mu_j=\frac1B\sum_{b=1}^{B}x_{bj},
\qquad
v_j=\frac1B\sum_{b=1}^{B}(x_{bj}-\mu_j)^2,
\qquad
\hat x_{bj}=\frac{x_{bj}-\mu_j}{\sqrt{v_j+\varepsilon}}.
\]
Une transformation affine apprise suit la normalisation :
\[
y_{bj}=\gamma_j\hat x_{bj}+\beta_j.
\]
$\gamma,\beta\in\mathbb R^D$ ont une valeur par caractéristique. Ils permettent au réseau de choisir une autre échelle et un autre décalage. Le fait que les valeurs normalisées aient moyenne et variance approximativement standardisées avant cette transformation ne force donc pas les sorties $y$ à garder ces moments.

### 2. Entraînement, inférence et estimateurs

En entraînement, les sorties utilisent les statistiques du lot courant. Les exemples d’un même lot sont donc couplés : modifier un exemple change $\mu_j$ et $v_j$, et peut modifier les sorties des autres exemples.

La plupart des implémentations gardent aussi des estimations mobiles pour l’inférence. Dans PyTorch 2.6, pour `momentum=m`, l’actualisation suit
\[
\mu_{\rm run}\leftarrow(1-m)\mu_{\rm run}+m\mu_{\rm batch},
\qquad
v_{\rm run}\leftarrow(1-m)v_{\rm run}+m v_{\rm batch,unbiased}.
\]
Le passage avant d’entraînement normalise avec la variance de lot biaisée, au diviseur $B$ (`unbiased=False`); PyTorch emploie la variance non biaisée, au diviseur $B-1$, pour mettre à jour `running_var`. En évaluation, les moyennes et variances mobiles sont utilisées par défaut. La valeur de `momentum` de BatchNorm est le poids donné à la nouvelle statistique de lot dans cette moyenne mobile; ce paramètre ne suit pas la convention habituelle du momentum d’un optimiseur. Avec `track_running_stats=False`, le module garde les statistiques de lot et les utilise aussi en évaluation.

Ces conventions varient selon les bibliothèques et versions. Il faut vérifier si l’inférence utilise des statistiques globales, mobiles ou de lot, et comment l’estimateur de variance est défini. Des statistiques mobiles mal estimées peuvent rendre l’inférence différente de l’entraînement.

### 3. BatchNorm pour les convolutions

Pour `X ∈ R^{B×C×H×W}`, BatchNorm2d calcule une paire $(\mu_c,v_c)$ par canal en réduisant les axes $B,H,W$. Le nombre de valeurs combinées est $m=BHW$. En BatchNorm1d sur `B × C × T`, les axes réduits sont $B,T$. Les pixels ou positions temporelles d’une même image/séquence ne sont généralement pas indépendants; $BHW$ valeurs ne valent donc pas nécessairement $BHW$ observations indépendantes. Les couches normalisent bien par canal, mais les moments observés peuvent dépendre du contenu et de la structure spatiale.

### 4. Petit lot et dépendance aux exemples

Dans la formule mathématique, si une caractéristique ne possède qu’une valeur dans le groupe statistique ($m=1$), sa variance de lot vaut zéro et la sortie normalisée avant affine vaut zéro : $y=\beta$. Cela ne décrit pas forcément le comportement de l’API : PyTorch 2.6 en mode entraînement lève une erreur s’il ne reste qu’une valeur disponible par canal (par exemple BatchNorm1d sur une entrée $B\times C$ avec $B=1$, ou une entrée $B\times C\times T$ telle que $BT=1$; pour BatchNorm2d, il faut $BHW=1$). Une entrée `B × C × T` avec $T>1$ conserve plusieurs valeurs par canal même si $B=1$; une image de lot 1 avec $HW>1$ aussi, bien que les valeurs puissent être spatialement corrélées. Des lots petits ou changeants peuvent produire des estimations mobiles instables et un écart entre entraînement et inférence. SyncBatchNorm agrège certaines statistiques entre processus; cela coûte de la communication et ne corrige pas un décalage entre les données d’entraînement et de déploiement.

### 5. Différentielle et gradient de BatchNorm

Pour un canal, traitons ses $m$ valeurs comme un vecteur $x\in\mathbb R^m$. Posons $c=x-\mu\mathbf1$, $r=\sqrt{v+\varepsilon}$ et $\hat x=c/r$. Si $u_i=\partial\mathcal L/\partial y_i$, alors $g_i=\gamma u_i=\partial\mathcal L/\partial\hat x_i$. La règle de chaîne donne
\[
\frac{\partial\mathcal L}{\partial x_i}
=\frac1r\left(g_i-\overline g-\hat x_i\,\overline{g\hat x}\right),
\qquad
\overline g=\frac1m\sum_k g_k,
\quad
\overline{g\hat x}=\frac1m\sum_k g_k\hat x_k.
\]
Les gradients des paramètres affines sont $\partial\mathcal L/\partial\gamma=\sum_i u_i\hat x_i$ et $\partial\mathcal L/\partial\beta=\sum_i u_i$, avec somme sur les axes réduits. Pour BatchNorm, les gradients des exemples d’un lot se mêlent par les deux moyennes du gradient.

## III. LayerNorm : statistiques par exemple

Pour $X\in\mathbb R^{B\times D}$, LayerNorm réduit chaque ligne indépendamment :
\[
\mu_b=\frac1D\sum_{j=1}^D x_{bj},
\quad
v_b=\frac1D\sum_{j=1}^D(x_{bj}-\mu_b)^2,
\quad
\hat x_{bj}=\frac{x_{bj}-\mu_b}{\sqrt{v_b+\varepsilon}},
\quad
y_{bj}=\gamma_j\hat x_{bj}+\beta_j.
\]
Dans les bibliothèques, `normalized_shape` fixe les dimensions de fin qui sont normalisées. Si une entrée vaut `B × T × D` et que `normalized_shape=(D,)`, chaque token est normalisé séparément sur sa dimension cachée. Si les dimensions sont `(T,D)`, une statistique commune est calculée sur toute la séquence de chaque exemple. Ce sont deux opérations différentes.

Les statistiques dépendent de l’exemple mais pas des autres exemples du lot. La même opération est employée en entraînement et en inférence; il n’y a pas de moyenne mobile à estimer. Les paramètres $\gamma,\beta$ ont la forme de `normalized_shape` dans PyTorch 2.6 quand `elementwise_affine=True`, avec option `bias` pour le décalage.

### 1. Dérivation du gradient

Pour un vecteur $x\in\mathbb R^D$, définissons $P=I-\mathbf1\mathbf1^\top/D$, le projecteur qui retire la moyenne. Alors $c=Px$, $v=c^\top c/D$ et $r=\sqrt{v+\varepsilon}$. Pour une petite variation $dx$,
\[
dc=P\,dx,
\qquad
dv=\frac{2}{D}c^\top dx,
\qquad
dr=\frac{c^\top dx}{D r}.
\]
En différentiant $\hat x=c/r$,
\[
d\hat x=\frac{P}{r}dx-\frac{cc^\top}{D r^3}dx,
\qquad
J_{\rm LN}=\frac1r\left(P-\frac{\hat x\hat x^\top}{D}\right).
\]
La Jacobienne est symétrique. Pour $g=\nabla_{\hat x}\mathcal L=\gamma\odot\nabla_y\mathcal L$,
\[
\boxed{\nabla_x\mathcal L=\frac1r\left(g-\overline g\,\mathbf1-\hat x\,\overline{g\odot\hat x}\right).}
\]
On retire d’abord la composante moyenne de $g$, puis la composante liée à l’échelle estimée. Les gradients affines sont $\nabla_\gamma\mathcal L=\nabla_y\mathcal L\odot\hat x$ et $\nabla_\beta\mathcal L=\nabla_y\mathcal L$ pour un vecteur; dans un lot, on somme ces termes sur les exemples.

## IV. RMSNorm : normaliser sans recentrer

Pour $x\in\mathbb R^D$, RMSNorm canonique définit
\[
r=\sqrt{\frac1D\sum_{j=1}^D x_j^2+\varepsilon},
\qquad
\hat x=\frac{x}{r},
\qquad
y=\gamma\odot\hat x.
\]
La version canonique apprend le gain $\gamma$ et ne soustrait pas de moyenne ni n’ajoute de décalage appris $\beta$. Certains codes proposent des options supplémentaires; elles doivent être vérifiées. PyTorch 2.6 `nn.RMSNorm` apprend un gain si `elementwise_affine=True` et n’a pas de paramètre `bias` dans sa signature. Avec `eps=None`, sa convention est liée à la précision flottante du type d’entrée; la valeur concrète dépend donc du dtype.

### Dérivation du gradient

Posons $q=x^\top x/D$, $r=\sqrt{q+\varepsilon}$ et $\hat x=x/r$. On a
\[
dr=\frac{x^\top dx}{D r},
\qquad
d\hat x=\left(\frac I r-\frac{xx^\top}{D r^3}\right)dx
=\frac1r\left(I-\frac{\hat x\hat x^\top}{D}\right)dx.
\]
Pour $g=\nabla_{\hat x}\mathcal L=\gamma\odot\nabla_y\mathcal L$,
\[
\boxed{\nabla_x\mathcal L=\frac1r\left(g-\hat x\,\overline{g\odot\hat x}\right).}
\]
Il n’y a pas de terme $\overline g\mathbf1$ car la moyenne de $x$ n’est pas retirée. Le gradient du gain est $\nabla_\gamma\mathcal L=\nabla_y\mathcal L\odot\hat x$.

## V. Invariances et contre-exemples

### 1. Translation

Pour LayerNorm, remplacer un vecteur $x$ par $x+a\mathbf1$ déplace la moyenne de $a$ et ne change pas $c=x-\mu\mathbf1$ ni $v$. Ainsi, $\hat x$ est exactement inchangé, même avec $\varepsilon>0$. BatchNorm a la même invariance par caractéristique quand on ajoute une constante à toutes les valeurs qui partagent ses statistiques de lot. RMSNorm n’a pas cette invariance : en général, $(x+a\mathbf1)/\operatorname{RMS}(x+a\mathbf1)$ diffère de $x/\operatorname{RMS}(x)$.

### 2. Échelle

Avec $\varepsilon=0$ et un facteur $a>0$, LayerNorm et RMSNorm donnent la même valeur normalisée pour $ax$ que pour $x$; BatchNorm a cette propriété pour une mise à l’échelle positive par caractéristique sur le groupe statistique. Pour $\varepsilon>0$, la propriété est seulement approximative lorsque la variance ou le carré moyen est grand devant $\varepsilon$. Un facteur négatif inverse le signe de la sortie normalisée avant affine. Les paramètres appris $\gamma,\beta$ ne rétablissent pas une invariance qui a été perdue par l’epsilon ou par un axe différent.

### 3. Ce que la normalisation ne garantit pas

La normalisation calcule des statistiques choisies; elle ne rend pas les coordonnées indépendantes, ne garantit pas une loi gaussienne et n’assure pas une moyenne nulle ou une variance unité après l’affine apprise. BatchNorm peut introduire du bruit statistique dépendant du lot. LayerNorm et RMSNorm peuvent avoir des gradients anisotropes et des activations saturées après une non-linéarité. Les axes normalisés sont une décision de modèle, pas un détail cosmétique.

### 4. Vecteur constant

Si toutes les composantes d’un vecteur sont égales, LayerNorm renvoie $\hat x=0$ et sa sortie affine est $\beta$. RMSNorm conserve au contraire le signe et la direction constante : pour $x=a\mathbf1$ et $\varepsilon=0$, chaque composante de $\hat x$ vaut $\operatorname{sign}(a)$ lorsque $a\ne0$. Ainsi RMSNorm ne retire pas le signal moyen. Si $x=0$ et $\varepsilon>0$, RMSNorm donne zéro avant affine et reste numériquement défini.

## VI. Exemples numériques

### 1. BatchNorm sur trois vecteurs

Prenons
\[
X=\begin{pmatrix}1&2\\3&0\\5&4\end{pmatrix},\qquad B=3.
\]
Les moyennes par caractéristique sont $(3,2)$. Les variances biaisées au diviseur 3 sont $(8/3,8/3)$. Avec $\varepsilon=0$, chaque colonne normalisée vaut
\[
\begin{pmatrix}-\sqrt{3/2}\\0\\\sqrt{3/2}\end{pmatrix}
\quad\text{et}\quad
\begin{pmatrix}0\\-\sqrt{3/2}\\\sqrt{3/2}\end{pmatrix}.
\]
La variance non biaisée par caractéristique vaut $4$. Dans PyTorch 2.6, si les statistiques mobiles commencent à moyenne $(0,0)$ et variance $(1,1)$, avec `momentum=0.1`, l’actualisation est moyenne $(0.3,0.2)$ et variance $(1.3,1.3)$. L’évaluation utilise ces valeurs mobiles, pas les statistiques exactes du mini-lot ci-dessus.

### 2. LayerNorm contre RMSNorm

Pour $x=(1,3,5)^\top$, LayerNorm a $\mu=3$, $v=8/3$ et, avec $\varepsilon=0$,
\[
\hat x_{\rm LN}=(-\sqrt{3/2},0,\sqrt{3/2})^\top\approx(-1{,}224745,0,1{,}224745)^\top.
\]
RMSNorm utilise $r=\sqrt{35/3}\approx3{,}41565$ et
\[
\hat x_{\rm RMS}\approx(0{,}29277,0{,}87831,1{,}46385)^\top.
\]
Les deux sorties sont différentes parce que LN retire la moyenne avant la division et RMSNorm conserve le décalage du vecteur.

### 3. Effet de l’affine appris

Si $\hat x=(-1,0,1)$, $\gamma=(2,1,0{,}5)$ et $\beta=(0{,}1,-0{,}2,0{,}3)$, la sortie vaut $(-1{,}9,-0{,}2,0{,}8)$. Le centrage et l’échelle décrivent la valeur avant l’affine; les paramètres appris déplacent ces statistiques.

## VII. Placements usuels selon l’architecture

### MLP

BatchNorm est souvent placée après une couche affine et avant son activation, mais d’autres ordres existent. Si le biais d’une couche linéaire est immédiatement suivi d’une BatchNorm calculant ses propres moyennes, ce biais est en grande partie redondant pendant l’entraînement : sa constante est retirée par le centrage. Plusieurs implémentations désactivent ce biais, sans que ce soit une obligation dans toutes les architectures.

LayerNorm normalise les caractéristiques cachées d’un exemple sans coupler les autres exemples du lot. Elle convient aux lots de taille variable et aux calculs indépendants par exemple. Le choix du placement avant ou après l’activation doit être décrit, car il change la fonction composée.

### CNN

BatchNorm2d réduit sur le lot et les positions spatiales par canal. Elle est efficace quand ces statistiques sont représentatives et que les lots sont assez stables. Des lots minuscules, des distributions de résolution très différentes ou une inférence à domaine décalé peuvent dégrader les estimations. GroupNorm (hors du périmètre de la comparaison détaillée ici) évite la dépendance au lot en normalisant des groupes de canaux par exemple, mais emploie encore des axes différents.

LayerNorm en CNN doit préciser les dimensions normalisées : normaliser `C` seulement, ou `C×H×W`, n’est pas la même opération. RMSNorm peut aussi être appliquée à un groupe choisi, mais les conventions de layout et d’axes comptent autant que la formule.

### Transformer et modèles de langage

Pour `B × T × D`, LayerNorm sur `D` normalise chaque token indépendamment des autres positions et des autres exemples. Les blocs Transformer « pre-LN » normalisent généralement l’entrée d’une sous-couche avant son calcul résiduel; les formes « post-LN » normalisent après l’addition résiduelle. Les Jacobiennes et les compromis d’optimisation diffèrent; aucune des deux dispositions ne garantit seule un entraînement stable pour toutes les profondeurs et tous les réglages.

RMSNorm est courante dans des modèles de langage parce qu’elle évite le calcul de la moyenne et a une forme plus simple. Cela peut réduire le coût de calcul, mais le gain dépend du matériel, de la taille et de la fusion des noyaux. Ne pas soustraire la moyenne peut être utile dans certains modèles et inadapté dans d’autres. Comparer des résultats requiert aussi de préciser epsilon, dtype, paramètre de gain et placement dans le bloc.

## VIII. Stabilité numérique et précision

1. **Epsilon.** Il protège contre un diviseur nul ou très petit. Il est ajouté à une variance ou à un carré moyen, donc dans l’unité au carré. Un epsilon fixe peut dominer des activations de faible amplitude et casser l’invariance d’échelle.
2. **Accumulation.** En FP16 ou BF16, la somme et la somme des carrés de grands groupes peuvent perdre de la précision ou déborder. Les implémentations accumulent souvent les statistiques en FP32, mais cela dépend du backend et du type d’entrée; il faut consulter la documentation du framework utilisé.
3. **Variance.** Calculer $E[x^2]-E[x]^2$ peut perdre de la précision quand $x$ a une moyenne grande et une variance petite. Le calcul centré $E[(x-\mu)^2]$ est souvent plus stable, sans être exempt d’arrondi.
4. **BatchNorm mobile.** Un momentum élevé donne plus de poids au lot récent; un momentum faible lisse plus. Des lots atypiques et un changement de distribution peuvent rendre les statistiques d’évaluation décalées.
5. **RMSNorm n’a pas de recentrage.** Le second moment de $x$ peut être très différent de sa variance; ne pas confondre RMS et écart-type.
6. **Sorties affines.** De grands gains $\gamma$ peuvent recréer de très grandes préactivations en aval. Vérifier également l’échelle après la normalisation et après son affine.

## IX. Figure : choix du groupe statistique

```mermaid
flowchart LR
  X[Activation du reseau] --> BN[BatchNorm par caracteristique sur le lot]
  X[Activation du reseau] --> LN[LayerNorm par exemple sur axes choisis]
  X[Activation du reseau] --> RMS[RMSNorm par exemple sans recentrage]
  BN[BatchNorm par caracteristique sur le lot] --> Y[Affine apprise puis suite du reseau]
  LN[LayerNorm par exemple sur axes choisis] --> Y[Affine apprise puis suite du reseau]
  RMS[RMSNorm par exemple sans recentrage] --> Y[Gain appris puis suite du reseau]
```



## X. Erreurs fréquentes

1. Dire que les trois méthodes utilisent les mêmes axes ou les mêmes statistiques.
2. Présenter BatchNorm comme si elle utilisait toujours des statistiques de lot en inférence; le comportement dépend du suivi des statistiques et du framework.
3. Confondre variance utilisée dans le passage avant BatchNorm et variance stockée pour l’inférence; PyTorch 2.6 utilise des conventions biaisée et non biaisée différentes.
4. Dire qu’un lot d’une seule image rend toute BatchNorm impossible sans vérifier les axes spatiaux effectivement réduits.
5. Oublier qu’en entraînement BatchNorm couple les exemples d’un même lot.
6. Confondre normalisation par caractéristique (BatchNorm) et par exemple (LayerNorm/RMSNorm).
7. Soustraire la moyenne dans RMSNorm; sa définition canonique normalise par RMS sans recentrage.
8. Prétendre que LayerNorm et RMSNorm ont des sorties de moyenne nulle après le gain et le biais appris.
9. Traiter l’invariance d’échelle comme exacte malgré un epsilon non nul.
10. Croire que la normalisation annule toutes les dépendances ou rend les coordonnées indépendantes.
11. Omettre les dimensions de `normalized_shape` pour les tenseurs séquentiels ou spatiaux.
12. Comparer les résultats sans documenter epsilon, dtype, axes, train/eval, paramètres affines et version de bibliothèque.

## XI. Exercices progressifs et corrigés

### Exercice 1 — Statistiques BatchNorm

Pour $X=((1,2),(3,0),(5,4))$, calculer moyennes et variances biaisées par colonne.

**Correction.** Les moyennes sont $(3,2)$. Les deux variances sont $(4+0+4)/3=8/3$.

### Exercice 2 — Correction non biaisée

Pour une colonne de trois valeurs avec variance biaisée $8/3$, donner l’estimateur non biaisé.

**Correction.** Multiplier par $B/(B-1)=3/2$; on obtient $4$.

### Exercice 3 — Moyenne mobile

Une moyenne mobile commence à 0, la statistique de lot vaut 10 et `momentum=0.2`. Quelle est la nouvelle valeur ?

**Correction.** $(1-0.2)0+0.2(10)=2$. Dans cette convention, le momentum est le poids du lot nouveau.

### Exercice 4 — LayerNorm

Calculer moyenne, variance biaisée et valeurs normalisées de $(1,3,5)$ pour $\varepsilon=0$.

**Correction.** $\mu=3$, $v=8/3$ et $\hat x=(-\sqrt{3/2},0,\sqrt{3/2})$.

### Exercice 5 — RMSNorm

Calculer $\operatorname{RMS}(1,3,5)$ et les trois composantes normalisées sans epsilon.

**Correction.** Le carré moyen vaut $(1+9+25)/3=35/3$, donc le RMS vaut environ $3{,}41565$. La sortie normalisée est environ $(0{,}29277,0{,}87831,1{,}46385)$.

### Exercice 6 — Translation LayerNorm

Que devient la sortie normalisée de $x$ si l’on remplace $x$ par $x+7\mathbf1$ ?

**Correction.** La moyenne augmente de 7, les écarts centrés et la variance ne changent pas; la sortie normalisée est identique.

### Exercice 7 — RMSNorm et translation

Pour $x=(1,-1)$, comparer RMSNorm de $x$ et de $x+\mathbf1$ à $\varepsilon=0$.

**Correction.** RMSNorm$(1,-1)=(1,-1)$, car son RMS vaut 1. Pour $(2,0)$, le RMS vaut $\sqrt{2}$ et la sortie normalisée vaut $(\sqrt{2},0)$. Elles sont différentes : RMSNorm n’est pas invariante à une translation commune.

### Exercice 8 — Groupe de taille un

Que donne la formule mathématique de BatchNorm pour un groupe ayant une seule valeur $x$ avant la transformation affine ?

**Correction.** Sa moyenne vaut $x$ et sa variance vaut zéro; la valeur normalisée est zéro, donc la sortie affine vaut $\beta$. Attention : PyTorch 2.6 refuse ce cas en mode entraînement lorsqu’il n’y a qu’une seule valeur par canal; il ne faut pas confondre le résultat algébrique avec le comportement de l’API.

### Exercice 9 — Paramètres affines

Pour $\hat x=(-1,0,1)$, $\gamma=(2,1,0{,}5)$ et $\beta=(0{,}1,-0{,}2,0{,}3)$, calculer $y$.

**Correction.** $y=(-2+0{,}1,-0{,}2,0{,}5+0{,}3)=(-1{,}9,-0{,}2,0{,}8)$.

### Exercice 10 — Axes d’un Transformer

Pour un tenseur de forme `B × T × D`, quelle opération applique LayerNorm avec `normalized_shape=(D,)` ?

**Correction.** Pour chaque exemple et chaque position de token, les statistiques sont calculées sur les $D$ caractéristiques. Les axes $B$ et $T$ ne sont pas réduits ensemble.

### Exercice 11 — Nombre de valeurs BatchNorm2d

Avec $B=4$, $H=16$, $W=16$, combien de scalaires contribuent aux statistiques de chaque canal ?

**Correction.** $BHW=4\cdot16\cdot16=1024$. Leur dépendance spatiale éventuelle signifie que 1024 ne correspond pas nécessairement à 1024 échantillons indépendants.

### Exercice 12 — Epsilon et invariance d’échelle

Pourquoi l’invariance de LN à $x\mapsto ax$ n’est-elle pas exacte lorsque $\varepsilon>0$ ?

**Correction.** Après mise à l’échelle, le diviseur vaut $\sqrt{a^2v+\varepsilon}$, qui n’est pas égal à $a\sqrt{v+\varepsilon}$ en général. L’écart devient petit si $v$ et $a^2v$ dominent l’epsilon.

## XII. Bloc NumPy reproductible et vérification par différences finies

Le script recalcule les statistiques de l’exemple, teste les invariances pertinentes et compare les gradients analytiques des normalisations LN, RMSNorm et BN à des différences finies centrées. Ces tests vérifient les dérivations numériques pour ces entrées et cette précision; ils ne remplacent pas une démonstration ni ne certifient tous les backends.

```python
import numpy as np

EPS = 1e-5

def layer_norm(x, gamma, beta, eps=EPS):
    mu = np.mean(x, axis=-1, keepdims=True)
    var = np.mean((x - mu) ** 2, axis=-1, keepdims=True)
    r = np.sqrt(var + eps)
    xhat = (x - mu) / r
    return gamma * xhat + beta, xhat, r

def rms_norm(x, gamma, eps=EPS):
    r = np.sqrt(np.mean(x ** 2, axis=-1, keepdims=True) + eps)
    xhat = x / r
    return gamma * xhat, xhat, r

def batch_norm(x, gamma, beta, eps=EPS):
    mu = np.mean(x, axis=0, keepdims=True)
    var = np.mean((x - mu) ** 2, axis=0, keepdims=True)  # biaisée, diviseur B
    r = np.sqrt(var + eps)
    xhat = (x - mu) / r
    return gamma * xhat + beta, xhat, r

def finite_difference(fun, x, step=1e-6):
    grad = np.zeros_like(x, dtype=float)
    for idx in np.ndindex(x.shape):
        plus = x.copy()
        minus = x.copy()
        plus[idx] += step
        minus[idx] -= step
        grad[idx] = (fun(plus) - fun(minus)) / (2 * step)
    return grad

# Exemple BatchNorm : stats biaisées pour le forward, correction B/(B-1) pour running_var.
X_example = np.array([[1., 2.], [3., 0.], [5., 4.]])
mu = X_example.mean(axis=0)
var_biased = X_example.var(axis=0, ddof=0)
var_unbiased = X_example.var(axis=0, ddof=1)
np.testing.assert_allclose(mu, [3., 2.])
np.testing.assert_allclose(var_biased, [8/3, 8/3])
np.testing.assert_allclose(var_unbiased, [4., 4.])
running_mean = 0.9 * np.zeros(2) + 0.1 * mu
running_var = 0.9 * np.ones(2) + 0.1 * var_unbiased
np.testing.assert_allclose(running_mean, [0.3, 0.2])
np.testing.assert_allclose(running_var, [1.3, 1.3])

# Exemples LN/RMSNorm.
x0 = np.array([1., 3., 5.])
ln0, xhat_ln0, r_ln0 = layer_norm(x0, np.ones(3), np.zeros(3), eps=0.)
rms0, xhat_rms0, r_rms0 = rms_norm(x0, np.ones(3), eps=0.)
np.testing.assert_allclose(xhat_ln0, [-np.sqrt(3/2), 0., np.sqrt(3/2)])
np.testing.assert_allclose(r_rms0, np.sqrt(35/3))
np.testing.assert_allclose(xhat_rms0, x0 / np.sqrt(35/3))
np.testing.assert_allclose(
    layer_norm(x0 + 7, np.ones(3), np.zeros(3), eps=EPS)[1],
    layer_norm(x0, np.ones(3), np.zeros(3), eps=EPS)[1]
)
np.testing.assert_allclose(rms_norm(3*x0, np.ones(3), eps=0.)[1], xhat_rms0)

# LayerNorm gradient: one example, scalar objective <upstream, output>.
x = np.array([0.3, -1.2, 2.0, 0.7])
gamma = np.array([1.2, 0.8, -0.5, 1.1])
beta = np.array([0.1, -0.2, 0.3, 0.0])
up = np.array([0.4, -0.7, 0.2, 0.9])
y, xhat, r = layer_norm(x, gamma, beta)
g = up * gamma
grad_ln = (g - g.mean() - xhat * np.mean(g * xhat)) / r
loss_ln = lambda z: float(np.dot(up, layer_norm(z, gamma, beta)[0]))
np.testing.assert_allclose(grad_ln, finite_difference(loss_ln, x), rtol=2e-6, atol=2e-8)

# RMSNorm gradient.
y_rms, xhat_rms, r_rms = rms_norm(x, gamma)
g_rms = up * gamma
grad_rms = (g_rms - xhat_rms * np.mean(g_rms * xhat_rms)) / r_rms
loss_rms = lambda z: float(np.dot(up, rms_norm(z, gamma)[0]))
np.testing.assert_allclose(grad_rms, finite_difference(loss_rms, x), rtol=2e-6, atol=2e-8)

# BatchNorm gradient over batch axis for each feature.
xb = np.array([[0.2, -0.3], [1.1, 0.8], [-0.5, 1.4]])
gb = np.array([1.1, 0.6])
bb = np.array([0.1, -0.2])
upb = np.array([[0.2, -0.4], [0.7, 0.3], [-0.1, 0.8]])
yb, xhatb, rb = batch_norm(xb, gb, bb)
qb = upb * gb
grad_bn = (
    qb - qb.mean(axis=0, keepdims=True)
    - xhatb * np.mean(qb * xhatb, axis=0, keepdims=True)
) / rb
loss_bn = lambda z: float(np.sum(upb * batch_norm(z, gb, bb)[0]))
np.testing.assert_allclose(grad_bn, finite_difference(loss_bn, xb), rtol=3e-6, atol=3e-8)

# Une seule valeur par groupe BatchNorm donne xhat=0.
single = np.array([[2.5, -1.]])
np.testing.assert_allclose(
    batch_norm(single, np.ones(2), np.zeros(2))[1],
    np.zeros((1, 2))
)

print("BN mu / var biased / var unbiased:", mu, var_biased, var_unbiased)
print("LN normalisé:", xhat_ln0)
print("RMSNorm rms / normalisé:", r_rms0, xhat_rms0)
print("erreurs max gradient LN, RMSNorm, BN:",
      np.max(np.abs(grad_ln-finite_difference(loss_ln, x))),
      np.max(np.abs(grad_rms-finite_difference(loss_rms, x))),
      np.max(np.abs(grad_bn-finite_difference(loss_bn, xb))))
```



## XIII. Sources primaires et documentation versionnée consultées

| Référence | Lien | Contenu consulté et limite |
|---|---|---|
| Ioffe, S. et Szegedy, C. (2015), “Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift”, ICML 2015. | [arXiv:1502.03167](https://arxiv.org/abs/1502.03167) | Formulation BatchNorm, motivation, propagation des gradients et protocole d’évaluation; page et PDF consultés, HTTP 200. Les affirmations sur l’« internal covariate shift » sont la motivation des auteurs, pas une explication exclusive ou universellement admise des effets de BatchNorm. |
| Ba, J. L., Kiros, J. R. et Hinton, G. E. (2016), “Layer Normalization”. | [arXiv:1607.06450](https://arxiv.org/abs/1607.06450) | Normalisation sur les unités d’un exemple et comparaison à BatchNorm; page et PDF consultés, HTTP 200. Les gains de performance dans l’article sont des résultats expérimentaux sur les tâches étudiées. |
| Zhang, B. et Sennrich, R. (2019), “Root Mean Square Layer Normalization”, NeurIPS 2019. | [arXiv:1910.07467](https://arxiv.org/abs/1910.07467) | Définition RMSNorm, suppression du recentrage, invariance de remise à l’échelle et résultats de coût/qualité; page et PDF consultés, HTTP 200. Les accélérations et performances sont empiriques et dépendantes de l’implémentation. |
| PyTorch 2.6, `torch.nn.BatchNorm1d`, `torch.nn.BatchNorm2d`, `torch.nn.LayerNorm`, `torch.nn.RMSNorm`. | [BatchNorm1d](https://docs.pytorch.org/docs/2.6/generated/torch.nn.BatchNorm1d.html), [BatchNorm2d](https://docs.pytorch.org/docs/2.6/generated/torch.nn.BatchNorm2d.html), [LayerNorm](https://docs.pytorch.org/docs/2.6/generated/torch.nn.LayerNorm.html), [RMSNorm](https://docs.pytorch.org/docs/2.6/generated/torch.nn.RMSNorm.html) | Axes, estimateur biaisé/non biaisé de BatchNorm, paramètres, momentum, `normalized_shape`, epsilon et convention RMSNorm dépendante du dtype; quatre pages consultées, HTTP 200. Ce sont les conventions de cette version PyTorch, pas une norme universelle. |

## XIV. Limites et statut

BatchNorm, LayerNorm et RMSNorm sont présentées dans leur forme dense standard et pour les principaux layouts de MLP, CNN et Transformer. Des variantes existent : Batch Renormalization, SyncBatchNorm, GroupNorm, InstanceNorm, RMSNorm avec paramètres additionnels, normalisations partielles et noyaux fusionnés. Leurs axes, estimations, statistiques mobiles et comportements numériques peuvent différer.

Les dérivations utilisent des statistiques empiriques calculées sur les axes précisés. Les exemples NumPy testent les formules dans des tableaux de précision float64 et ne garantissent pas le comportement de tous les backends, dtypes mixtes ou implémentations distribuées. Les effets sur la vitesse, la stabilité et la qualité dépendent du modèle et du protocole expérimental.

**Statut : rédigé et vérifié après revue scientifique indépendante.**

