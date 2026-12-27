# Relecture indépendante — Optimisation convexe et non convexe

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/optimisation-convexe-non-convexe.md`

## Périmètre

Contrôle des définitions et conditions de domaine, Jensen, caractérisations de premier et second ordre, forte convexité, implications pour minima/stationnarité, points selles, quadratique, Hessienne logistique, exemple factorisé, bloc Python, neuf exercices et trois références.

## Vérifications et éléments de preuve

- **Domaines et Jensen :** les définitions de convexité d’ensemble/fonction sont exactes. Les critères par dérivées sont annoncés sur un domaine convexe ouvert. La version probabiliste de Jensen et l’exemple `X=±1`, `f(x)=x²` donnent `f(E X)=0≤E f(X)=1`.
- **Caractérisations :** le critère de premier ordre (tangente sous le graphe) est nécessaire et suffisant sous différentiabilité et convexité du domaine. Le critère de second ordre Hessienne PSD est correct sous les hypothèses régulières indiquées. La Hessienne PD est présentée comme suffisante, non nécessaire, à la stricte convexité. La borne uniforme `∇²f≽mI` correspond bien à la forte convexité; les distinctions sont justes.
- **Minima et stationnarité :** le raisonnement établit qu’un minimum local d’une fonction convexe est global et qu’une fonction strictement convexe a au plus un minimiseur (sans garantir son existence). Gradient nul intérieur est nécessaire au minimum local et suffisant au minimum global convexe. `u²−v²` donne un point selle avec Hessienne indéfinie; la réserve qu’une Hessienne PSD seule n’établit pas toujours un minimum est correcte.
- **Exemples analytiques :** pour la quadratique, le gradient s’annule en `(1,−1)`, les valeurs propres sont 2 et 4, et la valeur minimale est `−3`. Les assertions sur norme vs norme au carré sont exactes. Pour la logistique, `∇²L=Xᵀdiag(pᵢ(1−pᵢ))X` est PSD; plein rang colonne et poids strictement positifs impliquent stricte convexité. Les limites de forte convexité globale et d’existence sous séparabilité sont bien nuancées. Les probabilités de l’exemple sont `(0,35434369, 0,35434369, 0,59868766)` et les valeurs propres `1,01442197` et `1,54811070`, conformes au texte.
- **Exemple factorisé :** pour `g(a,b)=(ab−1)²`, le gradient est nul à l’origine et la Hessienne `[[0,−2],[−2,0]]` a pour valeurs propres `−2,2`; l’origine est bien une selle et `g` atteint zéro lorsque `ab=1`.
- **Exercices :** les neuf corrigés ont été recalculés. Combinaisons, Jensen, quadratique, critères globaux, selles, logistique, normes et domaine non convexe sont corrects.
- **Bloc :** le bloc unique Python a été extrait du Markdown et exécuté tel quel. Toutes les assertions passent et la sortie est `Toutes les assertions de convexité passent.`
- **Références :** GET effectué le 27 décembre 2026 : Boyd–Vandenberghe répond `200` avec type `application/pdf`; Goodfellow et SciPy `expit` répondent `200` en HTML. Ce contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de domaine, de condition d’optimalité, de calcul Hessien ou de corrigé n’a été relevée. Les propriétés suffisantes et nécessaires sont correctement distinguées. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « revue indépendante en attente ».
