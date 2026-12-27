# Relecture finale — Self-attention causale

- **Objet relu :** `content/transformers/self-attention.md`
- **Statut :** **accepté — revue scientifique indépendante passée**
- **Couverture :** pour ce chapitre seulement, la couverture peut passer de « revue requise » à « revue indépendante acceptée ».

## Contrôle des cinq points de la première revue

1. **Arrondi de l’exemple principal — corrigé.** Les poids de la dernière ligne sont désormais affichés à six décimales : `(0.248255, 0.248255, 0.503490)`. L’extrait NumPy affiche `0.5035` à quatre décimales. Le résultat de sortie `0.7517` est cohérent avec le calcul en précision complète.
2. **Vérification interne — corrigée.** Le dénominateur, les poids non arrondis et la sortie sont maintenant indiqués avec assez de précision et concordent avec le recalcul.
3. **Référence à Vaswani et al. — corrigée.** Les sections recommandées sont les sections 3.2.1 à 3.2.3 pour l’attention et le masque du décodeur, puis 3.5 pour l’encodage positionnel.
4. **Notation inline — corrigée.** Les variables et expressions mathématiques du texte sont désormais balisées de façon cohérente en mode mathématique. Les séquences entre parenthèses non mathématiques restantes sont des formes de tenseurs dans l’explication du code et sont explicites.
5. **Squelette PyTorch — clarifié.** Le texte précise qu’il n’est pas exécutable seul et documente les formes et dimensions supposées pour les entrées/projections. Le statut indique à juste titre que le squelette n’a pas été exécuté. L’exemple NumPy, lui, a été exécuté. Il reste pédagogique et ne prétend pas être un module de production.

## Vérification indépendante des calculs

J’ai exécuté le bloc NumPy actuel du chapitre et recalculé séparément l’exercice 1, l’exemple réaliste et le cache KV.

- Exemple principal, ligne 3 : `A = (0.2482550783, 0.2482550783, 0.5034898435)`; `z₃ = (0.7517449217, 0.7517449217)`.
- Exercice 1, ligne 3 : poids `(0.1977758146, 0.4011120927, 0.4011120927)`; sortie `(0.5988879073, 0.8022241854)`.
- Exercice de dimensions : `8 × 8 × 128² = 1 048 576` scores; les dimensions de chaque tête, de la concaténation et de la sortie sont cohérentes.
- Exemple `B=1,T=4096,d_model=4096,H=32` : `536 870 912` scores; BF16 donne `1 073 741 824` octets, soit 1 GiB; les deux produits d’attention comptent `274 877 906 944` FLOPs; les quatre projections comptent `549 755 813 888` FLOPs.
- KV cache pour `L=32` couches, 32 têtes, `T=4096`, `d_k=d_v=128`, K et V en deux octets : `2 147 483 648` octets, soit 2 GiB.

Le facteur `1/√d_k`, l’application du masque avant softmax, les formes batchées, la proposition de combinaison convexe et la qualification des estimations comme analytiques sont cohérents. La distinction entre poids d’attention et preuve causale est également maintenue.

## Méthode de vérification

Le recalcul indépendant a utilisé Python et NumPy : projections identité, produits `QKᵀ`, softmax stable après soustraction du maximum, masque causal explicite et produit `A @ V`. Les coûts ont été recomputés à partir des formules `4BT²d_model`, `8BTd_model²` et `2LHTd_k·2 octets` pour le KV cache. Le bloc NumPy inclus dans le chapitre a produit les sorties attendues. Aucun accès réseau n’a été utilisé pour revérifier la disponibilité courante des ressources externes.

## Observation éditoriale non bloquante

Le front matter décrit désormais explicitement le chapitre comme rédigé, corrigé et relu, tout en conservant la réserve d’exécution du squelette PyTorch. Le périmètre est celui de la self-attention causale; ce statut ne vaut pas validation d’un chapitre complet reconstruisant toutes les parties d’un Transformer decoder-only.
