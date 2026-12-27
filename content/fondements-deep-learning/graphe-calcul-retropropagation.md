---
id: deep-learning-computation-graph-backpropagation
title: "Graphe de calcul et rétropropagation"
duration: "4 h (cours, dérivations et exercices)"
prerequisites:
  - "Réseaux multicouches et gradients de couches"
  - "Dérivation automatique : JVP et VJP"
objectives:
  - "Décrire un calcul par un graphe orienté acyclique de primitives et de dépendances."
  - "Appliquer la règle de chaîne locale sur un DAG avec embranchements et valeurs réutilisées."
  - "Démontrer pourquoi les adjoints doivent s’accumuler en sens inverse de l’ordre topologique."
  - "Comparer le coût et la mémoire des modes avant et arrière pour un objectif scalaire."
  - "Calculer explicitement l’agrégation des gradients sur un lot."
status: "Rédigé — revue scientifique indépendante acceptée"
---

# Graphe de calcul et rétropropagation

> **Idée centrale.** La rétropropagation est une application organisée de la règle de chaîne à un graphe de calcul. Chaque primitive fournit une dérivée locale; en remontant le graphe, on multiplie par ces dérivées et on additionne les contributions de toutes les branches qui rejoignent une même valeur. Pour une perte scalaire et beaucoup de paramètres, cette accumulation calcule le gradient complet sans former la Jacobienne entière.

## I. Motivation : d’une formule à un graphe

Une fonction de réseau peut se représenter comme une suite de couches, mais un calcul réel comporte souvent des embranchements : une activation sert à plusieurs opérations, une entrée est utilisée par plusieurs chemins, et plusieurs pertes peuvent partager des paramètres. Il faut donc savoir propager les dérivées sur un graphe dirigé, pas seulement appliquer une formule de chaîne à une liste.

Un exemple court illustre le point. Si $u=x+y$ puis $v=u x$ et $w=u y$, alors $u$ est utilisé dans deux opérations. La dérivée par rapport à $u$ est la somme des deux contributions venues de $v$ et $w$; écraser une contribution par l’autre donne un gradient erroné.

La rétropropagation constitue le calcul de gradient standard des réseaux neuronaux. Elle ne modifie pas les paramètres : un optimiseur comme SGD ou Adam utilise ensuite le gradient pour faire une mise à jour. Le graphe décrit les dépendances du calcul courant, et le gradient décrit la sensibilité de la sortie scalaire à ses valeurs d’entrée.

## II. Prérequis, conventions et relation avec les chapitres voisins

Les vecteurs sont colonnes. Pour une fonction $F:\mathbb R^n\to\mathbb R^m$, sa Jacobienne est $J_F(x)\in\mathbb R^{m\times n}$. Une direction avant calcule un produit $J_F(x)u$; une graine arrière calcule le produit vectoriel-transposé $J_F(x)^\top v$.

Un **graphe de calcul** est ici un graphe orienté acyclique (DAG). Les nœuds contiennent des valeurs scalaires ou tensorielles produites par des opérations élémentaires. Une arête est reliée à une **position d’argument** (*port*) d’une opération. Plusieurs ports peuvent recevoir le même nœud, y compris deux ports d’une même opération (réutilisation ou *fan-out*), et une opération peut recevoir plusieurs arguments (*fan-in*).

Le [chapitre 02.02, Réseaux multicouches](reseaux-multicouches.md) dérive déjà la rétropropagation d’une couche puis de deux couches. Ce chapitre reprend ces formules uniquement comme primitives et généralise la logique à un DAG avec branches et valeurs réutilisées. Le [chapitre 01.10, Dérivation automatique](../mathematiques/derivation-automatique.md) développe les modes avant/arrière, JVP/VJP et leur relation générale à l’AD; ici, le point central est la règle d’accumulation et sa preuve sur un graphe de réseau.

## III. Représenter les dépendances d’un calcul

Un ordre topologique des nœuds place chaque opération après les valeurs dont elle dépend. Un passage **avant** suit cet ordre et calcule les valeurs. Un passage **arrière** part d’une sortie scalaire puis remonte l’ordre topologique inverse.

Chaque opération $v_i=f_i(v_{p_1},\ldots,v_{p_r})$ est une primitive du graphe. Pour une sortie scalaire $L$, l’adjoint d’un nœud scalaire $v$ est
\[
\bar v=\frac{\partial L}{\partial v}.
\]
Pour un nœud tensoriel, $\bar v$ a la même forme que $v$ et contient les dérivées de $L$ par rapport à chaque composante. La sortie est initialisée avec $\bar L=1$.

### Dérivées locales usuelles

Pour des scalaires $a,b$ et un adjoint amont $\bar z$, les positions d’arguments sont traitées séparément :
\[
z=a+b\quad\Longrightarrow\quad \bar a\mathrel{+}=\bar z,\qquad\bar b\mathrel{+}=\bar z,
\]
\[
z=ab\quad\Longrightarrow\quad \bar a\mathrel{+}=b\bar z,\qquad\bar b\mathrel{+}=a\bar z.
\]
Le symbole $\mathrel{+}=$ est essentiel : il signifie qu’on ajoute à toute contribution antérieure reçue par ce parent.

En particulier, si $z=u\cdot u$, les deux positions d’argument contiennent le même nœud $u$. Le premier port ajoute $u\bar z$ à $\bar u$ et le second port ajoute encore $u\bar z$; au total,
\[
\bar u\mathrel{+}=2u\bar z.
\]
On ne somme pas une dérivée totale $\partial z/\partial u=2u$ une fois pour chaque port : il faut employer les dérivées locales de l’opération par rapport à chaque position, qui valent toutes deux $u$ ici.

Pour une couche affine $z=Wx+b$ avec $x\in\mathbb R^n$, $W\in\mathbb R^{p\times n}$, $b,z\in\mathbb R^p$ et $\bar z\in\mathbb R^p$,
\[
\bar x\mathrel{+}=W^\top\bar z,\qquad
\bar W\mathrel{+}=\bar z x^\top,\qquad
\bar b\mathrel{+}=\bar z.
\]
Ces contributions ont les formes $n$, $p\times n$ et $p$. Pour une primitive tensorielle générale $y=f(x)$, la règle compacte est
\[
\bar x\mathrel{+}=J_f(x)^\top\bar y.
\]
La rétropropagation calcule ainsi un produit Jacobienne-transposée-vecteur (VJP), sans avoir besoin de matérialiser $J_f$.

### Diffusion et réduction des dimensions

Si une valeur est diffusée (*broadcast*) pour alimenter plusieurs éléments d’un tenseur, son adjoint doit réduire (additionner) les contributions de ces éléments selon les axes de diffusion. Par exemple, pour $Y_{ij}=X_{ij}+b_j$ avec $X\in\mathbb R^{B\times d}$ et $b\in\mathbb R^d$, un adjoint $\bar Y\in\mathbb R^{B\times d}$ produit
\[
\bar X=\bar Y,\qquad \bar b_j=\sum_{i=1}^{B}\bar Y_{ij}.
\]
Oublier cette réduction renvoie un gradient de mauvaise forme ou de valeur erronée.

## IV. Règle de chaîne sur un DAG avec embranchements

Pour chaque opération $q$, écrivons explicitement
\[
q=f_q(x_{q,1},\ldots,x_{q,r_q}),
\]
où $x_{q,k}$ est le nœud placé au port $k$. Pour un nœud $v$, définissons les ports qui le reçoivent par $P_q(v)=\{k:x_{q,k}=v\}$. La règle de chaîne sur le DAG est alors
\[
\boxed{\bar v\mathrel{+}=\sum_{q}\sum_{k\in P_q(v)}\bar q\,\frac{\partial f_q}{\partial x_{q,k}}.}
\]
La dérivée $\partial f_q/\partial x_{q,k}$ est la dérivée locale par rapport au port $k$, en traitant les arguments de $f_q$ comme des variables indépendantes pendant cette dérivation. Deux ports portant le même nœud produisent donc deux termes locaux distincts. Pour des tenseurs, le terme correspondant est le VJP local $J_{q,k}^\top\bar q$ et les contributions s’effectuent composante par composante.

### Pourquoi le sens inverse et la somme sont nécessaires

Pour une sortie $L$ et un nœud $v$, chaque chemin $p$ allant de $v$ à $L$ est une suite de ports d’argument. Il apporte un produit de dérivées locales par port. En appliquant la règle de chaîne le long du chemin puis en additionnant les voies distinctes,
\[
\frac{\partial L}{\partial v}=\sum_{p:v\leadsto L}\prod_{(q,k)\in p}\frac{\partial f_q}{\partial x_{q,k}}.
\]
Cette somme est une version explicite de la règle de chaîne sur un graphe, où les chemins partagent souvent des nœuds. Pour $z=u\cdot u$ et $L=z$, il y a deux chemins d’un même nœud $u$ au résultat, un par port; chacun apporte $u$, donc $\partial L/\partial u=u+u=2u$.

On peut la calculer sans énumérer les chemins. Dans un ordre topologique inverse, chaque nœud aval a déjà reçu et combiné toutes les contributions provenant plus loin dans le graphe. Pour chaque port $k$ de l’opération $q$ qui reçoit $v$, on multiplie l’adjoint $\bar q$ par la dérivée locale $\partial f_q/\partial x_{q,k}$ et on l’ajoute à $\bar v$. Les chemins partant de $v$ se répartissent par leur premier port d’argument; sommer les contributions de tous ces ports couvre donc chaque chemin une fois, même lorsque plusieurs ports reçoivent le même nœud. Par induction en remontant le DAG, l’adjoint accumulé de chaque nœud est bien sa dérivée totale. L’ordre inverse garantit qu’on ne traite un parent qu’après avoir collecté tous ses enfants et tous ses ports.

La preuve repose sur un graphe acyclique et des dérivées locales existantes à la valeur considérée. Pour une opération non différentiable, telle que ReLU en zéro, le framework choisit une convention de sous-gradient; la formule décrit alors la propagation selon cette convention.

## V. Exemple numérique détaillé : addition, multiplications et fan-out

Considérons le calcul
\[
u=x+y,\qquad v=ux,\qquad w=uy,\qquad L=v+w.
\]
Le nœud $u$ alimente les deux multiplications : c’est un *fan-out*. Les valeurs $x$ et $y$ servent également à leur addition initiale et à une multiplication.

Au point $x=2$, $y=3$,
\[
u=5,\qquad v=10,\qquad w=15,\qquad L=25.
\]
Le passage arrière commence par $\bar L=1$. L’addition finale donne $\bar v=1$ et $\bar w=1$. Pour $v=ux$,
\[
\bar u\mathrel{+}=x\bar v=2,\qquad\bar x\mathrel{+}=u\bar v=5.
\]
Pour $w=uy$,
\[
\bar u\mathrel{+}=y\bar w=3,\qquad\bar y\mathrel{+}=u\bar w=5.
\]
Ainsi, avant de remonter l’addition $u=x+y$, l’adjoint de $u$ vaut $\bar u=2+3=5$. L’addition ajoute alors 5 aux adjoints des deux entrées :
\[
\boxed{\bar x=5+5=10,\qquad \bar y=5+5=10.}
\]
Vérification directe : $L=(x+y)x+(x+y)y=(x+y)^2$, donc $\partial_xL=\partial_yL=2(x+y)=10$ au point choisi. Si l’on avait écrasé la première contribution à $\bar u$ avec la seconde au lieu de les additionner, on aurait obtenu un gradient erroné.

## VI. Mode arrière et mode avant : coût et mémoire

Pour $F:\mathbb R^n\to\mathbb R^m$, le mode avant propage une direction $u$ et calcule $J_Fu\in\mathbb R^m$. Le mode arrière part d’une graine $v\in\mathbb R^m$ et calcule $J_F^\top v\in\mathbb R^n$.

| Besoin | Mode avant | Mode arrière |
|---|---|---|
| Une direction JVP | Un passage de tangentes | Une opération VJP n’est pas le même produit |
| Gradient complet d’une sortie scalaire | En général $n$ directions de base | Un passage avant, puis une graine de sortie et un passage arrière |
| Jacobienne dense $m\times n$ | Jusqu’à $n$ JVP, une par colonne | Jusqu’à $m$ VJP, une par ligne |
| Mémoire caractéristique | Valeurs et tangente(s) courantes; coût mémoire lié au nombre de directions propagées | Valeurs intermédiaires/tape à conserver ou recalculer pendant la remontée |

En supposant que chaque primitive fournit efficacement ses produits directionnels locaux, un JVP ou un VJP coûte typiquement un nombre constant de passes de primitive, avec des constantes dépendant de l’opération. Pour une perte scalaire avec des milliers ou millions de paramètres, le mode arrière calcule le gradient entier après un passage avant et une passe arrière, ce qui explique son usage en entraînement.

Ce comptage n’implique pas que le mode arrière soit toujours meilleur. Si $n$ est petit et $m$ grand, le mode avant peut demander moins de directions. Le mode arrière doit généralement conserver assez d’activations et d’informations de graphe pour calculer les dérivées locales. Le checkpointing réduit la mémoire en recalculant certaines activations; il échange du calcul supplémentaire contre du stockage plus faible. La mémoire exacte dépend des primitives, des formes de tenseurs, du graphe dynamique, des sorties auxiliaires et de l’implémentation.

## VII. Partage des paramètres et accumulation sur un lot

Un paramètre utilisé par plusieurs exemples reçoit une contribution de chaque exemple. Si $\ell_i(\theta)$ est la perte du $i$-ième exemple, la perte moyenne de lot est
\[
L_B(\theta)=\frac1B\sum_{i=1}^{B}\ell_i(\theta),\qquad
\nabla_\theta L_B=\frac1B\sum_{i=1}^{B}\nabla_\theta\ell_i(\theta).
\]
Pour une perte sommée $\sum_i\ell_i$, le facteur $1/B$ disparaît. Pour une perte pondérée $B^{-1}\sum_i\lambda_i\ell_i$, les contributions sont $B^{-1}\sum_i\lambda_i\nabla_\theta\ell_i$. Le facteur choisi modifie l’échelle du gradient et doit correspondre à la définition de l’objectif.

### Exemple batch avec calcul explicite

Prenons une régression scalaire $\hat y_i=\theta x_i$, avec la perte individuelle $\ell_i=\tfrac12(\hat y_i-y_i)^2$. Pour $\theta=1$, $x=(1,2)$ et $y=(0,0)$, les dérivées individuelles sont
\[
\frac{\partial\ell_i}{\partial\theta}=(\theta x_i-y_i)x_i,
\qquad (1,4).
\]
La perte sommée a gradient $1+4=5$; la perte moyenne a gradient $(1+4)/2=2{,}5$. La rétropropagation d’un lot calcule ces contributions à travers le graphe, puis les additionne ou les moyenne selon la réduction appliquée à la sortie.

## VIII. Figure : dépendances avant, accumulation arrière

```mermaid
flowchart LR
  X[Entree x] --> U[Addition u x plus y]
  Y[Entree y] --> U[Addition u x plus y]
  U[Addition u x plus y] --> V[Multiplication v u fois x]
  X[Entree x] --> V[Multiplication v u fois x]
  U[Addition u x plus y] --> W[Multiplication w u fois y]
  Y[Entree y] --> W[Multiplication w u fois y]
  V[Multiplication v u fois x] --> L[Sortie L v plus w]
  W[Multiplication w u fois y] --> L[Sortie L v plus w]
  L[Sortie L v plus w] --> S[Initialiser adjoint de sortie a un]
  S[Initialiser adjoint de sortie a un] --> A[Remonter et accumuler les contributions]
  A[Remonter et accumuler les contributions] --> G[Lire les gradients de x et y]
```

Les premières arêtes représentent les dépendances du passage avant. Les dernières étapes indiquent le passage arrière qui additionne les branches rejoignant un même nœud.

## IX. Erreurs fréquentes

1. **Écraser un adjoint au lieu de l’accumuler.** Un parent alimentant plusieurs enfants doit recevoir la somme de toutes les contributions.
2. **Oublier une arête de fan-out.** Une valeur partagée n’est pas une variable indépendante différente dans chaque branche.
3. **Oublier les usages répétés dans une primitive.** Dans $u\cdot u$, les deux arguments contribuent chacun une dérivée par rapport à $u$.
4. **Parcourir les nœuds dans un ordre arbitraire.** Le parent doit attendre que tous ses enfants aient transmis leur adjoint; l’ordre inverse topologique garantit cela.
5. **Former une Jacobienne complète sans nécessité.** Pour une perte scalaire, un VJP suffit généralement à calculer le gradient complet des entrées/paramètres.
6. **Confondre valeur et adjoint.** Le passage avant calcule les valeurs; le passage arrière calcule des sensibilités ayant les dimensions des valeurs.
7. **Oublier la réduction d’un broadcast.** Si un biais est réutilisé sur le batch, ses dérivées s’additionnent sur l’axe des exemples.
8. **Ajouter systématiquement un facteur $1/B$.** Il dépend du choix explicite entre somme, moyenne ou moyenne pondérée de la perte.
9. **Confondre rétropropagation et mise à jour.** La rétropropagation calcule des gradients; l’optimiseur applique une règle de mise à jour.
10. **Croire que chaque nœud est dérivable partout.** Les points anguleux et opérations discrètes demandent des conventions ou rendent le gradient classique indisponible.
11. **Négliger la mémoire du passage arrière.** Une activation peut devoir rester en mémoire même si elle n’est plus utilisée dans le passage avant.
12. **Interpréter le gradient comme un effet causal.** Le gradient décrit une sensibilité locale du calcul, pas une relation causale dans les données.

## X. Exercices progressifs et corrigés

### Exercice 1 — Lecture d’un DAG

Pour $p=xy$, $q=x+y$ et $L=p+q$, citer le nombre de variables d’entrée et les opérations élémentaires.

**Correction.** Il y a deux entrées, $x$ et $y$. Le graphe comporte une multiplication pour $p$, une addition pour $q$, puis une addition finale pour $L$.

### Exercice 2 — Dérivées locales d’une somme

Si $z=a+b$ et $\bar z=4$, quelles contributions sont ajoutées à $\bar a$ et $\bar b$ ?

**Correction.** $\partial z/\partial a=\partial z/\partial b=1$. On ajoute 4 à chacun des deux adjoints.

### Exercice 3 — Dérivées locales d’un produit

Si $z=ab$, $a=2$, $b=-3$ et $\bar z=5$, calculer les contributions aux adjoints des deux parents.

**Correction.** $\bar a\mathrel{+}=b\bar z=-15$ et $\bar b\mathrel{+}=a\bar z=10$.

### Exercice 4 — Réutilisation d’un nœud

Pour $u=x+y$, $v=ux$, $w=uy$ et $L=v+w$, calculer $L$ et les gradients en $(x,y)=(2,3)$.

**Correction.** $u=5$, $v=10$, $w=15$ et $L=25$. Les contributions à $\bar u$ valent $x=2$ et $y=3$, donc $\bar u=5$. Les branches donnent $\bar x$ direct $u=5$ et $\bar y$ direct $u=5$; l’addition $u=x+y$ ajoute 5 à chacun. Ainsi $\partial_xL=\partial_yL=10$.

### Exercice 5 — Produit réutilisé deux fois

Pour $s=u^2$ et $\bar s=1$, calculer $\bar u$ sans traiter les deux occurrences de $u$ comme une seule arête.

**Correction.** $s=u\cdot u$. La première position ajoute $u$ et la seconde ajoute encore $u$, donc $\bar u=2u$.

### Exercice 6 — Formes d’une couche affine

Pour $z=Wx+b$, avec $W\in\mathbb R^{4\times3}$, $x\in\mathbb R^3$ et $\bar z\in\mathbb R^4$, quelles sont les formes de $\bar x$, $\bar W$ et $\bar b$ ?

**Correction.** $\bar x=W^\top\bar z\in\mathbb R^3$; $\bar W=\bar z x^\top\in\mathbb R^{4\times3}$; $\bar b=\bar z\in\mathbb R^4$.

### Exercice 7 — Passage par embranchements

Pourquoi, pour $u$ utilisé par $v$ et $w$, faut-il sommer $\bar v(\partial v/\partial u)+\bar w(\partial w/\partial u)$ ?

**Correction.** La dépendance de $L$ par rapport à $u$ passe par deux voies immédiates distinctes. La règle de chaîne multivariée additionne les contributions des deux voies; chacune est le gradient aval multiplié par sa dérivée locale.

### Exercice 8 — Jacobienne d’une sortie vectorielle

Pour $F:\mathbb R^5\to\mathbb R^2$, donner les formes d’une JVP et d’une VJP. Combien de VJP de base sont nécessaires pour reconstruire une Jacobienne dense ?

**Correction.** $J_F\in\mathbb R^{2\times5}$. Une JVP est dans $\mathbb R^2$ et une VJP dans $\mathbb R^5$. Deux VJP avec les deux vecteurs de base de sortie donnent les deux lignes de $J_F$.

### Exercice 9 — Choix du mode

Pour une fonction $F:\mathbb R^{1000}\to\mathbb R$, quel mode calcule typiquement son gradient complet avec le moins de directions ?

**Correction.** Le mode arrière a une sortie scalaire et requiert une seule graine de sortie, tandis que le mode avant doit en général propager 1000 directions de base pour obtenir toutes les dérivées d’entrée. Le coût réel dépend des primitives et de la mémoire, mais le nombre de directions favorise le mode arrière.

### Exercice 10 — Réduction de lot

Les dérivées individuelles d’un lot sont $(2,-4,8)$. Calculer les gradients pour une perte sommée et une perte moyenne.

**Correction.** La somme donne $2-4+8=6$. La moyenne donne $6/3=2$.

### Exercice 11 — Broadcast d’un biais

Une même composante de biais est ajoutée à trois exemples; les adjoints de sortie de cette composante valent $0{,}2$, $-0{,}1$ et $0{,}4$. Quel adjoint reçoit le biais avant la réduction éventuelle par la perte moyenne ?

**Correction.** Il reçoit la somme des contributions $0{,}2-0{,}1+0{,}4=0{,}5$. Si l’objectif batch est la moyenne, il faut appliquer ensuite le facteur $1/3$ selon la convention de construction de l’adjoint.

### Exercice 12 — Rétropropagation et optimiseur

Un calcul de gradient donne $\nabla_\theta L$. Cela signifie-t-il que les paramètres ont déjà été mis à jour ?

**Correction.** Non. Le gradient est une sensibilité du calcul courant. Une règle de mise à jour, par exemple $\theta\leftarrow\theta-\eta\nabla_\theta L$, appartient à l’optimiseur et intervient après le calcul du gradient.

## XI. Bloc NumPy reproductible : accumulation et différences finies

Le bloc calcule le DAG de l’exemple avec un nœud partagé, applique les règles locales en sens inverse, puis compare les dérivées avec des différences finies centrées. Il vérifie ensuite explicitement les gradients d’une perte sommée et moyenne sur un mini-lot. Les tests de différence finie sont faits sur une fonction polynomiale lisse, loin de toute non-différentiabilité.

```python
import numpy as np

def graph_loss(x, y):
    u = x + y
    v = u * x
    w = u * y
    return v + w

# Passage avant au point x=2, y=3.
x, y = 2.0, 3.0
u = x + y
v = u * x
w = u * y
loss = v + w
assert (u, v, w, loss) == (5.0, 10.0, 15.0, 25.0)

# Passage arrière. Les contributions de v et w s'accumulent à u.
bar_loss = 1.0
bar_v = bar_loss
bar_w = bar_loss
bar_u = 0.0
bar_x = 0.0
bar_y = 0.0

# v = u*x
bar_u += x * bar_v
bar_x += u * bar_v
# w = u*y
bar_u += y * bar_w
bar_y += u * bar_w
# u = x+y
bar_x += bar_u
bar_y += bar_u

np.testing.assert_allclose([bar_x, bar_y, bar_u], [10.0, 10.0, 5.0])

# Deux ports d'une même multiplication peuvent recevoir le même nœud.
u_reused = 3.0
bar_square = 1.0
bar_u_reused = 0.0
bar_u_reused += u_reused * bar_square  # port 1 de u * u
bar_u_reused += u_reused * bar_square  # port 2 de u * u
np.testing.assert_allclose(bar_u_reused, 2.0 * u_reused * bar_square)

# Vérification par différences finies centrées.
def central_difference(fn, point, index, h=1e-6):
    plus = list(point)
    minus = list(point)
    plus[index] += h
    minus[index] -= h
    return (fn(*plus) - fn(*minus)) / (2.0 * h)

fd_x = central_difference(graph_loss, [x, y], 0)
fd_y = central_difference(graph_loss, [x, y], 1)
np.testing.assert_allclose([fd_x, fd_y], [bar_x, bar_y], rtol=1e-8, atol=1e-8)

# Exemple de lot : d/dtheta 1/2 * (theta*x_i - y_i)^2.
theta = 1.0
xs = np.array([1.0, 2.0])
ys = np.array([0.0, 0.0])
predictions = theta * xs
per_example_grads = (predictions - ys) * xs
grad_sum = np.sum(per_example_grads)
grad_mean = np.mean(per_example_grads)
np.testing.assert_allclose(per_example_grads, [1.0, 4.0])
np.testing.assert_allclose(grad_sum, 5.0)
np.testing.assert_allclose(grad_mean, 2.5)

print("u, v, w, L:", u, v, w, loss)
print("gradients reverse / différence finie:", [bar_x, bar_y], [fd_x, fd_y])
print("gradients batch somme / moyenne:", grad_sum, grad_mean)
```

## XII. Sources consultées et limites

| Référence | Lien vérifié | Portée utilisée |
|---|---|---|
| Rumelhart, D. E., Hinton, G. E. et Williams, R. J. (1986), “Learning representations by back-propagating errors”, *Nature* 323, 533–536 | [PDF universitaire hébergé par Toronto](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf) · DOI [10.1038/323533a0](https://doi.org/10.1038/323533a0) | Travail historique influent sur la rétropropagation des erreurs. Le miroir PDF a répondu HTTP 200; la page éditeur a retourné 503 depuis cet environnement. |
| Baydin, A. G., Pearlmutter, B. A., Radul, A. A. et Siskind, J. M. (2018), “Automatic Differentiation in Machine Learning: a Survey”, *Journal of Machine Learning Research* 18(153), 1–43 | [Page JMLR et PDF](https://jmlr.org/papers/v18/17-468.html) | Règle de chaîne mécanique, accumulation avant/arrière, coût selon le nombre d’entrées/sorties et graphes; page et PDF consultés, HTTP 200. |
| PyTorch, documentation officielle, “Autograd mechanics” | [Documentation 2.16](https://docs.pytorch.org/docs/2.16/notes/autograd.html) | Sémantique pratique du graphe reconstruit au passage avant et des gradients; documentation versionnée, pas une preuve mathématique. |

Les calculs analytiques ci-dessus suivent la règle de chaîne locale et sont contrôlés par le bloc NumPy. Le code confirme un exemple déterminé; il ne constitue pas une preuve de l’algorithme pour tous les graphes. La rétropropagation sous ReLU en zéro dépend de la convention de sous-gradient de l’implémentation.

## XIII. Limites et statut

Le chapitre traite des graphes acycliques de primitives différentiables et d’une sortie scalaire, avec une extension locale aux sorties vectorielles par VJP. Il ne couvre pas en détail les dérivées d’ordre supérieur, les boucles récurrentes traitées comme graphes déroulés, la différentiation de décisions discrètes, la différentiation implicite, ni les détails internes de l’allocation mémoire d’un framework donné.

Les coûts annoncés sont des comparaisons de nombre de directions pour les produits Jacobien-vecteur et vecteur-Jacobienne; ils ne constituent pas une mesure universelle de temps ou de mémoire. Les opérations tensoriellement coûteuses, le parallélisme, le checkpointing et la précision numérique peuvent modifier le compromis.

**Statut : rédigé, accepté après revue scientifique indépendante.**
