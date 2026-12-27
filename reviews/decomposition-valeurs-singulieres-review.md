# Relecture indépendante — Décomposition en valeurs singulières

- **Objet relu :** `content/mathematiques/decomposition-valeurs-singulieres.md`
- **Verdict :** **ACCEPTÉ après ajout des démonstrations de la SVD et d’Eckart–Young–Mirsky**
- **Portée :** SVD complète/réduite/compacte, noyaux gauche et droit, liens avec `AᵀA` et `AAᵀ`, pseudo-inverse, moindres carrés, approximation de rang, exemples et exercices. Cette revue ne valide pas les autres chapitres du cursus.

## Corrections demandées et vérifiées

Une première lecture a trouvé que le chapitre énonçait l’existence de la SVD et l’optimalité d’Eckart–Young–Mirsky sans les démontrer, alors que le brief demande des démonstrations. Le mainteneur a ajouté :

- une construction de la SVD à partir du théorème spectral de `AᵀA`, en vérifiant `ker(AᵀA)=ker(A)`, l’orthonormalité des vecteurs singuliers gauches associés aux valeurs positives et le complément orthonormé de `ker(Aᵀ)`;
- une preuve des bornes supérieures par la troncature, une borne spectrale inférieure par intersection dimensionnelle avec `ker(B)`, puis la borne Frobenius par projection sur l’espace des lignes d’une approximation `B` et allocation de poids aux plus grandes valeurs singulières.

Les dimensions, hypothèses et arguments de ces deux ajouts sont cohérents. La somme des poids `αᵢ` est `rang(B)≤r`, donc elle ne peut capturer plus que la somme des `r` valeurs propres décroissantes de `AᵀA`; le reste donne bien la borne de Frobenius annoncée.

## Points vérifiés

### Formes, rang et sous-espaces

- Pour `A:(m,n)` et `p=min(m,n)`, les dimensions complète `(m,m)(m,n)(n,n)`, réduite `(m,p)(p,p)(n,p)` et compacte de rang `k` `(m,k)(k,k)(n,k)` sont compatibles avec `A=UΣVᵀ`.
- La compactification retire les singularités nulles, tandis que la SVD réduite conserve jusqu’à `p` valeurs, y compris les zéros; le cas `A=0` avec rang `k=0` est signalé.
- La construction depuis `AᵀA` donne bien `Avᵢ=σᵢuᵢ` et `Aᵀuᵢ=σᵢvᵢ` pour `σᵢ>0`. Les compléments de bases orthonormées rendent compte des noyaux de dimensions `n-k` et `m-k`.
- Les matrices `AᵀA` et `AAᵀ` ont pour valeurs propres non nulles les `σᵢ²`; leurs multiplicités de zéro peuvent différer pour une matrice rectangulaire.

### Pseudo-inverse, approximation et corrigés

- Pour l’exemple `A=[[3,0],[0,2],[0,0]]`, `AᵀA=diag(9,4)`, `AAᵀ=diag(9,4,0)`, les valeurs singulières sont `(3,2)` et le rang vaut `2`.
- Le pseudo-inverse annoncé est `[[1/3,0,0],[0,1/2,0]]`. Pour `b=(6,3,5)`, `A⁺b=(2,3/2)` et `A(A⁺b)=(6,3,0)`; le résidu `(0,0,-5)` est orthogonal à l’image.
- La troncature de rang 1 a erreur spectrale `σ₂=2` et erreur Frobenius `sqrt(σ₂²)=2`. La preuve d’optimalité établit les deux bornes inférieures pour toute matrice de rang au plus 1 (et, dans le raisonnement général, de rang au plus `r`).
- Les six exercices sont cohérents : dimensions des variantes, noyaux, valeurs propres des produits, pseudo-inverse, approximation de rang 1 et distinction SVD/diagonalisation.

### Bloc reproductible et références

- J’ai extrait et exécuté directement le bloc Python du Markdown après les ajouts de preuve. Les assertions passent et affichent `Tous les tests du chapitre passent.` Elles vérifient la SVD complète et réduite, l’orthogonalité, la reconstruction, le pseudo-inverse, les moindres carrés et les erreurs spectrale/Frobenius.
- Les quatre liens cités ont répondu **HTTP 200** en GET le 27 décembre 2026 : NumPy `svd`, `pinv`, `lstsq` et Goodfellow et al., *Deep Learning*, chapitre d’algèbre linéaire. Ce contrôle confirme l’accès aux pages, pas la lecture intégrale de chaque ressource.

## Périmètre et limites

Le chapitre traite des SVD réelles finies, du pseudo-inverse, des moindres carrés et de l’approximation de rang. Il ne couvre pas les méthodes itératives à grande échelle, les perturbations précises des sous-espaces singuliers, la décomposition tensorielle ou les méthodes robustes au bruit. Les rangs numériques et pseudo-inverses restent sensibles à la tolérance.
