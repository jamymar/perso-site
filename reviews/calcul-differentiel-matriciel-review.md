# Revue indépendante — Calcul différentiel matriciel

- **Fichier relu :** `content/mathematiques/calcul-differentiel-matriciel.md`
- **Verdict :** **ACCEPTÉ** dans le périmètre du chapitre.
- **Portée :** convention de gradient colonne, différentielle/Jacobienne, règle de chaîne, dérivées quadratiques et de trace/Frobenius, exemples, exercices, code et liens cités.

## Vérifications scientifiques

- La différentielle est définie comme l'application linéaire de la linéarisation, avec reste `o(||h||)`. La distinction entre `Df(x)`, son action `df` sur `dx`, la Jacobienne et le gradient est cohérente.
- La convention `df = ∇f(x)^T dx` est maintenue sans changement. Pour `F:R^n→R^m`, la Jacobienne a bien la forme `(m,n)` et `dF=J_F dx`; pour une perte scalaire composée, la remontée `∇_x=J_F^T∇_y` donne une colonne `(n,1)`.
- Le calcul de `∇(x^T A x)=(A+A^T)x` est correct sans hypothèse de symétrie; la simplification `2Ax` est correctement limitée au cas symétrique.
- Sous le produit de Frobenius annoncé, `∇_X tr(C^T X)=C`, `∇_X (1/2 tr(X^T A X))=(A+A^T)X/2`, et `∇_X (1/2 ||AX-B||_F^2)=A^T(AX-B)` ont les orientations et dimensions correctes.
- Les identités de trace utilisées sont compatibles avec les formes spécifiées; l'ordre de multiplication de la règle de chaîne est correct.

## Calculs et exécution

- L'exemple de Jacobienne en `(1,3)` donne `[[1,2],[3,1]]`; pour le déplacement `(0.01,-0.02)`, la variation linéarisée est `(-0.03,0.01)`.
- Pour la forme quadratique non symétrique, `x=(1,2)`, `A=[[2,1],[0,3]]` donnent `x^T A x=16`, `∇f=(6,13)` et la direction `(2,-1)` une dérivée égale à `-1`.
- Pour la couche affine de l'exemple, `y=(5,1)` et `W^T y=(4,11,1)`.
- Pour les moindres carrés, le résidu `(-1,-2,-1)`, la perte `3` et le gradient `(-2,-4)` concordent avec les formules.
- Le bloc Python extrait du Markdown a été exécuté tel quel. Tous les contrôles analytiques contre les différences finies centrées passent et la sortie est `Tous les tests du chapitre passent.`
- `git diff --check` ne signale pas d'erreur d'espacement dans le chapitre.

## Sources et limites

- Le PDF de *The Matrix Cookbook* et la page NumPy `assert_allclose` répondent tous deux **HTTP 200**.
- Ce contrôle confirme l'accessibilité des URL, pas une validation externe de tout le contenu. Les formules centrales du chapitre ont été vérifiées par dérivation indépendante.
- Les différences finies vérifient les points et directions du code; elles ne remplacent pas une preuve générale.

La revue accepte le chapitre pour les espaces réels finis, la convention gradient colonne et les dérivées indiquées. Elle ne valide pas les dérivées d'ordre supérieur, les tenseurs d'ordre supérieur ni les fonctions non différentiables, explicitement hors périmètre.
