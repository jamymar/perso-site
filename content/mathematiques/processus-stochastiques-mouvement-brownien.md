---
id: math-stochastic-processes-brownian-motion
title: "Processus stochastiques et mouvement brownien"
duration: "4 h (cours, démonstrations et exercices)"
prerequisites:
  - "Probabilités conditionnelles et lois normales"
  - "Espérance, variance et covariance"
objectives:
  - "Définir un processus, ses lois finidimensionnelles, une filtration et l’adaptation."
  - "Écrire et calculer les transitions d’une chaîne de Markov discrète."
  - "Caractériser le mouvement brownien standard et calculer ses lois et covariances."
  - "Distinguer Brownien standard, dérive, volatilité et diffusivité."
  - "Simuler des incréments browniens sur une grille sans confondre interpolation et trajectoire continue."
status: "Accepté après revue scientifique indépendante"
---

# Processus stochastiques et mouvement brownien

> **À garder distinct.** Un processus stochastique est une famille de variables aléatoires indexée par le temps. Une **trajectoire** est une réalisation de cette famille. Le mouvement brownien standard a variance $t$ au temps $t$; si on le multiplie par $\sigma$, la variance devient $\sigma^2t$. Le paramètre $\sigma$ ou une diffusivité $D$ décrit l’échelle du mouvement et ne fait pas partie du Brownien standard lui-même.

## I. Processus, lois finidimensionnelles et information au cours du temps

Soit $(\Omega,\mathcal F,\mathbb P)$ un espace probabilisé et $E$ un espace d’états. Un **processus stochastique** est une famille
\[
X=(X_t)_{t\in T},\qquad X_t:\Omega\to E,
\]
où $T$ est l’ensemble des temps (par exemple $\mathbb N$ ou $[0,\infty)$). Pour un résultat $\omega\in\Omega$ fixé, l’application $t\mapsto X_t(\omega)$ est une **trajectoire** ou réalisation du processus.

Pour tout choix de temps $t_1,\ldots,t_k$, la loi du vecteur
\[
(X_{t_1},\ldots,X_{t_k})
\]
est une **loi finidimensionnelle**. L’ensemble de ces lois décrit les distributions à tous les ensembles finis de temps; sous les cadres usuels, il détermine la loi du processus. Les propriétés de régularité des trajectoires (continuité, dérivabilité) demandent en plus de choisir ou caractériser une version ayant ces propriétés : elles ne se lisent pas comme une simple loi marginale à un temps.

### Filtration et adaptation

Une **filtration** $(\mathcal F_t)_{t\ge0}$ est une famille croissante de sous-$\sigma$-algèbres de $\mathcal F$ : si $s\le t$, alors $\mathcal F_s\subseteq\mathcal F_t$. On l’interprète comme l’information disponible jusqu’au temps $t$. Un processus est **adapté** à cette filtration si $X_t$ est $\mathcal F_t$-mesurable à chaque temps : sa valeur au temps $t$ ne dépend pas d’une information future.

La filtration naturelle de $X$ est $\mathcal F_t^X=\sigma(X_s:0\le s\le t)$, l’information engendrée par son histoire jusqu’à $t$. Pour un processus à incréments indépendants comme le Brownien, l’incrément futur $B_t-B_s$ est indépendant de $\mathcal F_s^B$ (avec les versions usuelles complétées de cette filtration).

### Indépendance : variables, temps et incréments

Des variables aléatoires sont indépendantes si leur loi jointe est le produit de leurs lois marginales. Pour un processus, les **incréments indépendants** signifient que les variations sur des intervalles disjoints sont indépendantes. Cette propriété ne signifie pas que les valeurs $X_s$ et $X_t$ soient indépendantes : les valeurs futures peuvent contenir l’état courant.

## II. Chaînes de Markov et transitions

Une chaîne de Markov discrète $(X_n)_{n\ge0}$ sur un espace d’états fini $E$ vérifie, pour tous états et histoires possibles,
\[
\mathbb P(X_{n+1}=j\mid X_n=i,X_{n-1},\ldots,X_0)
=\mathbb P(X_{n+1}=j\mid X_n=i).
\]
Le présent $X_n$ résume l’information utile de l’histoire pour la loi du prochain état; cette propriété dépend du choix de l’état. Si l’état retenu omet une variable qui porte la mémoire, la suite observée peut ne pas être markovienne.

Dans une chaîne homogène, on pose
\[
P_{ij}=\mathbb P(X_{n+1}=j\mid X_n=i),\qquad P_{ij}\ge0,\qquad \sum_jP_{ij}=1.
\]
La matrice $P$ est dite stochastique par lignes. Avec une distribution initiale ligne $\pi_0$, la loi après $n$ étapes est $\pi_n=\pi_0P^n$. Les transitions satisfont la relation de Chapman–Kolmogorov : $P^{m+n}=P^mP^n$.

**Exemple calculé.** Deux états $A,B$ ont la matrice de transition
\[
P=\begin{bmatrix}0{,}8&0{,}2\\0{,}3&0{,}7\end{bmatrix}.
\]
En partant sûrement de $A$, $\pi_0=(1,0)$. Alors
\[
P^2=\begin{bmatrix}0{,}70&0{,}30\\0{,}45&0{,}55\end{bmatrix},
\quad \pi_2=(0{,}70,0{,}30).
\]
Après deux transitions, la probabilité d’être en $B$ vaut donc $0{,}30$. Les lignes de $P^2$ somment elles aussi à 1.

Pour un espace d’états général, la matrice est remplacée par un **noyau de transition** $P(x,A)=\mathbb P(X_{n+1}\in A\mid X_n=x)$, mesurable en $x$ et probabilité en $A$. Le Brownien standard est un processus de Markov en temps continu : sa loi future conditionnelle ne dépend de son passé qu’à travers sa valeur présente.

## III. Mouvement brownien standard

Un **mouvement brownien standard** unidimensionnel $(B_t)_{t\ge0}$ est un processus tel que :

1. $B_0=0$ presque sûrement;
2. ses incréments sur des intervalles disjoints sont indépendants;
3. $B_t-B_s\sim\mathcal N(0,t-s)$ pour $0\le s<t$ (incréments stationnaires de variance égale à la durée);
4. ses trajectoires sont continues presque sûrement.

Ces propriétés fixent l’échelle standard :
\[
\mathbb E[B_t]=0,\qquad \operatorname{Var}(B_t)=t.
\]
Toute collection finie $(B_{t_1},\ldots,B_{t_k})$ est gaussienne centrée et sa covariance est
\[
\boxed{\operatorname{Cov}(B_s,B_t)=\min(s,t).}
\]

### Démonstration de la covariance

Supposons $s\le t$. Écrivons $B_t=B_s+(B_t-B_s)$. L’incrément $B_t-B_s$ est indépendant de $B_s$ et centré, donc
\[
\operatorname{Cov}(B_s,B_t)
=\operatorname{Cov}(B_s,B_s)+\operatorname{Cov}(B_s,B_t-B_s)
=\operatorname{Var}(B_s)=s.
\]
Le cas $t\le s$ donne $t$ par symétrie; les deux cas s’écrivent $\min(s,t)$.

**Exemple numérique.** $B_1\sim\mathcal N(0,1)$, $B_3\sim\mathcal N(0,3)$, et $\operatorname{Cov}(B_1,B_3)=1$. Leur corrélation vaut
\[
\rho(B_1,B_3)=\frac{1}{\sqrt{1\cdot3}}=\frac1{\sqrt3}\approx0{,}577.
\]
Ils ne sont donc pas indépendants. En revanche, $B_3-B_2\sim\mathcal N(0,1)$ est indépendant de l’information Brownienne jusqu’à $t=2$, et donc de $B_2$.

### Loi de transition et propriété de Markov

Par indépendance de l’incrément,
\[
B_t\mid B_s=x\ \sim\ \mathcal N(x,t-s),\qquad t>s.
\]
Sa densité de transition est
\[
p_{t-s}(x,y)=\frac1{\sqrt{2\pi(t-s)}}
\exp\!\left(-\frac{(y-x)^2}{2(t-s)}\right).
\]
Conditionner par toute l’histoire jusqu’à $s$ donne la même loi, puisque l’incrément futur est indépendant de cette histoire. C’est la propriété de Markov.

## IV. Échelle, dérive et diffusivité

Le Brownien standard a une échelle fixée. Une diffusion Brownienne avec position initiale $x_0$, dérive constante $\mu$ et coefficient d’échelle $\sigma\ge0$ peut être définie explicitement par
\[
X_t=x_0+\mu t+\sigma B_t.
\]
Alors, pour $s<t$,
\[
X_t-X_s\sim\mathcal N\bigl(\mu(t-s),\ \sigma^2(t-s)\bigr),
\]
et
\[
\mathbb E[X_t]=x_0+\mu t,\quad
\operatorname{Var}(X_t)=\sigma^2t,\quad
\operatorname{Cov}(X_s,X_t)=\sigma^2\min(s,t).
\]
Le paramètre $\sigma$ est parfois appelé volatilité ou amplitude de bruit; il ne change pas la définition du Brownien standard $B$.

En physique, une convention fréquente définit la **diffusivité** $D$ par l’équation de diffusion $\partial_t p=D\,\partial_{xx}p$. Avec cette convention, $\sigma^2=2D$ et $\operatorname{Var}(X_t-X_0)=2Dt$. D’autres textes appellent directement $\sigma^2$ « coefficient de diffusion »; il faut toujours lire la formule donnée plutôt que deviner le facteur 2.

Le Brownien est auto-similaire en loi : pour $c>0$, les processus $(B_{ct})_{t\ge0}$ et $(\sqrt c\,B_t)_{t\ge0}$ ont les mêmes lois finidimensionnelles. Cette propriété découle du fait que les deux incréments sont centrés gaussiens, ont des incréments indépendants, et ont variance $c(t-s)$.

**Exemple calculé.** Prenons $x_0=10$, $\mu=0{,}5$, $\sigma=2$ et $t=4$. Alors $\mathbb E[X_4]=10+0{,}5\cdot4=12$, $\operatorname{Var}(X_4)=4\cdot4=16$ et l’écart-type vaut 4. L’intervalle central gaussien d’environ 95 % est $12\pm1{,}96\cdot4$, soit environ $[4{,}16,19{,}84]$. C’est un intervalle probabiliste pour ce modèle, pas une borne garantie de trajectoire.

## V. Trajectoires et martingale

### Continues, mais non dérivables

Les trajectoires Browniennes sont continues presque sûrement, mais sont presque sûrement nulle part dérivables. L’échelle des incréments donne l’intuition : sur une durée $h$, $B_{t+h}-B_t$ est d’ordre typique $\sqrt h$, donc son quotient par $h$ est d’ordre $h^{-1/2}$ et ne se stabilise pas comme une pente ordinaire.

On peut déjà démontrer une propriété plus faible par la variation quadratique. Sur une partition uniforme de $[0,T]$ en $n$ intervalles, de pas $h=T/n$, définissons
\[
Q_n=\sum_{i=0}^{n-1}(B_{(i+1)h}-B_{ih})^2.
\]
Les incréments sont indépendants $\mathcal N(0,h)$, donc $\mathbb E[Q_n]=T$ et $\operatorname{Var}(Q_n)=2T^2/n$. Sur les partitions dyadiques $n=2^k$, Chebyshev et Borel–Cantelli impliquent $Q_{2^k}\to T$ presque sûrement. Pour une trajectoire $C^1$ dont la dérivée est bornée par $M$, on aurait au contraire $Q_n\le M^2 T h\to0$. Le Brownien n’a donc pas de trajectoire $C^1$ presque sûrement. Le théorème plus fort de non-dérivabilité en tout point est classique; sa preuve complète dépasse ce chapitre.

### Martingale : une propriété conditionnelle

Un processus intégrable et adapté $M_t$ est une **martingale** si, pour $s\le t$,
\[
\mathbb E[M_t\mid\mathcal F_s]=M_s.
\]
L’idée est que connaissant toute l’information présente, la meilleure prédiction conditionnelle de sa valeur future est sa valeur actuelle.

Le Brownien standard est une martingale pour sa filtration naturelle :
\[
\mathbb E[B_t\mid\mathcal F_s^B]
=\mathbb E[B_s+(B_t-B_s)\mid\mathcal F_s^B]
=B_s+0=B_s,
\]
car l’incrément futur est indépendant de $\mathcal F_s^B$ et centré. Avec une dérive non nulle, $X_t=x_0+\mu t+\sigma B_t$ ne satisfait pas cette propriété dans sa filtration naturelle : $\mathbb E[X_t\mid\mathcal F_s]=X_s+\mu(t-s)$. Le processus $X_t-\mu t$ est en revanche une martingale.

## VI. Simulation discrète : ce que le code représente

Pour simuler le Brownien standard sur une grille $t_i=i\Delta t$, on tire des variables indépendantes $Z_i\sim\mathcal N(0,1)$ et on pose
\[
\Delta B_i=\sqrt{\Delta t}\,Z_i,\qquad B_{t_{i+1}}=B_{t_i}+\Delta B_i.
\]
C’est exact pour la loi jointe du Brownien **aux nœuds de la grille** : chaque incrément a la bonne loi et les incréments sont indépendants. Relier les points par segments donne une interpolation linéaire utile à l’affichage, mais ce n’est pas une trajectoire Brownienne exacte entre les nœuds; cette interpolation est dérivable sur l’intérieur des segments, contrairement à presque toute trajectoire Brownienne.

Pour $X_t=x_0+\mu t+\sigma B_t$, on applique $X_{t_i}=x_0+\mu t_i+\sigma B_{t_i}$. Les fréquences ou covariances estimées sur une simulation fluctuent autour des valeurs théoriques; un test sur un échantillon ne constitue pas une preuve de loi.

## VII. Applications et limites de l’analogie

Les chaînes de Markov décrivent des systèmes dont l’état résume suffisamment le passé : navigation, files d’attente, modèles de fiabilité et algorithmes MCMC. Si le choix d’état omet des variables importantes, la propriété markovienne ne suit pas automatiquement.

Le Brownien sert de modèle limite de marches aléatoires et de bruit continu dans des modèles de diffusion et de finance. En apprentissage génératif, des modèles de diffusion utilisent des processus de bruit et parfois des formulations continues inspirées des EDS; leur bruit, calendrier, dérive et discrétisation doivent être lus dans le modèle choisi. Une marche Brownienne standard n’est pas une description universelle de l’incertitude ou des données.

Ce chapitre donne les propriétés du processus et ses simulations sur grille; il ne développe pas l’intégrale stochastique, les équations différentielles stochastiques, le lemme d’Itô, les temps d’arrêt, les équations de Fokker–Planck ni les méthodes avancées d’échantillonnage.

## VIII. Figure de synthèse

```mermaid
flowchart TD
  P[Processus : famille X_t de variables aléatoires] --> FD[Lois finidimensionnelles]
  P --> F[Filtration : information croissante F_t]
  F --> A[Adapté : X_t connu à l'instant t]
  P --> M[Markov : le présent suffit pour le futur]
  M --> C[Chaîne discrète : matrice P et transitions]
  M --> B[Brownien : transition gaussienne]
  B --> I[Incréments indépendants N(0,t-s)]
  I --> V[Covariance min(s,t), variance t]
  B --> R[Trajectoires continues, presque sûrement non dérivables]
  B --> S[Simulation : pas de grille sqrt(dt) Z]
```

## IX. Erreurs fréquentes

1. **Confondre processus et trajectoire.** Le processus est une famille de variables aléatoires; une trajectoire fixe une réalisation.
2. **Confondre lois marginales et lois finidimensionnelles.** Connaître chaque loi de $X_t$ séparément ne fixe pas nécessairement les dépendances entre temps.
3. **Prendre adaptation pour indépendance.** Adapté signifie mesurable par l’information actuelle; cela ne dit pas que les états successifs sont indépendants.
4. **Dire qu’une chaîne de Markov n’a pas de mémoire au sens absolu.** Sa loi conditionnelle future ne dépend que de l’état présent; le processus peut conserver beaucoup d’information dans cet état.
5. **Confondre indépendance des incréments avec indépendance des valeurs Browniennes.** $B_s$ et $B_t$ sont corrélés lorsque $s<t$.
6. **Oublier l’échelle standard.** $\operatorname{Var}(B_t)=t$ pour le Brownien standard; multiplier par $\sigma$ donne la variance $\sigma^2t$.
7. **Oublier le facteur 2 dans la diffusivité physique.** Sous $\partial_t p=D\partial_{xx}p$, la variance vaut $2Dt$.
8. **Imaginer une vitesse instantanée Brownienne finie.** Les trajectoires sont continues mais presque sûrement nulle part dérivables.
9. **Assimiler une simulation discrète à une trajectoire continue exacte.** Les nœuds ont la bonne loi jointe; l’interpolation entre nœuds est une approximation.
10. **Conclure une propriété probabiliste à partir d’une seule trajectoire.** Les statistiques d’échantillon ont une fluctuation aléatoire.
11. **Appeler toute dynamique avec bruit “Brownienne”.** Il faut préciser les lois des incréments, la covariance et les coefficients de dérive/diffusion.
12. **Confondre martingale et trajectoire constante.** La condition concerne l’espérance conditionnelle, pas chaque réalisation.

## X. Exercices progressifs et corrigés

### Exercice 1 — Variable ou trajectoire ?

Pour un processus $(X_t)$, que sont $X_2$ et $t\mapsto X_t(\omega)$ ?

**Correction.** $X_2$ est une variable aléatoire sur $(\Omega,\mathcal F,\mathbb P)$. Pour un résultat $\omega$ donné, $t\mapsto X_t(\omega)$ est une trajectoire particulière.

### Exercice 2 — Deux transitions

Pour $P=\begin{bmatrix}0{,}8&0{,}2\\0{,}3&0{,}7\end{bmatrix}$ et $X_0=A$ sûrement, calculer $\mathbb P(X_2=B)$.

**Correction.** Le terme $(P^2)_{AB}=0{,}8\cdot0{,}2+0{,}2\cdot0{,}7=0{,}16+0{,}14=0{,}30$. Donc la probabilité recherchée est $0{,}30$.

### Exercice 3 — Variance et covariance

Pour un Brownien standard, donner $\operatorname{Var}(B_2)$ et $\operatorname{Cov}(B_2,B_5)$.

**Correction.** La variance est $2$. Comme $\min(2,5)=2$, la covariance vaut aussi $2$.

### Exercice 4 — Incrément

Quelle est la loi de $B_4-B_1$ ? Est-il indépendant de $B_1$ ?

**Correction.** Il suit $\mathcal N(0,4-1)=\mathcal N(0,3)$ et il est indépendant de l’information Brownienne jusqu’à $1$, donc notamment de $B_1$.

### Exercice 5 — Échelle avec dérive

Soit $X_t=3-2t+4B_t$. Calculer sa moyenne et sa variance à $t=2$.

**Correction.** $\mathbb E[X_2]=3-4=-1$. La variance est $4^2\cdot2=32$ et l’écart-type $4\sqrt2\approx5{,}657$.

### Exercice 6 — Diffusivité physique

Si $\partial_t p=D\partial_{xx}p$ et $D=0{,}25$, quelle est la variance du déplacement en durée $t=8$ ?

**Correction.** Avec cette convention, $\operatorname{Var}(X_t-X_0)=2Dt=2\cdot0{,}25\cdot8=4$. L’écart-type est 2.

### Exercice 7 — Martingale

Montrer que $B_t$ est une martingale par rapport à sa filtration naturelle. Qu’en est-il de $X_t=x_0+\mu t+\sigma B_t$ si $\mu\ne0$ ?

**Correction.** Pour $s\le t$, écrire $B_t=B_s+(B_t-B_s)$. L’incrément est indépendant de $\mathcal F_s^B$ et son espérance est 0, donc $\mathbb E[B_t\mid\mathcal F_s^B]=B_s$. En revanche $\mathbb E[X_t\mid\mathcal F_s]=X_s+\mu(t-s)$; si $\mu\ne0$, ce n’est pas $X_s$, donc $X$ n’est pas une martingale. $X_t-\mu t$ en est une.

### Exercice 8 — Corrélation de deux temps

Calculer la corrélation entre $B_1$ et $B_4$.

**Correction.** Covariance $=1$, variances $1$ et $4$. Ainsi $\rho=1/\sqrt{1\cdot4}=1/2$.

### Exercice 9 — Pas de simulation

Si $\Delta t=0{,}04$, quelle est la loi de l’incrément Brownien simulé sur un pas ?

**Correction.** $\Delta B=\sqrt{0{,}04}Z=0{,}2Z$ avec $Z\sim\mathcal N(0,1)$, donc $\Delta B\sim\mathcal N(0,0{,}04)$ et son écart-type vaut $0{,}2$.

### Exercice 10 — Trajectoire non $C^1$

Pourquoi la variation quadratique non nulle le long de partitions dyadiques contredit-elle une trajectoire $C^1$ ?

**Correction.** Si $|B'(t)|\le M$ sur $[0,T]$, chaque incrément vérifie $|\Delta B_i|\le Mh$. Alors $\sum_i(\Delta B_i)^2\le nM^2h^2=M^2Th\to0$. Pour le Brownien cette somme tend presque sûrement vers $T>0$; les deux conclusions sont incompatibles. Cela exclut les trajectoires $C^1$; le caractère nulle part dérivable est un théorème plus fort.

## XI. Bloc NumPy reproductible

Le code vérifie une matrice de transition et sa puissance, simule une trajectoire Brownienne sur grille, puis estime une covariance sur des trajectoires indépendantes. Les assertions statistiques utilisent des tolérances assez larges pour ne pas demander une égalité exacte à une simulation; elles testent cet échantillon reproductible et non une preuve mathématique.

```python
import numpy as np

rng = np.random.default_rng(2025)

# Chaîne à deux états A, B : lignes = état courant, colonnes = état suivant.
P = np.array([[0.8, 0.2],
              [0.3, 0.7]])
P2 = P @ P
np.testing.assert_allclose(P.sum(axis=1), [1.0, 1.0])
np.testing.assert_allclose(P2, [[0.70, 0.30], [0.45, 0.55]])
pi0 = np.array([1.0, 0.0])
np.testing.assert_allclose(pi0 @ P2, [0.70, 0.30])

# Un chemin Brownien standard sur une grille uniforme : ΔB=sqrt(dt)*Z.
T = 2.0
n_steps = 20_000
dt = T / n_steps
z = rng.standard_normal(n_steps)
dB = np.sqrt(dt) * z
B = np.concatenate(([0.0], np.cumsum(dB)))
t_grid = np.linspace(0.0, T, n_steps + 1)
assert B.shape == (n_steps + 1,)
assert B[0] == 0.0
np.testing.assert_allclose(t_grid[-1], T)
assert abs(np.mean(z)) < 0.03
assert abs(np.var(z, ddof=1) - 1.0) < 0.05
np.testing.assert_allclose(np.var(dB, ddof=1) / dt, np.var(z, ddof=1))

# Diffusion avec dérive et échelle : X=x0+mu*t+sigma*B.
x0, mu, sigma = 10.0, 0.5, 2.0
X = x0 + mu * t_grid + sigma * B
assert X.shape == B.shape
np.testing.assert_allclose(X[0], x0)

# Vérification Monte Carlo de Cov(B_s,B_t)=s pour s<t.
# Construit B_s=sqrt(s)Z1 et B_t=B_s+sqrt(t-s)Z2 avec Z1,Z2 indépendants.
n_paths = 50_000
s, t = 0.5, 1.5
z1 = rng.standard_normal(n_paths)
z2 = rng.standard_normal(n_paths)
B_s = np.sqrt(s) * z1
B_t = B_s + np.sqrt(t - s) * z2
cov_hat = np.cov(B_s, B_t, ddof=1)[0, 1]
var_s_hat = np.var(B_s, ddof=1)
assert abs(cov_hat - s) < 0.025
assert abs(var_s_hat - s) < 0.02

print("P² =", P2)
print("moyenne et variance des incréments standardisés =",
      float(np.mean(z)), float(np.var(z, ddof=1)))
print("covariance Monte Carlo, cible 0.5 =", float(cov_hat))
```

## XII. Périmètre et limites

Le chapitre couvre les processus, leurs lois finidimensionnelles, les filtrations, l’adaptation, les chaînes de Markov finies, le Brownien standard et une diffusion affine avec dérive/échelle, la covariance, la martingale et la simulation discrète. Les propriétés du Brownien sont énoncées pour le temps réel non négatif et le cadre usuel de filtration naturelle; les généralisations multidimensionnelles ne sont qu’évoquées.

La démonstration de covariance et l’argument de variation quadratique sont inclus; la preuve complète de non-dérivabilité partout, la construction rigoureuse du Brownien à partir de lois finidimensionnelles, le théorème général d’existence des processus, et la théorie des EDS sont hors périmètre. Une interpolation linéaire d’échantillons simulés n’a pas les propriétés de trajectoire du processus continu.

## Sources consultées et liens vérifiés

Les pages et notes ci-dessous ont été consultées et leurs URL ont répondu HTTP 200. L’Encyclopedia of Mathematics donne une caractérisation standard du processus de Wiener, sa covariance, transition gaussienne et la non-dérivabilité des trajectoires. Les notes MIT servent pour les chaînes finies, filtrations et martingales; NumPy documente le générateur normal utilisé dans le code.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Encyclopedia of Mathematics, “Wiener process” | https://encyclopediaofmath.org/wiki/Wiener_process | Processus gaussien à incréments indépendants, variance, covariance $\min(s,t)$, transition et non-dérivabilité des trajectoires |
| Encyclopedia of Mathematics, “Markov process” | https://encyclopediaofmath.org/wiki/Markov_process | Propriété de Markov, espace d’états et fonction de transition |
| MIT OpenCourseWare, 18.445 *Introduction to Stochastic Processes*, Lecture 1: Introduction to Finite Markov Chains | https://ocw.mit.edu/courses/18-445-introduction-to-stochastic-processes-spring-2015/resources/mit18_445s15_lecture1/ | Matrices de transition, états et calcul de chaînes finies |
| MIT OpenCourseWare, 18.445, Lecture 15: Introduction to Martingales | https://ocw.mit.edu/courses/18-445-introduction-to-stochastic-processes-spring-2015/resources/mit18_445s15_lecture15/ | Espérance conditionnelle, filtration et définition de martingale |
| NumPy, `numpy.random.Generator.standard_normal` | https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.standard_normal.html | Génération reproductible de variables normales standard pour les incréments de grille |

## Vérification interne

Le code NumPy a été exécuté par l’auteur puis par le reviewer. La matrice $P^2$ et la loi après deux transitions concordent avec les calculs écrits; les incréments simulés sont construits avec variance $\Delta t$; la covariance Monte Carlo de $B_{0{,}5}$ et $B_{1{,}5}$ est compatible avec la valeur théorique $0{,}5$. Les dix exercices ont été recalculés. La revue indépendante confirme les définitions, la covariance, la martingale, la variation quadratique, le code et les cinq références.
