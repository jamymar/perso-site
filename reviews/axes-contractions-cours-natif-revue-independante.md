# Revue indépendante — axes, tenseurs et contractions (01.02 + 01.03)

## Verdict

**Accepté.** Après correction du mémo d’indices, le module est mathématiquement cohérent pour son périmètre introductif et rend la différence entre axes contractés et axes conservés compréhensible.

## Vérification des calculs et des formes

- Pour A de forme 2×3 et B de forme 3×2, les axes de taille 3 sont compatibles. Dans Cᵢₖ=ΣⱼAᵢⱼBⱼₖ, j est répété et sommé; i et k restent. La sortie a donc la forme 2×2.
- Recalcul du produit présenté : C₁₁=5, C₁₂=2, C₂₁=2, C₂₂=4, soit C=[[5,2],[2,4]].
- Le produit extérieur de (1,2) et (3,4,5) donne [[3,4,5],[6,8,10]], de forme 2×3; ses deux axes sont conservés sans somme.
- Dans le quiz, Y[b,n,c]=Σ_d X[b,n,d]W[d,c] contracte D et conserve B, N et C; la forme est B×N×C. Un exemple avec B=4, N=5, D=3 et C=7 produit bien une sortie de forme (4,5,7).

## Conventions d’indices et Kronecker

Le mémo corrigé demande maintenant de barrer l’indice répété une fois dans chaque facteur, ce qui correspond à la notation du cours où les indices sont tous en position basse. La première formulation « une fois en haut et une fois en bas » aurait été incohérente avec AᵢⱼBⱼₖ.

La contraction et le produit extérieur sont distingués par les axes sommé/disparus et conservés. La version révisée précise que le produit tensoriel de matrices m×n et p×q garde quatre axes, puis que le regroupement des paires de coordonnées donne le produit de Kronecker de forme (mp)×(nq). Cette convention est mathématiquement correcte et répond à la réserve de précision de la première revue; le texte sépare aussi Kronecker du produit matriciel et du produit terme à terme.

## Pédagogie, figure et vérifications

- Le parcours suit la décision annoncée : nommer les axes, identifier l’indice partagé, puis lire la forme de sortie. L’exemple numérique vérifie une contraction et un produit extérieur dans la même séquence.
- Le JSON passe validateNativeCourse; le renderer produit le bloc de question et le quiz accessible.
- Le SVG est valide en XML et possède un title et un desc. Le texte alternatif et la légende décrivent les opérations et les formes montrées. Les indications imprimées sur l’indice j et les formes complètent les couleurs; aucune animation n’ajoute de mouvement.
- Les deux sources du module ont répondu HTTP 200. MIT OCW couvre le produit matriciel et NumPy einsum documente l’écriture d’indices pour contractions et permutations.

## Limites de la revue

Cette revue accepte le périmètre compact demandé. Elle ne vérifie pas l’intégration aux routes, au manifeste ni à la couverture du site.
