# Revue indépendante — Jacobiennes et Hessiennes

- **Fichier relu :** `content/mathematiques/jacobiennes-hessiennes.md`
- **Verdict :** **ACCEPTÉ** dans le périmètre indiqué.
- **Portée :** conventions gradient colonne/Jacobienne, rang et noyau, Hessienne sous hypothèse $C^2$, Taylor d'ordre deux, critères locaux des points stationnaires, chaîne au second ordre, moindres carrés non linéaires, approximation Gauss–Newton, conditionnement, exemples et exercices.

## Vérifications scientifiques

- La convention $df=\nabla f^\top dx$ est tenue dans le chapitre. Pour $F:\mathbb R^n\to\mathbb R^m$, $J_F$ est bien de forme $m\times n$ et $dF=J_Fdx$; la règle de chaîne de premier ordre utilise les dimensions compatibles.
- Le noyau de la Jacobienne décrit correctement l'absence de variation au premier ordre. L'exemple $F(x,y)=(x^2+y,xy)$ au point $(1,2)$ donne $J=\begin{bmatrix}2&1\\2&1\end{bmatrix}$, de rang 1, et $J(1,-2)^\top=0$; le déplacement fini donne bien $(t^2,-2t^2)$.
- Sous $C^2$, la Hessienne est symétrique. La formule directionnelle $D^2f[h,h]=h^\top Hh$ et le Taylor à l'ordre deux sont cohérents avec les conventions colonne.
- Les conditions extrema sont correctement qualifiées : stationnarité nécessaire à un extremum intérieur, Hessienne PSD nécessaire au minimum, Hessienne PD suffisante à un minimum local strict sous $C^2$, et Hessienne indéfinie donnant une selle. Les exemples $x^4$ et $x^3$ illustrent à juste titre l'insuffisance du test semi-défini.
- La règle de chaîne au second ordre est complète : $J_F^\top H_gJ_F+\sum_a (\partial g/\partial y_a)H_{F_a}$; les deux termes ont forme $n\times n$.
- Pour $L=\tfrac12\|r\|^2$, la Hessienne exacte $J_r^\top J_r+\sum_a r_aH_{r_a}$ est correcte. L'exemple au point $(1/2,1/5)$ donne Gauss–Newton $I$ et Hessienne exacte $\operatorname{diag}(-1/2,1)$, ce qui vérifie la limite exposée.
- Le rapport de conditionnement $\kappa_2(J^\top J)=\kappa_2(J)^2$ est correct pour une Jacobienne de rang colonne plein.
- Les sept corrigés ont été recalculés; dimensions, rangs, gradients, Hessiennes et valeurs propres concordent.

## Vérifications exécutées

- Bloc Python extrait du Markdown : **réussi** (`Tous les tests du chapitre passent.`).
- Quatre liens cités, testés en GET avec `curl` : **HTTP 200** — Matrix Cookbook, chapitres Goodfellow *Numerical Computation* et *Deep Feedforward Networks*, et documentation NumPy `assert_allclose`.
- `git diff --check` sur le chapitre : **aucune erreur**.

Les différences finies sont correctement présentées comme des contrôles dépendants du pas et non comme des preuves générales. L'accès HTTP confirme la disponibilité des liens à la date du contrôle, pas une validation complète des contenus cités.

## Limites du verdict

Cette acceptation porte uniquement sur ce chapitre et les exercices relus. Elle n'évalue pas les autres contenus du cursus, l'intégration de ce chapitre dans l'application, ni les conditions de convergence globales des méthodes d'optimisation.
