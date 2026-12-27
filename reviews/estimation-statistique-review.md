# Relecture indépendante — Estimation statistique et incertitude d'échantillonnage

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/estimation-statistique.md`

## Périmètre

Relecture des hypothèses IID, biais/variance/EQM, erreur standard, preuve de l’absence de biais de `S²`, LLN/TCL, conditions et interprétation fréquentiste des intervalles `z`, `t` et de Wald, du bootstrap, des exemples, des neuf exercices et du bloc NumPy/SciPy. Les huit URL du tableau ont été testées par GET.

## Vérifications et éléments de preuve

- **Cadre IID et estimands :** le chapitre sépare correctement paramètre fixe, estimateur aléatoire et estimation observée. Les limites de l’hypothèse IID et la formule ajoutant les covariances en cas de dépendance sont exactes.
- **Biais, EQM et erreur standard :** la décomposition `EQM = Var(T) + Biais(T)²` est correcte. Sous IID de variance finie, `ES(X̄)=σ/√n`; le texte distingue cette incertitude de la dispersion individuelle `σ`.
- **Variance d’échantillon :** la preuve donne bien `Σ(Xᵢ−μ)²=Σ(Xᵢ−X̄)²+n(X̄−μ)²`. Par IID, les espérances des deux autres termes valent respectivement `nσ²` et `σ²`; donc `E[S²]=σ²` pour `n≥2`, sans hypothèse de normalité. La distinction avec le diviseur `n` pour un autre objectif est correcte.
- **LLN et TCL :** les énoncés distinguent convergence en probabilité et loi limite des fluctuations normalisées. La borne de Tchebychev `σ²/(nε²)` et la condition suffisante d’intégrabilité pour la loi forte IID sont justes. Le TCL est énoncé avec variance finie non nulle et sans prétendre que les observations deviennent normales.
- **Intervalles :** la définition de couverture fréquentiste est correcte. L’intervalle `z` est exact sous IID normal et `σ` connu, et qualifié d’asymptotique sous conditions TCL hors normalité. L’intervalle `t` est exact sous IID normal avec `n−1` degrés de liberté; l’extension asymptotique et les réserves sur dépendance/petit échantillon sont explicites. Le Wald est bien présenté comme approximation, avec avertissement pour petit `n` et probabilités extrêmes.
- **Calculs numériques :** pour `(2,3,7,8)`, `x̄=5`, `Σ(xᵢ−x̄)²=26`, `s²=26/3` et `s/√n≈1,4720`. Avec `σ=3`, l’intervalle `z` est `[2,060054…, 7,939946…]`. L’intervalle `t` est `[0,315566…, 9,684434…]`. Pour `18/30`, `p̂=0,6`, l’erreur standard plug-in est `0,0894427…` et Wald donne `[0,424695…, 0,775305…]`.
- **Bootstrap :** la description du rééchantillonnage avec remise, des intervalles percentile/BCa et des limites est correcte. Le texte précise que multiplier les réplications réduit le bruit Monte-Carlo mais ne répare ni un échantillon non représentatif ni une structure de dépendance détruite.
- **Exercices :** les neuf corrigés ont été recalculés. Biais/EQM, correction de Bessel, LLN/TCL, quantiles `z/t`, intervalle de proportion et problème du bootstrap IID sur série temporelle sont corrects.
- **Code :** le bloc unique Python a été extrait du Markdown et exécuté tel quel. Toutes les assertions passent et la sortie est `Toutes les assertions d'estimation statistique passent.` Les valeurs testées concordent avec les exemples.
- **Références :** GET effectué le 27 décembre 2026 sur les huit URL du tableau : les trois PDF MIT OCW répondent `200` avec type `application/pdf`; NIST, NumPy et les trois pages SciPy répondent `200` avec type HTML. Les ressources sont accessibles. Ce contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de calcul, de condition statistique ou d’interprétation n’a été relevée. Les limites du bootstrap et de l’intervalle de Wald sont formulées avec justesse. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « revue indépendante en attente ».
