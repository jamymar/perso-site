---
id: trf-self-attention-causal
discipline: "05 — Transformers, NLP et Large Language Models"
title: "Self-attention causale : calcul, dimensions et coût"
duration: "2 h 30 (cours et calculs)"
prerequisites:
  - "Produits matriciels et transposition"
  - "Exponentielle et normalisation par softmax"
  - "Tenseurs batchés et dimensions de séquence"
objectives:
  - "Calculer une attention causale à la main, y compris Q, K, V, le masque et les poids."
  - "Justifier les dimensions d'une attention multi-tête."
  - "Expliquer le facteur 1/sqrt(d_k), le masque causal et les limites de l'analogie du routage."
  - "Estimer le coût de calcul et la mémoire de l'attention et du KV cache."
status: "Chapitre rédigé; revue scientifique indépendante passée et corrections intégrées; squelette PyTorch non exécuté"
---

# Self-attention causale : calcul, dimensions et coût

> **Convention de lecture.** Les calculs numériques de ce chapitre sont des exemples déterministes, calculés à partir des matrices affichées. Ils ne sont pas des mesures expérimentales. Les coûts matériels sont des estimations asymptotiques et leurs hypothèses sont explicitées.

## I. Motivation — rendre chaque représentation dépendante du contexte

Un modèle de langage reçoit une suite de tokens \(x_1,\ldots,x_T\). Une représentation indépendante par token ne suffit pas : dans « la banque est près de la rivière » et « la banque accorde un prêt », le même mot doit pouvoir prendre un contexte différent. Le mécanisme de *self-attention* construit, pour chaque position, une combinaison des représentations des positions auxquelles elle a le droit d’accéder.

Une convolution a un voisinage local fixé par son noyau; une récurrence fait transiter l'information par une suite d'états. L'attention permet une interaction directe entre deux positions, même éloignées, au prix d'un nombre d'interactions qui croît quadratiquement avec la longueur dans sa forme dense. Cette propriété est utile en langage, mais elle devient un coût dominant pour les longues séquences.

Dans un modèle autorégressif, la position \(i\) ne doit pas voir \(x_{i+1},\ldots,x_T\) pendant l’entraînement : sinon la cible à prédire fuit dans l’entrée. On impose donc un **masque causal**. Le modèle peut consulter le passé et la position courante, jamais le futur.

## II. Prérequis

- **Produit matriciel.** Si \(A\in\mathbb R^{m\times n}\) et \(B\in\mathbb R^{n\times p}\), alors \(AB\in\mathbb R^{m\times p}\). L’indice intérieur \(n\) doit coïncider.
- **Softmax.** Pour \(s\in\mathbb R^n\), \(\operatorname{softmax}(s)_j=e^{s_j}/\sum_k e^{s_k}\). Ses sorties sont positives et leur somme vaut 1. En pratique, on soustrait \(\max_j s_j\) avant l’exponentielle pour éviter le débordement.
- **Conventions de tenseurs.** Ici les activations sont décrites en *batch-first*: \(X\in\mathbb R^{B\times T\times d_{\text{model}}}\). Les tableaux numériques sont écrits avec un token par ligne.
- **Produit scalaire.** \(q^\top k=\sum_{r=1}^{d_k}q_rk_r\). Un score élevé signifie que la projection *query* et la projection *key* sont alignées selon les paramètres appris; il ne constitue pas automatiquement une explication sémantique.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, l'étudiant doit pouvoir : (1) refaire le calcul de l'attention causale sur une petite séquence; (2) suivre les dimensions de l'entrée jusqu'à la sortie; (3) distinguer les rôles paramétriques de \(Q,K,V\); (4) expliquer ce que le masque interdit; (5) estimer les coûts d'une couche et d'un KV cache sous des hypothèses indiquées; (6) identifier des limites de l'attention dense et des visualisations de poids.

## IV. Intuition — chercher, comparer, mélanger

Chaque token produit trois vecteurs appris :

- **Query** \(q_i\) : ce que la position \(i\) cherche à lire;
- **Key** \(k_j\) : les caractéristiques par lesquelles la position \(j\) peut être reconnue;
- **Value** \(v_j\) : l'information que \(j\) transmet si elle est sélectionnée.

Le modèle compare \(q_i\) à tous les \(k_j\) autorisés. Un softmax transforme ces scores en poids \(\alpha_{ij}\), puis la sortie est la somme pondérée des valeurs \(v_j\). L'analogie « chercher puis lire » aide à séparer les opérations, mais elle ne signifie pas que le réseau a une base de données symbolique : queries, keys et values sont des coordonnées apprises conjointement à la tâche.

### Schéma du calcul

```mermaid
flowchart LR
  X[États des tokens X] --> Q[Projection W_Q : Q]
  X --> K[Projection W_K : K]
  X --> V[Projection W_V : V]
  Q --> S[Q Kᵀ / √d_k]
  K --> S
  M[Masque causal : futur interdit] --> P[Softmax par ligne]
  S --> P
  P --> Z[Poids × V]
  V --> Z
  Z --> O[Concaténation des têtes puis W_O]
```

La flèche du masque arrive avant le softmax : les scores interdits sont remplacés par \(-\infty\), dont l'exponentielle est nulle. Dans un système réel, le masque peut être combiné à d'autres règles d'attention et implémenté sans matérialiser tous les scores.

## V. Formalisation mathématique et dimensions

Soit \(X\in\mathbb R^{B\times T\times d_{\text{model}}}\), une séquence de \(T\) représentations dans un batch de taille \(B\). Pour une tête, soient
\[
W_Q\in\mathbb R^{d_{\text{model}}\times d_k},\quad
W_K\in\mathbb R^{d_{\text{model}}\times d_k},\quad
W_V\in\mathbb R^{d_{\text{model}}\times d_v}.
\]
Les biais éventuels sont omis pour simplifier. Les projections sont
\[
Q=XW_Q\in\mathbb R^{B\times T\times d_k},\quad
K=XW_K\in\mathbb R^{B\times T\times d_k},\quad
V=XW_V\in\mathbb R^{B\times T\times d_v}.
\]

Pour chaque élément du batch, la matrice des scores est
\[
S=\frac{QK^\top}{\sqrt{d_k}}\in\mathbb R^{B\times T\times T},\qquad
S_{bij}=\frac{q_{bi}^{\top}k_{bj}}{\sqrt{d_k}}.
\]
Le symbole \(K^\top\) transpose les deux derniers axes, pas l’axe batch. Le masque causal est
\[
M_{ij}=\begin{cases}0,&j\leq i,\\-\infty,&j>i.\end{cases}
\]
Puis
\[
A_{bij}=\operatorname{softmax}_{j}(S_{bij}+M_{ij}),\qquad
Z=AV\in\mathbb R^{B\times T\times d_v}.
\]
Le softmax est appliqué sur l’axe des positions source \(j\), séparément pour chaque position requête \(i\). Chaque ligne valide de \(A\) somme à 1.

### Pourquoi diviser par \(\sqrt{d_k}\) ?

Sous une hypothèse illustrative où les composantes de \(q\) et \(k\) sont indépendantes, centrées, de variance 1, le produit scalaire est une somme de \(d_k\) termes de variance 1. Sa variance est alors \(d_k\), et son écart-type \(\sqrt{d_k}\). Diviser par \(\sqrt{d_k}\) ramène l’échelle des scores à l’ordre de 1 dans ce modèle simplifié, ce qui aide à éviter un softmax extrêmement saturé au démarrage. C’est une motivation statistique, pas une garantie que les scores entraînés aient exactement variance 1.

### Attention multi-tête

Avec \(H\) têtes, on apprend des projections distinctes par tête. Dans la configuration usuelle \(d_k=d_v=d_{\text{model}}/H\), les sorties des têtes sont concaténées :
\[
Z^{(h)}\in\mathbb R^{B\times T\times d_v},\quad
Z_{\mathrm{cat}}=\operatorname{Concat}_{h=1}^H Z^{(h)}\in\mathbb R^{B\times T\times Hd_v},\quad
Y=Z_{\mathrm{cat}}W_O,\quad W_O\in\mathbb R^{Hd_v\times d_{\text{model}}}.
\]
Ainsi \(Hd_v=d_{\text{model}}\) dans la configuration usuelle, et la sortie se raccorde à une connexion résiduelle de largeur \(d_{\text{model}}\). Ce choix est fréquent, non obligatoire.

Dans un bloc Transformer pré-normalisé, une attention ne constitue pas le bloc entier. Une forme courante est \(X'=X+\operatorname{MHA}(\operatorname{Norm}(X))\), suivie d'un réseau positionnel \(X''=X'+\operatorname{MLP}(\operatorname{Norm}(X'))\). Les conventions exactes (Pre-Norm/Post-Norm, biais, activation, positions) dépendent de l'architecture.

### Encodage de position

L'attention sans signal de position traite les tokens comme un ensemble ordonné seulement par les lignes de matrice; la permutation conjointe de \(Q,K,V\) permute les sorties. Un modèle de langage doit injecter l'ordre, par exemple par une représentation positionnelle ajoutée aux embeddings ou par une modification positionnelle des scores/projections. Le masque causal impose une relation de précédence, mais ne code pas à lui seul toutes les distances ou l'identité des positions. Ce chapitre ne développe pas RoPE ni les biais de position : ce sont des chapitres distincts.

## VI. Démonstration — la sortie est une combinaison convexe

**Proposition.** Pour une position \(i\) ayant au moins une source autorisée, la sortie \(z_i=\sum_{j\leq i}\alpha_{ij}v_j\) est une combinaison convexe des values autorisées.

**Preuve.** Par définition du softmax, \(\alpha_{ij}\geq0\) pour toute position autorisée. Et, puisque les scores masqués ont une exponentielle nulle,
\[
\sum_{j\leq i}\alpha_{ij}=\sum_{j=1}^T\operatorname{softmax}(S_i+M_i)_j=1.
\]
La sortie est donc une somme de vecteurs avec des coefficients non négatifs de somme 1, ce qui est exactement une combinaison convexe. \(\square\)

**Conséquence et limite.** À cette étape, \(z_i\) appartient à l’enveloppe convexe des values de cette tête. La projection de sortie, les résidus, le MLP et les couches suivantes peuvent ensuite transformer cette représentation; il serait faux de conclure que tout l’état du Transformer reste dans cette enveloppe.

**Causalité.** Pour la ligne \(i\), \(\alpha_{ij}=0\) lorsque \(j>i\). Donc la sortie d’attention de \(i\) ne dépend directement que de \(x_1,\ldots,x_i\), via \(Q,K,V\). Si toutes les couches précédentes sont elles-mêmes causales et qu’aucune voie latérale ne transmet le futur, cette propriété se propage par induction aux couches du décodeur. Elle ne s’applique pas à un encodeur bidirectionnel dont le masque autorise le futur.

## VII. Schéma explicatif — matrice causale

Pour quatre positions, les cases « ● » sont autorisées et « × » sont masquées :

| Requête \\ source | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|
| 1 | ● | × | × | × |
| 2 | ● | ● | × | × |
| 3 | ● | ● | ● | × |
| 4 | ● | ● | ● | ● |

Chaque ligne est une distribution de poids sur son préfixe. La ligne 1 n’a qu’une position autorisée et vaut donc nécessairement \([1,0,0,0]\), indépendamment du score diagonal fini.

## VIII. Exemple numérique entièrement développé

On prend trois vecteurs d'entrée en dimension 2 :
\[
X=\begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix},\qquad
W_Q=W_K=W_V=I_2.
\]
Il s'agit d'une seule tête, avec \(d_k=d_v=2\). Donc \(Q=K=V=X\). Les scores bruts sont
\[
QK^\top=\begin{bmatrix}1&0&1\\0&1&1\\1&1&2\end{bmatrix}.
\]
Après division par \(\sqrt2\) et masque causal :
\[
S+M=\begin{bmatrix}
1/\sqrt2&-\infty&-\infty\\
0&1/\sqrt2&-\infty\\
1/\sqrt2&1/\sqrt2&2/\sqrt2
\end{bmatrix}
\approx
\begin{bmatrix}
0.7071&-\infty&-\infty\\
0&0.7071&-\infty\\
0.7071&0.7071&1.4142
\end{bmatrix}.
\]

- **Position 1.** Une seule source est autorisée : \(A_{1,:}=[1,0,0]\), donc \(z_1=v_1=(1,0)\).
- **Position 2.** Les logits autorisés sont \((0,0.7071)\). En soustrayant leur maximum, softmax de \((-0.7071,0)\) donne environ \((0.3302,0.6698)\). Ainsi
  \[
  z_2=0.3302(1,0)+0.6698(0,1)\approx(0.3302,0.6698).
  \]
- **Position 3.** Les logits sont \((0.707107,0.707107,1.414214)\). Après soustraction du maximum, les exponentielles sont \((e^{-1/\sqrt2},e^{-1/\sqrt2},1)\approx(0.493069,0.493069,1)\). Leur somme vaut environ \(1.9861374\), d’où
  \[
  A_{3,:}\approx(0.248255,0.248255,0.503490).
  \]
  Finalement,
  \[
  z_3=0.248255(1,0)+0.248255(0,1)+0.503490(1,1)\approx(0.751745,0.751745).
  \]

On obtient donc \(Z\approx\begin{bmatrix}1&0\\0.330238&0.669762\\0.751745&0.751745\end{bmatrix}\). Les poids de chaque ligne somment à 1, et la première sortie ne dépend pas des tokens 2 et 3. Les nombres de la ligne 3 sont affichés à six décimales; les résultats non arrondis sont ceux des formules ci-dessus.

## IX. Exemple à échelle réaliste — attention dense et mémoire

Considérons une couche avec \(B=1\), \(T=4096\), \(d_{\text{model}}=4096\), \(H=32\) et \(d_k=d_v=128\). Les éléments de calcul matriciel suivants comptent une multiplication-addition comme 2 FLOPs et excluent les coûts de softmax, de normalisation, de MLP et de mouvement mémoire.

1. Les matrices de scores ont \(BHT^2=32\cdot4096^2=536\,870\,912\) éléments. Les stocker une fois en BF16 (2 octets par élément) occupe exactement \(1\,073\,741\,824\) octets, soit 1 GiB, pour une seule couche et un seul tenseur. En entraînement, sauvegardes, gradients, autres intermédiaires et allocateur ajoutent de la mémoire.
2. Les deux produits d'attention \(QK^\top\) et \(AV\) coûtent environ \(4BT^2d_{\text{model}}\) FLOPs quand les dimensions de tête totalisent \(d_{\text{model}}\), soit \(274\,877\,906\,944\) FLOPs (environ 274.9 GFLOP) pour ces hypothèses.
3. Les projections \(Q,K,V\) et sortie coûtent environ \(8BTd_{\text{model}}^2\) FLOPs, soit \(549\,755\,813\,888\) FLOPs (environ 549.8 GFLOP). Les biais, si présents, ont un coût négligeable à cette échelle.

Ces chiffres sont des calculs de formes denses, pas des benchmarks. FlashAttention réduit les transferts et évite de matérialiser toute la matrice de probabilités en mémoire principale; il ne supprime pas, pour l'attention dense exacte, la dépendance quadratique du calcul aux interactions de tokens.

### KV cache en génération

Lors d'un décodage token par token, on conserve par couche les keys et values déjà calculées. Pour \(L=32\) couches, \(B=1\), \(H=32\), \(T=4096\), \(d_k=d_v=128\) et 2 octets par valeur, leur stockage brut est
\[
2\;(K,V)\times L\times B\times H\times T\times128\times2\text{ octets}=2\text{ GiB}.
\]
Cela exclut les métadonnées et tout autre état du runtime. Le cache évite de recalculer les projections des anciens tokens, mais grossit linéairement avec le contexte et augmente le trafic mémoire. À chaque nouveau token, l'attention doit toujours consulter le contexte disponible; sur toute la génération, les interactions cumulées restent quadratiques en la longueur totale dans l'attention dense.

## X. Implémentation

### Pseudo-code

```text
Q = X @ W_Q
K = X @ W_K
V = X @ W_V
scores = Q @ transpose_last_two_axes(K) / sqrt(d_k)
scores[i, j] = -infinity pour chaque j > i
weights = softmax(scores, axis = source_position)
Z = weights @ V
```

### NumPy : exemple causal de ce chapitre

```python
import numpy as np

X = np.array([[1., 0.], [0., 1.], [1., 1.]])
Q = K = V = X                 # W_Q = W_K = W_V = I
T, d_k = Q.shape
scores = Q @ K.T / np.sqrt(d_k)  # (T, T)
causal = np.triu(np.ones((T, T), dtype=bool), k=1)
scores = np.where(causal, -np.inf, scores)
# Softmax numériquement stable, ligne par ligne.
shifted = scores - np.max(scores, axis=-1, keepdims=True)
weights = np.exp(shifted)
weights /= weights.sum(axis=-1, keepdims=True)
Z = weights @ V                 # (T, d_v)
print(np.round(weights, 4))
print(np.round(Z, 4))
```

Sorties attendues à l'arrondi près : poids `[[1, 0, 0], [0.3302, 0.6698, 0], [0.2483, 0.2483, 0.5035]]`, puis `[[1, 0], [0.3302, 0.6698], [0.7517, 0.7517]]`. Dans un Transformer batché, le masque doit être étendu aux axes batch et têtes selon l'API choisie; vérifier attentivement les conventions de forme et de polarité du masque.

### Squelette PyTorch avec dimensions explicites

Cet extrait illustre le cœur du calcul et n’est pas exécutable seul. Il suppose x de forme (2, 16, 64), batch=2, length=16, heads=4, d_head=d_value=16; wq, wk et wv de forme (64, 64) et wo de forme (64, 64). Les tenseurs sont initialisés en amont et placés sur le même appareil.

```python
import math
import torch

# x: (batch, sequence, d_model)
# wq, wk: (d_model, heads * d_head); wv: (d_model, heads * d_value)
q = x @ wq
k = x @ wk
v = x @ wv
q = q.view(batch, length, heads, d_head).transpose(1, 2)  # (B,H,T,d_k)
k = k.view(batch, length, heads, d_head).transpose(1, 2)  # (B,H,T,d_k)
v = v.view(batch, length, heads, d_value).transpose(1, 2) # (B,H,T,d_v)
scores = (q @ k.transpose(-2, -1)) / math.sqrt(d_head)     # (B,H,T,T)
future = torch.triu(torch.ones(length, length, dtype=torch.bool,
                               device=x.device), diagonal=1)
scores = scores.masked_fill(future, float("-inf"))
weights = torch.softmax(scores, dim=-1)
z = weights @ v                                          # (B,H,T,d_v)
z = z.transpose(1, 2).contiguous().view(batch, length, heads*d_value)
y = z @ wo                                               # (B,T,d_model)
```

C'est un squelette pédagogique, pas un module de production : il omet dropout, biais, padding masks, gestion des longueurs variables, initialisation, cache d'inférence et noyaux fusionnés. Les entrées `x`, projections et masques doivent être sur le même device; les dimensions et le type numérique doivent être cohérents.

## XI. Analyse critique

**Atouts.** Accès direct entre positions; poids dépendant du contenu; plusieurs têtes peuvent apprendre des projections distinctes; mécanisme compatible avec l'entraînement parallèle sur la séquence.

**Limites.** Une tête dense crée \(T^2\) scores. La mémoire des intermédiaires peut être prohibitive; un poids élevé ne prouve ni causalité sémantique ni explication fidèle; l’extrapolation à un contexte supérieur à l’entraînement n’est pas garantie; le coût d’inférence, le cache et le débit deviennent des contraintes système. Le masque causal empêche le futur, pas les biais appris, les données contaminées ou les erreurs de l’objectif.

**Règle d'ingénierie.** Avant d'augmenter le contexte, calculer le coût \(T^2\), mesurer le besoin métier en information distante, estimer le KV cache par couche et comparer à une approche locale, hiérarchique, récurrente ou à récupération. Le meilleur compromis dépend de la distribution des tâches et du matériel, pas d'une règle universelle.

## XII. Erreurs fréquentes

1. Confondre longueur \(T\), largeur \(d_{\text{model}}\) et dimension de tête \(d_k\).
2. Diviser par \(d_k\) au lieu de \(\sqrt{d_k}\), ou appliquer le softmax sur l'axe des queries plutôt que des keys.
3. Masquer les scores après le softmax : les valeurs futures auraient déjà reçu du poids.
4. Utiliser une valeur finie arbitraire pour le masque sans vérifier la précision, le type et le noyau; un masque booléen documenté par l'API est souvent plus sûr.
5. Oublier de décaler la cible d'un modèle autorégressif : à la position \(i\), la cible usuelle est le token suivant, pas une copie de l'entrée non décalée.
6. Croire que la matrice d'attention est une explication causale complète.
7. Oublier que \(T^2\) concerne les interactions de l'attention dense, alors que les projections et le MLP ont d'autres coûts.
8. Confondre GiB (\(2^{30}\) octets) et GB (\(10^9\) octets).

## XIII. Comparaison avec d'autres mécanismes

| Mécanisme | Accès à l'information | Coût de séquence typique | Atout | Limite principale |
|---|---|---:|---|---|
| Self-attention dense | Toutes les positions autorisées | \(O(T^2d)\) | Interaction globale flexible | Quadratique en \(T\) |
| Attention locale fenêtrée | Fenêtre de largeur \(w\) | \(O(Twd)\) | Réduit le coût pour \(w\ll T\) | Accès lointain indirect ou absent |
| Convolution 1D | Voisinage du noyau, empilable | proportionnel à \(T\) pour noyau et largeur fixés | Biais local et calcul structuré | Champ réceptif dépend de profondeur/dilatation |
| RNN standard | État précédent, pas d’accès direct aux anciennes positions | proportionnel à \(T\) par étape, séquentiel | État compact | Parallélisation séquentielle et mémoire à long terme difficiles |

Les coûts omettent les facteurs de largeur et les détails de l'implémentation. Ce tableau compare des familles, pas des résultats mesurés sur une tâche donnée.

## XIV. Synthèse — réflexes d'ingénieur

- Une query compare des keys; les poids du softmax mélangent les values.
- Pour \(X\) de forme \((B,T,d)\), chaque tête donne des scores \((B,T,T)\) et une sortie \((B,T,d_v)\).
- Le masque causal rend nul le poids futur; la position \(i\) peut lire \(j\le i\).
- Le facteur \(1/\sqrt{d_k}\) stabilise l'échelle initiale des scores sous une hypothèse de variance simple.
- L'attention dense coûte quadratiquement en longueur et le KV cache linéairement en longueur, couches et largeur.
- Une carte de poids est un objet du calcul, pas à elle seule une preuve d'explication.

## XV. Exercices

### Exercice 1 — calcul d'une ligne, avec correction

On prend une seule tête et \(Q=K=V=X\), avec
\[
X=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix},\qquad d_k=2.
\]
Calculez les poids causaux et la sortie à la position 3. Donnez une justification que la position 3 n'utilise aucune position future.

<details>
<summary>Indice 1</summary>
La query de la position 3 est la dernière ligne de \(X\). Écrivez ses trois produits scalaires avec les lignes de \(K\), puis divisez-les par \(\sqrt2\).
</details>

<details>
<summary>Indice 2</summary>
Les scores avant mise à l'échelle sont \((0,1,1)\). Pour le softmax, soustrayez le maximum \(1/\sqrt2\) avant de calculer les exponentielles.
</details>

<details>
<summary>Étapes intermédiaires</summary>
Les logits autorisés sont \((0,1/\sqrt2,1/\sqrt2)\). Après soustraction du maximum, les exponentielles sont \((e^{-1/\sqrt2},1,1)\), soit environ \((0.4931,1,1)\). La somme vaut environ \(2.4931\).
</details>

<details>
<summary>Correction intégrale</summary>

La query est \(q_3=(0,1)\); les keys sont \(k_1=(1,0)\), \(k_2=(1,1)\), \(k_3=(0,1)\). Donc \(q_3^\top k_j=(0,1,1)\), puis les logits sont \((0,0.7071,0.7071)\). Le masque autorise les trois positions car elles appartiennent toutes au préfixe de longueur 3. En posant \(a=e^{-1/\sqrt2}\approx0.4931\),
\[
(\alpha_{31},\alpha_{32},\alpha_{33})=\left(\frac a{a+2},\frac1{a+2},\frac1{a+2}\right)\approx(0.1978,0.4011,0.4011).
\]
Avec \(v_1=(1,0),v_2=(1,1),v_3=(0,1)\),
\[
z_3=0.1978(1,0)+0.4011(1,1)+0.4011(0,1)\approx(0.5989,0.8022).
\]
La position 3 est la dernière de la séquence, donc toutes les positions présentes lui sont antérieures ou égales; aucune position après 3 n’existe dans cet exemple. Dans une séquence plus longue, le masque donnerait exactement zéro aux colonnes \(j>3\). **Barème indicatif (4 points)** : logits 1 pt, stabilité/softmax 1 pt, combinaison de values 1 pt, interprétation causale 1 pt.
</details>

### Exercice 2 — dimensions d'une tête

Pour \(B=8,T=128,d_{\text{model}}=512,H=8\), en configuration usuelle, donnez \(d_k\), la forme des scores par tête, la forme de la concaténation, puis celle de la sortie après \(W_O\). Combien d’éléments de scores toutes têtes confondues sont présents sans masque compressé ?

<details>
<summary>Correction</summary>

\(d_k=512/8=64\). Pour chaque tête, les scores ont la forme \((8,128,128)\). La concaténation a la forme \((8,128,8\cdot64)=(8,128,512)\), que \(W_O\) transforme vers \((8,128,512)\). Le nombre de scores est \(BHT^2=8\cdot8\cdot128^2=1\,048\,576\) scalaires. Le masque causal peut empêcher certains scores d’être calculés ou stockés selon l’implémentation; le compte ci-dessus décrit la matrice dense logique.
</details>

### Exercice 3 — réflexion critique

Une équipe présente une heatmap d'attention et affirme : « ce token a un poids 0.72 sur le token source; cette source est donc la cause de la prédiction ». Donnez deux raisons pour lesquelles la conclusion ne découle pas de la heatmap et proposez une expérience plus probante.

<details>
<summary>Correction attendue</summary>

Un poids décrit un coefficient dans un mélange de values à une tête et une couche, pas l'effet causal de la source sur la sortie finale. D'autres têtes, projections, résidus et couches peuvent renforcer, annuler ou transformer l'information; des valeurs différentes peuvent produire des effets différents avec un même poids. Pour tester une dépendance, on peut réaliser une intervention contrôlée (retirer/remplacer la source, ou perturber l'information pertinente), comparer la sortie/logits selon un protocole pré-enregistré et répéter sur des exemples représentatifs. Cette intervention reste un test de sensibilité, avec ses propres confusions, et n'établit pas à elle seule une causalité dans les données.
</details>

## XVI. Pour aller plus loin

1. **Vaswani et al. (2017), “Attention Is All You Need”, NeurIPS.** Article fondateur du Transformer; lire les sections 3.2.1 à 3.2.3 pour l'attention et le masque du décodeur, puis la section 3.5 pour l'encodage positionnel. [arXiv:1706.03762](https://arxiv.org/abs/1706.03762). La version arXiv est une copie publique de l'article, non un support de cours.
2. **Stanford CS336, “Language Modeling from Scratch”.** Ressource pédagogique du brief pour relier attention, entraînement des modèles de langage et systèmes. [cs336.stanford.edu](https://cs336.stanford.edu/). Les modules et supports publiés peuvent évoluer; vérifier la version affichée par le cours.
3. **Dao et al. (2022), “FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness”, NeurIPS.** Pour comprendre pourquoi le mouvement entre mémoire rapide et mémoire principale est central et comment calculer l'attention exacte sans matérialiser toute sa matrice. [arXiv:2205.14135](https://arxiv.org/abs/2205.14135).
4. **MIT 6.7960 Deep Learning (Fall 2024).** Cours universitaire de référence indiqué dans le brief. [Page du cours](https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/). Utiliser les notes effectivement publiées; ce chapitre n'en reproduit pas le contenu.

---

## Vérification interne des nombres affichés

Pour l’exemple principal, la ligne 3 a un dénominateur \(2e^{-1/\sqrt2}+1\approx1.9861374\); ses poids non arrondis sont \((0.2482550783,0.2482550783,0.5034898435)\), et chaque coordonnée de la sortie vaut \(0.2482550783+0.5034898435=0.7517449218\), soit \(0.7517\) à quatre décimales. Pour l’exercice 1, \(e^{-1/\sqrt2}/(e^{-1/\sqrt2}+2)\approx0.1978\); chaque autre poids vaut environ 0.4011. Ainsi \(z_3=(0.4011+0.1978,0.4011+0.4011)\approx(0.5989,0.8022)\). Les estimations de coût emploient \(1\,\mathrm{GiB}=2^{30}\) octets et un multiply-add = 2 FLOPs.
