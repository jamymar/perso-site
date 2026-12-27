---
id: deep-learning-vanishing-exploding-gradients
title: "Vanishing et exploding gradients"
duration: "4 h (dérivations, diagnostic et exercices)"
prerequisites:
  - "Jacobiennes, normes matricielles et règle de chaîne"
  - "Graphe de calcul et rétropropagation"
  - "Initialisation Xavier et He"
objectives:
  - "Relier les gradients profonds au produit de Jacobiennes et interpréter ses directions singulières."
  - "Dériver les facteurs de seconds moments vers l’avant et vers l’arrière sous hypothèses explicites."
  - "Reconnaître saturation, unités ReLU inactives et échelles de gradients problématiques."
  - "Utiliser des diagnostics par couche et expliquer ce que le clipping, les résidus et la normalisation corrigent ou ne corrigent pas."
status: "Rédigé — deux revues scientifiques indépendantes acceptées"
---

# Vanishing et Exploding Gradients

> **Idée centrale.** Dans un réseau profond, le gradient est transporté à travers un produit de Jacobiennes. Certaines directions peuvent être contractées de façon répétée et d’autres amplifiées. Les initialisations et architectures tentent de contrôler ces facteurs au départ; des diagnostics restent nécessaires pendant l’entraînement.

## I. Prérequis et lien avec les chapitres voisins

On suppose connus la dérivée d’une composition, les normes matricielles induites, la rétropropagation par VJP et les moments d’une couche dense. La [leçon native 02.02/02.06 sur le réseau et la rétropropagation](#/chapitre/02-02-reseaux-multicouches) explique comment calculer les adjoints sur un graphe. Le [chapitre 02.07, Initialisation Xavier et He](initialisation-xavier-he.md) dérive des variances de poids conçues pour contrôler les seconds moments au départ. Ici, nous suivons ce que produit leur composition en profondeur et comment reconnaître les échecs.

Les termes « gradient qui disparaît » et « gradient qui explose » décrivent une échelle observée : les dérivées rétropropagées deviennent très petites ou très grandes le long de certaines profondeurs ou directions. Ils ne désignent pas une panne unique. Une norme peut être grande dans une direction et petite dans une autre; le choix de la perte, la largeur, les biais, les données et le chemin du graphe comptent également.

## II. Notations d’un réseau profond

Considérons $L$ couches, avec $h^{(0)}=x$ et, pour $\ell=1,\ldots,L$,
\[
z^{(\ell)}=W^{(\ell)}h^{(\ell-1)}+b^{(\ell)},
\qquad
h^{(\ell)}=\phi_\ell(z^{(\ell)}).
\]
La largeur de la couche $\ell$ est $n_\ell$, donc $W^{(\ell)}\in\mathbb R^{n_\ell\times n_{\ell-1}}$. Les activations $\phi_\ell$ sont appliquées coordonnée par coordonnée. À un point où elles sont différentiables, posons
\[
D^{(\ell)}=\operatorname{diag}\bigl(\phi_\ell'(z^{(\ell)})\bigr),
\qquad
J^{(\ell)}=D^{(\ell)}W^{(\ell)}\in\mathbb R^{n_\ell\times n_{\ell-1}}.
\]
$J^{(\ell)}$ est la Jacobienne locale qui envoie une petite variation de $h^{(\ell-1)}$ sur celle de $h^{(\ell)}$. Aux points non différentiables de ReLU, les résultats classiques s’appliquent aux régions où le masque est fixé; un framework peut adopter une convention de sous-gradient au point anguleux.

Si $F(x)=h^{(L)}$, la règle de chaîne donne
\[
J_F(x)=J^{(L)}J^{(L-1)}\cdots J^{(1)}.
\]
Pour une perte scalaire $\mathcal L(F(x))$, en notant $g^{(L)}=\nabla_{h^{(L)}}\mathcal L$,
\[
\nabla_x\mathcal L=J_F(x)^\top g^{(L)}
=J^{(1)\top}\cdots J^{(L)\top}g^{(L)}.
\]
La rétropropagation multiplie les adjoints par les Jacobiennes transposées, dans l’ordre inverse des couches.

## III. Produit de Jacobiennes : borne exacte et lecture directionnelle

La norme spectrale est la norme induite par la norme euclidienne : $\|A\|_2=\sup_{\|v\|_2=1}\|Av\|_2$. Pour des matrices compatibles, la définition implique
\[
\|AB\|_2\leq\|A\|_2\,\|B\|_2.
\]
En répétant cette inégalité,
\[
\boxed{\|J_F(x)\|_2\leq\prod_{\ell=1}^{L}\|J^{(\ell)}\|_2.}
\]
C’est une borne déterministe; elle ne dit pas que l’égalité est atteinte. Pour tout vecteur de gradient de sortie,
\[
\|\nabla_x\mathcal L\|_2\leq\left(\prod_{\ell=1}^{L}\|J^{(\ell)}\|_2\right)\|g^{(L)}\|_2.
\]
Si chaque $J^{(\ell)}$ est injective (rang colonne maximal), sa plus petite valeur singulière $s_{\min}(J^{(\ell)})$ est positive et
\[
\|J_F(x)v\|_2\geq\left(\prod_{\ell=1}^{L}s_{\min}(J^{(\ell)})\right)\|v\|_2.
\]
Si une Jacobienne a un noyau non trivial, la borne inférieure disparaît et certaines directions peuvent être annulées exactement.

### Pourquoi regarder les valeurs singulières

Pour une Jacobienne $J$, les vecteurs singuliers droits sont des directions d’entrée. La valeur singulière associée indique le facteur local d’amplification de la variation dans cette direction. Une grande valeur singulière donne une direction qui peut exploser; une petite valeur donne une direction qui s’efface. Pour le gradient, les directions correspondantes sont transportées par $J^\top$.

Les valeurs singulières de produits ne sont en général pas les produits coordonnée par coordonnée des valeurs singulières locales : les directions privilégiées des facteurs peuvent tourner d’une couche à l’autre. Les normes fournissent des bornes robustes, mais elles peuvent être lâches. Des facteurs de norme proche de 1 constituent une intuition utile, pas la preuve que toutes les directions restent bien conditionnées.

## IV. Exemple numérique : un faible écart se multiplie

Dans un modèle scalaire, si chaque Jacobienne locale vaut un facteur constant $c$, le gradient transmis après $L$ couches est multiplié par $c^L$. Pour $L=50$ :

| Facteur local | Produit | Lecture |
|---:|---:|---|
| $0{,}9$ | $0{,}9^{50}\approx0{,}005154$ | le gradient ne conserve qu’environ $0{,}52\%$ de son amplitude initiale |
| $1$ | $1$ | amplitude conservée dans ce modèle scalaire seulement |
| $1{,}1$ | $1{,}1^{50}\approx117{,}39$ | l’amplitude est multipliée par plus de 117 |

En plusieurs dimensions, prenons pour chaque couche la Jacobienne fixe
\[
J=\begin{pmatrix}1{,}05&0\\0&0{,}8\end{pmatrix}.
\]
Après 30 couches, $J^{30}=\operatorname{diag}(1{,}05^{30},0{,}8^{30})\approx\operatorname{diag}(4{,}322,0{,}001238)$. Une même profondeur amplifie la première direction et réduit la seconde d’environ un facteur 808. Cet exemple est exact pour les Jacobiennes indiquées; les réseaux réels ont des Jacobiennes qui changent avec les couches et l’entrée.

## V. Propagation des seconds moments sous hypothèses

Les calculs de variance aident à choisir une échelle globale, mais ne décrivent pas chaque direction singulière. Considérons une couche $z_j=\sum_{i=1}^{n_{\ell-1}}W_{ji}h_i+b_j$. Au moment de l’initialisation, supposons les poids indépendants, centrés, de variance $\sigma_W^2$, indépendants du vecteur $h$, et supposons les seconds moments finis. Pour un biais déterministe,
\[
\operatorname{Var}(z_j)=\sigma_W^2\sum_i\mathbb E[h_i^2].
\]
Si les coordonnées ont le même second moment $q_h=\mathbb E[h_i^2]$, alors
\[
q_z=\mathbb E[z_j^2]=n_{\ell-1}\sigma_W^2q_h+b_j^2
\]
dans le cas où le biais déterministe vaut $b_j$ et $\mathbb E[z_j]=b_j$; si $b_j=0$, $q_z=n_{\ell-1}\sigma_W^2q_h$. (Avec un biais aléatoire indépendant, son second moment s’ajoute selon sa moyenne et sa variance.)

Définissons le facteur de second moment d’une activation par $\kappa_\phi=\mathbb E[\phi(Z)^2]/\mathbb E[Z^2]$, pour une variable $Z$ de la loi de préactivation considérée et un dénominateur non nul. Alors, sous l’approximation que les couches partagent un facteur comparable,
\[
q_{h^{(\ell)}}=\mathbb E[\phi(z^{(\ell)})^2]\approx\kappa_\phi q_{z^{(\ell)}},
\quad
q_{z^{(\ell+1)}}\approx n_\ell\sigma_{W,\ell+1}^2\kappa_\phi q_{z^{(\ell)}}.
\]
La récurrence composée est donc contrôlée par le produit des facteurs $n_\ell\sigma_{W,\ell+1}^2\kappa_\phi$. Pour ReLU appliquée à une préactivation symétrique de second moment fini, $\kappa_\phi=1/2$. Cela concerne le second moment, pas la variance de la sortie ReLU lorsque sa moyenne est non nulle.

### Facteur de second moment en rétropropagation

Écrivons $\delta^{(\ell)}=\nabla_{h^{(\ell)}}\mathcal L$. À travers la couche $\ell$,
\[
\delta_i^{(\ell-1)}=\sum_{j=1}^{n_\ell}W_{ji}^{(\ell)}\phi_\ell'(z_j^{(\ell)})\delta_j^{(\ell)}.
\]
Pour obtenir la récurrence de moments idéalisée, supposons des poids centrés indépendants de variance $\sigma_W^2$ et traitons les facteurs de poids, le masque local et le gradient aval comme factorisables; en particulier, le masque $\phi_\ell'(Z)$ est supposé indépendant de $\delta^{(\ell)}$. Supposons aussi des seconds moments de gradient identiques entre coordonnées. Le calcul conditionnel donne alors l’approximation
\[
q_{\delta^{(\ell-1)}}\approx n_\ell\sigma_W^2\,\mathbb E[\phi_\ell'(Z)^2]\,q_{\delta^{(\ell)}}.
\]
Cette factorisation est une hypothèse de propagation de moments, pas une égalité universelle. En particulier, le masque de la couche dépend de $z^{(\ell)}=W^{(\ell)}h^{(\ell-1)}+b^{(\ell)}$, donc son indépendance exacte avec $W^{(\ell)}$ n’est pas acquise; c’est une simplification de l’analyse d’initialisation. Le gradient aval dépend aussi des activations du réseau, et les poids appris ne sont généralement pas indépendants de tout ce qui les entoure. Pour ReLU avec une préactivation symétrique sans atome en zéro, $\mathbb E[\phi'(Z)^2]=1/2$. Le choix He en mode `fan_out` compense ce facteur dans le modèle simplifié; le chapitre 02.07 discute les hypothèses et le compromis avant/arrière.

## VI. Activations et mécanismes de disparition

### Sigmoid et tanh saturées

La sigmoid $s(z)=1/(1+e^{-z})$ a une dérivée $s(z)(1-s(z))\leq1/4$. Dans une composition dont toutes les préactivations sont localement au voisinage de zéro et dont les facteurs affines sont unitaires, la dérivée locale maximale vaut $1/4$ à chaque couche : six facteurs donnent $(1/4)^6=1/4096\approx2{,}44\times10^{-4}$. Avec des poids de norme assez grande, le produit peut au contraire être grand; le seul facteur de la sigmoid ne fixe donc pas le Jacobien complet.

Pour $\tanh(z)$, la dérivée vaut $1-\tanh^2(z)$. Elle vaut 1 en zéro, mais tend vers 0 en saturation. À $z=3$, $1-\tanh^2(3)\approx0{,}009866$. Si plusieurs préactivations d’un chemin restent dans cette zone, le produit des facteurs de dérivée de tanh est très petit; le gradient total s’atténue si les facteurs affines ne compensent pas cette contraction. En effet, la Jacobienne locale complète est $D^{(\ell)}W^{(\ell)}$, et la petite dérivée de tanh ne garantit pas à elle seule une faible norme de ce produit. Le point $z=3$ décrit une dérivée locale; il ne prétend pas que chaque couche d’un réseau donné y reste automatiquement.

### ReLU inactives et Leaky ReLU

ReLU a une dérivée 0 sur $z<0$ et 1 sur $z>0$. Si toutes les unités d’un chemin sont inactives au point considéré, la Jacobienne de ce chemin est nulle. Une unité est dite « morte » sur un ensemble de données lorsque ses préactivations restent négatives pour ces exemples : ses gradients locaux par rapport à ses poids et son biais sont nuls sur ces exemples. Cela ne signifie pas que toute unité inactive sur un lot est définitivement morte; d’autres données ou changements en amont peuvent déplacer ses préactivations.

Leaky ReLU utilise une pente $\alpha>0$ sur le demi-axe négatif. Elle évite le facteur exactement nul dans cette zone, mais un chemin qui reste négatif reçoit un facteur $\alpha^L$. Pour $\alpha=0{,}01$ et $L=20$, cela vaut $10^{-40}$. La pente non nulle élimine l’annulation exacte dans cet exemple, sans garantir une transmission utile.

## VII. Résidus et normalisations : aides conditionnelles

Un bloc résiduel $h_{\ell+1}=h_\ell+F_\ell(h_\ell)$ a pour Jacobienne locale $I+J_{F_\ell}$. L’identité fournit un chemin de gradient direct. Par inégalité triangulaire,
\[
\|I+J_F\|_2\leq1+\|J_F\|_2.
\]
Si $\|J_F\|_2<1$, l’inégalité inverse donne aussi $s_{\min}(I+J_F)\geq1-\|J_F\|_2$. C’est une borne locale utile. Répétée sur $L$ blocs, elle autorise encore des facteurs jusqu’à $(1+\varepsilon)^L$ et $(1-\varepsilon)^L$ si chaque branche résiduelle est bornée par $\varepsilon<1$; les additions ne rendent donc pas l’échelle stable par elles-mêmes. Une branche peut aussi annuler certaines directions lorsque son Jacobien n’est pas petit.

BatchNorm et LayerNorm contrôlent des statistiques d’activations selon leurs définitions et peuvent rendre l’entraînement plus stable dans certaines architectures. Leurs Jacobiennes incluent le centrage, la mise à l’échelle, les paramètres appris et, pour BatchNorm, les statistiques du lot pendant l’entraînement. Elles peuvent modifier ou coupler des directions et n’imposent pas que toutes les valeurs singulières de la Jacobienne du réseau valent 1. La normalisation est un outil architectural, pas un théorème général d’absence de gradients nuls ou explosifs.

## VIII. Diagnostiquer et limiter les gradients extrêmes

À un petit lot fixe, enregistrer pour chaque couche :

- le RMS des activations et préactivations, avec quelques quantiles;
- le RMS et la norme euclidienne du gradient d’activation;
- la norme du gradient des paramètres et le ratio $\|\nabla W^{(\ell)}\|_F/(\|W^{(\ell)}\|_F+\epsilon)$;
- pour ReLU, la proportion de préactivations négatives ou nulles; pour tanh/sigmoid, la fraction dans une zone saturée choisie et documentée;
- la fraction de gradients nuls et des quantiles robustes, afin qu’une moyenne ne masque pas une petite sous-population d’unités.

Comparer des gradients entre couches exige de fixer la réduction de la perte (somme ou moyenne), la taille du lot et la définition de norme. Une grande norme brute peut simplement venir d’un nombre plus grand de paramètres. Un gradient par paramètre ou une norme RMS complète mieux la lecture. Une analyse sur un lot est un diagnostic local, pas une preuve de ce qui arrive sur toute la distribution.

Le **clipping global par norme** transforme un gradient $g$ en
\[
g_{\rm clip}=g\,\min\!\left(1,\frac{\tau}{\|g\|_2+\epsilon}\right).
\]
Il borne la norme du gradient utilisé à environ $\tau$. Le clipping peut limiter une mise à jour anormalement grande; il ne restaure pas une information perdue par un gradient minuscule, ne corrige pas une Jacobienne singulière et ne garantit pas la convergence. Un clipping coordonnée par coordonnée peut en plus changer la direction du gradient; le clipping global par scalaire positif la conserve avant les effets numériques.

Un protocole pratique consiste à fixer un mini-lot, vérifier d’abord la chaîne de dimensions et la réduction de perte, afficher les RMS/quantiles couche par couche, puis comparer initialisations ou variantes architecturales sur le même lot. Des courbes sur plusieurs lots et graines sont ensuite utiles, mais restent des observations expérimentales.

## IX. Figure : circulation du signal et observation

```mermaid
flowchart LR
  X[Entree x] --> A[Jacobiennes locales]
  A[Jacobiennes locales] --> P[Produit en profondeur]
  P[Produit en profondeur] --> G[Gradient amont]
  W[Poids et activations] --> M[Moments avant et arriere]
  M[Moments avant et arriere] --> I[Initialisation et architecture]
  G[Gradient amont] --> D[Normes et quantiles observes]
```

Les identités de chaîne et les bornes de normes sont des résultats mathématiques. Une courbe de normes mesurée, l’effet d’une initialisation sur un entraînement particulier et l’efficacité du clipping sont des observations expérimentales à rapporter avec la configuration utilisée.

## X. Erreurs fréquentes

1. Confondre produit de Jacobiennes et produit scalaire de gradients couche par couche sans transposer ni respecter l’ordre.
2. Conclure qu’une grande norme spectrale implique que toutes les directions explosent; elle ne concerne que la direction maximale.
3. Multiplier les valeurs singulières locales comme si leurs directions restaient alignées; cette égalité n’est pas générale.
4. Traiter une récurrence de variance comme une identité exacte après entraînement, quand poids, activation et gradient peuvent être dépendants.
5. Utiliser $\operatorname{Var}(\operatorname{ReLU}(Z))=\operatorname{Var}(Z)/2$; le facteur $1/2$ usuel porte sur le second moment sous symétrie.
6. Croire que la pente Leaky ReLU garantit un gradient exploitable après beaucoup de couches; $\alpha^L$ peut être extrêmement petit.
7. Appeler « morte » toute unité ReLU inactive sur un mini-lot; le diagnostic concerne son comportement sur les entrées pertinentes et au cours du temps.
8. Supposer que les résidus ou la normalisation assurent à eux seuls des Jacobiennes isométriques.
9. Présenter le clipping comme un traitement du gradient qui disparaît; il ne fait que réduire les grands gradients.
10. Comparer des normes de gradients sans préciser la taille du lot, la réduction de perte, la largeur et le type de norme.
11. Confondre gradient du paramètre, gradient de l’activation et variation finie de la perte; ils répondent à des questions distinctes.
12. Déduire une garantie de convergence ou de généralisation d’un diagnostic d’échelle effectué à l’initialisation.

## XI. Exercices progressifs et corrigés

### Exercice 1 — Produit scalaire

Une chaîne scalaire a une dérivée locale constante $c=0{,}8$ par couche et contient 10 couches. Calculer le facteur de gradient.

**Correction.** Le produit vaut $0{,}8^{10}\approx0{,}107374$. Il reste environ $10{,}7\%$ de l’amplitude initiale.

### Exercice 2 — Amplification

Même question pour $c=1{,}05$ sur 20 couches.

**Correction.** $1{,}05^{20}\approx2{,}6533$; le facteur local seulement 5 % supérieur à 1 donne une amplification totale d’environ 2,65.

### Exercice 3 — Borne de norme

Si deux Jacobiennes ont les normes spectrales $2$ et $0{,}4$, donner une borne de la norme de leur produit.

**Correction.** Par sous-multiplicativité, $\|J_2J_1\|_2\leq2\times0{,}4=0{,}8$. La valeur réelle peut être plus petite.

### Exercice 4 — Deux directions

Pour $J=\operatorname{diag}(1{,}2,0{,}5)$ répété 5 fois, calculer les deux facteurs directionnels.

**Correction.** Ils valent $1{,}2^5=2{,}48832$ et $0{,}5^5=0{,}03125$. Les directions singulières s’amplifient et s’atténuent simultanément.

### Exercice 5 — Sigmoid au centre

Calculer le facteur dérivé par 4 couches où chaque préactivation vaut zéro et chaque poids scalaire vaut 1.

**Correction.** La dérivée de sigmoid en zéro est $1/4$. Le facteur local vaut donc $(1/4)^4=1/256\approx0{,}00390625$.

### Exercice 6 — Tanh saturée

À $z=2$, calculer la dérivée de tanh et expliquer l’effet de sa répétition sur un chemin de 8 couches où les poids scalaires sont unitaires.

**Correction.** $\tanh'(2)=1-\tanh^2(2)\approx0{,}07065$. Le produit local est environ $0{,}07065^8\approx6{,}2\times10^{-10}$. Cette valeur décrit l’hypothèse où les 8 préactivations rencontrent ce point.

### Exercice 7 — Un masque ReLU

Une couche a un masque dérivé $D=\operatorname{diag}(1,0,1)$ et une perturbation $u=(0,2,-1)^\top$ juste avant l’activation. Calculer $Du$.

**Correction.** $Du=(0,0,-1)^\top$. La coordonnée inactive est annulée localement; les deux autres conservent leur variation.

### Exercice 8 — Pente négative

Une direction reste sur la branche négative d’une Leaky ReLU de pente $0{,}2$ durant 6 couches. Quel est son facteur d’activation?

**Correction.** Il vaut $0{,}2^6=0{,}000064$. Une pente strictement positive n’empêche donc pas une forte atténuation.

### Exercice 9 — Facteur forward de ReLU

Supposer une préactivation symétrique de second moment $q_z=3$, fan-in 40, poids de variance $0{,}025$ avant la couche suivante. Calculer le second moment prédit de la prochaine préactivation.

**Correction.** ReLU transmet $q_h=q_z/2=1{,}5$. La récurrence donne $40(0{,}025)(1{,}5)=1{,}5$.

### Exercice 10 — Facteur backward

Pour une couche ReLU de fan-out 64, sous les hypothèses de moments indépendants, quelle variance de poids donne un facteur backward égal à 1 ?

**Correction.** Le facteur est $64\sigma_W^2(1/2)$. En l’égalant à 1, $\sigma_W^2=2/64=0{,}03125$.

### Exercice 11 — Bloc résiduel

Un bloc scalaire est $h_{\ell+1}=h_\ell+0{,}05h_\ell$. Donner son facteur local et le facteur après 10 blocs identiques.

**Correction.** Le facteur local est $1+0{,}05=1{,}05$; après 10 blocs, il vaut $1{,}05^{10}\approx1{,}6289$. Le chemin identité aide, mais l’écart se multiplie quand même.

### Exercice 12 — Clipping

Un gradient global a une norme de 12 et le seuil de clipping vaut 3. Donner le multiplicateur et la norme obtenue (en négligeant $\epsilon$).

**Correction.** Le multiplicateur est $3/12=0{,}25$ et la norme devient 3. Si la norme initiale était $10^{-8}$, le clipping ne l’aurait pas augmentée.

## XII. Bloc NumPy reproductible : produit de Jacobiennes et différences finies

Le premier calcul illustre l’accumulation d’un facteur légèrement inférieur ou supérieur à 1, puis un produit matriciel dans deux directions orthogonales. Le second compare un gradient obtenu par rétropropagation analytique dans un petit réseau tanh à une différence finie centrée. Cette vérification teste cet exemple numérique; elle n’établit pas une garantie pour les réseaux profonds.

```python
import numpy as np

# Accumulation exacte de facteurs locaux et d'une Jacobienne diagonale.
vanishing = 0.9**50
exploding = 1.1**50
J = np.diag([1.05, 0.8])
J30 = np.linalg.matrix_power(J, 30)
assert np.isclose(vanishing, 0.00515377520732012)
assert np.isclose(exploding, 117.39085287969579)
assert np.allclose(np.diag(J30), [1.05**30, 0.8**30])

# Petit réseau : deux couches tanh, sortie scalaire, gradient par règle de chaîne.
x = np.array([0.2, -0.4], dtype=float)
W1 = np.array([[0.7, -0.2], [0.1, 0.5], [-0.3, 0.8]])
b1 = np.array([0.05, -0.1, 0.2])
W2 = np.array([[0.4, -0.6, 0.3]])
b2 = np.array([0.07])

def forward(x_value):
    z1 = W1 @ x_value + b1
    h1 = np.tanh(z1)
    z2 = W2 @ h1 + b2
    y = np.tanh(z2)[0]
    return y, z1, h1, z2

y, z1, h1, z2 = forward(x)
delta_z2 = 1.0 - y**2
delta_h1 = W2.reshape(-1) * delta_z2
delta_z1 = delta_h1 * (1.0 - h1**2)
grad_analytic = W1.T @ delta_z1

eps = 1e-6
grad_fd = np.empty_like(x)
for i in range(x.size):
    direction = np.zeros_like(x)
    direction[i] = eps
    grad_fd[i] = (forward(x + direction)[0] - forward(x - direction)[0]) / (2 * eps)

np.testing.assert_allclose(grad_analytic, grad_fd, rtol=2e-6, atol=2e-8)
assert np.all(np.isfinite(grad_analytic))

print("0.9^50, 1.1^50:", vanishing, exploding)
print("diag(J^30):", np.diag(J30))
print("sortie et gradient analytique:", y, grad_analytic)
print("gradient par différences finies:", grad_fd)
print("erreur max:", float(np.max(np.abs(grad_analytic - grad_fd))))
```

## XIII. Sources consultées

| Référence | Lien | Usage et vérification |
|---|---|---|
| Pascanu, R., Mikolov, T. et Bengio, Y. (2013), “On the difficulty of training recurrent neural networks”, ICML 2013, PMLR 28(3). | [arXiv:1211.5063](https://arxiv.org/abs/1211.5063) | L’article écrit les contributions de gradient comme des produits de Jacobiennes et étudie l’atténuation/l’explosion dans les RNN; il motive aussi le clipping des gradients explosifs. Page et PDF consultés, HTTP 200. Le cadrage récurrent ne doit pas être confondu avec une preuve sur toute architecture feedforward. |
| Glorot, X. et Bengio, Y. (2010), “Understanding the difficulty of training deep feedforward neural networks”, AISTATS, PMLR 9, 249–256. | [Page et PDF PMLR](https://proceedings.mlr.press/v9/glorot10a.html) | Étude de saturation et des difficultés de propagation dans les réseaux profonds, ainsi que motivation d’une échelle d’initialisation; page accessible, HTTP 200. |
| He, K., Zhang, X., Ren, S. et Sun, J. (2015), “Delving Deep into Rectifiers: Surpassing Human-Level Performance on ImageNet Classification”, ICCV. | [arXiv:1502.01852](https://arxiv.org/abs/1502.01852) | Dérivations d’initialisation ReLU et propagation des seconds moments vers l’avant et vers l’arrière sous hypothèses simplificatrices; notice accessible, HTTP 200. |
| Ba, J. L., Kiros, J. R. et Hinton, G. E. (2016), “Layer Normalization”. | [arXiv:1607.06450](https://arxiv.org/abs/1607.06450) | Fonctionnement de LayerNorm et résultats expérimentaux sur la stabilisation de dynamiques cachées; page et PDF consultés, HTTP 200. Les performances décrites sont empiriques, non une garantie d’isométrie des Jacobiennes. |

## XIV. Limites et statut

Les produits de Jacobiennes et leurs bornes sont des identités ou inégalités locales exactes aux points différentiables considérés. Les récurrences de seconds moments supposent des poids indépendants et centrés, des activations de moments finis, des largeurs et lois suffisamment homogènes, et des hypothèses d’indépendance qui se dégradent après entraînement. Les valeurs singulières et les diagnostics dépendent de l’entrée, des paramètres, de la perte et de la couche mesurée.

Les exemples scalaires et diagonaux isolent le mécanisme de multiplication sans représenter toute l’organisation d’un réseau moderne. Résidus, normalisations, clipping et initialisations modifient certaines dynamiques, mais aucun d’eux ne garantit à lui seul un entraînement stable, une convergence ou une généralisation. Les résultats d’articles cités sont distingués des calculs théoriques; les observations empiriques doivent être reproduites avec leur architecture et leur protocole.

**Statut : rédigé et vérifié après deux revues scientifiques indépendantes.**
