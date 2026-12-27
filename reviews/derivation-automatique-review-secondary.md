# Revue secondaire — Dérivation automatique

**Fichier examiné :** `content/mathematiques/derivation-automatique.md`  
**Verdict : ACCEPTÉ**  
**Portée :** revue scientifique et pédagogique indépendante du texte, des conventions, des calculs et du mini-code. Le statut éditorial du chapitre reste en attente de la décision du mainteneur.

## Vérifications

- **Conventions et dimensions.** Les vecteurs sont explicitement colonnes, la Jacobienne de `F : Rⁿ → Rᵐ` est `m × n`, le JVP est `J_F u ∈ Rᵐ` et le VJP est `J_Fᵀ v ∈ Rⁿ`. La relation entre Jacobienne d’une sortie scalaire et gradient colonne est cohérente avec `df = ∇fᵀ dx`.
- **Exemple analytique.** Pour `f(x,y)=xy+sin(x)`, le texte donne correctement `∇f=(y+cos x, x)ᵀ`. Au point `(2,3)`, cela donne environ `(2,583853163453, 2)`. Dans la direction `(1,-1)`, la JVP vaut `1+cos(2) ≈ 0,583853163453`.
- **Mode avant.** L’identité `(a+εȧ)(b+εḃ)=ab+ε(aḃ+ȧb)` découle bien de `ε²=0`; l’exemple dual transporte correctement la direction annoncée.
- **Mode arrière et DAG.** La propagation `̅x_j += ̅z (∂z/∂x_j)` est correcte. L’exemple `xy+sin(x)` illustre bien la somme des deux contributions reçues par `x`. La composition séquentielle applique correctement les Jacobiennes transposées aux adjoints.
- **Coût et mémoire.** Le comptage d’une JVP par direction d’entrée et d’une VJP par direction de sortie pour former une Jacobienne dense est correct. Le texte qualifie justement le coût réel de dépendant des primitives et du matériel. La description du stockage d’activations et du compromis mémoire/calcul du checkpointing est prudente.
- **Distinctions et limites.** La différence entre AD, dérivation symbolique et différences finies est exacte. Le passage sur ReLU à zéro distingue correctement absence de dérivée classique et convention de sous-gradient choisie par une bibliothèque. Les réserves sur les arrondis, la condition numérique et les opérations personnalisées sont adaptées au périmètre.
- **Exercices et corrigés.** Les sept corrigés sont cohérents avec les dimensions, les dérivées et le propos du chapitre. Le corrigé sur le point non différentiable de ReLU est exact.

## Exécution et références

J’ai extrait puis exécuté sans modification l’unique bloc Python du chapitre : il termine sans erreur et affiche `Tous les tests du chapitre passent.` Les assertions vérifient la valeur, la JVP, les deux composantes du gradient par reverse mode et les différences finies centrées. Les résultats obtenus pour le gradient sont `(2,583853163453, 2,000000000000)`; les différences finies sont `(2,583853163429, 2,000000000280)`, dans les tolérances du code.

Le 27 décembre 2026, les trois références citées répondaient toutes en HTTP 200 :

- Baydin et al., JMLR 2018 : <https://www.jmlr.org/papers/v18/17-468.html>
- Goodfellow, Bengio et Courville, *Deep Learning*, chapitre sur les réseaux feedforward : <https://www.deeplearningbook.org/contents/mlp.html>
- Documentation NumPy de `numpy.testing.assert_allclose` : <https://numpy.org/doc/stable/reference/generated/numpy.testing.assert_allclose.html>

Les calculs analytiques, la correspondance des équations avec le code et les exercices ont été relus. Aucun défaut scientifique nécessitant une correction n’a été relevé. La revue ne change pas le frontmatter ni le statut du cours.
