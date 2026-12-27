---
id: deep-learning-residual-networks
title: "Réseaux résiduels"
duration: "4 h (dérivations, architectures et exercices)"
prerequisites:
  - "Réseaux multicouches et convolutionnels"
  - "Jacobiennes, règle de chaîne et gradients profonds"
  - "Initialisation Xavier/He et normalisation"
objectives:
  - "Écrire les blocs résiduels identité et projection avec des dimensions compatibles."
  - "Dériver le Jacobien d’un bloc résiduel et suivre sa contribution au gradient."
  - "Comparer pré-activation et post-activation sans promettre une isométrie globale."
  - "Évaluer bottlenecks, initialisation, normalisation et coûts selon leur placement."
status: "Rédigé — revue scientifique indépendante acceptée"
---

# Réseaux résiduels

Les chapitres sur les gradients profonds et l’initialisation Xavier/He décrivent respectivement les produits de Jacobiennes et l’échelle de départ des couches. Ici, on étudie comment les raccourcis changent ces produits et comment les dimensions, le placement des activations et le coût influencent un bloc réel.

> **Idée centrale.** Un bloc résiduel apprend une branche $F(x)$ ajoutée à un chemin de raccourci. Lorsque les dimensions correspondent et que ce chemin est l’identité, le Jacobien local vaut $I+J_F$ : le gradient reçoit une contribution directe et une contribution par la branche. Cette structure facilite certains chemins de propagation, sans garantir que toutes les directions restent bien conditionnées.

## I. Pourquoi ajouter un raccourci ?

Supposons que plusieurs couches doivent apprendre une transformation $H(x)$. Sans raccourci, elles modélisent directement $H$. Dans un bloc résiduel, on paramètre plutôt
\[
H(x)=x+F(x),\qquad F(x)=H(x)-x.
\]
Si la transformation voulue est proche de l’identité, la branche résiduelle peut apprendre une correction petite plutôt que reconstruire toute la transformation. C’est une paramétrisation, pas une contrainte : $F$ peut être grande, et l’optimum n’est pas nécessairement proche de l’identité.

Un **raccourci identité** recopie les valeurs de l’entrée. Un **bloc résiduel** combine ce chemin avec une branche apprise. Le calcul n’est pas une simple concaténation : les deux tenseurs sont additionnés élément par élément, donc ils doivent avoir la même forme à l’endroit de l’addition.

## II. Blocs et compatibilité des dimensions

### 1. Bloc à raccourci identité

Pour $x\in\mathbb R^d$, un bloc élémentaire s’écrit
\[
y=x+F(x;\theta),\qquad F(x;\theta)\in\mathbb R^d.
\]
Dans un réseau convolutionnel, si $x$ a forme $(B,C,H,W)$, la branche doit produire une sortie de même forme $(B,C,H,W)$ pour que l’addition soit définie. $B$ est le lot, $C$ le nombre de canaux et $H,W$ les dimensions spatiales.

Un bloc dense illustratif peut prendre
\[
F(x)=W_2\,\phi(W_1x+b_1)+b_2,
\]
où $W_1\in\mathbb R^{m\times d}$ et $W_2\in\mathbb R^{d\times m}$; la branche revient à la dimension $d$ avant addition. Dans un bloc convolutionnel de base, $F$ comprend souvent deux convolutions de forme compatible, avec normalisation et activation placées selon le type de bloc.

### 2. Projection lorsque les formes diffèrent

Si la branche transforme la résolution ou le nombre de canaux, on remplace parfois le chemin identité par une projection :
\[
y=P(x)+F(x),
\qquad P:\mathbb R^{d_{\rm in}}\to\mathbb R^{d_{\rm out}}.
\]
$P$ peut être une projection linéaire dense ou une convolution $1\times1$, éventuellement avec stride pour réduire la résolution. Un tenseur $(B,64,56,56)$ peut ainsi être projeté vers $(B,128,28,28)$ avec une convolution $1\times1$ de stride 2, pendant que $F(x)$ produit exactement la même forme.

Pour une convolution de noyau $k$, stride $s$, padding $p$ et dilation $d$, la taille spatiale d’une dimension devient
\[
H_{\rm out}=\left\lfloor\frac{H_{\rm in}+2p-d(k-1)-1}{s}+1\right\rfloor.
\]
Il faut contrôler les deux axes spatiaux et les canaux, pas seulement la forme du batch. Si la projection n’est pas l’identité, le raccourci ajoute des paramètres et son Jacobien n’est plus $I$.

### 3. Bottleneck

Un bottleneck convolutionnel courant utilise une réduction, une convolution spatiale étroite, puis une expansion :
\[
C_{\rm in}\xrightarrow{1\times1}C_b
\xrightarrow{3\times3}C_b
\xrightarrow{1\times1}C_{\rm out}.
\]
Dans une variante standard, $C_b$ vaut environ $C_{\rm out}/4$. La réduction et l’expansion sont des projections apprises dans la branche; elles ne remplacent pas nécessairement le raccourci identité. Si $C_{\rm in}=C_{\rm out}$ et que la résolution ne change pas, le raccourci peut rester identité. Au changement d’étage, une projection de raccourci met les formes en correspondance.

Les conventions exactes (facteur d’expansion, stride sur la première ou la deuxième convolution, normalisation) dépendent de la famille et de l’implémentation. Il ne faut pas inférer une forme à partir du seul mot « bottleneck ».

## III. Jacobien et propagation du gradient

Supposons $y=x+F(x)$ avec $x,y\in\mathbb R^d$ et $F$ différentiable au point considéré. Par dérivation de la somme,
\[
J_{\rm bloc}(x)=\frac{\partial y}{\partial x}=I+J_F(x).
\]
Pour une perte scalaire $\mathcal L(y)$ et $g_y=\nabla_y\mathcal L$,
\[
\nabla_x\mathcal L=(I+J_F(x))^\top g_y
=g_y+J_F(x)^\top g_y.
\]
Le premier terme traverse le raccourci identité; le second traverse la branche résiduelle. Cette identité est exacte pour le bloc identité sans opération après l’addition.

Avec projection, la formule devient
\[
J_{\rm bloc}=J_P+J_F,
\qquad \nabla_x\mathcal L=(J_P+J_F)^\top g_y.
\]
Avec une porte scalaire $\alpha$, $y=x+\alpha F(x)$ donne $J=I+\alpha J_F$. Si une activation $\phi$ suit l’addition, comme dans un bloc post-activation,
\[
y=\phi(x+F(x)),\qquad J_{\rm bloc}=D_\phi(x+F(x))(I+J_F(x)).
\]
La dérivée $D_\phi$ peut annuler certaines coordonnées, même si le chemin avant l’activation contenait $I$.

### Une borne locale, pas une garantie globale

La norme spectrale de $J_F$ donne
\[
\|I+J_F\|_2\leq 1+\|J_F\|_2.
\]
Si $\|J_F\|_2\leq\varepsilon<1$, l’inégalité triangulaire inverse implique aussi
\[
s_{\min}(I+J_F)\geq1-\varepsilon,
\qquad s_{\max}(I+J_F)\leq1+\varepsilon.
\]
Le bloc est alors localement proche d’une isométrie au sens de ces bornes. Sans hypothèse sur $J_F$, l’identité n’empêche pas une amplification ni une annulation : pour $F(x)=-x$, $J_F=-I$ et $I+J_F=0$. En dimension 2, $J_F=\operatorname{diag}(-1,0{,}2)$ annule la première direction et amplifie la seconde par $1{,}2$.

Les valeurs singulières de $I+J_F$ ne s’obtiennent pas en ajoutant 1 aux valeurs singulières de $J_F$ en général. L’orientation des directions compte. Pour une pile de blocs identités,
\[
J_{\rm total}=(I+J_{F_L})\cdots(I+J_{F_1}),
\]
et ces facteurs peuvent encore contracter, amplifier ou tourner les directions. Un chemin direct est disponible dans la formule, mais la somme avec la branche peut aussi produire une cancellation.

## IV. Post-activation et pré-activation

### 1. Post-activation

Dans le bloc ResNet original, un schéma de base est
\[
y=\operatorname{ReLU}(x+F(x)).
\]
La branche $F$ contient ses couches convolutionnelles, normalisations et activations internes; la somme est suivie d’une ReLU. À un point différentiable, $J_y=D_{\rm ReLU}(x+F(x))(I+J_F)$. Le chemin identité est pur jusqu’à la somme, puis la ReLU post-addition peut mettre des coordonnées à zéro.

### 2. Pré-activation

Dans un bloc pré-activation, les opérations de normalisation et d’activation sont placées avant les couches apprises de la branche, et l’addition n’est pas suivie d’une ReLU dans le bloc. Notons $A(x)=\operatorname{ReLU}(\operatorname{BN}(x))$ une pré-activation typique; alors
\[
y=x+F(A(x);\theta).
\]
Pour un raccourci identité, $J_y=I+J_{F\circ A}$, où $A$ désigne les pré-activations internes à la branche. La branche peut être non linéaire; le chemin additionnel reste identité. À une transition de dimension avec projection, le chemin direct est $P$ et non $I$.

La pré-activation est une conception précise, non une propriété de tout réseau résiduel. Son placement de normalisation, la ReLU éventuellement présente à l’entrée/sortie du réseau et les transitions d’étage doivent être lus dans l’architecture. Les comparaisons de He et al. sont empiriques sur des architectures et jeux de données donnés; elles ne prouvent pas qu’un placement est optimal pour toute tâche.

## V. Initialisation et branches profondes

Si $J_F$ est de petite norme au départ, $I+J_F$ est localement proche de $I$. Cela motive les méthodes qui réduisent l’échelle initiale de la branche ou apprennent une porte. Une initialisation He dans les convolutions de $F$ contrôle certains seconds moments des couches; elle ne garantit pas à elle seule une petite norme spectrale de toute la branche composée.

Un dernier facteur de branche nul peut démarrer un bloc à l’identité, mais le placement compte. Dans $y=x+\alpha F(x;\theta)$, avec $\alpha=0$, $\partial y/\partial x=I$ au départ. En revanche,
\[
\frac{\partial\mathcal L}{\partial\theta}
=\alpha\left(\frac{\partial F}{\partial\theta}\right)^\top g_y=0
\]
à cet instant; la porte peut recevoir un gradient si $F(x)$ n’est pas nul. Mettre à zéro le dernier scale de normalisation d’une branche produit une situation analogue pour les poids en amont. Dans un bloc post-activation, $\operatorname{ReLU}(x+0)$ n’est pas l’identité sur les coordonnées négatives.

Fixup est un exemple de stratégie de redimensionnement de branche conçue pour entraîner des réseaux résiduels très profonds sans normalisation dans les expériences rapportées par ses auteurs. Ce résultat est associé à un protocole, une architecture et une régularisation donnés; ce n’est pas une loi universelle de mise à l’échelle. D’autres modèles utilisent BatchNorm, LayerNorm, des portes apprises ou des facteurs dépendant de la profondeur. Il faut relier tout choix au Jacobien et au protocole de l’architecture concernée.

## VI. Normalisation, activation et limites pratiques

BatchNorm normalise des statistiques calculées sur le lot pendant l’entraînement et utilise des statistiques estimées en évaluation. Sa Jacobienne peut coupler exemples d’un lot et dépend de la variance normalisée, des paramètres appris et de la taille du lot. LayerNorm normalise les dimensions choisies par exemple plutôt que les statistiques du lot, mais modifie aussi le Jacobien. Aucune des deux méthodes n’impose que toutes les valeurs singulières du bloc valent 1.

Une activation dans $F$ transforme la correction apprise; une activation après la somme transforme également le chemin combiné. La différence est visible dans les produits de Jacobiennes. Une normalisation ou une activation peut rendre l’optimisation plus facile dans des configurations observées, mais ne garantit ni une isométrie, ni la préservation de chaque direction, ni une généralisation meilleure.

### Coût de calcul et mémoire

Le raccourci identité n’a pas de poids appris et l’addition coûte un nombre d’opérations proportionnel au nombre d’éléments de la sortie. Il consomme néanmoins bande passante et peut imposer de conserver l’entrée jusqu’à l’addition. Une projection ajoute ses poids et multiplications; une convolution $1\times1$ avec stride ajoute également une transformation spatiale.

À résolution fixe, considérons une branche bottleneck de $256$ canaux vers $64$, puis $64$ canaux, puis $256$ : sans biais, elle utilise
\[
256\cdot64+9\cdot64\cdot64+64\cdot256=69\,632
\]
poids entraînables de branche (deux convolutions $1\times1$ et une $3\times3$, sans biais). Un seul $3\times3$ dense $256\to256$ compte $9\cdot256^2=589\,824$ poids. Ces nombres comparent ces opérateurs de branche, pas les performances complètes ni toutes les additions/normalisations. Les couches $1\times1$ ont leur coût, et la mémoire des activations, la disposition des tenseurs, la taille du lot et l’accélérateur influencent le coût réel.

## VII. Exemples chiffrés

### Exemple 1 — amplification et cancellation

Pour un bloc scalaire $y=x+ax=(1+a)x$, le Jacobien vaut $1+a$.

- Si $a=0{,}1$, le gradient est multiplié par $1{,}1$; après 20 blocs identiques, $1{,}1^{20}\approx6{,}7275$.
- Si $a=-0{,}1$, le facteur est $0{,}9$; après 20 blocs, $0{,}9^{20}\approx0{,}12158$.
- Si $a=-1$, la branche annule exactement le raccourci : $J=1-1=0$.

La présence de $x$ dans l’expression ne garantit donc pas que le facteur soit proche de 1.

### Exemple 2 — effet directionnel

Soit $J_F=\operatorname{diag}(-0{,}3,0{,}2)$. Alors
\[
J_{\rm bloc}=I+J_F=\operatorname{diag}(0{,}7,1{,}2).
\]
Les valeurs singulières sont $0{,}7$ et $1{,}2$: une direction s’atténue, l’autre s’amplifie. $\|J_F\|_2=0{,}3$ donne les bornes $0{,}7\le s\le1{,}3$; ici elles contiennent les deux valeurs sans être toutes deux atteintes.

### Exemple 3 — projection de dimensions

Une entrée convolutionnelle $(B,64,56,56)$ et une branche d’étage $(B,128,28,28)$ ne peuvent pas être additionnées directement. Une projection de raccourci $1\times1$, stride 2, peut produire $(B,128,28,28)$. La dérivée du bloc devient $J_P+J_F$, qui ne bénéficie pas de la contribution $I$ d’un raccourci identité.

## VIII. Figure : chemin identité et branche résiduelle

```mermaid
flowchart LR
  X[Entree x] --> I[Chemin identite]
  X[Entree x] --> F[Branche residuelle F]
  I[Chemin identite] --> S[Somme x plus F x]
  F[Branche residuelle F] --> S[Somme x plus F x]
  S[Somme x plus F x] --> J[Jacobienne I plus JF]
  J[Jacobienne I plus JF] --> G[Gradient transmis]
```

Le calcul avant envoie l’entrée au chemin direct et à la branche apprise. Le gradient reçu à la somme est retransmis par les deux dérivées locales; en post-activation, une dérivée d’activation supplémentaire intervient après la somme.

## IX. Erreurs fréquentes

1. Ajouter des tenseurs de formes différentes sans projection ni transformation compatible.
2. Appeler « identité » un raccourci projeté; sa Jacobienne est $J_P$, pas $I$.
3. Écrire $J_{\rm bloc}=I+J_F$ après une activation post-somme sans le facteur $D_\phi$.
4. Conclure qu’un raccourci garantit des gradients non nuls; la branche peut annuler l’identité et les activations peuvent fermer des directions.
5. Ajouter des valeurs singulières comme des scalaires; orientation et alignement des directions comptent.
6. Inférer la stabilité d’une pile depuis une seule borne locale; les facteurs se multiplient et peuvent tourner.
7. Confondre pré-activation avec « toutes les activations supprimées »; elles sont déplacées avant les transformations de la branche.
8. Supposer qu’un bottleneck réduit tout coût par quatre; les projections $1\times1$, la convolution centrale, la résolution et les canaux déterminent le total.
9. Dire qu’un dernier scale de branche nul est sans effet sur l’apprentissage; les gradients des poids précédents peuvent être nuls au premier passage.
10. Présenter l’effet de BatchNorm comme une garantie d’isométrie; sa Jacobienne dépend du batch et des paramètres appris.
11. Comparer les résultats de ResNet et pré-activation sans préciser données, profondeur, normalisation et protocole.
12. Confondre les gains expérimentaux d’une architecture avec une preuve mathématique que toute tâche bénéficie des résidus.

## X. Exercices progressifs et corrigés

### Exercice 1 — Vérifier l’addition

Un bloc reçoit $x\in\mathbb R^{32}$ et la branche produit $F(x)\in\mathbb R^{64}$. Le raccourci identité est-il valide ?

**Correction.** Non. Les dimensions diffèrent; il faut ramener les deux branches à une même dimension, par exemple projeter $x$ vers $\mathbb R^{64}$.

### Exercice 2 — Projection convolutionnelle

Une entrée a forme $(B,48,32,32)$ et la sortie voulue $(B,96,16,16)$. Quelle projection simple peut adapter le raccourci ?

**Correction.** Une convolution $1\times1$ de $48$ vers $96$ canaux avec stride 2 produit la forme requise, sous le padding/layout choisi. L’addition reste impossible tant que la branche n’a pas elle aussi cette forme.

### Exercice 3 — Jacobien scalaire

Pour $F(x)=0{,}25x$, calculer le Jacobien du bloc identité et le facteur de gradient.

**Correction.** $J_F=0{,}25$, donc $J_{\rm bloc}=1+0{,}25=1{,}25$. Le gradient est multiplié par $1{,}25$ localement.

### Exercice 4 — Gradient d’un bloc

Si $J_F=\begin{bmatrix}0&1\\-0{,}5&0\end{bmatrix}$ et $g_y=(2,4)^\top$, calculer $g_x$.

**Correction.** $g_x=(I+J_F)^Tg_y$. $I+J_F=\begin{bmatrix}1&1\\-0{,}5&1\end{bmatrix}$, donc $g_x=\begin{bmatrix}1&-0{,}5\\1&1\end{bmatrix}(2,4)^\top=(0,6)^\top$.

### Exercice 5 — Annulation

Quel résidu scalaire rend le Jacobien d’un bloc identité nul au point considéré ?

**Correction.** Il faut $J_F=-1$. Par exemple $F(x)=-x$ donne $y=0$ et $J=1-1=0$.

### Exercice 6 — Borne singulière

Si $\|J_F\|_2\le0{,}2$, donner une borne inférieure sur $s_{\min}(I+J_F)$ et une borne supérieure sur $s_{\max}$.

**Correction.** Comme $0{,}2<1$, $s_{\min}\ge1-0{,}2=0{,}8$ et $s_{\max}\le1+0{,}2=1{,}2$.

### Exercice 7 — Pile de blocs scalaires

Chaque résidu vaut $F(x)=0{,}05x$. Quel est le facteur de gradient après 10 blocs identiques ?

**Correction.** Le facteur local vaut $1{,}05$. Après 10 blocs, il vaut $1{,}05^{10}\approx1{,}6289$.

### Exercice 8 — Post-activation

Écrire le Jacobien de $y=\operatorname{ReLU}(x+F(x))$ à un point où la ReLU est différentiable.

**Correction.** $J_y=D_{\rm ReLU}(x+F(x))(I+J_F)$. Le masque ReLU peut supprimer des coordonnées après la somme.

### Exercice 9 — Coût d’un bottleneck

Pour $256\to64\to64\to256$ avec noyaux $1\times1,3\times3,1\times1$, compter les poids sans biais.

**Correction.** $256\cdot64+9\cdot64^2+64\cdot256=16\,384+36\,864+16\,384=69\,632$ poids.

### Exercice 10 — Porte initialisée à zéro

Pour $y=x+\alpha F(x;\theta)$, que vaut le Jacobien par rapport à $x$ quand $\alpha=0$ ? Que vaut alors le gradient des paramètres $\theta$ au premier passage ?

**Correction.** $J_x=I+\alpha J_F=I$. Le gradient $\nabla_\theta\mathcal L=\alpha J_{F,\theta}^Tg$ vaut zéro à cet instant; la porte $\alpha$ peut néanmoins recevoir un gradient si $F(x;\theta)\ne0$.

### Exercice 11 — Pré-activation

Dans $y=x+F(A(x))$, où se trouve la transformation $A$ et quel est le Jacobien si le raccourci est identité ?

**Correction.** $A$ est dans la branche avant les couches apprises; il peut contenir normalisation et activation. $J_y=I+J_{F\circ A}$, car aucune activation ne suit la somme dans le schéma pré-activation considéré.

### Exercice 12 — Portée d’un résultat

Une étude montre qu’une variante pré-activation améliore l’erreur test d’un ResNet donné. Est-ce une preuve que la pré-activation est toujours meilleure ?

**Correction.** Non. C’est une observation pour une architecture, des données et un protocole particuliers. L’identité de la chaîne de gradient est mathématique; le gain de performance doit être reproduit et ne s’étend pas automatiquement à toute tâche.

## XI. Bloc NumPy reproductible : Jacobien résiduel et différences finies

Le bloc compare le Jacobien analytique d’un petit bloc identité à une différence finie directionnelle. Il vérifie aussi la borne singulière pour une branche contractive, les facteurs d’une pile scalaire et la forme d’un raccourci projeté. Ces calculs contrôlent les exemples, sans établir de garantie pour toute architecture.

```python
import numpy as np

# Petit bloc y = x + W2 @ tanh(W1 @ x + b1) + b2.
x = np.array([0.2, -0.4])
W1 = np.array([[0.7, -0.2], [0.1, 0.5], [-0.3, 0.8]])
b1 = np.array([0.05, -0.1, 0.2])
W2 = np.array([[0.4, -0.6, 0.3], [0.2, 0.1, -0.5]])
b2 = np.array([0.03, -0.08])

def residual_block(value):
    hidden = np.tanh(W1 @ value + b1)
    return value + W2 @ hidden + b2

hidden = np.tanh(W1 @ x + b1)
J_branch = W2 @ (np.diag(1.0 - hidden**2) @ W1)
J_block = np.eye(x.size) + J_branch
upstream = np.array([0.7, -1.2])
grad_analytic = J_block.T @ upstream

eps = 1e-6
grad_fd = np.empty_like(x)
for i in range(x.size):
    direction = np.zeros_like(x)
    direction[i] = eps
    loss_plus = np.dot(upstream, residual_block(x + direction))
    loss_minus = np.dot(upstream, residual_block(x - direction))
    grad_fd[i] = (loss_plus - loss_minus) / (2.0 * eps)
np.testing.assert_allclose(grad_analytic, grad_fd, rtol=2e-6, atol=2e-8)

# Directional singular values of I + J_F and local norm bounds.
J_branch_diag = np.diag([-0.3, 0.2])
J_residual = np.eye(2) + J_branch_diag
singular_values = np.linalg.svd(J_residual, compute_uv=False)
np.testing.assert_allclose(singular_values, [1.2, 0.7])
assert singular_values.min() >= 1.0 - np.linalg.norm(J_branch_diag, 2)
assert singular_values.max() <= 1.0 + np.linalg.norm(J_branch_diag, 2)

# Scalar repeated blocks and exact cancellation.
assert np.isclose(1.1**20, 6.7274999493256)
assert np.isclose(0.9**20, 0.12157665459056935)
assert 1.0 + (-1.0) == 0.0

# A projection shortcut is dimensioned separately from the residual branch.
P = np.array([[1.0, 0.0], [0.0, 1.0], [1.0, -1.0]])  # R^2 -> R^3
x_small = np.array([0.5, -0.25])
projected = P @ x_small
residual_out = np.array([0.1, 0.2, 0.3])
assert projected.shape == residual_out.shape == (3,)
output_projected = projected + residual_out
np.testing.assert_allclose(output_projected, [0.6, -0.05, 1.05])

print("gradient analytique / différences finies:", grad_analytic, grad_fd)
print("singular values I + JF:", singular_values)
print("pile scalaire 1.1^20 / 0.9^20:", 1.1**20, 0.9**20)
print("projection et addition:", output_projected)
```

## XII. Sources primaires consultées et portée

| Référence | Lien vérifié | Apport et limite |
|---|---|---|
| He, K., Zhang, X., Ren, S. et Sun, J. (2016), “Deep Residual Learning for Image Recognition”, CVPR | [arXiv:1512.03385](https://arxiv.org/abs/1512.03385) | Définition des blocs résiduels, raccourcis identité et projections lorsque les dimensions changent; architecture post-activation et résultats ImageNet/CIFAR. Article et PDF consultés, HTTP 200. Les performances sont expérimentales. |
| He, K., Zhang, X., Ren, S. et Sun, J. (2016), “Identity Mappings in Deep Residual Networks”, ECCV | [arXiv:1603.05027](https://arxiv.org/abs/1603.05027) | Analyse de propagation par chemins identité et conception pré-activation; article et PDF consultés, HTTP 200. Les comparaisons de profondeur/erreur restent liées aux protocoles des auteurs. |
| Ioffe, S. et Szegedy, C. (2015), “Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift”, ICML | [PMLR 37](https://proceedings.mlr.press/v37/ioffe15.html) · [PDF](https://proceedings.mlr.press/v37/ioffe15.pdf) | Définition et motivation de BatchNorm, placement dans les réseaux; article et PDF consultés, HTTP 200. L’effet empirique ne donne pas une garantie d’isométrie. |
| Zhang, H., Dauphin, Y. N. et Ma, T. (2019), “Fixup Initialization: Residual Learning Without Normalization”, ICLR | [arXiv:1901.09321](https://arxiv.org/abs/1901.09321) | Exemple de redimensionnement des branches profondes sans normalisation; article et PDF consultés, HTTP 200. Les résultats rapportés sont empiriques et propres aux configurations évaluées. |

Les équations de Jacobien et les bornes sont dérivées dans le chapitre. Les sources sont utilisées pour les familles d’architectures et résultats publiés, sans convertir une observation sur un benchmark en théorème général.

## XIII. Limites et statut

Les identités $J=I+J_F$ et $J=P+J_F$ supposent des formes compatibles et la différentiabilité au point considéré. Pour ReLU aux points anguleux, une convention de sous-gradient est nécessaire. La stabilité d’une pile dépend de la composition de ses Jacobiennes, de l’entrée, des paramètres, de l’activation après la somme, des normalisations et des dimensions.

Les bottlenecks échangent le coût des convolutions larges contre des projections et convolutions étroites. Les additions identité ajoutent du calcul mémoire même sans poids. Les bénéfices d’optimisation, de généralisation et de vitesse dépendent de l’architecture et du protocole expérimental; le bloc résiduel seul n’assure pas une convergence, une isométrie ou une meilleure performance.

**Statut : rédigé et vérifié après revue scientifique indépendante.**
