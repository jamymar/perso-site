# Contrôle d’auteur — action d’une matrice (01.04 + 01.05 + 01.06)

## Intention pédagogique

La leçon regroupe normes, valeurs propres et SVD autour d’une question commune : quelles directions une matrice étire et de combien ? Elle introduit la norme opérateur, donne le rôle particulier des vecteurs propres, puis utilise la SVD pour décrire aussi les matrices rectangulaires.

## Vérification de l’exemple

Pour `A = diag(3,1)` :

- `Ae₁=3e₁` et `Ae₂=e₂`, donc les directions propres sont les axes et les valeurs propres sont 3 et 1.
- Si `x=(x₁,x₂)` avec `||x||₂=1`, `||Ax||₂²=9x₁²+x₂²≤9`, avec égalité en `e₁`; donc `||A||₂=3`.
- A est symétrique définie positive, donc ses valeurs singulières sont 3 et 1 et ses directions singulières sont les axes.
- `||A||F=√(3²+1²)=√10`.
- Pour le quiz, des valeurs singulières 4 et 2 donnent `||A||₂=4` et `||A||F=√(4²+2²)=√20`.

La preuve `||Ax||₂²=xᵀAᵀAx` ramène le plus grand étirement à la plus grande valeur propre de `AᵀA`; les racines des valeurs propres sont les valeurs singulières.

## Figure et limites

Le SVG original porte un titre, une description et un texte alternatif. Il illustre le cas diagonal `diag(3,1)`; il ne représente pas une matrice rectangulaire ni une rotation des axes. La portée de l’exemple est indiquée dans le cours.

## État

Le module passe validateNativeCourse; l’intégration des routes, la revue indépendante et le remplacement de la source Markdown restent à faire après contrôle indépendant.
