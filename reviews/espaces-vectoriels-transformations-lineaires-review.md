# Relecture indépendante — Espaces vectoriels et transformations linéaires

- **Objet relu :** `content/mathematiques/espaces-vectoriels-transformations-lineaires.md`
- **Verdict :** **ACCEPTÉ après correction du titre**
- **Portée :** définitions d’espaces et sous-espaces, bases et coordonnées, linéarité, noyau/image/rang, matrice dans des bases fixées, changement de base, exemples et exercices.

## Correction demandée et vérifiée

La section VII était titrée « Exemple numérique — projection de `R^3` vers `R^2` », mais l’application définie est `T(x,y,z)=(x+y,y+z)`. C’est une application linéaire surjective, pas une projection. Le mainteneur a renommé le titre « Exemple numérique — application surjective de `R^3` vers `R^2` ». J’ai confirmé que le nouveau titre est présent et que l’ancien est absent; les calculs de l’exemple n’ont pas changé.

## Points vérifiés

### Définitions et résultats

- Le critère de sous-espace par stabilité sous les combinaisons `au+bv`, avec l’inclusion explicite de `0`, est correct. Les exemples des droites homogène/affine et de l’union des axes sont cohérents.
- Les définitions d’indépendance, base, coordonnées et dimension en dimension finie sont exactes; les deux familles proposées pour `R^2` sont bien des bases.
- La définition de linéarité préserve correctement les combinaisons linéaires. La distinction avec `F(x)=Ax+c` est exacte; l’écriture en dimension augmentée est accompagnée de la réserve appropriée sur le domaine initial.
- Le noyau est bien dans le domaine, l’image dans le codomaine. La démonstration du théorème du rang utilise une base du noyau complétée en une base du domaine; les images des vecteurs supplémentaires engendrent l’image et sont indépendantes.
- Les colonnes de `[T]_{W←U}` sont bien les coordonnées des images des vecteurs de la base du domaine, dans la base annoncée du codomaine. Avec les conventions données, la formule générale de changement de base `Q⁻¹AP` est correcte; le cas d’un endomorphisme avec même changement est `P⁻¹AP`.

### Exemples et exercices

- Base `((1,1),(1,-1))` : la matrice `P` a déterminant `-2`; les coordonnées de `(3,1)` sont `(2,1)`, et celles de `(4,2)` dans l’exercice 2 sont `(3,1)`.
- Pour `T(x,y,z)=(x+y,y+z)`, le noyau est `span{(-1,1,-1)}`. Les première et troisième colonnes forment la base canonique de `R²`; le rang vaut 2 et `3=1+2`. Chaque `(a,b)` a bien l’antécédent `(a,0,b)`.
- Pour `S(x,y)=(2x,y)` dans la base `((1,1),(1,-1))`, les deux images de base donnent les colonnes `(3/2,1/2)` et `(1/2,3/2)`, conformément à `P⁻¹SP`.
- Les six corrigés d’exercices sont cohérents, y compris le test que toute application linéaire `R⁴→R²` a un noyau de dimension au moins 2 et ne peut être injective.

### Bloc NumPy et sources

- Le bloc Python a été extrait du Markdown et exécuté tel quel. Tous les tests passent, dont le noyau, le rang, la résolution des coordonnées, la matrice changée de base et l’égalité `P @ S_basis @ x_basis == S @ x_standard`.
- Les GET sur la page MIT OCW et les deux pages NumPy ont répondu HTTP 200; pour NumPy, un `curl` avec User-Agent standard a été nécessaire après un 403 du client Python. Cela vérifie l’accès aux URLs, pas le contenu complet des pages.

## Conclusion

Le contenu mathématique, les calculs, les corrigés et le bloc de code sont cohérents dans le périmètre relu. Après la correction du titre, le bloc NumPy a été réexécuté et passe toujours. Le chapitre est accepté dans le périmètre indiqué.
