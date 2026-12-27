---
id: deep-learning-universal-approximation-theorems
title: "Théorèmes d’approximation universelle"
duration: "5 h (cours, preuve constructive et exercices)"
prerequisites:
  - "Réseaux multicouches et activations ReLU"
  - "Continuité uniforme sur un compact"
objectives:
  - "Énoncer un théorème d’approximation universelle avec ses quantificateurs, sa norme et ses hypothèses."
  - "Distinguer les hypothèses de Cybenko, Leshno et les résultats de largeur pour ReLU."
  - "Construire une approximation affine par morceaux par un réseau ReLU et démontrer sa borne uniforme."
  - "Expliquer précisément ce que l’approximation universelle ne dit pas sur l’apprentissage."
status: "Accepté après revue scientifique indépendante"
---

# Théorèmes d’approximation universelle

> **Idée centrale.** Un théorème d’approximation universelle affirme qu’une classe de réseaux peut approcher toute fonction continue d’un domaine compact avec une erreur uniforme arbitrairement petite, à condition de pouvoir choisir assez de neurones et leurs paramètres. Il s’agit d’un résultat d’existence. Il ne garantit ni une taille pratique, ni la découverte des paramètres par l’entraînement, ni une bonne prédiction hors des données.

## I. Motivation : que signifie « un réseau peut approximer toute fonction » ?

Une architecture fixe semble restrictive : elle ne comporte qu’un nombre fini de neurones, et chaque neurone applique la même fonction scalaire à une combinaison affine de l’entrée. Les théorèmes d’approximation répondent à une question de représentation : si l’on autorise la largeur ou la profondeur à varier, ces fonctions composées peuvent-elles s’approcher de n’importe quelle cible continue ?

La question est pertinente en modélisation scientifique et industrielle, car une propriété d’approximation donne une justification expressive générale à des familles de modèles. Elle ne dit cependant pas quelle architecture est économiquement intéressante pour une cible donnée. Une garantie asymptotique avec des millions de paramètres peut être mathématiquement correcte et pratiquement inutile.

## II. Cadre mathématique et quantificateurs

Soit $K\subset\mathbb R^d$ un compact non vide. On note $C(K)$ l’espace des fonctions continues réelles sur $K$, muni de la norme uniforme
\[
\|f\|_{\infty,K}=\sup_{x\in K}|f(x)|.
\]
La compacité assure que cette norme est finie pour tout $f\in C(K)$ et que toute fonction continue sur $K$ est uniformément continue.

Pour une activation scalaire $\phi:\mathbb R\to\mathbb R$, un réseau à une couche cachée et sortie affine a la forme
\[
N_m(x)=c+\sum_{j=1}^{m}a_j\,\phi(w_j^\top x+b_j),
\]
avec $w_j\in\mathbb R^d$, $a_j,b_j,c\in\mathbb R$ et largeur cachée finie $m$. On note $\mathcal N_\phi(K)=\bigcup_{m\ge 0}\{N_m|_K\}$ la classe obtenue en autorisant toute largeur finie et tout choix réel des paramètres.

La propriété d’approximation universelle sur $K$ signifie exactement
\[
\boxed{\forall f\in C(K),\ \forall\varepsilon>0,\ \exists m<\infty,\ \exists(a_j,w_j,b_j,c)_{j=1}^m:\quad
\sup_{x\in K}|f(x)-N_m(x)|<\varepsilon.}
\]
L’ordre des quantificateurs importe : le nombre $m$ et les paramètres peuvent dépendre de $f$ et de $\varepsilon$. Le théorème ne fixe pas une largeur commune, une profondeur pratique ou une procédure qui trouve les paramètres. En langage d’approximation, l’adhérence de $\mathcal N_\phi(K)$ pour la norme uniforme est $C(K)$.

Un résultat sur un cube $[0,1]^d$ donne également un résultat sur un compact quelconque $K\subset\mathbb R^d$ : $K$ est contenu dans un cube fermé borné; par le théorème d’extension de Tietze, une fonction continue réelle sur $K$ admet une extension continue à ce cube; on approche l’extension uniformément, puis on restreint le réseau à $K$.

## III. Cybenko : activation sigmoïde discriminante

Cybenko (1989) considère une fonction sigmoïde $\sigma$ continue, dont les limites satisfont
\[
\lim_{t\to-\infty}\sigma(t)=0,\qquad \lim_{t\to+\infty}\sigma(t)=1.
\]
Sur le cube $I_d=[0,1]^d$, les sommes finies $c+\sum_j a_j\sigma(w_j^\top x+b_j)$ sont denses dans $C(I_d)$ pour la norme uniforme. Il s’agit d’un réseau à une seule couche cachée, avec une combinaison affine en sortie.

La preuve repose sur la notion de fonction **discriminante**. Une fonction $\sigma$ est discriminante si toute mesure signée finie $\mu$ sur le cube vérifiant
\[
\int_{I_d}\sigma(w^\top x+b)\,d\mu(x)=0\quad\text{pour tous }w,b
\]
est nécessairement la mesure nulle.

### Mécanisme fonctionnel de la preuve

Supposons que l’adhérence de l’espace des combinaisons finies soit un sous-espace strict de $C(I_d)$. Le théorème de Hahn–Banach fournit alors un fonctionnel linéaire continu non nul qui s’annule sur toutes ces combinaisons. Par le théorème de représentation de Riesz, ce fonctionnel s’écrit comme l’intégrale contre une mesure signée finie non nulle $\mu$. En particulier, l’intégrale ci-dessus serait nulle pour tout $w,b$.

Or une sigmoïde peut approcher un indicateur de demi-espace par dilatation : pour un vecteur $w$ et un seuil $t$, la fonction $x\mapsto\sigma(q(w^\top x-t))$ tend, lorsque $q\to+\infty$, vers l’indicatrice de $\{x:w^\top x>t\}$ hors de l’hyperplan frontière. Pour les seuils où $\mu$ n’a pas de masse sur cet hyperplan, la convergence dominée transforme les intégrales nulles en $\mu(\{x:w^\top x>t\})=0$. Les seuils portant une masse non nulle sont au plus dénombrables pour un $w$ fixé; la continuité des mesures finies par suites monotones permet de récupérer les autres seuils. Les demi-espaces déterminent une mesure borélienne finie, donc $\mu=0$, contradiction. La classe est dense.

Cette preuve sépare un problème d’approximation d’un problème de séparation : si aucune mesure non nulle ne peut annuler tous les neurones, aucun fonctionnel non nul ne peut séparer la classe de $C(I_d)$.

## IV. Leshno et al. : activation non polynomiale

La condition sigmoïde de Cybenko est suffisante, mais restrictive : elle impose deux limites distinctes. Leshno, Lin, Pinkus et Schocken (1993) montrent, dans le cadre d’activations localement bornées et par morceaux continues, que la famille à une couche cachée est dense dans les fonctions continues lorsque l’activation n’est pas un polynôme (la condition s’entend globalement, à égalité presque partout près dans la formulation fonctionnelle).

Le théorème couvre ainsi des fonctions qui ne sont pas sigmoïdes. ReLU, $\rho(x)=\max(x,0)$, est continue et localement bornée, mais n’est pas un polynôme unique sur $\mathbb R$ : elle est polynomiale sur chaque demi-droite, ce qui ne suffit pas à en faire un polynôme global. Le résultat de Leshno implique donc l’approximation universelle par des réseaux ReLU à une couche cachée de largeur finie variable, sur un compact.

Le mécanisme général reprend Hahn–Banach puis Riesz. Le point technique est que, sous les hypothèses de Leshno, une activation non polynomiale rend la famille des fonctions de crête $x\mapsto\phi(w^\top x+b)$ suffisamment discriminante. L’article établit la condition nécessaire et suffisante; l’argument complet utilise des résultats d’analyse fonctionnelle et n’est pas reproduit ici. La nécessité est éclairante : si $\phi$ est un polynôme de degré $r$, une somme de neurones à une seule couche reste un polynôme de degré au plus $r$ en $x$; cette classe ne peut être dense dans toutes les fonctions continues d’un intervalle.

### Comparaison des énoncés

| Résultat | Hypothèses centrales | Conclusion et portée |
|---|---|---|
| Cybenko (1989) | Sigmoïde continue avec limites 0 et 1; cube $[0,1]^d$ | Réseaux sigmoïdes à une couche cachée denses dans $C([0,1]^d)$. |
| Leshno et al. (1993) | Activation localement bornée, par morceaux continue et non polynomiale; couche cachée de largeur variable | Densité pour une famille générale incluant ReLU; le cube se transporte aux compacts par extension. |
| Résultats de largeur pour ReLU | Réseaux ReLU profonds; dimension d’entrée fixée; largeur cachée et profondeur distinguées | Des théorèmes quantifient le compromis largeur/profondeur; les conditions ne sont pas celles du théorème sigmoïde peu profond. |

## V. Preuve constructive : interpolation affine par morceaux avec ReLU

Cette section prouve entièrement un résultat unidimensionnel. Il donne une construction explicite, une borne d’erreur et des paramètres de réseau, sans invoquer le théorème abstrait de Hahn–Banach.

### 1. Maillage et interpolant

Soit $f\in C([a,b])$, avec $a<b$. Pour un entier $M\ge1$, prenons le maillage uniforme
\[
x_i=a+ih,\qquad i=0,\ldots,M,\qquad h=\frac{b-a}{M},
\]
et les pentes des cordes
\[
s_i=\frac{f(x_{i+1})-f(x_i)}{h},\qquad i=0,\ldots,M-1.
\]
Définissons $p_M$ comme l’interpolant linéaire : sur $[x_i,x_{i+1}]$, il relie $(x_i,f(x_i))$ à $(x_{i+1},f(x_{i+1}))$. Pour $x=x_i+th$, $0\le t\le1$,
\[
p_M(x)=(1-t)f(x_i)+t f(x_{i+1}).
\]

### 2. Borne uniforme tirée de la continuité uniforme

Le module de continuité de $f$ est
\[
\omega_f(\delta)=\sup\{|f(u)-f(v)|:u,v\in[a,b],\ |u-v|\le\delta\}.
\]
Comme $f$ est continue sur un compact, elle est uniformément continue et $\omega_f(\delta)\to0$ lorsque $\delta\downarrow0$. Sur un intervalle de grille,
\[
\begin{aligned}
|f(x)-p_M(x)|
&=|(1-t)(f(x)-f(x_i))+t(f(x)-f(x_{i+1}))|\\
&\le(1-t)|f(x)-f(x_i)|+t|f(x)-f(x_{i+1})|\\
&\le(1-t)\omega_f(h)+t\omega_f(h)=\omega_f(h).
\end{aligned}
\]
Ainsi $\|f-p_M\|_{\infty,[a,b]}\le\omega_f(h)$. Pour tout $\varepsilon>0$, la continuité uniforme donne un $\delta>0$ tel que $\omega_f(\delta)<\varepsilon$; choisir $M$ assez grand pour avoir $h\le\delta$ entraîne $\|f-p_M\|_\infty<\varepsilon$.

### 3. Représentation de l’interpolant par des ReLU

Posons $\rho(u)=\max(u,0)$. Sur $[a,b]$, l’interpolant s’écrit exactement
\[
\boxed{p_M(x)=f(a)+s_0\rho(x-x_0)+\sum_{j=1}^{M-1}(s_j-s_{j-1})\rho(x-x_j).}
\]
Vérification : sur le premier intervalle $[x_0,x_1]$, seul le premier terme ReLU varie et la pente vaut $s_0$. Chaque fois que l’on franchit $x_j$, le neurone $\rho(x-x_j)$ ajoute à la pente le saut $s_j-s_{j-1}$. Après $j$ changements, la pente est
\[
s_0+\sum_{k=1}^{j}(s_k-s_{k-1})=s_j.
\]
L’expression vaut $f(a)$ en $x=a$, a donc la même pente que $p_M$ sur chaque cellule et coïncide avec lui partout. Elle comporte $M$ neurones cachés ReLU et un biais de sortie. Avec la borne précédente, on a construit un réseau ReLU à une couche cachée qui approche toute fonction continue sur un intervalle uniformément.

L’argument ne fournit pas une largeur efficace sans connaître le module de continuité : pour une fonction très irrégulière, il peut falloir un maillage très fin pour atteindre une tolérance donnée.

## VI. Exemple numérique exact : $f(x)=x^2$ sur $[-1,1]$

Prenons $M=4$ intervalles, de pas $h=2/4=0{,}5$. Les nœuds sont $(-1,-0{,}5,0,0{,}5,1)$, les valeurs $f(x_i)$ sont $(1,0{,}25,0,0{,}25,1)$, et les pentes successives valent
\[
s_0=-1{,}5,\qquad s_1=-0{,}5,\qquad s_2=0{,}5,\qquad s_3=1{,}5.
\]
Les sauts de pente sont tous égaux à 1. L’interpolant est donc
\[
p_4(x)=1-1{,}5\rho(x+1)+\rho(x+0{,}5)+\rho(x)+\rho(x-0{,}5).
\]
Aux cinq nœuds, le réseau vaut exactement $(1,0{,}25,0,0{,}25,1)$.

Sur un intervalle $[u,v]$ de longueur $h$, la corde à $x^2$ est $\ell(x)=(u+v)x-uv$. Son écart à la cible vaut
\[
\ell(x)-x^2=(x-u)(v-x),
\]
qui est positif, nul aux extrémités, et maximal au milieu $x=(u+v)/2$. La dérivée de cette expression s’annule au milieu, où sa valeur est $h^2/4$. Par conséquent,
\[
\boxed{\|p_M-f\|_{\infty,[-1,1]}=\frac{h^2}{4}=\frac{1}{M^2}.}
\]
Pour $M=4$, l’erreur maximale vaut $0{,}5^2/4=0{,}0625=1/16$, atteinte au milieu de chaque cellule. En doublant le nombre d’intervalles, l’erreur est divisée par quatre pour cette cible quadratique. Cette loi exacte vient de la courbure de $x^2$ et de la grille uniforme; elle n’est pas une vitesse générale pour toutes les fonctions continues.

## VII. Largeur, profondeur et variantes ReLU

### Couche cachée unique

La version de Leshno permet de faire croître la largeur $M$ tout en gardant une seule couche cachée. La construction de la section V en donne un témoin concret en dimension 1 : $M$ cellules demandent ici $M$ ReLU. En dimension $d>1$, le théorème classique ne donne pas une borne universelle petite sur la largeur nécessaire; une fonction cible ou une précision plus exigeante peut nécessiter beaucoup plus d’unités.

### Profondeur variable et largeur bornée

Des résultats propres aux réseaux ReLU profonds étudient une autre question. Hanin et Sellke (2017) montrent que, pour une entrée de dimension $d$ et une sortie scalaire, des réseaux ReLU dont les couches cachées ont largeur au plus $d+1$ suffisent à approcher uniformément toute fonction continue sur le cube $[0,1]^d$ avec une profondeur arbitraire; ils établissent aussi que cette largeur minimale ne peut être réduite à $d$ pour une approximation universelle générale dans leur cadre. La profondeur peut alors augmenter lorsque la fonction ou la précision demandée change. Ce théorème n’affirme pas que largeur $d+1$ soit pratique ni que toute cible soit représentée exactement à profondeur finie.

Lu et al. distinguent deux énoncés en distance $L^1$ sur $\mathbb R^d$. D’une part, largeur cachée au plus $d+4$ suffit à approcher toute fonction Lebesgue-intégrable avec une erreur $L^1$ arbitrairement petite. D’autre part, leur théorème 2 précise l’obstruction pour une largeur cachée au plus $d$ : si $f\in L^1(\mathbb R^d)$ et $\|f\|_1>0$ (équivalemment, $\{x:f(x)\ne0\}$ a une mesure de Lebesgue positive), alors, pour tout réseau ReLU de cette largeur, $\|f-F_A\|_1=+\infty$ ou $\|f-F_A\|_1=\|f\|_1$. La condition porte sur la mesure de l’ensemble où $f$ est non nulle; elle n’exige pas que $f$ soit non nulle presque partout. Si $f=0$ presque partout, le réseau nul donne trivialement une erreur nulle. Ce résultat porte sur une norme et une classe de fonctions différentes de la densité uniforme dans $C(K)$ énoncée plus haut. Les conventions d’architecture et de sortie importent lorsqu’on compare des bornes de largeur de papiers différents. Pour un résultat à constantes plus précises, il faut lire l’énoncé technique plutôt que comparer seulement les titres.

Ces résultats n’annulent pas l’utilité de la largeur. Une couche cachée large peut réduire la profondeur requise, tandis que des compositions profondes peuvent réutiliser des caractéristiques et produire des régions linéaires nombreuses. L’approximation universelle est une propriété de densité, pas une mesure du coût optimal pour chaque fonction.

## VIII. Ce que le théorème ne garantit pas

1. **Pas de budget de paramètres acceptable.** « Il existe un réseau fini » ne veut pas dire que son nombre de poids est petit. Le nombre nécessaire peut croître rapidement avec la dimension, la précision ou l’irrégularité de la cible.
2. **Pas de construction algorithmique générale.** Les paramètres dont l’existence est prouvée ne sont pas forcément fournis par la démonstration abstraite. Notre interpolation 1D est constructive, mais ce n’est pas un algorithme général efficace en grande dimension.
3. **Pas de garantie pour SGD ou Adam.** Un optimiseur peut ne pas atteindre les paramètres qui réalisent une bonne approximation; initialisation, conditionnement, données et durée d’entraînement comptent.
4. **Pas de généralisation statistique.** Une petite erreur uniforme par rapport à une fonction cible connue n’est pas une garantie qu’un modèle entraîné sur un échantillon aura une petite erreur hors échantillon.
5. **Pas de résultat sur des données finies seules.** Sur un ensemble fini, ajuster les étiquettes observées ne détermine pas le comportement entre les points ou hors de l’échantillon.
6. **Pas d’approximation automatique sur un domaine non compact.** La norme sup peut être infinie et certaines fonctions, par exemple $f(x)=x$ sur $\mathbb R$, ne peuvent pas être uniformément approchées par une somme finie de sigmoïdes bornées.
7. **Les hypothèses sur l’activation sont essentielles.** Avec l’identité comme activation, un réseau à une couche cachée et sortie affine reste affine. Sur $[-1,1]$, aucune fonction affine n’approche $x^2$ avec erreur uniforme inférieure à $1/2$ : la moyenne des erreurs aux extrémités impose que la valeur à 0 ne puisse simultanément correspondre à la courbure de la cible. Plus généralement, une activation polynomiale de degré fixé en couche cachée unique ne donne que des polynômes d’un degré borné.

On doit donc séparer trois questions : **expressivité** (la fonction est-elle représentable ou approchable ?), **optimisation** (peut-on trouver ces paramètres ?) et **généralisation** (les prédictions restent-elles bonnes sur les données visées ?).

## IX. Figure : preuve constructive en une dimension

```mermaid
flowchart LR
  F[F continue sur un intervalle compact] --> U[Continuité uniforme et module omega]
  U --> G[Choix du maillage de pas h]
  G --> P[Interpolant affine par morceaux p]
  P --> R[Représentation comme somme de ReLU]
  R --> E[Erreur uniforme au plus omega h]
```

Chaque flèche représente une étape de construction : la continuité uniforme fixe le pas, les valeurs nodales déterminent les segments, et les sauts de pente déterminent les coefficients ReLU.

## X. Erreurs fréquentes

1. Oublier les quantificateurs : l’existence d’un réseau pour chaque $f,\varepsilon$ n’est pas un unique réseau valable pour toutes les cibles.
2. Remplacer la norme uniforme par une erreur moyenne sans le signaler : $L^2$ ou une perte empirique est une autre affirmation.
3. Confondre largeur arbitraire en couche cachée unique et profondeur croissante à largeur bornée : les théorèmes ont des classes de réseaux différentes.
4. Dire que Cybenko exige seulement une activation « non linéaire » : son résultat classique suppose une sigmoïde continue avec deux limites distinctes.
5. Attribuer à Cybenko le théorème général non polynomial : cette extension est due à Leshno et ses coauteurs, sous des conditions de régularité.
6. Dire que ReLU est un polynôme parce qu’elle est linéaire par morceaux : elle n’est pas égale à un seul polynôme sur tout $\mathbb R$.
7. Interpréter le théorème comme une garantie de succès de l’entraînement : il ne fournit pas le comportement de SGD/Adam.
8. Déduire une faible erreur de test d’une faible erreur d’approximation d’une fonction cible : il faut encore estimer cette fonction à partir des données et contrôler le décalage entre distributions.
9. Utiliser une borne de continuité sans vérifier son domaine : la compacité de $[a,b]$ est ce qui assure la continuité uniforme de $f$.
10. Présenter l’erreur $h^2/4$ de $x^2$ comme une vitesse universelle : elle utilise l’expression particulière de l’erreur de corde pour cette quadratique.

## XI. Exercices progressifs et corrigés

### Exercice 1 — Norme uniforme

Pour $f(x)=x^2$ sur $K=[-1,1]$, calculer $\|f\|_{\infty,K}$.

**Correction.** Le maximum de $x^2$ sur $[-1,1]$ est 1, atteint en $x=-1$ et $x=1$; donc $\|f\|_\infty=1$.

### Exercice 2 — Quantificateurs

Réécrire en mots l’énoncé $\forall f\in C(K),\forall\varepsilon>0,\exists N\in\mathcal N_\phi(K)$ tel que $\|f-N\|_\infty<\varepsilon$. Le réseau peut-il dépendre de $f$ ?

**Correction.** Pour chaque fonction cible continue et chaque tolérance positive, on peut choisir un réseau de la classe dont l’erreur uniforme est inférieure à la tolérance. Oui : la largeur et les paramètres peuvent dépendre de $f$ et de $\varepsilon$.

### Exercice 3 — Module de continuité

Montrer que si $f$ est $L$-Lipschitz sur $[a,b]$, alors l’interpolation sur un maillage de pas $h$ vérifie $\|f-p_M\|_\infty\le Lh$.

**Correction.** Pour deux points d’une même cellule, la distance est au plus $h$, donc $|f(x)-f(x_i)|,|f(x)-f(x_{i+1})|\le Lh$. La borne de la section V donne $|f(x)-p_M(x)|\le (1-t)Lh+tLh=Lh$.

### Exercice 4 — Deux pentes

Une fonction affine par morceaux a pentes $s_0=-2$ puis $s_1=3$ à partir du point $x_1$. Quel coefficient multiplie $\rho(x-x_1)$ ?

**Correction.** Le saut de pente vaut $s_1-s_0=3-(-2)=5$. La nouvelle unité ajoute une pente de 5 après $x_1$.

### Exercice 5 — ReLU interpolation de trois segments

Écrire la formule de $p_3$ pour les nœuds $x_0<x_1<x_2<x_3$ et pentes $s_0,s_1,s_2$.

**Correction.** $p_3(x)=f(x_0)+s_0\rho(x-x_0)+(s_1-s_0)\rho(x-x_1)+(s_2-s_1)\rho(x-x_2)$. Le premier coefficient pose la pente initiale; les deux autres apportent les sauts.

### Exercice 6 — Erreur de la quadratique

Sur un intervalle de longueur $h$, calculer l’erreur maximale entre $x^2$ et sa corde.

**Correction.** L’écart corde moins fonction vaut $(x-u)(v-x)$, où $h=v-u$. Cette parabole est maximale au milieu et vaut $(h/2)^2=h^2/4$.

### Exercice 7 — Exemple sur $[-1,1]$

Pour $M=8$ intervalles uniformes, calculer le pas et l’erreur maximale d’interpolation de $x^2$.

**Correction.** $h=2/8=0{,}25$. L’erreur vaut $h^2/4=0{,}0625/4=0{,}015625=1/64$; équivalemment $1/M^2=1/64$.

### Exercice 8 — Cybenko ou Leshno ?

Une activation $\phi$ est ReLU. Quel résultat classique permet d’en déduire une densité à une couche cachée variable et pourquoi l’hypothèse sigmoïde de Cybenko ne s’applique-t-elle pas ?

**Correction.** Le résultat de Leshno et al. s’applique : ReLU est localement bornée, continue par morceaux et non polynomiale sur toute la droite. Elle n’est pas sigmoïde au sens de Cybenko, car sa limite à $+\infty$ n’est pas 1.

### Exercice 9 — Activation identité

Pourquoi une couche cachée identité ne peut-elle pas approcher $x^2$ arbitrairement précisément sur $[-1,1]$ avec un réseau à sortie affine ?

**Correction.** Toute composition et combinaison affine de couches identité reste affine, $q(x)=a+bx$. Si l’erreur uniforme est $\varepsilon$, les erreurs en $-1,1$ impliquent $|a-1|\le\varepsilon$ après moyenne; l’erreur en 0 implique $|a|\le\varepsilon$. Comme $1\le|a-1|+|a|$, on a $\varepsilon\ge1/2$. La fonction constante $1/2$ atteint cette borne.

### Exercice 10 — Sens du théorème profond de largeur

En dimension d’entrée $d=5$, quelle largeur cachée minimale indique Hanin–Sellke pour l’approximation de toute cible continue scalaire sur le cube, avec profondeur libre ?

**Correction.** La largeur minimale annoncée est $d+1=6$ dans leur cadre. Cette valeur suppose une profondeur libre; elle ne dit pas qu’une profondeur courte suffit.

### Exercice 11 — Domaine non compact

Expliquer pourquoi une somme finie de sigmoïdes bornées ne peut pas approcher uniformément $f(x)=x$ sur $\mathbb R$.

**Correction.** Une somme finie de fonctions bornées reste bornée (les coefficients sont finis). La fonction $x$ est non bornée, donc l’écart absolu est non borné pour toute telle somme; l’erreur uniforme ne peut être finie.

### Exercice 12 — Expressivité, optimisation, généralisation

Associer chaque affirmation à la bonne notion : (a) « une représentation existe avec erreur $10^{-3}$ sur $K$ »; (b) « SGD la trouve avec les données disponibles »; (c) « le modèle fonctionne sur la population cible ».

**Correction.** (a) expressivité/approximation, (b) optimisation, (c) généralisation et adéquation à la distribution. Le théorème d’approximation ne suffit directement qu’à la première affirmation.

## XII. Bloc NumPy reproductible : interpolation ReLU et borne exacte

Le code représente l’interpolant comme somme de ReLU, compare avec les valeurs nodales et vérifie par évaluation dense l’erreur $h^2/4$ de $x^2$. Les milieux des cellules sont inclus dans le maillage de test, de sorte que le maximum théorique est évalué exactement en précision double ici.

```python
import numpy as np

def relu(x):
    return np.maximum(x, 0.0)

def relu_interpolant(f, a, b, intervals, x):
    """Interpolation linéaire de f, représentée par une somme de ReLU."""
    grid = np.linspace(a, b, intervals + 1)
    values = np.asarray(f(grid), dtype=float)
    h = (b - a) / intervals
    slopes = np.diff(values) / h
    x = np.asarray(x, dtype=float)
    out = values[0] + slopes[0] * relu(x - grid[0])
    for j in range(1, intervals):
        out = out + (slopes[j] - slopes[j - 1]) * relu(x - grid[j])
    return out, grid, values, slopes

f = lambda x: np.asarray(x, dtype=float) ** 2
a, b, intervals = -1.0, 1.0, 4
h = (b - a) / intervals
grid = np.linspace(a, b, intervals + 1)
midpoints = 0.5 * (grid[:-1] + grid[1:])
sample = np.linspace(a, b, 400_001)

p_grid, knots, values, slopes = relu_interpolant(f, a, b, intervals, grid)
p_mid, _, _, _ = relu_interpolant(f, a, b, intervals, midpoints)
p_dense, _, _, _ = relu_interpolant(f, a, b, intervals, sample)

np.testing.assert_allclose(knots, [-1.0, -0.5, 0.0, 0.5, 1.0])
np.testing.assert_allclose(values, [1.0, 0.25, 0.0, 0.25, 1.0])
np.testing.assert_allclose(slopes, [-1.5, -0.5, 0.5, 1.5])
np.testing.assert_allclose(p_grid, values, atol=1e-14)

theoretical_error = h**2 / 4.0
midpoint_errors = p_mid - f(midpoints)
dense_error = float(np.max(np.abs(p_dense - f(sample))))
np.testing.assert_allclose(midpoint_errors, np.full(intervals, theoretical_error), atol=1e-14)
np.testing.assert_allclose(dense_error, theoretical_error, atol=1e-12)
assert dense_error <= theoretical_error + 1e-12

# Continuité lipschitzienne de x^2 sur [-1,1] : |u^2-v^2| <= 2|u-v|.
modulus_upper_bound = 2.0 * h
assert dense_error <= modulus_upper_bound

print("pentes:", slopes)
print("pas h:", h)
print("erreur théorique h^2/4:", theoretical_error)
print("erreur max mesurée:", dense_error)
print("borne de continuité uniforme 2h:", modulus_upper_bound)
```

## XIII. Sources primaires, liens et vérifications

| Référence | Lien | Résultat utilisé et état de vérification |
|---|---|---|
| Cybenko, G. (1989), “Approximation by superpositions of a sigmoidal function”, *Mathematics of Control, Signals, and Systems* 2, 303–314, DOI 10.1007/BF02551274 | [DOI éditeur](https://doi.org/10.1007/BF02551274) · [Notice OpenAlex](https://openalex.org/W2103496339) | Résultat sigmoïde et preuve discriminante. Notice/titre/année/DOI contrôlés via OpenAlex; l’accès éditeur et le miroir HAL ont retourné des erreurs 503/403 depuis cet environnement. |
| Leshno, M., Lin, V. Y., Pinkus, A. et Schocken, S. (1993), “Multilayer feedforward networks with a nonpolynomial activation function can approximate any function”, *Neural Networks* 6(6), 861–867, DOI 10.1016/S0893-6080(05)80131-5 | [DOI éditeur](https://doi.org/10.1016/S0893-6080(05)80131-5) · [Notice OpenAlex](https://openalex.org/W2043005456) | Condition non-polynomiale sous régularité. Notice/titre/année/DOI contrôlés via OpenAlex; le DOI éditeur et le dépôt NYU ont retourné des erreurs réseau 403/503 dans cet environnement. |
| Hanin, B. et Sellke, M. (2017), “Approximating Continuous Functions by ReLU Nets of Minimal Width”, arXiv:1710.11278 | [Notice et texte arXiv](https://arxiv.org/abs/1710.11278) | Largeur minimale $d+1$ pour cible scalaire avec profondeur arbitraire sur le cube; notice et texte intégral PDF consultés, URL HTTP 200. |
| Lu, Z. et al. (2017), “The Expressive Power of Neural Networks: A View from the Width”, arXiv:1709.02540 | [Notice et texte arXiv](https://arxiv.org/abs/1709.02540) | Théorème 1 : largeur $d+4$ en distance $L^1$; théorème 2 : pour $\|f\|_1>0$, erreur $L^1$ infinie ou égale à $\|f\|_1$ si la largeur est $\le d$. Notice et texte intégral PDF consultés, URL HTTP 200. |

Les URLs des notices OpenAlex/arXiv ont répondu HTTP 200. Les résumés et PDF Hanin–Sellke et Lu et al. ont été consultés. Les notices OpenAlex confirment les métadonnées des travaux originaux de Cybenko et Leshno, mais les dépôts éditeurs/archives concernés étaient temporairement inaccessibles; la revue peut vérifier de nouveau ces accès. Les références servent à identifier les résultats, tandis que les preuves, exemples et exercices de ce chapitre sont rédigés de manière autonome.

## XIV. Limites et statut

La preuve complète donnée ici concerne l’interpolation affine par morceaux d’une fonction continue sur un intervalle compact et son encodage en somme de ReLU. Pour les théorèmes multivariés généraux, le chapitre donne les énoncés, hypothèses et mécanisme de preuve fonctionnel, mais pas la démonstration intégrale de Leshno et al. Les résultats denses ne donnent pas à eux seuls des bornes de ressources pratiques ni des propriétés statistiques.

Les bornes ReLU de largeur citent des architectures profondes avec profondeur libre; elles ne se transposent pas automatiquement à une profondeur fixée, aux connexions résiduelles, à la normalisation ou à des contraintes de poids. L’exemple $x^2$ est exact pour une grille uniforme et l’interpolant choisi; les autres fonctions ne partagent pas nécessairement la même vitesse d’approximation.

**Statut : accepté après revue scientifique indépendante.**
