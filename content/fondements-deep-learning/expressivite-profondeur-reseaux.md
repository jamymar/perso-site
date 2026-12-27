---
id: deep-learning-expressivity-depth
title: "Expressivité et profondeur des réseaux"
duration: "5 h (cours, preuves et exercices)"
prerequisites:
  - "Réseaux multicouches et fonction tente"
  - "Théorèmes d’approximation universelle"
objectives:
  - "Démontrer une borne produit sur le nombre d’intervalles affines d’un réseau ReLU à une entrée."
  - "Distinguer régions affines, oscillations, approximation et représentation exacte."
  - "Comparer profondeur, largeur et nombre de paramètres sans les confondre."
  - "Lire des résultats d’expressivité publiés en respectant les normes, architectures et hypothèses."
status: "Rédigé — revue scientifique indépendante acceptée"
---

# Expressivité et profondeur des réseaux

> **Idée centrale.** La profondeur peut multiplier le nombre de régions affines qu’un réseau ReLU réalise le long d’une droite d’entrée. Une borne supérieure par couche s’obtient en comptant les changements de signe des préactivations. Cette mesure décrit une capacité de représentation, pas la qualité d’approximation d’une cible donnée ni la réussite de l’entraînement.

## I. Motivation : compter la complexité d’une fonction de réseau

Pour un réseau ReLU, la sortie est affine sur certaines régions de l’espace d’entrée et change de formule lorsque des préactivations franchissent zéro. Ces régions donnent une mesure combinatoire de l’expressivité. En dimension 1, elles sont simplement des intervalles; en dimension supérieure, ce sont des ensembles connexes polyédraux.

Un réseau profond peut réutiliser les plis produits par les couches antérieures : une coupure créée par une couche ultérieure peut apparaître dans plusieurs intervalles d’entrée que les couches précédentes ont envoyés vers une même plage d’activations. Cette composition explique pourquoi profondeur et largeur ne sont pas interchangeables en coût. Mais un grand nombre de régions ne signifie pas automatiquement une bonne approximation, un entraînement stable ou une bonne généralisation.

Le chapitre précédent a déjà construit un interpolant ReLU pour toute fonction continue sur un intervalle. Ici, on étudie plutôt combien de cellules affines une architecture peut créer, ce que leur nombre prouve, et où ce comptage cesse de répondre à la question utile.

## II. Architecture et définitions en dimension 1

On considère une entrée scalaire $x\in\mathbb R$, $L$ couches cachées ReLU de largeurs $n_1,\ldots,n_L$, puis une sortie affine. Avec $n_0=1$,
\[
z^{(\ell)}=W^{(\ell)}a^{(\ell-1)}+b^{(\ell)},\qquad
a^{(\ell)}=\rho(z^{(\ell)}),\qquad
\rho(t)=\max(0,t),
\]
où $W^{(\ell)}\in\mathbb R^{n_\ell\times n_{\ell-1}}$, $b^{(\ell)}\in\mathbb R^{n_\ell}$, et $a^{(0)}=x$. La sortie est
\[
F(x)=u^\top a^{(L)}+c,
\qquad u\in\mathbb R^{n_L},\ c\in\mathbb R.
\]

Une **cellule affine** est un intervalle où $F$ coïncide avec une fonction affine. Une **région affine** est un intervalle connexe maximal ayant cette propriété. Une partition induite par les signes des préactivations peut compter plus d’intervalles que les régions maximales : si les formules de part et d’autre d’une frontière coïncident, cette frontière ne sépare pas deux régions de sortie distinctes.

Le nombre $P_\ell$ ci-dessous désigne le nombre d’intervalles ouverts de la partition induite par les changements de signe jusqu’à la couche $\ell$. Il majore le nombre de régions affines de la sortie.

## III. Borne produit sur le nombre d’intervalles affines

### Théorème

Pour tout réseau ReLU scalaire décrit ci-dessus, le nombre de régions affines de sa sortie vérifie
\[
\boxed{R(F)\le P_L\le\prod_{\ell=1}^{L}(n_\ell+1).}
\]
Cette borne dépend seulement des largeurs et de la profondeur cachée. Elle est une borne universelle rigoureuse; elle n’est pas le nombre exact de régions de chaque réseau ni une égalité maximale garantie pour tous les profils de largeur.

### Preuve par récurrence sur les couches

Avant la première couche, l’entrée $x$ est affine sur toute la droite, donc $P_0=1$. Supposons que les activations de la couche $\ell-1$ soient affines sur chacun des $P_{\ell-1}$ intervalles de la partition.

Fixons un tel intervalle $I$. Chaque préactivation de la couche $\ell$ est une combinaison affine des coordonnées de $a^{(\ell-1)}$. Comme celles-ci sont affines en $x$ sur $I$, chacune des $n_\ell$ préactivations est elle-même affine en $x$ sur $I$.

Une fonction affine scalaire sur un intervalle possède soit aucun zéro intérieur, soit au plus un zéro intérieur, soit est identiquement nulle. Il y a donc au plus $n_\ell$ zéros distincts de préactivations dans $I$. Ces zéros découpent $I$ en au plus $n_\ell+1$ sous-intervalles. Sur chacun, le signe de chaque préactivation est fixe; chaque unité ReLU est donc soit nulle, soit affine. Les sorties de la couche sont affines sur chaque sous-intervalle.

En sommant sur les intervalles précédents,
\[
P_\ell\le (n_\ell+1)P_{\ell-1}.
\]
Par récurrence, $P_L\le\prod_{\ell=1}^{L}(n_\ell+1)$. La dernière couche étant affine, elle ne crée pas de nouveau point de rupture; elle peut seulement faire coïncider des morceaux et réduire le nombre de régions maximales. D’où $R(F)\le P_L$.

### Exemple de borne

Pour deux couches cachées de largeurs $n_1=2$ et $n_2=3$, la borne donne
\[
P_2\le(2+1)(3+1)=12.
\]
Cela signifie qu’aucun choix des poids et biais ne produit plus de 12 intervalles de partition affine sur la droite. Un choix particulier peut en produire beaucoup moins; le compte ne dit pas si les valeurs des morceaux correspondent à une fonction cible.

## IV. Régions, fonctions représentées et oscillations

### 1. Une région n’est pas une garantie d’approximation

Une région affine indique seulement que la sortie a la forme $ax+b$ sur un intervalle donné. Deux réseaux ayant le même nombre de régions peuvent avoir des pentes, des hauteurs, des placements de frontières et une erreur très différents. Une région peut être très étroite; une suite de régions peut avoir des pentes presque égales; des régions peuvent se superposer dans l’espace de représentation sans donner un ajustement utile.

Pour un réseau ReLU fini, la sortie est exactement affine par morceaux. Il peut donc **représenter exactement** une cible affine par morceaux si son architecture et ses paramètres permettent les bons points de rupture et les bons coefficients. Une cible lisse non affine, par exemple $x^2$ sur un intervalle, n’est pas représentée exactement par un réseau ReLU fini à sortie affine; elle peut être approchée avec une erreur qui décroît lorsque le maillage affine est raffiné. La construction de 02.04 donne en particulier l’erreur exacte $h^2/4$ pour l’interpolation uniforme de $x^2$.

Le nombre de régions est donc un indicateur d’expressivité possible. Ce n’est ni une mesure de la capacité d’approximation optimale ni un taux de convergence à l’apprentissage.

### 2. Oscillations construites en profondeur

Le chapitre 02.02 a montré une composition de $q$ copies d’une fonction en tente, réalisée par $q$ couches cachées ReLU de largeur 3 et une sortie affine, avec $2^q$ intervalles affines sur $[0,1]$. Nous ne reprenons pas ici la preuve de cette construction. Son rôle est de fournir une **borne inférieure existentielle** : au moins certaines architectures de largeur fixe ont des paramètres qui créent un nombre de plis exponentiel en la profondeur.

Pour cette architecture, la borne produit générale est $4^q$ tandis que la construction connue n’utilise que $2^q$ intervalles. L’écart rappelle que la borne produit est une borne supérieure, pas une formule exacte du maximum pour chaque largeur. Une construction profonde avec beaucoup de régions n’implique pas que tous les réseaux profonds en aient beaucoup, ni que leur sortie oscille de façon utile pour une cible donnée.

## V. Largeur, profondeur et paramètres

Pour les $L$ couches cachées et la sortie affine, avec biais à chaque couche, le nombre de paramètres entraînables est
\[
N_{\mathrm{par}}=\sum_{\ell=1}^{L}n_\ell(n_{\ell-1}+1)+(n_L+1),\qquad n_0=1.
\]
Le dernier terme correspond au vecteur de poids et au biais de la sortie scalaire. Si toutes les couches cachées ont la largeur $n$, cette quantité vaut
\[
N_{\mathrm{par}}=(L-1)n^2+(L+2)n+1.
\]
À largeur fixe, le nombre de paramètres croît linéairement en $L$, tandis que la borne produit $(n+1)^L$ croît exponentiellement. Cette comparaison porte sur des bornes d’architecture différentes : une borne de régions n’affirme pas que les paramètres indépendants peuvent être choisis pour atteindre simultanément toutes les configurations.

La largeur détermine combien de préactivations peuvent couper chaque intervalle déjà présent. La profondeur répète cette possibilité de partition sur chaque intervalle. Le nombre de paramètres, lui, comptabilise des coefficients entraînables. Il ne se déduit pas directement du nombre de régions : les poids sont réutilisés à travers l’entrée, les symétries de paramètres peuvent donner la même fonction, et les activations de certaines unités peuvent ne jamais changer.

### Exemple de coût

Pour $n=3$ et $L=4$ couches cachées de largeur 3, la borne produit est $4^4=256$ intervalles. Le nombre de paramètres d’un réseau dense avec biais et sortie affine est
\[
(4-1)3^2+(4+2)3+1=27+18+1=46.
\]
Le calcul donne un plafond de 256 cellules, pas la preuve que ce réseau peut produire toute fonction à 256 morceaux avec seulement 46 paramètres.

## VI. Résultats publiés et restrictions

### 1. Comptage de régions en plusieurs dimensions

Montúfar, Pascanu, Cho et Bengio (2014) étudient les régions linéaires des réseaux profonds à activations par morceaux. Pour un réseau ReLU avec $d$ entrées, $L$ couches rectifiées et largeurs $n_1,\ldots,n_L\ge d$, leur théorème 4 donne une borne inférieure sur le **maximum** du nombre de régions que peut réaliser cette famille :
\[
R_{\max}\ge\left(\prod_{\ell=1}^{L-1}\left\lfloor\frac{n_\ell}{d}\right\rfloor^d\right)
\sum_{j=0}^{d}\binom{n_L}{j}.
\]
Le résultat est une construction existentielle et une borne inférieure, pas une borne supérieure pour chaque choix des poids. Leur notion de région est un ensemble connexe maximal de l’espace d’entrée sur lequel la fonction réseau est affine. Pour $d=1$, l’expression devient $R_{\max}\ge (\prod_{\ell=1}^{L-1}n_\ell)(n_L+1)$ dans leur cadre de réseau et de largeurs. Une projection affine scalaire finale peut fusionner certaines régions d’un état caché vectoriel; les comptes doivent donc être comparés à architecture de sortie fixée.

### 2. Séparation en profondeur de Telgarsky

Telgarsky (2016) démontre une séparation de profondeur plus forte que le simple comptage. Sous sa formulation, pour tous entiers $k,d\ge1$, il existe une cible $f:\mathbb R^d\to\mathbb R$ calculée par un réseau ReLU avec $2k^3+8$ couches, $3k^3+12$ nœuds au total et $4+d$ paramètres distincts, telle que
\[
\inf_{g\in\mathcal C}\int_{[0,1]^d}|f(x)-g(x)|\,dx\ge\frac1{64}.
\]
La classe $\mathcal C$ inclut les réseaux concurrents à au plus $k$ couches de portes semi-algébriques, avec au plus $2^k/(t\alpha\beta)$ nœuds quand leurs portes ont les paramètres de complexité $(t,\alpha,\beta)$ définis dans l’article. Le ReLU standard est le cas $(1,1,1)$, donc tout réseau ReLU concurrent de cette classe a au plus $2^k$ nœuds. L’énoncé est une existence de cible et une distance $L^1$ fixe sur le cube; il ne prétend pas qu’une cible industrielle donnée ou tout réseau profond résiste ainsi aux réseaux peu profonds.

La construction exploite une fonction très oscillante issue de compositions; la preuve contrôle ensuite le nombre d’oscillations des réseaux moins profonds. C’est un résultat sur une classe mathématique et une mesure d’approximation précises, pas une recommandation universelle d’augmenter la profondeur.

## VII. Ce que ces résultats établissent — et ce qu’ils ne tranchent pas

Ils établissent que :

- une architecture ReLU 1D de largeurs $n_\ell$ possède au plus $\prod_\ell(n_\ell+1)$ cellules affines induites par les changements de signe;
- des choix de paramètres profonds peuvent construire un nombre de morceaux qui croît rapidement avec le nombre de couches;
- dans des cadres publiés précis, certaines cibles profondes sont difficiles à approcher par des réseaux moins profonds de taille limitée.

Ils ne déterminent pas :

- le nombre de régions obtenu avec les paramètres appris sur une tâche particulière;
- si ces régions couvrent bien la distribution des entrées ou une cible donnée;
- le coût minimal en paramètres pour une précision uniforme donnée;
- si SGD, Adam ou un autre optimiseur trouvera la construction théorique;
- la performance de généralisation, la robustesse, ou la calibration du modèle;
- une hiérarchie universelle où tout réseau profond serait meilleur que tout réseau peu profond.

La région affine est un outil d’analyse. Selon le problème, d’autres mesures — erreur d’approximation, dimension VC, normes de poids, trajectoire de représentations, coût de calcul, test hors distribution — peuvent être plus informatives.

## VIII. Figure : décompte par couche

```mermaid
flowchart LR
  I[Une cellule affine avant la premiere couche] --> L1[Couche 1 coupe en au plus n1 plus 1 intervalles]
  L1 --> L2[Couche suivante multiplie le plafond par n2 plus 1]
  L2 --> REC[Recurrence P l au plus n l plus 1 fois P l moins 1]
  REC --> PROD[Plafond produit des n l plus 1]
  PROD --> OUT[Sortie affine ne cree pas de rupture]
```

La figure représente le raisonnement de la preuve : les coupures de la couche suivante se produisent séparément sur chaque intervalle déjà affine.

## IX. Erreurs fréquentes

1. Appeler « nombre de régions » tout nombre de motifs d’activation : des motifs peuvent être absents ou produire des régions disjointes; la définition porte sur des composantes connexes maximales.
2. Prendre le produit $\prod(n_\ell+1)$ pour un compte atteint : c’est un plafond; des zéros coïncidents ou des unités toujours actives/inactives réduisent le compte.
3. Confondre cellules de la partition par signes et régions maximales de la sortie : la sortie affine peut fusionner deux cellules adjacentes.
4. Conclure qu’un réseau avec $R$ régions approche toute fonction à $R$ morceaux : positions, pentes et valeurs restent contraintes par les paramètres partagés.
5. Assimiler nombre de régions et nombre de paramètres : un paramètre peut modifier plusieurs régions et plusieurs paramètres peuvent être redondants.
6. Lire une borne inférieure comme une borne supérieure : Montúfar construit des fonctions avec au moins un certain nombre de régions; il ne limite pas toutes les réalisations.
7. Oublier la norme et le domaine dans une séparation de profondeur : la conclusion de Telgarsky citée est une erreur $L^1$ sur $[0,1]^d$ avec des budgets de couches/nœuds précis.
8. Dire que Telgarsky prouve que les réseaux profonds sont toujours supérieurs : le théorème construit certaines cibles spécifiques.
9. Compter une ReLU de sortie non mentionnée : ici la sortie est affine et n’ajoute pas de ruptures; une activation ReLU de sortie pourrait ajouter des coupures.
10. Présenter l’exponentielle de régions comme une garantie d’optimisation ou de généralisation : ces résultats sont distincts.

## X. Exercices progressifs et corrigés

### Exercice 1 — Une couche cachée

Un réseau ReLU scalaire possède une couche cachée de largeur 5 et une sortie affine. Combien d’intervalles affines la borne produit autorise-t-elle au maximum ?

**Correction.** Avec $L=1$ et $n_1=5$, $P_1\le5+1=6$.

### Exercice 2 — Deux couches

Calculer la borne pour les largeurs $(2,3)$.

**Correction.** $P_2\le(2+1)(3+1)=12$.

### Exercice 3 — Justification d’un facteur

Pourquoi une couche de largeur $n_\ell$ ajoute-t-elle au plus $n_\ell$ coupures à un intervalle où les activations précédentes sont affines ?

**Correction.** Chaque préactivation est affine sur l’intervalle et a au plus un zéro intérieur, sauf si elle est identiquement nulle (zéro coupure). L’union des zéros de $n_\ell$ préactivations contient donc au plus $n_\ell$ points distincts.

### Exercice 4 — Sortie affine

Une sortie scalaire affine est appliquée après les $L$ couches ReLU. Pourquoi ne faut-il pas multiplier le produit par un terme de largeur de sortie ?

**Correction.** Une application affine d’une fonction vectorielle déjà affine sur chaque cellule reste affine sur ces cellules. Elle ne crée aucune nouvelle frontière; elle peut seulement rendre égales deux formules adjacentes.

### Exercice 5 — Profondeur à largeur constante

Pour largeur cachée constante $n=3$ et profondeur cachée $L=4$, calculer la borne produit.

**Correction.** $(3+1)^4=4^4=256$.

### Exercice 6 — Nombre de paramètres

Pour le réseau de l’exercice 5 avec biais et sortie affine, calculer le nombre de paramètres.

**Correction.** $(L-1)n^2+(L+2)n+1=3\cdot9+6\cdot3+1=27+18+1=46$.

### Exercice 7 — Intervalles contre régions

Deux intervalles voisins de la partition des signes ont la même formule affine de sortie. Combien de régions maximales correspondent-ils ?

**Correction.** Une seule région maximale : la frontière n’est pas une rupture de la fonction de sortie.

### Exercice 8 — Construction profonde du chapitre précédent

Sans redémontrer la construction en tente, combien d’intervalles la composition $T^{\circ q}$ du chapitre 02.02 possède-t-elle sur $[0,1]$ ? Pour $q=5$ ?

**Correction.** Elle a $2^q$ intervalles; pour $q=5$, cela fait $2^5=32$. Cette construction prouve l’existence de paramètres qui plient ainsi l’intervalle, pas l’atteinte du plafond $4^q$ de la borne produit pour largeur 3.

### Exercice 9 — Borne Montúfar en entrée scalaire

Dans la formule de Montúfar, prenez une entrée scalaire et deux couches ReLU de largeurs $n_1=2,n_2=3$. Quelle borne inférieure sur le maximum de régions donne la formule ?

**Correction.** Pour $d=1$, $R_{\max}\ge n_1(n_2+1)=2\cdot4=8$ dans la classe de réseaux comptée par le théorème. Il s’agit d’une borne inférieure sur le maximum atteignable, pas d’une affirmation pour chaque choix de paramètres.

### Exercice 10 — Énoncé de Telgarsky

Avec $k=2$ et $d=1$, combien de couches et de nœuds le réseau cible du théorème de Telgarsky possède-t-il, et quelle borne de séparation est annoncée ?

**Correction.** Il a $2(2^3)+8=24$ couches et $3(2^3)+12=36$ nœuds au total, avec 5 paramètres distincts. Sa distance $L^1$ sur $[0,1]$ à tout concurrent ReLU de la classe annoncée à au plus 2 couches et 4 nœuds est au moins $1/64$.

### Exercice 11 — Exact ou approché ?

Un réseau ReLU fini a une sortie affine par morceaux. Peut-il représenter $x^2$ exactement sur $[-1,1]$ ?

**Correction.** Non. Si l’égalité exacte valait, la sortie affine sur chaque intervalle ouvert devrait être quadratique, ce qui est impossible sur un intervalle non dégénéré. Le réseau peut néanmoins l’approcher uniformément par interpolation affine.

### Exercice 12 — Portée d’une borne de régions

Un réseau a beaucoup de régions affines sur un domaine. Peut-on en déduire une petite erreur de test ?

**Correction.** Non. Le nombre de régions est une propriété géométrique de la fonction représentée. La généralisation dépend aussi des données, de la distribution, de la procédure d’apprentissage et d’autres propriétés du modèle.

## XI. Bloc NumPy reproductible : partition d’un petit réseau

Le code construit les coupures de préactivations sur un domaine compact pour un petit réseau de largeurs $(2,3)$. Sur chaque intervalle courant, les sorties des couches antérieures sont affines; les préactivations de la couche examinée sont donc affines et leurs éventuels zéros intérieurs se calculent exactement par interpolation entre les bornes. Le code vérifie que le nombre de cellules ne dépasse pas le produit théorique et que la sortie est affine sur chaque cellule. Cette expérience vérifie un réseau et ne prouve pas le théorème pour toutes les valeurs des paramètres.

```python
import numpy as np

relu = lambda x: np.maximum(x, 0.0)
Ws = [
    np.array([[1.0], [-1.0]]),
    np.array([[1.0, -0.8], [-1.2, 0.7], [0.5, 1.1]]),
]
bs = [np.array([0.2, 0.3]), np.array([-0.1, 0.15, -0.4])]
W_out = np.array([[0.7, -0.9, 0.4]])
b_out = 0.2

def hidden_prefix(x, layers):
    a = np.array([float(x)])
    for W, b in zip(Ws[:layers], bs[:layers]):
        a = relu(W @ a + b)
    return a

def network(x):
    a = hidden_prefix(x, len(Ws))
    return float((W_out @ a + b_out)[0])

breaks = [-2.0, 2.0]
product_bound = 1
layer_counts = []

for layer, (W, b) in enumerate(zip(Ws, bs), start=1):
    old_intervals = len(breaks) - 1
    new_roots = []
    for left, right in zip(breaks[:-1], breaks[1:]):
        z_left = W @ hidden_prefix(left, layer - 1) + b
        z_right = W @ hidden_prefix(right, layer - 1) + b
        for zl, zr in zip(z_left, z_right):
            if zl * zr < 0.0:
                # La préactivation est affine sur [left, right].
                root = left + (right - left) * (-zl) / (zr - zl)
                new_roots.append(float(root))

    candidates = sorted(breaks + new_roots)
    breaks = []
    for point in candidates:
        if not breaks or abs(point - breaks[-1]) > 1e-12:
            breaks.append(point)

    width = W.shape[0]
    product_bound *= width + 1
    cells = len(breaks) - 1
    assert cells <= old_intervals * (width + 1)
    layer_counts.append(cells)

# La sortie affine doit être affine sur chaque cellule de la partition finale.
for left, right in zip(breaks[:-1], breaks[1:]):
    mid = 0.5 * (left + right)
    expected_mid = 0.5 * (network(left) + network(right))
    np.testing.assert_allclose(network(mid), expected_mid, atol=1e-12)

assert product_bound == (2 + 1) * (3 + 1) == 12
assert len(breaks) - 1 <= product_bound
print("cellules après chaque couche:", layer_counts)
print("cellules finales dans [-2,2]:", len(breaks) - 1)
print("borne produit pour les largeurs (2,3):", product_bound)
```

## XII. Sources consultées et liens vérifiés

| Référence | Lien | Résultat utilisé et portée |
|---|---|---|
| Montúfar, G., Pascanu, R., Cho, K. et Bengio, Y. (2014), “On the Number of Linear Regions of Deep Neural Networks”, NeurIPS | [arXiv:1402.1869](https://arxiv.org/abs/1402.1869) | Définitions et borne inférieure de régions pour ReLU; conditions sur les largeurs exposées en section VI. Notice et PDF consultés, HTTP 200. |
| Telgarsky, M. (2016), “Benefits of Depth in Neural Networks”, COLT | [arXiv:1602.04485](https://arxiv.org/abs/1602.04485) | Séparation de profondeur avec cible ReLU profonde et erreur $L^1$ sur le cube; le théorème et sa classe de concurrents sont résumés avec budgets explicites. Notice, PDF et source LaTeX consultés, HTTP 200. |
| Réseaux multicouches (chapitre 02.02) | [Leçon native 02.02/02.06](#/chapitre/02-02-reseaux-multicouches) | Construction en tente utilisée ici comme exemple d’oscillations, sans reprendre sa preuve. |
| Théorèmes d’approximation universelle (chapitre 02.04) | [Chapitre 02.04](theoremes-approximation-universelle.md) | Distingue densité qualitative, erreur uniforme et résultats de largeur. |

Les liens arXiv ont été testés et les textes intégraux de Montúfar et Telgarsky ont été consultés. Les calculs du produit, du paramétrage et des énoncés chiffrés ont été vérifiés à partir de ces sources et recomptés indépendamment.

## XIII. Limites et statut

La preuve produit vaut pour une entrée scalaire, des couches cachées ReLU de largeurs spécifiées et une sortie affine. Elle compte des cellules induites par les changements de signe et fournit une borne supérieure; elle n’est pas un compte exact universel des régions maximales. La figure, les exemples et le code n’établissent rien sur l’optimisation d’un réseau entraîné.

Les résultats publiés en dimension supérieure utilisent des notions de régions, budgets de largeur/profondeur et normes qui diffèrent selon les articles. La séparation de Telgarsky est existentielle et son erreur est une distance $L^1$ sur le cube; la borne Montúfar est une borne inférieure sur un maximum de régions sous contraintes de largeur. Aucune de ces affirmations ne se transforme sans hypothèses supplémentaires en garantie de généralisation ou de performance pratique.

**Statut : rédigé, accepté après revue scientifique indépendante.**
