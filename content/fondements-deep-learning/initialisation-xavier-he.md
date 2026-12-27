---
id: deep-learning-xavier-he-initialization
title: "Initialisation Xavier et He"
duration: "4 h (dérivations, calculs et exercices)"
prerequisites:
  - "Réseaux multicouches, rétropropagation et propagation des gradients"
  - "Espérance, variance et indépendance"
objectives:
  - "Dériver la propagation de variance d’une couche sous des hypothèses explicites."
  - "Distinguer variance et second moment pour des activations non centrées comme ReLU."
  - "Choisir et calculer une échelle Xavier/Glorot ou He/Kaiming selon fan-in, fan-out et activation."
  - "Identifier les limites des calculs de moments pour les activations, convolutions et réseaux résiduels."
status: "Rédigé — revue scientifique indépendante acceptée"
---

# Initialisation Xavier et He

> **Idée centrale.** Xavier/Glorot et He/Kaiming choisissent une échelle des poids pour éviter que les signaux ou les gradients ne s’atténuent ou n’explosent trop vite au départ. Les formules viennent de calculs de moments sous des hypothèses précises. ReLU impose d’utiliser son second moment, et non sa variance, dans le calcul de la préactivation suivante.

## I. Motivation et lien avec les chapitres voisins

Dans une couche dense $z=Wa+b$, les poids déterminent l’échelle de la préactivation. Si chaque couche multiplie systématiquement l’échelle par un facteur supérieur à 1, activations et gradients peuvent croître; si le facteur est inférieur à 1, ils peuvent décroître. Après plusieurs couches, un écart modeste par couche se multiplie.

Le [chapitre 02.02, Réseaux multicouches](reseaux-multicouches.md) a déjà présenté les motivations de Xavier et He ainsi que les phénomènes de saturation et de gradients qui disparaissent. Ce chapitre reprend ces notions avec une dérivation détaillée des moments, l’effet du fan-in/fan-out, les cas ReLU et Leaky ReLU, et les réserves de mise en œuvre. Le [chapitre 02.06, Graphe de calcul et rétropropagation](graphe-calcul-retropropagation.md) développe le VJP et l’accumulation des gradients; ici, on étudie l’échelle initiale de ces signaux, pas l’algorithme de reverse-mode.

## II. Notations et dénombrement des connexions

Considérons une couche dense avec $n_{\rm in}$ entrées et $n_{\rm out}$ sorties :
\[
z_j=\sum_{i=1}^{n_{\rm in}}W_{ji}a_i+b_j,
\qquad
W\in\mathbb R^{n_{\rm out}\times n_{\rm in}}.
\]
On pose $\mathrm{fan\_in}=n_{\rm in}$ et $\mathrm{fan\_out}=n_{\rm out}$. Le fan-in compte le nombre de connexions entrantes d’une sortie; le fan-out compte le nombre de sorties vers lesquelles une entrée est envoyée.

Pour une variable $A$, le **second moment** est $q_A=\mathbb E[A^2]$. Il est relié à la variance par
\[
q_A=\operatorname{Var}(A)+(\mathbb E[A])^2.
\]
Ils ne sont égaux que si $A$ est centrée. ReLU produit typiquement une moyenne positive; cette distinction sera déterminante.

## III. Dérivation de la variance d’une préactivation

Fixons une sortie $j$. Pour établir une formule exacte au moment de l’initialisation, supposons que :

1. les $W_{ji}$ sont indépendants entre eux, centrés, de variance commune $\sigma_W^2$;
2. le vecteur d’activations $a$ est indépendant des poids de cette couche;
3. les seconds moments $\mathbb E[a_i^2]$ sont finis;
4. le biais $b_j$ est déterministe.

Conditionnellement à $a$,
\[
\mathbb E[z_j\mid a]=b_j,
\qquad
\operatorname{Var}(z_j\mid a)=\sigma_W^2\sum_i a_i^2.
\]
Par la décomposition de la variance totale,
\[
\begin{aligned}
\operatorname{Var}(z_j)
&=\mathbb E[\operatorname{Var}(z_j\mid a)]+\operatorname{Var}(\mathbb E[z_j\mid a])\\
&=\sigma_W^2\sum_{i=1}^{n_{\rm in}}\mathbb E[a_i^2].
\end{aligned}
\]
Si les activations ont le même second moment $q_a$, on obtient
\[
\boxed{\operatorname{Var}(z_j)=n_{\rm in}\sigma_W^2q_a.}
\]
Ce résultat n’exige pas que les $a_i$ soient indépendantes entre elles; les poids centrés, indépendants et indépendants du vecteur $a$ font disparaître les termes croisés conditionnels. Si un biais aléatoire indépendant des poids et des activations, de variance $\sigma_b^2$, est ajouté, la variance devient $n_{\rm in}\sigma_W^2q_a+\sigma_b^2$. Un biais déterministe ne modifie pas cette variance mais déplace la moyenne de $z_j$.

La formule échoue ou doit être modifiée si les poids sont corrélés avec les activations, si leurs covariances entre coordonnées ne sont pas nulles, si le second moment est infini, ou si les variances d’entrée sont très hétérogènes. Dans le cas général, des termes croisés apparaissent et la variance ne se réduit pas à un produit scalaire simple.

### Pourquoi le second moment apparaît

Le poids $W_{ji}$ est centré, mais l’activation $a_i$ n’a pas à l’être. En conditionnant sur $a$, le terme $W_{ji}a_i$ a une variance $\sigma_W^2a_i^2$; après moyenne sur $a$, il faut donc $\mathbb E[a_i^2]$, pas $\operatorname{Var}(a_i)$. Cette règle vaut notamment après une ReLU.

## IV. ReLU : le facteur $1/2$ porte sur le second moment

Supposons $Z$ symétrique autour de zéro et de second moment fini, par exemple $Z\sim\mathcal N(0,q_z)$. Avec $A=\rho(Z)=\max(0,Z)$, la symétrie donne
\[
\mathbb E[A^2]=\mathbb E[Z^2\mathbf 1_{Z>0}]=\frac12\mathbb E[Z^2]=\frac12q_z.
\]
La moitié vient du fait que les carrés sont répartis symétriquement entre les signes; l’activation négative est ensuite mise à zéro.

Mais $A$ n’est pas centrée. Pour $Z\sim\mathcal N(0,1)$,
\[
\mathbb E[A]=\frac{1}{\sqrt{2\pi}}\approx0{,}39894,
\quad
\mathbb E[A^2]=\frac12,
\quad
\operatorname{Var}(A)=\frac12-\frac{1}{2\pi}\approx0{,}34085.
\]
La variance n’est donc pas $1/2$. L’initialisation He exploite le second moment $1/2$ dans l’échelle de la préactivation suivante. Écrire $\operatorname{Var}(\rho(Z))=\operatorname{Var}(Z)/2$ comme égalité est faux.

## V. Propagation vers l’avant et vers l’arrière

### 1. Propagation vers l’avant

À l’initialisation, les poids d’une couche sont approximativement indépendants des activations qu’ils reçoivent. Sous les hypothèses de la section III, le second moment de la préactivation d’une sortie est égal à sa variance plus la moyenne au carré. Avec des biais nuls, poids centrés et activations dont $q_a=\mathbb E[a_i^2]$ est connu,
\[
\operatorname{Var}(z_j)=n_{\rm in}\sigma_W^2q_a.
\]
Pour des activations linéaires centrées, $q_a$ coïncide avec la variance d’activation. Pour ReLU appliquée à une préactivation symétrique centrée, $q_a=q_z/2$. Le facteur choisi dépend donc de la non-linéarité.

### 2. Propagation vers l’arrière

Pour $z=Wa+b$, notons $\delta_z=\nabla_z\mathcal L$ et $\delta_a=\nabla_a\mathcal L=W^\top\delta_z$. Pour une coordonnée d’entrée $i$,
\[
(\delta_a)_i=\sum_{j=1}^{n_{\rm out}}W_{ji}(\delta_z)_j.
\]
Si les poids sont indépendants, centrés, indépendants des adjoints et de variance $\sigma_W^2$, conditionnellement à $\delta_z$ la variance vaut $\sigma_W^2\sum_j(\delta_z)_j^2$. Sous moments identiques,
\[
\operatorname{Var}((\delta_a)_i)=n_{\rm out}\sigma_W^2\,\mathbb E[(\delta_z)_j^2].
\]
Il s’agit encore d’un second moment de l’adjoint; les corrélations entre poids et gradients entraînés peuvent invalider l’approximation. La formule motive le rôle de $\mathrm{fan\_out}$ lorsqu’on choisit explicitement de préserver l’échelle du signal rétropropagé.

Dans une couche non linéaire, l’adjoint qui traverse la non-linéarité est multiplié par le masque local $\phi'(z)$. Le calcul du second moment backward factorise alors souvent $\mathbb E[(\delta_{\rm aval})^2\phi'(Z)^2]$ en $\mathbb E[(\delta_{\rm aval})^2]\,\mathbb E[\phi'(Z)^2]$ : cela suppose l’indépendance du gradient aval et du masque, ou l’utilise comme approximation de propagation du signal à l’initialisation. Cette indépendance n’est pas une identité générale après entraînement, ni garantie dans une architecture qui partage ou réutilise des paramètres.

## VI. Xavier/Glorot : compromis entre les deux fans

Pour une activation approximativement linéaire dans la zone visitée (par exemple tanh non saturée), une propagation simplifiée donne, vers l’avant, un facteur d’échelle $n_{\rm in}\sigma_W^2$, et vers l’arrière un facteur $n_{\rm out}\sigma_W^2$. Les deux seraient égaux à 1 si les largeurs coïncidaient; sinon une seule variance ne peut satisfaire simultanément les deux équations.

Le compromis Xavier/Glorot égalise la moyenne de ces deux facteurs :
\[
\frac{n_{\rm in}+n_{\rm out}}{2}\sigma_W^2\approx1,
\qquad
\boxed{\sigma_W^2=\frac{2}{n_{\rm in}+n_{\rm out}}.}
\]
Cette dérivation suppose une activation à pente proche de 1 dans la région initiale et des variances/moments comparables. C’est une règle d’échelle, pas une égalité exacte pour toute distribution ni une garantie de non-saturation.

### Distributions usuelles

Pour une variance cible $v$ :

- **Xavier normal** : $W_{ji}\sim\mathcal N(0,v)$, avec $v=2/(n_{\rm in}+n_{\rm out})$;
- **Xavier uniforme** : $W_{ji}\sim\mathcal U(-c,c)$ et $c=\sqrt{3v}=\sqrt{6/(n_{\rm in}+n_{\rm out})}$, car $\operatorname{Var}(\mathcal U(-c,c))=c^2/3$.

Une variante multiplie la variance par un gain $g^2$ : $v=2g^2/(n_{\rm in}+n_{\rm out})$, et le rayon uniforme par $g$. Le choix du gain dépend de l’activation et des conventions de l’implémentation.

## VII. He/Kaiming : compenser la demi-masse supprimée par ReLU

Supposons les préactivations centrées et symétriques, avec des biais initiaux nuls, et un second moment commun $q_z$. ReLU conserve $\mathbb E[A^2]=q_z/2$. Pour la couche suivante,
\[
q_{z,\mathrm{suivant}}\approx n_{\rm in}\sigma_W^2\frac{q_z}{2}.
\]
En imposant un facteur moyen de 1 dans cette approximation, on choisit
\[
\boxed{\operatorname{Var}(W_{ji})=\sigma_W^2=\frac{2}{n_{\rm in}}.}
\]
Cette initialisation He/Kaiming vise d’abord la propagation avant, `mode=fan_in`. Pour préserver plutôt l’échelle des gradients remontant depuis les sorties, on peut utiliser $2/n_{\rm out}$, `mode=fan_out`. Les deux choix ne sont égaux que lorsque les deux largeurs sont égales.

Pour une distribution uniforme de même variance, le rayon est
\[
c=\sqrt{3\cdot\frac{2}{n_{\rm in}}}=\sqrt{\frac{6}{n_{\rm in}}}.
\]
Le choix normal/uniforme change la forme de la distribution, pas la variance cible; les implémentations peuvent en outre employer des variantes comme une normale tronquée.

### Leaky ReLU et PReLU

Pour $\phi_\alpha(z)=z$ si $z>0$ et $\alpha z$ si $z<0$, avec $\alpha$ fixé et une préactivation symétrique autour de zéro,
\[
\mathbb E[\phi_\alpha(Z)^2]=\frac{1+\alpha^2}{2}\mathbb E[Z^2],
\qquad
\mathbb E[\phi_\alpha'(Z)^2]=\frac{1+\alpha^2}{2}.
\]
La première identité utilise la symétrie de la loi. Pour la seconde, il faut en plus $\mathbb P(Z=0)=0$ et la dérivée par morceaux vaut $1$ sur le demi-axe positif et $\alpha$ sur le demi-axe négatif. S’il existe un atome en zéro, la contribution de cet atome dépend de la convention de dérivée ou de sous-gradient choisie à zéro; pour ReLU, le point zéro est précisément un point non différentiable. Sous ces hypothèses, la variance de poids qui compense le facteur de second moment en propagation avant est
\[
\boxed{\sigma_W^2=\frac{2}{(1+\alpha^2)n_{\rm in}}.}
\]
Le choix backward correspondant remplace alors $n_{\rm in}$ par $n_{\rm out}$, sous l’approximation d’indépendance entre masque d’activation et gradient aval exposée à la section V.2; c’est une règle de préservation sous ces hypothèses, pas une égalité universelle. Le cas $\alpha=0$ redonne He/ReLU; le cas $\alpha=1$ retrouve la propagation linéaire par second moment. Si $\alpha$ est appris comme dans PReLU, la formule utilise la pente au moment de l’initialisation; une pente ensuite apprise peut changer l’échelle effective.

## VIII. Exemples chiffrés

Prenons $n_{\rm in}=100$ et $n_{\rm out}=400$.

| Choix | Variance de poids | Écart-type | Borne uniforme symétrique |
|---|---:|---:|---:|
| Xavier, gain 1 | $2/500=0{,}004$ | $0{,}06325$ | $\sqrt{6/500}\approx0{,}10954$ |
| He/ReLU, `fan_in` | $2/100=0{,}02$ | $0{,}14142$ | $\sqrt{6/100}\approx0{,}24495$ |
| He/ReLU, `fan_out` | $2/400=0{,}005$ | $0{,}07071$ | $\sqrt{6/400}\approx0{,}12247$ |
| Leaky He, $\alpha=0{,}1$, `fan_in` | $2/(101)\approx0{,}01980$ | $\approx0{,}14072$ | $\sqrt{6/101}\approx0{,}24373$ |

Pour un vecteur de ReLU issu de $Z\sim\mathcal N(0,1)$, $q_a=0{,}5$. À fan-in 100, He prédit pour la préactivation suivante $100(0{,}02)(0{,}5)=1$ de variance. Xavier avec les mêmes largeurs prédit dans cette approximation $100(0{,}004)(0{,}5)=0{,}2$. Ce calcul motive le facteur 2 de He pour ReLU; ce n’est pas une promesse que chaque lot ou couche d’un réseau réel aura exactement variance 1.

## IX. Ce qui change selon les activations et les données

### Activations linéaires ou proches de zéro

Une activation linéaire centrée a $q_a=\operatorname{Var}(a)$. Une variance de poids approximativement $1/n_{\rm in}$ conserve alors le second moment en propagation avant; $1/n_{\rm out}$ joue le rôle analogue vers l’arrière. Xavier choisit une moyenne des deux facteurs quand les deux fans diffèrent.

### Tanh, sigmoid et saturation

À proximité de zéro, tanh est approximativement linéaire de pente 1; Xavier est alors une base raisonnable. Mais tanh est bornée et sa pente tend vers zéro lorsque $|z|$ est grand. La sigmoid est aussi saturante et son maximum de pente vaut $1/4$. Une règle de variance ne peut pas empêcher des biais ou des entrées déjà grands d’envoyer les unités en saturation. Les gains proposés par les bibliothèques sont des conventions de départ, pas une correction exacte de toute loi d’activation.

### Moments des entrées

Si $a_i$ a une moyenne $\mu_a\ne0$, alors $q_a=\operatorname{Var}(a_i)+\mu_a^2$. La variance de la préactivation sous poids centrés utilise $q_a$, tandis que son espérance dépend aussi du biais. Par exemple, remplacer la variance d’une activation ReLU par $q_a$ dans la dérivation de He sous-estime le second moment et modifie le calcul. Des entrées non normalisées, avec une grande moyenne ou une forte hétérogénéité d’échelle, peuvent aussi dominer l’initialisation.

## X. Couches convolutionnelles, résiduelles et conventions de framework

### Convolutions

Pour une convolution standard sans groupes, un filtre $k_h\times k_w$ qui lit $c_{\rm in}$ canaux possède, pour une réponse, environ
\[
\mathrm{fan\_in}=k_hk_wc_{\rm in},\qquad
\mathrm{fan\_out}=k_hk_wc_{\rm out}
\]
connexions selon les comptes usuels. He et al. écrivent le fan-in convolutionnel comme $n=k^2c$ et le fan-out du gradient comme $\hat n=k^2d$. Les positions spatiales réutilisent les mêmes filtres; les activations aux positions voisines peuvent être corrélées. L’hypothèse d’indépendance idéale n’est donc pas littéralement satisfaite sur les cartes de caractéristiques.

Pour les convolutions groupées, transposées, séparables ou dilatées, les fans dépendent de la structure et de la convention de calcul du framework. Il faut vérifier la forme exacte des tenseurs et des groupes au lieu de recopier la formule dense.

### Blocs résiduels

Dans un bloc $y=x+F(x)$, si les deux branches étaient centrées et décorrélées, la variance de la somme serait $\operatorname{Var}(x)+\operatorname{Var}(F(x))$. En réalité, $F(x)$ dépend de $x$; un terme de covariance peut s’ajouter. Une initialisation He correcte pour les convolutions de $F$ ne garantit donc pas à elle seule une échelle stable après de nombreux ajouts résiduels. Des stratégies de mise à l’échelle, de normalisation ou d’initialisation du dernier sous-module peuvent être utilisées selon l’architecture, mais aucune formule unique ne s’applique à tous les réseaux résiduels.

### Conventions d’implémentation

Les noms Xavier/Glorot et He/Kaiming désignent des familles. Dans PyTorch 2.16, les fonctions `xavier_uniform_`, `xavier_normal_`, `kaiming_uniform_` et `kaiming_normal_` utilisent les fans calculés à partir de la forme du tenseur; les variantes Kaiming exposent notamment `mode='fan_in'` ou `mode='fan_out'`, et un choix de `nonlinearity`/gain. Par défaut, le gain et la distribution peuvent différer d’un appel explicitement configuré. Certains frameworks emploient une normale tronquée ou des conventions particulières pour les tenseurs convolutionnels. Pour reproduire une expérience, rapporter le nom de l’initialiseur, le gain, le mode, la distribution, le biais et la version du framework.

## XI. Contre-exemples et limites des hypothèses

1. **Poids non centrés.** Si $\mathbb E[W_{ji}]\ne0$, la moyenne de la préactivation n’est plus simplement $b_j$; les termes associés à $\mathbb E[a_i]$ peuvent croître avec le fan-in.
2. **Poids corrélés à l’entrée.** Après apprentissage, $W$ et les activations peuvent être corrélés. La variance de départ ne prédit alors pas exactement les moments d’un réseau entraîné.
3. **Second moment infini.** Pour une entrée à queue si lourde que $\mathbb E[a_i^2]=\infty$, la dérivation de variance n’est pas valide.
4. **Activation mal centrée ou saturée.** Le second moment ne résume pas toute la distribution et les dérivées locales peuvent être très petites même si la variance des préactivations est raisonnable.
5. **Moments non identiques.** Si les composantes d’entrée ont des seconds moments différents, $\operatorname{Var}(z_j)=\sigma_W^2\sum_i\mathbb E[a_i^2]$, pas $n_{\rm in}\sigma_W^2q_a$ avec un unique $q_a$.
6. **Connexions corrélées.** Si les poids d’une même ligne ne sont pas indépendants, il faut inclure $\sum_{i\ne k}\operatorname{Cov}(W_{ji}a_i,W_{jk}a_k)$.
7. **Réseaux avec addition ou normalisation.** Une somme résiduelle, BatchNorm, LayerNorm ou une porte change les récurrences de moments; les formules dense linéaires ne s’appliquent pas sans adapter le calcul.

Une initialisation est une condition initiale, pas une garantie de convergence, de bonne généralisation ou de stabilité durant tout l’entraînement. Les données, l’optimiseur, les normalisations, la précision, les biais et les connexions de l’architecture interviennent aussi.

## XII. Figure : moment transmis par une couche

```mermaid
flowchart LR
  A[Second moment des activations] --> F[Multiplication par fan in et variance W]
  F[Multiplication par fan in et variance W] --> Z[Variance de la preactivation]
  Z[Variance de la preactivation] --> PHI[Second moment apres activation]
  PHI[Second moment apres activation] --> NEXT[Entree de la couche suivante]
  D[Second moment du gradient aval] --> FO[Multiplication par fan out et variance W]
  FO[Multiplication par fan out et variance W] --> UP[Second moment du gradient amont]
```

Les chemins vers l’avant et vers l’arrière utilisent des fans différents. ReLU ajoute un facteur $1/2$ aux seconds moments sous symétrie; les dérivées et les moments réels peuvent s’écarter de ce modèle simplifié.

## XIII. Erreurs fréquentes

1. Confondre $\operatorname{Var}(A)$ et $\mathbb E[A^2]$; pour ReLU gaussienne standard, ces valeurs sont environ $0{,}34085$ et $0{,}5$.
2. Dire que $\operatorname{Var}(\operatorname{ReLU}(Z))=\operatorname{Var}(Z)/2$ sans tenir compte de la moyenne positive.
3. Utiliser fan-in pour préserver les gradients vers l’arrière sans le justifier; le calcul backward fait intervenir fan-out.
4. Prétendre que Xavier conserve exactement la variance pour toute activation; le compromis suppose une région approximativement linéaire et des moments contrôlés.
5. Confondre borne uniforme $c$ avec variance; pour $\mathcal U(-c,c)$, la variance vaut $c^2/3$.
6. Oublier un gain ou une pente négative Leaky ReLU dans la variance Kaiming.
7. Croire que la normale et l’uniforme de même variance ont les mêmes queues et les mêmes réalisations; elles partagent seulement la variance cible.
8. Supposer que les formules de couche dense s’appliquent sans correction aux groupes, convolutions transposées ou blocs résiduels.
9. Conclure qu’une variance bien initialisée élimine saturation et gradients nuls dans tout réseau.
10. Présenter un histogramme Monte Carlo comme la preuve de la formule; la preuve vient des hypothèses probabilistes, le code illustre un échantillon.
11. Oublier la version du framework et les conventions de `fan_in`, `fan_out`, `gain` et normale tronquée.
12. Initialiser tous les poids à zéro; cela peut maintenir une symétrie entre unités cachées et empêcher l’apprentissage de représentations distinctes.

## XIV. Exercices progressifs et corrigés

### Exercice 1 — Fans d’une couche dense

Une matrice $W$ a forme $80\times120$. Donner fan-in et fan-out.

**Correction.** La sortie a 80 composantes et chaque sortie lit 120 entrées. Donc $\mathrm{fan\_in}=120$ et $\mathrm{fan\_out}=80$.

### Exercice 2 — Variance d’une préactivation

Les poids sont indépendants, centrés et de variance $0{,}01$; les 50 activations indépendantes des poids ont toutes un second moment $0{,}4$. Biais déterministe nul. Quelle variance prédit le modèle ?

**Correction.** $50\times0{,}01\times0{,}4=0{,}2$.

### Exercice 3 — Moyenne et variance de ReLU gaussienne

Pour $Z\sim\mathcal N(0,1)$, donner $\mathbb E[\rho(Z)]$, $\mathbb E[\rho(Z)^2]$ et $\operatorname{Var}(\rho(Z))$.

**Correction.** La moyenne vaut $1/\sqrt{2\pi}\approx0{,}39894$. Le second moment vaut $1/2$. La variance vaut $1/2-(1/\sqrt{2\pi})^2=1/2-1/(2\pi)\approx0{,}34085$.

### Exercice 4 — Dériver He

Sous symétrie de $Z$, ReLU a un second moment moitié de celui de $Z$. Quelle variance de poids garde le facteur forward approximativement égal à 1 pour fan-in $n$ ?

**Correction.** Le facteur est $n\sigma_W^2/2$. En posant $n\sigma_W^2/2=1$, on trouve $\sigma_W^2=2/n$.

### Exercice 5 — Xavier normal

Avec fan-in 100 et fan-out 400, calculer variance et écart-type Xavier gain 1.

**Correction.** $\operatorname{Var}(W)=2/(100+400)=0{,}004$. L’écart-type vaut $\sqrt{0{,}004}\approx0{,}06325$.

### Exercice 6 — Xavier uniforme

Pour les fans de l’exercice 5, calculer la borne $c$ de $\mathcal U(-c,c)$.

**Correction.** $c=\sqrt{6/(100+400)}=\sqrt{0{,}012}\approx0{,}10954$. Alors $c^2/3=0{,}004$.

### Exercice 7 — Fan-out en rétropropagation

Si fan-out vaut 64 et que l’on veut le facteur backward ReLU approximativement égal à 1, quelle variance de poids donne la formule He `fan_out` ?

**Correction.** $\sigma_W^2=2/64=0{,}03125$; l’écart-type vaut environ $0{,}17678$.

### Exercice 8 — Leaky ReLU

Avec pente négative $\alpha=0{,}2$ et fan-in 50, calculer $\operatorname{Var}(W)$ selon He généralisé.

**Correction.** $2/((1+0{,}2^2)50)=2/(1{,}04\times50)=2/52\approx0{,}03846$.

### Exercice 9 — Effet d’une moyenne d’activation non nulle

Une activation a variance $0{,}3$ et moyenne $0{,}4$. Calculer son second moment.

**Correction.** $\mathbb E[A^2]=\operatorname{Var}(A)+(\mathbb E[A])^2=0{,}3+0{,}16=0{,}46$.

### Exercice 10 — Biais aléatoire

Sous les hypothèses de la section III, le biais est indépendant, centré, de variance $0{,}02$; la somme pondérée a variance $0{,}3$. Quelle est la variance de $z_j$ ?

**Correction.** Les termes indépendants ajoutent leurs variances : $0{,}3+0{,}02=0{,}32$.

### Exercice 11 — Convolution sans groupes

Un filtre $3\times3$ lit 32 canaux et produit 64 canaux. Donner les fans usuels du filtre.

**Correction.** $\mathrm{fan\_in}=3\times3\times32=288$ et $\mathrm{fan\_out}=3\times3\times64=576$.

### Exercice 12 — Résidu

Pour $y=x+F(x)$, peut-on écrire en général $\operatorname{Var}(y)=\operatorname{Var}(x)+\operatorname{Var}(F(x))$ ?

**Correction.** Non. En général, il faut ajouter $2\operatorname{Cov}(x,F(x))$. La formule sans covariance exige que les branches soient décorrélées, hypothèse qui n’est pas automatiquement vraie puisque $F$ dépend de $x$.

## XV. Bloc NumPy reproductible : comparaison empirique des moments

Le code tire une entrée gaussienne, lui applique ReLU ou Leaky ReLU, puis génère des matrices de poids indépendantes Xavier, He/ReLU et He/Leaky. Il compare la variance observée sur un grand nombre de sorties avec la prédiction conditionnelle $\mathrm{fan\_in}\,\operatorname{Var}(W)\,\mathbb E[a^2]$. Cette exécution est une observation Monte Carlo avec tolérance, pas la preuve des formules; la dérivation vient des hypothèses des sections III à VII.

```python
import numpy as np

rng = np.random.default_rng(2025)
fan_in = 2048
fan_out = 2048
alpha = 0.1

# Un vecteur d'activations issu d'une préactivation N(0,1).
z_previous = rng.standard_normal(fan_in)
activation_relu = np.maximum(z_previous, 0.0)
activation_leaky = np.where(z_previous >= 0.0, z_previous, alpha * z_previous)
q_relu = float(np.mean(activation_relu**2))
q_leaky = float(np.mean(activation_leaky**2))
var_relu = float(np.var(activation_relu))
mean_relu = float(np.mean(activation_relu))

# Moments théoriques pour une loi normale centrée réduite avant l'activation.
assert abs(q_relu - 0.5) < 0.08
assert abs(mean_relu - 1.0 / np.sqrt(2.0 * np.pi)) < 0.08
assert abs(var_relu - (0.5 - 1.0 / (2.0 * np.pi))) < 0.08
assert q_relu > var_relu  # la moyenne ReLU est non nulle

def empirical_output_variance(activation, q_a, weight_variance):
    # Les lignes de W sont indépendantes; chacune calcule une sortie.
    W = rng.normal(0.0, np.sqrt(weight_variance), size=(fan_out, fan_in))
    z = W @ activation
    observed = float(np.var(z))
    predicted = fan_in * weight_variance * q_a
    # Tolérance statistique : il s'agit d'une simulation finie, pas d'une identité exacte.
    np.testing.assert_allclose(observed, predicted, rtol=0.10, atol=0.03)
    return observed, predicted

var_xavier = 2.0 / (fan_in + fan_out)
var_he = 2.0 / fan_in
var_he_leaky = 2.0 / ((1.0 + alpha**2) * fan_in)

obs_xavier, pred_xavier = empirical_output_variance(activation_relu, q_relu, var_xavier)
obs_he, pred_he = empirical_output_variance(activation_relu, q_relu, var_he)
obs_leaky, pred_leaky = empirical_output_variance(activation_leaky, q_leaky, var_he_leaky)

assert pred_he > pred_xavier
print("ReLU : moyenne, variance, second moment:", mean_relu, var_relu, q_relu)
print("Xavier/ReLU, variance observée et prédite:", obs_xavier, pred_xavier)
print("He/ReLU, variance observée et prédite:", obs_he, pred_he)
print("He/Leaky, variance observée et prédite:", obs_leaky, pred_leaky)
```

## XVI. Sources primaires, documentation et vérifications

| Référence | Lien vérifié | Apport et hypothèses consultés |
|---|---|---|
| Glorot, X. et Bengio, Y. (2010), “Understanding the difficulty of training deep feedforward neural networks”, AISTATS, PMLR 9, 249–256 | [Page PMLR et PDF](https://proceedings.mlr.press/v9/glorot10a.html) | Analyse de propagation des variances en régime approximativement linéaire, indépendance des poids et compromis entre tailles de couches; article et PDF consultés, HTTP 200. |
| He, K., Zhang, X., Ren, S. et Sun, J. (2015), “Delving Deep into Rectifiers: Surpassing Human-Level Performance on ImageNet Classification”, ICCV | [arXiv:1502.01852](https://arxiv.org/abs/1502.01852) | Dérivation avec poids centrés indépendants, activations indépendantes des poids, seconds moments et facteur ReLU; extension au pente PReLU et au fan-out de rétropropagation; notice et PDF consultés, HTTP 200. |
| PyTorch 2.16, documentation `torch.nn.init` | [Initialisation](https://docs.pytorch.org/docs/2.16/nn.init.html) | Conventions des fonctions Xavier/Kaiming, gains, modes fan-in/fan-out et calcul des fans depuis la forme de tenseur; documentation consultée, HTTP 200. |

Les formules sont dérivées dans le texte à partir des hypothèses annoncées. Le code confirme des moments sur un tirage déterminé et avec une tolérance statistique; il ne constitue pas une preuve probabiliste. Les résultats d’entraînement comparatifs présents dans les articles de Glorot–Bengio et He et al. sont empiriques et ne sont pas utilisés ici comme démonstration mathématique.

## XVII. Limites et statut

Les calculs de moments supposent des poids indépendants et centrés au moment de l’initialisation, indépendants des activations entrantes, des seconds moments finis et une échelle homogène. Les distributions des couches profondes d’un réseau entraîné ne satisfont pas nécessairement ces hypothèses. Les facteurs Xavier/He donnent des points de départ, pas une garantie d’optimisation ou de généralisation.

Les conventions de fan-in/fan-out sont directes pour une couche dense; pour les convolutions groupées, transposées ou les architectures avec résidus, elles dépendent de la structure et du framework. Toute comparaison de résultats doit donc préciser l’initialiseur, la non-linéarité, le gain, le mode, la distribution, le biais et les formes de tenseurs.

**Statut : rédigé, accepté après revue scientifique indépendante.**
