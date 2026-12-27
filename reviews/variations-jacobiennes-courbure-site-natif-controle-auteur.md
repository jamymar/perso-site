# Contrôle d’auteur — variations, Jacobiennes et courbure (01.08 + 01.09)

## État

Le module content/courses/01-08-variations-jacobiennes-courbure.json regroupe 01-08-calcul-differentiel-matriciel et 01-09-jacobiennes-et-hessiennes sous l’identifiant canonique 01.08. Les sources historiques restent en place. Ce contrôle d’auteur n’est pas une revue indépendante.

## Fil pédagogique

- Question centrale : comment une petite perturbation d’entrée change-t-elle la sortie, et quand le terme de courbure devient-il nécessaire ?
- L’intuition de linéarisation mène aux formes de la Jacobienne, du gradient colonne et de la Hessienne. Une courte note relie le gradient matriciel au produit de Frobenius.
- L’exemple unique réunit toutes les notions : pente selon x nulle au point, gradient complet non nul, puis variation exacte de 0,01 révélée par la courbure.
- La figure SVG originale montre la coupe de la surface à y fixé, sa tangente horizontale et le terme quadratique. Elle a un titre, une description, un texte alternatif et une légende; elle est statique.

## Calculs vérifiés

Pour f(x,y)=x²+2xy+3y²,

- ∇f=(2x+2y, 2x+6y)ᵀ;
- H=[[2,2],[2,6]], de forme 2×2;
- en a=(1,−1), f(a)=2 et ∇f(a)=(0,−4)ᵀ, donc le point n’est pas stationnaire;
- pour h=(0,1;0)ᵀ, ∇f(a)ᵀh=0 et ½hᵀHh=½·2·0,1²=0,01;
- directement, f(1,1;−1)=1,21−2,2+3=2,01, donc Δf=0,01. Comme f est quadratique, la formule de Taylor à l’ordre deux est exacte.

## Vérifications techniques et sources

- Le JSON est analysé et passe validateNativeCourse sans erreur; le renderer produit le cours et le quiz.
- Le SVG est parsé comme XML et possède un titre et une description.
- Le Matrix Cookbook de Petersen et Pedersen a été consulté pour les identités de différentiation matricielle; son passage sur le gradient et la Hessienne utilise aussi les conventions mentionnées dans le cours. Le chapitre 4 de Deep Learning a été consulté pour l’approximation de Taylor d’ordre deux et le conditionnement. Les deux URLs ont répondu HTTP 200.

## Limites du contrôle

La linéarisation et Taylor décrivent un voisinage du point. Pour une fonction non quadratique, le terme quadratique n’est pas généralement exact à pas fini. L’exemple montre une dérivée partielle nulle, pas un point stationnaire. L’intégration aux routes et au catalogue n’est pas incluse; le module attend une revue indépendante.
