# Revue indépendante — petites variations et courbure (01.08 + 01.09)

## Verdict : ACCEPTÉ

J’ai vérifié indépendamment le module `content/courses/01-08-variations-jacobiennes-courbure.json`, sa figure SVG et les références avant de consulter le contrôle auteur. Je n’ai trouvé aucune correction scientifique ou éditoriale bloquante.

## Vérifications mathématiques

Pour `f(x,y)=x²+2xy+3y²`, les dérivées sont

- `∇f=(2x+2y, 2x+6y)ᵀ`;
- `H=[[2,2],[2,6]]`, symétrique et de taille `2×2`.

Au point `a=(1,−1)`, le calcul donne `f(a)=2` et `∇f(a)=(0,−4)ᵀ`. Le point n’est donc pas stationnaire; seule la dérivée partielle en `x` s’annule. Avec `h=(0,1;0)ᵀ`, le terme linéaire vaut zéro et `½hᵀHh=0,01`. Le calcul direct `f(1,1;−1)=2,01` confirme `Δf=0,01`. Comme la fonction est quadratique, le développement de Taylor d’ordre deux est exact ici.

Une vérification indépendante par différences centrales avec `ε=10⁻⁵` a retrouvé le gradient `(0,−4)` et la Hessienne affichée; erreurs maximales observées respectivement `7,2×10⁻¹²` et `1,4×10⁻¹¹` (arrondies).

Les conventions et dimensions sont cohérentes : Jacobienne de `F:ℝⁿ→ℝᵐ` en `m×n`, gradient colonne d’une sortie scalaire et `df=∇fᵀdx`, Hessienne `n×n`. L’expansion avec reste `o(‖h‖²)` et la symétrie sous hypothèse `C²` sont correctement qualifiées. Le texte rappelle à juste titre que l’approximation est locale.

## Figure et clarté

Le SVG est bien formé, possède `title`, `desc`, `role="img"` et un lien `aria-labelledby`; son texte alternatif décrit la même situation que le cours. Le rendu Inkscape est lisible : la coupe `y=−1` montre le point `x=1`, sa tangente horizontale et le point `x=1,1`; le panneau de calcul rend explicites la pente nulle dans la direction du pas et la correction `0,01`. Les coordonnées et formules visibles correspondent au texte. Le déroulé oral est compact et le quiz cible la distinction essentielle entre dérivée partielle nulle et point stationnaire.

## Références

Les deux URL fournies répondent HTTP 200. J’ai consulté le *Matrix Cookbook* pour les conventions de différentiation matricielle et gradient/Hessienne, ainsi que le chapitre 4 de *Deep Learning* pour les Jacobiennes, Hessiennes et le rôle de l’approximation quadratique. Les usages décrits dans le module sont cohérents avec ces références.

- Petersen et Pedersen, *The Matrix Cookbook* (2012) : https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf
- Goodfellow, Bengio et Courville, *Deep Learning*, chapitre 4 : https://www.deeplearningbook.org/contents/numerical.html

## Périmètre

Revue limitée au contenu mathématique/pédagogique, à la figure liée et aux sources. Je n’ai pas modifié le module ni l’intégration de l’application.
