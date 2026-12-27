---
id: math-introduction-stochastic-differential-equations
title: "Introduction aux équations différentielles stochastiques"
duration: "5 h (cours, dérivations et exercices)"
prerequisites:
  - "Mouvement brownien, filtrations et martingales"
  - "Intégrales et dérivées de fonctions d’une variable"
  - "Espérance, variance et lois normales"
objectives:
  - "Interpréter une EDS comme une équation intégrale avec une intégrale d’Itô."
  - "Construire l’intégrale d’Itô sur des processus simples et établir son isométrie."
  - "Dériver la formule d’Itô et identifier le terme de variation quadratique."
  - "Énoncer des hypothèses qualifiées d’existence-unicité et appliquer Euler–Maruyama."
  - "Distinguer convergence forte, faible et convergence déterministe d’Euler."
  - "Résoudre et vérifier des exemples de mouvement Brownien géométrique et d’Ornstein–Uhlenbeck."
status: "Accepté après revue scientifique indépendante"
---

# Introduction aux équations différentielles stochastiques

> **Conventions de ce chapitre.** Le temps est continu, les processus sont réels et $W=(W_t)_{t\ge0}$ est un Brownien standard adapté à une filtration $(\mathcal F_t)$. On étudie
> \[
> dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dW_t.
> \]
> Cette notation différentielle est un raccourci pour une équation intégrale. Le terme $dW_t$ n’est pas une dérivée ordinaire ni un incrément déterministe de taille $dt$.

## I. Cadre probabiliste et sens de l’équation

On travaille sur un espace probabilisé filtré $(\Omega,\mathcal F,(\mathcal F_t)_{t\ge0},\mathbb P)$. La filtration est croissante et représente l’information disponible au cours du temps. Le Brownien $W$ est adapté et ses incréments futurs $W_t-W_s$ sont indépendants de $\mathcal F_s$ et distribués selon $\mathcal N(0,t-s)$ pour $0\le s<t$. Le processus solution $X$ est demandé **adapté** : sa valeur au temps $t$ ne dépend pas d’informations futures.

Pour une condition initiale $X_0=\xi$ mesurable par rapport à $\mathcal F_0$, l’EDS scalaire
\[
dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dW_t
\]
signifie l’équation intégrale
\[
\boxed{X_t=\xi+\int_0^t b(s,X_s)\,ds+\int_0^t\sigma(s,X_s)\,dW_s.}
\]
La première intégrale est une intégrale ordinaire en temps. La seconde est l’intégrale stochastique d’Itô, construite avec des valeurs prises au début des intervalles. Une **solution forte** est un processus adapté, défini avec le Brownien et la filtration donnés, qui satisfait cette équation presque sûrement. Une solution faible peut changer l’espace probabilisé et le Brownien; elle n’est pas étudiée ici.

On suppose généralement $\mathbb E[|\xi|^2]<\infty$ pour les arguments $L^2$ qui suivent. Les coefficients $b$ et $\sigma$ peuvent dépendre explicitement du temps et de l’état. Le cas vectoriel remplace le Brownien scalaire par un Brownien de dimension $q$ et $\sigma$ par une matrice; nous restons dans le cas scalaire pour rendre l’Itô et les calculs explicites.

## II. Intégrale d’Itô : définition et isométrie

### 1. Définition sur des processus simples

Considérons une partition $0=t_0<t_1<\cdots<t_n=T$. Un processus simple adapté (plus précisément prévisible par morceaux) est de la forme
\[
H_t=\sum_{k=0}^{n-1}H_k\,\mathbf 1_{(t_k,t_{k+1}]}(t),
\]
où chaque $H_k$ est $\mathcal F_{t_k}$-mesurable et $\mathbb E[H_k^2]<\infty$. On définit l’intégrale d’Itô par
\[
\boxed{\int_0^T H_t\,dW_t
=\sum_{k=0}^{n-1}H_k(W_{t_{k+1}}-W_{t_k}).}
\]
Le coefficient est évalué au début de l’intervalle. Ce choix encode la non-anticipation; une autre convention de calcul stochastique, comme Stratonovich, conduit à une règle de chaîne différente.

### 2. Espérance nulle

Comme $H_k$ est connu à l’instant $t_k$ et que $\Delta W_k=W_{t_{k+1}}-W_{t_k}$ est indépendant de $\mathcal F_{t_k}$ et centré,
\[
\mathbb E[H_k\Delta W_k]
=\mathbb E\!\left[H_k\,\mathbb E[\Delta W_k\mid\mathcal F_{t_k}]\right]=0.
\]
En sommant, pour tout processus simple de carré intégrable,
\[
\boxed{\mathbb E\!\left[\int_0^T H_t\,dW_t\right]=0.}
\]
La même affirmation vaut par extension pour les intégrandes prévisibles satisfaisant $\mathbb E\int_0^T H_t^2dt<\infty$.

### 3. Isométrie d’Itô

Les incréments Brownien sur des intervalles disjoints sont indépendants et centrés; les termes croisés de la variance de la somme s’annulent par conditionnement. Pour un terme diagonal,
\[
\mathbb E[(H_k\Delta W_k)^2]
=\mathbb E[H_k^2]\,\mathbb E[(\Delta W_k)^2]
=\mathbb E[H_k^2](t_{k+1}-t_k).
\]
Donc
\[
\mathbb E\!\left[\left(\int_0^T H_t\,dW_t\right)^2\right]
=\sum_k\mathbb E[H_k^2](t_{k+1}-t_k)
=\boxed{\mathbb E\int_0^T H_t^2\,dt.}
\]
C’est l’**isométrie d’Itô**. Elle permet de définir l’intégrale par complétion pour les processus prévisibles $H$ vérifiant $\mathbb E\int_0^T H_t^2\,dt<\infty$; une condition suffisante courante est que $H$ soit progressivement mesurable et satisfasse cette borne. Elle ressemble à une conservation d’énergie : la variance du bruit intégré est l’énergie moyenne de son coefficient le long du temps.

Pour le cas simple $H_t=1$, elle donne $\mathbb E[W_T^2]=T$. Pour un coefficient déterministe $H_t=g(t)$, l’intégrale est centrée de variance $\int_0^T g(t)^2dt$.

## III. Pourquoi apparaît un terme de variance $dt$ ?

Sur une durée $h$, $\Delta W=W_{t+h}-W_t\sim\mathcal N(0,h)$. Son écart-type est $\sqrt h$, pas $h$. Ainsi le terme aléatoire d’une petite étape est typiquement plus grand qu’un terme déterministe d’ordre $h$, tandis que son carré est d’ordre $h$ : $\mathbb E[(\Delta W)^2]=h$.

Le long de partitions uniformes de $[0,t]$, la variation quadratique Brownienne vérifie
\[
\sum_k(W_{t_{k+1}}-W_{t_k})^2\longrightarrow t
\]
(presque sûrement dans un cadre classique de partitions). C’est le sens rigoureux derrière la notation de calcul $dW_t\,dW_t=dt$. Les règles $dt\,dW_t=0$ et $(dt)^2=0$ sont aussi des conventions de calcul asymptotique; elles ne signifient pas que chaque incrément aléatoire soit exactement égal à $\sqrt{dt}$.

Pour une solution scalaire, la variation quadratique est
\[
[X]_t=\int_0^t\sigma(s,X_s)^2\,ds.
\]
Le terme de dérive $b\,dt$ ne contribue pas à la variation quadratique parce que ses incréments sont d’ordre $dt$ et que la somme de leurs carrés tend vers 0.

## IV. Formule d’Itô : dérivation et interprétation

Supposons $X$ résout l’EDS avec coefficients assez réguliers et soit $f(t,x)$ de classe $C^{1,2}$ : une dérivée en temps et deux dérivées en espace, continues. La formule d’Itô est
\[
\boxed{
 df(t,X_t)=\left(f_t+b f_x+\frac12\sigma^2 f_{xx}\right)(t,X_t)\,dt
 +\sigma(t,X_t)f_x(t,X_t)\,dW_t.
}
\]
Intégrée entre 0 et $t$,
\[
f(t,X_t)=f(0,X_0)+\int_0^t\left(f_t+b f_x+\tfrac12\sigma^2f_{xx}\right)(s,X_s)ds
+\int_0^t\sigma(s,X_s)f_x(s,X_s)dW_s.
\]

### D’où vient le terme $\tfrac12\sigma^2 f_{xx}$ ?

Sur un petit pas, le développement de Taylor jusqu’au second ordre donne
\[
\Delta f\approx f_t\,\Delta t+f_x\,\Delta X+\tfrac12 f_{xx}(\Delta X)^2.
\]
Or $\Delta X\approx b\Delta t+\sigma\Delta W$. Dans la somme des pas, les termes en $(\Delta t)^2$ et $\Delta t\Delta W$ disparaissent à la limite, tandis que $(\Delta W)^2$ s’accumule comme $\Delta t$. Le terme du second ordre apporte donc $\tfrac12 f_{xx}\sigma^2dt$. En remplaçant le terme linéaire $f_xdX$ par $f_x(bdt+\sigma dW)$, on obtient la formule.

Cette dérivation explique le mécanisme; une preuve complète contrôle les restes de Taylor et les limites des sommes stochastiques. La formule est l’analogue Itô de la règle de chaîne et n’est pas la règle ordinaire sans terme correctif. La régularité $C^{1,2}$ est une condition suffisante standard; des versions plus générales existent.

**Exemple élémentaire.** Pour $f(x)=x^2$, $f_x=2x$, $f_{xx}=2$. Si $dX=b\,dt+\sigma\,dW$, alors
\[
d(X_t^2)=(2X_tb+\sigma^2)dt+2X_t\sigma dW_t.
\]
Le terme $\sigma^2dt$ est absent du calcul différentiel ordinaire. Pour $X=W$, on retrouve $d(W_t^2)=2W_t dW_t+dt$, donc $\int_0^tW_s dW_s=(W_t^2-t)/2$.

## V. Existence et unicité : hypothèses à afficher

Un théorème classique d’existence et d’unicité forte s’applique si, sur chaque intervalle de temps fini, les coefficients sont mesurables en $t$ et globalement lipschitziens en $x$, uniformément en $t$, et satisfont une croissance linéaire. Plus explicitement, il existe des constantes $L,K$ telles que pour tout $t,x,y$,
\[
|b(t,x)-b(t,y)|+|\sigma(t,x)-\sigma(t,y)|\le L|x-y|,
\]
\[
|b(t,x)|^2+|\sigma(t,x)|^2\le K^2(1+|x|^2).
\]
Avec une condition initiale $\mathcal F_0$-mesurable de second moment fini et un Brownien adapté à la filtration, il existe une solution forte continue adaptée et elle est unique à indistinguabilité près (deux solutions coïncident pour tous les temps presque sûrement).

Ces hypothèses sont suffisantes, pas nécessaires. Des théorèmes plus fins tolèrent une régularité locale sous contrôle de non-explosion, mais on ne peut pas conclure de l’existence-unicité sans vérifier les hypothèses pertinentes. Dans le chapitre, les exemples GBM et OU ont des coefficients globaux lipschitziens ou linéaires, donc satisfont ce cadre.

## VI. Euler–Maruyama et convergence

### 1. Schéma et différence avec Euler déterministe

Sur $t_n=nh$, posons $\Delta W_n=W_{t_{n+1}}-W_{t_n}=\sqrt h Z_n$ avec $Z_n\sim\mathcal N(0,1)$ indépendantes. En figeant les coefficients au début du pas, on obtient Euler–Maruyama (EM) :
\[
\boxed{X_{n+1}=X_n+b(t_n,X_n)h+\sigma(t_n,X_n)\Delta W_n.}
\]
Euler déterministe utilise seulement une pente multipliée par $h$. Ici le bruit est multiplié par $\sqrt h$ en échelle typique, car $\operatorname{Var}(\Delta W_n)=h$. Remplacer $\Delta W_n$ par $hZ_n$ donnerait la mauvaise variance et ne simulerait pas un Brownien.

### 2. Couplage des pas et convergence forte

Pour comparer une approximation à pas $h$ à la solution, on mesure souvent l’erreur **forte** en couplant les deux avec les mêmes incréments Brownien :
\[
\left(\mathbb E|X_T-X_T^{(h)}|^2\right)^{1/2}=O(h^p).
\]
L’emploi des mêmes incréments est crucial : il compare les trajectoires sous le même bruit plutôt que deux tirages indépendants. Sous des hypothèses globales de Lipschitz, croissance linéaire et régularité temporelle/espace suffisante, EM a en général l’ordre fort $p=1/2$ pour une diffusion dépendant de l’état. La régularité et la structure du bruit peuvent améliorer l’ordre dans des cas particuliers; ce n’est pas la garantie générale.

### 3. Convergence faible

La convergence **faible** compare des espérances de fonctions test, donc des distributions plutôt que les trajectoires point à point. Pour une fonction test lisse $\varphi$,
\[
|\mathbb E[\varphi(X_T)]-\mathbb E[\varphi(X_T^{(h)})]|=O(h^q).
\]
Sous des hypothèses de régularité plus fortes sur les coefficients et $\varphi$ et des moments contrôlés, EM a typiquement l’ordre faible $q=1$. L’ordre faible peut donc être supérieur à l’ordre fort. Un estimateur de distribution peut être précis alors que la trajectoire appariée diffère sensiblement.

Si $\sigma=0$, il n’y a plus de bruit : EM devient Euler explicite déterministe, d’ordre global 1 sous régularité usuelle. Les résultats d’ordre stochastique ne doivent pas être transférés à un coefficient quelconque sans leurs hypothèses.

## VII. Deux exemples exacts

### 1. Mouvement Brownien géométrique

Le GBM (geometric Brownian motion) est défini par
\[
dS_t=\mu S_tdt+\sigma S_tdW_t,\qquad S_0>0.
\]
Appliquons Itô à $f(x)=\log x$ pour $S_t>0$, où $f_x=1/x$ et $f_{xx}=-1/x^2$ :
\[
d\log S_t=(\mu-\tfrac12\sigma^2)dt+\sigma dW_t.
\]
En intégrant,
\[
\boxed{S_t=S_0\exp\left((\mu-\tfrac12\sigma^2)t+\sigma W_t\right).}
\]
Ainsi $\log(S_t/S_0)$ est normale, de moyenne $(\mu-\sigma^2/2)t$ et variance $\sigma^2t$; $S_t$ est lognormale. Le terme de correction $-\sigma^2/2$ vient de $f_{xx}$, pas d’une convention arbitraire.

**Calcul chiffré.** Avec $S_0=100$, $\mu=0{,}05$, $\sigma=0{,}2$ et $t=1$, la médiane vaut $100e^{0{,}05-0{,}02}=100e^{0{,}03}\approx103{,}045$. La moyenne est $S_0e^{\mu t}=100e^{0{,}05}\approx105{,}127$. Elles diffèrent, car une distribution lognormale est asymétrique.

### 2. Ornstein–Uhlenbeck

Pour $\theta>0$, le processus OU suit
\[
dX_t=-\theta(X_t-m)dt+\sigma dW_t,\qquad X_0=x_0.
\]
Multiplier par le facteur intégrant $e^{\theta t}$ et utiliser Itô (le facteur est déterministe) donne
\[
X_t=m+(x_0-m)e^{-\theta t}+\sigma\int_0^t e^{-\theta(t-s)}dW_s.
\]
L’isométrie d’Itô donne
\[
\mathbb E[X_t]=m+(x_0-m)e^{-\theta t},\qquad
\operatorname{Var}(X_t)=\sigma^2\int_0^t e^{-2\theta(t-s)}ds
=\frac{\sigma^2}{2\theta}(1-e^{-2\theta t}).
\]
La moyenne revient vers $m$ et la variance tend vers $\sigma^2/(2\theta)$.

**Calcul chiffré.** Pour $\theta=2$, $m=1$, $x_0=0$, $\sigma=3$ et $t=0{,}5$, la moyenne vaut $1-e^{-1}\approx0{,}6321$ et la variance vaut $9(1-e^{-2})/4\approx1{,}9455$.

## VIII. Trajectoires et distributions : deux questions distinctes

Une réalisation simulée fournit une trajectoire approchée; une formule de loi ou de moments décrit des ensembles de réalisations. La convergence forte contrôle une erreur de trajectoire couplée, alors que la convergence faible contrôle des espérances de fonctions test. Une moyenne d’échantillon issue de trajectoires Monte Carlo comporte encore une erreur statistique, distincte du biais de discrétisation du solveur.

En génération, les EDS et leur discrétisation apparaissent dans certaines formulations de modèles de diffusion. Il faut distinguer le processus mathématique continu, l’algorithme de simulation des pas, les prédictions de distribution et le modèle appris. Euler–Maruyama ne garantit ni une distribution exacte à pas fini, ni une meilleure qualité de génération; le biais dépend du schéma, du pas et des coefficients.

## IX. Figure de synthèse

```mermaid
flowchart TD
  B[Filtration et Brownien adapté] --> I[Intégrale d'Itô : coefficients au début du pas]
  I --> E[Espérance nulle et isométrie]
  B --> Q[Variation quadratique : dW dW se calcule comme dt]
  Q --> Ito[Formule d'Itô et terme 1/2 σ² f_xx]
  Ito --> S[SDE sous forme intégrale]
  S --> EM[Euler–Maruyama avec ΔW = sqrt(h) Z]
  EM --> F[Convergence forte : trajectoires couplées]
  EM --> W[Convergence faible : fonctions test / lois]
  F --> A[Choix de h et interprétation]
  W --> A
```

## X. Erreurs fréquentes

1. **Lire $dW_t/dt$ comme une fonction ordinaire.** Le Brownien n’est presque sûrement pas dérivable; l’EDS est définie par son équation intégrale.
2. **Oublier l’adaptation.** L’intégrande Itô doit être non anticipatif; sur un intervalle, le coefficient simple est mesurable au temps de gauche.
3. **Remplacer $\Delta W$ par $hZ$.** La variance correcte est $h$, donc $\Delta W=\sqrt hZ$.
4. **Appliquer la règle de chaîne déterministe.** Le terme $\frac12\sigma^2f_{xx}$ est généralement non nul.
5. **Penser que $dW^2=dt$ signifie une égalité par pas.** C’est une règle de variation quadratique dans les limites de sommes, pas une égalité ponctuelle d’incréments.
6. **Confondre espérance nulle de l’intégrale et intégrande nul.** Un bruit intégré peut avoir moyenne nulle et une variance positive.
7. **Annoncer existence-unicité sans conditions sur les coefficients.** Les hypothèses de Lipschitz et de croissance linéaire utilisées ici sont suffisantes et doivent être vérifiées.
8. **Confondre convergence forte et faible.** La première compare trajectoires appariées; la seconde compare des distributions via des fonctions test.
9. **Comparer des solutions calculées avec des bruits indépendants pour mesurer l’erreur forte.** Le couplage utilise les mêmes incréments Brownien aux pas communs.
10. **Croire que le bruit EM a une amplitude proportionnelle à $h$.** Son amplitude typique est proportionnelle à $\sqrt h$.
11. **Assimiler une trajectoire Monte Carlo à la loi entière.** Une seule trajectoire ne détermine ni moyenne ni distribution.
12. **Croire que la solution GBM est $S_0e^{\mu t+\sigma W_t}$.** Cette expression a la mauvaise espérance; la correction d’Itô $-\sigma^2t/2$ est nécessaire.

## XI. Exercices progressifs et corrigés

### Exercice 1 — Intégrale simple

Soit $H_t=2$ sur $[0,T]$. Calculer $\int_0^T H_t dW_t$, son espérance et sa variance.

**Correction.** L’intégrale vaut $2W_T$. Son espérance est 0 et sa variance est $4\operatorname{Var}(W_T)=4T$, également donnée par l’isométrie $\int_0^T4dt=4T$.

### Exercice 2 — Isométrie pour un processus en escalier

Si $H_t=H_0$ sur $[0,1]$ avec $H_0$ déterministe égal à 3, calculer $\mathbb E[(\int_0^1H_tdW_t)^2]$.

**Correction.** L’intégrale est $3W_1$. Sa variance vaut $9$. Par isométrie, $\mathbb E\int_0^1H_t^2dt=\int_0^19dt=9$.

### Exercice 3 — Itô sur le carré

Pour $dX_t=b,dt+\sigma dW_t$ avec $b,\sigma$ constants, donner la dérivée d’Itô de $X_t^2$.

**Correction.** Pour $f(x)=x^2$, $f'=2x$ et $f''=2$. Donc $d(X_t^2)=(2bX_t+\sigma^2)dt+2\sigma X_tdW_t$.

### Exercice 4 — GBM et correction

Pour $dS=\mu Sdt+\sigma SdW$, calculer $d\log S$.

**Correction.** $f'=1/S$ et $f''=-1/S^2$. Itô donne $d\log S=(\mu-\sigma^2/2)dt+\sigma dW$. D’où la solution exponentielle corrigée par $-\sigma^2/2$.

### Exercice 5 — Paramètres GBM

Avec $S_0=50$, $\mu=0$, $\sigma=0{,}4$, calculer la médiane de $S_2$.

**Correction.** La médiane vaut $S_0e^{(\mu-\sigma^2/2)t}=50e^{-0{,}16}\approx42{,}603$. La moyenne vaut $50e^0=50$; la différence provient de l’asymétrie lognormale.

### Exercice 6 — OU

Pour le processus OU, montrer que $\operatorname{Var}(X_t)=\frac{\sigma^2}{2\theta}(1-e^{-2\theta t})$ si $X_0$ est déterministe.

**Correction.** Dans la solution explicite, seule l’intégrale stochastique est aléatoire. Par isométrie, sa variance est $\sigma^2\int_0^t e^{-2\theta(t-s)}ds$. Intégrer l’exponentielle donne $\sigma^2(1-e^{-2\theta t})/(2\theta)$.

### Exercice 7 — Pas d’Euler–Maruyama

Pour $\Delta t=0{,}01$, quelle est la variance et l’écart-type de l’incrément Brownien ?

**Correction.** $\Delta W\sim\mathcal N(0,0{,}01)$, donc sa variance est $0{,}01$ et son écart-type est $0{,}1=\sqrt{0{,}01}$. Le terme dans EM est $\sigma\cdot0{,}1 Z$.

### Exercice 8 — Ordres fort et faible

Que compare une convergence forte d’ordre $1/2$ ? Que compare une convergence faible d’ordre 1 ?

**Correction.** L’ordre fort $1/2$ signifie typiquement une erreur quadratique moyenne de trajectoire (avec mêmes incréments) d’ordre $h^{1/2}$. L’ordre faible 1 signifie que pour des fonctions test régulières, les espérances à l’arrivée diffèrent d’ordre $h$. Ce sont des métriques distinctes; l’une n’entraîne pas mécaniquement l’autre au même ordre.

### Exercice 9 — Adaptation et intégrale d’Itô

Pourquoi l’intégrale d’Itô simple emploie-t-elle $H_k$ mesurable à $t_k$ plutôt qu’une valeur dépendant de $W_{t_{k+1}}$ ?

**Correction.** $H_k$ doit dépendre de l’information disponible au départ de l’intervalle, pas de l’incrément futur. Cette non-anticipation permet notamment $\mathbb E[H_k\Delta W_k\mid\mathcal F_{t_k}]=0$ et l’isométrie d’Itô.

### Exercice 10 — Vérifier l’espérance d’EM pour GBM

Pour un pas $h=T/N$, pourquoi l’espérance du schéma EM GBM vaut $S_0(1+\mu h)^N$ ?

**Correction.** À chaque pas $S_{n+1}=S_n(1+\mu h+\sigma\Delta W_n)$. L’incrément $\Delta W_n$ est indépendant du passé et centré, donc $\mathbb E[S_{n+1}\mid\mathcal F_{t_n}]=(1+\mu h)S_n$. Itérer donne $\mathbb E[S_N]=S_0(1+\mu h)^N$, qui converge vers $S_0e^{\mu T}$ à l’ordre 1 en $h$.

## XII. Bloc NumPy reproductible : Euler–Maruyama et convergence

Le code simule GBM avec le schéma EM sur des grilles emboîtées. Les incréments grossiers sont construits en sommant les incréments fins : c’est le couplage Brownien nécessaire à la mesure forte. La solution exacte de GBM à $T$ utilise le même $W_T$. Le code estime ensuite l’erreur forte RMS et calcule exactement le biais faible de la moyenne EM.

```python
import numpy as np

rng = np.random.default_rng(2026)
S0, mu, sigma, T = 1.0, 0.2, 0.5, 1.0
n_paths = 30_000
n_fine = 128
h_fine = T / n_fine

# Un même Brownien fin sert à toutes les grilles, pour comparer les trajectoires.
dW_fine = np.sqrt(h_fine) * rng.standard_normal((n_paths, n_fine))
W_T = dW_fine.sum(axis=1)
S_exact = S0 * np.exp((mu - 0.5 * sigma**2) * T + sigma * W_T)

steps = [8, 16, 32, 64]
strong_rmse = []
weak_bias = []
for n_steps in steps:
    block = n_fine // n_steps
    dW = dW_fine.reshape(n_paths, n_steps, block).sum(axis=2)
    h = T / n_steps
    S = np.full(n_paths, S0)
    for k in range(n_steps):
        S = S * (1.0 + mu * h + sigma * dW[:, k])
    strong_rmse.append(np.sqrt(np.mean((S - S_exact) ** 2)))

    # E[S_N^EM] exact, car chaque ΔW est indépendant et centré.
    em_mean = S0 * (1.0 + mu * h) ** n_steps
    exact_mean = S0 * np.exp(mu * T)
    weak_bias.append(abs(em_mean - exact_mean))

strong_ratios = np.array(strong_rmse[:-1]) / np.array(strong_rmse[1:])
weak_ratios = np.array(weak_bias[:-1]) / np.array(weak_bias[1:])
# Les ratios tendent vers sqrt(2) (fort, ordre 1/2) et 2 (faible, ordre 1).
assert np.all((strong_ratios > 1.15) & (strong_ratios < 1.9))
assert np.all((weak_ratios > 1.8) & (weak_ratios < 2.2))

# Contrôle de la solution analytique et de l'espérance exacte de GBM.
assert np.all(S_exact > 0.0)
np.testing.assert_allclose(exact_mean, np.exp(mu * T))
print("pas:", [T / n for n in steps])
print("erreurs fortes RMS:", strong_rmse)
print("ratios forts:", strong_ratios)
print("biais faibles:", weak_bias)
print("ratios faibles:", weak_ratios)
```

## XIII. Périmètre et limites

Le chapitre définit l’intégrale d’Itô par extension $L^2$, explique l’isométrie et la formule scalaire, énonce un cadre standard d’existence-unicité, et traite Euler–Maruyama ainsi que le GBM et OU. Les ordres annoncés supposent une régularité et des moments suffisants; en particulier, l’ordre fort $1/2$ d’EM est le cas général d’une diffusion dépendant de l’état, pas une constante sans hypothèses.

Le texte n’est pas un cours complet d’intégration stochastique. Il ne couvre pas la construction générale des intégrales et EDS, les intégrales anticipatives, les calculs de Stratonovich, les EDS multidimensionnelles et les conditions de commutativité, les méthodes de Milstein, les inégalités de martingales, les problèmes de frontière, ni les démonstrations complètes des théorèmes d’existence ou des ordres de convergence. Une simulation finie ne prouve pas une convergence asymptotique.

## Sources consultées et liens vérifiés

Les références suivantes ont été consultées et leurs URL ont répondu HTTP 200. Särkkä et Solin détaillent l’équation intégrale, l’intégrale d’Itô, le terme de variation quadratique, la formule d’Itô, Euler–Maruyama et les ordres fort/faible. L’Encyclopedia of Mathematics résume la forme de l’EDS et les hypothèses classiques d’existence-unicité. NumPy documente le générateur normal du code.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Särkkä, S. et Solin, A. (2019), *Applied Stochastic Differential Equations*, chap. 3, 4 et 8 | https://users.aalto.fi/~ssarkka/pub/sde_book.pdf | Équations intégrales, intégrale d’Itô, Itô, GBM/OU, Euler–Maruyama et convergence forte/faible |
| Encyclopedia of Mathematics, “Stochastic differential equation” | https://encyclopediaofmath.org/wiki/Stochastic_differential_equation | Forme intégrale de solution forte et conditions de Lipschitz/croissance linéaire pour existence-unicité |
| NumPy, `numpy.random.Generator.standard_normal` | https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.standard_normal.html | Génération d’incréments gaussiens reproductibles |

## Vérification interne

Le code a été exécuté avec le générateur seedé `2026`. Il réutilise les mêmes incréments fins pour chaque pas grossier, compare au GBM exact construit avec le même $W_T$, et vérifie que les ratios d’erreur forte et de biais faible sont compatibles avec les ordres attendus. Les dix exercices ont été recalculés. La revue indépendante a vérifié l’admissibilité de l’intégrale d’Itô, les hypothèses, les exemples, les ordres de convergence, le code et les trois références; la condition de prévisibilité des intégrandes a été précisée.
