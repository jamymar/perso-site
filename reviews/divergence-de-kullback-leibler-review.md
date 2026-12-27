# Relecture indépendante — Divergence de Kullback–Leibler

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/divergence-de-kullback-leibler.md`

## Périmètre

Contrôle de la définition discrète et mesure-théorique, des supports et de l’absolue continuité, de la preuve de Gibbs et de l’égalité, de la règle de chaîne, de la KL gaussienne, de l’orientation forward/reverse, de Jensen–Shannon, des liens NLL/MI, du code NumPy/SciPy, des neuf exercices et des trois références.

## Vérifications et éléments de preuve

- **Définition et support :** `P≪Q` est correctement défini par l’annulation de tout ensemble nul sous `Q`; si cette condition échoue, KL vaut `+∞`. La formule discrète/densité traite correctement `p=0` et `p>0, q=0`. Il est exact que `Q` peut porter une masse supplémentaire où `P=0` sans rendre directement KL infinie. L’invariance sous transformation bijective correctement appliquée aux deux lois est cohérente.
- **Preuve de Gibbs :** sous `P≪Q`, avec `r=dP/dQ`, la stricte convexité de `u ln u` et `∫r dQ=1` donnent `∫r ln r dQ≥0`; l’égalité impose `r=1` `Q`-p.s., donc `P=Q`. Le cas sans absolue continuité est traité comme infini. La conversion de base et ses unités sont correctes.
- **Règle de chaîne :** la décomposition du log-rapport en rapport marginal et rapport conditionnel est correcte sous les conditions de support indiquées; les cas de support manquant sont explicitement signalés pour la version étendue.
- **Normales :** la formule multivariée utilise bien des covariances PD et met l’inverse de `ΣQ` dans les termes corrects. Pour l’exemple, trace `1,5`, terme de moyenne `0,5`, divergence `D(P||Q)=0,5 ln2≈0,3466` nat et inverse `D(Q||P)=1−0,5 ln2≈0,6534` nat. La formule scalaire est cohérente.
- **Orientation et Jensen–Shannon :** les tendances « mass-covering » et « mode-seeking » sont présentées comme heuristiques dépendant de la famille et de l’optimisation, sans les rendre universelles. La JS est symétrique, bornée par `ln2` en nats et finie pour les lois discrètes finies à supports disjoints; le calcul des masses ponctuelles donne bien `ln2`.
- **NLL et MI :** l’espérance de NLL sous `P` égale `H(P)+D(P||Q)` lorsque les quantités sont définies; l’information mutuelle est correctement définie comme KL entre jointe et produit des marginales. Les réserves sur les densités continues et la causalité sont appropriées.
- **Exercices :** les neuf corrigés ont été recalculés. Les valeurs discrètes, cas de support infini, égalité dans Gibbs, règles de chaîne, calculs normaux, JS et orientation sont corrects.
- **Code :** le bloc unique Python a été extrait du Markdown et exécuté tel quel. Toutes les assertions passent et la sortie est `Toutes les assertions KL passent.` Cela vérifie notamment l’asymétrie, l’infini de support, la JS, la règle de chaîne et les deux orientations de la KL gaussienne.
- **Références :** GET effectué le 27 décembre 2026 : les deux PDF MIT 6.441 répondent `200` avec type `application/pdf`; SciPy `entropy` répond `200` en HTML. Ce contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de support, de preuve, de formule gaussienne, d’orientation ou de calcul n’a été relevée. Les réserves nécessaires sur les mesures et les tendances forward/reverse sont présentes. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « revue indépendante en attente ».
