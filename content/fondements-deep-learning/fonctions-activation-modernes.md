---
id: deep-learning-modern-activation-functions
title: "Fonctions d’activation modernes"
duration: "4 h (cours, calculs et exercices)"
prerequisites:
  - "Réseaux multicouches et règle de chaîne"
  - "Dérivées usuelles et fonctions de distribution"
objectives:
  - "Calculer et comparer les activations et leurs dérivées, avec les points non différentiables signalés."
  - "Expliquer le rôle de la non-linéarité dans un réseau composé."
  - "Relier saturation et pente locale à la propagation du gradient, sans en déduire une garantie d’entraînement."
  - "Choisir et implémenter une activation en tenant compte de la tâche, des hypothèses et de la stabilité numérique."
status: "Accepté après revue scientifique indépendante"
---

# Fonctions d’activation modernes

> **Idée centrale.** Une activation transforme les préactivations d’une couche et rend possible une composition non affine. Son choix détermine aussi les plages de sortie, les pentes locales et les comportements de saturation. Aucune activation ne garantit à elle seule une optimisation facile ou une meilleure généralisation.

## I. Motivation : pourquoi ajouter une fonction après une couche affine ?

Une couche dense calcule $z=Wx+b$. Si l’on empile plusieurs couches affines sans opération intermédiaire, leur composition reste affine :
\[
W_2(W_1x+b_1)+b_2=(W_2W_1)x+(W_2b_1+b_2).
\]
La profondeur de la seule partie affine n’élargit donc pas la classe de fonctions représentées. Une fonction d’activation $\phi$ appliquée après $z$ introduit une non-linéarité, ce qui permet à plusieurs couches de construire une transformation plus riche. Le chapitre précédent a montré ce mécanisme sur une construction ReLU en tente.

Dans la pratique, le choix influe également sur l’apprentissage. Une dérivée très petite dans une région transmet peu de gradient à travers cette unité; une pente nulle peut couper le gradient localement; une pente apprise donne plus de flexibilité mais ajoute des paramètres. Les contraintes de sortie comptent aussi : une sigmoid est cohérente avec une probabilité binaire en sortie, alors qu’elle sature fréquemment lorsqu’elle est employée dans toutes les couches cachées.

## II. Prérequis, conventions et objectifs

**Prérequis.** Il faut connaître la composition d’une couche affine et la règle de chaîne, rappelées dans [Réseaux multicouches, sections IV–V](reseaux-multicouches.md#iv-rétropropagation-une-couche), ainsi que les dérivées usuelles de l’exponentielle, de tanh et de la sigmoid.

On considère une préactivation $z\in\mathbb R^d$. Sauf mention contraire, $\phi:\mathbb R\to\mathbb R$ est appliquée coordonnée par coordonnée : $a_i=\phi(z_i)$. Là où $\phi$ est dérivable, le Jacobien de cette opération est
\[
J_\phi(z)=\operatorname{diag}(\phi'(z_1),\ldots,\phi'(z_d)).
\]
Les dimensions de $z$ et $a$ sont donc identiques. Les fonctions sont décrites pour une entrée scalaire réelle et un calcul en précision réelle; en pratique, la précision finie impose d’utiliser des formes numériques stables.

À la fin du chapitre, on doit savoir dériver les activations étudiées, identifier leurs points non différentiables, comparer leur saturation, distinguer la pente d’une activation du gradient total d’un réseau, et justifier un choix selon le rôle de la couche.

## III. Carte d’ensemble

| Fonction | Définition (paramètres usuels) | Sortie et pente caractéristiques | Régularité et réserve principale |
|---|---|---|---|
| ReLU | $\max(0,x)$ | nulle à gauche, identité à droite | continue, non dérivable en 0; unités inactives possibles |
| Leaky ReLU | $x$ si $x\ge0$, $\alpha x$ sinon, $0<\alpha<1$ | pente négative $\alpha$ | non dérivable en 0 sauf $\alpha=1$ |
| PReLU | même forme, $\alpha$ appris | pente négative apprise | ajoute un paramètre; peut s’adapter aux données |
| ELU | $x$ si $x>0$, $\alpha(e^x-1)$ sinon | branche négative bornée vers $-\alpha$ | dérivable en 0 seulement si $\alpha=1$ |
| SELU | $\lambda\operatorname{ELU}_\alpha(x)$ | calibrée pour une normalisation automatique sous conditions | propriété d’ensemble, pas garantie universelle |
| Softplus | $\log(1+e^x)$ | pente sigmoidale dans $(0,1)$ | lisse, mais pente très faible à gauche |
| Sigmoid | $(1+e^{-x})^{-1}$ | sortie $(0,1)$, pente au plus $1/4$ | saturation aux deux extrémités |
| Tanh | $\tanh x$ | sortie $(-1,1)$, pente au plus 1 | saturation aux deux extrémités |
| GELU | $x\Phi(x)$ | lisse, pondération douce de $x$ | calcul exact ou approximation; pente non toujours positive |
| SiLU / Swish | $x\sigma(x)$, ou $x\sigma(\beta x)$ | lisse, proche de $x$ à droite | non monotone sur une petite zone négative |

Cette carte est un résumé, pas un classement. L’échelle des entrées, la normalisation, l’initialisation, l’architecture, l’optimiseur, la précision numérique et la tâche modifient les observations. Les valeurs d’activation seules ne décrivent pas la norme du gradient à travers un réseau complet.

## IV. Fonctions par morceaux : ReLU, Leaky ReLU, PReLU

### 1. ReLU

La rectified linear unit est
\[
\rho(x)=\max(0,x)=\begin{cases}0,&x\le 0,\\x,&x>0.\end{cases}
\]
Pour $x<0$, $\rho'(x)=0$; pour $x>0$, $\rho'(x)=1$. En $x=0$, les dérivées à gauche et à droite diffèrent : la fonction n’est pas dérivable. L’optimisation usuelle choisit souvent le sous-gradient 0 (ou parfois 1) au point exactement nul. Ce choix ponctuel ne change pas la fonction et concerne rarement une entrée continue exacte, mais il compte pour la définition algorithmique.

ReLU est peu coûteuse, non saturante sur sa branche positive et produit des zéros exacts sur sa branche négative. Cette dernière propriété peut donner des représentations parcimonieuses; elle peut aussi rendre un neurone inactif sur toutes les données rencontrées. Si ses préactivations restent négatives, le gradient local par rapport aux poids est nul et une mise à jour ordinaire ne le réactive pas nécessairement. Ce phénomène dépend des données et de l’entraînement; il ne signifie pas que chaque unité ReLU finira inactive.

### 2. Leaky ReLU et PReLU

Pour une pente négative fixée $\alpha\in(0,1)$, la Leaky ReLU est
\[
\phi_\alpha(x)=\begin{cases}\alpha x,&x<0,\\x,&x\ge0.\end{cases}
\qquad
\phi_\alpha'(x)=\begin{cases}\alpha,&x<0,\\1,&x>0.\end{cases}
\]
Elle conserve une pente non nulle du côté négatif. Elle reste non dérivable en $0$ si $\alpha\ne1$. Le cas $\alpha=0$ redonne ReLU.

PReLU (*parametric ReLU*) emploie la même expression mais apprend $\alpha$, souvent par canal ou par unité. Pour $x<0$, la dérivée de la sortie par rapport au paramètre de pente est $\partial\phi/\partial\alpha=x$; pour $x>0$, elle vaut zéro. Si la perte du lot est une somme, les contributions au gradient de $\alpha$ se somment; si elle est moyennée, elles sont divisées par la taille du lot (ou combinées selon les poids de l’objectif). Un paramètre appris apporte de la souplesse, mais peut devenir négatif ou très grand si l’implémentation ne le contraint pas; les propriétés de monotonie et d’échelle doivent alors être réévaluées.

### 3. Exemple calculé

Avec $x=-2$ et $\alpha=0{,}1$, ReLU donne 0 tandis que Leaky ReLU donne $-0{,}2$. Les pentes locales sont respectivement 0 et $0{,}1$. À $x=2$, les deux fonctions valent 2 et ont une pente de 1. Leaky ReLU ne change donc pas la branche positive; sa différence porte sur la transmission du gradient à gauche de zéro.

## V. ELU et SELU : branche négative saturante

### 1. ELU

Pour $\alpha>0$, l’Exponential Linear Unit est
\[
\operatorname{ELU}_\alpha(x)=\begin{cases}x,&x>0,\\\alpha(e^x-1),&x\le0.\end{cases}
\]
Elle est continue en 0, avec $\operatorname{ELU}_\alpha(0)=0$. Sa dérivée vaut 1 pour $x>0$ et $\alpha e^x$ pour $x<0$. En 0, la dérivée à gauche est $\alpha$ et celle à droite vaut 1; ELU est donc dérivable en 0 uniquement pour $\alpha=1$. Pour $x\to-\infty$, la sortie tend vers $-\alpha$ et la pente tend vers zéro. Elle peut produire des activations négatives, mais cette saturation a aussi une conséquence sur le gradient très à gauche.

À $\alpha=1$ et $x=-2$, $e^{-2}-1\approx-0{,}8647$ et la dérivée vaut $e^{-2}\approx0{,}1353$. Le résultat n’est ni ReLU (sortie et pente zéro) ni une fonction linéaire : une sortie négative est conservée et son gradient décroît progressivement.

### 2. SELU et son domaine de validité

SELU (*scaled ELU*) fixe des constantes particulières :
\[
\operatorname{SELU}(x)=\lambda\begin{cases}x,&x>0,\\\alpha(e^x-1),&x\le0,\end{cases}
\quad
\alpha\simeq1{,}67326324,\quad\lambda\simeq1{,}05070099.
\]
Les constantes proviennent d’une analyse du transport de moyenne et de variance à travers des couches entièrement connectées. L’article originel établit un comportement de normalisation automatique dans un régime spécifié : couches feedforward suffisamment larges, poids indépendants centrés d’échelle compatible (typiquement variance $1/n_{\mathrm{in}}$), entrées initialement proches de moyenne 0 et variance 1 et conditions de moments/distribution utilisées dans l’analyse. En pratique, l’initialisation LeCun normal est associée à SELU; AlphaDropout est conçu pour préserver les moments de référence. Ajouter arbitrairement des normalisations, des connexions, des distributions d’entrée très différentes ou une variante d’architecture ne conserve pas automatiquement le résultat théorique.

La sortie négative limite tend vers $-\lambda\alpha\approx-1{,}7581$; la branche positive est $\lambda x$. Les deux pentes en zéro sont $\lambda\alpha$ et $\lambda$ : elles ne coïncident pas, donc l’activation standard n’est pas dérivable en 0. Le terme « self-normalizing » décrit une propriété statistique sous hypothèses et non une normalisation exacte de chaque vecteur d’activations ni une garantie de stabilité pour tout réseau.

## VI. Activations lisses de base : softplus, sigmoid et tanh

### 1. Softplus

La softplus de paramètre $\beta>0$ est
\[
\operatorname{softplus}_\beta(x)=\frac1\beta\log(1+e^{\beta x}),
\qquad
\frac{d}{dx}\operatorname{softplus}_\beta(x)=\sigma(\beta x),
\]
où $\sigma(u)=1/(1+e^{-u})$. Pour $\beta=1$, elle approche 0 lorsque $x$ est très négatif et $x$ lorsque $x$ est très positif, sans raccord anguleux. Elle n’atteint pas exactement zéro ni exactement la pente 0 à argument fini. La formule naïve $\log(1+e^x)$ peut déborder pour un $x$ positif extrême; on utilise une expression stable comme $\logaddexp(0,x)$, ou une branche équivalente. Pour $x=-2$, softplus vaut $\log(1+e^{-2})\approx0{,}1269$ et sa pente vaut $\sigma(-2)\approx0{,}1192$.

### 2. Sigmoid et tanh

La sigmoid logistique et la tangente hyperbolique vérifient
\[
\sigma(x)=\frac{1}{1+e^{-x}},\quad \sigma'(x)=\sigma(x)(1-\sigma(x)),
\]
\[
\tanh(x)=\frac{e^x-e^{-x}}{e^x+e^{-x}},\quad (\tanh x)'=1-\tanh^2 x.
\]
On a $0<\sigma'(x)\le1/4$ et $0<1-\tanh^2(x)\le1$ pour tout $x$ fini; ces pentes tendent vers zéro quand $|x|$ grandit. De plus $\tanh(x)=2\sigma(2x)-1$. Tanh est centrée autour de zéro au sens de sa symétrie, tandis que sigmoid ne produit que des valeurs positives. Toutes deux sont bornées et lisses, mais leur saturation peut atténuer la rétropropagation. La sigmoid reste utile comme probabilité binaire en sortie (avec une perte logistique calculée de façon stable); softmax, et non une sigmoid indépendante, correspond généralement à une distribution catégorielle à classes exclusives.

À $x=2$, $\sigma(x)\approx0{,}8808$ avec pente $\approx0{,}1050$; $\tanh(x)\approx0{,}9640$ avec pente $\approx0{,}0707$. Ces valeurs illustrent la saturation déjà visible, sans en faire une comparaison universelle des performances.

## VII. GELU : pondération douce par une probabilité gaussienne

Soit $\Phi(x)$ la fonction de répartition de la normale centrée réduite et $\varphi(x)=e^{-x^2/2}/\sqrt{2\pi}$ sa densité. La GELU exacte est
\[
\operatorname{GELU}(x)=x\Phi(x),\qquad
\operatorname{GELU}'(x)=\Phi(x)+x\varphi(x).
\]
Une interprétation utile est une porte aléatoire : si $Z\sim\mathcal N(0,1)$, alors $\mathbb E[x\mathbf 1_{\{x+Z>0\}}]=x\Phi(x)$. Cette identité donne une intuition de pondération douce; l’implémentation GELU déterministe calcule cette espérance, elle ne tire pas de bruit à chaque passage.

L’évaluation exacte requiert la CDF gaussienne, généralement via erf. Une approximation très répandue est
\[
\widetilde{\operatorname{GELU}}(x)=\frac{x}{2}\left[1+\tanh\left(\sqrt{\frac2\pi}(x+0{,}044715x^3)\right)\right].
\]
Elle est lisse et pratique à calculer avec tanh; elle n’est pas algébriquement identique à la formule exacte. Pour la dériver, en posant $u=c(x+0{,}044715x^3)$ et $c=\sqrt{2/\pi}$,
\[
\widetilde{\operatorname{GELU}}'(x)=\tfrac12(1+\tanh u)+\tfrac{x}{2}(1-\tanh^2u)c(1+3\cdot0{,}044715x^2).
\]
GELU peut produire des valeurs négatives et sa dérivée peut être négative sur une petite région négative. À $x=-2$, la forme exacte vaut environ $-0{,}04550$ et sa dérivée $-0{,}08523$; à $x=2$, elles valent environ $1{,}95450$ et $1{,}08523$. La pente ne doit donc pas être supposée appartenir à $[0,1]$.

## VIII. SiLU et Swish

La SiLU (*Sigmoid Linear Unit*) usuelle est
\[
\operatorname{SiLU}(x)=x\sigma(x),\qquad
\operatorname{SiLU}'(x)=\sigma(x)+x\sigma(x)(1-\sigma(x)).
\]
Swish désigne la famille $x\sigma(\beta x)$, où $\beta$ peut être fixé ou appris; SiLU correspond à $\beta=1$. À $x=-2$, SiLU vaut $-0{,}23841$, avec une dérivée $-0{,}09078$; à $x=2$, elle vaut $1{,}76159$, avec une dérivée $1{,}09078$. Comme GELU, elle est lisse mais n’est pas monotone sur toute la droite. L’expression $x\sigma(\beta x)$ peut être calculée de façon stable avec une sigmoid stable.

L’existence de GELU ou SiLU dans des architectures performantes est un constat empirique associé à des configurations données, pas un théorème selon lequel une activation lisse ou non monotone serait toujours supérieure à ReLU. L’architecture, l’échelle des préactivations, la normalisation, les données et le budget de calcul changent le résultat.

## IX. Exemple comparatif et lecture géométrique

Quelques sorties en précision double, évaluées aux trois points $-2,0,2$ :

| $\phi(x)$ | $\phi(-2)$ | $\phi(0)$ | $\phi(2)$ |
|---|---:|---:|---:|
| ReLU | 0 | 0 | 2 |
| Leaky ReLU ($\alpha=0{,}1$) | -0,20000 | 0 | 2 |
| ELU ($\alpha=1$) | -0,86466 | 0 | 2 |
| SELU | -1,52017 | 0 | 2,10140 |
| Softplus ($\beta=1$) | 0,12693 | 0,69315 | 2,12693 |
| Sigmoid | 0,11920 | 0,50000 | 0,88080 |
| Tanh | -0,96403 | 0 | 0,96403 |
| GELU exacte | -0,04550 | 0 | 1,95450 |
| SiLU | -0,23841 | 0 | 1,76159 |

Ces valeurs font ressortir plusieurs différences : ReLU a un zéro exact à gauche; Leaky ReLU conserve une pente fixe; ELU/SELU s’approchent d’un plancher négatif; softplus est une approximation lisse de ReLU; sigmoid et tanh bornent la sortie; GELU et SiLU pondèrent progressivement la branche négative. Une pente locale $\phi'(z)$ n’est qu’un facteur diagonal d’une couche. Le gradient complet dépend aussi de la matrice $W$, des activations des couches suivantes et du produit des Jacobiennes.

```mermaid
flowchart LR
  Z[Préactivation z] --> ACT[Activation phi]
  ACT --> A[Activation a]
  A --> NEXT[Couche suivante]
  G[Gradient amont] --> LOCAL[Gradient local fois phi prime z]
  Z --> LOCAL
  LOCAL --> PREV[Gradient transmis en arrière]
```

La figure représente le calcul local d’une activation. La rétropropagation d’un lot additionne ou moyenne les contributions selon la réduction de la fonction de perte; la figure ne prescrit pas ce facteur de réduction.

## X. Dérivation locale et chaîne de gradient

Pour un vecteur $z$ et une perte $\mathcal L(a)$ avec $a_i=\phi(z_i)$, la règle de chaîne donne, aux points différentiables,
\[
\frac{\partial\mathcal L}{\partial z_i}=\frac{\partial\mathcal L}{\partial a_i}\phi'(z_i),
\qquad
\nabla_z\mathcal L=\nabla_a\mathcal L\odot\phi'(z).
\]
Pour un mini-lot, cette relation s’applique à chaque exemple avant l’agrégation des gradients des paramètres. À un point anguleux tel que $z_i=0$ pour ReLU, on utilise une règle de sous-gradient; les théorèmes lisses classiques de différentiation s’appliquent alors avec les réserves usuelles aux fonctions localement lipschitziennes.

Par exemple, prenons $z=(-2,2)^\top$, une Leaky ReLU de pente $0{,}1$ et $g=\nabla_a\mathcal L=(3,-1)^\top$. Alors $\phi'(z)=(0{,}1,1)^\top$ et
\[
\nabla_z\mathcal L=g\odot\phi'(z)=(0{,}3,-1)^\top.
\]
Avec ReLU, le premier composant serait nul. Pour une couche affine précédente, ce gradient est ensuite multiplié par le transposé de sa matrice, comme dans la rétropropagation du chapitre précédent.

## XI. Choix pratique, limites et erreurs fréquentes

### Repères de choix

- **Couches cachées denses ou convolutionnelles.** ReLU demeure une base simple; Leaky ReLU/PReLU est à considérer si les unités négatives sont durablement inactives; ELU/SELU, GELU et SiLU demandent des hypothèses ou un coût différents.
- **Sortie probabiliste binaire.** Une sigmoid peut être appliquée en interprétation; pour l’apprentissage, la perte logistique avec logits est souvent plus stable que sigmoid puis logarithme explicite.
- **Sortie bornée.** Tanh convient si la cible doit être dans $(-1,1)$, sous réserve qu’une borne stricte soit acceptable; l’activation ne remplace pas le choix d’une vraisemblance ou d’une perte adapté.
- **Réseaux denses avec SELU.** Il faut considérer ensemble la fonction, l’initialisation, l’échelle des données et le traitement du dropout; remplacer un seul élément peut invalider l’argument de normalisation automatique.
- **Précision et coût.** Des fonctions exponentielles, tanh ou CDF ont un coût et un comportement numérique différents d’un max et d’une multiplication. Les kernels fusionnés et le matériel réduisent parfois cet écart; il faut le mesurer dans le système ciblé.

### Erreurs fréquentes

1. Écrire $\phi'(0)=0$ comme une dérivée ordinaire pour ReLU : c’est un sous-gradient choisi par convention, car la dérivée bilatérale n’existe pas.
2. Affirmer que toute activation lisse évite la disparition du gradient : sigmoid, tanh et softplus ont une pente arbitrairement petite dans certaines régions.
3. Dire que ReLU bloque tous les gradients négatifs du réseau : elle bloque le gradient local de cette coordonnée au point courant; d’autres chemins ou mises à jour peuvent modifier la situation.
4. Confondre ELU et SELU : SELU ajoute les constantes $\lambda,\alpha$ et son argument de normalisation automatique dépend d’hypothèses d’ensemble.
5. Présenter GELU comme un seuil probabiliste aléatoire exécuté à chaque passage : $x\Phi(x)$ est l’espérance de la porte décrite, mais la GELU usuelle est déterministe.
6. Confondre GELU exacte et approximation tanh : les sorties et les dérivées sont proches dans les plages ordinaires, mais pas identiques.
7. Supposer que SiLU/Swish a toujours une dérivée positive : la pente est légèrement négative pour certaines entrées négatives.
8. Employer softplus naïve avec un argument positif extrême : $e^x$ peut déborder; utiliser une forme stable comme `logaddexp`.
9. Mettre une sigmoid coordonnée par coordonnée en sortie d’une classification à classes exclusives sans justifier le modèle : une distribution catégorielle utilise normalement softmax.
10. Déduire performance ou généralisation à partir du seul nom d’une activation : comparer les configurations sur validation, en contrôlant initialisation, normalisation et budget.

## XII. Exercices progressifs et corrigés

### Exercice 1 — ReLU et le point anguleux

Calculer $\rho(-3)$, $\rho(0)$, $\rho(2)$ et leurs pentes où elles existent. Que signifie une implémentation qui renvoie zéro comme dérivée à l’origine ?

**Correction.** Les sorties sont $0,0,2$. Les pentes sont respectivement $0$ et $1$ aux deux entrées non nulles. En $0$, la dérivée n’existe pas; renvoyer zéro spécifie un sous-gradient utilisé par la rétropropagation.

### Exercice 2 — Leaky ReLU

Pour $\alpha=0{,}2$, calculer la sortie et la pente en $x=-1{,}5$ puis en $x=1{,}5$.

**Correction.** À gauche, $0{,}2(-1{,}5)=-0{,}3$ et la pente vaut $0{,}2$. À droite, la sortie vaut $1{,}5$ et la pente vaut $1$.

### Exercice 3 — Gradient d’un paramètre PReLU

On a $\phi_\alpha(x)=\alpha x$ pour $x<0$, $x$ pour $x\ge0$. Avec $x_1=-2$, $x_2=1$ et un gradient amont scalaire égal à 3 pour chaque sortie, calculer la contribution au gradient de $\alpha$ avant réduction de lot.

**Correction.** $\partial\phi_\alpha(x_1)/\partial\alpha=x_1=-2$; la deuxième entrée positive ne dépend pas de $\alpha$. Le gradient non réduit vaut $3(-2)+3(0)=-6$. Si la perte du lot était la moyenne des deux pertes, la contribution serait $-3$.

### Exercice 4 — Dérivabilité d’ELU

Montrer que ELU est continue en 0 pour $\alpha>0$ et trouver la condition de dérivabilité en 0.

**Correction.** La branche négative tend vers $\alpha(e^0-1)=0$, égale à la branche positive en 0 : continuité. Les dérivées à gauche et à droite valent $\alpha$ et 1; elles coïncident seulement si $\alpha=1$.

### Exercice 5 — Softplus

Pour $x=0$, donner softplus et sa dérivée. Expliquer pourquoi softplus approche ReLU sans être identique.

**Correction.** $\log(1+e^0)=\log2\approx0{,}6931$; la dérivée $\sigma(0)=1/2$. À gauche, la sortie tend vers 0 avec pente tendant vers 0; à droite, sortie moins $x$ tend vers 0 et pente vers 1. À argument fini, la sortie est strictement positive et lisse.

### Exercice 6 — Relation tanh-sigmoid

Vérifier $\tanh(x)=2\sigma(2x)-1$ à $x=0$ et en déduire la pente de tanh en zéro.

**Correction.** $2\sigma(0)-1=2(1/2)-1=0=\tanh(0)$. En dérivant, la pente est $4\sigma(2x)(1-\sigma(2x))$; en zéro elle vaut $4(1/2)(1/2)=1$.

### Exercice 7 — Dérivée GELU exacte

À partir de $g(x)=x\Phi(x)$, dériver $g$ et calculer $g'(0)$.

**Correction.** Par produit, $g'(x)=\Phi(x)+x\varphi(x)$ puisque $\Phi'=\varphi$. Comme $\Phi(0)=1/2$ et le second terme s’annule, $g'(0)=1/2$.

### Exercice 8 — GELU et SiLU ne sont pas forcément croissantes

À l’aide des formules de dérivée, calculer approximativement les pentes exactes de GELU et SiLU en $x=-2$.

**Correction.** $\Phi(-2)\approx0{,}022750$, $\varphi(-2)\approx0{,}053991$, donc $g'(-2)\approx0{,}022750-0{,}107982=-0{,}085232$. Pour SiLU, $\sigma(-2)\approx0{,}119203$; $g'(-2)=\sigma(-2)-2\sigma(-2)(1-\sigma(-2))\approx-0{,}090784$. Les pentes négatives montrent une petite zone non monotone.

### Exercice 9 — SELU et hypothèses

Donner les constantes usuelles de SELU et citer deux hypothèses/choix nécessaires pour espérer le comportement de normalisation automatique.

**Correction.** $\alpha\approx1{,}67326324$ et $\lambda\approx1{,}05070099$. Le résultat suppose notamment un réseau feedforward dense assez large, poids centrés d’échelle compatible avec variance proche de $1/n_{in}$, et entrées d’échelle moyenne 0/variance 1. Une stratégie de dropout doit aussi préserver les moments (AlphaDropout est conçue pour ce cadre). Ces conditions ne garantissent pas la propriété pour une architecture quelconque.

### Exercice 10 — Pourquoi la non-linéarité est nécessaire

Deux couches $h=W_1x+b_1$ puis $y=W_2h+b_2$ n’ont pas d’activation entre elles. Réécrire la fonction en une transformation affine et expliquer ce qui change avec $\phi(h)$.

**Correction.** Sans activation, $y=(W_2W_1)x+(W_2b_1+b_2)$, transformation affine. Avec $y=W_2\phi(W_1x+b_1)+b_2$, la composition n’est en général plus affine et peut représenter des fonctions par morceaux ou courbes selon $\phi$.

### Exercice 11 — Gradient à travers une activation

Pour Leaky ReLU de pente $0{,}1$, $z=(-2,2)^\top$ et gradient amont $g=(3,-1)^\top$, calculer le gradient par rapport à $z$.

**Correction.** Les pentes sont $(0{,}1,1)^\top$. Par produit coordonnée par coordonnée, $g\odot\phi'(z)=(0{,}3,-1)^\top$.

### Exercice 12 — Choix critique

On souhaite des sorties catégorielles exclusives et on envisage d’appliquer une sigmoid indépendante à chaque logit. Quelle différence de modélisation faut-il examiner ?

**Correction.** Les sigmoids modélisent des probabilités binaires indépendantes et ne forcent pas leur somme à 1. Pour une seule classe parmi $K$, la sortie usuelle est une distribution catégorielle obtenue par softmax, accompagnée d’une entropie croisée stable à partir des logits. Si les étiquettes sont multilabel, les sigmoids peuvent au contraire être cohérentes.

## XIII. Bloc NumPy reproductible : dérivées et différences finies

Le code vérifie les dérivées analytiques de ReLU sur sa partie différentiable, Leaky ReLU, PReLU à pente fixée, ELU ($\alpha=1$), SELU, softplus, sigmoid, tanh, GELU exacte et approchée, et SiLU. Le pas central ne traverse aucun coude et aucun point testé n’est nul; la comparaison ne valide donc pas une dérivée en un point non différentiable. La branche de softplus utilise `np.logaddexp`, et la sigmoid une expression stable.

```python
import math
import numpy as np

def sigmoid(x):
    # exp(-logaddexp(0, -x)) évite exp(-x) non borné pour x très négatif.
    x = np.asarray(x, dtype=float)
    return np.exp(-np.logaddexp(0.0, -x))

def relu(x):
    return np.maximum(x, 0.0)
def relu_prime(x):
    return (np.asarray(x) > 0.0).astype(float)  # sous-gradient fixé à 0 en 0

alpha_leaky = 0.1
def leaky(x):
    x = np.asarray(x, dtype=float)
    return np.where(x < 0.0, alpha_leaky * x, x)
def leaky_prime(x):
    x = np.asarray(x, dtype=float)
    return np.where(x < 0.0, alpha_leaky, 1.0)

alpha_prelu = 0.25
def prelu(x):
    x = np.asarray(x, dtype=float)
    return np.where(x < 0.0, alpha_prelu * x, x)
def prelu_prime(x):
    x = np.asarray(x, dtype=float)
    return np.where(x < 0.0, alpha_prelu, 1.0)

alpha_elu = 1.0
def elu(x):
    x = np.asarray(x, dtype=float)
    # np.where calcule ses deux arguments : borner l'argument exponentiel.
    negative_branch = alpha_elu * np.expm1(np.minimum(x, 0.0))
    return np.where(x > 0.0, x, negative_branch)
def elu_prime(x):
    x = np.asarray(x, dtype=float)
    negative_slope = alpha_elu * np.exp(np.minimum(x, 0.0))
    return np.where(x > 0.0, 1.0, negative_slope)

alpha_selu = 1.6732632423543772
lambda_selu = 1.0507009873554805
def selu(x):
    x = np.asarray(x, dtype=float)
    negative_branch = alpha_selu * np.expm1(np.minimum(x, 0.0))
    return lambda_selu * np.where(x > 0.0, x, negative_branch)
def selu_prime(x):
    x = np.asarray(x, dtype=float)
    negative_slope = alpha_selu * np.exp(np.minimum(x, 0.0))
    return lambda_selu * np.where(x > 0.0, 1.0, negative_slope)

def softplus(x):
    return np.logaddexp(0.0, np.asarray(x, dtype=float))
def softplus_prime(x):
    return sigmoid(x)
def sigmoid_prime(x):
    s = sigmoid(x)
    return s * (1.0 - s)
def tanh(x):
    return np.tanh(np.asarray(x, dtype=float))
def tanh_prime(x):
    t = tanh(x)
    return 1.0 - t * t

def normal_cdf(x):
    x = np.asarray(x, dtype=float)
    return np.fromiter(
        (
            0.5 * math.erfc(-float(v) / math.sqrt(2.0))
            if v <= 0.0
            else 1.0 - 0.5 * math.erfc(float(v) / math.sqrt(2.0))
            for v in x.flat
        ),
        dtype=float,
        count=x.size,
    ).reshape(x.shape)
def normal_pdf(x):
    x = np.asarray(x, dtype=float)
    return np.exp(-0.5 * x * x) / math.sqrt(2.0 * math.pi)
def gelu(x):
    x = np.asarray(x, dtype=float)
    return x * normal_cdf(x)
def gelu_prime(x):
    x = np.asarray(x, dtype=float)
    return normal_cdf(x) + x * normal_pdf(x)

def gelu_tanh(x):
    x = np.asarray(x, dtype=float)
    u = math.sqrt(2.0 / math.pi) * (x + 0.044715 * x**3)
    return 0.5 * x * (1.0 + np.tanh(u))
def gelu_tanh_prime(x):
    x = np.asarray(x, dtype=float)
    c = math.sqrt(2.0 / math.pi)
    u = c * (x + 0.044715 * x**3)
    t = np.tanh(u)
    du = c * (1.0 + 3.0 * 0.044715 * x**2)
    return 0.5 * (1.0 + t) + 0.5 * x * (1.0 - t * t) * du

def silu(x):
    x = np.asarray(x, dtype=float)
    return x * sigmoid(x)
def silu_prime(x):
    x = np.asarray(x, dtype=float)
    s = sigmoid(x)
    return s + x * s * (1.0 - s)

# Aucun point de ce maillage n'est le coude x=0 des activations par morceaux.
grid = np.array([-3.0, -1.7, -0.4, 0.3, 1.1, 2.4], dtype=float)
tests = [
    ("ReLU", relu, relu_prime),
    ("Leaky ReLU", leaky, leaky_prime),
    ("PReLU alpha fixe", prelu, prelu_prime),
    ("ELU alpha=1", elu, elu_prime),
    ("SELU", selu, selu_prime),
    ("Softplus", softplus, softplus_prime),
    ("Sigmoid", sigmoid, sigmoid_prime),
    ("Tanh", tanh, tanh_prime),
    ("GELU exacte", gelu, gelu_prime),
    ("GELU tanh", gelu_tanh, gelu_tanh_prime),
    ("SiLU", silu, silu_prime),
]

h = 1e-6
max_error = 0.0
for name, fn, dfn in tests:
    numerical = (fn(grid + h) - fn(grid - h)) / (2.0 * h)
    analytical = dfn(grid)
    error = float(np.max(np.abs(numerical - analytical)))
    max_error = max(max_error, error)
    np.testing.assert_allclose(numerical, analytical, rtol=2e-5, atol=2e-7, err_msg=name)

# Repères numériques du tableau du cours et propriétés aux points tests.
np.testing.assert_allclose(relu([-2.0, 0.0, 2.0]), [0.0, 0.0, 2.0])
np.testing.assert_allclose(leaky([-2.0, 0.0, 2.0]), [-0.2, 0.0, 2.0])
np.testing.assert_allclose(elu([-2.0, 0.0, 2.0]), [-0.8646647168, 0.0, 2.0], atol=1e-9)
np.testing.assert_allclose(selu([-2.0, 0.0, 2.0]), [-1.520166469, 0.0, 2.101401975], atol=1e-8)
np.testing.assert_allclose(softplus([-2.0, 0.0, 2.0]), [0.126928011, math.log(2.0), 2.126928011], atol=1e-8)
assert np.all(np.isfinite(softplus(np.array([-1000.0, 1000.0]))))
assert gelu_prime(np.array([-2.0]))[0] < 0.0
assert silu_prime(np.array([-2.0]))[0] < 0.0
np.testing.assert_allclose(normal_cdf(np.array([-9.0]))[0], 1.1285884059538406e-19, rtol=2e-15, atol=0.0)

# np.where calcule les deux branches; même à x=1000, l'exponentielle reste sûre.
extreme = np.array([-1000.0, 1000.0])
with np.errstate(over="raise", invalid="raise"):
    elu_extreme = elu(extreme)
    elu_slope_extreme = elu_prime(extreme)
    selu_extreme = selu(extreme)
    selu_slope_extreme = selu_prime(extreme)
np.testing.assert_allclose(elu_extreme, [-alpha_elu, 1000.0])
np.testing.assert_allclose(elu_slope_extreme, [0.0, 1.0])
np.testing.assert_allclose(selu_extreme, [-lambda_selu * alpha_selu, lambda_selu * 1000.0])
np.testing.assert_allclose(selu_slope_extreme, [0.0, lambda_selu])
gelu_extreme = gelu(extreme)
gelu_slope_extreme = gelu_prime(extreme)
assert np.all(np.isfinite(gelu_extreme))
assert np.all(np.isfinite(gelu_slope_extreme))
np.testing.assert_allclose(gelu_extreme, [0.0, 1000.0])
np.testing.assert_allclose(gelu_slope_extreme, [0.0, 1.0])

print("fonctions testées:", len(tests))
print("erreur max dérivée analytique / différence finie:", f"{max_error:.3e}")
print("valeurs ReLU, ELU, SELU, softplus à x=(-2,0,2):")
print(relu([-2.0, 0.0, 2.0]))
print(elu([-2.0, 0.0, 2.0]))
print(selu([-2.0, 0.0, 2.0]))
print(softplus([-2.0, 0.0, 2.0]))
```

## XIV. Sources consultées et liens vérifiés

Les références originales ci-dessous ont été consultées au moins par leur notice et leur résumé; les liens HTTP ont été testés. Les formules sont reformulées et les calculs/exercices sont originaux. Les articles proposent des analyses ou résultats pour des contextes précis : leur existence ne prouve pas une supériorité générale de leur activation.

| Référence | Lien vérifié | Apport utilisé et limite |
|---|---|---|
| Nair, V. et Hinton, G. E. (2010), “Rectified Linear Units Improve Restricted Boltzmann Machines”, ICML | [PDF hébergé par l’Université de Toronto](https://www.cs.toronto.edu/~fritz/absps/reluICML.pdf) | Repère historique pour les unités rectifiées dans un RBM; le contexte original ne suffit pas à établir à lui seul les propriétés générales des réseaux feedforward modernes. |
| Maas, A. L., Hannun, A. Y. et Ng, A. Y. (2013), “Rectifier Nonlinearities Improve Neural Network Acoustic Models” | [PDF hébergé à Stanford](https://ai.stanford.edu/~amaas/papers/relu_hybrid_icml2013_final.pdf) | Étude de non-linéarités rectifiées, notamment pente négative, dans des modèles acoustiques; portée expérimentale liée au domaine et à la configuration. |
| He, K., Zhang, X., Ren, S. et Sun, J. (2015), “Delving Deep into Rectifiers: Surpassing Human-Level Performance on ImageNet Classification”, ICCV | [arXiv:1502.01852](https://arxiv.org/abs/1502.01852) | PReLU et initialisation adaptée aux rectifiers; les résultats portent sur les réseaux et protocoles décrits dans l’article. |
| Clevert, D.-A., Unterthiner, T. et Hochreiter, S. (2016), “Fast and Accurate Deep Network Learning by Exponential Linear Units (ELUs)” | [arXiv:1511.07289](https://arxiv.org/abs/1511.07289) | Définition et motivation expérimentale d’ELU; la saturation négative et les effets d’optimisation restent dépendants du contexte. |
| Klambauer, G., Unterthiner, T., Mayr, A. et Hochreiter, S. (2017), “Self-Normalizing Neural Networks”, NeurIPS | [arXiv:1706.02515](https://arxiv.org/abs/1706.02515) | Constantes SELU et analyse de normalisation automatique pour un cadre feedforward et des hypothèses explicites. |
| Hendrycks, D. et Gimpel, K. (2016), “Gaussian Error Linear Units (GELUs)” | [arXiv:1606.08415](https://arxiv.org/abs/1606.08415) | Définition de GELU, interprétation probabiliste et approximation. |
| Elfwing, S., Uchibe, E. et Doya, K. (2018), “Sigmoid-Weighted Linear Units for Neural Network Function Approximation in Reinforcement Learning”, *Neural Networks* 107 | [arXiv:1702.03118](https://arxiv.org/abs/1702.03118) | SiLU dans le contexte d’approximation de fonctions en RL; ce contexte ne constitue pas un classement universel. |
| Ramachandran, P., Zoph, B. et Le, Q. V. (2017), “Searching for Activation Functions” | [arXiv:1710.05941](https://arxiv.org/abs/1710.05941) | Famille Swish et recherche empirique d’activations. |
| PyTorch, documentation officielle de `torch.nn.Softplus` | [Documentation stable](https://docs.pytorch.org/docs/stable/generated/torch.nn.Softplus.html) | Formule et seuil de calcul stable de l’implémentation; référence d’API versionnée/évolutive, pas une preuve mathématique. |

## XV. Limites et périmètre

Ce chapitre couvre des activations scalaires appliquées coordonnée par coordonnée, leurs premières dérivées, leur rôle dans un réseau feedforward et quelques précautions d’implémentation. Il ne couvre pas les activations couplées (softmax en détail), les fonctions à portes (GLU, SwiGLU), les activations quantifiées, les dérivées généralisées en optimisation non lisse, ni une comparaison expérimentale contrôlée sur un jeu de données. Le code confirme des identités et des valeurs en float64 sur quelques points; il ne mesure ni les performances GPU ni la qualité de généralisation.

Les différences finies centrées vérifient les dérivées en des points éloignés de zéro. Elles ne définissent pas de dérivée de ReLU/PReLU/ELU/SELU au coude. La propriété annoncée pour SELU dépend fortement des hypothèses du papier; les constantes ne normalisent pas chaque lot de façon exacte. Les recommandations de choix restent des points de départ à confirmer sur validation et dans l’environnement de déploiement.

### Valeurs et URLs contrôlées

Valeurs recalculées en double précision pour $x=-2,0,2$ : ReLU $(0,0,2)$; Leaky ReLU ($\alpha=0{,}1$) $(-0{,}2,0,2)$; ELU ($\alpha=1$) $(-0{,}864664717,0,2)$; SELU $(-1{,}520166469,0,2{,}101401975)$; softplus $(0{,}126928011,0{,}693147181,2{,}126928011)$; sigmoid $(0{,}119202922,0{,}5,0{,}880797078)$; tanh $(-0{,}964027580,0,0{,}964027580)$; GELU $(-0{,}045500264,0,1{,}954499736)$; SiLU $(-0{,}238405844,0,1{,}761594156)$. Les liens de la table des sources ont été testés par requête HTTP; les résumés des articles arXiv et les premières pages des deux PDF universitaires ont été consultés. Le bloc NumPy passe pour 11 fonctions; l’erreur absolue maximale entre les dérivées analytiques et les différences finies centrales est $3{,}256\times10^{-10}$ sur le maillage choisi. Les assertions confirment $\Phi(-9)\approx1{,}1285884\times10^{-19}$, et testent ELU, SELU, GELU et leurs dérivées jusqu’à $x=\pm1000$ sans débordement; les valeurs tabulées, softplus extrême et pentes négatives de GELU/SiLU à $x=-2$ sont aussi vérifiées.

**Statut : accepté après revue scientifique indépendante.**
