# Contrôle d’auteur — espaces et transformations (01.01)

## Intention pédagogique

La leçon regroupe espace, base, application linéaire, noyau, image, rang et matrice autour d’une question : quelles directions une transformation conserve-t-elle ou efface-t-elle ? Elle garde l’explication parlée, un exemple unique vérifiable, un quiz et un schéma original.

## Vérification de l’exemple

Pour `T(x,y)=(x+2y,2x+4y)`, la matrice est `[[1,2],[2,4]]`; ses colonnes sont les images de la base canonique.

- `T(x,y)=(x+2y)(1,2)`, donc l’image est `span{(1,2)}` et le rang vaut 1.
- `T(x,y)=0` équivaut à `x+2y=0`, donc le noyau est `span{(-2,1)}` et sa dimension vaut 1.
- `dim(R²)=dim(ker T)+rang(T)` donne `2=1+1`.
- `v=(1,0)` et `v+(-2,1)=(-1,1)` ont la même image `(1,2)`.
- Pour le quiz, `T:R³→R²` avec `dim(ker T)=1` impose `rang(T)=2`.

## Figure et limites

Le SVG original porte un titre, une description et un texte alternatif. Il schématise une direction du noyau qui s’efface et une image de rang 1. Les coordonnées du dessin ne prétendent pas reproduire une échelle numérique exacte. La leçon reste limitée aux espaces réels de dimension finie.

## État

La validation des routes, l’intégration au manifeste, la suppression de l’ancienne source Markdown et la revue indépendante restent à faire après contrôle indépendant.
