---
id: math-jacobians-hessians
subject: "01 — Mathématiques appliquées à l'IA"
title: "Jacobiennes et Hessiennes"
duration: "3 h (cours, analyses locales et exercices)"
prerequisites:
  - "Calcul différentiel matriciel avec gradient colonne"
  - "Valeurs propres, normes d'opérateur et formes quadratiques"
objectives:
  - "Interpréter rang, noyau et sensibilité locale d'une Jacobienne."
  - "Construire une Hessienne et l'utiliser dans le Taylor d'ordre deux."
  - "Classer des points stationnaires avec des conditions nécessaires et suffisantes."
  - "Dériver la chaîne au second ordre et interpréter l'approximation de Gauss–Newton."
status: "Chapitre rédigé; dérivations, calculs, corrigés et code vérifiés; deux revues indépendantes acceptées dans le périmètre indiqué"
---

# Jacobiennes et Hessiennes

> **Conventions.** Les vecteurs sont colonnes. Pour une fonction scalaire, $\nabla f(x)\in\mathbb R^n$ est une colonne et $df=\nabla f(x)^\top dx$. Pour $F:\mathbb R^n\to\mathbb R^m$, $J_F(x)\in\mathbb R^{m\times n}$ vérifie $dF=J_F(x)dx$. La Hessienne d'un scalaire est $H_f(x)\in\mathbb R^{n\times n}$ et, sous les hypothèses précisées, elle est symétrique.

## I. Pourquoi ces dérivées d'ordre supérieur comptent

La Jacobienne décrit comment chaque sortie change quand chaque entrée est perturbée. Son rang révèle les directions d'entrée visibles au premier ordre; ses valeurs singulières quantifient l'amplification et la sensibilité. La Hessienne décrit comment le gradient change et mesure la courbure locale d'une perte.

En optimisation, la Hessienne aide à distinguer minimum, maximum et selle. Dans les moindres carrés non linéaires, l'approximation de Gauss–Newton remplace une Hessienne coûteuse par une matrice $J^\top J$ semi-définie positive. Cette approximation est utile, mais elle omet un terme : elle n'est exacte que sous des hypothèses particulières, notamment au résidu nul.

## II. Prérequis et conventions

On considère des fonctions entre espaces réels de dimension finie. La Jacobienne est la représentation de la dérivée d'une fonction vectorielle; le gradient colonne est la représentation d'une différentielle scalaire par le produit scalaire Euclidien. La Hessienne est la dérivée du gradient avec la convention $H_{ij}=\partial(\partial f/\partial x_i)/\partial x_j$.

Un point $x_*$ est **stationnaire** si $\nabla f(x_*)=0$. Pour une fonction différentiable sur un ouvert, tout minimum ou maximum local intérieur est stationnaire. Une contrainte de bord change cette condition; ce chapitre traite d'abord les problèmes sans contrainte.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, il faut pouvoir :

1. Lire les dimensions et le rôle d'une Jacobienne.
2. Relier rang et noyau à une sensibilité locale de premier ordre.
3. Calculer une dérivée directionnelle seconde et une Hessienne.
4. Utiliser Taylor d'ordre deux et les critères de points stationnaires.
5. Dériver la Hessienne d'une composition.
6. Décomposer la Hessienne d'une perte de moindres carrés en terme Gauss–Newton et correction résiduelle.

## IV. Jacobienne : dimensions, rang et sensibilité locale

Pour $F=(F_1,\ldots,F_m):\mathbb R^n\to\mathbb R^m$, la Jacobienne est
\[
J_F(x)=\begin{bmatrix}
\partial F_1/\partial x_1&\cdots&\partial F_1/\partial x_n\\
\vdots&&\vdots\\
\partial F_m/\partial x_1&\cdots&\partial F_m/\partial x_n
\end{bmatrix}\in\mathbb R^{m\times n}.
\]
La différentielle est $dF=J_F(x)dx$; la linéarisation donne $F(x+h)\approx F(x)+J_F(x)h$. La $i$-ième ligne décrit la variation de la sortie $i$; la $j$-ième colonne la variation de toutes les sorties quand on change l'entrée $x_j$.

Le rang $r=\operatorname{rang}(J_F(x))$ est le nombre de directions de sortie indépendantes visibles à cet ordre. Le noyau a dimension $n-r$ : pour $h\in\ker J_F(x)$, la perturbation $h$ n'a pas d'effet de premier ordre, car $J_F(x)h=0$. Il peut tout de même y avoir un effet d'ordre deux ou supérieur.

La norme opérateur $\|J_F(x)\|_2$ borne l'amplification locale maximale en norme Euclidienne. Si la Jacobienne est de rang colonne plein ($r=n$), aucune direction non nulle n'est annulée au premier ordre; cela n'implique pas que $F$ soit globalement injective. Une plus petite valeur singulière proche de zéro signifie qu'une direction peut être fortement comprimée et donc difficile à retrouver à partir des sorties. Si $m<n$, le rang ne peut dépasser $m$ et un noyau non trivial est inévitable.

### Exemple numérique — direction invisible au premier ordre

Soit $F(x,y)=(x^2+y,xy)$ au point $a=(1,2)^\top$. Alors
\[
F(a)=(3,2)^\top,\qquad
J_F(a)=\begin{bmatrix}2&1\\2&1\end{bmatrix}.
\]
Le rang est 1 et $h=(1,-2)^\top$ appartient au noyau, car $J_F(a)h=0$. Pourtant, en déplaçant réellement le point,
\[
F(a+th)=F(1+t,2-2t)=(3+t^2,\,2-2t^2).
\]
La variation $(t^2,-2t^2)$ n'est pas nulle, mais elle commence à l'ordre deux. Le noyau de la Jacobienne signifie « invisible au premier ordre », pas « sans aucun effet ».

## V. Hessienne et dérivées directionnelles

Pour $f:\mathbb R^n\to\mathbb R$ deux fois différentiable, la Hessienne est
\[
H_f(x)=\begin{bmatrix}
\partial^2f/\partial x_1^2&\cdots&\partial^2f/(\partial x_1\partial x_n)\\
\vdots&&\vdots\\
\partial^2f/(\partial x_n\partial x_1)&\cdots&\partial^2f/\partial x_n^2
\end{bmatrix}\in\mathbb R^{n\times n}.
\]
Avec les conventions colonne, elle représente la différentielle du gradient : $d(\nabla f)=H_f(x)dx$. Si les dérivées secondes sont continues dans un voisinage ($f\in C^2$), le théorème de Schwarz/Clairaut donne $H_{ij}=H_{ji}$; la Hessienne est symétrique. Sans les hypothèses requises sur les dérivées mixtes, ne pas invoquer cette symétrie automatiquement.

La dérivée directionnelle première dans la direction $h$ vaut $D f(x)[h]=\nabla f(x)^\top h$. La dérivée directionnelle seconde est
\[
D^2f(x)[h,h]=h^\top H_f(x)h.
\]
Plus généralement, $D^2f(x)[u,v]=u^\top H_f(x)v$. Pour une direction de norme 1, cette seconde dérivée mesure la courbure locale dans cette direction; le signe peut varier d'une direction à l'autre.

### Taylor d'ordre deux

Si $f\in C^2$ près de $x$, alors pour un petit déplacement $h$,
\[
f(x+h)=f(x)+\nabla f(x)^\top h+
\frac12 h^\top H_f(x)h+o(\|h\|_2^2).
\]
Le terme linéaire donne la pente; le terme quadratique donne la première correction de courbure. À un point stationnaire, le terme linéaire disparaît et la Hessienne contrôle les variations d'ordre deux.

### Exemple numérique — Hessienne et variation le long d'une droite

Pour $f(x,y)=x^2+xy+y^2$,
\[
\nabla f=\begin{bmatrix}2x+y\\x+2y\end{bmatrix},\qquad
H_f=\begin{bmatrix}2&1\\1&2\end{bmatrix}.
\]
Au point $a=(1,-1)^\top$, $f(a)=1$ et $\nabla f(a)=(1,-1)^\top$. Pour $h=(1,2)^\top$, $h^\top H_f h=14$ et $\nabla f(a)^\top h=-1$. La fonction quadratique vérifie exactement
\[
f(a+th)=1-t+7t^2,
\]
ce qui concorde avec le Taylor : $1+t(-1)+\frac12t^2(14)$.

## VI. Points stationnaires : ce que la Hessienne prouve

Soit $f\in C^2$ et $x_*$ un point stationnaire intérieur. Le terme d'ordre deux est $\frac12h^\top H_f(x_*)h$.

| Hessienne en $x_*$ | Conclusion locale |
|---|---|
| Définie positive | minimum local strict suffisant |
| Définie négative | maximum local strict suffisant |
| Indéfinie | selle; il existe des directions de hausse et de baisse |
| Semi-définie positive ou négative mais singulière | test du second ordre inconclusif en général |

À un minimum local, la Hessienne doit être PSD; à un maximum local, elle doit être semi-définie négative. Ces conditions sont nécessaires mais pas suffisantes. Une Hessienne PD en un point **non stationnaire** ne prouve pas l'existence d'un minimum en ce point. Pour un point intérieur différentiable, stationnarité est nécessaire à tout extremum local.

Exemples en $x=0$ :

- $f(x,y)=x^2+y^2$ a $\nabla f(0)=0$ et Hessienne $2I$ PD : minimum strict.
- $g(x,y)=x^2-y^2$ a Hessienne $\operatorname{diag}(2,-2)$ indéfinie : selle, car les axes $x$ et $y$ donnent des signes opposés.
- $p(x)=x^4$ a Hessienne nulle en 0, mais un minimum strict; la positivité semi-définie seule ne conclut pas.
- $q(x)=x^3$ a $q'(0)=q''(0)=0$ mais change de signe; le test Hessien est inconclusif et 0 n'est pas un extremum.

Si la Hessienne est PSD **partout** sur un domaine convexe et $f\in C^2$, $f$ y est convexe. Une Hessienne PSD en un seul point ne donne pas la convexité globale.

## VII. Chaîne au second ordre

Soit $F:\mathbb R^n\to\mathbb R^m$ et $g:\mathbb R^m\to\mathbb R$, toutes deux $C^2$. Posons $y=F(x)$, $J=J_F(x)$ et $H_g=H_g(y)$. Pour une direction $h$, la règle de chaîne donne au premier ordre $dF=Jh$. Au second ordre,
\[
D^2(g\circ F)(x)[h,h]
=(Jh)^\top H_g(Jh)+\nabla g(y)^\top D^2F(x)[h,h].
\]
En identifiant les formes quadratiques pour tout $h$, on obtient
\[
\boxed{H_{g\circ F}(x)
=J^\top H_g(F(x))J+
\sum_{a=1}^{m}\frac{\partial g}{\partial y_a}(F(x))\,H_{F_a}(x).}
\]
Les dimensions sont $(n\times m)(m\times m)(m\times n)=(n,n)$; chaque Hessienne $H_{F_a}$ est également $(n,n)$. Le premier terme transporte la courbure de $g$ à travers $F$; le second tient compte de la courbure de chaque composante de $F$.

Si $\nabla g(F(x))=0$, le second terme s'annule. Pour une fonction $F$ affine, $H_{F_a}=0$ et la formule se réduit aussi au premier terme.

## VIII. Moindres carrés non linéaires et Gauss–Newton

Soit un résidu $r:\mathbb R^n\to\mathbb R^m$, et
\[
L(x)=\frac12\|r(x)\|_2^2=\frac12\sum_{a=1}^m r_a(x)^2.
\]
La Jacobienne du résidu $J_r\in\mathbb R^{m\times n}$ et la règle de chaîne donnent
\[
\nabla L=J_r^\top r\in\mathbb R^n.
\]
En dérivant encore,
\[
H_L=J_r^\top J_r+\sum_{a=1}^m r_a H_{r_a}.
\]
Le premier terme est la matrice **Gauss–Newton**. Il est PSD car $u^\top J_r^\top J_r u=\|J_r u\|_2^2\ge0$. L'approximation omet le terme pondéré par le résidu. Elle est exacte si $r(x)=0$ ou si les composantes du résidu sont affines; elle peut être pertinente lorsque le résidu est petit, sans être garantie exacte pour un résidu élevé ou fortement non linéaire.

L'approximation peut être singulière si $J_r$ n'a pas le rang colonne plein. L'amortissement $J_r^\top J_r+\lambda I$ avec $\lambda>0$ est PD et améliore la résolution, mais il modifie l'étape et ne transforme pas toute fonction en problème convexe. Gauss–Newton n'offre pas à lui seul une garantie de convergence globale.

### Exemple — l'approximation peut différer de la Hessienne exacte

Prenons $r(x,y)=(x^2-1,\,y)^\top$ et $L=\tfrac12[(x^2-1)^2+y^2]$. Au point $(x,y)=(1/2,1/5)$,
\[
r=(-3/4,1/5)^\top,\qquad
J_r=\begin{bmatrix}1&0\\0&1\end{bmatrix},\qquad
J_r^\top J_r=I.
\]
Seule la première composante du résidu a une Hessienne non nulle : $H_{r_1}=\operatorname{diag}(2,0)$. Par conséquent,
\[
H_L=I+(-3/4)\operatorname{diag}(2,0)
=\operatorname{diag}(-1/2,1),
\]
alors que Gauss–Newton donne $I$. Ici la Hessienne exacte est indéfinie, malgré l'approximation PSD; l'omission du terme résiduel change donc la courbure.

## IX. Sensibilité et conditionnement

Les valeurs singulières de $J_F(x)$ quantifient les étirements de la linéarisation. Si $J$ a le rang colonne plein, le conditionnement spectral $\kappa_2(J)=\sigma_{\max}(J)/\sigma_{\min}(J)$ mesure la sensibilité inverse locale; si la plus petite valeur singulière est nulle, l'inversion locale linéaire n'est pas possible et on peut considérer le conditionnement infini. Pour un problème de moindres carrés de rang plein, la condition de $J^\top J$ vaut $\kappa_2(J)^2$ en norme 2, car ses valeurs propres sont les $\sigma_i(J)^2$.

Un grand conditionnement indique que de petites perturbations de sorties peuvent engendrer de grandes variations de paramètres estimés. Cela ne signifie pas automatiquement que l'évaluation directe de $F$ est instable : une matrice peut être bien bornée en action directe et mal inversible. Le rang et le conditionnement décrivent le modèle local, pas tout comportement global ni l'effet du bruit et de la régularisation.

## X. Figure — Jacobienne, noyau et courbure

```mermaid
flowchart LR
  H["h ∈ Rⁿ"] --> J["J_F(x) : Rⁿ → Rᵐ"]
  J --> O["J h : variation de 1er ordre"]
  K["h ∈ ker J"] -. "aucun effet de 1er ordre" .-> J
  F["scalaire f, gradient colonne"] --> M["H_f : variation du gradient"]
  M --> Q["hᵀ H_f h : courbure directionnelle"]
  Q --> T["Taylor d'ordre 2"]
```

Le noyau indique les directions non visibles à l'ordre un; la Hessienne décrit ce que l'approximation linéaire ne capture pas pour une fonction scalaire.

## XI. Vérification NumPy reproductible

```python
import numpy as np

def jacobian_central(F, x, eps=1e-6):
    x = np.asarray(x, dtype=float)
    y = np.asarray(F(x), dtype=float)
    J = np.empty((y.size, x.size), dtype=float)
    for j in range(x.size):
        e = np.zeros_like(x)
        e[j] = 1.0
        J[:, j] = (F(x + eps * e) - F(x - eps * e)) / (2.0 * eps)
    return J

def hessian_from_gradient(grad, x, eps=1e-6):
    x = np.asarray(x, dtype=float)
    H = np.empty((x.size, x.size), dtype=float)
    for j in range(x.size):
        e = np.zeros_like(x)
        e[j] = 1.0
        H[:, j] = (grad(x + eps * e) - grad(x - eps * e)) / (2.0 * eps)
    return H

# Jacobienne : forme (2,2), rang 1, direction de noyau
def F(z):
    return np.array([z[0] ** 2 + z[1], z[0] * z[1]])

a = np.array([1., 2.])
J = np.array([[2., 1.], [2., 1.]])
np.testing.assert_allclose(jacobian_central(F, a), J, rtol=1e-6, atol=1e-7)
assert np.linalg.matrix_rank(J) == 1
np.testing.assert_allclose(J @ np.array([1., -2.]), [0., 0.])

# Hessienne de f=x^2+xy+y^2
def grad_q(z):
    return np.array([2. * z[0] + z[1], z[0] + 2. * z[1]])

Hq = hessian_from_gradient(grad_q, np.array([1., -1.]))
np.testing.assert_allclose(Hq, [[2., 1.], [1., 2.]], rtol=1e-6, atol=1e-7)
np.testing.assert_allclose(np.linalg.eigvalsh(Hq), [1., 3.], atol=1e-7)

# Hessienne exacte contre Gauss-Newton pour le résidu non linéaire
theta = np.array([0.5, 0.2])
r = np.array([theta[0] ** 2 - 1., theta[1]])
Jr = np.array([[2. * theta[0], 0.], [0., 1.]])
Hgn = Jr.T @ Jr
Hexact = Hgn + r[0] * np.array([[2., 0.], [0., 0.]])
np.testing.assert_allclose(Hgn, np.eye(2))
np.testing.assert_allclose(Hexact, [[-0.5, 0.], [0., 1.]])
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.` Les différences finies centrées sont des approximations dépendantes du pas; elles contrôlent ici des fonctions polynomiales lisses et des dérivées analytiques. Elles ne remplacent pas une preuve et peuvent échouer à caractériser une branche non lisse.

## XII. Méthode de diagnostic et erreurs fréquentes

1. **Écrire les dimensions.** $J_F$ est $(m,n)$; $H_f$ est $(n,n)$; gradients sont des colonnes.
2. **Séparer premier et second ordre.** $J h=0$ annule le premier ordre seulement; une variation en $O(\|h\|^2)$ peut rester.
3. **Vérifier la régularité.** La symétrie de la Hessienne utilise l'égalité des dérivées mixtes sous hypothèses de régularité, pas une simple convention de notation.
4. **Vérifier stationnarité avant un test Hessien.** Une Hessienne PD n'est une condition suffisante de minimum local strict qu'au point stationnaire et sous régularité $C^2$.
5. **Ne pas confondre nécessaire et suffisant.** Hessienne PSD est nécessaire au minimum; elle ne suffit pas, comme le montre $x^4$ en 0.
6. **Ne pas conclure de convexité globale d'un Hessien local.** Il faut une Hessienne PSD sur un domaine convexe, pas seulement au point étudié.
7. **Inclure les termes de second ordre de la composition.** La formule $J^T H_gJ$ est incomplète si les composantes de $F$ sont non linéaires et le gradient de $g$ non nul.
8. **Nommer l'approximation Gauss–Newton.** $J_r^T J_r$ est le premier terme de la Hessienne; ignorer le résidu pondérant les Hessiennes de $r_a$ est une approximation.
9. **Interpréter le conditionnement avec le bon problème.** Une Jacobienne mal conditionnée rend l'inversion sensible; cela ne signifie pas que toute évaluation avant est instable.

## XIII. Exercices progressifs et corrigés

### Exercice 1 — Jacobienne, rang et noyau

Pour $F(x,y)=(x+2y,2x+4y)$, calculer $J_F$, son rang et une base du noyau.

**Corrigé.** $J_F=\begin{bmatrix}1&2\\2&4\end{bmatrix}$, de rang 1 car la seconde ligne est le double de la première. Le système $h_1+2h_2=0$ donne $\ker J_F=\operatorname{span}\{(-2,1)^\top\}$.

### Exercice 2 — dérivée directionnelle seconde

Soit $f(x,y)=3x^2+2xy+y^2$. Calculer la Hessienne et $D^2f(x)[h,h]$ pour $h=(1,-1)^\top$.

**Corrigé.** $\nabla f=(6x+2y,2x+2y)^\top$ et $H=\begin{bmatrix}6&2\\2&2\end{bmatrix}$. On a $Hh=(4,0)^\top$, donc $h^T Hh=4$.

### Exercice 3 — classification stationnaire

Classer l'origine pour $f(x,y)=x^2+4xy+y^2$.

**Corrigé.** Le gradient s'annule en 0 et $H=\begin{bmatrix}2&4\\4&2\end{bmatrix}$ a valeurs propres 6 et $-2$. La Hessienne est indéfinie; l'origine est un point selle.

### Exercice 4 — condition nécessaire ou suffisante

Comparer le test Hessien en 0 pour $p(x)=x^4$ et $q(x)=x^3$. Pourquoi ne tranche-t-il pas ?

**Corrigé.** Dans les deux cas, la dérivée première et la Hessienne (ici $f''$) valent 0 en 0, donc le test PSD est nécessaire mais non concluant. $x^4$ a un minimum strict; $x^3$ change de signe et n'a pas d'extremum.

### Exercice 5 — chaîne au second ordre

Soit $F:\mathbb R^n\to\mathbb R^m$ affine et $g:\mathbb R^m\to\mathbb R$ de classe $C^2$. Simplifier $H_{g\circ F}$.

**Corrigé.** Chaque composante affine de $F$ a Hessienne nulle. Le second terme de la formule générale s'annule, donc $H_{g\circ F}=J_F^T H_g(F(x))J_F$, de forme $(n,n)$.

### Exercice 6 — Gauss–Newton

Pour $L(x)=\tfrac12\|r(x)\|^2$, écrire la Hessienne exacte, indiquer l'approximation Gauss–Newton et donner deux cas où elles coïncident.

**Corrigé.** $H_L=J_r^T J_r+\sum_a r_aH_{r_a}$. Gauss–Newton utilise $J_r^T J_r$. Elles coïncident si $r=0$ au point étudié ou si toutes les composantes de $r$ sont affines (leurs Hessiennes sont nulles).

### Exercice 7 — conditionnement d'un système de moindres carrés

Une Jacobienne $J\in\mathbb R^{m\times n}$ est de rang colonne plein. Si $\kappa_2(J)=10^3$, quelle est la condition spectrale de $J^TJ$ ? Que se passe-t-il si le rang colonne est perdu ?

**Corrigé.** Les valeurs propres de $J^TJ$ sont $\sigma_i(J)^2$; donc $\kappa_2(J^TJ)=\sigma_{\max}^2/\sigma_{\min}^2=\kappa_2(J)^2=10^6$. Si le rang colonne est perdu, $\sigma_{\min}=0$ et $J^TJ$ est singulière; son conditionnement spectral est infini, et l'inversion ordinaire n'est pas définie.

## XIV. Synthèse, sources et limites

- La Jacobienne transforme un déplacement d'entrée en variation de sortie au premier ordre; son noyau signale des directions invisibles à cet ordre.
- Sous $C^2$, la Hessienne est symétrique et fournit le terme quadratique du développement de Taylor.
- Stationnarité est nécessaire pour un extremum intérieur; PSD est nécessaire à un minimum, PD suffit pour un minimum strict sous régularité.
- La règle de chaîne au second ordre contient $J^T H_g J$ et un terme de courbure des composantes de $F$.
- Gauss–Newton omet le terme résiduel; $J^TJ$ est PSD mais peut être singulière et très mal conditionnée.

**Références consultées le 27 décembre 2026.** Les dérivées matricielles et Hessiennes sont répertoriées dans Petersen et Pedersen, *The Matrix Cookbook* (version 2012), [PDF](https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf). Les principes de calcul différentiel numérique et de rétropropagation sont présentés dans Goodfellow, Bengio et Courville, *Deep Learning* (2016), chapitres 4 et 6, [Numerical Computation](https://www.deeplearningbook.org/contents/numerical.html) et [Deep Feedforward Networks](https://www.deeplearningbook.org/contents/mlp.html). La comparaison numérique est faite avec NumPy [`numpy.testing.assert_allclose`](https://numpy.org/doc/stable/reference/generated/numpy.testing.assert_allclose.html). Les liens ont répondu HTTP 200 au contrôle. Les exemples et démonstrations sont originaux; l'accès HTTP ne valide pas toute l'interprétation.

**Périmètre.** Le chapitre traite des fonctions $C^2$ sur des espaces réels finis, des dérivées coordonnées, des extrema intérieurs non contraints et des moindres carrés non linéaires. Il ne couvre pas les conditions KKT, les fonctions non lisses, les Hessiennes généralisées, l'autodifférentiation en détail, ni les garanties globales des méthodes de Newton. Les différences finies et conditionnements numériques dépendent de l'échelle et de la précision.

## Vérification interne des nombres affichés

Les Jacobiennes, noyaux, gradients, Hessiennes, variations de Taylor, correction Gauss–Newton et nombres de conditionnement des exercices ont été recalculés. Le bloc Python vérifie Jacobienne/Hessienne et la décomposition exacte contre Gauss–Newton; deux revues indépendantes ont accepté les conventions, dérivations, calculs, sept corrigés, contrôles et quatre références.
