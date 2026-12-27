# Relecture indépendante — Produit tensoriel et conventions d’indices

- **Objet relu :** `content/mathematiques/produit-tensoriel-conventions-indices.md`
- **Verdict :** **ACCEPTÉ après correction du corrigé de l’exercice 6**
- **Portée :** produits simples de vecteurs, produit extérieur, aplatissement C/F, produit de Kronecker, identité de produit mixte, contraction, permutation d’axes, exemples et exercices. Cette revue ne valide pas les autres chapitres du cursus.

## Points vérifiés

### Définitions et formes

- Avec les bases ordonnées annoncées, les coordonnées `(u ⊗ v)_(i,j) = u_i v_j` et leur représentation matricielle `uvᵀ` de forme `(m,n)` sont cohérentes. Le texte distingue correctement cet élément du produit scalaire, qui réduit un indice.
- L’aplatissement C indiqué par `k = i n + j` (indices à partir de zéro) donne bien `u ⊗ v` selon la convention de bases annoncée. L’aplatissement F donne `v ⊗ u` pour la matrice `uvᵀ`.
- Pour `A:(m,n)` et `B:(p,q)`, le Kronecker a bien la forme `(mp,nq)` et l’entrée de bloc indiquée respecte l’ordre C des paires d’indices.
- Le produit extérieur non nul a rang 1; le critère « rang au plus 1 si et seulement si produit extérieur » est correct, y compris le cas de la matrice nulle.
- La séparation entre produit tensoriel/Kronecker, contraction, produit terme à terme et permutation d’axes est exacte. L’explication de `transpose` comparé à `reshape` est appropriée pour NumPy.

### Identités et calculs

- Les identités de transposition et de produit mixte sont correctes sous les conditions dimensionnelles énoncées. La preuve du produit mixte factorise des sommes indépendantes sur `j` et `β` et conserve bien l’ordre des facteurs.
- Les exemples du produit extérieur et du Kronecker correspondent à leurs tableaux affichés. L’exercice 4 donne `Ax=(4,-1)`, `By=(3,5)`, et les deux côtés valent `(12,20,-3,-5)`.
- Une première lecture a trouvé une faute de forme dans le corrigé de l’exercice 6. L’auteur l’a corrigée : avec `C:(n,r)` et `D:(q,s)`, `C⊗D` est bien de forme `(nq,rs)` (et non `(nr,qs)`). Après correction, les dimensions intérieures s’accordent et les deux membres ont la forme `(mp,rs)`.

### Bloc NumPy et sources

- J’ai extrait et exécuté le bloc Python directement depuis le Markdown après la correction. Les assertions passent et la sortie est `Tous les tests du chapitre passent.`
- Les vérifications couvrent les valeurs de `np.outer`, l’aplatissement C, le Kronecker de matrices, l’action factorisée avec un facteur dédié `M`, et la permutation de `(2,3,4)` vers `(4,2,3)` puis retour.
- Les trois références NumPy citées ont répondu **HTTP 200** en GET le 27 décembre 2026 : `numpy.kron`, `numpy.outer` et `numpy.transpose`. Cela confirme l’accessibilité des URL, pas l’examen exhaustif de leur contenu. La documentation soutient les conventions d’implémentation citées; les démonstrations mathématiques sont données dans le chapitre.

## Remarque éditoriale, corrigée après revue

Les métadonnées `prerequisites` listaient le produit extérieur et les permutations d’axes, alors que le chapitre les introduit et les explique. Le mainteneur a remplacé ces éléments par les prérequis réellement supposés : vecteurs, matrices, produits matriciels élémentaires, sommes finies et lecture des indices. Cette correction éditoriale ne change pas le verdict scientifique.

## Conclusion

Après la correction de la forme dans l’exercice 6, les définitions, démonstrations, calculs, corrigés, conventions de coordonnées et bloc NumPy sont cohérents dans le périmètre relu. Le chapitre peut être déclaré accepté pour ce périmètre. La validation ne couvre pas les produits tensoriels d’espaces de dimension infinie ni les méthodes générales de décomposition tensorielle.
