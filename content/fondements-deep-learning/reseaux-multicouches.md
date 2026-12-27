---
id: deep-learning-multilayer-networks
title: "Réseaux multicouches"
duration: "5 h (cours, démonstrations et exercices)"
prerequisites:
  - "Transformations linéaires, matrices et fonctions composées"
  - "Dérivées partielles et règle de chaîne"
  - "Fonctions de perte et optimisation par gradient"
objectives:
  - "Écrire un réseau dense multicouche avec des dimensions cohérentes."
  - "Calculer une propagation avant et le nombre de paramètres."
  - "Expliquer le rôle des non-linéarités et illustrer le pouvoir de composition."
  - "Dériver la rétropropagation d’une couche et de deux couches."
  - "Relier initialisation, saturation et propagation des gradients."
status: "Accepté après revue scientifique indépendante"
---

# Réseaux multicouches

> **Idée centrale.** Un réseau dense multicouche compose des applications affines et des non-linéarités. Sans activation non linéaire entre couches, toutes les matrices se multiplient en une seule transformation affine : empiler des matrices seul n’augmente pas la classe de fonctions représentables. La profondeur devient expressive grâce à la composition non linéaire, tandis que le calcul du gradient réutilise la règle de chaîne en sens inverse.

## I. Architecture et conventions de dimensions

Soit une entrée colonne $a^{(0)}=x\in\mathbb R^{n_0}$. Pour la couche $\ell=1,\ldots,L$, on définit
\[
z^{(\ell)}=W^{(\ell)}a^{(\ell-1)}+b^{(\ell)},\qquad
 a^{(\ell)}=\phi_\ell(z^{(\ell)}),
\]
où
\[
W^{(\ell)}\in\mathbb R^{n_\ell\times n_{\ell-1}},\quad
b^{(\ell)}\in\mathbb R^{n_\ell},\quad
z^{(\ell)},a^{(\ell)}\in\mathbb R^{n_\ell}.
\]
La fonction $\phi_\ell$ est appliquée coordonnée par coordonnée, sauf indication différente. Elle peut être ReLU, tanh, sigmoid ou l’identité. Le dernier niveau est souvent une sortie affine (régression, logits de classification), suivie éventuellement d’une transformation adaptée à la perte, comme un softmax. Ici $L$ compte les couches affines; le nombre de couches cachées est généralement $L-1$ si la dernière est la sortie.

Les termes $b^{(\ell)}$ sont les **biais** de couche : ils décalent les préactivations et ne sont pas un biais statistique ou une erreur du modèle. La dimension de chaque biais doit correspondre au nombre de neurones de la couche.

Pour un réseau entièrement connecté, le nombre total de paramètres entraînables est
\[
N_{\mathrm{param}}=\sum_{\ell=1}^{L}n_\ell n_{\ell-1}+\sum_{\ell=1}^{L}n_\ell
=\sum_{\ell=1}^{L}n_\ell(n_{\ell-1}+1),
\]
si chaque couche possède un biais. La formule change si des biais sont omis ou si des poids sont partagés.

### Exemple de dimensions

Pour une architecture $3\to4\to2$, $W^{(1)}$ est de taille $4\times3$, $b^{(1)}\in\mathbb R^4$, $W^{(2)}$ est $2\times4$ et $b^{(2)}\in\mathbb R^2$. Il y a $4(3+1)+2(4+1)=16+10=26$ paramètres. L’entrée est de longueur 3, la sortie de longueur 2.

En calcul par lots, une bibliothèque peut stocker les exemples en lignes : si $X\in\mathbb R^{B\times n_0}$, alors l’expression équivalente est $Z^{(\ell)}=A^{(\ell-1)}(W^{(\ell)})^\top+ (b^{(\ell)})^\top$. La convention en colonnes ci-dessus est celle utilisée dans les démonstrations.

## II. Composition affine et rôle des activations

### Plusieurs couches affines se réduisent à une

Considérons deux couches sans activation intermédiaire :
\[
z^{(1)}=W^{(1)}x+b^{(1)},\qquad
z^{(2)}=W^{(2)}z^{(1)}+b^{(2)}.
\]
En substituant la première dans la seconde,
\[
z^{(2)}=W^{(2)}W^{(1)}x+W^{(2)}b^{(1)}+b^{(2)}.
\]
C’est une seule application affine $x\mapsto W_{\mathrm{eff}}x+b_{\mathrm{eff}}$, avec $W_{\mathrm{eff}}=W^{(2)}W^{(1)}$. Une composition de n’importe quel nombre de couches affines est encore affine par induction. Les activations non linéaires empêchent en général cette réduction.

### Calcul de sortie contrôlable

Prenons $x=(1,-1)^\top$, une couche cachée ReLU et une sortie affine :
\[
W^{(1)}=\begin{bmatrix}1&2\\-1&1\end{bmatrix},\quad
b^{(1)}=\begin{bmatrix}2\\3\end{bmatrix},\quad
W^{(2)}=\begin{bmatrix}2&-1\end{bmatrix},\quad b^{(2)}=0{,}5.
\]
La préactivation cachée est
\[
z^{(1)}=\begin{bmatrix}1&2\\-1&1\end{bmatrix}
\begin{bmatrix}1\\-1\end{bmatrix}+\begin{bmatrix}2\\3\end{bmatrix}
=\begin{bmatrix}-1\\-2\end{bmatrix}+\begin{bmatrix}2\\3\end{bmatrix}
=\begin{bmatrix}1\\1\end{bmatrix}.
\]
Comme les deux entrées à ReLU sont positives, $a^{(1)}=(1,1)^\top$. La sortie vaut $2(1)-1(1)+0{,}5=1{,}5$.

## III. Exemple démontré d’expressivité de la profondeur

On note $\rho(u)=\max(u,0)$ la ReLU. Définissons la fonction « tente »
\[
T(x)=2\rho(x)-4\rho(x-\tfrac12)+2\rho(x-1).
\]
Sur $[0,1/2]$, $T(x)=2x$; sur $[1/2,1]$, $T(x)=2-2x$; en dehors de $[0,1]$, elle vaut 0. Elle monte donc de 0 à 1 puis redescend à 0. C’est une couche ReLU de largeur 3 suivie d’une combinaison affine.

La composition $T^{\circ q}=T\circ T\circ\cdots\circ T$ de $q$ copies contient $2^q$ segments affines sur $[0,1]$. On le voit par récurrence : chaque segment monotone de $T^{\circ q}$ parcourt $[0,1]$; la copie suivante de $T$ le coupe en deux parties montante et descendante. Les valeurs aux points $k/2^q$, pour $k=0,\ldots,2^q$, alternent entre 0 et 1. Par exemple, $T^{\circ2}$ vaut $(0,1,0,1,0)$ aux points $(0,1/4,1/2,3/4,1)$.

Chaque copie de $T$ utilise trois neurones ReLU dans une couche cachée; empiler $q$ copies donne $q$ couches cachées ReLU de largeur 3, suivies d’une sortie affine, soit $q+1$ couches affines selon la convention de la section I et $3q$ neurones cachés. Une architecture avec une seule couche cachée de largeur $m$ et une sortie affine est une somme de $m$ ReLU d’affines scalaires; elle a au plus $m$ points de rupture, donc au plus $m+1$ segments affines. Pour représenter $T^{\circ q}$ exactement sur $[0,1]$, il lui faut donc au moins $2^q-1$ unités cachées. Cet exemple précis montre comment la profondeur peut représenter certaines fonctions à nombreuses régions linéaires avec moins d’unités cachées : pour $q=4$, 12 unités cachées sur quatre couches cachées contre au moins 15 dans une couche cachée; pour $q=10$, 30 contre au moins 1023. Il ne dit pas que tout problème bénéficie de la profondeur ni que l’entraînement trouvera automatiquement cette représentation.

## IV. Rétropropagation : une couche

Soit une couche affine $z=Wx+b$ et une perte scalaire $\mathcal L(z,y)$. Définissons l’adjoint ou erreur de sortie
\[
\delta=\nabla_z\mathcal L\in\mathbb R^{n_{\mathrm{out}}}.
\]
Une petite variation vérifie $dz=(dW)x+db+Wdx$. En différentiant la perte,
\[
d\mathcal L=\delta^\top dz
=\delta^\top(dW)x+\delta^\top db+\delta^\top Wdx.
\]
En identifiant les coefficients des variations indépendantes,
\[
\boxed{\nabla_W\mathcal L=\delta x^\top,\qquad
\nabla_b\mathcal L=\delta,\qquad
\nabla_x\mathcal L=W^\top\delta.}
\]
Le gradient de la matrice est un produit extérieur de forme $n_{\mathrm{out}}\times n_{\mathrm{in}}$, identique à la forme de $W$. Pour un lot d’exemples, les contributions $\delta_i$ au gradient du biais s’agrègent : elles sont sommées si la perte du lot est une somme, et moyennées si elle est réduite par la moyenne. Avec une perte pondérée $B^{-1}\sum_iw_i\ell_i$, la contribution est $B^{-1}\sum_iw_i\delta_i$.

## V. Rétropropagation : deux couches

Pour un réseau à une couche cachée,
\[
z_1=W_1x+b_1,\quad a_1=\phi(z_1),\quad
z_2=W_2a_1+b_2,\quad\mathcal L=\ell(z_2,y),
\]
on calcule d’abord $\delta_2=\nabla_{z_2}\ell$. La dérivée se propage en arrière :
\[
\boxed{\delta_1=(W_2^\top\delta_2)\odot\phi'(z_1),}
\]
où $\odot$ désigne le produit coordonnée par coordonnée. Alors
\[
\nabla_{W_2}\mathcal L=\delta_2a_1^\top,\quad
\nabla_{b_2}\mathcal L=\delta_2,\quad
\nabla_{W_1}\mathcal L=\delta_1x^\top,\quad
\nabla_{b_1}\mathcal L=\delta_1.
\]
C’est la règle de chaîne organisée pour réutiliser les calculs intermédiaires. Le calcul avant conserve préactivations et activations nécessaires; le calcul arrière transmet un adjoint de chaque couche à la précédente.

### Calcul numérique des gradients

Reprenons le réseau de la section II et la perte quadratique $\mathcal L=\frac12(\widehat y-y)^2$ avec cible $y=1$. La sortie $\widehat y=1{,}5$, donc $\mathcal L=0{,}125$ et $\delta_2=\widehat y-y=0{,}5$. Comme $z_1=(1,1)$, la dérivée de ReLU est $(1,1)$ sur ces coordonnées. On obtient
\[
\nabla_{W_2}\mathcal L=(0{,}5,0{,}5),\quad \nabla_{b_2}\mathcal L=0{,}5,
\]
\[
\delta_1=(2,-1)^\top0{,}5=(1,-0{,}5)^\top,
\quad
\nabla_{W_1}\mathcal L=
\begin{bmatrix}1&-1\\-0{,}5&0{,}5\end{bmatrix},
\quad \nabla_{b_1}\mathcal L=(1,-0{,}5)^\top.
\]
Le gradient d’entrée vaut $W_1^\top\delta_1=(1{,}5,1{,}5)^\top$. Aucun préactivation n’est nulle dans cet exemple, donc la convention de sous-gradient de ReLU à zéro n’intervient pas.

## VI. Initialisation et propagation des gradients

### 1. Pourquoi l’échelle initiale compte

Dans une couche $z_j=\sum_{i=1}^{n_{\mathrm{in}}}W_{ji}a_i+b_j$, supposons les poids $W_{ji}$ centrés, indépendants entre eux et indépendants des activations $a_i$, avec un biais $b_j$ fixé. Alors, en notant $v_W=\operatorname{Var}(W_{ji})$ et en supposant une même échelle pour les activations,
\[
\operatorname{Var}(z_j)\approx n_{\mathrm{in}}v_W\,\mathbb E[a_i^2].
\]
Le facteur est le **second moment** $\mathbb E[a_i^2]$, pas nécessairement la variance $\operatorname{Var}(a_i)$ : si les activations ont une moyenne non nulle, ces deux quantités diffèrent. Sous les hypothèses données, les termes croisés disparaissent parce que les poids sont centrés et indépendants. Des poids trop petits peuvent faire décroître les activations et les gradients d’une couche à l’autre; des poids trop grands peuvent les faire croître ou saturer les non-linéarités. Ces estimations supposent des variables suffisamment indépendantes et identiquement échelonnées; elles ne décrivent pas exactement tout réseau entraîné.

### 2. Xavier/Glorot et He/Kaiming

Pour des activations symétriques comme tanh, une initialisation Glorot/Xavier choisit souvent
\[
\operatorname{Var}(W_{ij})\approx\frac{2}{n_{\mathrm{in}}+n_{\mathrm{out}}}.
\]
Elle équilibre approximativement la préservation des variances avant et arrière. Pour ReLU et une préactivation gaussienne centrée, le second moment de $\rho(z)$ vaut la moitié de celui de $z$ (par symétrie de la gaussienne). Une initialisation de He choisit typiquement
\[
\operatorname{Var}(W_{ij})\approx\frac{2}{n_{\mathrm{in}}},
\]
pour compenser cette réduction du second moment en propagation avant. Ces règles sont des choix d’échelle, pas des garanties de convergence.

Pour une couche $n_{\mathrm{in}}=4$, $n_{\mathrm{out}}=8$, les écarts-types théoriques sont $\sqrt{2/12}\approx0{,}408$ pour Glorot et $\sqrt{2/4}\approx0{,}707$ pour He. Les distributions concrètes (uniforme/gaussienne), biais et variantes de framework doivent correspondre à la méthode retenue.

Une initialisation de tous les poids à zéro et de biais identiques conserve une symétrie entre neurones cachés : ils calculent la même activation et reçoivent le même gradient, empêchant l’apprentissage de caractéristiques distinctes. Les biais peuvent souvent être initialisés à zéro, mais l’échelle et le caractère aléatoire des poids brisent cette symétrie.

### 3. Saturation, gradients qui disparaissent ou explosent

La sigmoid $s(z)=1/(1+e^{-z})$ a une dérivée $s(z)(1-s(z))\le1/4$, et cette dérivée tend vers zéro lorsque $|z|$ est grand. La dérivée de tanh, $1-\tanh^2(z)$, tend aussi vers zéro en saturation. Dans la rétropropagation, les Jacobiennes des couches sont multipliées; plusieurs facteurs de petite norme peuvent faire disparaître le gradient vers les premières couches. À l’inverse, des Jacobiennes de grande norme peuvent amplifier le gradient et le rendre explosif.

ReLU a une dérivée 1 pour $z>0$ et 0 pour $z<0$ : elle évite la saturation positive mais peut « mourir » si les préactivations restent négatives. Une initialisation adaptée aide à maintenir des échelles raisonnables sans résoudre tous les problèmes de profondeur, de conditionnement, de données ou de choix d’optimiseur. Connexions résiduelles et normalisation sont des outils complémentaires, étudiés ailleurs.

## VII. Cas de sortie et apprentissage

Les couches cachées construisent des représentations; la dernière couche et la perte dépendent de la tâche. Pour une régression scalaire, une sortie affine $\widehat y=z^{(L)}$ avec perte carrée est fréquente. Pour une classification, le réseau peut produire des logits $z_k$ et la perte entropie croisée; le softmax transforme les logits en probabilités, mais une implémentation stable calcule souvent directement la log-softmax. Le réseau définit une fonction paramétrée; l’optimiseur met à jour ses paramètres, et les données de validation/test servent à juger d’autres aspects que le gradient d’un mini-lot.

## VIII. Figure de calcul

```mermaid
flowchart LR
  X[Entrée a⁽⁰⁾] --> A1[z¹=W¹a⁰+b¹]
  A1 --> PHI1[a¹=φ(z¹)]
  PHI1 --> A2[z²=W²a¹+b²]
  A2 --> Y[Sortie / logits]
  Y --> Loss[Perte scalaire]
  Loss --> D2[δ² : gradient sortie]
  D2 --> G2[Gradients W²,b²]
  D2 --> D1[δ¹=(W²ᵀδ²)⊙φ'(z¹)]
  D1 --> G1[Gradients W¹,b¹]
  G1 --> Update[Mise à jour des paramètres]
```

## IX. Erreurs fréquentes

1. **Empiler des couches affines et attribuer l’expressivité à la profondeur seule.** Sans non-linéarités, elles se réduisent à une transformation affine.
2. **Confondre préactivation $z$ et activation $a$.** La matrice s’applique à l’activation précédente; la fonction $\phi$ est ensuite appliquée à $z$.
3. **Inverser le sens des dimensions.** Avec des vecteurs colonnes, $W^{(\ell)}$ a la forme $n_\ell\times n_{\ell-1}$.
4. **Oublier les biais dans le nombre de paramètres.** Une couche dense avec biais a $n_\ell(n_{\ell-1}+1)$ paramètres.
5. **Employer le gradient de sortie comme gradient des poids de toutes les couches.** Chaque couche cachée multiplie par le transposé des poids suivants et par la dérivée de l’activation.
6. **Confondre backpropagation et optimiseur.** La rétropropagation calcule des dérivées; SGD/Adam utilisent ensuite ces dérivées pour mettre à jour les paramètres.
7. **Oublier la dérivée de l’activation.** Pour ReLU, le gradient d’un neurone actif passe; celui d’un neurone négatif est nul.
8. **Supposer que Xavier/He garantissent l’apprentissage.** Ce sont des heuristiques fondées sur des hypothèses de variance, pas des théorèmes de convergence du réseau complet.
9. **Initialiser tous les poids à zéro.** Les neurones cachés restent symétriques et apprennent la même fonction.
10. **Croire que ReLU supprime tous les gradients qui disparaissent.** Des couches mortes ou des matrices mal échelonnées restent possibles; d’autres activations saturent.
11. **Utiliser une profondeur avec une activation linéaire en pensant gagner des régions.** La composition reste affine et ne crée pas de nouveaux plis.
12. **Confondre expressivité et généralisation.** Une fonction représentable peut rester difficile à optimiser et peut surajuster les données.

## X. Exercices progressifs et corrigés

### Exercice 1 — Dimensions d’une couche

Une entrée de dimension 5 passe dans une couche cachée de largeur 7. Donner la forme de $W$, la taille de $b$ et le nombre de paramètres avec biais.

**Correction.** $W\in\mathbb R^{7\times5}$, $b\in\mathbb R^7$. Il y a $7\cdot5+7=42$ paramètres.

### Exercice 2 — Architecture entière

Combien de paramètres dans une architecture dense $3\to4\to2$ avec biais à chaque couche ?

**Correction.** Couche 1 : $4(3+1)=16$; couche de sortie : $2(4+1)=10$. Total : 26.

### Exercice 3 — Composition affine

Montrer que deux couches affines $W_1x+b_1$ puis $W_2z+b_2$ équivalent à une transformation affine et donner ses coefficients.

**Correction.** Substitution donne $W_2(W_1x+b_1)+b_2=(W_2W_1)x+(W_2b_1+b_2)$. Les coefficients sont $W_{\rm eff}=W_2W_1$ et $b_{\rm eff}=W_2b_1+b_2$.

### Exercice 4 — Sortie de la couche cachée

Dans l’exemple du cours, calculer $W^{(1)}x+b^{(1)}$ puis appliquer ReLU.

**Correction.** $W^{(1)}(1,-1)^\top=(-1,-2)^\top$. En ajoutant $(2,3)^\top$, on obtient $(1,1)^\top$; ReLU ne change aucune coordonnée.

### Exercice 5 — Sortie et perte

Avec $W^{(2)}=(2,-1)$, $b^{(2)}=0{,}5$ et $a^{(1)}=(1,1)$, calculer sortie et perte quadratique pour $y=1$.

**Correction.** $\widehat y=2-1+0{,}5=1{,}5$. $\mathcal L=\frac12(1{,}5-1)^2=0{,}125$.

### Exercice 6 — Gradient d’une couche affine

Pour $z=Wx+b$ et $\delta=\nabla_z\mathcal L$, écrire les gradients par rapport à $W$ et $b$.

**Correction.** $\nabla_W\mathcal L=\delta x^\top$ et $\nabla_b\mathcal L=\delta$. Les dimensions sont $n_{out}\times n_{in}$ pour le premier gradient, identiques à $W$.

### Exercice 7 — Erreur propagée à une couche cachée

Avec $W_2=(2,-1)$, $\delta_2=0{,}5$ et $z_1=(1,1)$ sous ReLU, calculer $\delta_1$.

**Correction.** $W_2^\top\delta_2=(1,-0{,}5)^\top$. Les deux préactivations sont positives, donc $\phi'(z_1)=(1,1)$ et $\delta_1=(1,-0{,}5)^\top$.

### Exercice 8 — Gradient de la première matrice

Avec $\delta_1=(1,-0{,}5)^\top$ et $x=(1,-1)^\top$, calculer $\nabla_{W_1}\mathcal L$.

**Correction.** Le produit extérieur vaut $\delta_1x^\top=\begin{bmatrix}1&-1\\-0{,}5&0{,}5\end{bmatrix}$.

### Exercice 9 — Valeurs de la tente

Calculer $T(0)$, $T(1/2)$ et $T(1)$ pour $T(x)=2\rho(x)-4\rho(x-1/2)+2\rho(x-1)$.

**Correction.** $T(0)=0$, $T(1/2)=1$, $T(1)=0$. La fonction monte puis redescend sur $[0,1]$.

### Exercice 10 — Profondeur et régions

Quel nombre de régions linéaires a $T^{\circ q}$ pour $q=4$ sur $[0,1]$ ? Quelle largeur cachée minimale est requise par une représentation à une seule couche cachée ReLU, et combien d’unités cachées utilise la construction profonde ?

**Correction.** La composition a $2^q=2^4=16$ régions. Une couche cachée de largeur $m$ a au plus $m+1$ régions; il faut donc $m\ge15$ unités pour représenter ces 16 segments. La construction profonde utilise $q=4$ couches cachées ReLU de largeur 3 suivies d’une sortie affine (cinq couches affines selon la convention de la section I), soit 12 unités cachées.

### Exercice 11 — Initialisation

Pour $n_{in}=4$, $n_{out}=8$, calculer les variances Xavier et He pour ReLU.

**Correction.** Xavier donne $2/(4+8)=1/6\approx0{,}1667$. He donne $2/4=0{,}5$. Leurs écarts-types sont respectivement environ 0,408 et 0,707.

### Exercice 12 — Saturation sigmoid

Pourquoi un grand $|z|$ dans une couche sigmoid peut-il ralentir l’apprentissage des couches précédentes ?

**Correction.** $\sigma'(z)=\sigma(z)(1-\sigma(z))$ tend vers zéro lorsque $z$ est très positif ou très négatif. La règle de chaîne multiplie les gradients par ces petites dérivées; le signal peut donc s’atténuer lorsqu’il remonte plusieurs couches.

## XI. Bloc NumPy reproductible

Le code vérifie dimensions, nombre de paramètres, propagation avant, rétropropagation sur l’exemple du cours, gradients par différences finies, puis compte les alternances de la construction ReLU profonde. Les différences finies contrôlent les dérivées sur un exemple où toutes les ReLU cachées sont strictement actives.

```python
import numpy as np

# Exemple 2 -> 2 -> 1.
x = np.array([1.0, -1.0])
W1 = np.array([[1.0, 2.0], [-1.0, 1.0]])
b1 = np.array([2.0, 3.0])
W2 = np.array([[2.0, -1.0]])
b2 = np.array([0.5])
y = np.array([1.0])

z1 = W1 @ x + b1
a1 = np.maximum(z1, 0.0)
z2 = W2 @ a1 + b2
loss = 0.5 * float(np.sum((z2 - y) ** 2))
assert W1.shape == (2, 2) and W2.shape == (1, 2)
assert W1.size + b1.size + W2.size + b2.size == 9
np.testing.assert_allclose(z1, [1.0, 1.0])
np.testing.assert_allclose(a1, [1.0, 1.0])
np.testing.assert_allclose(z2, [1.5])
np.testing.assert_allclose(loss, 0.125)

# Backpropagation analytique.
delta2 = z2 - y  # dérivée de 1/2 * ||z2-y||^2
G_W2 = delta2[:, None] @ a1[None, :]
G_b2 = delta2.copy()
delta1 = (W2.T @ delta2) * (z1 > 0.0)
G_W1 = delta1[:, None] @ x[None, :]
G_b1 = delta1.copy()
G_x = W1.T @ delta1
np.testing.assert_allclose(delta2, [0.5])
np.testing.assert_allclose(delta1, [1.0, -0.5])
np.testing.assert_allclose(G_W2, [[0.5, 0.5]])
np.testing.assert_allclose(G_W1, [[1.0, -1.0], [-0.5, 0.5]])
np.testing.assert_allclose(G_x, [1.5, 1.5])

# Vérification par différences finies centrales de tous les paramètres.
def loss_from_params(params):
    w1 = params[:4].reshape(2, 2)
    bb1 = params[4:6]
    w2 = params[6:8].reshape(1, 2)
    bb2 = params[8:9]
    hidden = np.maximum(w1 @ x + bb1, 0.0)
    pred = w2 @ hidden + bb2
    return 0.5 * float(np.sum((pred - y) ** 2))

params = np.concatenate([W1.ravel(), b1, W2.ravel(), b2])
grad_analytic = np.concatenate([G_W1.ravel(), G_b1, G_W2.ravel(), G_b2])
h = 1e-6
grad_fd = np.empty_like(params)
for i in range(params.size):
    plus = params.copy(); plus[i] += h
    minus = params.copy(); minus[i] -= h
    grad_fd[i] = (loss_from_params(plus) - loss_from_params(minus)) / (2.0 * h)
np.testing.assert_allclose(grad_fd, grad_analytic, rtol=1e-6, atol=1e-8)

# Tente ReLU et compositions : 2^q régions, alternance 0/1 aux noeuds dyadiques.
def relu(u):
    return np.maximum(u, 0.0)

def tent(u):
    return 2.0 * relu(u) - 4.0 * relu(u - 0.5) + 2.0 * relu(u - 1.0)

q = 4
grid = np.linspace(0.0, 1.0, 2**q + 1)
values = grid.copy()
for _ in range(q):
    values = tent(values)
expected = np.array([0.0 if k % 2 == 0 else 1.0 for k in range(2**q + 1)])
np.testing.assert_allclose(values, expected, rtol=0.0, atol=1e-14)
assert len(values) - 1 == 2**q

print("sortie/perte:", float(z2[0]), loss)
print("gradients W1, b1, W2, b2:", G_W1, G_b1, G_W2, G_b2)
print("écart max gradient fini/analytique:", float(np.max(np.abs(grad_fd - grad_analytic))))
print("régions de T^q pour q=4:", 2**q)
```

## XII. Limites et périmètre

Le chapitre traite les réseaux denses feedforward, leur paramétrisation, une construction unidimensionnelle explicite de régions linéaires, la rétropropagation élémentaire et des heuristiques d’initialisation. Il ne couvre pas les convolutions, attention, normalisation, connexions résiduelles en profondeur, fonctions de perte détaillées, dynamique complète d’optimisation, théorie générale d’approximation, ni généralisation formelle des réseaux.

La construction de la tente prouve une différence de représentation dans un cas précis, pas que les réseaux profonds sont toujours plus petits ou plus faciles à entraîner. Les formules d’initialisation reposent sur des approximations de variance et les dérivées sont vérifiées sur un point sans ReLU à zéro. Les réseaux réels peuvent avoir des couches ou architectures où ces hypothèses ne tiennent pas.

## Sources consultées et liens vérifiés

Les sources ci-dessous ont été consultées et leurs URL/PDF ont répondu HTTP 200. Goodfellow et al. couvrent les réseaux feedforward, le calcul du gradient et l’initialisation; MIT 6.7960 traite l’entraînement des réseaux; Glorot–Bengio étudient saturation et propagation des gradients; He et al. motivent une initialisation adaptée aux ReLU.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Goodfellow, I., Bengio, Y. et Courville, A. (2016), *Deep Learning*, chap. 6 “Deep Feedforward Networks” | https://www.deeplearningbook.org/contents/mlp.html | Couches feedforward, profondeur, fonctions d’activation, règle de chaîne et backpropagation |
| Goodfellow, I., Bengio, Y. et Courville, A. (2016), chap. 8 “Optimization for Training Deep Models” | https://www.deeplearningbook.org/contents/optimization.html | Initialisation des paramètres, propagation des gradients et saturation |
| MIT OpenCourseWare, 6.7960 *Deep Learning*, lecture 2 “How to Train a Neural Net” (Fall 2024) | https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/mit6_7960_f24_lec2.pdf | Entraînement, gradients et choix pratiques de réseau |
| Glorot, X. et Bengio, Y. (2010), “Understanding the difficulty of training deep feedforward neural networks”, AISTATS | https://proceedings.mlr.press/v9/glorot10a/glorot10a.pdf | Saturation sigmoid/tanh, gradients et échelle d’initialisation Xavier |
| He, K., Zhang, X., Ren, S. et Sun, J. (2015), “Delving Deep into Rectifiers: Surpassing Human-Level Performance on ImageNet Classification”, ICCV | https://arxiv.org/pdf/1502.01852 | Motivation et dérivation de l’échelle d’initialisation pour ReLU/PReLU |

## Vérification interne

Le bloc NumPy passe. Le réseau donne $z_1=(1,1)$, sortie $1{,}5$ et perte $0{,}125$; les gradients analytiques sont comparés à des différences finies centrales. La construction $T^{\circ q}$ pour $q=4$ alterne bien entre 0 et 1 sur 16 intervalles. Les calculs de dimensions, paramètres, gradients et variances d’initialisation ont été recomputés. La revue scientifique indépendante a accepté le chapitre après correction de la distinction variance/second moment, du comptage des couches et de la réduction des gradients de biais par lot.
