# Revue indépendante — optimisation et contraintes (01.19 + 01.20)

## Verdict

**Accepté.** La convention de Lagrange et le signe du multiplicateur sont maintenant cohérents dans le cours et le contrôle auteur. Le point, son gradient et la géométrie du SVG concordent.

## Calculs et stationnarité

Pour f(x,y)=(x−2)²+(y−1)² et h(x,y)=x+y−1 :

- Le minimum sans contrainte est (2,1), où ∇f=0.
- Sous x+y=1, le Lagrangien annoncé est L=f+λh, donc la stationnarité est ∇f+λ∇h=0.
- Les équations 2(x−2)+λ=0, 2(y−1)+λ=0 et x+y=1 donnent x−y=1, puis (x*,y*)=(1,0) et λ=2.
- À ce point, ∇f=(-2,-2), ∇h=(1,1) et ∇f+2∇h=(0,0). Le point est admissible, f(1,0)=2 et le gradient est normal à la contrainte.

Le signe de λ dépend bien de la convention de Lagrangien. Le texte précise désormais que son interprétation comme sensibilité de la valeur optimale dépend aussi de cette convention.

## Convexité et KKT

Le cours fixe maintenant la convention g_i(x)≤0 avec L=f+λᵀh+Σ μ_i g_i. La faisabilité, la stationnarité, μ_i≥0 et μ_i g_i=0 correspondent aux conditions KKT dans cette convention. Pour f et g_i convexes différentiables et égalités affines, un point faisable satisfaisant KKT est un minimum global; Slater donne la nécessité sous l’hypothèse convexe énoncée. La distinction entre conditions locales de Lagrange et certificat global est correctement faite.

## Figure, pédagogie et contrôles

- Dans le SVG, le centre (2,1) est placé à 80 px à droite et 40 px au-dessus de l’origine; (1,0) est 40 px à droite. Avec la même échelle sur les axes, la droite dessinée correspond à x+y=1.
- Le cercle de rayon 56,6 px est tangent à la contrainte au point (1,0), puisque la distance au centre vaut 40√2 px. Les cercles intérieur et extérieur illustrent les niveaux avant et après le premier contact.
- Le vecteur dessiné depuis (1,0) pointe selon (−1,−1), comme ∇f(1,0), et est orthogonal à la droite dont la direction est (1,−1).
- Le parcours suit la décision annoncée : minimum libre, contrainte, condition normale, résolution et limites du certificat. Le quiz reprend le point admissible et la condition de tangence.
- Le JSON passe validateNativeCourse; le renderer produit le bloc de question et le quiz. Le SVG est valide en XML et possède un title et un desc; le module ajoute un texte alternatif et une légende cohérents. Les couleurs sont accompagnées de libellés, et l’illustration est statique.
- Les URL Boyd–Vandenberghe et MIT OCW ont répondu HTTP 200 et couvrent les conditions de Lagrange/KKT ainsi que les repères géométriques cités.

## Limites de la revue

Cette revue vérifie le cours et le visuel ciblés. Elle ne porte pas sur l’intégration aux routes, au manifeste ni à la couverture du site.
