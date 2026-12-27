---
id: math-numerical-methods
title: "Méthodes numériques : erreurs, conditionnement et algorithmes"
duration: "4 h (cours, preuves et exercices)"
prerequisites:
  - "Dérivées, gradients et matrices"
  - "Algèbre linéaire et optimisation convexe élémentaire"
objectives:
  - "Distinguer précision machine, erreur d’arrondi, conditionnement et stabilité."
  - "Interpréter un résidu de système linéaire avec le conditionnement."
  - "Appliquer dichotomie et Newton en connaissant leurs hypothèses et leurs limites."
  - "Choisir et interpréter un pas de différence finie ou d’optimisation."
  - "Lire un critère d’arrêt sans le confondre avec une certification d’exactitude."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Méthodes numériques : erreurs, conditionnement et algorithmes

> **Trois notions à séparer.** L’**erreur** compare un résultat calculé à la valeur de référence. Le **conditionnement** décrit la sensibilité intrinsèque du problème à une perturbation des données. La **stabilité** décrit la façon dont un algorithme amplifie ou maîtrise les erreurs d’arrondi. Un problème mal conditionné peut rester mal conditionné même si l’algorithme est excellent; un bon conditionnement ne protège pas d’un algorithme instable.

## I. Nombres flottants et erreurs élémentaires

Un ordinateur représente un nombre réel avec un nombre fini de bits. En arithmétique flottante binaire standard, un calcul élémentaire est souvent modélisé, sous réserve d’absence de débordement et dans la plage normale, par
\[
\operatorname{fl}(a\mathbin\circ b)=(a\mathbin\circ b)(1+\delta),\qquad |\delta|\le u,
\]
où $\circ$ est une opération élémentaire et $u$ l’unité d’arrondi. En double précision IEEE 754, NumPy donne `np.finfo(float).eps ≈ 2.22×10⁻¹⁶`, l’écart entre 1 et le flottant suivant; pour l’arrondi au plus proche, $u$ est usuellement $\varepsilon_{\rm mach}/2≈1.11×10^{-16}$. Ces quantités sont proches mais ne sont pas la même définition.

Cette borne relative ne s’applique pas sans nuance aux résultats nuls, sous-normaux, aux dépassements vers l’infini, ni aux `NaN`. Les opérations flottantes ne sont pas les opérations exactes sur $\mathbb R$ : leur ordre peut compter. Par exemple, à grande échelle, `1e16 + 1 - 1e16` peut être évalué à 0 en double précision, alors que le calcul exact vaut 1. L’addition intermédiaire arrondit le petit 1, et l’addition flottante n’est pas associative.

### Annulation et forme stable

Soustraire deux approximations très proches peut perdre beaucoup de chiffres significatifs. Pour $x=10^{-16}$, la valeur $\sqrt{1+x}-1$ est environ $5\times10^{-17}$. En double précision, `1 + x` peut s’arrondir à 1, puis la soustraction retourne 0. L’identité
\[
\sqrt{1+x}-1=\frac{x}{\sqrt{1+x}+1}
\]
permet de calculer la même quantité comme environ $5\times10^{-17}$ sans soustraire deux nombres voisins. La reformulation réduit ici une instabilité de calcul; le problème mathématique lui-même n’est pas mal conditionné par rapport à une petite perturbation relative de $x$, car $F(x)=\sqrt{1+x}-1\sim x/2$ près de 0 et son conditionnement relatif tend vers 1.

L’annulation n’est pas toujours évitable : si les données d’entrée contiennent déjà des erreurs et que leur différence est plus petite que ces erreurs, aucun algorithme ne peut reconstituer les chiffres perdus. Il faut donc distinguer la perte d’information dans les données de la perte causée par une formule numérique mal choisie.

## II. Conditionnement du problème et stabilité de l’algorithme

### 1. Conditionnement

Soit un problème qui associe une donnée $d$ à une réponse $y=F(d)$. Un **nombre de condition** relatif local mesure, au premier ordre, le rapport entre variation relative de sortie et variation relative d’entrée. Pour une fonction scalaire différentiable avec $x\ne0$ et $F(x)\ne0$,
\[
\kappa_F(x)=\left|\frac{xF'(x)}{F(x)}\right|.
\]
Une petite perturbation relative $\eta$ de $x$ peut produire une perturbation relative de sortie approximativement de taille $\kappa_F(x)|\eta|$. Si $\kappa$ est grand, beaucoup de chiffres d’entrée peuvent être nécessaires pour obtenir une réponse précise.

Pour un système $Ax=b$ avec $A$ inversible, le conditionnement spectral est
\[
\kappa_2(A)=\|A\|_2\|A^{-1}\|_2=\frac{\sigma_{\max}(A)}{\sigma_{\min}(A)}.
\]
Quand $A$ est singulière, le conditionnement est infini : la solution n’est pas unique ou peut ne pas exister. Une grande valeur de $\kappa_2$ indique une forte sensibilité; elle ne dit pas, à elle seule, que l’algorithme utilisé est mauvais.

**Exemple chiffré.** Prenons $A=\operatorname{diag}(1,10^{-8})$, $b=(1,10^{-8})^\top$; la solution est $x=(1,1)^\top$ et $\kappa_2(A)=10^8$. Perturbons seulement le second élément de $b$ de $10^{-8}$ : $\widetilde b=(1,2\cdot10^{-8})^\top$. Alors $\widetilde x=(1,2)^\top$. La perturbation relative de $b$ vaut environ $10^{-8}$, mais celle de la solution est $1/\sqrt2\approx0.707$. Le problème amplifie fortement de petites variations d’entrée.

### 2. Résidu, erreur avant et erreur arrière

Pour une approximation $\widehat x$ de la solution de $Ax=b$, le **résidu** est
\[
r=b-A\widehat x.
\]
Un résidu petit montre que $\widehat x$ satisfait presque les équations, mais ne garantit pas une erreur $\|x-\widehat x\|$ petite si $A$ est mal conditionnée. En effet, puisque $A(x-\widehat x)=r$,
\[
\frac{\|x-\widehat x\|_2}{\|x\|_2}
\le \kappa_2(A)\frac{\|r\|_2}{\|b\|_2}.
\]
Cette borne suit de $x-\widehat x=A^{-1}r$ et $\|b\|=\|Ax\|\le\|A\|\|x\|$. Elle est une borne, souvent pessimiste, et illustre le rôle combiné du résidu et du conditionnement.

L’**erreur avant** mesure directement l’écart entre la réponse calculée et la réponse exacte. L’**erreur arrière** demande à quel point il faut perturber les données pour que la réponse calculée soit exacte pour ce problème voisin. Un algorithme arrière stable produit souvent une petite erreur arrière; si le problème est bien conditionné, cela entraîne une petite erreur avant. Une petite erreur arrière n’implique pas une petite erreur avant lorsque le conditionnement est élevé.

Pour un système linéaire, une mesure relative de résidu est
\[
\eta=\frac{\|b-A\widehat x\|}{\|A\|\,\|\widehat x\|+\|b\|}.
\]
Elle évite de lire un résidu absolu sans échelle. Il n’existe pas une seule définition d’erreur arrière pour tous les problèmes : le choix des normes et des perturbations autorisées doit être indiqué.

### 3. Conditionnement et algorithme : mini-diagnostic

```text
Données d’entrée ──(conditionnement du problème)──> réponse exacte
       │                                             ▲
       └── arrondis ──> algorithme (stabilité) ──> réponse calculée
                                          │
                                   résidu / erreur arrière
```

Un problème bien conditionné avec un algorithme instable peut donner une réponse médiocre. Un algorithme stable ne peut pas supprimer la sensibilité intrinsèque d’un problème mal conditionné; il peut toutefois rendre l’erreur due à son propre calcul aussi petite que raisonnablement possible.

## III. Recherche de racines

On cherche $r$ tel que $f(r)=0$. La proximité de $f(\widehat r)$ à zéro n’est pas toujours la proximité de $\widehat r$ à une racine : si la pente est faible, un petit résidu peut correspondre à un grand écart en $x$. Localement, si $f'(r)\ne0$, on a approximativement $|\widehat r-r|\approx |f(\widehat r)|/|f'(r)|$.

### 1. Dichotomie : garantie par encadrement

Supposons $f$ continue sur $[a,b]$ et $f(a)f(b)<0$. Le théorème des valeurs intermédiaires garantit au moins une racine dans l’intervalle. À chaque étape, on évalue le milieu $m=(a+b)/2$ et garde la moitié dont les extrémités ont des signes opposés. Après $k$ réductions, la longueur de l’intervalle est $(b-a)/2^k$; son milieu est donc à distance au plus
\[
\frac{b-a}{2^{k+1}}
\]
d’une racine située dans l’intervalle conservé. C’est une garantie de localisation, mais la convergence est linéaire : l’erreur est divisée par deux à chaque itération.

La continuité et le changement de signe sont essentiels à cette garantie. Une discontinuité peut changer de signe sans s’annuler. Une racine de multiplicité paire, comme $x^2=0$, ne provoque pas de changement de signe et ne sera pas encadrée par ce test de signe.

### 2. Newton : rapide mais local

La méthode de Newton construit la tangente en $x_k$ et pose
\[
x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}.
\]
Si $f$ est suffisamment régulière autour d’une racine simple $r$, $f'(r)\ne0$, et si l’initialisation est assez proche de $r$, alors la convergence est quadratique :
\[
e_{k+1}=\frac{f''(r)}{2f'(r)}e_k^2+O(e_k^3),\qquad e_k=x_k-r.
\]
Cette relation vient du développement de Taylor de $f(x_k)$ et $f'(x_k)$ autour de $r$. Elle n’offre aucune garantie globale : une dérivée nulle ou très petite peut rendre le pas immense; l’itération peut diverger, sortir d’un domaine utile ou cycler. Pour une racine multiple, la convergence simple est généralement seulement linéaire. Les méthodes hybrides combinent souvent l’encadrement robuste avec des pas interpolés ou de Newton.

## IV. Différences finies : le pas est un compromis

Pour une fonction lisse, les développements de Taylor donnent
\[
\frac{f(x+h)-f(x)}h=f'(x)+O(h) \quad\text{(avant)},
\]
\[
\frac{f(x+h)-f(x-h)}{2h}=f'(x)+O(h^2) \quad\text{(centrée)}.
\]
Diminuer $h$ réduit l’erreur de troncature, mais augmente l’impact des arrondis et de l’annulation dans la soustraction; un modèle courant pour le calcul centré est $E(h)\approx C_1h^2+C_2u/h$. Son minimum d’ordre de grandeur est donc obtenu pour $h$ de l’ordre de $u^{1/3}$ après normalisation des échelles. Pour la formule avant, $E(h)\approx C_1h+C_2u/h$ suggère $h$ d’ordre $u^{1/2}$. Ce sont des guides, pas des pas universels : la taille de $x$, les unités, la régularité de $f$ et le bruit des évaluations comptent.

En dimension $n$, calculer chaque colonne d’une Jacobienne par différences finies coûte typiquement $n$ évaluations supplémentaires (ou davantage selon la formule). Des perturbations trop petites peuvent rendre le résultat dominé par l’arrondi; trop grandes, elles mesurent une moyenne de dérivées sur un intervalle. Si une dérivée analytique ou automatique est disponible, elle évite ce compromis de pas, mais les dérivées calculées peuvent encore contenir leurs propres erreurs numériques.

## V. Optimisation numérique

### 1. Descente de gradient et choix du pas

La descente de gradient utilise
\[
x_{k+1}=x_k-\alpha_k\nabla f(x_k),
\]
où $\alpha_k>0$ est le pas. Un pas trop petit avance lentement; un pas trop grand peut augmenter l’objectif ou provoquer une oscillation. Une recherche linéaire teste des pas le long d’une direction de descente $p$ avec $\nabla f(x)^\top p<0$. Par exemple, la condition d’Armijo demande
\[
f(x+\alpha p)\le f(x)+c\alpha\nabla f(x)^\top p,\qquad 0<c<1,
\]
et une procédure de retour arrière réduit $\alpha$ jusqu’à satisfaction. Cela contrôle une baisse suffisante de l’objectif; cela ne prouve pas à soi seul l’optimalité globale.

Sur une quadratique fortement convexe $f(x)=\frac12(x-x^\star)^\top Q(x-x^\star)$ avec $Q=Q^\top\succ0$, l’erreur $e_k=x_k-x^\star$ suit exactement
\[
e_{k+1}=(I-\alpha Q)e_k.
\]
Dans une direction propre de valeur propre $\lambda_i$, elle est multipliée par $1-\alpha\lambda_i$. Donc un pas constant converge pour $0<\alpha<2/\lambda_{\max}(Q)$. Un mauvais conditionnement (rapport $\lambda_{\max}/\lambda_{\min}$ grand) rend les pas sûrs lents dans les directions de faible courbure.

### 2. Newton et recherche linéaire

La méthode de Newton pour un minimum intérieur utilise
\[
\nabla^2 f(x_k)p_k=-\nabla f(x_k),\qquad x_{k+1}=x_k+\alpha_kp_k.
\]
Avec $\alpha_k=1$, elle atteint en un pas le minimum d’une quadratique à Hessienne constante définie positive, si le système est résolu exactement. Pour une fonction dont la Hessienne est localement lipschitzienne, elle converge localement quadratiquement vers un minimiseur non dégénéré avec Hessienne définie positive et une initialisation assez proche. Loin de l’optimum, une Hessienne indéfinie peut produire une direction qui n’est pas descendante; une recherche linéaire, une région de confiance ou une régularisation sont alors des mécanismes de contrôle, pas des preuves universelles de réussite.

### 3. Arrêt et échelle

Un solveur peut s’arrêter quand le gradient, le pas, la variation d’objectif ou le résidu deviennent assez petits, ou quand une limite d’itérations est atteinte. Le choix dépend des unités : comparer $10^{-8}$ à des quantités de taille $10^{10}$ n’a pas le même sens que le comparer à des quantités de taille $10^{-12}$. Il est souvent utile d’examiner des critères relatifs, de mettre les variables et contraintes à une échelle raisonnable, et de rapporter les résidus pertinents.

Un petit gradient indique une quasi-stationnarité pour les variables et l’échelle prises en compte; en non-convexe, il peut correspondre à une selle ou un maximum. Un petit changement de fonction peut signaler une stagnation, pas une solution précise. Un statut `success` de bibliothèque décrit son critère d’arrêt, pas une certification mathématique, sauf garantie explicite du solveur et des hypothèses.

## VI. Figure de synthèse

```mermaid
flowchart LR
  D[Données et modèle] --> K[Conditionnement : sensibilité intrinsèque]
  D --> A[Algorithme numérique]
  A --> R[Arrondis et choix du pas]
  R --> Y[Approximation calculée]
  Y --> E[Résidu / erreur arrière]
  K --> F[Erreur avant possible]
  E --> F
  F --> V[Interpréter avec échelle et tolérance]
```

## VII. Erreurs fréquentes

1. **Traiter les flottants comme des réels exacts.** Même une opération élémentaire peut arrondir; l’ordre d’addition peut changer le résultat.
2. **Confondre `eps` et unité d’arrondi.** En double précision, `eps` de NumPy mesure l’écart après 1; en arrondi au plus proche, l’unité d’arrondi usuelle vaut `eps/2`.
3. **Attribuer toute erreur à l’algorithme.** Une forte sensibilité peut être intrinsèque au problème et aux données.
4. **Dire qu’un petit résidu implique une petite erreur de solution.** La condition de la matrice doit aussi être considérée.
5. **Choisir le plus petit pas possible en différence finie.** L’annulation et l’arrondi finissent par dominer.
6. **Appliquer la dichotomie sans continuité ni changement de signe.** L’intervalle ne garantit alors pas une racine.
7. **Croire que Newton converge depuis toute initialisation.** Sa convergence quadratique est locale et suppose une racine simple avec une dérivée non nulle.
8. **Confondre convergence locale quadratique et vitesse pratique dès la première itération.** Tant que l’itéré est loin, la formule locale ne s’applique pas.
9. **Utiliser un pas de gradient sans tenir compte de la courbure.** Il peut causer lenteur, oscillation ou divergence.
10. **Lire un critère d’arrêt comme une preuve d’optimalité.** En non-convexe, la stationnarité n’implique pas un minimum global.
11. **Comparer des tolérances absolues sans regarder les unités.** Normaliser et examiner plusieurs résidus évite des interprétations trompeuses.
12. **Calculer un nombre de condition par `cond` puis conclure qu’un résultat précis est faux ou vrai.** Le nombre indique une sensibilité théorique dans une norme; il doit être rapproché de la précision des données, du résidu et de l’algorithme.

## VIII. Exercices progressifs et corrigés

### Exercice 1 — Non-associativité flottante

Pourquoi `(1e16 + 1) - 1e16` peut-il donner 0 alors que le calcul exact donne 1 ?

**Correction.** En double précision, l’écart des nombres représentables autour de $10^{16}$ est supérieur à 1. L’addition intermédiaire peut donc arrondir $10^{16}+1$ à $10^{16}$. La soustraction qui suit vaut alors zéro. Le calcul exact conserve le 1 : les deux calculs n’appliquent pas les mêmes opérations intermédiaires.

### Exercice 2 — Reformulation stable

Rationaliser $\sqrt{1+x}-1$. Que donne la forme rationalisée pour $x=10^{-16}$, comparée au calcul direct en double précision ?

**Correction.** Multiplier numérateur et dénominateur par $\sqrt{1+x}+1$ donne $x/(\sqrt{1+x}+1)$. Le calcul direct peut retourner 0 car $1+x$ s’arrondit à 1; la forme rationalisée donne environ $10^{-16}/2=5\cdot10^{-17}$.

### Exercice 3 — Conditionnement d’un système diagonal

Pour $A=\operatorname{diag}(1,10^{-6})$, calculer $\kappa_2(A)$.

**Correction.** Les valeurs singulières sont 1 et $10^{-6}$. Le rapport est $10^6$. Une perturbation relative de second membre peut donc être amplifiée jusqu’à cet ordre dans le pire cas normique.

### Exercice 4 — Résidu et erreur

Supposons $\kappa_2(A)=10^5$ et $\|r\|_2/\|b\|_2=10^{-9}$. Quelle borne de premier ordre la relation résidu-erreur fournit-elle ?

**Correction.** La borne est $\|x-\widehat x\|/\|x\|\le10^5\cdot10^{-9}=10^{-4}$. Elle peut être pessimiste, mais ne justifie pas de conclure à une erreur relative de $10^{-9}$.

### Exercice 5 — Nombre d’itérations de dichotomie

Combien d’itérations suffisent pour que le milieu final soit à moins de $10^{-4}$ d’une racine encadrée dans $[1,2]$ ?

**Correction.** Après $k$ coupes, l’erreur du milieu est au plus $1/(2^{k+1})$. On veut $2^{k+1}>10^4$, soit $k+1>\log_2(10^4)\approx13.29$. $k=13$ suffit puisque $2^{14}=16384$ et $1/16384\approx6.1\cdot10^{-5}$.

### Exercice 6 — Une étape de Newton

Pour $f(x)=x^2-2$ et $x_0=1.5$, calculer $x_1$.

**Correction.** $f'(x)=2x$, donc $x_1=1.5-(1.5^2-2)/(3)=1.5-0.25/3=17/12\approx1.4166667$. La racine positive est $\sqrt2\approx1.4142136$; le nouvel itéré est déjà proche, mais cette convergence locale ne garantit pas que toute initialisation fonctionne.

### Exercice 7 — Pas de différence finie

Pour une différence centrée, que deviennent l’erreur de troncature et l’erreur d’arrondi lorsque $h$ tend vers zéro ?

**Correction.** La troncature décroit comme $O(h^2)$ pour une fonction assez lisse. L’arrondi dans la soustraction de valeurs proches est amplifié par la division par $h$ et suit typiquement $O(u/h)$. Le total n’est donc pas monotone : il y a un pas intermédiaire qui équilibre les termes.

### Exercice 8 — Pas de gradient sur une quadratique

Pour $f(x)=\frac12\lambda x^2$ avec $\lambda>0$, donner la condition sur $\alpha$ pour que la descente de gradient converge vers 0.

**Correction.** $x_{k+1}=x_k-\alpha\lambda x_k=(1-\alpha\lambda)x_k$. La convergence vers 0 exige $|1-\alpha\lambda|<1$, c’est-à-dire $0<\alpha<2/\lambda$.

### Exercice 9 — Sens d’un critère d’arrêt

Un algorithme non convexe s’arrête avec $\|\nabla f(x)\|<10^{-8}$. Peut-on conclure que $x$ est un minimum global ?

**Correction.** Non. Cela indique une stationnarité approchée selon une norme et une échelle. Le point peut être une selle ou un maximum local. Il faut d’autres hypothèses et analyses (par exemple Hessienne, convexité, contraintes, contrôle du résidu) pour obtenir une conclusion plus forte.

## IX. Bloc NumPy/SciPy reproductible

Le bloc montre une annulation, calcule un résidu et un conditionnement, résout une racine encadrée puis une racine par Newton, compare une différence finie centrée, et minimise une quadratique connue. Les assertions sont des vérifications numériques de ces exemples, pas des preuves générales de convergence.

```python
import numpy as np
from scipy.optimize import root_scalar, minimize

# Arrondi et annulation : forme rationalisée.
x_small = 1e-16
naive = np.sqrt(1.0 + x_small) - 1.0
stable = x_small / (np.sqrt(1.0 + x_small) + 1.0)
assert naive == 0.0
np.testing.assert_allclose(stable, 5e-17, rtol=1e-15, atol=0.0)
assert np.finfo(float).eps > 0.0

# Résolution d'un système bien conditionné : b est construit pour x_exact.
A = np.array([[4.0, 1.0], [1.0, 3.0]])
x_exact = np.array([1.0, 2.0])
b = A @ x_exact
x_hat = np.linalg.solve(A, b)
residual = b - A @ x_hat
np.testing.assert_allclose(x_hat, x_exact, rtol=1e-14, atol=1e-14)
assert np.linalg.norm(residual, 2) < 1e-14
assert np.linalg.cond(A, 2) < 3.0

# Sensibilité : petite perturbation du second membre d'un système mal conditionné.
A_bad = np.diag([1.0, 1e-8])
b0 = np.array([1.0, 1e-8])
b1 = np.array([1.0, 2e-8])
x0 = np.linalg.solve(A_bad, b0)
x1 = np.linalg.solve(A_bad, b1)
np.testing.assert_allclose(x0, [1.0, 1.0])
np.testing.assert_allclose(x1, [1.0, 2.0])
assert np.linalg.cond(A_bad, 2) > 0.99e8
assert np.linalg.norm(x1 - x0) / np.linalg.norm(x0) > 0.7

# Racine de x^2-2 : encadrement robuste puis Newton local.
def f(z):
    return z * z - 2.0

def df(z):
    return 2.0 * z

bis = root_scalar(f, bracket=(1.0, 2.0), method="bisect", xtol=1e-12)
assert bis.converged
assert abs(bis.root - np.sqrt(2.0)) < 1e-11
assert f(1.0) * f(2.0) < 0.0

newton = root_scalar(f, x0=1.5, fprime=df, method="newton", xtol=1e-12)
assert newton.converged
assert abs(newton.root - np.sqrt(2.0)) < 1e-11

# Différence centrée de sin en 1 : approximation de cos(1).
h = 1e-3
fd = (np.sin(1.0 + h) - np.sin(1.0 - h)) / (2.0 * h)
assert abs(fd - np.cos(1.0)) < 1e-7

# BFGS sur une quadratique strictement convexe, minimum connu target.
Q = np.diag([2.0, 10.0])
target = np.array([1.0, -2.0])
def objective(z):
    d = z - target
    return 0.5 * d @ Q @ d

def gradient(z):
    return Q @ (z - target)

opt = minimize(objective, np.array([5.0, 3.0]), jac=gradient, method="BFGS",
               options={"gtol": 1e-10, "maxiter": 200})
assert opt.success, opt.message
np.testing.assert_allclose(opt.x, target, atol=1e-8)
assert np.linalg.norm(gradient(opt.x)) < 1e-8

print("Exemples flottants, résidus, racines, différences finies et optimisation vérifiés.")
```

## X. Périmètre et limites

Le chapitre présente des modèles de base d’erreur flottante, des notions normiques de conditionnement/stabilité, la résolution linéaire, des méthodes scalaires de racine, les différences finies et des principes de descente et de Newton. Il n’est pas un cours complet d’analyse d’erreur arrière, de solveurs creux, d’algèbre linéaire itérative, d’optimisation contrainte ou de précision arbitraire. Les bornes et ordres asymptotiques annoncés supposent les régularités et les modèles d’erreur indiqués.

Une tolérance numérique, un résidu et un état de convergence sont des diagnostics liés à un problème et à une échelle; ils n’équivalent pas à une preuve d’exactitude. Pour un calcul critique, il faut indiquer les unités, les normes, les tolérances, le conditionnement estimé, les hypothèses du solveur et les contrôles de validation retenus.

## Sources consultées et liens vérifiés

Les pages et textes suivants ont été consultés; chaque URL a répondu HTTP 200. Goldberg développe les arrondis, l’annulation et les formats flottants; Higham distingue erreur avant/arrière, conditionnement et stabilité; NumPy documente les solveurs et nombres de condition; SciPy documente les méthodes de racines et l’interface d’optimisation. Les calculs et le code présents ici sont refaits pour les exemples du chapitre.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Goldberg, D. (1991), “What Every Computer Scientist Should Know About Floating-Point Arithmetic”, *ACM Computing Surveys*, repris dans la documentation Oracle | https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html | Représentation flottante, arrondi, annulation et limites de l’arithmétique machine |
| Higham, N. J., “What is Numerical Stability?” | https://nhigham.com/2020/08/04/what-is-numerical-stability/ | Erreur avant, erreur arrière, conditionnement et stabilité d’algorithme |
| NumPy, `numpy.linalg.cond` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.cond.html | Définition et calcul normique d’un nombre de condition |
| NumPy, `numpy.linalg.solve` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.solve.html | Résolution d’un système carré de plein rang |
| SciPy, `scipy.optimize.root_scalar` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.root_scalar.html | Encadrement, bissection et options de méthodes scalaires |
| SciPy, `scipy.optimize.minimize` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.minimize.html | Minimisation, jacobienne fournie et critères d’arrêt de solveurs |

## Vérification interne

Le bloc NumPy/SciPy a été exécuté. Les assertions sur la forme stable de l’expression, le résidu et le conditionnement, les deux approximations de $\sqrt2$, la différence centrée de $\sin$ et le minimum quadratique ont passé. Les bornes de dichotomie, la relation résidu-erreur et les conditions de convergence décrites dans le texte ont été dérivées avec leurs hypothèses explicites. La revue indépendante confirme les définitions, les ordres numériques, les neuf corrigés et les six références sans demander de correction. Rapport : `reviews/methodes-numeriques-review.md`.
