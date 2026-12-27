---
id: math-finite-precision-numerical-computation
title: "Calcul numérique en précision finie"
duration: "4 h (cours, démonstrations et exercices)"
prerequisites:
  - "Représentation binaire et opérations élémentaires"
  - "Conditionnement et stabilité numérique"
  - "Python et NumPy élémentaires"
objectives:
  - "Lire un modèle flottant normalisé et distinguer epsilon machine, unité d’arrondi et ULP."
  - "Expliquer les effets de l’arrondi, des subnormaux, des dépassements et de l’annulation."
  - "Employer des formulations stables, des réductions adaptées et des tests avec tolérances justifiées."
  - "Comparer FP16, bfloat16 et FP32 sans confondre précision et dynamique."
  - "Comprendre loss scaling et limites de reproductibilité GPU."
status: "Accepté après revue scientifique indépendante"
---

# Calcul numérique en précision finie

> **Trois causes distinctes d’écart.** L’**erreur de représentation** vient du fait que les données réelles ne sont pas toutes représentables. La **stabilité algorithmique** décrit l’amplification des erreurs internes par une suite d’opérations. Le **conditionnement** décrit la sensibilité de la réponse mathématique aux données. Une meilleure formule peut réduire l’erreur algorithmique, mais ne rend pas le problème intrinsèquement moins sensible.

## I. Modèle flottant normalisé

Un nombre flottant binaire normalisé fini s’écrit, de façon schématique,
\[
x=(-1)^s\,(1.f_1f_2\ldots f_{p-1})_2\,2^e,
\]
où $s\in\{0,1\}$ est le bit de signe, $p$ la précision significative, $e$ l’exposant entier dans une plage bornée et $1.f_1\cdots f_{p-1}$ la significande. Le premier bit vaut 1 pour tout nombre normalisé non nul et n’a donc pas besoin d’être stocké explicitement dans plusieurs formats binaires courants. Le nombre fini de bits implique des trous entre les nombres représentables; l’espacement croît avec la grandeur de $|x|$.

Autour de zéro, le format IEEE 754 réserve une plage de **nombres subnormaux**. Leur significande commence par 0 plutôt que par 1, ce qui permet un sous-dépassement graduel au prix d’une précision relative décroissante. Le zéro positif et le zéro négatif ont des motifs de bits distincts, même s’ils se comparent égaux dans les comparaisons ordinaires. L’arithmétique comporte aussi $+\infty$, $-\infty$ et des valeurs `NaN` (not-a-number). Un dépassement de plage peut produire un infini; une opération indéfinie comme $0/0$ peut produire `NaN`. Les `NaN` ne se comparent pas égaux à eux-mêmes.

### IEEE 754 et arrondi au plus proche

IEEE 754 définit plusieurs formats et modes d’arrondi. Le mode courant est **au plus proche, égalités vers pair** (*roundTiesToEven*) : on choisit le flottant représentable le plus proche; si la valeur exacte est exactement au milieu de deux voisins, on choisit celui dont le dernier bit significatif est pair. Ce choix évite une dérive systématique sur une longue suite de cas exactement à mi-distance. Des modes dirigés (vers $+\infty$, $-\infty$ ou zéro) existent aussi.

Une fois arrondie, une valeur peut être réutilisée comme entrée d’une opération suivante. L’erreur d’un programme vient donc non seulement de l’encodage initial, mais aussi de l’accumulation et de l’ordre des arrondis intermédiaires. Certaines opérations ou bibliothèques peuvent utiliser une opération fusionnée (FMA) qui multiplie et additionne avant un seul arrondi; cela peut améliorer la précision locale mais changer le résultat par rapport à deux arrondis séparés.

## II. Epsilon machine, unité d’arrondi et ULP

Trois termes proches sont souvent confondus :

- **Epsilon machine** $\varepsilon_{\rm mach}$ : dans NumPy, `np.finfo(dtype).eps` est l’écart entre 1 et le flottant suivant au-dessus de 1.
- **Unité d’arrondi** $u$ : sous arrondi au plus proche pour un format binaire de précision $p$, le modèle standard utilise $u=\tfrac12\,2^{1-p}$. En binaire64, $\varepsilon_{\rm mach}=2^{-52}\approx2{,}220446\times10^{-16}$ et $u=2^{-53}\approx1{,}110223\times10^{-16}$.
- **ULP** (*unit in the last place*) près de $x$ : l’espacement entre flottants adjacents autour de cette magnitude. Près de 1 en binaire64, l’ULP vers le haut vaut $2^{-52}$. L’ULP dépend de l’exposant; elle ne constitue donc pas une tolérance absolue universelle.

Pour une opération arithmétique de base correctement arrondie, si le résultat exact est dans la plage normale et fini, un modèle usuel est
\[
\operatorname{fl}(a\mathbin\circ b)=(a\mathbin\circ b)(1+\delta),
\qquad |\delta|\le u,
\]
où $\circ$ désigne une opération élémentaire et l’opération exacte n’est pas nulle. Ce modèle est conditionnel : il ne décrit pas directement l’overflow, les `NaN`, un sous-dépassement subnormal, ni toutes les approximations d’une bibliothèque transcendante. Près de zéro, une borne d’erreur absolue est souvent plus informative qu’une borne relative.

### Pourquoi $0{,}1$ n’est pas exactement représentable

En base 2, $1/10$ a un développement infini périodique :
\[
0{,}1_{10}=0{,}0001100110011\ldots_2.
\]
Un flottant binaire stocke donc son voisin représentable. En double précision, la valeur stockée est environ $0{,}10000000000000000555\ldots$. C’est pourquoi l’expression calculée `0.1 + 0.2` peut valoir `0.30000000000000004` et ne pas être bit à bit égale au flottant `0.3`. Ce résultat est normal : il ne signifie pas que l’addition a « oublié » une décimale, mais que ses opérandes sont les approximations binaires représentables.

## III. Annulation et reformulations stables

Soustraire deux nombres proches peut rendre visible l’erreur déjà présente dans leurs approximations : le résultat est petit, alors que les erreurs absolues des opérandes peuvent être du même ordre. La soustraction de deux flottants proches peut même être exacte en arithmétique flottante dans certains cas; cela ne restaure pas l’information perdue avant la soustraction. L’annulation est un problème de calcul d’une petite différence à partir de valeurs approximées, pas une règle disant que toute soustraction de proches flottants est elle-même mal arrondie.

### Exemple : une différence de racines

Pour $x=10^{-16}$, la valeur mathématique $\sqrt{1+x}-1$ est environ $5\times10^{-17}$. En binaire64, le calcul intermédiaire $1+x$ peut s’arrondir à 1; le résultat direct devient alors 0. En multipliant par le conjugué, on obtient
\[
\sqrt{1+x}-1=\frac{x}{\sqrt{1+x}+1},
\]
qui rend environ $5\times10^{-17}$ : on évite la soustraction des deux nombres proches. Le calcul direct fait échouer une formule, non la définition mathématique.

### `log1p` et `expm1`

Deux fonctions de bibliothèque évitent le même type de perte :
\[
\operatorname{log1p}(x)=\log(1+x),\qquad
\operatorname{expm1}(x)=e^x-1.
\]
Pour $x$ très petit, former d’abord $1+x$ ou $e^x$ peut arrondir à 1, et la soustraction retourne 0. `log1p(x)` et `expm1(x)` utilisent des algorithmes spécialisés pour calculer la petite quantité plus précisément. Leur usage est fréquent dans les probabilités, les fonctions de perte et les modèles exponentiels.

## IV. Somme flottante : non-associativité et compensation

En arithmétique réelle, $(a+b)+c=a+(b+c)$. En flottants, chaque addition peut s’arrondir :
\[
(10^{16}+(-10^{16}))+1=1,
\quad 10^{16}+((-10^{16})+1)=0
\]
en binaire64. Dans le second groupement, $-10^{16}+1$ s’arrondit à $-10^{16}$, car l’espacement local dépasse 1; le petit terme disparaît. Cela explique pourquoi une réduction parallèle, qui groupe les additions en arbre, peut donner un résultat légèrement différent d’une somme séquentielle.

### Sommation de Kahan

Une compensation garde une estimation des petits termes perdus dans l’addition précédente :
\[
\begin{array}{ll}
y=x_i-c, & t=s+y,\\
c=(t-s)-y, & s=t.
\end{array}
\]
Ici $s$ est la somme accumulée, $c$ la correction et $x_i$ le nouveau terme. Pour $1$ suivi de 10 000 termes égaux à $10^{-16}$, une somme naïve peut rester à 1, tandis que Kahan et `math.fsum` donnent $1{,}000000000001$ (à l’arrondi près). Kahan améliore de nombreux cas mais n’est pas une garantie d’exactitude pour tout ordre ou toute somme; pairwise summation et accumulateurs plus larges sont d’autres options.

### Accumuler plus largement

On peut conserver les termes en FP16 ou FP32 tout en accumulant en FP32 ou FP64. Cela réduit l’erreur ajoutée par la réduction, mais ne reconstitue pas les chiffres qui n’ont jamais été représentés dans les termes d’entrée. Par exemple, sommer 10 000 valeurs FP16 égales à la représentation de 0,1 en FP16 avec un accumulateur FP16 donne environ 1000, alors que leur somme dans FP64 vaut environ 999,755859375; l’accumulation FP32 donne environ 999,75586. Le bon résultat de référence ici est la somme des **valeurs FP16 réellement stockées**, non la somme de 10 000 décimaux exacts 0,1.

## V. FP16, bfloat16 et FP32 : plages et précision

Un format ne se compare pas par un unique qualificatif « précis » ou « rapide ». Le nombre de bits de significande détermine la finesse relative; le nombre de bits d’exposant détermine surtout l’étendue des magnitudes normales. Les chiffres ci-dessous décrivent les formats courants; les opérations réellement exécutées dépendent aussi du processeur, du noyau et de l’accumulateur choisi.

| Format | Bits (signe / exposant / fraction) | Chiffres binaires significatifs usuels | Ordre de grandeur de la plage normale positive | Compromis principal |
|---|---:|---:|---:|---|
| IEEE binary16 / FP16 | 1 / 5 / 10 | 11 (bit initial implicite inclus) | $\sim6{,}1\times10^{-5}$ à $65504$ | Plus de précision relative que bfloat16, plage d’exposant étroite |
| bfloat16 / BF16 | 1 / 8 / 7 | 8 | $\sim1{,}2\times10^{-38}$ à $\sim3{,}39\times10^{38}$ | Plage d’exposant proche de FP32, moins de précision relative |
| IEEE binary32 / FP32 | 1 / 8 / 23 | 24 | $\sim1{,}18\times10^{-38}$ à $\sim3{,}40\times10^{38}$ | Plus de précision relative, stockage et calcul plus larges que formats 16 bits |

FP16 et bfloat16 ont le même nombre total de bits, mais répartissent différemment ces bits : FP16 réserve plus de bits à la significande, bfloat16 à l’exposant. BF16 est un format largement utilisé en apprentissage machine; il ne faut pas le présenter comme identique à l’interchange binary16 défini par IEEE. Les subnormaux, flush-to-zero, la précision d’accumulation et le débit dépendent du matériel et du logiciel; un tableau de formats ne garantit pas à lui seul un comportement de noyau donné.

### Précision mixte et loss scaling

En apprentissage, une stratégie fréquente emploie des formats 16 bits pour certaines opérations de propagation afin de réduire le trafic mémoire ou exploiter des unités spécialisées, tout en accumulant certaines opérations en FP32 et en maintenant parfois paramètres maîtres et états d’optimiseur en FP32. Les détails dépendent du framework et du matériel.

Les gradients très petits peuvent être arrondis à zéro en FP16. Le **loss scaling** multiplie temporairement la perte par un facteur $S$ avant rétropropagation; les gradients sont donc multipliés par $S$, puis **démultipliés** par $S$ avant la mise à jour. Un scaler dynamique réduit $S$ s’il détecte des infinis ou `NaN` et peut ignorer cette mise à jour; il l’augmente après une série de mises à jour finies. Cette technique peut limiter le sous-dépassement, mais elle ne récupère pas une information déjà perdue en amont, ne corrige pas un problème mal conditionné et peut provoquer des dépassements si $S$ est trop grand. BF16, grâce à sa plage plus large, demande souvent moins de scaling pour le sous-dépassement, mais ses arrondis de significande restent plus grossiers.

## VI. Formules stables en probabilités : softmax et log-sum-exp

Le softmax d’un vecteur $z$ est
\[
\operatorname{softmax}(z_i)=\frac{e^{z_i}}{\sum_j e^{z_j}}.
\]
Des logits grands peuvent faire déborder $e^{z_i}$, même si les probabilités finales sont parfaitement finies. En posant $m=\max_jz_j$, on calcule plutôt
\[
\operatorname{softmax}(z_i)=\frac{e^{z_i-m}}{\sum_j e^{z_j-m}},\qquad
\operatorname{LSE}(z)=m+\log\sum_j e^{z_j-m}.
\]
Le décalage se simplifie au numérateur et dénominateur, sans changer les probabilités, et les exposants sont non positifs. Pour $z=(1000,1001,999)$, l’exponentielle directe déborde en binaire64; la formule centrée retourne approximativement $(0{,}244728,0{,}665241,0{,}090031)$ et log-sum-exp $1001{,}407606$.

La stabilité numérique concerne aussi la perte de classification. Calculer `log(softmax(z)[y])` peut produire `log(0)` après sous-flux; calculer directement `-z_y + logsumexp(z)` évite cette étape fragile.

## VII. Réductions GPU et reproductibilité

Une réduction parallèle peut sommer des blocs dans des arbres différents selon le matériel ou le noyau. Comme l’addition flottante n’est pas associative, l’ordre change les arrondis; des opérations atomiques concurrentes peuvent également arriver dans des ordres variables. FMA, kernels, types d’accumulation, versions de bibliothèques, algorithmes déterministes et modes comme TF32 peuvent modifier les derniers bits ou davantage si le calcul est mal conditionné.

Fixer une graine contrôle les tirages pseudo-aléatoires, mais ne suffit pas à garantir une reproduction bit à bit entre GPU, versions ou plateformes. Certains frameworks proposent des modes déterministes; ils peuvent refuser certaines opérations ou réduire la performance. Une expérience reproductible doit documenter graines, versions, matériel, précision, algorithmes déterministes, tolérances et éventuels résultats variables. La reproductibilité exacte et la proximité numérique sont deux objectifs distincts.

### Tests avec tolérance

Pour comparer des valeurs numériques, on teste souvent
\[
|a-b|\le \mathrm{atol}+\mathrm{rtol}\,|b|,
\]
où $b$ est la référence, `atol` une tolérance absolue et `rtol` une tolérance relative. Une tolérance absolue est indispensable près de zéro; le défaut `atol=1e-8` de `allclose` peut considérer des nombres de l’ordre de $10^{-9}$ comme proches alors qu’ils sont différents d’un facteur 2. Choisir les tolérances à partir de l’échelle et de l’usage; `allclose(a,b)` n’est pas parfaitement symétrique puisque le terme relatif porte sur $b$.

## VIII. Figure : origine et traitement des écarts

```mermaid
flowchart TD
  R[Valeurs réelles] --> Rep[Représentation flottante : voisin représentable]
  Rep --> Ops[Opérations arrondies dans un ordre donné]
  Ops --> Alg[Algorithme : stable ou sensible aux annulations]
  Alg --> Out[Résultat calculé]
  Dev[Format : FP16 / BF16 / FP32] --> Rep
  Dev --> Ops
  Par[Ordre de réduction GPU] --> Ops
  Out --> Test[Test avec atol et rtol adaptés]
  Cond[Conditionnement du problème] --> Sens[Sensibilité de la réponse]
  Sens --> Out
```

## IX. Erreurs fréquentes

1. **Confondre epsilon machine et unité d’arrondi.** En binary64, `eps=2⁻⁵²` tandis que l’unité d’arrondi au plus proche usuelle vaut `2⁻⁵³`.
2. **Dire que 0,1 est “inexact en informatique”.** Il n’est pas exact dans un format binaire fini courant, mais un format décimal peut le représenter; le contexte de représentation compte.
3. **Attribuer l’annulation à une addition/soustraction nécessairement mal arrondie.** La perte peut venir d’erreurs antérieures dans les opérandes; le problème est souvent de former une petite différence à partir de valeurs approximées.
4. **Réutiliser le modèle relatif sans vérifier la plage.** Subnormaux, résultat nul, overflow, `NaN` et bibliothèques transcendantes demandent des précautions.
5. **Penser que Kahan donne une somme mathématiquement exacte.** Il améliore souvent l’accumulation, mais ne supprime pas toutes les erreurs et ne rend pas les réductions parallèles bitwise identiques.
6. **Confondre FP16 et bfloat16.** Le premier favorise les bits de significande; le second étend l’exposant et réduit la précision relative.
7. **Croire qu’accumuler en FP32 répare l’encodage FP16 des données.** L’accumulateur réduit les erreurs de somme, sans restaurer les décimales déjà arrondies à l’entrée.
8. **Appliquer loss scaling après la disparition des gradients.** Il faut multiplier la perte avant la rétropropagation et démultiplier les gradients avant l’optimiseur.
9. **Supposer une graine suffisante pour une reproduction GPU exacte.** Les ordres de réduction, kernels et versions peuvent rester différents.
10. **Utiliser une tolérance par défaut près de zéro.** Il faut choisir `atol` et `rtol` en fonction de l’échelle et du seuil de décision.
11. **Calculer un softmax direct sur des logits extrêmes.** Centrer par le maximum évite l’overflow sans modifier les probabilités.
12. **Confondre représentation, stabilité et conditionnement.** Un nombre stocké peut être approximatif, une formule peut amplifier ses erreurs, et le problème mathématique peut être sensible pour une raison indépendante.

## X. Exercices progressifs et corrigés

### Exercice 1 — Epsilon et unité d’arrondi

En binary64, donner l’epsilon machine et l’unité d’arrondi sous arrondi au plus proche.

**Correction.** $\varepsilon_{\rm mach}=2^{-52}\approx2{,}22\cdot10^{-16}$, l’écart au-dessus de 1. L’unité d’arrondi couramment employée dans le modèle relatif est $u=2^{-53}\approx1{,}11\cdot10^{-16}$.

### Exercice 2 — Égalité à mi-distance

Pourquoi l’addition exacte $1+2^{-53}$ s’arrondit-elle généralement à 1 en binary64 avec ties-to-even ?

**Correction.** $1+2^{-53}$ est exactement à mi-chemin entre 1 et le flottant suivant $1+2^{-52}$. Le significand de 1 a le bit final pair; le mode ties-to-even choisit 1.

### Exercice 3 — Représentation de 0,1

Pourquoi `0.1 + 0.2` peut-il différer de `0.3` bit à bit ?

**Correction.** Les fractions 1/10, 1/5 et 3/10 ont un développement binaire infini; chacune est remplacée par son voisin fini. L’addition arrondit les approximations stockées, qui ne sont pas les fractions décimales exactes.

### Exercice 4 — Réécriture d’une racine

Rationaliser $\sqrt{1+x}-1$ et donner l’approximation pour $x=10^{-16}$.

**Correction.** $\sqrt{1+x}-1=x/(\sqrt{1+x}+1)$. Le dénominateur vaut environ 2, donc le résultat vaut environ $5\cdot10^{-17}$. Le calcul direct peut retourner zéro après arrondi de $1+x$ à 1.

### Exercice 5 — Non-associativité

Calculer en arithmétique exacte et expliquer le résultat flottant de $(10^{16}-10^{16})+1$ et $10^{16}+(-10^{16}+1)$.

**Correction.** Exactement, les deux expressions valent 1. En binary64, le premier groupement donne 1; dans le second, $-10^{16}+1$ s’arrondit à $-10^{16}$, puis la somme donne 0.

### Exercice 6 — Valeur de la sommation compensée

Quelle somme naïve obtient-on en ajoutant 10 000 fois $10^{-16}$ à 1 en binary64, et quelle valeur Kahan vise-t-il ?

**Correction.** Une somme naïve peut rester exactement à 1, car chaque petit ajout est inférieur à l’écart nécessaire pour modifier immédiatement l’accumulateur. Kahan garde une correction et donne environ $1+10^4\cdot10^{-16}=1{,}000000000001$, valeur confirmée par `math.fsum`.

### Exercice 7 — FP16 contre bfloat16

Quel format a davantage de précision relative entre FP16 et bfloat16, et lequel a généralement la plus large plage d’exposants ?

**Correction.** FP16 a 10 bits de fraction (11 bits significatifs avec le bit implicite), contre 7 (8 bits significatifs) pour bfloat16 : FP16 a donc une précision relative plus fine. bfloat16 a 8 bits d’exposant comme FP32, contre 5 pour FP16, donc une plage d’exposants beaucoup plus large.

### Exercice 8 — Softmax stable

Pour $z=(1000,1001,999)$, quel décalage peut-on appliquer au softmax et pourquoi ?

**Correction.** Soustraire $m=1001$ à chaque logit : $(-1,0,-2)$. Le facteur commun $e^m$ se simplifie dans le rapport; les exponentielles deviennent finies et la somme vaut $e^{-1}+1+e^{-2}$. Les probabilités sont environ $(0{,}244728,0{,}665241,0{,}090031)$.

### Exercice 9 — Tolérance proche de zéro

Pourquoi le test `allclose(1e-9, 2e-9)` avec ses tolérances par défaut peut-il réussir ? Quel réglage rend la comparaison relative plus stricte ?

**Correction.** Le défaut `atol=1e-8` dépasse la différence absolue $10^{-9}$; le test réussit malgré le facteur 2. Utiliser par exemple `atol=0` et un `rtol` choisi selon le besoin (ou une petite tolérance absolue justifiée) rend explicite le contrôle relatif.

### Exercice 10 — Loss scaling

Pourquoi multiplier la perte par $S$ avant la rétropropagation et diviser les gradients par $S$ avant la mise à jour ?

**Correction.** La multiplication rend certains gradients assez grands pour être représentables durant la rétropropagation en FP16. La division restaure l’échelle mathématique du gradient avant l’optimiseur. Si le facteur provoque overflow ou `NaN`, le scaler doit le réduire et éviter d’appliquer la mise à jour invalide.

## XI. Bloc NumPy reproductible

Le bloc teste la représentation de 0,1, ties-to-even, les petits arguments de `log1p`/`expm1`, Kahan et l’accumulation élargie, softmax stable, le subnormal binary16 et les tolérances. Les assertions sont indépendantes d’un GPU; elles ne certifient pas l’identité numérique d’opérations parallèles sur d’autres matériels.

```python
import math
import numpy as np

# Epsilon, unité d'arrondi et ULP près de 1.
eps64 = np.finfo(np.float64).eps
unit_roundoff64 = eps64 / 2.0
assert eps64 == 2.0 ** -52
assert unit_roundoff64 == 2.0 ** -53
ulp_above_one = np.nextafter(np.float64(1.0), np.float64(np.inf)) - 1.0
assert ulp_above_one == eps64
# Valeur exactement à mi-distance, arrondie vers le significand pair.
assert 1.0 + unit_roundoff64 == 1.0

# 0.1 n'est pas un flottant binaire exact en général.
assert format(0.1, ".17g") == "0.10000000000000001"
assert 0.1 + 0.2 != 0.3
assert np.isclose(0.1 + 0.2, 0.3, rtol=0.0, atol=1e-15)

# Annulation et fonctions spécialisées.
x = 1e-16
sqrt_naive = np.sqrt(1.0 + x) - 1.0
sqrt_stable = x / (np.sqrt(1.0 + x) + 1.0)
assert sqrt_naive == 0.0
np.testing.assert_allclose(sqrt_stable, 5e-17, rtol=1e-15, atol=0.0)
assert np.log(1.0 + x) == 0.0
assert np.log1p(x) == x
assert np.exp(x) - 1.0 == 0.0
assert np.expm1(x) == x

# Addition non associative.
a, b, c = 1e16, -1e16, 1.0
left_grouped = (a + b) + c
right_grouped = a + (b + c)
assert left_grouped == 1.0
assert right_grouped == 0.0

# Kahan sur un accumulateur initial égal à 1.
terms = [1.0] + [1e-16] * 10_000
naive_sum = 0.0
for value in terms:
    naive_sum += value
kahan_sum = 0.0
correction = 0.0
for value in terms:
    y = value - correction
    total = kahan_sum + y
    correction = (total - kahan_sum) - y
    kahan_sum = total
reference_sum = math.fsum(terms)
assert naive_sum == 1.0
np.testing.assert_allclose(kahan_sum, 1.000000000001, rtol=0.0, atol=0.0)
assert kahan_sum == reference_sum

# Accumuler des valeurs FP16 stockées avec des accumulateurs de types différents.
values16 = np.full(10_000, np.float16(0.1), dtype=np.float16)
reference_stored_values = np.sum(values16, dtype=np.float64)
sum16 = np.sum(values16, dtype=np.float16)
sum32 = np.sum(values16, dtype=np.float32)
assert abs(float(sum32) - reference_stored_values) < abs(float(sum16) - reference_stored_values)
np.testing.assert_allclose(reference_stored_values, 999.755859375, rtol=0.0, atol=0.0)

# Softmax/log-sum-exp stable pour des logits trop grands pour exp direct.
logits = np.array([1000.0, 1001.0, 999.0])
with np.errstate(over="ignore", invalid="ignore"):
    direct = np.exp(logits) / np.exp(logits).sum()
assert not np.all(np.isfinite(direct))
shifted = logits - np.max(logits)
weights = np.exp(shifted)
probabilities = weights / weights.sum()
logsumexp = np.max(logits) + np.log(weights.sum())
assert np.all(np.isfinite(probabilities))
np.testing.assert_allclose(probabilities.sum(), 1.0, rtol=0.0, atol=1e-15)
np.testing.assert_allclose(probabilities,
                           [0.2447284711, 0.6652409558, 0.0900305732],
                           rtol=1e-9, atol=1e-12)
np.testing.assert_allclose(logsumexp, 1001.4076059644, rtol=1e-12)

# Subnormal binary16 et plage FP16.
smallest_subnormal16 = np.nextafter(np.float16(0.0), np.float16(1.0))
assert 0.0 < float(smallest_subnormal16) < float(np.finfo(np.float16).smallest_normal)
assert float(np.finfo(np.float16).max) == 65504.0

# Tolérance absolue par défaut trop large pour ces références proches de zéro.
assert np.allclose(1e-9, 2e-9)  # différence < atol par défaut (1e-8)
assert not np.allclose(1e-9, 2e-9, rtol=0.1, atol=0.0)

print("repr(0.1):", format(0.1, ".17g"))
print("sqrt direct/stable:", sqrt_naive, sqrt_stable)
print("somme naïve/Kahan/math.fsum:", naive_sum, kahan_sum, reference_sum)
print("sum FP16/accumulation FP32/valeurs stockées:", float(sum16), float(sum32), reference_stored_values)
print("softmax stable:", probabilities, "logsumexp:", logsumexp)
print("Toutes les assertions de précision finie passent.")
```

## XII. Périmètre et limites

Le chapitre couvre les nombres binaires usuels, les modèles d’arrondi élémentaire, l’annulation, des reformulations stables, les réductions, les formats bas/moyenne précision, le loss scaling, le softmax et la reproductibilité. Les propriétés détaillées des exceptions IEEE 754, l’arrondi décimal, les intervalles certifiés, les accumulateurs exacts, les garanties de chaque architecture GPU et les règles de chaque framework dépassent le périmètre.

Les formats peuvent être exécutés avec des accumulateurs différents, les accélérateurs peuvent traiter différemment subnormaux et FMA, et les bibliothèques peuvent changer d’algorithme. Les exemples NumPy testent l’environnement d’exécution du chapitre; les comparaisons FP16/BF16 ne prédisent pas à elles seules le débit ou le comportement d’un entraînement. Les notions générales de conditionnement et stabilité ont été introduites au chapitre 01.21 et ne sont ici rappelées que pour séparer leurs rôles.

## Sources consultées et liens vérifiés

Les ressources suivantes ont été consultées et leurs URL ont répondu HTTP 200. Goldberg et IEEE donnent le contexte des formats et de l’arrondi; NumPy documente `finfo`, les fonctions pour petits arguments, les sommes et les comparaisons; PyTorch documente le mixed precision, le loss scaling et les limites de reproductibilité.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Goldberg, D. (1991), “What Every Computer Scientist Should Know About Floating-Point Arithmetic”, *ACM Computing Surveys*, reprise Oracle | https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html | Représentation, arrondi, annulation, erreur et arithmétique flottante IEEE |
| IEEE, *IEEE Standard for Floating-Point Arithmetic (IEEE 754-2019)* | https://standards.ieee.org/ieee/754/6210/ | Référence normative sur les formats, valeurs spéciales et modes d’arrondi |
| NumPy, `numpy.finfo` | https://numpy.org/doc/stable/reference/generated/numpy.finfo.html | Epsilon, précision et limites des types flottants NumPy |
| NumPy, `numpy.log1p` et `numpy.expm1` | https://numpy.org/doc/stable/reference/generated/numpy.log1p.html ; https://numpy.org/doc/stable/reference/generated/numpy.expm1.html | Calcul robuste de $\log(1+x)$ et $e^x-1$ près de zéro |
| NumPy, `numpy.sum` et `numpy.allclose` | https://numpy.org/doc/stable/reference/generated/numpy.sum.html ; https://numpy.org/doc/stable/reference/generated/numpy.allclose.html | Accumulation, sommation pairwise, et comparaison avec tolérances absolue/relative |
| PyTorch 2.16, Automatic Mixed Precision (AMP) | https://docs.pytorch.org/docs/2.16/amp.html | `autocast`, `GradScaler`, limites FP16 et contrôle des gradients non finis |
| PyTorch 2.16, Reproducibility | https://docs.pytorch.org/docs/2.16/notes/randomness.html | Sources de non-déterminisme et compromis des algorithmes déterministes |

## Vérification interne

Le bloc NumPy a été exécuté par l’auteur puis par le reviewer, et toutes les assertions passent. Les valeurs obtenues sont : `0.1` formaté sur 17 chiffres comme `0.10000000000000001`; racine directe 0 et forme stable $5\times10^{-17}$; somme naïve 1 contre Kahan/math.fsum $1{,}000000000001$; somme FP16 1000 contre environ 999,755859375 pour l’accumulation FP32 des valeurs FP16 stockées; softmax stable $(0{,}24472847,0{,}66524096,0{,}09003057)$ et log-sum-exp $1001{,}4076059644$. La revue a vérifié les formules, les dix corrigés et neuf URL; aucune correction n’a été nécessaire.
