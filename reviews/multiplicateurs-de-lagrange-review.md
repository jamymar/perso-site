# Relecture indépendante — Multiplicateurs de Lagrange et conditions KKT

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/multiplicateurs-de-lagrange.md`

## Périmètre

Contrôle de la convention `g≤0`, des signes et dimensions, de la nécessité KKT et des qualifications, du contre-exemple dégénéré, de la suffisance convexe/Slater, de la dualité faible/forte, des multiplicateurs et exemples, de la conversion SciPy, du bloc Python, des neuf exercices et des deux URL listées.

## Vérifications et éléments de preuve

- **Convention et dimensions :** pour `h:Rⁿ→Rᵖ`, `J_h` est `p×n`, donc `J_hᵀλ` est une colonne de longueur `n`. Avec `g_i≤0`, le lagrangien `f+λᵀh+μᵀg` et `μ≥0` ont les signes cohérents. Les multiplicateurs d’égalité restent libres.
- **Nécessité et qualification :** LICQ est correctement formulée pour les gradients des égalités et inégalités actives. L’exemple `min x` sous `x²≤0` a bien le seul point faisable `x=0`, mais la stationnarité `1+μ·0=0` est impossible; il illustre le défaut de qualification sans erreur.
- **Suffisance et Slater :** des KKT vérifiées suffisent au minimum global avec objectif et inégalités convexes, égalités affines et différentiabilité; la démonstration a le bon signe après stationnarité. Slater est correctement présenté comme condition suffisante de forte dualité/existence des multiplicateurs sous les hypothèses convexes, non comme condition nécessaire universelle.
- **Dualité :** avec `q(λ,μ)=inf_x L` et `μ≥0`, tout point faisable vérifie `L(x,λ,μ)≤f(x)`, donc `d*≤p*`; la preuve de dualité faible est correcte. L’égalité d* = p* est bien identifiée à l’absence d’écart dual, non garantie en général.
- **Exemples et multiplicateurs :** pour la projection sur `x+y=1`, solution `(1/2,1/2)`, `λ=−1`, valeur `1/2`; pour `x+y≥2` écrit `g=2−x−y≤0`, solution `(1,1)`, `μ=2`, valeur 2. L’interprétation du prix d’ombre est limitée à une analyse locale sous régularité.
- **SLSQP :** la conversion est juste : SciPy demande une fonction d’inégalité `≥0`; pour le cours `g=2−x₁−x₂≤0`, passer `−g=x₁+x₂−2`. Les multiplicateurs mathématiques sont ensuite contrôlés dans la convention du chapitre.
- **Exercices :** les neuf corrigés ont été recalculés. En particulier, l’exercice d’égalité donne `(3/2,1/2), λ=−3`; les deux exemples d’inégalités donnent les signes et valeurs de μ corrects.
- **Code :** le bloc unique Python a été extrait du Markdown et exécuté tel quel. Les deux appels SLSQP réussissent; les assertions de solutions, objectifs, faisabilité, stationnarité et complémentarité passent avec la sortie `Solutions analytiques et résidus KKT vérifiés.`
- **Références :** GET effectué le 27 décembre 2026 : Boyd–Vandenberghe répond `200` avec type `application/pdf`; SciPy `minimize` répond `200` en HTML. Les deux URL distinctes de la section finale sont accessibles. Ce contrôle confirme l’accès, pas une vérification exhaustive de la couverture de chaque résultat par les sources.

## Conclusion

Aucune erreur de signe, de dimension, de qualification, de dualité ou de calcul n’a été relevée. Les hypothèses de nécessité et de suffisance sont distinguées clairement. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « en attente de revue scientifique indépendante ».
