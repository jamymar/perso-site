# Relecture indépendante — Information mutuelle

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/information-mutuelle.md`

## Périmètre

Relecture de la définition par KL et des cas singuliers, des équivalences d’entropie, de l’information conditionnelle et de l’indépendance, des règles de chaîne, de la formule gaussienne, des deux formes du DPI, du protocole/température/bornes InfoNCE, des exemples BSC/XOR, du bloc NumPy/SciPy, des neuf corrigés et des trois références.

## Vérifications et éléments de preuve

- **Définition et cas singuliers :** `I(X;Y)=D_KL(PXY||PX⊗PY)` est correcte. L’absence d’absolue continuité mène à une MI infinie; la relation continue déterministe non dégénérée est bien un exemple porté par la diagonale, nulle sous le produit des marginales. L’équivalence `I=0` ssi indépendance suit de l’égalité dans KL.
- **Entropies et chaîne :** les identités discrètes sont correctement limitées aux entropies finies. Les réserves sur les entropies différentielles, les changements d’échelle et les expressions `∞−∞` sont appropriées. La formule log-rapport conditionnel est qualifiée par les conditions d’existence.
- **Information conditionnelle :** la définition comme espérance d’une KL conditionnelle est correcte et non négative; son annulation équivaut à l’indépendance conditionnelle presque sûrement dans le cadre standard. Les deux formes de règle de chaîne sont exactes sous les conditions indiquées.
- **BSC et XOR :** pour `ε=0,1`, `h₂(ε)≈0,4690` et `I≈0,5310` bit. La paire `(X,Z)` de l’exemple XOR est uniforme sur quatre couples, d’où `I(X;Z)=0`, tandis que `I(X;Z|Y)=1` bit. Les corrigés associés sont corrects.
- **Gaussienne :** avec variances positives et `|ρ|<1`, le déterminant `σX²σY²(1−ρ²)` est strictement positif et la formule `−½ ln(1−ρ²)` nats est exacte. Pour `ρ=0,6`, elle vaut `0,22314355` nat, soit `0,32192809` bit. À `|ρ|=1`, les variances non nulles donnent une relation affine déterministe et la MI est infinie; le chapitre signale le passage à une loi singulière.
- **Deux sens du DPI :** la preuve pour `X→R→Y` est correcte sous `X ⟂ Y | R`. Pour une représentation déterministe `R=f(X)`, la chaîne pertinente avec une cible `Y` est `Y→X→R`, ce qui donne `I(R;Y)≤I(X;Y)`. Les deux hypothèses distinctes ne sont pas confondues.
- **InfoNCE :** la formule emploie `N` candidats, un positif joint choisi uniformément et `N−1` négatifs IID tirés de `PY`. Sous le protocole standard où ces tirages négatifs sont indépendants du couple positif, et pour un score arbitraire `s/τ` (`τ>0`), `log N−L_N` est bien une borne inférieure en nats, ou `log₂N−L_N` en bits. La température ne change pas le théorème : elle redéfinit l’échelle du critique, et sa perte reste non négative, donc la borne est au plus `log N`. L’exemple `N=32, L=2` donne `ln32−2≈1,4657` nat. Les limites des minibatches, faux négatifs et représentativité sont précisées. Pour lever toute ambiguïté, une mention explicite de l’indépendance entre les négatifs et le couple positif améliorerait encore l’énoncé, mais le schéma usuel est celui décrit.
- **Exercices :** les neuf corrigés sont justes, notamment le calcul normal, le cas singulier continu et la borne contrastive.
- **Code :** le bloc unique Python a été extrait du Markdown et exécuté tel quel. Toutes les assertions passent et la sortie est `Toutes les assertions d'information mutuelle passent.` Cela vérifie le BSC, la formule gaussienne, XOR, le DPI sur deux canaux et les valeurs annoncées.
- **Références :** GET effectué le 27 décembre 2026 : PDF MIT 6.441 et CPC arXiv répondent `200` (le PDF MIT en type `application/pdf`, arXiv en HTML); SciPy `entropy` répond `200` en HTML. Ce contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de définition, de formule, de chaîne de Markov ou de calcul n’a été relevée. Les cas singuliers et hypothèses de l’InfoNCE sont traités de manière cohérente. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « revue indépendante en attente ».

## Suite donnée à la précision

Après la revue, le chapitre précise explicitement que les négatifs InfoNCE sont indépendants du couple positif et les uns des autres, conformément au protocole utilisé dans l’argument de borne.
