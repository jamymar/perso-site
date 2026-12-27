---
id: math-ordinary-differential-equations
title: "Équations différentielles ordinaires et intégration numérique"
duration: "4 h (cours, preuves et exercices)"
prerequisites:
  - "Dérivées et intégrales d’une variable"
  - "Algèbre linéaire et méthodes numériques de base"
objectives:
  - "Formuler un problème de Cauchy et distinguer existence, unicité et approximation numérique."
  - "Dériver Euler explicite et analyser son ordre d’erreur."
  - "Appliquer RK4 et interpréter la stabilité absolue sur l’équation test."
  - "Expliquer le rôle d’Euler implicite, des pas adaptatifs et de la rigidité."
  - "Vérifier numériquement des solutions sur des exemples dont la solution exacte est connue."
status: "Accepté après revue scientifique indépendante"
---

# Équations différentielles ordinaires et intégration numérique

> **À distinguer.** Le problème différentiel définit une trajectoire exacte; un solveur calcule une approximation à des temps choisis. Existence et unicité portent sur la trajectoire mathématique. L’ordre décrit la décroissance de l’erreur quand le pas diminue. La stabilité détermine si les erreurs et les modes dynamiques sont amplifiés par les pas utilisés.

## I. Problème de Cauchy et existence locale

Un problème de Cauchy pour une équation différentielle ordinaire s’écrit
\[
\boxed{y'(t)=f(t,y(t)),\qquad y(t_0)=y_0,}
\]
où $y(t)\in\mathbb R^d$, $f$ est un champ de vecteurs et $(t_0,y_0)$ est l’état initial. Chercher une solution signifie trouver une fonction dérivable satisfaisant l’équation et la condition initiale.

### Théorème local d’existence et d’unicité

Une hypothèse classique de Picard–Lindelöf est que $f$ soit continue près de $(t_0,y_0)$ et localement lipschitzienne en $y$ (uniformément en $t$ dans un petit voisinage). Alors il existe un intervalle autour de $t_0$ sur lequel une solution existe et est unique. Si $f$ est $C^1$ en $(t,y)$, elle est localement lipschitzienne en $y$, donc l’hypothèse est satisfaite.

L’idée de preuve consiste à réécrire l’équation sous forme intégrale,
\[
y(t)=y_0+\int_{t_0}^t f(s,y(s))\,ds,
\]
puis à considérer l’application qui envoie une fonction $y$ sur le membre de droite. Sur un intervalle assez court, sa constante de contraction est de l’ordre de $L|t-t_0|$ si $f$ est lipschitzienne de constante $L$ en $y$. Le théorème du point fixe de Banach donne une unique fonction fixe, donc une solution. Le choix d’un intervalle assez court garantit aussi que l’itération reste dans le voisinage où les hypothèses valent.

La continuité seule assure une existence locale sous un théorème plus faible, mais pas nécessairement l’unicité. Par exemple, pour $y'=\sqrt{|y|}$ et $y(0)=0$, la fonction $y(t)=0$ est une solution; sur $t\ge0$, $y(t)=t^2/4$ en est une autre, car $y'=t/2=\sqrt{t^2/4}$. Le champ est continu mais non lipschitzien en $y=0$.

Le théorème est local. Une solution peut ne pas se prolonger à tout temps : pour $y'=y^2$, $y(0)=1$, la solution $y(t)=1/(1-t)$ explose à $t=1$. L’existence locale n’est donc pas une garantie de solution globale.

## II. Euler explicite : dérivation et ordre

Prenons un pas $h>0$ et $t_n=t_0+nh$. Le développement de Taylor de la solution exacte donne
\[
y(t_n+h)=y(t_n)+h y'(t_n)+O(h^2)
          =y(t_n)+h f(t_n,y(t_n))+O(h^2).
\]
Remplacer la valeur exacte par la valeur calculée conduit à **Euler explicite** :
\[
\boxed{y_{n+1}=y_n+h f(t_n,y_n).}
\]
L’algorithme avance avec la pente au début du pas. Son coût est faible : une évaluation de $f$ par pas.

### Erreurs locale et globale

Si l’on commence un pas avec la valeur exacte $y(t_n)$, l’écart entre l’étape Euler et $y(t_{n+1})$ est $O(h^2)$ : c’est l’erreur locale d’un pas. Sur un intervalle fixe $[t_0,T]$, sous des hypothèses de régularité et de Lipschitz et avec des calculs stables, les erreurs locales s’accumulent en une erreur globale $O(h)$.

Pour le voir, notons $e_n=\|y(t_n)-y_n\|$. Le défaut local est borné par $C h^2$ et la dépendance lipschitzienne de $f$ donne, schématiquement,
\[
e_{n+1}\le(1+Lh)e_n+C h^2.
\]
En itérant sur environ $(T-t_0)/h$ pas et en utilisant $(1+Lh)^n\le e^{Lnh}$, on obtient $e_n\le C_T h$ pour une constante $C_T$ indépendante de $h$ assez petit. La méthode est donc d’ordre global 1. Cette estimation n’implique pas que chaque pas réel ait une erreur identique; les constantes dépendent de la solution et de l’intervalle.

### Exemple exact : $y'=y$, $y(0)=1$

La solution exacte est $y(t)=e^t$. Avec $h=0{,}1$ et dix pas d’Euler,
\[
y_{10}=(1+0{,}1)^{10}=1{,}1^{10}\approx2{,}593742,
\qquad e\approx2{,}718282.
\]
L’erreur absolue est environ $0{,}124540$. Le pas réduit améliore l’approximation à l’ordre 1, mais Euler explicite peut être instable sur une dynamique décroissante si le pas est trop grand (section V).

## III. Runge–Kutta classique d’ordre 4

RK4 estime plusieurs pentes sur le pas : pente initiale, deux pentes au milieu et pente en fin d’intervalle. Pour le système général,
\[
\begin{aligned}
k_1&=f(t_n,y_n),\\
k_2&=f(t_n+h/2,\ y_n+(h/2)k_1),\\
k_3&=f(t_n+h/2,\ y_n+(h/2)k_2),\\
k_4&=f(t_n+h,\ y_n+h k_3),\\
y_{n+1}&=y_n+\frac h6(k_1+2k_2+2k_3+k_4).
\end{aligned}
\]
Les $k_i$ sont des pentes, pas des incréments; le facteur $h$ apparaît dans les états intermédiaires et dans la mise à jour finale. Les poids $1,2,2,1$ permettent de faire correspondre le développement du schéma à celui de la solution jusqu’aux termes d’ordre $h^4$. Pour un champ assez lisse, le défaut local est $O(h^5)$ et l’erreur globale sur un intervalle fixe est $O(h^4)$. Une étape demande quatre évaluations de $f$.

Pour $y'=y$, $y(0)=1$ et $h=0{,}1$, RK4 donne à $t=1$ environ $2{,}7182797$, contre $e\approx2{,}7182818$; l’erreur est de l’ordre de $2\times10^{-6}$, bien inférieure à celle d’Euler pour ce pas. Le coût par pas est plus élevé, et cette supériorité sur cet exemple ne signifie pas que RK4 soit optimal pour tout problème.

## IV. Stabilité absolue sur l’équation test

Pour étudier la stabilité, on utilise l’équation test
\[
y'=\lambda y,\qquad y(0)=1,
\]
avec $\operatorname{Re}(\lambda)<0$, dont la solution exacte $e^{\lambda t}$ décroît. Le schéma numérique multiplie la valeur par un **facteur de stabilité** $R(z)$, où $z=h\lambda$. La région de stabilité absolue est l’ensemble des $z$ pour lesquels $|R(z)|\le1$.

### Euler explicite

Euler donne
\[
y_{n+1}=(1+h\lambda)y_n,\qquad R(z)=1+z.
\]
Sa région de stabilité est le disque $|1+z|\le1$ dans le plan complexe, centré en $-1$ et de rayon 1. Pour $\lambda<0$ réel, la condition devient
\[
|1+h\lambda|\le1\quad\Longleftrightarrow\quad -2\le h\lambda\le0,
\]
soit $0\le h\le2/|\lambda|$. À l’intérieur du disque, les valeurs décroissent; sur une partie de la frontière, elles peuvent osciller sans décroître. On demande généralement $|R(z)|<1$ pour une décroissance stricte.

Avec $\lambda=-1000$ et $h=0{,}003$, $z=-3$, donc le facteur Euler est $-2$. La solution exacte décroît d’un facteur $e^{-3}\approx0{,}0498$ en un pas, tandis que Euler multiplie par $-2$ : la solution numérique oscille et grandit. La borne de stabilité serait $h\le0{,}002$. Cette borne n’assure pas une bonne précision : elle empêche seulement l’instabilité sur l’équation test.

La **stabilité absolue** est une propriété du couple méthode-pas vis-à-vis de cette famille de modes; ce n’est ni la précision locale ni une garantie générale de stabilité pour tout système non linéaire.

### Euler implicite et preuve d’A-stabilité

Euler implicite évalue le champ au bout du pas :
\[
\boxed{y_{n+1}=y_n+h f(t_{n+1},y_{n+1}).}
\]
Il faut résoudre une équation pour $y_{n+1}$ à chaque pas; pour $f$ non linéaire, cela demande généralement un solveur non linéaire. Sur $y'=\lambda y$,
\[
y_{n+1}=y_n+h\lambda y_{n+1},\qquad
R(z)=\frac1{1-z}.
\]
Si $\operatorname{Re}(z)\le0$, alors
\[
|1-z|^2=1-2\operatorname{Re}(z)+|z|^2\ge1,
\quad\text{donc}\quad |R(z)|=\frac1{|1-z|}\le1.
\]
Euler implicite est donc **A-stable** : toute valeur propre $\lambda$ du demi-plan gauche est contenue dans sa région de stabilité pour tout $h>0$. Cela ne veut pas dire que tout pas est précis, que le solveur non linéaire converge automatiquement, ni qu’un problème quelconque est stable. Pour $\lambda=-1000$ et $h=0{,}1$, le facteur vaut $1/101\approx0{,}00990$, donc l’amplitude décroît malgré un pas bien supérieur à la borne d’Euler explicite.

## V. Pas adaptatif et rigidité

Un pas adaptatif varie $h$ selon une estimation de l’erreur locale : il le réduit quand la trajectoire change vite ou que l’estimation dépasse la tolérance, et peut l’augmenter quand le contrôle est satisfait. Les méthodes embarquées calculent deux approximations d’ordres voisins pour estimer l’erreur sans refaire toutes les évaluations. Dans `solve_ivp`, les tolérances visent un contrôle de type $\text{atol}+\text{rtol}\,|y|$ composante par composante; `atol` est essentielle pour les composantes proches de zéro ou d’échelles différentes. Une tolérance demandée n’est pas une garantie d’erreur globale identique à cette valeur.

Un problème est dit **raide** (stiff) quand certaines composantes ou modes décroissent très vite, alors que d’autres évoluent plus lentement, et qu’une méthode explicite doit souvent choisir un pas minuscule pour rester stable même si la solution observée varie lentement. Cette notion est liée au spectre du système et à la méthode, et n’a pas une définition unique couvrant tous les cas.

L’exemple $y'=-1000y$ a une solution qui s’éteint rapidement. Euler explicite exige $h<0{,}002$ pour décroissance stricte sur ce mode; une méthode implicite A-stable peut rester stable à un pas plus grand. Mais un grand pas peut manquer la phase transitoire initiale et produire une approximation quantitativement médiocre. Les solveurs SciPy proposent des schémas explicites comme RK23/RK45/DOP853 pour les problèmes non raides, et des méthodes implicites comme Radau ou BDF pour les problèmes raides. Le diagnostic reste à vérifier sur le problème concret.

## VI. Applications avec prudence

Les équations différentielles modélisent des systèmes mécaniques, chimiques, biologiques ou des dynamiques de population. En apprentissage, une couche résiduelle peut s’interpréter comme un pas discret d’Euler d’une dynamique paramétrée; les modèles dits Neural ODE paramètrent plutôt le champ $f$ et évaluent l’état avec un solveur. Cela ne rend pas automatiquement le modèle plus exact, plus stable ou plus efficace : le résultat dépend du champ appris, du solveur, des tolérances, de la rigidité et du coût de calcul. Une erreur de solveur peut aussi affecter les gradients utilisés pour l’apprentissage.

En physique, préserver la stabilité numérique ne garantit pas la conservation d’une énergie ou d’une autre quantité géométrique. Euler explicite n’est pas symplectique en général. Les problèmes où la structure à long terme compte peuvent demander des intégrateurs adaptés, hors périmètre de ce chapitre.

## VII. Schéma de choix et d’interprétation

```mermaid
flowchart TD
  IVP[Problème de Cauchy : y'=f(t,y), y(t0)=y0] --> H[Existence / unicité locale sous hypothèses]
  H --> E[Choisir un pas et une méthode]
  E --> EX[Euler explicite : 1 évaluation, ordre 1]
  E --> RK[RK4 : 4 évaluations, ordre 4]
  E --> IM[Euler implicite : résolution par pas, A-stable]
  EX --> ST[Analyser stabilité et erreur]
  RK --> ST
  IM --> ST
  ST --> AD[Pas adaptatif pour contrôler erreur locale]
  AD --> RG[Repérer rigidité et échelle des composantes]
```

## VIII. Erreurs fréquentes

1. **Confondre existence locale et existence globale.** Une solution peut exploser en temps fini, comme $1/(1-t)$.
2. **Conclure l’unicité avec la seule continuité de $f$.** La continuité assure une existence dans un théorème de Peano, mais l’unicité demande une hypothèse supplémentaire, par exemple Lipschitz local en $y$.
3. **Confondre erreur locale et globale.** Euler a un défaut d’un pas $O(h^2)$ et une erreur globale $O(h)$ sur intervalle fixe sous hypothèses usuelles.
4. **Oublier le facteur $h$ dans RK4.** Les $k_i$ sont des pentes; la mise à jour finale multiplie leur combinaison par $h/6$.
5. **Comparer des méthodes par leur seul ordre.** Le coût par pas et le nombre d’évaluations de $f$ comptent; les constantes d’erreur et la stabilité aussi.
6. **Prendre un schéma stable pour précis.** A-stabilité et stabilité absolue ne contrôlent pas à elles seules l’erreur de discrétisation.
7. **Croire qu’Euler explicite est stable pour tout pas si la solution exacte décroît.** Pour $y'=\lambda y$, il faut $|1+h\lambda|\le1$.
8. **Dire qu’Euler implicite règle tout problème raide sans coût.** Chaque pas peut demander une résolution non linéaire et un pas trop grand peut mal reproduire les transitoires.
9. **Assimiler pas adaptatif et erreur globale garantie.** Un estimateur local et une tolérance influencent les pas, mais ne sont pas une preuve globale universelle.
10. **Omettre les échelles de l’état.** Un même `atol` ne convient pas nécessairement à plusieurs composantes de tailles très différentes.
11. **Assimiler une Neural ODE à une solution exacte.** L’approximation dépend du solveur et du contrôle d’erreur, sans présumer une meilleure généralisation.

## IX. Exercices progressifs et corrigés

### Exercice 1 — Vérifier deux solutions

Pour $y'=\sqrt{|y|}$, $y(0)=0$, vérifier que $y(t)=0$ et $y(t)=t^2/4$ pour $t\ge0$ sont deux solutions.

**Correction.** Pour $y=0$, les deux membres valent 0. Pour $y=t^2/4$, $y'=t/2$ et $\sqrt{|y|}=\sqrt{t^2/4}=t/2$ pour $t\ge0$; les deux solutions valent 0 à $t=0$. Le champ continu mais non lipschitzien à $y=0$ ne donne pas l’unicité.

### Exercice 2 — Euler sur une équation croissante

Pour $y'=y$, $y(0)=1$, calculer la valeur Euler avec $h=0{,}25$ jusqu’à $t=1$.

**Correction.** Il faut quatre pas : $y_4=(1+0{,}25)^4=1{,}25^4=2{,}44140625$. La valeur exacte est $e\approx2{,}718282$; l’erreur absolue est environ $0{,}276876$.

### Exercice 3 — Ordre global

Si l’erreur globale d’une méthode d’ordre 1 est environ $C h$, que prévoit le doublement du nombre de pas (pas divisé par 2) pour l’erreur ?

**Correction.** Elle doit être approximativement divisée par 2 dans le régime asymptotique. La constante $C$ et les erreurs d’arrondi peuvent brouiller ce ratio à pas trop grand ou trop petit.

### Exercice 4 — Une étape RK4 pour $y'=y$

Avec $y_n=1$, $h=0{,}1$, calculer les quatre pentes et la valeur après un pas.

**Correction.** $k_1=1$, $k_2=1{,}05$, $k_3=1{,}0525$, $k_4=1{,}10525$. Donc
\[
y_1=1+\frac{0{,}1}{6}(1+2(1{,}05)+2(1{,}0525)+1{,}10525)\approx1{,}1051708333.
\]
La valeur exacte $e^{0{,}1}\approx1{,}1051709181$, ce qui illustre le faible défaut local de RK4 sur cet exemple.

### Exercice 5 — Condition de stabilité d’Euler

Pour $y'=-50y$, quelle borne sur $h$ garantit $|R(h\lambda)|\le1$ ?

**Correction.** $\lambda=-50$ et le critère réel est $0\le h\le2/50=0{,}04$. Pour une décroissance stricte, prendre $0<h<0{,}04$.

### Exercice 6 — Euler implicite

Pour $y'=-10y$ et $h=0{,}1$, donner le facteur d’Euler implicite et la valeur après un pas depuis $y_0=1$.

**Correction.** $R=1/(1-h\lambda)=1/(1+1)=1/2$. Donc $y_1=0{,}5$. La solution exacte à $t=0{,}1$ vaut $e^{-1}\approx0{,}3679$: le pas est stable, mais l’écart de discrétisation reste notable.

### Exercice 7 — Stabilité contre précision

Pour $y'=-1000y$, Euler avec $h=0{,}001$ a un facteur nul. Est-ce une approximation exacte à $t=0{,}001$ ?

**Correction.** Non. Euler donne $y_1=0$, tandis que la solution exacte donne $e^{-1}\approx0{,}3679$. Le facteur nul est stable au sens de l’équation test, mais il efface trop fortement la dynamique sur ce pas.

### Exercice 8 — Rigidité

Pourquoi l’équation $y'=-1000y$ force-t-elle Euler explicite à utiliser un pas petit, même si sa solution tend vite vers zéro ?

**Correction.** Le facteur numérique est $1-1000h$. Pour ne pas amplifier les erreurs, il faut $|1-1000h|\le1$, donc $h\le0{,}002$. La contrainte vient de la stabilité du mode rapide, non de l’exigence de précision seule.

### Exercice 9 — Tolérances adaptatives

Dans un solveur avec contrôle local $\mathrm{atol}+\mathrm{rtol}|y|$, quel rôle joue `atol` quand une composante de $y$ est proche de zéro ?

**Correction.** Le terme relatif $\mathrm{rtol}|y|$ devient petit près de zéro; `atol` fournit alors l’échelle de tolérance absolue. Pour des composantes d’échelles différentes, des tolérances absolues par composante peuvent être pertinentes.

## X. Bloc NumPy/SciPy reproductible

Les fonctions Euler et RK4 ci-dessous intègrent un état vectoriel. Le bloc vérifie l’ordre observé sur $y'=y$, compare à la solution exacte $e^t$, appelle `solve_ivp`, puis contrôle le facteur de stabilité d’Euler explicite et d’Euler implicite sur $y'=\lambda y$.

```python
import numpy as np
from scipy.integrate import solve_ivp


def euler(f, t0, y0, t_end, h):
    n = round((t_end - t0) / h)
    assert np.isclose(t0 + n * h, t_end)
    y = np.atleast_1d(np.asarray(y0, dtype=float)).copy()
    t = float(t0)
    for _ in range(n):
        y = y + h * np.asarray(f(t, y), dtype=float)
        t += h
    return y


def rk4(f, t0, y0, t_end, h):
    n = round((t_end - t0) / h)
    assert np.isclose(t0 + n * h, t_end)
    y = np.atleast_1d(np.asarray(y0, dtype=float)).copy()
    t = float(t0)
    for _ in range(n):
        k1 = np.asarray(f(t, y), dtype=float)
        k2 = np.asarray(f(t + h / 2, y + h * k1 / 2), dtype=float)
        k3 = np.asarray(f(t + h / 2, y + h * k2 / 2), dtype=float)
        k4 = np.asarray(f(t + h, y + h * k3), dtype=float)
        y = y + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4)
        t += h
    return y


def growth(t, y):
    return y

exact = np.e
h_values = [0.2, 0.1, 0.05]
euler_errors = [abs(euler(growth, 0.0, [1.0], 1.0, h)[0] - exact)
                for h in h_values]
rk4_errors = [abs(rk4(growth, 0.0, [1.0], 1.0, h)[0] - exact)
              for h in h_values]

# En divisant h par 2, l'erreur globale tend vers un facteur 2 pour Euler
# et 16 pour RK4 dans ce régime asymptotique.
euler_ratios = np.array(euler_errors[:-1]) / np.array(euler_errors[1:])
rk4_ratios = np.array(rk4_errors[:-1]) / np.array(rk4_errors[1:])
assert np.all((euler_ratios > 1.8) & (euler_ratios < 2.2))
assert np.all(rk4_ratios > 14.0)

# Solveur adaptatif SciPy sur le même problème de Cauchy.
sol = solve_ivp(growth, (0.0, 1.0), [1.0], method="RK45",
                rtol=1e-10, atol=1e-12)
assert sol.success, sol.message
assert abs(sol.y[0, -1] - exact) < 1e-9

# Stabilité absolue d'Euler sur y'=lambda*y.
lam = -1000.0
h_stable = 0.001
h_unstable = 0.003
R_stable = 1.0 + h_stable * lam
R_unstable = 1.0 + h_unstable * lam
assert abs(R_stable) <= 1.0
assert abs(R_unstable) > 1.0

# Euler implicite : R(z)=1/(1-z), stable ici pour tout h positif.
h_implicit = 0.1
R_implicit = 1.0 / (1.0 - h_implicit * lam)
np.testing.assert_allclose(R_implicit, 1.0 / 101.0)
assert abs(R_implicit) < 1.0

# Valeurs du tableau de comparaison à h=0.1.
euler_h01 = euler(growth, 0.0, [1.0], 1.0, 0.1)[0]
rk4_h01 = rk4(growth, 0.0, [1.0], 1.0, 0.1)[0]
np.testing.assert_allclose(euler_h01, 2.5937424601, rtol=1e-10)
np.testing.assert_allclose(rk4_h01, 2.7182797441, rtol=1e-9)

print("Euler errors:", euler_errors)
print("RK4 errors:", rk4_errors)
print("solve_ivp, stability factors and order checks passed.")
```

## XI. Périmètre et limites

Le chapitre étudie les problèmes de Cauchy ordinaires, l’existence/unicité locale, Euler, RK4, les régions de stabilité sur l’équation test, Euler implicite, les pas adaptatifs et l’idée de rigidité. Il ne traite pas les équations aux dérivées partielles, les intégrateurs symplectiques, les méthodes multistep, les preuves détaillées de convergence de solveurs adaptatifs, ni la différentiation complète à travers un solveur.

Les ordres et théorèmes supposent régularité, pas assez petit et solutions existantes sur l’intervalle considéré. Les assertions Python valident les exemples et les ratios observés, mais ne certifient pas un solveur sur d’autres champs. Pour une simulation scientifique, il faut tester convergence, tolérances, invariants pertinents et sensibilité aux paramètres; une trajectoire numériquement stable n’est pas nécessairement physiquement valide.

## Sources consultées et liens vérifiés

Les références ci-dessous ont été consultées et leurs URL ont répondu HTTP 200. Teschl expose Picard–Lindelöf, les problèmes de Cauchy, Euler et la formule RK4; la documentation SciPy décrit `solve_ivp`, les solveurs explicites/implicites et les tolérances de contrôle local. La dérivation de stabilité d’Euler implicite et les calculs chiffrés sont détaillés directement dans ce chapitre.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Teschl, G. (2012), *Ordinary Differential Equations and Dynamical Systems*, chap. 2 | https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf | Picard–Lindelöf, existence locale, schéma d’Euler, formule de Runge–Kutta classique et contrôle d’erreur élémentaire |
| SciPy, `scipy.integrate.solve_ivp` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html | API d’intégration, choix des solveurs RK23/RK45/DOP853/Radau/BDF et tolérances `rtol`/`atol` |

## Vérification interne

Le bloc NumPy/SciPy a été exécuté par l’auteur puis par le reviewer. Les erreurs d’Euler et RK4 diminuent avec des ratios de raffinement compatibles avec les ordres 1 et 4 sur $y'=y$; `solve_ivp` retrouve $e$ à la tolérance annoncée; les facteurs de stabilité vérifient les cas stable/instable d’Euler explicite et stable d’Euler implicite. Les neuf exercices ont été recalculés. La revue indépendante confirme les hypothèses, les ordres et les deux références; aucune correction n’a été nécessaire.
