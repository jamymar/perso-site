---
id: deep-learning-supervised-learning-formalization
title: "Formalisation mathématique de l’apprentissage supervisé"
duration: "4 h (cours, démonstrations et exercices)"
prerequisites:
  - "Probabilités, variables aléatoires et espérance"
  - "Régression linéaire et classification élémentaire"
  - "Optimisation numérique de base"
objectives:
  - "Formaliser les données supervisées par une loi jointe et un échantillon aléatoire."
  - "Distinguer risque populationnel, risque empirique et objectif régularisé."
  - "Relier modèle paramétrique, fonction de perte et algorithme d’apprentissage."
  - "Interpréter les partitions train/validation/test et détecter des fuites de données."
  - "Lire une borne de généralisation de Hoeffding avec ses hypothèses."
  - "Calculer et vérifier une régression linéaire sur un petit échantillon."
status: "Accepté après revue scientifique indépendante"
---

# Formalisation mathématique de l’apprentissage supervisé

> **Hypothèse probabiliste ou fait observé ?** Une base de données est une réalisation finie. La loi $P_{XY}$, l’hypothèse IID et l’idée que l’échantillon représente les données futures sont des hypothèses de modélisation, pas des propriétés que la table CSV prouve à elle seule. Elles doivent être justifiées par la collecte et l’usage visé.

## I. Espaces de données et loi jointe

On note $\mathcal X$ l’espace des entrées (par exemple des vecteurs de caractéristiques, images ou séquences) et $\mathcal Y$ l’espace des sorties ou étiquettes. Une observation est une paire aléatoire
\[
Z=(X,Y)\in\mathcal X\times\mathcal Y
\]
de loi jointe $P_{XY}$, parfois abrégée $P$. La loi marginale $P_X$ décrit les entrées; la loi conditionnelle $P(Y\mid X=x)$ décrit l’incertitude sur la sortie sachant l’entrée. Pour une tâche déterministe bruitée, cette distribution conditionnelle contient à la fois la relation utile et l’incertitude résiduelle des étiquettes.

Un jeu d’entraînement de taille $n$ est
\[
S=(Z_1,\ldots,Z_n)=\bigl((X_1,Y_1),\ldots,(X_n,Y_n)\bigr).
\]
L’hypothèse de travail courante est que $Z_i$ sont **indépendantes et identiquement distribuées** selon $P_{XY}$ (IID). Identiquement distribuées signifie que chaque paire suit la même loi; indépendantes signifie qu’observer les autres ne change pas la loi d’une paire. IID n’est pas garanti par le fait d’avoir plusieurs lignes : mesures répétées par patient, vidéos voisines, données chronologiques, doublons ou collecte par site peuvent introduire une dépendance.

Pour évaluer un système en déploiement, on suppose souvent que les futurs couples $(X,Y)$ suivent la même loi $P_{XY}$. C’est une hypothèse supplémentaire, distincte de l’IID dans le jeu d’entraînement. Si la population change entre collecte et usage, il faut modéliser ce décalage plutôt que de l’ignorer.

## II. Tâche, modèle, prédiction et perte

L’apprentissage supervisé cherche une règle de prédiction qui associe une entrée $x$ à une sortie utile.

- En **régression**, $\mathcal Y$ est souvent $\mathbb R$ ou $\mathbb R^k$; une sortie $f_\theta(x)$ est une valeur numérique, évaluée par exemple par une perte quadratique.
- En **classification**, $\mathcal Y=\{1,\ldots,K\}$; un modèle peut retourner une classe directement ou des probabilités $p_\theta(y\mid x)$. Dans ce dernier cas, la prédiction de classe usuelle est $\arg\max_y p_\theta(y\mid x)$.

Une famille de modèles paramétrés est notée
\[
f_\theta:\mathcal X\to\widehat{\mathcal Y},\qquad \theta\in\Theta.
\]
Les paramètres $\theta$ sont les nombres appris (poids, biais ou coefficients). Un modèle probabiliste $p_\theta(y\mid x)$ est une interprétation conditionnelle; il ne se confond pas avec le fait que la distribution réelle $P(Y\mid X)$ soit exactement dans cette famille.

Une **fonction de perte** mesure le coût d’une prédiction pour une sortie observée :
\[
\ell:\widehat{\mathcal Y}\times\mathcal Y\to[0,\infty],
\qquad (\widehat y,y)\mapsto\ell(\widehat y,y).
\]
Par exemple $\ell(\widehat y,y)=(\widehat y-y)^2$ en régression, ou $\ell(\widehat y,y)=\mathbf1\{\widehat y\ne y\}$ pour l’erreur 0–1 en classification. La log-loss probabiliste est $-\log p_\theta(y\mid x)$; elle peut être grande sans borne si le modèle donne une probabilité presque nulle à l’étiquette observée. La perte d’entraînement et la métrique métier (qualité de calibration, rappel, coût financier) ne sont pas nécessairement identiques.

## III. Risque populationnel et risque empirique

Pour un paramètre fixé $\theta$, le **risque populationnel** est
\[
\boxed{R(\theta)=\mathbb E_{(X,Y)\sim P_{XY}}
  [\ell(f_\theta(X),Y)]}
\]
si cette espérance existe. Il décrit la performance moyenne attendue sur un nouveau couple de la population modélisée. Le **risque empirique** sur l’échantillon $S$ est
\[
\boxed{\widehat R_S(\theta)=\frac1n\sum_{i=1}^n
  \ell(f_\theta(X_i),Y_i).}
\]
Il est calculable sur les données observées; ce n’est pas, en général, le risque de déploiement.

### Démonstration : absence de biais pour un paramètre fixé

Fixons $\theta$ sans regarder $S$ et supposons la perte intégrable. Si chaque $Z_i$ a la même loi $P_{XY}$, alors, par linéarité de l’espérance,
\[
\mathbb E_S[\widehat R_S(\theta)]
=\frac1n\sum_{i=1}^n\mathbb E_S[\ell(f_\theta(X_i),Y_i)]
=\frac1n\sum_{i=1}^nR(\theta)=R(\theta).
\]
Le risque empirique est donc un estimateur non biaisé de $R(\theta)$ pour un prédicteur fixé. Pour cette seule identité d’espérance, des observations ayant la même loi suffisent; l’indépendance sert notamment aux résultats de concentration. La démonstration ne dit pas que la valeur observée sur un petit échantillon est proche du risque, ni que le risque empirique reste non biaisé lorsque $\theta$ est ajusté sur ce même échantillon.

### Paramètre appris sur l’échantillon : nuance essentielle

Un algorithme reçoit $S$ et produit $\widehat\theta=A(S)$. Comme $\widehat\theta$ dépend des mêmes observations que $\widehat R_S$, on ne peut pas appliquer l’égalité précédente à ce paramètre aléatoire comme s’il était fixé à l’avance. Un modèle assez flexible peut mémoriser les exemples : son erreur d’entraînement peut être nulle alors que son erreur sur un nouvel exemple reste élevée.

**Exemple de mémorisation.** Supposons $X$ continu et $Y\in\{0,1\}$ est une pièce équilibrée indépendante de $X$. Un classifieur qui mémorise chaque paire observée et prédit 0 pour les autres entrées peut avoir une erreur d’entraînement nulle. Comme une nouvelle entrée continue coïncide avec l’une des $n$ entrées mémorisées avec probabilité nulle, son risque de population vaut $1/2$. L’exemple isole la différence entre ajustement des observations et prédiction sur de nouveaux tirages.

## IV. Objectifs d’apprentissage, régularisation et algorithme

L’**apprentissage empirique** cherche souvent à résoudre
\[
\widehat\theta\in\arg\min_{\theta\in\Theta}\widehat R_S(\theta).
\]
L’optimisation peut être exacte, approchée ou interrompue par un critère d’arrêt. Un algorithme d’optimisation (descente de gradient, SGD, Adam, etc.) est une procédure qui transforme données et initialisation en un candidat $\widehat\theta$; il ne définit pas la population réelle.

Pour limiter la complexité ou encoder une préférence, on optimise plutôt
\[
\widehat\theta\in\arg\min_{\theta\in\Theta}
\left[\widehat R_S(\theta)+\lambda\,\Omega(\theta)\right].
\]
Ici $\Omega$ est une pénalité (par exemple $\frac12\|\theta\|_2^2$) et $\lambda\ge0$ règle son poids. Le terme pénalisé est un **objectif régularisé**, pas le risque populationnel brut. La régularisation peut réduire la variance et modifier l’erreur d’entraînement; elle ne garantit pas à elle seule une bonne généralisation pour tout jeu de données.

Il faut distinguer :

- **paramètres** $\theta$ : valeurs ajustées à partir des données;
- **hyperparamètres** : choix de $\lambda$, architecture, taux d’apprentissage, batch size, nombre d’époques, etc.;
- **algorithme** : procédure d’ajustement, y compris ordre des minibatches, initialisation, arrêt et précision numérique.

Le modèle $f_\theta$ et l’algorithme $A$ ensemble définissent le prédicteur entraîné; changer l’optimiseur ou le protocole d’arrêt peut changer $\widehat\theta$ même si l’architecture et les données restent identiques.

## V. Entraînement, validation, test et fuite de données

Une séparation courante est :

1. **Entraînement** : ajuste les paramètres du modèle.
2. **Validation** : compare hyperparamètres, modèles, seuils et stratégies d’arrêt.
3. **Test** : estime une fois la performance de la procédure choisie sur des exemples tenus à l’écart.

Le test ne devrait pas piloter les décisions répétées. Si l’on essaie de nombreux modèles et retient celui avec le meilleur score test, le test devient de fait une validation et son score sélectionné peut être optimiste. Après choix final, un nouveau jeu de test ou une évaluation indépendante est nécessaire pour une nouvelle estimation sans cette réutilisation.

Une **fuite de données** apparaît lorsqu’une information qui ne serait pas disponible au moment réel de la prédiction influence l’entraînement ou les choix. Exemples :

- ajuster un normaliseur sur toutes les observations avant de séparer train/test;
- laisser des doublons ou des images d’une même vidéo dans des partitions différentes;
- utiliser une variable calculée après l’événement cible;
- mélanger futur et passé lors d’une séparation temporelle;
- choisir les hyperparamètres à partir des résultats test répétés.

Les transformateurs de données (moyennes, échelles, vocabulaire, sélection de variables) sont ajustés sur le train seulement, puis appliqués à validation et test. Le type de séparation doit respecter la structure : groupe patient, appareil, site, période ou utilisateur selon le scénario.

## VI. Généralisation, écart et borne de Hoeffding

Pour le prédicteur appris $\widehat\theta$, l’**écart de généralisation** est souvent noté
\[
G_S=R(\widehat\theta)-\widehat R_S(\widehat\theta).
\]
Il peut être positif ou négatif pour un échantillon particulier. Le risque populationnel correspond à des observations fraîches de la population visée; l’empirique correspond à la base observée. Un faible risque d’entraînement n’impose pas un faible risque populationnel : l’approximation du problème par la famille de modèles, la quantité de données, la régularisation, le bruit et la procédure de sélection interviennent tous.

### Une borne simple, sous hypothèses explicites

Pour un **prédicteur fixé indépendamment de l’échantillon d’évaluation**, supposons que les pertes $L_i=\ell(f_\theta(X_i),Y_i)$ soient IID et bornées dans $[0,1]$. L’inégalité de Hoeffding donne, pour tout $\varepsilon>0$,
\[
\boxed{\mathbb P\left(|\widehat R_S(\theta)-R(\theta)|\ge\varepsilon\right)
\le 2\exp(-2n\varepsilon^2).}
\]
En effet, chaque perte est une variable bornée de même moyenne $R(\theta)$ et l’inégalité concentre leur moyenne autour de cette espérance. Pour une perte dans $[a,b]$, l’exposant devient $-2n\varepsilon^2/(b-a)^2$.

Avec $n=1000$ exemples IID et $\delta=0{,}05$, choisir
\[
\varepsilon=\sqrt{\frac{\log(2/\delta)}{2n}}
=\sqrt{\frac{\log 40}{2000}}\approx0{,}04294
\]
donne une probabilité d’écart supérieur à environ 4,3 points au plus 5 %, pour ce prédicteur fixé. Pour une perte 0–1, la borne est directement applicable.

La borne **ne s’applique pas directement** à une hypothèse choisie en minimisant l’erreur sur ce même échantillon comme si elle était fixe. Elle peut être appliquée conditionnellement à l’entraînement si le prédicteur est figé avant un jeu de validation IID indépendant. La sélection répétée sur cette validation change cependant la procédure évaluée; une borne uniforme sur la classe, une correction de sélection ou un test gardé intact est nécessaire. Pour des pertes non bornées, comme la log-loss sans restriction de probabilité, cette forme de Hoeffding ne s’applique pas telle quelle.

### Exemple de gap observé

Supposons un classifieur qui se trompe sur 4 exemples parmi 100 d’entraînement (4 %) et sur 12 parmi 100 exemples de test indépendants (12 %). L’écart empirique entre ces taux vaut $12\%-4\%=8$ points. Il s’agit d’une observation sur deux échantillons finis; elle ne prouve pas que le gap populationnel est exactement 8 points. Les tailles, la composition et l’incertitude d’échantillonnage doivent être prises en compte.

## VII. Décalage de distribution et portée des conclusions

Notons $P$ la distribution des données d’entraînement et $Q$ celle de déploiement. Le risque visé en déploiement est
\[
R_Q(\theta)=\mathbb E_{(X,Y)\sim Q}[\ell(f_\theta(X),Y)],
\]
qui peut différer de $R_P(\theta)$. Un test IID tiré de $P$ estime $R_P$, pas nécessairement $R_Q$.

Un décalage de covariables change $P_X$ en laissant $P(Y\mid X)$ identique; un décalage de concept modifie la relation conditionnelle $P(Y\mid X)$. Des corrections par pondération peuvent parfois viser $Q$ à partir de $P$ si le rapport de densités existe, est estimable et n’est pas trop variable. S’il existe des régions de déploiement sans couverture dans les données d’entraînement, aucune validation IID interne ne démontre à elle seule la performance sur ces régions.

La généralisation n’est donc pas synonyme d’une bonne métrique sur un split aléatoire. Elle renvoie à la population et au protocole de mesure. Une performance moyenne élevée ne garantit pas une bonne performance pour chaque groupe, domaine, période ou sous-population; ces objectifs exigent des analyses adaptées.

## VIII. Exemple calculé : régression linéaire

Considérons les trois observations
\[
(x_i,y_i)\in\{(0,1),(1,3),(2,4)\}
\]
et le modèle $f_\theta(x)=\theta_0+\theta_1x$. En posant
\[
X=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix},\qquad
\theta=\begin{bmatrix}\theta_0\\\theta_1\end{bmatrix},\qquad
 y=\begin{bmatrix}1\\3\\4\end{bmatrix},
\]
la minimisation de la somme des carrés résout les équations normales
\[
X^\top X\theta=X^\top y,
\quad
\begin{bmatrix}3&3\\3&5\end{bmatrix}\theta
=\begin{bmatrix}8\\11\end{bmatrix}.
\]
La seconde équation moins la première donne $2\theta_1=3$, donc $\theta_1=3/2$; puis $3\theta_0+3(3/2)=8$ donne $\theta_0=7/6$. Les prédictions sont
\[
\left(\frac76,\frac83,\frac{25}6\right),
\]
et les résidus prédiction moins cible sont $(1/6,-1/3,1/6)$. La somme des carrés est $1/36+1/9+1/36=1/6$, donc l’erreur quadratique empirique moyenne vaut $1/18\approx0{,}05556$.

Ces chiffres décrivent l’ajustement aux trois points. Pour en faire une conclusion sur une population, il faudrait des hypothèses sur la collecte, la relation entre entrée et cible, le bruit et les données futures. La petite taille de l’exemple ne permet pas de juger sa généralisation.

## IX. Figure : du modèle à l’évaluation

```mermaid
flowchart LR
  P[Distribution P(X,Y)] --> S[Échantillon IID supposé]
  S --> Train[Train : ajuster θ]
  Train --> Alg[Algorithme A + hyperparamètres]
  Alg --> F[Prédicteur f_θ]
  S --> Emp[Risque empirique Rhat]
  P --> Pop[Risque populationnel R]
  Val[Validation] --> Select[Choix hyperparamètres / arrêt]
  Select --> F
  Test[Test tenu à l'écart] --> Eval[Estimation finale]
  P --> Eval
  Shift[Distribution de déploiement Q] --> Lim[Le risque R_Q peut différer de R_P]
  Eval --> Lim
```

## X. Erreurs fréquentes

1. **Traiter les données observées comme la loi elle-même.** Une base finie est une réalisation; la population et son lien au déploiement sont des hypothèses.
2. **Confondre espace de données et loi de données.** $\mathcal X,\mathcal Y$ définissent des valeurs possibles; $P_{XY}$ attribue des probabilités à leurs paires.
3. **Supposer IID parce qu’il y a beaucoup de lignes.** Dépendance temporelle, groupes, duplication ou processus de collecte peuvent invalider l’hypothèse.
4. **Dire que le risque empirique est toujours non biaisé après entraînement.** La preuve concerne un $\theta$ fixé; $\widehat\theta(S)$ dépend de l’échantillon.
5. **Assimiler l’objectif régularisé au risque de population.** Le terme $\lambda\Omega(\theta)$ est une préférence de modélisation/optimisation, pas une observation de la distribution.
6. **Confondre paramètres et hyperparamètres.** Les poids sont ajustés par l’apprentissage; architecture, pénalité et taux d’apprentissage sont souvent choisis sur validation.
7. **Utiliser le test pour sélectionner puis appeler son score une évaluation finale indépendante.** Une réutilisation répétée transforme le test en validation.
8. **Appliquer Hoeffding sans perte bornée, IID ou indépendance d’évaluation.** Vérifier toutes les hypothèses, notamment l’indépendance du prédicteur vis-à-vis du jeu qui le mesure.
9. **Lire un gap observé comme le gap exact de population.** Les deux taux mesurés ont une erreur d’échantillonnage.
10. **Croire qu’une validation IID démontre la performance sous décalage.** Une nouvelle distribution $Q$ peut avoir un autre risque.
11. **Confondre métrique métier et fonction optimisée.** Minimiser une perte particulière n’assure pas automatiquement l’optimum d’une métrique différente.
12. **Présenter un exemple linéaire comme preuve de qualité générale.** Un ajustement calculé ne valide pas les hypothèses de collecte ni la généralisation.

## XI. Exercices progressifs et corrigés

### Exercice 1 — Espaces et loi

Pour une classification binaire, donner $\mathcal Y$ et distinguer $P_X$ de $P(Y\mid X)$.

**Correction.** On peut prendre $\mathcal Y=\{0,1\}$. $P_X$ décrit la fréquence/probabilité des entrées; $P(Y\mid X=x)$ décrit la probabilité conditionnelle de l’étiquette à une entrée donnée. Ensemble, marginale et conditionnelle déterminent la loi jointe sous les conditions usuelles.

### Exercice 2 — Hypothèse IID

Cent images consécutives d’une même vidéo sont-elles automatiquement des exemples IID ?

**Correction.** Non. Les images voisines partagent scène et objets, donc peuvent être dépendantes; elles peuvent aussi avoir une distribution temporelle différente. Une séparation aléatoire image par image peut exagérer la performance sur une nouvelle vidéo. Le protocole doit séparer selon la source/vidéo si l’objectif est une généralisation à de nouvelles vidéos.

### Exercice 3 — Perte et risque

Pour $Y\in\{0,1\}$ et le prédicteur fixé $f(x)=0$, écrire la perte 0–1 et le risque.

**Correction.** $\ell(f(x),y)=\mathbf1\{y\ne0\}=y$. Le risque est $R=\mathbb E[Y]$; l’empirique est $\widehat R=n^{-1}\sum_iY_i$.

### Exercice 4 — Non-biais de l’empirique

Démontrer que $\widehat R_S(\theta)$ est non biaisé pour un $\theta$ fixé et une perte intégrable.

**Correction.** Par linéarité, $\mathbb E\widehat R=n^{-1}\sum_i\mathbb E[\ell(f_\theta(X_i),Y_i)]$. Les $Z_i$ ont tous loi $P_{XY}$, donc chaque terme vaut $R(\theta)$. La somme divisée par $n$ vaut $R(\theta)$. L’indépendance n’est pas nécessaire pour cette espérance, mais elle sert aux bornes de concentration.

### Exercice 5 — Paramètre vs hyperparamètre

Dans une régression ridge, classer $\theta$, $\lambda$ et le nombre d’époques.

**Correction.** $\theta$ contient les coefficients appris; $\lambda$ est un hyperparamètre de régularisation; le nombre d’époques est un choix de procédure/hyperparamètre d’arrêt, typiquement comparé sur validation.

### Exercice 6 — Hoeffding numérique

Pour une perte dans $[0,1]$, $n=500$ exemples IID et $\delta=0{,}05$, calculer $\varepsilon=\sqrt{\log(2/\delta)/(2n)}$.

**Correction.** $\varepsilon=\sqrt{\log(40)/1000}\approx\sqrt{0{,}003689}=0{,}06074$. Pour un prédicteur fixé indépendamment de ces exemples, la probabilité que l’écart risque empirique/risque populationnel dépasse cette valeur est au plus 0,05.

### Exercice 7 — Fuite de normalisation

Pourquoi calculer la moyenne et l’écart-type sur train+test avant le split peut-il être une fuite ?

**Correction.** Le transformateur utilise alors la distribution des entrées test, qui est censée rester inconnue au moment de l’entraînement. Même sans les cibles, le test influence le modèle et la procédure; l’évaluation ne simule plus strictement une mesure tenue à l’écart.

### Exercice 8 — Régression linéaire

Pour $(0,1),(1,3),(2,4)$, retrouver la pente et l’ordonnée à l’origine en moindres carrés.

**Correction.** Les équations normales donnent $3\theta_0+3\theta_1=8$ et $3\theta_0+5\theta_1=11$. La différence vaut $2\theta_1=3$, donc pente $3/2$; l’interception vaut $(8-4{,}5)/3=7/6$.

### Exercice 9 — Shift

Un test IID est-il une preuve de bonne performance si le déploiement a une distribution d’entrées différente ?

**Correction.** Non. Il estime principalement le risque sous la distribution du test. Si $Q\ne P$, le risque $R_Q$ peut différer; il faut des données d’évaluation représentatives de $Q$, des hypothèses de transfert défendables, ou une analyse de shift.

### Exercice 10 — Perte bornée

Pourquoi la forme standard de Hoeffding ne s’applique-t-elle pas directement à une log-loss non bornée ?

**Correction.** L’inégalité utilisée suppose chaque variable de perte dans un intervalle borné, ici $[0,1]$. $-\log p_\theta(y\mid x)$ peut tendre vers l’infini quand la probabilité attribuée à la vraie classe tend vers zéro. Il faut une autre hypothèse (perte tronquée, queue contrôlée ou autre borne) pour un résultat de concentration.

## XII. Bloc NumPy reproductible

Le bloc résout la régression par moindres carrés, vérifie ses prédictions et sa perte, simule l’estimateur empirique pour un prédicteur fixé afin de contrôler son absence de biais, puis calcule la marge numérique de Hoeffding. L’expérience Monte Carlo vérifie une moyenne sur un grand nombre de réplications; la preuve d’absence de biais reste la démonstration analytique donnée plus haut.

```python
import numpy as np

# Régression affine calculée dans le cours.
x = np.array([0.0, 1.0, 2.0])
y = np.array([1.0, 3.0, 4.0])
X = np.column_stack([np.ones_like(x), x])
theta, residuals, rank, singular_values = np.linalg.lstsq(X, y, rcond=None)
pred = X @ theta
mse = np.mean((pred - y) ** 2)
np.testing.assert_allclose(theta, [7.0 / 6.0, 1.5], rtol=0.0, atol=1e-12)
np.testing.assert_allclose(pred, [7.0 / 6.0, 8.0 / 3.0, 25.0 / 6.0],
                           rtol=0.0, atol=1e-12)
np.testing.assert_allclose(mse, 1.0 / 18.0, rtol=0.0, atol=1e-12)
assert rank == 2

# Estimateur empirique non biaisé en moyenne pour un prédicteur fixé f(x)=0.
# Y ~ Bernoulli(p); perte quadratique (0-Y)^2=Y.
rng = np.random.default_rng(2026)
p = 0.25
n = 50
n_trials = 20_000
labels = rng.binomial(1, p, size=(n_trials, n))
empirical_risks = np.mean(labels ** 2, axis=1)
mc_mean = float(np.mean(empirical_risks))
assert abs(mc_mean - p) < 0.004

# Borne de Hoeffding pour perte dans [0,1], modèle fixé et évaluation IID.
n_eval = 1000
delta = 0.05
epsilon = np.sqrt(np.log(2.0 / delta) / (2.0 * n_eval))
assert 0.042 < epsilon < 0.044
bound = 2.0 * np.exp(-2.0 * n_eval * epsilon**2)
np.testing.assert_allclose(bound, delta, rtol=1e-12, atol=1e-12)

# Gap observé sur deux échantillons finis : 4/100 contre 12/100 erreurs.
train_error = 4.0 / 100.0
test_error = 12.0 / 100.0
gap_observed = test_error - train_error
np.testing.assert_allclose(gap_observed, 0.08, rtol=0.0, atol=1e-15)

print("theta OLS:", theta, "MSE:", mse)
print("moyenne Monte Carlo du risque empirique:", mc_mean, "risque exact:", p)
print("epsilon Hoeffding (n=1000, delta=0.05):", epsilon)
print("gap observé exemple:", gap_observed)
```

## XIII. Périmètre et limites

Le chapitre formalise un problème supervisé standard à données appariées, des risques intégrables, une hypothèse IID fréquente, un objectif régularisé, un protocole train/validation/test et une borne de concentration élémentaire. Il ne couvre pas les bornes uniformes complètes sur des classes de modèles, VC/Rademacher, apprentissage actif, données dépendantes, validation croisée, calibration, causalité, robustesse équitable ou correction générale de décalage de domaine.

La preuve de non-biais concerne un prédicteur fixé; la borne de Hoeffding porte sur une perte bornée et un échantillon IID indépendant de ce prédicteur. Le calcul de régression résout un petit problème empirique; aucun énoncé de généralisation ne suit de ces trois points seuls. Les conclusions d’apprentissage doivent toujours préciser population cible, protocole de partition et hypothèses de collecte.

## Sources consultées et liens vérifiés

Les ressources suivantes ont été consultées et leurs URL/PDF ont répondu HTTP 200. Les notes Stanford définissent espaces, exemples, modèles, risque empirique et une application de Hoeffding à la classification; le cours MIT traite explicitement la généralisation des réseaux profonds; Goodfellow et al. discutent risque d’entraînement, généralisation, partitions et régularisation.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Stanford CS229, *Main Notes* (édition en ligne) | https://cs229.stanford.edu/main_notes.pdf | Formalisation supervisée, régression, classification, IID, erreur empirique et borne de Hoeffding dans le chapitre d’apprentissage statistique |
| MIT OpenCourseWare, 6.7960 *Deep Learning*, lecture 6 “Neural Network Generalization” (Fall 2024) | https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/mit6_7960_f24_lec6.pdf | Généralisation, écart train-population, limites de garanties classiques pour réseaux profonds |
| Goodfellow, I., Bengio, Y. et Courville, A. (2016), *Deep Learning*, chap. 5 “Machine Learning Basics” | https://www.deeplearningbook.org/contents/ml.html | Généralisation, erreur d’entraînement/test, objectifs et concepts d’apprentissage |
| Goodfellow, I., Bengio, Y. et Courville, A. (2016), *Deep Learning*, chap. 7 “Regularization for Deep Learning” | https://www.deeplearningbook.org/contents/regularization.html | Rôle des stratégies de régularisation et distinction entre ajustement et performance test |

## Vérification interne

Le bloc NumPy a été exécuté par l’auteur puis par le reviewer. Les moindres carrés donnent $\theta=(7/6,3/2)$, les prédictions $(7/6,8/3,25/6)$ et la MSE $1/18$. Dans l’expérience seedée, la moyenne de $20\,000$ risques empiriques pour $n=50$ est compatible avec le risque exact $0{,}25$. La marge Hoeffding pour $n=1000$, $\delta=0{,}05$ est $\varepsilon\approx0{,}04294$, et la substitution retrouve exactement la borne $0{,}05$. La revue a vérifié la portée des hypothèses IID, les dix corrigés, le code et les quatre références; aucune correction n’a été nécessaire.
