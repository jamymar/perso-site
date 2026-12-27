---
id: math-lagrange-multipliers
title: "Multiplicateurs de Lagrange et conditions KKT"
duration: "3 h (cours, démonstrations et exercices)"
prerequisites:
  - "Gradient, Jacobienne et Hessienne"
  - "Optimisation convexe et non convexe"
objectives:
  - "Écrire le lagrangien d’un problème sous contraintes et fixer le signe des multiplicateurs."
  - "Dériver les conditions nécessaires de Lagrange et KKT sous une qualification de contraintes."
  - "Distinguer conditions nécessaires et suffisantes, et utiliser Slater avec ses hypothèses."
  - "Interpréter les multiplicateurs et vérifier des solutions analytiques et numériques."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Multiplicateurs de Lagrange et conditions KKT

> **Convention utilisée dans tout ce chapitre.** On minimise $f(x)$ avec des inégalités écrites $g_i(x)\le 0$ et des égalités $h_j(x)=0$. Le lagrangien est
> \[
> L(x,\lambda,\mu)=f(x)+\lambda^\top h(x)+\mu^\top g(x),\qquad \mu\ge0.
> \]
> Les multiplicateurs des égalités $\lambda$ sont libres en signe; ceux des inégalités $\mu$ sont non négatifs. Changer le sens d’une contrainte sans changer ce signe est une source classique d’erreur.

## I. Pourquoi introduire des multiplicateurs ?

Un problème contraint cherche un optimum parmi les points admissibles, qui forment souvent une courbe, une surface ou une région avec frontière. Au minimum intérieur sans contrainte, le gradient de $f$ est nul. Sur une contrainte active, le gradient peut être non nul : il doit seulement ne pas pointer dans une direction admissible de diminution. Les multiplicateurs quantifient comment les gradients des contraintes équilibrent celui de l’objectif.

Considérons le problème différentiable
\[
\min_{x\in\mathbb R^n} f(x)\quad\text{sous}\quad h(x)=0,\qquad g_i(x)\le0\ (i=1,\ldots,m),
\]
où $h:\mathbb R^n\to\mathbb R^p$ et chaque $g_i:\mathbb R^n\to\mathbb R$ sont différentiables. Nous écrivons $J_h(x)$ pour la Jacobienne de $h$ (forme $p\times n$), et les gradients comme vecteurs colonnes. Le gradient d’une contrainte scalaire est donc une colonne de longueur $n$.

## II. Égalités : condition de Lagrange

Pour le problème
\[
\min f(x)\quad\text{sous}\quad h(x)=0,
\]
on définit
\[
L(x,\lambda)=f(x)+\lambda^\top h(x),\qquad \lambda\in\mathbb R^p.
\]
Si $x^\star$ est un minimum local régulier et si les gradients des $p$ égalités sont linéairement indépendants en $x^\star$ (rang $J_h(x^\star)=p$, condition LICQ pour les seules égalités), alors il existe $\lambda^\star$ tel que
\[
\boxed{h(x^\star)=0,\qquad \nabla f(x^\star)+J_h(x^\star)^\top\lambda^\star=0.}
\]
C’est une condition **nécessaire**, pas en général suffisante.

### Dérivation par les directions tangentes

Au voisinage d’un point régulier, une direction $v$ tangente à l’ensemble $h(x)=0$ vérifie au premier ordre $J_h(x^\star)v=0$. À un minimum local, la variation première de l’objectif dans toute direction tangente admissible doit s’annuler : $\nabla f(x^\star)^\top v=0$. Le gradient est ainsi orthogonal au noyau de $J_h$. En algèbre linéaire,
\[
\ker J_h^\perp=\operatorname{im}(J_h^\top),
\]
ce qui donne $\nabla f(x^\star)=-J_h^\top\lambda^\star$. L’indépendance des gradients assure la régularité locale et, dans ce cadre, l’existence des multiplicateurs. Si les gradients de contraintes sont dépendants, cette conclusion peut échouer, même à un minimum.

### Exemple calculé : projection sur une droite

Minimisons $f(x,y)=x^2+y^2$ sous $h(x,y)=x+y-1=0$. Le lagrangien est
\[
L=x^2+y^2+\lambda(x+y-1).
\]
Les équations stationnaires sont $2x+\lambda=0$, $2y+\lambda=0$, et l’égalité impose $x+y=1$. Donc $x=y=1/2$, $\lambda=-1$ et $f(x^\star,y^\star)=1/2$. L’unique gradient de contrainte $(1,1)^\top$ est non nul, donc LICQ est satisfaite. Géométriquement, $(1/2,1/2)$ est le point de la droite $x+y=1$ le plus proche de l’origine.

> Un multiplicateur d’égalité peut être positif, nul ou négatif. Si l’on avait défini $L=f-\lambda h$, la valeur du multiplicateur serait l’opposée, mais le point optimal resterait le même.

## III. Inégalités : conditions KKT et convention de signe

Pour une minimisation sous $g_i(x)\le0$ et $h(x)=0$, le lagrangien est
\[
L(x,\lambda,\mu)=f(x)+\lambda^\top h(x)+\sum_{i=1}^m\mu_i g_i(x),\qquad \mu_i\ge0.
\]
Les conditions de Karush–Kuhn–Tucker (KKT) sont les quatre groupes suivants :

1. **Stationnarité** : $\nabla f(x^\star)+J_h(x^\star)^\top\lambda^\star+\sum_i\mu_i^\star\nabla g_i(x^\star)=0$.
2. **Faisabilité primale** : $h(x^\star)=0$ et $g_i(x^\star)\le0$.
3. **Faisabilité duale** : $\mu_i^\star\ge0$.
4. **Complémentarité** : $\mu_i^\star g_i(x^\star)=0$ pour chaque $i$.

La complémentarité dit que chaque contrainte est soit inactive avec multiplicateur nul, soit active avec multiplicateur éventuellement positif. Une contrainte active peut aussi avoir un multiplicateur nul; « active » ne signifie pas automatiquement « influence marginale positive ».

### Exemple calculé : optimum au bord d’une région

Minimisons $f(x,y)=x^2+y^2$ sous $x+y\ge2$. Avec la convention retenue, on écrit $g(x,y)=2-x-y\le0$. Alors
\[
L=x^2+y^2+\mu(2-x-y),\qquad \mu\ge0.
\]
La solution est $x^\star=y^\star=1$, $g(x^\star)=0$, $\mu^\star=2$. En effet, $\nabla f=(2,2)^\top$ et $\nabla g=(-1,-1)^\top$, donc la stationnarité donne $(2,2)+2(-1,-1)=0$. La valeur minimale est 2. Le gradient de l’objectif n’est pas nul : l’optimum est sur le bord, et la contrainte compense sa composante normale.

Si la condition avait été écrite $x+y-2\ge0$, son multiplicateur dans une convention $L=f-\mu(x+y-2)$ serait aussi positif et égal à 2. Les deux écritures sont compatibles; mélanger les signes des deux conventions ne l’est pas.

## IV. Quand les KKT sont-elles nécessaires ?

Pour un problème possiblement non convexe, une condition KKT est nécessaire à un minimum local différentiable si une qualification de contraintes est satisfaite. Une qualification classique est **LICQ** : les gradients des égalités et ceux de toutes les inégalités actives en $x^\star$ sont linéairement indépendants. D’autres qualifications existent (par exemple MFCQ); il n’est pas nécessaire de les confondre avec LICQ.

Sans qualification, les multiplicateurs KKT peuvent manquer. Exemple : minimiser $f(x)=x$ sous $g(x)=x^2\le0$. Le seul point faisable est $x=0$, donc c’est un minimum. Pourtant $\nabla f(0)=1$ et $\nabla g(0)=0$; la stationnarité $1+\mu\,0=0$ est impossible. LICQ échoue puisque le gradient de la contrainte active est nul. Ce contre-exemple montre pourquoi une hypothèse de régularité est affichée dans les théorèmes nécessaires.

Même avec LICQ, KKT ne certifient pas un minimum global pour un problème non convexe. Ils décrivent une stationnarité contrainte; il peut s’agir d’un maximum, d’une selle ou d’un minimum local.

## V. Quand les KKT sont-elles suffisantes ? Convexité et Slater

Supposons $f$ et $g_i$ convexes et différentiables, et les égalités affines $Ax=b$. Si un point $x^\star$ et des multiplicateurs vérifient les KKT, alors $x^\star$ est un minimum global. Si $f$ est strictement convexe sur l’ensemble admissible, ce minimiseur est unique.

**Pourquoi la stationnarité suffit dans ce cas.** Pour tout point admissible $x$, la convexité donne
\[
f(x)\ge f(x^\star)+\nabla f(x^\star)^\top(x-x^\star).
\]
En remplaçant le gradient par l’expression issue de la stationnarité, le terme d’égalité s’annule car $A(x-x^\star)=0$. Pour chaque inégalité convexe,
$\nabla g_i(x^\star)^\top(x-x^\star)\le g_i(x)-g_i(x^\star)\le -g_i(x^\star)$. Après multiplication par $-\mu_i^\star$, chaque contribution est au moins $\mu_i^\star g_i(x^\star)=0$ par complémentarité. Ainsi $f(x)\ge f(x^\star)$.

La **condition de Slater** est une qualification de contraintes pour le problème convexe : il existe un point satisfaisant les égalités affines et vérifiant strictement toutes les inégalités convexes, $g_i(x)<0$. (Les contraintes inégalités affines peuvent, dans une version affinée de Slater, être satisfaites sans stricte inégalité.) Sous les hypothèses usuelles de convexité et de valeur optimale finie, Slater entraîne la dualité forte et l’existence de multiplicateurs optimaux. Cela fournit des KKT à l’optimum dans le cas différentiable. Slater n’est pas une condition nécessaire universelle de dualité forte.

### Dualité faible et forte

Pour $\mu\ge0$, on définit la fonction duale
\[
q(\lambda,\mu)=\inf_x L(x,\lambda,\mu),\qquad d^\star=\sup_{\lambda,\,\mu\ge0}q(\lambda,\mu).
\]
Si $x$ est admissible, alors $h(x)=0$ et $\mu_i g_i(x)\le0$, d’où $L(x,\lambda,\mu)\le f(x)$. Comme $q$ est l’infimum du lagrangien, $q(\lambda,\mu)\le f(x)$ pour chaque point admissible et donc
\[
\boxed{d^\star\le p^\star},
\]
où $p^\star$ est la valeur optimale primale. C’est la **dualité faible**, valide même en non-convexe. Quand $d^\star=p^\star$, il y a **dualité forte** (écart nul); elle n’est pas garantie par la seule écriture d’un lagrangien. En optimisation convexe, Slater est un critère classique qui assure cette égalité sous les conditions annoncées.

## VI. Interprétation et lien avec l’apprentissage

Dans un problème de minimisation, un multiplicateur d’inégalité mesure localement le coût d’un resserrement de la contrainte, quand la valeur optimale varie régulièrement et que les hypothèses de sensibilité sont satisfaites. Il est souvent appelé **prix d’ombre**. Cette lecture locale ne justifie pas une interprétation causale ni une extrapolation loin du réglage étudié.

Les formulations à marges des SVM illustrent le rôle des contraintes : les contraintes de marge ont des multiplicateurs, et dans la formulation duale, les exemples associés à des multiplicateurs non nuls jouent le rôle de vecteurs de support. Le modèle d’apprentissage, la marge et les hypothèses de convexité déterminent précisément quelles conclusions sont valides. D’autres problèmes ML imposent des budgets, des bornes ou une normalisation; les conditions KKT permettent alors de caractériser des candidats, sans garantir que le problème soit convexe ou qu’un algorithme les trouve.

## VII. Schéma de lecture des KKT

```mermaid
flowchart TD
  P[Problème min f(x)] --> C[Écrire h(x)=0 et g(x)≤0]
  C --> L[L=f+λᵀh+μᵀg, μ≥0]
  L --> S[Stationnarité]
  L --> F[Faisabilité primale et duale]
  L --> K[Complémentarité μᵢgᵢ=0]
  S --> R{Régularité ?}
  F --> R
  K --> R
  R -->|LICQ au minimum local| N[KKT nécessaires]
  R -->|Convexité + Slater| G[Dualité forte et optima caractérisables]
  N --> Q[En non-convexe : candidats, pas garantie globale]
```

## VIII. Erreurs fréquentes

1. **Inverser le signe de $\mu$.** Pour un minimum et $g\le0$, la convention ici impose $\mu\ge0$ et $L=f+\mu g$.
2. **Donner un signe aux multiplicateurs d’égalité.** Ils sont libres; seul le choix de signe devant $\lambda^\top h$ modifie leur valeur numérique.
3. **Oublier la complémentarité.** La stationnarité et la faisabilité seules ne forment pas le système KKT complet.
4. **Confondre contrainte active et multiplicateur strictement positif.** Une contrainte active peut avoir $\mu=0$.
5. **Utiliser KKT sans qualification de contraintes.** Au minimum non régulier de $f(x)=x$ sous $x^2\le0$, aucun multiplicateur n’existe.
6. **Prendre un point KKT pour un minimum global en non-convexe.** La suffisance globale demande notamment un cadre convexe.
7. **Croire que Slater et KKT sont la même chose.** KKT sont des relations d’optimalité; Slater est une condition de régularité/strict faisabilité qui, en contexte convexe, permet des garanties de dualité et de multiplicateurs.
8. **Oublier la frontière.** Un optimum contraint peut avoir $\nabla f\ne0$; les gradients des contraintes actives équilibrent le gradient objectif.
9. **Lire un multiplicateur comme une sensibilité globale ou une cause.** L’interprétation de prix d’ombre est locale et dépend d’hypothèses de régularité.
10. **Transposer la convention mathématique directement dans toute API.** SciPy SLSQP attend pour une contrainte `ineq` une fonction non négative; il faut donc lui passer $-g$ lorsque le cours écrit $g\le0$.

## IX. Exercices progressifs et corrigés

### Exercice 1 — Lagrangien d’une égalité

Pour minimiser $x^2+3y^2$ sous $x+y=2$, écrire le lagrangien et les équations de Lagrange.

**Correction.** $L=x^2+3y^2+\lambda(x+y-2)$. Les équations sont $2x+\lambda=0$, $6y+\lambda=0$, et $x+y=2$. Elles donnent $x=3/2$, $y=1/2$, $\lambda=-3$ et objectif $3$.

### Exercice 2 — Multiplicateur libre

Dans l’exercice 1, pourquoi le signe de $\lambda=-3$ ne viole-t-il aucune condition KKT ?

**Correction.** La contrainte est une égalité. Son multiplicateur est libre en signe. La condition $\mu\ge0$ ne concerne que les multiplicateurs des inégalités écrites sous la convention retenue.

### Exercice 3 — Contrainte inactive

Minimiser $x^2$ sous $x\le1$. Écrire $g(x)=x-1\le0$ et donner un triplet KKT.

**Correction.** L’optimum est $x^\star=0$, où $g(0)=-1<0$. Par complémentarité $\mu=0$, puis stationnarité $2x+\mu=0$ est satisfaite. Faisabilité duale $0\ge0$ également; le triplet est $(x,\mu)=(0,0)$.

### Exercice 4 — Bord actif

Minimiser $x^2$ sous $x\ge1$. Utiliser $g=1-x\le0$ et calculer $x^\star,\mu^\star$.

**Correction.** Le minimum faisable est $x^\star=1$. Stationnarité : $2x-\mu=0$, donc $\mu^\star=2$. La contrainte est active, $g(1)=0$, et complémentarité est vérifiée.

### Exercice 5 — Condition de régularité

Montrer que minimiser $x$ sous $x^2\le0$ possède un minimum mais pas de multiplicateur KKT.

**Correction.** La faisabilité impose $x=0$, donc le minimum est 0. À ce point, $g=0$, $g'=0$, et la stationnarité demanderait $1+\mu\cdot0=0$, impossible. Le gradient de la contrainte active est nul : LICQ échoue.

### Exercice 6 — Dualité faible

Justifier $q(\lambda,\mu)\le p^\star$ pour $\mu\ge0$.

**Correction.** Pour tout point admissible $x$, $L(x,\lambda,\mu)=f(x)+\sum_i\mu_i g_i(x)\le f(x)$ puisque $h=0$ et $g_i\le0$. L’infimum sur tous les $x$ vérifie $q\le L(x,\lambda,\mu)\le f(x)$. Cela vaut pour tout admissible, donc $q\le p^\star$; le supremum sur les variables duales garde cette borne : $d^\star\le p^\star$.

### Exercice 7 — Suffisance convexe

Pourquoi un point KKT est-il global si $f,g_i$ sont convexes différentiables et les égalités affines ?

**Correction.** L’inégalité de premier ordre de convexité minore toute valeur $f(x)$ par $f(x^\star)+\nabla f(x^\star)^\top(x-x^\star)$. La stationnarité remplace le gradient par les gradients des contraintes; le terme d’égalité s’annule, tandis que faisabilité, convexité des $g_i$ et complémentarité rendent les contributions d’inégalité non négatives. Ainsi $f(x)\ge f(x^\star)$ pour tout admissible.

### Exercice 8 — Rôle de Slater

Le problème convexe minimise $x^2$ sous $x\ge1$. Indiquer un point Slater et le minimum. Que garantit Slater ici ?

**Correction.** Avec $g(x)=1-x\le0$, tout $x>1$ est strictement faisable, par exemple $x=2$. Le minimum est $x=1$ avec valeur 1 et multiplicateur 2. Slater, avec convexité et valeur optimale finie, garantit la dualité forte et l’existence de multiplicateurs optimaux; il ne signifie pas que l’optimum doive lui-même être strictement faisable.

### Exercice 9 — Signe dans SciPy

Pour une contrainte de cours $g(x)=2-x_1-x_2\le0$, quelle fonction faut-il fournir à une contrainte SLSQP de type `ineq` ?

**Correction.** SLSQP attend une valeur non négative. On fournit $-g(x)=x_1+x_2-2\ge0$. L’objectif mathématique et ses multiplicateurs restent écrits selon la convention $g\le0$; cette conversion ne change que l’interface numérique.

## X. Bloc NumPy/SciPy reproductible

Les deux optimisations suivantes vérifient les solutions analytiques. Pour SLSQP, une contrainte `ineq` doit être non négative; le second problème est donc passé comme $x_1+x_2-2\ge0$, équivalent à $g=2-x_1-x_2\le0$ dans les équations du cours. Les assertions portent aussi sur les résidus KKT analytiques.

```python
import numpy as np
from scipy.optimize import minimize

# Objectif commun : f(x)=x^T x, gradient colonne représenté en tableau 1D.
def objective(x):
    return float(x @ x)

def objective_jac(x):
    return 2.0 * x

# Égalité x1+x2=1 : minimum (1/2,1/2), valeur 1/2.
eq = {
    "type": "eq",
    "fun": lambda x: float(x.sum() - 1.0),
    "jac": lambda x: np.ones(2),
}
res_eq = minimize(
    objective, np.array([0.0, 0.0]), jac=objective_jac,
    constraints=[eq], method="SLSQP",
    options={"ftol": 1e-12, "maxiter": 200},
)
assert res_eq.success, res_eq.message
np.testing.assert_allclose(res_eq.x, [0.5, 0.5], atol=1e-7)
np.testing.assert_allclose(res_eq.fun, 0.5, atol=1e-7)
np.testing.assert_allclose(res_eq.x.sum(), 1.0, atol=1e-8)
# Avec L=f+lambda*(sum(x)-1), lambda=-1.
lambda_eq = -1.0
np.testing.assert_allclose(objective_jac(res_eq.x) + lambda_eq * np.ones(2), 0.0, atol=1e-7)

# Inégalité mathématique g=2-sum(x)<=0, optimum (1,1), valeur 2.
# SLSQP attend -g=sum(x)-2 >= 0.
ineq_slsqp = {
    "type": "ineq",
    "fun": lambda x: float(x.sum() - 2.0),
    "jac": lambda x: np.ones(2),
}
res_ineq = minimize(
    objective, np.array([1.0, 1.0]), jac=objective_jac,
    constraints=[ineq_slsqp], method="SLSQP",
    options={"ftol": 1e-12, "maxiter": 200},
)
assert res_ineq.success, res_ineq.message
np.testing.assert_allclose(res_ineq.x, [1.0, 1.0], atol=1e-7)
np.testing.assert_allclose(res_ineq.fun, 2.0, atol=1e-7)
# Vérifications KKT sous la convention du chapitre : g=2-sum(x)<=0, mu=2.
mu = 2.0
g_value = 2.0 - res_ineq.x.sum()
assert g_value <= 1e-8 and mu >= 0.0
np.testing.assert_allclose(objective_jac(res_ineq.x) - mu * np.ones(2), 0.0, atol=1e-7)
np.testing.assert_allclose(mu * g_value, 0.0, atol=1e-7)

print("Solutions analytiques et résidus KKT vérifiés.")
```

## XI. Périmètre et limites

Le chapitre couvre les conditions de premier ordre pour des contraintes différentiables, la qualification LICQ, l’optimalité globale dans le cadre convexe, et la dualité faible/forte avec Slater. Il ne développe pas les conditions du second ordre, les méthodes de pénalité/barrière, les algorithmes de points intérieurs, la dualité non convexe avancée ni l’analyse complète de sensibilité. Le terme « multiplicateur » ne fournit pas à lui seul ces résultats.

Les KKT sont nécessaires sous une qualification annoncée, et suffisantes sous les hypothèses convexes indiquées. Pour un point dégénéré ou un problème non convexe, ces conclusions doivent être réévaluées. Une solution fournie par SLSQP est un résultat numérique approché : le code vérifie des petits exemples connus, il ne certifie pas globalement un problème général.

## Sources consultées et liens vérifiés

Les passages cités ci-dessous ont été consultés. Boyd et Vandenberghe donnent la forme du lagrangien, la fonction duale, la dualité faible et Slater; la documentation SciPy décrit `minimize`/SLSQP et la convention de signe des contraintes d’inégalité de son interface. Les démonstrations et calculs propres aux exemples sont détaillés dans le chapitre.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Boyd, S. et Vandenberghe, L. (2004), *Convex Optimization*, chap. 5, §§5.1–5.2 et §5.5 | https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf | Lagrangien, fonction duale, dualité faible, Slater, dualité forte et conditions KKT; cadre convexe et distinctions explicites |
| SciPy, `scipy.optimize.minimize` (documentation de SLSQP) | https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.minimize.html | Interface d’optimisation et convention des contraintes `ineq` non négatives |

## Vérification interne

Le bloc NumPy/SciPy a été exécuté avec les deux exemples analytiques; les assertions sur les solutions, les objectifs, la faisabilité, la stationnarité et la complémentarité passent. Les valeurs d’égalité $(1/2,1/2),\lambda=-1$ et d’inégalité $(1,1),\mu=2$ ont été recalculées à partir des équations du lagrangien. La revue indépendante confirme les signes, les qualifications KKT/Slater, les neuf corrigés et les deux références sans demander de correction. Rapport : `reviews/multiplicateurs-de-lagrange-review.md`.
