# Relecture indépendante — Self-attention causale

- **Objet relu :** `content/transformers/self-attention.md`
- **Statut :** **corrections requises** (contenu scientifique globalement juste; quelques corrections ciblées avant validation)
- **Méthode :** relecture indépendante des équations, des conventions de dimensions et des hypothèses; recalcul des deux exemples et des estimations de coût avec un script Python indépendant utilisant `math.exp`, des sommes et les dimensions indiquées. Le bloc NumPy du chapitre a aussi été exécuté tel quel. Le squelette PyTorch a été inspecté, mais pas exécuté, car ses entrées sont volontairement paramétrées et non fournies.

## Constats scientifiques

### Points validés

- **Dimensions de l’attention :** `X:(B,T,d_model)`, projections par tête, scores `(B,T,T)`, sortie `AV:(B,T,d_v)` et concaténation `(B,T,H d_v)` sont cohérents. La transposition porte bien sur les deux derniers axes de `K`.
- **Masque causal :** la convention `j <= i` autorisé et `j > i` masqué est cohérente avec l’indexation annoncée. La polarité, l’axe du softmax et le broadcast du masque `(T,T)` sur `(B,H,T,T)` dans le squelette PyTorch sont corrects.
- **Facteur d’échelle :** la justification par variance `d_k` du produit scalaire sous hypothèse de composantes indépendantes, centrées et de variance unitaire est correctement qualifiée de motivation simplifiée, et non de garantie après entraînement.
- **Proposition de combinaison convexe :** correcte pour le mélange d’une tête défini par un softmax, avec au moins une source autorisée. La limite concernant les transformations ultérieures du bloc est bien précisée.
- **Coûts :** les chiffres de l’exemple réaliste sont corrects sous les conventions annoncées (multiply-add compté comme 2 FLOPs, BF16 à 2 octets, attention dense, pas de MLP ni softmax). Le cache KV compte bien K et V.
- **Limites/interprétabilité :** la distinction entre poids d’attention et preuve causale est juste et les limites sont présentées avec prudence.

### Corrections requises

1. **Arrondi de poids dans l’exemple principal, section VIII.** Le texte indique `(..., ..., 0.5034)` à quatre décimales. Le calcul donne `0.5034898434845538`, qui s’arrondit à **0.5035** (le bloc NumPy exécuté affiche bien `0.5035`). Les deux autres valeurs sont `0.2482550782577231`, soit `0.2483` chacune. Recommandation : afficher les poids comme `(0.248255, 0.248255, 0.503490)` ou déclarer explicitement une troncature pour la troisième valeur. L’output calculé avec précision complète, `0.7517449217422769`, s’arrondit correctement à `0.7517`.

2. **Arrondi dans la vérification de l’exemple principal, section “Vérification interne”.** La formule du dénominateur est correcte. Le résultat intermédiaire du poids diagonal devrait être donné comme `0.5034898…`, soit `0.5035` arrondi à quatre décimales; actuellement le texte reprend le `0.5034` tronqué.

3. **Sections de l’article Vaswani, lectures recommandées.** La recommandation « sections 3.1 à 3.2 pour l’attention et les masques » inclut la section 3.1 (architecture encodeur/décodeur) mais omet une partie utile de l’attention masquée. Dans l’article, les sous-sections pertinentes sont **3.2.1** (Scaled Dot-Product Attention), **3.2.2** (Multi-Head Attention) et **3.2.3** (Applications of Attention in our Model, dont l’attention masquée du décodeur). Recommandation : remplacer par « lire les sections 3.2.1 à 3.2.3, puis 3.5 pour l’encodage positionnel ».

4. **Notation inline irrégulière.** Plusieurs variables restent en texte brut entre parenthèses (`(T)`, `(B)`, `(q_i)`, `(Q,K,V)`, etc.) au lieu d’être délimitées en math (`\(T\)`, etc.). Cela laisse des indices `_` littéraux selon le moteur Markdown et affaiblit la lisibilité. Recommandation : baliser toutes les expressions mathématiques inline de façon cohérente.

5. **Périmètre du code.** Le bloc NumPy est réellement exécutable et validé. Le bloc PyTorch est bien nommé « squelette » et ses omissions sont reconnues, mais il dépend de symboles non initialisés (`batch`, `length`, `heads`, `d_head`, `d_value`, `wo`, `x`). Pour éviter qu’il soit pris pour un exemple prêt à copier, ajouter une ligne indiquant explicitement les formes/valeurs attendues avant l’extrait, ou fournir une fonction complète dans un suivi ultérieur.

## Recalcul indépendant

Script (méthode) : construire `X`, calculer `QKᵀ / sqrt(2)`, tronquer chaque ligne au préfixe autorisé, appliquer un softmax stable (`exp(logit - max)`), puis calculer `A @ V`. Pour les coûts, appliquer les formules de formes denses annoncées dans le chapitre.

Résultats obtenus :

- Exemple principal, ligne 2 : poids `(0.3302384507, 0.6697615493)` et sortie `(0.3302384507, 0.6697615493)`.
- Exemple principal, ligne 3 : poids `(0.2482550783, 0.2482550783, 0.5034898435)` et sortie `(0.7517449217, 0.7517449217)`.
- Exercice 1, ligne 3 : poids `(0.1977758146, 0.4011120927, 0.4011120927)` et sortie `(0.5988879073, 0.8022241854)`.
- Exercice 2 : `BHT² = 8·8·128² = 1 048 576` éléments; dimensions indiquées correctes.
- Exemple réaliste : `BHT² = 536 870 912` scores; BF16 = `1 073 741 824` octets = 1 GiB; attention = `274 877 906 944` FLOPs; projections = `549 755 813 888` FLOPs; cache KV = `2 147 483 648` octets = 2 GiB.

L’exécution du bloc NumPy a produit :

```text
[[1.     0.     0.    ]
 [0.3302 0.6698 0.    ]
 [0.2483 0.2483 0.5035]]
[[1.     0.    ]
 [0.3302 0.6698]
 [0.7517 0.7517]]
```

## Références et limites de vérification

- Vaswani et al. (2017), *Attention Is All You Need*, NeurIPS 30, arXiv:1706.03762 — la citation est cohérente; les sections à lire sont à corriger comme indiqué ci-dessus.
- Dao et al. (2022), *FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness*, NeurIPS 2022, arXiv:2205.14135 — titre/année/contribution décrits de façon cohérente.
- Les pages Stanford CS336 et MIT 6.7960 sont celles fournies dans le brief. Leur disponibilité actuelle n’a pas été vérifiée en ligne durant cette relecture; le chapitre le dit prudemment pour CS336.

Une fois les corrections 1–3 appliquées et les balises inline harmonisées, le chapitre peut être accepté pour son périmètre « self-attention causale ». Il ne remplace pas encore le chapitre distinct de reconstruction complète d’un Transformer decoder-only demandé par le brief.
