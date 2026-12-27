# Contrôle d’auteur — optimisation et contraintes (01.19 + 01.20)

## Intention pédagogique

La leçon relie convexité, points stationnaires et multiplicateurs de Lagrange autour de la question : comment une contrainte change-t-elle le meilleur point, et quand peut-on en certifier l’optimalité ? Elle présente KKT sans développer une longue liste de qualifications.

## Vérification de l’exemple

Pour `f(x,y)=(x−2)²+(y−1)²` et `h(x,y)=x+y−1=0` :

- Sans contrainte, le minimum est `(2,1)`.
- `∇f=(2(x−2),2(y−1))` et `∇h=(1,1)`.
- Avec `L=f+λh`, la stationnarité `∇f+λ∇h=0` et `x+y=1` donnent `2(x−2)+λ=0`, `2(y−1)+λ=0`, donc `x−y=1`.
- La solution est `(x*,y*,λ)=(1,0,2)`; elle est admissible, `f(1,0)=2`, et `∇f(1,0)=(−2,−2)` est normal à la droite.
- Le quiz choisit le même point admissible et la même condition de tangence.

## Figure et limites

Le SVG original contient titre, description et texte alternatif. Ses courbes circulaires sont les niveaux de la fonction choisie; la droite est la contrainte d’égalité; le premier contact est le minimum projeté. Le cours distingue stationnarité locale des certificats globaux par convexité et qualifications des contraintes.

## Vérifications techniques

- Le JSON est analysé et passe `validateNativeCourse`; le renderer produit le cours et le quiz.
- Le SVG est valide en XML et possède un titre ainsi qu’une description.
- Les références Boyd–Vandenberghe et MIT OCW sont commentées avec leur portée.

La revue indépendante, l’intégration des routes et la suppression de la page Markdown historique restent à faire après contrôle indépendant.
