---
id: deep-learning-inductive-biases
title: "Biais inductifs"
duration: "4 h (définitions, symétries, architectures et exercices)"
prerequisites:
  - "Apprentissage supervisé, fonctions de prédiction et risque empirique"
  - "Réseaux convolutionnels, attention et graphes"
  - "Probabilités élémentaires et espérance conditionnelle"
objectives:
  - "Définir un biais inductif comme un ensemble d’hypothèses ou de préférences qui guide la généralisation."
  - "Distinguer invariance et équivariance et préciser le groupe d’actions concerné."
  - "Relier MLP, convolutions, attention, graphes et encodages positionnels aux structures qu’ils favorisent."
  - "Séparer biais de représentation, biais algorithmique et biais statistique, puis évaluer leur adéquation sous décalage de distribution."
status: "Rédigé — revue scientifique indépendante acceptée"
---

# Biais inductifs

> **Idée centrale.** Un modèle ne peut pas déduire une règle générale de quelques exemples sans hypothèse sur les fonctions plausibles. Architecture, objectif, algorithme d’optimisation et données fournissent ces préférences. Un biais utile rend les régularités pertinentes plus faciles à apprendre; un biais mal adapté peut supprimer une information nécessaire.

## I. Qu’est-ce qu’un biais inductif ?

Un apprentissage supervisé reçoit un échantillon fini $S=\{(x_i,y_i)\}_{i=1}^n$ et choisit une fonction de prédiction $f_S$. Une infinité de fonctions peuvent coïncider sur les exemples observés tout en donnant des prédictions différentes ailleurs. Le mécanisme qui départage ces fonctions constitue un **biais inductif** : des contraintes ou préférences qui permettent d’extrapoler au-delà de $S$.

On peut formaliser le pipeline par
\[
S\;\longmapsto\;\mathcal A(S;\mathcal H,\lambda,\xi)\;=\;f_S,
\]
où $\mathcal H$ est la famille de fonctions représentables, $\lambda$ regroupe les choix d’objectif ou de régularisation et $\xi$ les choix de l’algorithme (initialisation, ordre des lots, nombre d’itérations, etc.). Deux pipelines peuvent employer la même architecture et produire des prédicteurs différents; deux architectures peuvent aussi favoriser des fonctions différentes même après une optimisation identique.

Un biais **dur** interdit certaines fonctions ou identifie exactement des entrées équivalentes. Un biais **souple** rend certaines fonctions moins coûteuses ou plus faciles à apprendre sans les imposer strictement. Le partage de poids d’une convolution est une contrainte structurelle; une augmentation par translations est plutôt une pression statistique induite par les exemples transformés. Le terme « biais » désigne ici une hypothèse d’apprentissage, pas à lui seul un biais social ou une erreur systématique de mesure.

## II. Biais et variance : une décomposition précise

Le mot *biais* a aussi un sens statistique précis. Fixons une entrée $x$. Supposons
\[
Y=f^*(x)+\epsilon,\qquad \mathbb E[\epsilon\mid x]=0,
\qquad \operatorname{Var}(\epsilon\mid x)=\sigma^2(x),
\]
et que l’échantillon d’entraînement $S$ soit indépendant du bruit du nouvel exemple de test. Pour une perte quadratique, l’erreur moyenne sur les jeux d’entraînement et les labels de test se décompose exactement ainsi :
\[
\mathbb E_{S,Y\mid x}\!\left[(f_S(x)-Y)^2\right]
=\underbrace{\left(\mathbb E_S[f_S(x)]-f^*(x)\right)^2}_{\text{biais statistique au carré}}
+\underbrace{\operatorname{Var}_S(f_S(x))}_{\text{variance entre échantillons}}
+\underbrace{\sigma^2(x)}_{\text{bruit irréductible}}.
\]
Pour le voir, écrire $f_S-Y=(f_S-\mathbb E_S f_S)+(\mathbb E_S f_S-f^*)-\epsilon$; les termes croisés ont une espérance nulle sous les hypothèses données.

Cette décomposition n’affirme pas que « moins de biais donne toujours une meilleure généralisation ». Une famille plus contrainte peut avoir une erreur de représentation élevée mais être peu sensible à l’échantillon. Une famille riche peut diminuer cette erreur et augmenter la variance, ou être stabilisée par les données et l’algorithme. Dans certains régimes surparamétrés, le risque ne suit pas une simple courbe en U et peut présenter une double descente. Biais inductif et biais statistique sont liés dans l’analyse d’un estimateur, mais ce ne sont pas des synonymes : une architecture encode des préférences, tandis que le biais statistique mesure une espérance de prédiction moins la cible.

On distingue également l’erreur d’approximation (limitation de $\mathcal H$), l’erreur d’estimation (variation due à $S$) et l’erreur d’optimisation (écart causé par la procédure de résolution). Modifier une normalisation ou augmenter le temps d’entraînement peut changer l’erreur d’optimisation sans changer l’ensemble des fonctions représentables. Ces termes peuvent interagir; ils ne s’additionnent pas automatiquement dans une décomposition universelle.

### Mini-exemple : variabilité entre jeux d’entraînement

À un point $x$ fixé, supposons que quatre jeux d’entraînement équiprobables donnent les prédictions $2,3,3,4$, tandis que $f^*(x)=3$. Leur moyenne vaut $3$, donc le biais statistique est nul. La variance (avec la loi de probabilité de ces quatre jeux, donc diviseur 4) vaut
\[
\tfrac14\bigl((2-3)^2+(3-3)^2+(3-3)^2+(4-3)^2\bigr)=0{,}5.
\]
Le risque quadratique attendu contre la fonction $f^*$ vaut alors $0{,}5$. Si le bruit de test a variance $0{,}2$, l’erreur attendue contre $Y$ vaut $0{,}7$. Il s’agit d’une moyenne sur des entraînements hypothétiques, pas de l’erreur d’un unique modèle déjà entraîné.

## III. Symétrie, invariance et équivariance

Soit $G$ un groupe de transformations. Il agit sur les entrées par $T_g$ et éventuellement sur les sorties par $\rho_g$. Une prédiction est **invariante** si
\[
f(T_gx)=f(x)\quad\text{pour tout }g\in G.
\]
Elle est **équivariante** si transformer l’entrée transforme la sortie de manière correspondante :
\[
f(T_gx)=\rho_g f(x)\quad\text{pour tout }g\in G.
\]
L’invariance est le cas où l’action sur la sortie est l’identité. Ces égalités sont des propriétés mathématiques exactes d’un opérateur, si elles tiennent pour toutes les entrées et transformations spécifiées. Dans les données, une relation peut n’être qu’approximative.

Le choix dépend de la sémantique de la cible. Si l’on classe une image de chat quelle que soit sa position, la classe devrait rester inchangée : l’objectif est invariant aux translations pertinentes. Si l’on prédit le masque de segmentation, le masque doit se déplacer avec l’image : la prédiction est équivariante. Si l’on prédit les coordonnées d’un objet, une translation de l’image doit induire une translation correspondante des coordonnées.

### Convolutions et translations

Une convolution partage le même noyau à toutes les positions. Sur une grille infinie ou périodique, et avec stride 1, l’opérateur convolutionnel commute avec les translations entières : décaler l’entrée décale la carte de caractéristiques. C’est une **équivariance**, pas une invariance. Un pooling global peut ensuite rendre une sortie de classification invariante si la carte translatée ne subit ni perte ni effet de bord.

Sur une image finie, une transformation qui coupe des pixels, le padding, le stride, le sous-échantillonnage et les opérations aux bords peuvent rompre l’égalité exacte. Une architecture CNN possède donc un biais de localité et de partage des poids, avec une équivariance de translation exacte seulement sous les conventions et le domaine appropriés. Une grande translation d’un objet peut aussi changer le label d’une tâche de localisation ou de cadrage.

### Permutations : ensembles, séquences et graphes

Un ensemble n’a pas d’ordre intrinsèque. Si une permutation $\pi$ réordonne les éléments, une prédiction d’ensemble devrait souvent vérifier
\[
f(\pi X)=f(X),
\]
tandis qu’une prédiction par élément devrait réordonner ses sorties de la même façon : $F(\pi X)=\pi F(X)$. Les fonctions de type Deep Sets utilisent une agrégation symétrique, par exemple $f(X)=\rho(\sum_i\phi(x_i))$, ce qui rend l’invariance à la permutation explicite.

Un graphe est également indépendant de l’ordre arbitraire dans lequel on stocke ses nœuds. Si $P$ est une matrice de permutation, le renommage cohérent transforme les attributs en $PX$ et l’adjacence en $PAP^\top$. Une couche de message passing partage ses règles entre nœuds et agrège les voisins par une opération symétrique (somme, moyenne ou maximum); ses sorties de nœuds sont alors équivariantes à ce renommage. Un pooling symétrique des nœuds donne un prédicteur de graphe invariant. Ajouter un identifiant de nœud arbitraire ou un encodage dépendant de l’ordre peut casser cette propriété.

Pour une séquence, l’ordre porte souvent de l’information. Une attention auto-régressive sans autre information de position ne dispose pas d’une représentation explicite de l’ordre; les encodeurs attentionnels sans position sont équivariants aux permutations de tokens si les masques et les opérations sont permutés de manière cohérente. Un masque causal fixe, le padding ou des identifiants de position rendent le problème différent et peuvent briser l’équivariance aux permutations arbitraires.

## IV. Ce que favorisent les architectures

| Architecture ou choix | Biais structurel favorisé | Ce qu’il ne garantit pas |
|---|---|---|
| MLP dense sur une image aplatie | interactions globales et dépendance aux coordonnées d’entrée | aucune équivariance intégrée aux translations ou permutations des pixels |
| Convolution | localité, partage de poids et équivariance de translation sous conditions | invariance exacte aux translations sur toute image finie |
| Attention sans position | interactions globales entre éléments; équivariance aux permutations sous masque compatible | compréhension de l’ordre d’une séquence |
| Attention avec position | interactions globales combinées à des indices ou relations de position | extrapolation correcte à toute longueur ou géométrie non vue |
| Réseau de graphes par message passing | échanges locaux selon les arêtes, partage entre nœuds et équivariance au renommage des nœuds | distinction de toutes les structures de graphes possibles; les MPNN usuels ont une limite expressive reliée au test 1-WL sous les hypothèses étudiées par Xu et al. (2019), et ne sont pas invariants à toute transformation géométrique |

Une MLP dense peut apprendre une règle invariante si les données et l’optimisation la conduisent à cette solution; elle ne la force pas. Une convolution limite les paramètres indépendants et encode que des motifs locaux semblables sont pertinents à plusieurs positions. Ce partage peut améliorer l’efficacité d’échantillonnage lorsque cette hypothèse convient, et limiter la flexibilité si le même motif devrait être interprété différemment selon la position.

L’attention calcule des interactions dont les poids dépendent du contenu, souvent sur toutes les positions. Sans encodage ni masque positionnel, permuter les tokens permute les représentations de sortie plutôt que de les laisser suivre une notion d’ordre. Dans le Transformer original, des encodages positionnels sont ajoutés aux embeddings de tokens. Des encodages absolus fournissent un signal d’index; les représentations relatives de Shaw et al. (2018) et les rotations de phase RoPE de Su et al. (2021) encodent des relations de position. Le type d’encodage change les symétries conservées, les longueurs extrapolables et les dépendances aux limites; le mot « attention » ne détermine pas à lui seul ces propriétés.

## V. Biais de représentation, d’algorithme et de données

Les termes varient selon les auteurs. Dans ce chapitre, on sépare trois sources pour raisonner proprement :

- **Biais de représentation** : contraintes ou factorisations de l’architecture et de sa classe $\mathcal H$ (localité des convolutions, agrégation de voisins, dimensions latentes, ordre des couches).
- **Biais algorithmique** : fonctions favorisées par l’objectif et la procédure (régularisation, initialisation, SGD, mini-lots, arrêt anticipé, précision numérique). Il peut sélectionner une partie de $\mathcal H$ sans que les autres fonctions soient impossibles à représenter.
- **Biais des données** : régularités de l’échantillon, de sa distribution, de l’étiquetage et des transformations utilisées pour l’augmentation. Une augmentation par $g$ encourage $f(gx)\approx f(x)$ si l’étiquette est conservée; elle ne certifie pas cette égalité pour toutes les transformations ni tous les exemples.

Un biais peut être dur dans une paramétrisation, souple dans une pénalité ou seulement empirique dans un protocole d’augmentation. Par exemple, partager le filtre convolutionnel impose une relation exacte entre positions intérieures du modèle; entraîner sur des images translatées encourage une stabilité mais peut laisser des écarts. Une même architecture avec des données ou un optimiseur différents peut apprendre des symétries différentes.

## VI. Transfert et décalage de distribution

Un biais inductif est utile lorsque les hypothèses codées correspondent à la tâche et au domaine de déploiement. Le partage convolutionnel peut aider si le même détecteur local est pertinent à plusieurs positions. Il peut nuire si l’emplacement absolu est une composante essentielle du label. L’invariance à un retournement est utile si le label reste inchangé; elle est incorrecte si le retournement change la classe ou la sémantique.

Le transfert réutilise des représentations apprises sous une distribution source. Il est efficace lorsque les structures utiles sont partagées avec la cible, même si les détails diffèrent. Sous un décalage de domaine, les corrélations source peuvent disparaître, les positions ou apparences peuvent changer et une invariance utile à la source peut masquer un signal de la cible. Des résultats sur un test i.i.d. ne prouvent donc pas une robustesse à tous les changements de distribution.

Il faut distinguer trois niveaux : une équivariance démontrée par la construction; une invariance encouragée par les données ou l’objectif; et une stabilité observée sur un ensemble de transformations testé. Sauf garantie explicite du modèle dans un domaine précis, ni l’architecture ni l’augmentation ne promet une invariance universelle. Évaluer les transformations admissibles, les contre-exemples et le domaine de déploiement fait partie du choix du biais.

### Mini-exemples chiffrés

1. **Somme d’un ensemble.** Pour $X=\{2,5,7\}$, une agrégation par somme renvoie $14$ quel que soit l’ordre des éléments. Une fonction qui renvoie « le premier élément » donne $2$ pour $(2,5,7)$ et $7$ pour $(7,5,2)$ : elle n’est pas invariante.
2. **Partage convolutionnel.** Un noyau 1D de taille 3 a 3 poids (4 avec un biais partagé). Sur une grille de longueur 5, une matrice dense qui mappe 5 entrées vers 5 sorties a 25 poids (30 avec un biais de sortie). La première réduit le nombre de degrés de liberté en imposant une règle locale partagée; les deux modèles ne représentent pas les mêmes fonctions.
3. **Ordre des mots.** Un encodeur qui ne conserve que la somme des embeddings attribue la même représentation à « pas bon » et « bon pas ». Si l’étiquette dépend de l’ordre, l’invariance aux permutations est un biais inadéquat.

## VII. Figure : choisir la relation de symétrie

```mermaid
flowchart LR
  S[Symetrie de la tache] --> R[Relation entree sortie]
  R[Relation entree sortie] --> I[Invariance f gx egale fx]
  R[Relation entree sortie] --> E[Equivariance f gx suit rho g]
  A[Architecture et objectif] --> B[Biais inductif]
  D[Donnees et optimisation] --> B[Biais inductif]
  B[Biais inductif] --> G[Generalisation si les hypotheses conviennent]
```

L’invariance garde la cible fixe; l’équivariance transforme la cible avec l’entrée. Architecture, objectif, algorithme et données influencent le biais effectif, dont l’utilité dépend de la tâche et du domaine.

## VIII. Erreurs fréquentes

1. Confondre biais inductif et biais statistique au sens de la décomposition biais-variance.
2. Prétendre qu’un modèle peut généraliser sans hypothèse sur les fonctions ou données plausibles.
3. Appeler « invariant » un modèle dont la sortie suit la transformation de l’entrée; c’est alors l’équivariance qui convient.
4. Affirmer qu’une convolution rend automatiquement toute prédiction d’image invariante aux translations.
5. Oublier les effets de bord, stride, padding et sous-échantillonnage dans une affirmation d’équivariance exacte.
6. Traiter un ensemble comme une séquence ordonnée ou une séquence comme un ensemble sans vérifier la sémantique du label.
7. Ajouter des embeddings de position en supposant qu’ils ne changent aucune symétrie.
8. Confondre invariance aux permutations d’un graphe et invariance à une rotation ou translation géométrique.
9. Croire qu’une augmentation garantit une propriété exacte pour toute transformation.
10. Présenter l’histoire biais-variance comme une courbe en U obligatoire pour toute taille et toute famille de modèles.
11. Attribuer une propriété observée au seul modèle alors que l’objectif, les données et l’optimiseur participent au résultat.
12. Supposer qu’un biais favorable sur la distribution source reste favorable après un changement de domaine.

## IX. Exercices progressifs et corrigés

### Exercice 1 — Décomposition biais-variance

À un point $x$, quatre jeux d’entraînement produisent les prédictions $[2,3,3,4]$. La fonction cible vaut $f^*(x)=3$. Calculer la moyenne, le biais statistique, la variance entre jeux d’entraînement (loi uniforme sur les quatre) et l’erreur quadratique attendue contre $f^*(x)$.

**Correction.** La moyenne vaut $3$, le biais vaut $3-3=0$. La variance vaut $[(2-3)^2+0+0+(4-3)^2]/4=0{,}5$. L’erreur quadratique attendue vaut $0^2+0{,}5=0{,}5$.

### Exercice 2 — Bruit de test

Dans l’exercice 1, le bruit conditionnel du label a une variance $0{,}2$. Quelle est l’erreur quadratique attendue contre le label observé $Y$ ?

**Correction.** Sous l’indépendance et le centrage du bruit, on ajoute la variance irréductible : $0+0{,}5+0{,}2=0{,}7$.

### Exercice 3 — Invariance ou équivariance ?

Une image est translatée de 4 pixels. Pour un classifieur d’objet, comment devrait évoluer la sortie si le label ne change pas ? Pour un prédicteur de segmentation ?

**Correction.** La classe devrait rester identique : invariance. Le masque devrait être translaté de 4 pixels avec l’image : équivariance.

### Exercice 4 — Fonction d’ensemble

La fonction somme reçoit $(2,5,7)$. Calculer la sortie après permutations $(7,2,5)$ et $(5,7,2)$. Est-elle invariante ?

**Correction.** Les trois sommes valent $14$; la fonction est invariante aux permutations.

### Exercice 5 — Sortie dépendant de l’ordre

Une fonction renvoie le premier élément d’une séquence. Comparer les sorties sur $(2,5,7)$ et $(7,2,5)$.

**Correction.** Les sorties sont $2$ et $7$; cette fonction n’est pas invariante aux permutations. Comme sa sortie est un scalaire sur lequel la permutation agit trivialement, elle n’est pas équivariante non plus.

### Exercice 6 — Paramètres partagés

Comparer le nombre de poids d’un noyau 1D de taille 3 avec biais partagé à ceux d’une couche dense $5\to5$ avec biais.

**Correction.** Le noyau a $3+1=4$ paramètres. La couche dense a $5\cdot5+5=30$. La convolution impose une règle locale partagée.

### Exercice 7 — Attention sans position

Sous quelles conditions une couche d’auto-attention sans encodage positionnel est-elle équivariante à une permutation des tokens ?

**Correction.** Les projections et opérations doivent être partagées token par token, et le masque doit être absent ou permuté de manière compatible avec les tokens. Un masque causal fixe, des indices positionnels ou un padding non permuté peuvent rompre l’équivariance aux permutations arbitraires.

### Exercice 8 — Graphe relabellisé

Si $A'=PAP^\top$ et $X'=PX$ pour une matrice de permutation $P$, quelle relation doit satisfaire une sortie de nœuds équivariante ?

**Correction.** $F(A',X')=P F(A,X)$. Le nouvel ordre de nœuds permute les sorties dans le même ordre.

### Exercice 9 — Pooling de graphe

Pourquoi une somme des représentations de nœuds produit-elle un vecteur de graphe invariant au renommage des nœuds ?

**Correction.** Une permutation ne change pas la somme : $\sum_i h_{\pi(i)}=\sum_i h_i$. Cela suppose que les représentations de nœuds ont elles-mêmes été permutées de façon cohérente.

### Exercice 10 — Augmentation

Des rotations aléatoires sont utilisées pour classer des panneaux dont l’orientation détermine la classe. Quelle hypothèse faut-il vérifier avant cette augmentation ?

**Correction.** Vérifier que la rotation conserve l’étiquette. Si un panneau tourné change de signification, forcer l’invariance aux rotations injecte un biais erroné.

### Exercice 11 — Source et domaine cible

Un détecteur entraîné avec translation-invariance est transféré vers une tâche où la position absolue détermine la réponse. Quel risque apparaît ?

**Correction.** Le biais appris peut effacer une information positionnelle pertinente. Il faut évaluer la tâche cible et éventuellement ajouter des coordonnées ou modifier l’architecture/l’objectif.

### Exercice 12 — Trois sources de biais

Classer chacun des choix suivants : (a) partage des filtres d’une convolution, (b) arrêt anticipé, (c) rotations ajoutées aux images d’entraînement.

**Correction.** (a) biais de représentation; (b) biais algorithmique lié à la procédure; (c) biais des données/augmentation. Cette terminologie est celle du chapitre; les usages des termes varient selon les publications.

## X. Bloc NumPy reproductible : symétries et décomposition

Le bloc compare une convolution circulaire et une MLP dépendante des coordonnées, teste une agrégation Deep Sets et une règle de message passing sous permutation, puis vérifie la décomposition biais-variance sur quatre estimateurs. Il utilise des exemples finis choisis pour illustrer les égalités, sans conclure que toute convolution ou tout réseau de graphes satisfait la même propriété sous n’importe quel padding ou opération.

```python
import numpy as np

def circular_conv1d(x, kernel):
    # Convolution périodique discrète; le noyau est partagé à chaque position.
    return sum(kernel[j] * np.roll(x, j) for j in range(len(kernel)))

def mlp_example(x):
    # Matrice dense choisie pour distinguer les coordonnées.
    W = np.diag([1.0, 2.0, 3.0])
    return W @ x

def deep_set_summary(x):
    # phi(t) = (t, t^2), puis somme symétrique.
    return np.array([np.sum(x), np.sum(x ** 2)])

# Translation circulaire : la convolution commute avec le décalage.
x = np.array([1.0, -2.0, 0.5, 3.0, -1.0])
kernel = np.array([0.25, -0.5, 0.75])
shift = 2
lhs = circular_conv1d(np.roll(x, shift), kernel)
rhs = np.roll(circular_conv1d(x, kernel), shift)
np.testing.assert_allclose(lhs, rhs)

# Cette MLP dense n'est pas equivarante à ce décalage.
mlp_lhs = mlp_example(np.roll(x[:3], 1))
mlp_rhs = np.roll(mlp_example(x[:3]), 1)
assert not np.allclose(mlp_lhs, mlp_rhs)

# Une agrégation par somme est invariante à la permutation des éléments.
items = np.array([2.0, 5.0, 7.0])
permuted = items[[2, 0, 1]]
np.testing.assert_allclose(deep_set_summary(items), deep_set_summary(permuted))

# Message passing linéaire : h' = A h est équivariant au renommage des nœuds.
A = np.array([[0.0, 1.0, 1.0],
              [1.0, 0.0, 0.0],
              [1.0, 0.0, 0.0]])
h = np.array([1.0, 2.0, 4.0])
P = np.array([[0.0, 1.0, 0.0],
              [0.0, 0.0, 1.0],
              [1.0, 0.0, 0.0]])
A_perm = P @ A @ P.T
h_perm = P @ h
np.testing.assert_allclose(A_perm @ h_perm, P @ (A @ h))
np.testing.assert_allclose(np.sum(A_perm @ h_perm), np.sum(A @ h))

# Décomposition biais-variance sur une loi uniforme de quatre échantillons.
predictions = np.array([2.0, 3.0, 3.0, 4.0])
target = 3.0
mean_prediction = np.mean(predictions)
bias_sq = (mean_prediction - target) ** 2
variance = np.mean((predictions - mean_prediction) ** 2)
prediction_mse = np.mean((predictions - target) ** 2)
noise_variance = 0.2
assert np.isclose(bias_sq, 0.0)
assert np.isclose(variance, 0.5)
assert np.isclose(prediction_mse, bias_sq + variance)
assert np.isclose(prediction_mse + noise_variance, 0.7)

print("équivariance de la convolution circulaire vérifiée")
print("Deep Sets et message passing sous permutation vérifiés")
print("biais^2, variance, MSE prédiction:", bias_sq, variance, prediction_mse)
```

## XI. Sources primaires consultées et portée

| Référence | Lien | Contenu utilisé et limites |
|---|---|---|
| Cohen, T. et Welling, M. (2016), “Group Equivariant Convolutional Networks”, ICML. | [arXiv:1602.07576](https://arxiv.org/abs/1602.07576) | Définition d’équivariance et convolution de groupe; le papier formalise les hypothèses de grille/groupe. Les réserves sur les bords, stride et tâches finies sont explicitées ici. PDF consulté, GET 200. |
| Zaheer, M. et al. (2017), “Deep Sets”, NeurIPS. | [arXiv:1703.06114](https://arxiv.org/abs/1703.06114) | Fonctions invariantes aux permutations et constructions équivariantes pour ensembles. Le chapitre donne des exemples élémentaires et n’attribue pas à la formule une expressivité sans conditions. PDF consulté, GET 200. |
| Vaswani, A. et al. (2017), “Attention Is All You Need”, NeurIPS. | [arXiv:1706.03762](https://arxiv.org/abs/1706.03762) | Attention et ajout d’encodages positionnels dans le Transformer; les conclusions ici sur les masques et l’équivariance sont formulées sous leurs conditions. PDF consulté, GET 200. |
| Shaw, P., Uszkoreit, J. et Vaswani, A. (2018), “Self-Attention with Relative Position Representations”, NAACL. | [arXiv:1803.02155](https://arxiv.org/abs/1803.02155) | Représentations relatives dans l’attention; les relations de position et le mécanisme mentionnés sont reliés à cette source primaire. PDF consulté, GET 200. |
| Su, J. et al. (2021), “RoFormer: Enhanced Transformer with Rotary Position Embedding”. | [arXiv:2104.09864](https://arxiv.org/abs/2104.09864) | Définition de RoPE et propriétés positionnelles étudiées par les auteurs; les remarques sur extrapolation restent conditionnelles. PDF consulté, GET 200. |
| Battaglia, P. W. et al. (2018), “Relational inductive biases, deep learning, and graph networks”. | [arXiv:1806.01261](https://arxiv.org/abs/1806.01261) | Localité, partage, structures relationnelles et graph networks. Le chapitre distingue permutation de nœuds et symétries géométriques. PDF consulté, GET 200. |
| Xu, K. et al. (2019), “How Powerful are Graph Neural Networks?”, ICLR. | [arXiv:1810.00826](https://arxiv.org/abs/1810.00826) | Limites expressives de familles GNN/MPNN et relation à 1-WL sous les hypothèses de l’article; ne constitue pas un résultat uniforme sur toute architecture de graphe. PDF consulté, GET 200. |
| Belkin, M. et al. (2019), “Reconciling modern machine-learning practice and the classical bias–variance trade-off”, PNAS. | [arXiv:1812.11118](https://arxiv.org/abs/1812.11118) | Résultats et cadre de double descente qui nuancent une courbe en U universelle; présentés comme observations/analyse du régime étudié, pas comme remplacement de la décomposition quadratique. PDF consulté, GET 200. |
| Recht, B. et al. (2019), “Do ImageNet Classifiers Generalize to ImageNet?”, ICML. | [arXiv:1902.10811](https://arxiv.org/abs/1902.10811) | Réévaluation sur de nouveaux échantillons ImageNet/CIFAR et écarts observés; illustre une limite de généralisation hors du test historique, sans établir une règle universelle pour tout décalage. PDF consulté, GET 200. |

La décomposition biais-variance est démontrée dans le texte sous hypothèses explicites; les articles cités soutiennent les exemples de symétries, architectures, encodages et évaluations de transfert. Les résultats empiriques restent rattachés aux protocoles publiés.

## XII. Limites et statut

Les égalités d’invariance ou d’équivariance portent toujours sur une transformation, une action de sortie, un domaine et des conventions précis. Les bordures, le prétraitement, les masques, la position, les labels, l’optimiseur et les données peuvent changer la propriété effectivement apprise. Un biais inductif est une hypothèse testable, pas une garantie automatique de généralisation.

**Statut : rédigé et vérifié après revue scientifique indépendante.**
