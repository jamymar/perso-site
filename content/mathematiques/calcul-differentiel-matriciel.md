---
id: math-matrix-differential-calculus
subject: "01 — Mathématiques appliquées à l'IA"
title: "Calcul différentiel matriciel"
duration: "3 h (cours, dérivations et exercices)"
prerequisites:
  - "Applications linéaires, matrices, produit scalaire et norme de Frobenius"
  - "Dérivées de fonctions d'une variable et moindres carrés"
objectives:
  - "Distinguer dérivée, différentielle, gradient et Jacobienne."
  - "Lire les formes et dimensions de dérivées avec une convention colonne explicite."
  - "Dériver des formes linéaires, quadratiques et des traces/Frobenius."
  - "Appliquer la règle de chaîne et calculer un gradient de moindres carrés."
status: "Chapitre rédigé; dérivations, calculs, corrigés et code vérifiés; revue indépendante acceptée dans le périmètre indiqué"
---

# Calcul différentiel matriciel

> **Convention du chapitre.** Les variables vecteurs sont des colonnes. Le gradient d'une fonction scalaire $f:\mathbb R^n\to\mathbb R$ est une colonne $\nabla f(x)\in\mathbb R^n$, définie par $df=\nabla f(x)^\top dx$. La Jacobienne d'une fonction vectorielle $F:\mathbb R^n\to\mathbb R^m$ a $m$ lignes et $n$ colonnes. Chaque formule annonce ses dimensions.

## I. Pourquoi le calcul différentiel matriciel est essentiel

L'entraînement d'un modèle revient souvent à calculer la variation d'une perte lorsque ses paramètres changent légèrement. Les couches sont des fonctions de vecteurs ou de matrices; leur dérivée compose les effets locaux en remontant le réseau. Les moindres carrés, pénalités quadratiques, projections et fonctions de trace se dérivent efficacement sans développer chaque coordonnée une par une.

Les erreurs de transposition sont fréquentes parce que des cours utilisent parfois les gradients en ligne et parfois en colonne. Une formule peut sembler scalaire et être fausse en dimensions. Le réflexe de ce chapitre est d'écrire la différentielle d'abord, puis d'identifier le vecteur ou la matrice qui la représente avec le produit scalaire choisi.

## II. Prérequis et conventions

On travaille sur des espaces réels de dimension finie et des fonctions différentiables. Pour un vecteur, la différentielle $dx$ est un petit déplacement. Pour une matrice $X\in\mathbb R^{m\times n}$, $dX$ est une perturbation de même forme. Les termes d'ordre supérieur en $\|dx\|$ ou $\|dX\|_F$ sont omis dans une différentielle.

Pour les matrices, le produit scalaire utilisé est le produit de Frobenius
\[
\langle G,H\rangle_F=\operatorname{tr}(G^\top H),
\]
qui ne s'applique qu'à deux matrices de même forme. La norme correspondante est $\|H\|_F=\sqrt{\langle H,H\rangle_F}$. Les identités de trace supposent que les produits sont définis et que la trace porte sur une matrice carrée.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, il faut pouvoir :

1. Définir la différentielle comme l'approximation linéaire locale.
2. Relier une différentielle scalaire à son gradient colonne.
3. Construire la Jacobienne et vérifier ses dimensions.
4. Appliquer la règle de chaîne sous forme différentielle et en forme matricielle.
5. Dériver les formes linéaires, quadratiques, traces et moindres carrés.
6. Vérifier un gradient analytique par différences finies.

## IV. Dérivée et différentielle : la linéarisation locale

Une fonction $f:\mathbb R^n\to\mathbb R^m$ est différentiable en $x$ s'il existe une application linéaire $Df(x):\mathbb R^n\to\mathbb R^m$ telle que
\[
f(x+h)=f(x)+Df(x)[h]+o(\|h\|)\quad\text{quand }h\to0.
\]
La **dérivée** $Df(x)$ est cette application linéaire; la **différentielle** $df$ est souvent la notation de son action sur une perturbation : $df=Df(x)[dx]$. On peut lire
\[
f(x+dx)\approx f(x)+df.
\]
La différentielle garde explicite le petit changement d'entrée et constitue un moyen sûr de dériver des expressions composées.

Pour $F:\mathbb R^n\to\mathbb R^m$, la représentation de $DF(x)$ dans les bases canoniques est la **Jacobienne**
\[
J_F(x)=\begin{bmatrix}
\partial F_1/\partial x_1&\cdots&\partial F_1/\partial x_n\\
\vdots&&\vdots\\
\partial F_m/\partial x_1&\cdots&\partial F_m/\partial x_n
\end{bmatrix}\in\mathbb R^{m\times n},
\qquad dF=J_F(x)\,dx.
\]
La ligne $i$ contient les dérivées de la sortie $F_i$ par rapport aux entrées. L'application dérivée est intrinsèque; la matrice dépend des bases coordonnées utilisées.

Pour une fonction scalaire $f:\mathbb R^n\to\mathbb R$, la différentielle est une forme linéaire. Avec le produit scalaire Euclidien, il existe un unique gradient colonne $\nabla f(x)\in\mathbb R^n$ tel que
\[
df= Df(x)[dx]=\nabla f(x)^\top dx.
\]
La Jacobienne d'une fonction scalaire, si on la note en convention lignes, est $J_f=\nabla f^\top$ de forme $1\times n$; le gradient colonne est sa transposée. Ce sont deux représentations du même covecteur différentiel sous conventions distinctes, pas deux dérivées contradictoires.

Une dérivée ne doit pas être confondue avec les seules dérivées partielles. L'existence de toutes les dérivées partielles en un point ne garantit pas la différentiabilité à ce point; la différentielle doit fournir une approximation linéaire avec un reste $o(\|h\|)$.

### Exemple — Jacobienne d'une transformation vectorielle non linéaire

Soit $F(x_1,x_2)=(x_1+2x_2,\,x_1x_2)$. Alors
\[
J_F(x)=\begin{bmatrix}1&2\\x_2&x_1\end{bmatrix}\in\mathbb R^{2\times2}.
\]
Au point $x=(1,3)^\top$, une perturbation $dx=(\delta_1,\delta_2)^\top$ produit au premier ordre $dF=(\delta_1+2\delta_2,\,3\delta_1+\delta_2)^\top$. Par exemple pour $dx=(0.01,-0.02)^\top$, l'approximation vaut $(-0.03,0.01)^\top$.

## V. Gradient colonne et dérivées d'expressions vectorielles

Les formules sont déduites par identification de $df$ avec $\nabla f^\top dx$.

### Fonction linéaire

Pour $a,x\in\mathbb R^n$ et $f(x)=a^\top x\in\mathbb R$,
\[
df=a^\top dx,\qquad \nabla f(x)=a\in\mathbb R^n.
\]
La forme est une ligne appliquée à un déplacement colonne; son gradient, selon notre convention, est une colonne.

### Forme quadratique, matrice pas nécessairement symétrique

Pour $A\in\mathbb R^{n\times n}$ et $f(x)=x^\top Ax\in\mathbb R$,
\[
df=dx^\top Ax+x^\top A\,dx
=x^\top A^\top dx+x^\top A\,dx
=\big((A+A^\top)x\big)^\top dx.
\]
Donc
\[
\boxed{\nabla f(x)=(A+A^\top)x.}
\]
Si $A=A^\top$, cela devient $2Ax$. Si $f(x)=\tfrac12x^\top Ax$, le gradient est $\tfrac12(A+A^\top)x$ et vaut $Ax$ quand $A$ est symétrique. Écrire $2Ax$ sans vérifier la symétrie est une erreur classique.

### Exemple numérique — forme quadratique non symétrique

Prenons $A=\begin{bmatrix}2&1\\0&3\end{bmatrix}$ et $x=(1,2)^\top$. On a $Ax=(4,6)^\top$ et $f(x)=x^\top Ax=16$. Le gradient est
\[
\nabla f(x)=(A+A^\top)x
=\begin{bmatrix}4&1\\1&6\end{bmatrix}\begin{bmatrix}1\\2\end{bmatrix}
=\begin{bmatrix}6\\13\end{bmatrix}.
\]
Pour le déplacement $h=(2,-1)^\top$, la dérivée directionnelle vaut $\nabla f(x)^\top h=12-13=-1$. La matrice n'est pas symétrique; la formule $2Ax=(8,12)^\top$ donnerait une réponse incorrecte.

## VI. Différentielle matricielle et produit de Frobenius

Pour $X\in\mathbb R^{m\times n}$ et une fonction scalaire $f(X)$, on définit son gradient matriciel $\nabla_X f\in\mathbb R^{m\times n}$ par
\[
df=\langle\nabla_X f,dX\rangle_F
=\operatorname{tr}\big((\nabla_X f)^\top dX\big).
\]
La matrice gradient a exactement la forme de $X$. Une identité de différentielle révèle souvent les transpositions sans avoir à développer les $mn$ coordonnées.

### Trace linéaire

Pour $C,X\in\mathbb R^{m\times n}$,
\[
f(X)=\operatorname{tr}(C^\top X),\qquad
df=\operatorname{tr}(C^\top dX)=\langle C,dX\rangle_F,
\]
donc $\nabla_X f=C$. Les formes de $C,X,dX$ sont toutes $(m,n)$.

### Forme quadratique matricielle

Soient $A\in\mathbb R^{m\times m}$ et $X\in\mathbb R^{m\times n}$. Pour $f(X)=\tfrac12\operatorname{tr}(X^\top AX)$,
\[
df=\tfrac12\operatorname{tr}(dX^\top AX+X^\top A\,dX)
=\left\langle\tfrac12(A+A^\top)X,dX\right\rangle_F.
\]
Ainsi $\nabla_X f=\tfrac12(A+A^\top)X\in\mathbb R^{m\times n}$; si $A$ est symétrique, le gradient vaut $AX$. La multiplication se fait à gauche, et la forme confirme les dimensions : $(m,m)(m,n)=(m,n)$.

## VII. Règle de chaîne en notation différentielle

Soient $F:\mathbb R^n\to\mathbb R^m$ et $G:\mathbb R^m\to\mathbb R^p$. Un déplacement $dx$ donne d'abord $dF=J_F(x)dx$, puis
\[
d(G\circ F)=J_G(F(x))dF
=J_G(F(x))J_F(x)dx.
\]
Par conséquent,
\[
J_{G\circ F}(x)=J_G(F(x))J_F(x)\in\mathbb R^{p\times n}.
\]
Les formes s'enchaînent de droite à gauche : $(p\times m)(m\times n)=p\times n$. C'est la règle locale du calcul différentiel; la rétropropagation applique la transposée de cette relation pour remonter un gradient colonne.

Si $g:\mathbb R^m\to\mathbb R$ est scalaire et $y=F(x)$, alors
\[
\nabla_x(g\circ F)(x)=J_F(x)^\top\nabla_y g(y).
\]
Les dimensions sont $(n\times m)(m\times1)=(n\times1)$. Dans une couche affine $y=Wx+b$ avec $W\in\mathbb R^{m\times n}$, $J_y=W$. Si la perte fournit $\nabla_y\mathcal L\in\mathbb R^m$, alors $\nabla_x\mathcal L=W^\top\nabla_y\mathcal L\in\mathbb R^n$.

### Exemple numérique — rétropropagation d'une couche affine

Soient
\[
W=\begin{bmatrix}1&2&0\\-1&1&1\end{bmatrix},\quad
x=\begin{bmatrix}1\\2\\-1\end{bmatrix},\quad
b=\begin{bmatrix}0\\1\end{bmatrix}.
\]
Alors $y=Wx+b=(5,1)^\top$. Pour $\mathcal L(y)=\tfrac12\|y\|_2^2$, $\nabla_y\mathcal L=y$, donc
\[
\nabla_x\mathcal L=W^\top y
=\begin{bmatrix}1&-1\\2&1\\0&1\end{bmatrix}\begin{bmatrix}5\\1\end{bmatrix}
=\begin{bmatrix}4\\11\\1\end{bmatrix}.
\]
Le biais influe sur $y$ et le gradient, mais $\partial y/\partial x=W$.

## VIII. Moindres carrés et gradient

Soient $A\in\mathbb R^{m\times n}$, $x\in\mathbb R^n$ et $b\in\mathbb R^m$. La perte quadratique
\[
\mathcal L(x)=\frac12\|Ax-b\|_2^2
=\frac12(Ax-b)^\top(Ax-b)
\]
a un résidu $r=Ax-b\in\mathbb R^m$. Sa différentielle est
\[
d\mathcal L=r^\top A\,dx=(A^\top r)^\top dx,
\]
donc
\[
\boxed{\nabla_x\mathcal L=A^\top(Ax-b)\in\mathbb R^n.}
\]
Le facteur $1/2$ annule le 2 provenant de la dérivée du carré. Sans $1/2$, le gradient est $2A^\top(Ax-b)$.

Pour une variable matricielle $X\in\mathbb R^{n\times q}$ et une cible $B\in\mathbb R^{m\times q}$, posons
\[
\mathcal L(X)=\frac12\|AX-B\|_F^2,
\quad A\in\mathbb R^{m\times n}.
\]
Le résidu $R=AX-B$ est $(m,q)$. Comme $dR=A\,dX$,
\[
d\mathcal L=\operatorname{tr}(R^\top A\,dX)
=\langle A^\top R,dX\rangle_F,
\qquad
\nabla_X\mathcal L=A^\top(AX-B)\in\mathbb R^{n\times q}.
\]
Cette formule est la version à plusieurs colonnes du problème vectoriel et conserve les dimensions.

### Exemple numérique — gradient d'une perte de moindres carrés

Prenons
\[
A=\begin{bmatrix}1&2\\0&1\\1&0\end{bmatrix},\quad
x=\begin{bmatrix}1\\-1\end{bmatrix},\quad
b=\begin{bmatrix}0\\1\\2\end{bmatrix}.
\]
On trouve $Ax=(-1,-1,1)^\top$, $r=Ax-b=(-1,-2,-1)^\top$, et $\mathcal L=\tfrac12(1+4+1)=3$. Le gradient vaut
\[
A^\top r=
\begin{bmatrix}1&0&1\\2&1&0\end{bmatrix}
\begin{bmatrix}-1\\-2\\-1\end{bmatrix}
=\begin{bmatrix}-2\\-4\end{bmatrix}.
\]
La forme est $(n,1)=(2,1)$, comme celle de $x$.

## IX. Figure — dériver puis composer

```mermaid
flowchart LR
  X["x ∈ Rⁿ<br/>dx ∈ Rⁿ"] --> F["F : Rⁿ → Rᵐ<br/>dF = JF dx"]
  F --> G["g : Rᵐ → R<br/>dg = ∇gᵀ dF"]
  G --> C["∇x(g∘F) = JFᵀ ∇g"]
  C --> L["Gradient colonne ∈ Rⁿ"]
```

Chaque dérivée transforme une perturbation de l'espace d'entrée vers celle de sortie. Le gradient remonte dans le sens opposé par transposition parce que la différentielle scalaire est représentée comme un produit scalaire avec une colonne.

## X. Vérification par différences finies

Une dérivée directionnelle peut être approchée par différence centrée :
\[
\nabla f(x)^\top h\approx\frac{f(x+\varepsilon h)-f(x-\varepsilon h)}{2\varepsilon}.
\]
En prenant successivement $h=e_j$, on vérifie les composantes. Le contrôle n'est pas une preuve : un pas trop grand crée une erreur de troncature, un pas trop petit subit l'annulation numérique. Il faut comparer avec une tolérance et plusieurs échelles si le problème est mal conditionné.

```python
import numpy as np

def finite_difference_gradient(f, x, eps=1e-6):
    out = np.empty_like(x, dtype=float)
    for j in range(x.size):
        e = np.zeros_like(x, dtype=float)
        e[j] = 1.0
        out[j] = (f(x + eps * e) - f(x - eps * e)) / (2.0 * eps)
    return out

# Forme quadratique non symétrique : grad = (A + A.T) x
Aq = np.array([[2., 1.], [0., 3.]])
xq = np.array([1., 2.])
f_quad = lambda x: x @ Aq @ x
grad_quad = (Aq + Aq.T) @ xq
np.testing.assert_allclose(grad_quad, [6., 13.])
np.testing.assert_allclose(finite_difference_gradient(f_quad, xq),
                           grad_quad, rtol=1e-6, atol=1e-7)

# Moindres carrés : grad = A.T @ (A @ x - b)
Al = np.array([[1., 2.], [0., 1.], [1., 0.]])
xl = np.array([1., -1.])
b = np.array([0., 1., 2.])
f_ls = lambda x: 0.5 * np.linalg.norm(Al @ x - b) ** 2
grad_ls = Al.T @ (Al @ xl - b)
np.testing.assert_allclose(grad_ls, [-2., -4.])
np.testing.assert_allclose(finite_difference_gradient(f_ls, xl),
                           grad_ls, rtol=1e-6, atol=1e-7)
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.` Les différences finies vérifient les dérivées aux points choisis; elles ne contrôlent pas chaque entrée ni chaque branche d'une fonction non lisse.

## XI. Méthode de diagnostic et erreurs fréquentes

1. **Écrire les dimensions avant de dériver.** Pour $F:\mathbb R^n\to\mathbb R^m$, $J_F$ est $(m,n)$ et $dF=J_Fdx$.
2. **Préciser gradient colonne ou ligne.** Ici $\nabla f$ est une colonne et $df=\nabla f^\top dx$; si un ouvrage utilise une Jacobienne-ligne pour un scalaire, c'est $\nabla f^\top$.
3. **Dériver sous la trace plutôt que mémoriser une transposition.** Réécrire $df=\operatorname{tr}(G^\top dX)$ identifie le gradient $G$ sans deviner son orientation.
4. **Vérifier la symétrie d'une forme quadratique.** Le gradient de $x^\top Ax$ est $(A+A^\top)x$; $2Ax$ n'est correct que si $A=A^\top$.
5. **Respecter l'ordre de la chaîne.** Si $F$ mène de $n$ à $m$ et $G$ de $m$ à $p$, le produit est $J_GJ_F$, de forme $(p,n)$.
6. **Ne pas oublier l'adjoint/transposé en rétropropagation.** Avec gradients colonnes, $\nabla_x=J_F^\top\nabla_y$.
7. **Inclure le facteur de la perte.** Le facteur $1/2$ dans les moindres carrés annule le 2; sans lui, le gradient est doublé.
8. **Nommer le produit scalaire matriciel.** Sous Frobenius, $df=\operatorname{tr}(G^\top dX)$; une convention différente doit être convertie avant de lire les dimensions.
9. **Ne pas prendre les différences finies pour une démonstration.** Elles peuvent manquer une erreur sur une direction non testée ou masquer une non-différentiabilité.

## XII. Exercices progressifs et corrigés

### Exercice 1 — gradient d'une forme linéaire

Soient $a=(2,-1,3)^\top$ et $f(x)=a^\top x$. Donner la forme de $df$ et le gradient selon la convention colonne.

**Corrigé.** $df=a^\top dx$ et $\nabla f=a=(2,-1,3)^\top$, forme $(3,1)$. La Jacobienne-ligne correspondante serait $a^\top$.

### Exercice 2 — Jacobienne et dimensions

Pour $F:\mathbb R^2\to\mathbb R^3$, $F(x_1,x_2)=(x_1^2,x_1x_2,x_2+1)$, calculer $J_F$ et $dF$.

**Corrigé.**
\[
J_F=\begin{bmatrix}2x_1&0\\x_2&x_1\\0&1\end{bmatrix}\in\mathbb R^{3\times2},\qquad
dF=J_F\begin{bmatrix}dx_1\\dx_2\end{bmatrix}
=\begin{bmatrix}2x_1dx_1\\x_2dx_1+x_1dx_2\\dx_2\end{bmatrix}\in\mathbb R^3.
\]

### Exercice 3 — quadratique sans hypothèse de symétrie

Pour $f(x)=x^\top Ax$ avec $A=\begin{bmatrix}1&4\\-2&3\end{bmatrix}$, donner $\nabla f(x)$ et le gradient au point $x=(1,2)^\top$.

**Corrigé.** $A+A^\top=\begin{bmatrix}2&2\\2&6\end{bmatrix}$, donc $\nabla f=(A+A^\top)x$. Au point donné, le gradient est $(6,14)^\top$. La formule $2Ax$ donnerait une valeur différente et n'est pas applicable car $A$ n'est pas symétrique.

### Exercice 4 — trace quadratique matricielle

Soient $A\in\mathbb R^{3\times3}$ et $X\in\mathbb R^{3\times2}$. Pour $f(X)=\tfrac12\operatorname{tr}(X^\top AX)$, donner la forme et l'expression du gradient; simplifier si $A=A^\top$.

**Corrigé.** $\nabla_X f=\tfrac12(A+A^\top)X\in\mathbb R^{3\times2}$. Si $A$ est symétrique, cela se simplifie en $AX$, toujours de forme $(3,2)$.

### Exercice 5 — moindres carrés

Avec $A=\begin{bmatrix}1&0\\1&1\\0&2\end{bmatrix}$ de forme $(3,2)$, $x\in\mathbb R^2$ et $b\in\mathbb R^3$, donner le gradient de $\tfrac12\|Ax-b\|_2^2$ et sa forme.

**Corrigé.** $\nabla_x=A^\top(Ax-b)\in\mathbb R^2$. Le résidu a forme $(3,1)$; multiplication par $A^\top\in\mathbb R^{2\times3}$ produit bien $(2,1)$.

### Exercice 6 — règle de chaîne et rétropropagation

Soit $y=Wx+b$ avec $W\in\mathbb R^{4\times3}$, $x\in\mathbb R^3$ et une perte scalaire $\mathcal L(y)$. Si $\nabla_y\mathcal L\in\mathbb R^4$, quelle formule et quelle forme donnent $\nabla_x\mathcal L$ ?

**Corrigé.** $J_y=W$ est $(4,3)$ et $\nabla_x\mathcal L=W^\top\nabla_y\mathcal L$. La forme est $(3,4)(4,1)=(3,1)$, celle du vecteur d'entrée. Le biais n'affecte pas $J_y$.

## XIII. Synthèse, sources et limites

- La différentielle est la meilleure approximation linéaire locale; la dérivée est l'application linéaire qui la produit.
- La Jacobienne représente une dérivée vectorielle; le gradient colonne représente une différentielle scalaire via le produit scalaire Euclidien.
- La règle de chaîne compose les Jacobiennes dans l'ordre compatible et fait remonter les gradients par transposition.
- Les différentielles de trace/Frobenius donnent des gradients matriciels de la forme de la variable.
- Le gradient de $\frac12\|Ax-b\|_2^2$ est $A^\top(Ax-b)$; dimensions et facteur $1/2$ sont vérifiés.

**Références consultées le 27 décembre 2026.** Les règles de dérivation matricielle et les identités de trace sont répertoriées dans Petersen et Pedersen, *The Matrix Cookbook* (version 2012), notamment les sections de dérivées matricielles, [PDF](https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf). Le contrôle des calculs numériques utilise NumPy; la documentation officielle de [`numpy.testing.assert_allclose`](https://numpy.org/doc/stable/reference/generated/numpy.testing.assert_allclose.html) décrit la comparaison à tolérance employée. Les URLs ont répondu HTTP 200 au contrôle. Les exemples et démonstrations sont originaux; le contrôle d'accès ne constitue pas un examen exhaustif de ces ressources.

**Périmètre.** Le chapitre utilise des espaces réels finis, les gradients colonnes, le produit Euclidien et le produit de Frobenius. Il ne couvre pas les gradients naturels, les variétés, la différentiation faible, les fonctions non différentiables, ni les conventions tensorielle d'ordre supérieur en détail. Les différences finies sont des contrôles numériques dépendants du pas et de la précision.

## Vérification interne des nombres affichés

Les dimensions et gradients des formes linéaires/quadratiques, la règle de chaîne et les deux exemples de moindres carrés ont été recalculés. Le bloc Python compare les gradients analytiques aux différences finies centrées; la revue indépendante a vérifié les conventions, dérivations, six corrigés, contrôles et deux références dans le périmètre indiqué.
