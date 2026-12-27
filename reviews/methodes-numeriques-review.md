# Relecture indépendante — Méthodes numériques

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/methodes-numeriques.md`

## Périmètre

Contrôle de `eps`/unité d’arrondi et annulation, conditionnement/résidu/erreurs avant et arrière, borne résidu-erreur, hypothèses de bissection/Newton, ordres des différences finies, convergence quadratique de Newton et descente, exemples, code `solve`/`root_scalar`/BFGS, neuf exercices et six liens.

## Vérifications et éléments de preuve

- **Flottants :** en IEEE double, `eps≈2,22·10⁻¹⁶` est bien l’écart entre 1 et le flottant suivant; pour l’arrondi au plus proche, `u≈eps/2`. Le modèle relatif est explicitement limité aux résultats normaux sans débordement. `1e16+1−1e16` peut effectivement retourner zéro; pour `x=1e−16`, `1+x` s’arrondit à 1 en double et la forme rationalisée donne environ `5e−17`. Le conditionnement relatif de `√(1+x)−1` tend bien vers 1 près de zéro.
- **Conditionnement et erreur :** `κ₂(A)=||A||₂||A⁻¹||₂=σmax/σmin` est juste. La borne `||x−x̂||/||x||≤κ₂(A)||r||/||b||` suit de `x−x̂=A⁻¹r` et est correctement présentée comme parfois pessimiste. La quantité relative `||r||/(||A||||x̂||+||b||)` correspond à une mesure normique classique d’erreur arrière. Exemple diagonal : condition `10⁸`, perturbation relative de second membre ≈`10⁻⁸`, perturbation relative de solution ≈`0,707`.
- **Bissection/Newton :** continuité et changement de signe suffisent à garantir une racine dans le bracket. Après `k` bissections, l’erreur du milieu est bien au plus `(b−a)/2^(k+1)`. La formule de Newton a le bon signe et l’expansion quadratique `eₖ₊₁=[f″(r)/(2f′(r))]eₖ²+O(eₖ³)` est correcte sous racine simple/régularité/proximité. Les limites des racines multiples et des initialisations éloignées sont explicites.
- **Différences finies :** les erreurs de troncature avant `O(h)` et centrée `O(h²)` sont correctes; le compromis d’arrondi `O(u/h)` mène aux ordres de pas `u^(1/2)` et `u^(1/3)` après normalisation des échelles.
- **Descente et Newton :** sur une quadratique SPD, l’erreur de descente suit `(I−αQ)eₖ`; la convergence par pas constant exige `0<α<2/λmax`. Newton résout bien `H p=−∇f`; un pas exact atteint le minimum d’une quadratique à Hessienne constante SPD. La convergence quadratique locale sous Hessienne localement Lipschitz et minimum non dégénéré est correctement qualifiée.
- **Code :** le bloc unique Python a été extrait du Markdown et exécuté tel quel. Les assertions passent pour annulation/formule stable, solve/résidu/condition, système mal conditionné, bissection, Newton, différence centrée et BFGS; sortie observée : `Exemples flottants, résidus, racines, différences finies et optimisation vérifiés.`
- **Exercices :** les neuf corrigés ont été recalculés. L’estimation d’itérations de bissection (`13`), une étape de Newton, les pas de différence finie et le seuil du gradient sont corrects.
- **Références :** GET effectué le 27 décembre 2026 sur les six URL distinctes : Oracle Goldberg, Higham, NumPy `cond`/`solve` et SciPy `root_scalar`/`minimize` répondent toutes HTTP `200` en HTML. Ce contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de définition, de borne, d’ordre asymptotique ou d’hypothèse de convergence n’a été relevée. Les critères numériques sont distingués d’une certification d’exactitude. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « en attente de revue scientifique indépendante ».
