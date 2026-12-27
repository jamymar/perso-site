# Revue scientifique — Jacobiennes et Hessiennes

**Verdict : ACCEPTÉ**
**Fichier examiné :** `content/mathematiques/jacobiennes-hessiennes.md`
**Date de contrôle :** 27 décembre 2026
**Périmètre :** revue indépendante des conventions et dimensions, formules de dérivation d’ordre deux, critères d’extrema, Gauss–Newton, conditionnement, exemples et sept corrigés; exécution du bloc Python et vérification HTTP des quatre références indiquées.

## Résultats

Aucune correction scientifique requise dans le périmètre examiné. Le chapitre peut être intégré après cette revue.

- **Jacobienne et dimensions.** Pour `F : R^n → R^m`, `J_F` est `m × n` et `dF = J_F dx`; le rang et la dimension `n − r` du noyau sont cohérents. La distinction entre absence d’effet au premier ordre et effet d’ordre supérieur est correcte. Dans l’exemple en `(1,2)`, `J = [[2,1],[2,1]]`, le rang vaut 1, `h=(1,-2)` est dans le noyau et `F((1,2)+th)=(3+t², 2−2t²)`.
- **Hessienne, Taylor et extrema.** La convention colonne `df = ∇fᵀ dx`, la forme `D²f[h,h] = hᵀHh` et Taylor avec reste `o(||h||²)` sont cohérents sous les hypothèses annoncées. La symétrie est bien conditionnée à `C²`. Les critères de stationnarité, Hessienne définie, indéfinie et semi-définie sont correctement distingués; les exemples `x²+y²`, `x²−y²`, `x⁴` et `x³` illustrent correctement les conclusions et l’échec du test inconclusif.
- **Calculs quadratiques.** Pour `f=x²+xy+y²`, `H=[[2,1],[1,2]]`; au point `(1,-1)` dans la direction `(1,2)`, le terme linéaire vaut `−t`, `hᵀHh=14`, et l’évaluation exacte `f(a+th)=1−t+7t²` concorde avec Taylor.
- **Chaîne d’ordre deux.** La formule `H_(g∘F)=JᵀH_gJ + Σ_a (∂g/∂y_a) H_(F_a)` est correcte et tous les termes ont taille `n × n`. Les cas où le terme de courbure de `F` disparaît sont décrits correctement.
- **Gauss–Newton.** Pour `L=½||r||²`, `∇L=J_rᵀr` et `H_L=J_rᵀJ_r+Σ_a r_aH_(r_a)`; `J_rᵀJ_r` est PSD. L’exemple `(x²−1,y)` au point `(½,⅕)` donne bien `J_r=I`, `H_GN=I` et `H_L=diag(−½,1)`. Les conditions de coïncidence citées (résidu nul ou résidus affines) sont suffisantes et exactes.
- **Conditionnement et exercices.** Pour un Jacobien de rang colonne plein, les valeurs propres de `JᵀJ` sont les carrés des valeurs singulières, d’où `κ₂(JᵀJ)=κ₂(J)²`; la singularité en cas de perte de rang est correctement signalée. Les corrigés des sept exercices sont cohérents : noyau et rang de l’exercice 1, produit quadratique de l’exercice 2 (`4`), valeurs propres de l’exercice 3 (`6` et `−2`), distinction de l’exercice 4, simplification affine de l’exercice 5, Hessienne de l’exercice 6, et condition `10⁶` de l’exercice 7.

## Vérifications exécutées

Le bloc `python` a été extrait tel quel du Markdown et exécuté. Il s’est terminé avec succès et a affiché : `Tous les tests du chapitre passent.` Les assertions vérifient la Jacobienne par différences centrées, son rang et son noyau, la Hessienne et ses valeurs propres, ainsi que la comparaison entre Hessienne exacte et Gauss–Newton.

Contrôle GET avec redirections suivies le 27 décembre 2026 :

| Référence | Statut HTTP final |
|---|---:|
| Matrix Cookbook — PDF | 200 |
| Goodfellow — Numerical Computation | 200 |
| Goodfellow — Deep Feedforward Networks | 200 |
| NumPy — `assert_allclose` | 200 |

Ce contrôle confirme l’accessibilité des liens; il ne prétend pas constituer une revue exhaustive de leur contenu. Le chapitre a été relu sans modification.
