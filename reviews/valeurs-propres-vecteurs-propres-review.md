# Relecture indépendante — Valeurs propres et vecteurs propres

- **Objet relu :** `content/mathematiques/valeurs-propres-vecteurs-propres.md`
- **Verdict :** **ACCEPTÉ après clarifications de rigueur**
- **Portée :** polynôme caractéristique, espaces et multiplicités propres, diagonalisation, théorème spectral réel, valeurs singulières, dynamique linéaire, exemples et exercices. Cette revue ne valide pas les autres chapitres du cursus.

## Corrections demandées et vérifiées

- La preuve du théorème spectral explicitait les parties réelle et imaginaire d’un vecteur propre complexe : puisque la valeur propre est réelle, au moins une des deux fournit un vecteur propre réel non nul. Cette étape est maintenant présente.
- Pour une matrice rectangulaire large, la section sur les valeurs singulières précise la convention usuelle de longueur `min(m,n)` et explique les zéros supplémentaires dans le spectre de `AᵀA` lorsque `m<n`.
- Les critères de diagonalisation sont formulés sur le corps annoncé; l’égalité des multiplicités géométrique et algébrique est conditionnée au fait que le polynôme caractéristique se scinde sur ce corps.

## Points vérifiés

### Définitions et résultats

- Les racines de `det(tI−A)` donnent les valeurs propres sur `ℂ`; les espaces propres sont les noyaux de `A−λI`. L’exemple de la matrice symétrique `[[2,1],[1,2]]` donne bien `χ(t)=(t−1)(t−3)`, avec espaces propres `span((1,−1))` et `span((1,1))`.
- La preuve `1 ≤ m_g(λ) ≤ m_a(λ)` est cohérente : compléter une base de l’espace propre donne une représentation par blocs triangulaire supérieure et le facteur `(t−λ)^g` dans le polynôme caractéristique.
- La matrice de Jordan `[[1,1],[0,1]]` a multiplicité algébrique 2 et espace propre de dimension 1, donc elle n’est pas diagonalisable. Les critères de diagonalisation et le rôle du corps `ℝ` ou `ℂ` sont explicités sans généraliser à toute matrice.
- Pour `B=[[2,1],[0,3]]`, les vecteurs propres `(1,0)` et `(1,1)` donnent bien `P=[[1,1],[0,1]]`, `D=diag(2,3)` et `PDP⁻¹=B`.
- La démonstration du théorème spectral réel est complète dans son périmètre : valeurs propres réelles par hermiticité, existence d’un vecteur propre réel, orthogonalité des directions propres distinctes et récurrence sur l’orthogonal invariant.
- Les valeurs singulières proviennent de `AᵀA` et sont réelles non négatives. La liste de longueur `min(m,n)` et le cas `m<n` sont expliqués; les comparaisons aux valeurs propres des matrices symétriques PSD et symétriques générales sont correctes.
- Les conclusions dynamiques sont circonscrites : `ρ(A)<1` entraîne `A^k→0` en dimension finie; le texte distingue croissance, modes initiaux qui peuvent éviter l’instabilité et amplification transitoire d’une matrice non normale. Les conditions énoncées pour l’itération de puissance sont suffisantes et accompagnées d’un cas où la composante dominante est nulle.

### Calculs, exercices, code et références

- Les six corrigés concordent avec les formules : polynôme diagonal, bloc de Jordan avec facteur hors diagonale 2, diagonalisation triangulaire, vecteurs propres orthogonaux, rotation de spectre `±i` avec valeurs singulières `(1,1)`, et itération sur `diag(3,1)`.
- Le bloc Python a été extrait et exécuté directement depuis le Markdown. Tous les tests passent, dont `eigh`, le polynôme caractéristique, la matrice défective, `PDP⁻¹`, la rotation/SVD et l’itération de puissance.
- Les cinq références ont répondu **HTTP 200** en GET le 27 décembre 2026 : Goodfellow et al. (*Deep Learning*, chapitre d’algèbre linéaire), NumPy `eig`, `eigh`, `svd` et `poly`. Ce contrôle confirme l’accessibilité des liens, pas une lecture exhaustive de chaque ressource.

## Conclusion

Le chapitre est accepté pour le périmètre annoncé après les clarifications sur la preuve spectrale, le corps de diagonalisation et la convention de comptage des valeurs singulières rectangulaires. La revue ne valide pas le détail des algorithmes numériques avancés ni les autres chapitres.
