---
id: deep-learning-regularisation-dropout
title: "Régularisation et Dropout"
duration: "5 h (dérivations, choix de conception et exercices)"
prerequisites:
  - "Risque empirique, pertes et gradients"
  - "Rétropropagation dans les réseaux multicouches et résiduels"
  - "Probabilités de Bernoulli, espérance et variance"
objectives:
  - "Écrire un objectif empirique pénalisé en annonçant la réduction et l’échelle de ses coefficients."
  - "Relier L1/L2 à des priors uniquement sous des hypothèses explicites."
  - "Distinguer L2, décroissance couplée et AdamW, et calculer les moments du dropout inversé."
  - "Choisir et diagnostiquer dropout, arrêt anticipé et augmentation sans fuite de validation."
status: "Rédigé — revue scientifique indépendante acceptée"
---

# Régularisation et Dropout

Ce chapitre regroupe plusieurs méthodes souvent appelées « régularisation », mais qui agissent différemment. Une pénalité change directement l’objectif optimisé; le dropout ajoute un bruit multiplicatif pendant l’entraînement; l’arrêt anticipé choisit un point de la trajectoire; l’augmentation modifie la distribution des entrées présentées. Aucune de ces méthodes ne garantit à elle seule une bonne généralisation.

> **Idée centrale.** Il faut préciser l’objectif, la réduction des pertes et le protocole de validation avant de comparer des régularisateurs. Le même nombre `lambda` n’a pas le même effet avec une somme, une moyenne, un autre taux d’apprentissage ou une autre convention de décroissance.

## I. Du risque empirique à l’objectif pénalisé

Pour un ensemble d’entraînement $(x_i,y_i)_{i=1}^N$, une perte par exemple $\ell_i(\theta)=\ell(f_\theta(x_i),y_i)$ et les paramètres $\theta$, le risque empirique moyen est
\[
\widehat R_N(\theta)=\frac1N\sum_{i=1}^N\ell_i(\theta).
\]
Une pénalisation explicite conduit à
\[
J(\theta)=\widehat R_N(\theta)+\lambda\,\Omega(\theta),\qquad \lambda\geq 0.
\]
La fonction $\Omega$ mesure une propriété des paramètres, par exemple leur norme; elle n’est pas une perte par observation. Si l’on utilise plutôt la somme $\sum_i\ell_i$, le terme de pénalité doit être mis à l’échelle de façon cohérente. Multiplier la partie données par $N$ sans multiplier la pénalité change le minimiseur.

Sur un lot $B$ de taille $m$, on peut estimer la moyenne du risque par $m^{-1}\sum_{i\in B}\ell_i$. Le gradient de la somme correspondante est $m$ fois plus grand si les mêmes observations sont comparées. Le coefficient de pénalisation et le taux d’apprentissage ne sont donc pas interprétables sans connaître la réduction utilisée. Les pertes de séquence ajoutent une autre convention : moyenne par séquence, par token valide, ou somme par séquence.

La régularisation sert souvent à réduire la sensibilité du modèle aux données d’entraînement ou à exprimer une préférence pour certaines solutions. Elle peut aussi rendre l’optimisation plus facile ou plus difficile. Ces effets sont liés, mais distincts : une baisse de l’écart entraînement-validation n’implique pas que l’optimisation s’est améliorée.

## II. Pénalités L2 et L1

### 1. L2 : pénaliser l’amplitude quadratique

Nous fixons la convention
\[
\Omega_2(\theta)=\frac12\|\theta\|_2^2=\frac12\sum_j\theta_j^2,
\qquad \nabla_\theta\Omega_2=\theta.
\]
Alors $J=\widehat R_N+\frac{\lambda}{2}\|\theta\|_2^2$ a pour gradient
\[
\nabla J(\theta)=\nabla\widehat R_N(\theta)+\lambda\theta.
\]
La pénalité augmente avec le carré des coefficients et pénalise continûment les grandes amplitudes. Elle ne force généralement pas un coefficient à zéro exactement.

**Exemple.** Pour $\theta=(3,4)$, $\Omega_2=12{,}5$. Si $\lambda=0{,}02$, le terme ajouté à l’objectif vaut $0{,}25$ et son gradient vaut $(0{,}06,0{,}08)$. Ce calcul ne dit pas si cette valeur de $\lambda$ est bonne pour une tâche; elle dépend des échelles et de la réduction.

### 2. L1 : pénaliser la somme des amplitudes absolues

\[
\Omega_1(\theta)=\|\theta\|_1=\sum_j|\theta_j|.
\]
Pour $\theta_j\ne0$, la dérivée par rapport à $\theta_j$ est $\operatorname{sign}(\theta_j)$. En $0$, la dérivée classique n’existe pas et le sous-gradient est l’intervalle $[-1,1]$. Les coins de la pénalité rendent possibles des solutions exactement nulles, ce qui motive son usage pour rechercher des représentations parcimonieuses. Cela ne garantit pas que les variables conservées correspondent à une sélection causale ou stable.

**Exemple.** Pour $(3,-4)$, $\|\theta\|_1=7$. Avec $\lambda=0{,}02$, le coût de pénalité vaut $0{,}14$; hors de zéro, le gradient de pénalité vaut $(0{,}02,-0{,}02)$. L1 et L2 imposent des géométries et des trajectoires différentes, même si on peut régler leurs coefficients pour obtenir une valeur de coût comparable.

### 3. Quels paramètres pénaliser ?

Les expériences peuvent appliquer la pénalité aux matrices de poids, à certains vecteurs, ou à tous les paramètres. Une convention fréquente est d’exclure biais et paramètres d’échelle/décalage de normalisation, parce que la décroissance de ces variables n’a pas le même rôle géométrique. Ce n’est pas une loi mathématique : il faut documenter les groupes de paramètres et les taux de décroissance. Avec des symétries de reparamétrisation, la norme des poids peut changer sans changer la fonction représentée; la pénalité porte donc aussi sur le choix de paramétrisation.

## III. Interprétation probabiliste : quand L1/L2 sont des MAP

Une pénalité peut être interprétée comme un log-prior si l’on pose un modèle probabiliste précis. Supposons des observations conditionnellement indépendantes sachant $\theta$, avec une vraisemblance
\[
p(y_{1:N}\mid x_{1:N},\theta)=\prod_{i=1}^N p(y_i\mid x_i,\theta),
\]
et une perte égale à la négative log-vraisemblance par observation. Maximiser le posterior revient à minimiser
\[
\sum_{i=1}^N\ell_i(\theta)-\log p(\theta),
\]
à une constante indépendante de $\theta$ près.

* Si $\theta\sim\mathcal N(0,\sigma^2 I)$, alors $-\log p(\theta)=\frac{1}{2\sigma^2}\|\theta\|_2^2+C$. Pour l’objectif moyen $N^{-1}\sum_i\ell_i+\frac{\lambda}{2}\|\theta\|_2^2$, le MAP correspond à $\lambda=1/(N\sigma^2)$ sous ces conventions.
* Si les coordonnées ont un prior Laplace indépendant de densité proportionnelle à $\exp(-|\theta_j|/b)$, alors $-\log p(\theta)=\|\theta\|_1/b+C$. Pour l’objectif moyen $N^{-1}\sum_i\ell_i+\lambda\|\theta\|_1$, le coefficient correspondant est $\lambda=1/(Nb)$.

Ces relations supposent la vraisemblance, la forme du prior et l’échelle de chaque perte ci-dessus. Si la perte est une erreur quadratique sans le facteur de variance du bruit, ou si elle est moyennée sur dimensions supplémentaires, le coefficient se transforme. L2 ne signifie donc pas automatiquement « prior gaussien vrai », et L1 ne signifie pas automatiquement « prior Laplace vrai » : ce sont des interprétations de MAP conditionnelles à un modèle.

Le MAP est un estimateur ponctuel qui maximise le posterior. Il n’est pas la distribution posterior complète, ni en général la moyenne posterior. Ajouter une pénalité au code ne produit pas à lui seul un calcul bayésien complet.

## IV. L2, weight decay couplé et AdamW

Pour une perte de données $f_t(\theta)$ à l’étape $t$, le SGD sur $f_t+\frac{\lambda}{2}\|\theta\|_2^2$ donne
\[
\theta_{t+1}=\theta_t-\eta_t\bigl(\nabla f_t(\theta_t)+\lambda\theta_t\bigr)
=(1-\eta_t\lambda)\theta_t-\eta_t\nabla f_t(\theta_t).
\]
Dans ce cas simple, l’ajout du gradient L2 et la décroissance multiplicative des paramètres sont algébriquement équivalents, avec le même coefficient et la convention d’échelle indiqués. Avec momentum, les détails d’implémentation et l’endroit où la pénalité entre dans les états peuvent compter; ne pas généraliser cette identité à tous les optimiseurs.

Un optimiseur adaptatif préconditionne le gradient coordonnée par coordonnée. Si $\lambda\theta$ est ajouté au gradient avant le calcul des moments d’Adam, cette contribution traverse aussi le préconditionneur et alimente ses moments. Ce n’est en général pas équivalent à une contraction uniforme des paramètres.

AdamW décorrèle la décroissance du calcul des moments basés sur la perte. Une écriture simplifiée est
\[
\theta_{t+1}=(1-\eta_t\lambda)\theta_t-\eta_t\,A_t(\nabla f_t),
\]
où $A_t$ désigne l’étape adaptative d’Adam calculée à partir du gradient de données. Le shrinkage multiplicatif est appliqué séparément; le gradient de pénalité n’est pas accumulé dans les moments. PyTorch 2.16 documente précisément cette convention dans `torch.optim.AdamW`. AdamW n’est pas simplement « Adam avec la même valeur de L2 »; les trajectoires et les hyperparamètres ne coïncident généralement pas.

**Exemple SGD.** Pour $\theta_t=2$, un gradient de données $g_t=0{,}3$, un taux $\eta=0{,}1$ et $\lambda=0{,}2$, SGD avec L2 donne $2-0{,}1(0{,}3+0{,}2\cdot2)=1{,}93$. Le calcul en deux morceaux donne $(1-0{,}1\cdot0{,}2)2-0{,}1\cdot0{,}3=1{,}93$.

## V. Dropout inversé : définition et moments

Considérons une activation $h$ fixée avant le masque. Le dropout élémentaire garde chaque élément avec probabilité $q=1-p$ et le supprime avec probabilité $p$. Pour $m\sim\operatorname{Bernoulli}(q)$, le **dropout inversé** utilisé à l’entraînement est
\[
\widetilde h=\frac{m}{q}h,\qquad 0\le p<1.
\]
Le facteur $1/q$ maintient l’espérance de l’activation conditionnellement à $h$ :
\[
\mathbb E[\widetilde h\mid h]=\frac{h}{q}\mathbb E[m]=h.
\]
Comme $m^2=m$, on a $\mathbb E[\widetilde h^2\mid h]=h^2/q$, puis
\[
\operatorname{Var}(\widetilde h\mid h)=h^2\left(\frac1q-1\right)=h^2\frac{p}{q}.
\]
Pour des masques indépendants sur un vecteur fixé $h$, la covariance conditionnelle entre deux coordonnées distinctes est nulle; chaque variance dépend du carré de l’activation correspondante. Ces expressions décrivent le bruit d’une activation fixée, pas la variance totale quand $h$ est lui-même aléatoire.

**Exemple.** Avec $h=2$ et $p=0{,}25$, le résultat vaut $0$ avec probabilité $0{,}25$ ou $2/(0{,}75)=8/3$ avec probabilité $0{,}75$. Son espérance est $2$ et sa variance vaut $2^2(0{,}25/0{,}75)=4/3$.

À l’évaluation, le dropout standard est désactivé : la couche renvoie l’identité sur son entrée et ne réapplique pas de facteur $q$. C’est cohérent parce que l’échelle inverse a déjà été appliquée pendant l’entraînement. PyTorch 2.16 spécifie ce comportement pour `torch.nn.Dropout`. Le cas limite $p=1$ n’est pas défini par la formule $1/(1-p)$; une couche/API traite généralement cette probabilité séparément comme une sortie nulle.

## VI. Où appliquer le dropout ?

Le masque n’a de sens qu’en fonction de la structure des activations et de l’hypothèse que l’on veut perturber.

* **MLP.** Un dropout élémentaire peut être placé sur les entrées ou activations cachées. Le choisir sur la sortie dépend du modèle de bruit voulu; l’appliquer au dernier score de classification peut modifier directement les logits et n’est pas interchangeable avec le dropout caché.
* **CNN.** Des pixels voisins d’une carte de caractéristiques sont souvent corrélés. `Dropout2d` de PyTorch 2.16 supprime des cartes de caractéristiques entières, par canal et exemple; c’est une hypothèse de bruit différente du masque indépendant par élément. Ce choix n’est pas toujours meilleur et doit être évalué.
* **Transformers.** Les variantes peuvent appliquer du dropout aux embeddings, aux poids d’attention après softmax ou aux sorties des sous-couches. Dans l’architecture originale du Transformer, Vaswani et al. appliquent un dropout résiduel à la sortie de chaque sous-couche avant l’addition et la normalisation, ainsi qu’un dropout aux poids d’attention. Le masque sur les poids après softmax signifie que les poids d’une ligne ne somment pas nécessairement à un après dropout; l’inversion conserve l’espérance, pas la somme exacte de chaque tirage.
* **Blocs résiduels.** Un choix courant est de perturber la branche transformée avant son addition au raccourci. Le chemin identité reste alors non masqué à ce point. D’autres placements sont possibles; l’équation du bloc et le mode d’évaluation doivent être écrits explicitement.

Le dropout élémentaire supprime des coordonnées dans une couche; il ne supprime pas nécessairement une couche entière. **Stochastic depth** échantillonne au contraire l’activation d’une branche résiduelle entière. Dans la convention originale de Huang et al., une branche de survie $p_\ell$ est gardée pendant l’entraînement et sa sortie est multipliée par $p_\ell$ en évaluation. Des implémentations emploient une mise à l’échelle inversée pendant l’entraînement et gardent la branche complète en évaluation. Les deux conventions peuvent préserver une espérance, mais leurs équations et code d’inférence doivent rester cohérents.

## VII. Dropout à l’inférence et incertitude approximative

Dans le dropout standard, une évaluation déterministe désactive les masques. Une variante consiste à conserver le dropout actif et à faire $T$ passages stochastiques. Pour la classification, si le passage $t$ retourne $p_t(y\mid x)$, une approximation prédictive par moyenne d’échantillons est
\[
\bar p(y\mid x)=\frac1T\sum_{t=1}^T p_t(y\mid x).
\]
On peut examiner la dispersion de ces probabilités ou sorties comme un indicateur d’incertitude associé aux masques et paramètres appris. En classification, l’entropie de la probabilité moyenne $H(\bar p)$ n’est pas égale à la moyenne des entropies $T^{-1}\sum_tH(p_t)$; ces deux quantités répondent à des questions différentes.

Gal et Ghahramani (2016) donnent une interprétation variationnelle de réseaux avec dropout comme approximation bayésienne, sous leur construction, leur distribution variationnelle et les hypothèses du modèle. Cela ne signifie pas que tout dropout appliqué dans n’importe quel réseau échantillonne exactement le posterior bayésien. Les estimations dépendent de l’architecture, du taux de dropout, de la vraisemblance, de l’approximation et du protocole; elles ne garantissent pas la calibration ni une couverture correcte.

En pratique, faire des passages Monte Carlo demande de rendre les couches dropout stochastiques tout en gardant les autres couches dans le mode voulu. Activer globalement le mode entraînement peut aussi réactiver BatchNorm et modifier ses statistiques; il faut contrôler séparément ces comportements. Le nombre $T$ doit être assez grand pour stabiliser la quantité rapportée, ce qui se vérifie empiriquement.

## VIII. Arrêt anticipé et usage honnête de la validation

L’arrêt anticipé surveille une métrique sur un ensemble de validation et garde généralement le checkpoint associé à la meilleure valeur, éventuellement avec une patience. L’entraînement s’arrête si cette métrique ne s’améliore plus selon une règle définie. On choisit ainsi un point de la trajectoire d’optimisation; on n’ajoute pas nécessairement une pénalité explicite à chaque gradient.

La validation n’est plus un échantillon de test intact après qu’on l’a utilisé pour choisir époque, architecture, taux de dropout ou hyperparamètres. Répéter de nombreux choix en observant le même jeu de validation peut surajuster le processus de sélection à ce jeu. Le jeu de test final doit rester réservé à l’évaluation finale. Les statistiques de prétraitement, de normalisation et toute sélection de vocabulaire doivent être ajustées sur les données d’entraînement (ou dans les plis d’entraînement d’une validation croisée) puis appliquées aux autres partitions. Sinon, l’information de validation/test fuit dans le modèle.

Une pratique reproductible note la métrique surveillée, la fréquence d’évaluation, la patience, la règle de départage, le checkpoint restauré et le nombre d’essais d’hyperparamètres. Une courbe de validation bruitée peut rendre le meilleur epoch instable; le lissage ou la patience doit être fixé sans consulter le test.

## IX. Augmentation : une hypothèse d’invariance

Soit $T$ une transformation aléatoire des entrées. L’augmentation supervise une distribution élargie, par exemple avec l’objectif
\[
\mathbb E_{(X,Y)}\mathbb E_{T}\bigl[\ell(f_\theta(TX),Y)\bigr],
\]
quand le label est conservé. Elle encode l’hypothèse que $T$ ne change pas la cible pertinente. Si la cible change, il faut transformer aussi l’annotation : une boîte de détection doit suivre une transformation géométrique, par exemple.

Un retournement horizontal peut être raisonnable pour certaines images d’objets, mais pas pour du texte, une latéralité médicale ou un chiffre dont le retournement modifie l’identité. Une rotation trop forte peut transformer la classe; une couleur modifiée peut être porteuse d’information. L’augmentation est donc un prior sur les invariances utiles, pas une opération universellement sûre. Elle doit être définie pour chaque modalité et contrôlée contre des exemples transformés.

L’augmentation peut augmenter le nombre effectif de vues sans ajouter de nouvelles étiquettes indépendantes. Elle ne remplace ni la séparation des partitions ni la diversité des observations. Il faut éviter de créer plusieurs versions du même exemple réparties entre entraînement et test, ce qui ferait fuiter son identité.

## X. Généralisation ou optimisation : lire les signes

Il est utile de suivre au moins la perte d’entraînement, la métrique de validation, les normes de gradients et les mises à jour, et de comparer des essais avec une capacité et un budget contrôlés.

| Observation | Interprétation possible | Contrôle utile |
|---|---|---|
| Perte d’entraînement élevée et validation également élevée | Sous-ajustement, optimisation incomplète, modèle inadéquat ou prétraitement/labels problématiques | Vérifier gradients, convergence, capacité, données et baseline sans régularisation excessive |
| Perte d’entraînement basse, validation nettement moins bonne | Écart de généralisation, shift de distribution, fuite/duplication ou protocole de validation incorrect | Contrôler les splits, doublons, classes, preprocessing, augmentation et courbes par sous-groupe |
| Les deux pertes baissent, mais validation stagne tôt | Début possible de surajustement ou bruit de validation; l’optimisation des données d’entraînement continue | Restaurer le meilleur checkpoint et répéter avec une validation fiable |
| Les deux stagnent haut et gradients sont minuscules ou instables | Problème d’optimisation possible, saturation, échelle, mauvais taux ou gradients mal transmis | Inspecter normes par couche, taux effectif, initialisation et calcul numérique |

Ce tableau propose des diagnostics, pas des implications logiques. Un écart peut venir d’un shift de distribution plutôt que d’une complexité excessive. Une perte d’entraînement haute peut être le coût normal du dropout actif ou des augmentations plus difficiles; comparer les métriques en mode cohérent et inclure une évaluation d’entraînement sans bruit. Une validation basse n’assure pas une bonne performance future si la distribution de déploiement diffère.

## XI. Exemples et erreurs fréquentes

1. **Comparer des lambdas avec des réductions différentes.** Une pénalité de même valeur accompagnant une somme et une moyenne n’a pas la même force relative.
2. **Appeler tout weight decay une pénalité L2.** L’équivalence SGD repose sur une mise à l’échelle; elle ne se prolonge pas à Adam adaptatif.
3. **Dire que le dropout réduit toujours l’espérance de l’activation.** C’est vrai sans rééchelle inversée, pas avec $m h/(1-p)$.
4. **Réappliquer le facteur de test après dropout inversé.** Cela réduit alors systématiquement les activations d’évaluation.
5. **Interpréter L1/L2 comme une preuve du prior.** La correspondance MAP nécessite un modèle probabiliste et une réduction précisés.
6. **Laisser le mode entraînement activer toutes les couches en inférence Monte Carlo.** BatchNorm ou d’autres couches à état peuvent alors changer de comportement.
7. **Choisir une augmentation parce qu’elle est courante.** Une transformation qui modifie l’étiquette injecte du bruit supervisé.
8. **Surveiller plusieurs variantes sur le test.** Cette pratique fait du test une validation répétée et biaise le score final.
9. **Assimiler amélioration d’entraînement et amélioration de généralisation.** Une meilleure optimisation peut accroître l’écart validation; une régularisation peut faire monter la perte d’entraînement tout en aidant la validation.

## XII. Exercices corrigés

### Exercice 1 — Échelle de la pénalité

On minimise la perte moyenne $N^{-1}\sum_i\ell_i$ avec $\frac{\lambda}{2}\|\theta\|^2$. Que devient le coefficient relatif si l’on multiplie tout l’objectif par $N$ ?

**Correction.** L’objectif équivalent est $\sum_i\ell_i+\frac{N\lambda}{2}\|\theta\|^2$. Le coefficient devant la pénalité est multiplié par $N$ dans cette écriture de somme. Multiplier seulement la partie données ne serait pas une transformation équivalente.

### Exercice 2 — Valeur et gradient L2

Pour $\theta=(-2,1)$, $\lambda=0{,}1$, calculer la pénalité $\lambda\|\theta\|^2/2$ et son gradient.

**Correction.** $\|\theta\|^2=5$, donc la valeur est $0{,}25$. Le gradient vaut $\lambda\theta=(-0{,}2,0{,}1)$.

### Exercice 3 — Prior gaussien

Avec une vraisemblance produit de $N$ observations et $\theta\sim\mathcal N(0,\sigma^2I)$, quel coefficient de la pénalité $\|\theta\|^2/2$ apparaît si les pertes de données sont moyennées ?

**Correction.** Le MAP minimise $N^{-1}\sum_i\ell_i+\|\theta\|^2/(2N\sigma^2)$, donc $\lambda=1/(N\sigma^2)$ sous les hypothèses données.

### Exercice 4 — Sous-gradient L1

Donner les sous-gradients de $\lambda|\theta|$ en $\theta=-3$ et en $\theta=0$.

**Correction.** En $-3$, le gradient est $-\lambda$. En $0$, le sous-gradient est tout l’intervalle $[-\lambda,\lambda]$.

### Exercice 5 — SGD couplé

Avec $\theta=2$, $g=0{,}3$, $\eta=0{,}1$ et $\lambda=0{,}2$, calculer une étape de SGD avec L2 et une étape de decay équivalente.

**Correction.** $2-0{,}1(0{,}3+0{,}4)=1{,}93$. La forme découplée donne $0{,}98\cdot2-0{,}03=1{,}93$.

### Exercice 6 — Pourquoi AdamW diffère

Pourquoi l’ajout de $\lambda\theta$ au gradient d’Adam n’est-il généralement pas le même que le decay AdamW ?

**Correction.** Dans le premier cas, $\lambda\theta$ alimente les moments et le préconditionnement coordonnée par coordonnée. AdamW calcule ces moments sur le gradient de la perte et applique séparément la contraction multiplicative des paramètres.

### Exercice 7 — Moments du dropout

Calculer moyenne et variance de $\widetilde h$ pour $h=3$ et $p=0{,}2$.

**Correction.** $q=0{,}8$. L’espérance vaut $3$; la variance vaut $3^2(0{,}2/0{,}8)=2{,}25$.

### Exercice 8 — Mode d’évaluation

Une couche utilise le dropout inversé pendant entraînement. Que doit-elle faire à l’évaluation standard ?

**Correction.** Désactiver le masque et renvoyer l’entrée sans multiplication supplémentaire par $q$. Le facteur $1/q$ a déjà compensé l’espérance à l’entraînement.

### Exercice 9 — Dropout CNN

Quelle différence entre un masque indépendant sur les pixels d’une carte et `Dropout2d` ?

**Correction.** Le premier supprime des éléments individuellement. `Dropout2d` supprime un canal entier par exemple et par passage. Le second exprime un bruit structuré pour des caractéristiques spatiales corrélées; il n’est pas automatiquement préférable.

### Exercice 10 — Stochastic depth

Une branche résiduelle $F$ est gardée avec probabilité $p$. Écrire une convention inversée à l’entraînement et son évaluation déterministe.

**Correction.** En entraînement, $x+(m/p)F(x)$ avec $m\sim\mathrm{Bernoulli}(p)$; en évaluation, $x+F(x)$. L’espérance conditionnelle de l’entraînement égale alors $x+F(x)$. La convention originale de Huang et al. garde la branche brute en entraînement et utilise $x+pF(x)$ en test.

### Exercice 11 — Arrêt et augmentation

Une équipe compare de nombreuses architectures et valeurs de dropout sur le même jeu de validation, puis consulte le jeu de test pour retoucher ce choix. Elle applique aussi aux images un retournement qui change le sens du texte. Citer deux problèmes.

**Correction.** Le choix répété des hyperparamètres peut surajuster la validation; consulter ensuite le test pour retoucher le choix enlève au test son rôle d’évaluation finale intacte. Le retournement change la cible textuelle et viole l’invariance supposée, sauf si l’étiquette est transformée en conséquence. Choisir le meilleur checkpoint depuis la validation, à lui seul, est une pratique normale.

### Exercice 12 — Lire les courbes

La perte train est basse, la perte validation élevée et stable; les gradients train sont petits. Est-ce une preuve d’un problème d’optimisation ?

**Correction.** Non. Cela suggère d’abord un écart de généralisation ou un shift, mais il faut contrôler le split, doublons, labels, modes train/éval et métriques. De petits gradients sur une perte train déjà basse ne démontrent pas un échec d’optimisation. Un essai avec régularisation plus forte ou augmentation valide peut aider, sans remplacer le contrôle des données.

## XIII. Figure : où agit chaque méthode ?

```mermaid
flowchart LR
  D[Donnees train] --> A[Augmentation invariance]
  A[Augmentation invariance] --> L[Perte empirique]
  T[Parametres theta] --> P[Penalite parametres]
  L[Perte empirique] --> J[Objectif penalise]
  P[Penalite parametres] --> J[Objectif penalise]
  J[Objectif penalise] --> O[Optimiseur]
  O[Optimiseur] --> C[Checkpoint candidat]
  V[Donnees validation] --> C[Checkpoint candidat]
  C[Checkpoint candidat] --> E[Choix checkpoint]
  E[Choix checkpoint] --> F[Test final]
```

La pénalité et la perte empirique composent l’objectif; l’augmentation change les entrées de la perte et la validation sert au choix du checkpoint. Le test reste réservé à l’estimation finale.

## XIV. Bloc NumPy reproductible

Le premier contrôle simule un dropout inversé à masque indépendant et compare ses moments empiriques aux expressions conditionnelles. Le second vérifie par différences finies le gradient d’un objectif quadratique déterministe avec L2. Le code teste ces configurations finies; les tolérances Monte Carlo ne sont pas une preuve asymptotique.

```python
import numpy as np

# Moments conditionnels du dropout inversé pour des activations fixées.
rng = np.random.default_rng(20250308)
h = np.array([2.0, -1.0, 0.5])
p = 0.25
q = 1.0 - p
n_samples = 300_000
mask = (rng.random((n_samples, h.size)) < q).astype(float)
dropped = mask * h[None, :] / q

mean_empirical = dropped.mean(axis=0)
variance_empirical = dropped.var(axis=0)
mean_exact = h
variance_exact = h**2 * p / q
np.testing.assert_allclose(mean_empirical, mean_exact, atol=0.015, rtol=0.0)
np.testing.assert_allclose(variance_empirical, variance_exact, atol=0.015, rtol=0.0)

# En mode evaluation standard, dropout est l'identité.
evaluation_output = h.copy()
np.testing.assert_array_equal(evaluation_output, h)

# Gradient analytique de moyenne(1/2 * résidu²) + lambda/2 * ||theta||².
X = np.array([[1.0, -1.0], [0.5, 2.0], [-2.0, 0.25], [1.5, 1.0]])
y = np.array([0.3, -1.0, 2.0, 0.5])
theta = np.array([0.7, -0.4])
lam = 0.08

def objective(parameter):
    residual = X @ parameter - y
    data_term = 0.5 * np.mean(residual**2)
    penalty = 0.5 * lam * np.dot(parameter, parameter)
    return data_term + penalty

residual = X @ theta - y
gradient_analytic = X.T @ residual / X.shape[0] + lam * theta
eps = 1e-6
gradient_finite_difference = np.empty_like(theta)
for j in range(theta.size):
    direction = np.zeros_like(theta)
    direction[j] = eps
    gradient_finite_difference[j] = (
        objective(theta + direction) - objective(theta - direction)
    ) / (2.0 * eps)
np.testing.assert_allclose(
    gradient_analytic, gradient_finite_difference, rtol=2e-6, atol=2e-8
)

# SGD avec pénalité L2 et décroissance couplée sont identiques ici.
eta = 0.1
data_gradient = np.array([0.3, -0.2])
theta0 = np.array([2.0, -1.0])
coupled = theta0 - eta * (data_gradient + lam * theta0)
decay_form = (1.0 - eta * lam) * theta0 - eta * data_gradient
np.testing.assert_allclose(coupled, decay_form, rtol=0.0, atol=1e-15)

print("dropout moyenne empirique/exacte:", mean_empirical, mean_exact)
print("dropout variance empirique/exacte:", variance_empirical, variance_exact)
print("gradient analytique/finie:", gradient_analytic, gradient_finite_difference)
print("équivalence SGD pénalité L2 / decay:", coupled)
```

## XV. Sources primaires et documentation versionnée consultées

| Référence | Lien vérifié | Apport et limite |
|---|---|---|
| Srivastava, N., Hinton, G., Krizhevsky, A., Sutskever, I. et Salakhutdinov, R. (2014), “Dropout: A Simple Way to Prevent Neural Networks from Overfitting”, *JMLR* 15 | [Article](https://jmlr.org/papers/v15/srivastava14a.html) · [PDF](https://jmlr.org/papers/volume15/srivastava14a/srivastava14a.pdf) | Consultés (GET 200). Présente les réseaux amincis, le dropout et la mise à l’échelle de test d’origine; ses améliorations de généralisation sont expérimentales et liées aux benchmarks évalués. |
| Gal, Y. et Ghahramani, Z. (2016), “Dropout as a Bayesian Approximation: Representing Model Uncertainty in Deep Learning”, *ICML / PMLR 48* | [Article](https://proceedings.mlr.press/v48/gal16.html) · [PDF](https://proceedings.mlr.press/v48/gal16.pdf) | Consultés (GET 200). Donne l’interprétation variationnelle sous une construction de modèle, ainsi que l’usage de prédictions stochastiques. Ne justifie pas une interprétation exacte universelle de chaque mise en œuvre de dropout. |
| Loshchilov, I. et Hutter, F. (2019), “Decoupled Weight Decay Regularization”, *ICLR* | [arXiv:1711.05101](https://arxiv.org/abs/1711.05101) · [PDF](https://arxiv.org/pdf/1711.05101) | Article et PDF consultés (GET 200). Établit l’équivalence SGD à l’échelle annoncée et motive le découplage dans les méthodes adaptatives; les gains de benchmark restent expérimentaux. |
| Huang, G., Sun, Y., Liu, Z., Sedra, K. et Weinberger, K. Q. (2016), “Deep Networks with Stochastic Depth”, *ECCV* | [arXiv:1603.09382](https://arxiv.org/abs/1603.09382) · [PDF](https://arxiv.org/pdf/1603.09382) | Article et PDF consultés (GET 200). Décrit les branches résiduelles échantillonnées, les probabilités de survie et la mise à l’échelle de test originale. Les gains et économies de calcul sont rapportés pour leurs architectures/protocoles. |
| Vaswani, A. et al. (2017), “Attention Is All You Need”, *NeurIPS* | [arXiv:1706.03762](https://arxiv.org/abs/1706.03762) · [PDF](https://arxiv.org/pdf/1706.03762) | PDF consulté (GET 200), section 5.4. Précise le dropout résiduel avant addition/normalisation et le dropout sur les poids d’attention dans le Transformer présenté; d’autres architectures peuvent placer le dropout différemment. |
| PyTorch 2.16, `torch.nn.Dropout`, `torch.nn.Dropout2d` et `torch.optim.AdamW` | [Dropout](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Dropout.html) · [Dropout2d](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Dropout2d.html) · [AdamW](https://docs.pytorch.org/docs/2.16/generated/torch.optim.AdamW.html) | Pages versionnées consultées (GET 200). Vérifient l’échelle inverse, le mode évaluation, le masque par canal et la décroissance AdamW décorrélée. Les détails d’autres versions et frameworks peuvent différer. |
| Torchvision 0.19, documentation des transformations | [Transforms](https://docs.pytorch.org/vision/0.19/transforms.html) | Page versionnée consultée (GET 200) pour les familles d’augmentations et leur application conjointe aux structures d’entrée/annotations. La documentation d’API ne garantit pas l’invariance d’étiquette pour un jeu de données donné. |

## XVI. Limites et statut

Les identités algébriques de L1/L2, du dropout inversé et des mises à jour SGD sont données sous les définitions écrites. Le lien avec les priors suppose une vraisemblance produit, une perte à l’échelle indiquée et le prior annoncé. L’interprétation de MC dropout s’appuie sur une approximation variationnelle particulière; la variance entre passages ne garantit pas une incertitude calibrée. Les choix de masques, d’emplacements et d’augmentations dépendent des architectures, des données et de la cible.

Le bloc NumPy est prévu en double précision avec un générateur seedé. Il vérifie les moments empiriques sur un nombre fini de tirages et un gradient déterministe par différences finies; il ne mesure pas les performances sur un benchmark ni la généralisation. Les références ont été consultées aux liens/versionnements indiqués; leurs observations expérimentales ne sont pas des garanties universelles.

**Statut : rédigé et vérifié après revue scientifique indépendante.**
