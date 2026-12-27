# Contrôle d’auteur — axes et contractions (01.02 + 01.03)

## Intention pédagogique

La leçon regroupe calcul matriciel, indices et produit tensoriel autour d’une seule décision : quels axes se somment, lesquels restent ? Elle distingue les rôles d’axes avant de donner un produit matriciel et un produit extérieur; la preuve courte explique la disparition de l’indice contracté.

## Vérification des dimensions et calculs

Avec

`A = [[1,2,0],[0,1,1]] ∈ R^(2×3)` et `B = [[1,0],[2,1],[0,3]] ∈ R^(3×2)`,

la contraction sur `j` produit une matrice de forme `2×2` :

- `C11 = 1·1 + 2·2 + 0·0 = 5`;
- `C12 = 1·0 + 2·1 + 0·3 = 2`;
- `C21 = 0·1 + 1·2 + 1·0 = 2`;
- `C22 = 0·0 + 1·1 + 1·3 = 4`.

Donc `C = [[5,2],[2,4]]`. Le produit extérieur de `a=(1,2)` et `b=(3,4,5)` conserve les axes et vaut `[[3,4,5],[6,8,10]]`, de forme `2×3`. Le quiz donne `B×N×C` pour la contraction `Y[b,n,c]=Σ_d X[b,n,d]W[d,c]`.

## Figure et limites

Le SVG original contient titre, description et texte alternatif. La figure compare une contraction matricielle à un produit extérieur; elle ne prétend pas afficher les valeurs de l’exemple sous forme graphique à l’échelle. Le texte rappelle que Kronecker est une représentation en blocs du produit tensoriel après un ordre de coordonnées fixé.

## Vérifications techniques

- Le JSON est analysé et passe `validateNativeCourse`; le renderer produit le cours et le quiz.
- Le SVG est valide en XML et possède un titre ainsi qu’une description.
- Les références MIT OpenCourseWare et `numpy.einsum` sont incluses avec leur usage et leur limite commentés.

La revue indépendante, l’intégration des routes et la suppression des pages Markdown historiques restent à faire après contrôle indépendant.
