---
id: math-kullback-leibler-divergence
subject: "01 — Mathématiques appliquées à l'IA"
title: "Divergence de Kullback–Leibler"
duration: "4 h (cours, preuves et exercices)"
prerequisites:
  - "Entropie, entropie croisée et information mutuelle"
  - "Probabilités discrètes, densités et matrices définies positives"
objectives:
  - "Définir KL sur des alphabets discrets et pour des mesures générales, en contrôlant le support."
  - "Démontrer sa non-négativité et caractériser l'égalité."
  - "Calculer KL entre lois normales multivariées et interpréter l'orientation."
  - "Relier KL à la NLL et à l'information mutuelle sans confondre ces objets."
status: "Chapitre rédigé et accepté après revue scientifique indépendante"
---

# Divergence de Kullback–Leibler

> **Ordre des arguments.** Dans $D_{\mathrm{KL}}(P\|Q)$, $P$ est la loi sous laquelle on moyenne et $Q$ la loi de référence à laquelle on compare. Cette orientation fixe les conséquences d'un support manquant et peut changer le résultat. Les calculs utilisent des logarithmes naturels par défaut (nats); la base 2 donne des bits.

## I. Définition discrète et question de support

Pour deux lois $p,q$ sur un même alphabet dénombrable $\mathcal X$,
\[
D_{\mathrm{KL}}(p\|q)=\sum_{x:p(x)>0}p(x)\ln\frac{p(x)}{q(x)}.
\]
La somme peut converger vers une valeur finie ou $+\infty$. Si $p(x)>0$ et $q(x)=0$ pour au moins une valeur, le terme correspondant vaut $+\infty$ et donc $D_{\mathrm{KL}}(p\|q)=+\infty$. Si $p(x)=0$, le terme est défini comme 0, y compris si $q(x)=0$.

**Le support doit être contrôlé avant de simplifier une formule.** Une prédiction qui interdit un résultat observé de probabilité positive sous $P$ entraîne une divergence infinie. Inversement, $Q$ peut avoir une masse où $P$ n'en a pas : ce surplus ne crée pas à lui seul un terme infini dans $D(P\|Q)$, même s'il peut déplacer les masses ailleurs à cause de la normalisation.

**Exemple chiffré.** Soient $p=(0{,}9,0{,}1)$ et $q=(0{,}5,0{,}5)$. Alors
\[
D(p\|q)=0{,}9\ln(1{,}8)+0{,}1\ln(0{,}2)\approx0{,}3681\ \text{nat}.
\]
En inversant les arguments,
\[
D(q\|p)=\tfrac12\ln(0{,}5/0{,}9)+\tfrac12\ln(0{,}5/0{,}1)
\approx0{,}5108\ \text{nat}.
\]
Les valeurs diffèrent; si l'on remplace $q$ par $(1,0)$, $D(p\|q)=+\infty$ parce que $p$ attribue une masse $0{,}1$ au deuxième événement.

## II. Définition mesure-théorique et cas continus

Soient deux mesures de probabilité $P,Q$ sur un même espace mesurable. Si $P$ est absolument continue par rapport à $Q$, noté $P\ll Q$, le théorème de Radon–Nikodym fournit une dérivée $dP/dQ$ et
\[
D_{\mathrm{KL}}(P\|Q)=\int \log\left(\frac{dP}{dQ}\right)\,dP.
\]
Si $P\not\ll Q$, on définit $D_{\mathrm{KL}}(P\|Q)=+\infty$. Même lorsque $P\ll Q$, l'intégrale peut être infinie. L'absolue continuité signifie que tout événement de probabilité nulle sous $Q$ a aussi une probabilité nulle sous $P$; elle n'impose pas que les deux supports soient égaux.

Si $P,Q$ ont des densités $p,q$ par rapport à une même mesure $\mu$ (par exemple Lebesgue), alors
\[
D_{\mathrm{KL}}(P\|Q)=\int_{\{p>0\}}p(x)\log\frac{p(x)}{q(x)}\,d\mu(x),
\]
avec valeur $+\infty$ si $q=0$ sur une région de mesure positive où $p>0$. La formule discrète est le cas où $\mu$ est la mesure de comptage. Le symbole $p(x)$ peut désigner une masse ou une densité selon le contexte; la condition de support demeure la même dans les deux cas.

Le choix de la mesure de référence sert à définir les densités, mais la KL entre les lois est indépendante d'une transformation bijective correctement appliquée aux deux lois : les jacobiens s'annulent dans le rapport. Cela la distingue de l'entropie différentielle prise séparément.

## III. Non-négativité et égalité

### Preuve par Jensen (inégalité de Gibbs)

Supposons $P\ll Q$ et posons $r=dP/dQ$. Comme $u\mapsto u\ln u$ est convexe sur $[0,\infty)$, avec $0\ln0=0$,
\[
D(P\|Q)=\int r\ln r\,dQ
\ge \left(\int r\,dQ\right)\ln\left(\int r\,dQ\right)
=1\ln1=0.
\]
Si l'intégrale est infinie, l'inégalité reste vraie. La stricte convexité implique que l'égalité finie n'est possible que si $r$ est constante $Q$-presque sûrement; puisque $\int r\,dQ=1$, cette constante est 1, donc $P=Q$. Si $P\not\ll Q$, la définition donne l'infini. Ainsi
\[
\boxed{D(P\|Q)\ge0,\qquad D(P\|Q)=0\iff P=Q.}
\]
Pour des lois discrètes, la preuve est la même avec $r(x)=p(x)/q(x)$ et une somme pondérée par $q(x)$; un point avec $p(x)>0,q(x)=0$ est traité par la valeur infinie.

La divergence KL n'est pas une distance : elle est généralement asymétrique et ne satisfait pas, en général, l'inégalité triangulaire. Le terme « divergence » est donc plus précis que « distance ».

### Changement de base

Pour une base $b>1$,
\[
D_b(P\|Q)=\int\log_b\left(\frac{dP}{dQ}\right)dP
=\frac{D_{\ln}(P\|Q)}{\ln b}.
\]
Changer des nats en bits multiplie la valeur par $1/\ln2$. La positivité, l'égalité et le classement des divergences ne changent pas.

## IV. Règle de chaîne

Pour des lois jointes discrètes $P_{XY},Q_{XY}$, avec les conditions de support nécessaires, la factorisation conditionnelle donne
\[
\boxed{D(P_{XY}\|Q_{XY})
=D(P_X\|Q_X)+\mathbb E_{X\sim P_X}\left[D(P_{Y\mid X}\|Q_{Y\mid X})\right]}.
\]
**Dérivation.** Dans les cas où les masses sont positives,
\[
\log\frac{p(x,y)}{q(x,y)}
=\log\frac{p_X(x)}{q_X(x)}
+\log\frac{p(y\mid x)}{q(y\mid x)}.
\]
Prendre l'espérance sous $P_{XY}$ donne la somme d'une divergence marginale et d'une moyenne de divergences conditionnelles. Si une masse positive sous $P$ est absente sous $Q$, le membre joint vaut l'infini; les hypothèses de support doivent être suivies dans la version étendue de l'identité. Le résultat s'étend aux mesures via les dérivées de Radon–Nikodym et les noyaux conditionnels lorsque ceux-ci existent.

La règle de chaîne explique pourquoi ajuster un modèle joint peut être décomposé en une partie marginale et une partie conditionnelle. Elle ne justifie pas une factorisation en produits indépendants sans l'hypothèse correspondante.

## V. KL entre deux normales multivariées

Soient, en dimension $d$,
\[
P=\mathcal N(\mu_P,\Sigma_P),\qquad Q=\mathcal N(\mu_Q,\Sigma_Q),
\]
avec $\mu_P,\mu_Q\in\mathbb R^d$ et $\Sigma_P,\Sigma_Q$ symétriques **définies positives**. Ces hypothèses garantissent des densités ordinaires non singulières et l'existence de $\Sigma_Q^{-1}$ et $\log\det\Sigma_P,\log\det\Sigma_Q$. Alors
\[
\boxed{
D(P\|Q)=\frac12\left[
\operatorname{tr}(\Sigma_Q^{-1}\Sigma_P)
+(\mu_Q-\mu_P)^\top\Sigma_Q^{-1}(\mu_Q-\mu_P)
-d+\ln\frac{\det\Sigma_Q}{\det\Sigma_P}
\right].}
\]
La direction est visible dans les termes portant $Q^{-1}$ et dans le rapport des déterminants. Pour des covariances singulières, cette formule de densité ne s'applique pas; il faut repartir de l'absolue continuité des mesures, et la KL peut être infinie.

**Dérivation.** Sous $P$, la différence des log-densités est
\[
\log\frac{p(x)}{q(x)}
=\frac12\ln\frac{\det\Sigma_Q}{\det\Sigma_P}
-\frac12(x-\mu_P)^\top\Sigma_P^{-1}(x-\mu_P)
+\frac12(x-\mu_Q)^\top\Sigma_Q^{-1}(x-\mu_Q).
\]
On utilise $\mathbb E_P[(X-\mu_P)^\top\Sigma_P^{-1}(X-\mu_P)]=d$ et, avec $\delta=\mu_Q-\mu_P$,
\[
\mathbb E_P[(X-\mu_Q)^\top\Sigma_Q^{-1}(X-\mu_Q)]
=\operatorname{tr}(\Sigma_Q^{-1}\Sigma_P)+\delta^\top\Sigma_Q^{-1}\delta.
\]
L'espérance de la différence donne la formule. Chaque terme résulte de la covariance et de la moyenne de $X$ sous $P$.

**Exemple chiffré.** Prenons $P=\mathcal N((0,0)^\top,I_2)$ et $Q=\mathcal N((1,0)^\top,\operatorname{diag}(2,1))$. Alors $\det\Sigma_P=1$, $\det\Sigma_Q=2$, $\operatorname{tr}(\Sigma_Q^{-1}\Sigma_P)=1{,}5$ et le terme quadratique des moyennes vaut $0{,}5$. Par conséquent,
\[
D(P\|Q)=\tfrac12(1{,}5+0{,}5-2+\ln2)=\tfrac12\ln2\approx0{,}3466\ \text{nat}.
\]
Dans le sens inverse, la formule donne $D(Q\|P)=1-\tfrac12\ln2\approx0{,}6534$ nat. Les deux lois ont même dimension et support ambiant, mais la dispersion et l'orientation ne sont pas interchangeables.

Pour le cas scalaire, avec variances $s_P^2,s_Q^2>0$,
\[
D(P\|Q)=\frac12\left[\frac{s_P^2}{s_Q^2}
+\frac{(\mu_P-\mu_Q)^2}{s_Q^2}-1
+\ln\frac{s_Q^2}{s_P^2}\right].
\]
Cette formule est utile pour diagnostiquer une différence de moyenne et une différence d'échelle séparément.

## VI. Orientation forward/reverse et Jensen–Shannon

### 1. Deux orientations, deux questions

On appelle souvent **forward KL** $D(P\|Q)$ lorsque $P$ est la cible et $Q$ l'approximation. L'espérance est prise sous $P$ : une région de masse importante sous $P$ que $Q$ couvre mal coûte cher. Dans des problèmes où la famille $Q$ est limitée, cela tend à favoriser une approximation couvrant plusieurs régions de masse.

La **reverse KL** $D(Q\|P)$ moyenne sous l'approximation $Q$. Mettre de la masse de $Q$ là où $P$ est presque nul est pénalisé fortement; quand $P$ est multimodale et $Q$ est forcée à être unimodale, l'optimisation reverse peut préférer une seule des zones de haute densité. On qualifie souvent ces tendances de « mass-covering » et « mode-seeking ».

Ce sont des tendances, pas des théorèmes universels sur chaque couple de lois. Elles dépendent de la famille d'approximation, du support, des contraintes et de l'optimiseur. Le bon choix de sens dépend de la tâche : couverture de la masse, approximation locale, échantillonnage, prédiction ou calcul variationnel.

### 2. Jensen–Shannon : symétriser avec un mélange

Pour deux lois $P,Q$ et $M=(P+Q)/2$, on définit
\[
\operatorname{JS}(P,Q)=\tfrac12D(P\|M)+\tfrac12D(Q\|M).
\]
Elle est symétrique, non négative et finie pour deux lois discrètes sur un alphabet commun fini, même si leurs supports sont disjoints. En logarithmes naturels, $0\le\operatorname{JS}(P,Q)\le\ln2$; en base 2, la borne vaut 1 bit.

Pour justifier la borne, tirer un indicateur $C$ uniforme dans $\{0,1\}$, puis $X\mid C=0\sim P$ et $X\mid C=1\sim Q$. La loi marginale de $X$ est $M$ et $I(C;X)=\operatorname{JS}(P,Q)$. Comme $I(C;X)\le H(C)=\ln2$, on obtient la borne. Pour deux masses ponctuelles distinctes, $P=(1,0)$ et $Q=(0,1)$, le mélange est $M=(1/2,1/2)$ et JS vaut exactement $\ln2$ nat (1 bit). Dans de nombreuses définitions, la racine carrée de JS est une métrique; JS elle-même demeure une divergence.

## VII. Liens avec NLL et information mutuelle

Si $P$ est une distribution cible discrète et $Q$ un modèle de probabilités, l'espérance de la négative log-vraisemblance sous $P$ est l'entropie croisée :
\[
\mathbb E_{X\sim P}[-\log q(X)]=H(P)+D(P\|Q).
\]
Minimiser la NLL populationnelle par rapport à $Q$ est donc équivalent à minimiser $D(P\|Q)$, si $P$ est fixé et si le modèle peut atteindre la cible. Sur un échantillon, la NLL empirique est une estimation aléatoire de cette moyenne et peut refléter un biais d'échantillonnage ou un mauvais support.

Pour des variables aléatoires $X,Y$,
\[
I(X;Y)=D(P_{XY}\|P_X\otimes P_Y).
\]
L'information mutuelle est donc une KL particulière qui compare la loi jointe au produit des marginales; elle vaut zéro si et seulement si $X$ et $Y$ sont indépendantes (dans le cadre où cette divergence est définie). KL générale compare deux lois choisies; MI impose cette paire particulière. Aucune des deux quantités n'est causale en elle-même.

Pour des lois continues ayant des densités, l'identité NLL = entropie différentielle + KL est valable si les entropies et intégrales correspondantes sont finies. Il est souvent plus prudent de définir directement la divergence par la mesure ou les densités plutôt que de soustraire des entropies infinies.

## VIII. Figure de synthèse

```mermaid
flowchart LR
  P[Distribution cible P] -->|évalue log p/q sous P| F[Forward KL D(P || Q)]
  Q[Approximation Q] --> F
  Q -->|évalue log q/p sous Q| R[Reverse KL D(Q || P)]
  P --> R
  F --> O[Ordre des lois et support changent la pénalité]
  R --> O
  P --> M[Mélange M = (P + Q) / 2]
  Q --> M
  P --> J[JS = moyenne des KL vers M]
  Q --> J
  M --> J
```

La représentation des deux orientations rappelle que l'argument placé à gauche détermine la loi d'espérance. Le mélange $M$ rend la Jensen–Shannon symétrique et évite les supports disjoints infinis dans le cas discret fini.

## IX. Erreurs fréquentes

1. **Oublier l'ordre de $D(P\|Q)$.** L'espérance est sous $P$; intervertir les lois change souvent la valeur et les événements qui rendent la divergence infinie.
2. **Ignorer les supports.** Si $P$ autorise une région que $Q$ exclut, la KL est infinie; ajouter un epsilon dans le code change le modèle et la valeur.
3. **Chercher à interpréter chaque terme comme positif.** Les termes $p\log(p/q)$ peuvent être négatifs; c'est leur somme/intégrale qui est non négative.
4. **Appeler KL une distance.** Elle est asymétrique et n'a pas en général d'inégalité triangulaire.
5. **Comparer des valeurs exprimées dans des bases différentes.** Les nats et les bits diffèrent d'un facteur $\ln2$.
6. **Utiliser la formule gaussienne avec une covariance singulière.** Inverse et logarithme du déterminant nécessitent ici des matrices définies positives.
7. **Affirmer que forward KL est toujours mass-covering ou reverse KL toujours mode-seeking.** Ce sont des tendances liées à une famille d'approximation et à une optimisation, pas des identités générales.
8. **Confondre KL, entropie croisée et information mutuelle.** NLL populationnelle se décompose en entropie cible + KL; MI est la KL entre jointe et produit des marginales.
9. **Lire KL ou MI comme causalité.** Elles décrivent un écart de distributions ou une dépendance statistique, sans orientation causale.
10. **Faire confiance à une estimation empirique sans incertitude.** Support rare, petit échantillon et régularisation des probabilités influencent fortement les estimations de KL.

## X. Exercices progressifs et corrigés

### Exercice 1 — Calcul discret et changement de base

Pour $p=(0{,}9,0{,}1)$ et $q=(0{,}5,0{,}5)$, calculer $D(p\|q)$ en nats et en bits.

**Correction.** En nats, $0{,}9\ln1{,}8+0{,}1\ln0{,}2\approx0{,}3681$. En bits, diviser par $\ln2$, ce qui donne environ $0{,}5309$ bit.

### Exercice 2 — Support manquant

Avec $p=(0{,}1,0{,}9)$ et $q=(1,0)$, déterminer $D(p\|q)$.

**Correction.** La seconde catégorie a $p_2=0{,}9>0$ et $q_2=0$; la divergence vaut $+\infty$.

### Exercice 3 — Égalité dans Gibbs

Dans quel cas $D(P\|Q)=0$ ? Peut-elle valoir zéro pour deux lois différentes?

**Correction.** Sous absolue continuité, Jensen est une égalité seulement si $dP/dQ$ est constant $Q$-p.s.; sa moyenne impose la constante 1, donc $P=Q$. Si l'absolue continuité échoue, KL vaut $+\infty$. Deux lois différentes ne donnent donc pas une KL nulle.

### Exercice 4 — Règle de chaîne

Soient des lois jointes factoriées $P_{XY}=P_XP_{Y|X}$ et $Q_{XY}=Q_XQ_{Y|X}$ avec supports compatibles. Écrire la décomposition de $D(P_{XY}\|Q_{XY})$.

**Correction.** $D(P_{XY}\|Q_{XY})=D(P_X\|Q_X)+\mathbb E_{X\sim P_X}[D(P_{Y|X}\|Q_{Y|X})]$. Elle vient de la décomposition du log-rapport en rapport marginal et rapport conditionnel.

### Exercice 5 — KL gaussienne isotrope

Calculer $D(\mathcal N(0,I_2)\|\mathcal N(0,4I_2))$ en nats.

**Correction.** Les moyennes coïncident et les deux dimensions ont variances 1 et 4. La formule donne $\frac12[2(1/4)-2+\ln(16/1)]=\frac12[0{,}5-2+\ln16]\approx0{,}6363$ nat.

### Exercice 6 — KL normale multivariée chiffrée

Pour $P=\mathcal N((0,0)^\top,I_2)$ et $Q=\mathcal N((1,0)^\top,\operatorname{diag}(2,1))$, calculer $D(P\|Q)$.

**Correction.** $\operatorname{tr}(\Sigma_Q^{-1}\Sigma_P)=1{,}5$, le terme quadratique des moyennes vaut $0{,}5$, $d=2$ et $\ln(\det\Sigma_Q/\det\Sigma_P)=\ln2$. Donc $D=\frac12\ln2\approx0{,}3466$ nat.

### Exercice 7 — Jensen–Shannon sur supports disjoints

Pour $P=(1,0)$ et $Q=(0,1)$, calculer JS en nats.

**Correction.** $M=(1/2,1/2)$. Chacune des KL $D(P\|M)$ et $D(Q\|M)$ vaut $\ln2$; leur moyenne vaut donc $\ln2\approx0{,}6931$ nat, finie et symétrique.

### Exercice 8 — Information mutuelle

Écrire $I(X;Y)$ comme une divergence KL et donner la condition pour laquelle elle est nulle.

**Correction.** $I(X;Y)=D(P_{XY}\|P_X\otimes P_Y)$. Par non-négativité et condition d'égalité, elle est nulle exactement lorsque $P_{XY}=P_X\otimes P_Y$, donc lorsque $X$ et $Y$ sont indépendantes.

### Exercice 9 — Orientation forward/reverse

Une cible $P$ est une mixture bimodale et la famille des approximations $Q$ ne contient que des normales unimodales. Quelle différence qualitative est souvent observée entre $D(P\|Q)$ et $D(Q\|P)$?

**Correction.** Forward KL prend son espérance sous la cible et pénalise les régions de masse de $P$ que $Q$ laisse mal couvertes; elle tend donc à couvrir davantage de masse dans cette famille restreinte. Reverse KL moyenne sous $Q$ et pénalise le placement de $Q$ dans des zones où $P$ est faible; elle peut préférer une seule mode. Ce sont des tendances de l'optimisation sous cette restriction, non des garanties universelles.

## XI. Bloc NumPy/SciPy reproductible

Les assertions vérifient KL discrète et son asymétrie, l'infini associé à un support manquant, Jensen–Shannon, la règle de chaîne et la formule normale multivariée.

```python
import numpy as np
from scipy.stats import entropy

# KL discrète, unités nats, et asymétrie.
p = np.array([0.9, 0.1])
q = np.array([0.5, 0.5])
kl_pq = entropy(p, q)  # log naturel par défaut
kl_qp = entropy(q, p)
np.testing.assert_allclose(kl_pq, 0.3680642071684971)
np.testing.assert_allclose(kl_qp, 0.5108256237659907)
assert not np.isclose(kl_pq, kl_qp)

# Support manquant : P attribue une masse positive où Q vaut zéro.
kl_infinite = entropy([0.1, 0.9], [1.0, 0.0])
assert np.isinf(kl_infinite)

# Jensen-Shannon pour deux masses ponctuelles disjointes.
p_disjoint = np.array([1.0, 0.0])
q_disjoint = np.array([0.0, 1.0])
mix = 0.5 * (p_disjoint + q_disjoint)
js = 0.5 * entropy(p_disjoint, mix) + 0.5 * entropy(q_disjoint, mix)
np.testing.assert_allclose(js, np.log(2.0))

# Règle de chaîne D(P_XY || Q_XY) = D(P_X || Q_X) + E_P D(P_Y|X || Q_Y|X).
Pxy = np.array([[0.2, 0.3], [0.1, 0.4]])
Qxy = np.array([[0.1, 0.4], [0.3, 0.2]])
Px, Qx = Pxy.sum(axis=1), Qxy.sum(axis=1)
kl_joint = entropy(Pxy.ravel(), Qxy.ravel())
kl_marginal = entropy(Px, Qx)
kl_conditional = sum(
    Px[i] * entropy(Pxy[i] / Px[i], Qxy[i] / Qx[i])
    for i in range(Px.size)
)
np.testing.assert_allclose(kl_joint, kl_marginal + kl_conditional)

# KL normale multivariée avec deux covariances définies positives.
mu_p = np.array([0.0, 0.0])
mu_q = np.array([1.0, 0.0])
Sigma_p = np.eye(2)
Sigma_q = np.diag([2.0, 1.0])
def kl_gaussian(mu0, cov0, mu1, cov1):
    d = mu0.size
    delta = mu1 - mu0
    sign0, logdet0 = np.linalg.slogdet(cov0)
    sign1, logdet1 = np.linalg.slogdet(cov1)
    assert sign0 > 0 and sign1 > 0
    trace_term = np.trace(np.linalg.solve(cov1, cov0))
    mean_term = delta @ np.linalg.solve(cov1, delta)
    return 0.5 * (trace_term + mean_term - d + logdet1 - logdet0)

np.testing.assert_allclose(kl_gaussian(mu_p, Sigma_p, mu_q, Sigma_q), 0.5 * np.log(2.0))
np.testing.assert_allclose(kl_gaussian(mu_q, Sigma_q, mu_p, Sigma_p), 1.0 - 0.5 * np.log(2.0))

print("Toutes les assertions KL passent.")
```

## XII. Périmètre et limites

Le chapitre développe KL pour les lois discrètes, les mesures absolument continues et les densités continues, la règle de chaîne, le cas gaussien non singulier, les orientations forward/reverse et Jensen–Shannon. Il ne couvre pas en détail les bornes de Pinsker, la théorie asymptotique des estimateurs de divergence, les divergences de Rényi, les objectifs adversariaux, les divergences conditionnelles dans des espaces généraux, ni les calculs numériques de Monte-Carlo à grande dimension.

La KL peut être infinie et les estimations finies dépendent du lissage, du modèle et du support observé. Les divergences estimées à partir de données rares sont incertaines; remplacer des zéros par un epsilon est une modification explicite du modèle, pas une simple identité algébrique. La formule gaussienne exige des covariances définies positives; les cas dégénérés demandent une analyse de support. Forward/reverse KL ont des comportements qualitatifs dépendant de la famille approximante et de l'optimisation. Une faible KL empirique n'établit ni causalité, ni bon calibrage hors échantillon, ni qualité sémantique.

## Sources consultées et liens vérifiés

Les références suivantes ont été consultées le 27 décembre 2026; les pages et PDF ont répondu HTTP GET 200. Les chapitres MIT ont servi pour la définition mesure-théorique et discrète de KL, le support, l'inégalité de Gibbs, l'information mutuelle et les règles de chaîne. La documentation SciPy décrit les fonctions de calcul utilisées dans le bloc; les dérivations gaussiennes et exemples sont établis dans ce chapitre.

| Référence | URL | Utilisation et portée |
|---|---|---|
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 1: “Information measures: Entropy and divergence” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/2243edffb30f57181ed97dcb77691580_MIT6_441S16_chapter_1.pdf | Définition KL, support, absolue continuité, changement de mesure et entropie |
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 2: “Information measures: Mutual information” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/184197ca5d5418da2415d37e929860b9_MIT6_441S16_chapter_2.pdf | Règle de chaîne, information mutuelle, indépendance et traitement des données |
| SciPy, `scipy.stats.entropy` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.entropy.html | Entropie, KL discrète, gestion de la base logarithmique et normalisation |

## Vérification interne

Le bloc NumPy/SciPy passe. Les calculs discrets et gaussiens, la règle de chaîne, Jensen–Shannon et les neuf corrigés ont été vérifiés. La revue indépendante confirme les supports, les preuves, l’orientation forward/reverse et les trois références sans demander de correction. Rapport : `reviews/divergence-de-kullback-leibler-review.md`.
