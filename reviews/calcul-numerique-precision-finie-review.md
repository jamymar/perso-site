# Revue scientifique — Calcul numérique en précision finie

**Verdict : ACCEPTÉ**  
**Périmètre :** chapitre 01.25, définitions IEEE 754, exemples, exercices, bloc NumPy et références.

## Vérifications scientifiques

- La distinction entre représentation, stabilité algorithmique et conditionnement est correcte. Le modèle relatif est explicitement limité aux opérations de base correctement arrondies avec résultat normal et fini; epsilon NumPy (`2⁻⁵²` en binary64), unité d’arrondi (`2⁻⁵³`) et ULP juste au-dessus de 1 sont distingués sans confusion.
- Les exemples d’annulation et de non-associativité sont justes. La rationalisation de `sqrt(1+x)-1`, `log1p`/`expm1`, l’explication de la perte de `1e-16` ajouté à `1e16`, et la réserve sur l’exactitude de Kahan sont cohérentes.
- Les significandes et plages indiquées pour binary16/FP16, bfloat16 et binary32/FP32 sont correctes. La distinction précision relative/plage d’exposants, l’accumulation en type plus large et le loss scaling sont formulés avec les limites utiles.
- Le softmax centré et `logsumexp` sont algébriquement corrects pour les logits finis. Les probabilités et la perte par `-z_y + logsumexp(z)` sont cohérentes. Les conseils sur tolérances absolue/relative et reproductibilité des réductions sont exacts.
- Les dix corrigés d’exercices concordent avec les formules et exemples du cours.

## Exécution et preuves

Le bloc Python/NumPy complet a été extrait et exécuté : **toutes les assertions passent**. Sorties observées :

- `0.1` formaté sur 17 chiffres : `0.10000000000000001`;
- racine directe/stable : `0.0` / `5e-17`;
- somme naïve/Kahan/`math.fsum` : `1.0` / `1.000000000001` / `1.000000000001`;
- somme en FP16 / accumulation FP32 / référence des valeurs FP16 stockées : `1000.0` / `999.755859375` / `999.755859375`;
- softmax centré : `[0.24472847, 0.66524096, 0.09003057]`, log-sum-exp : `1001.4076059644444`.

Les neuf URL listées (Oracle/Goldberg, IEEE, NumPy `finfo`, `log1p`, `expm1`, `sum`, `allclose`, PyTorch AMP et reproductibilité) ont été récupérées par requête GET et ont répondu **HTTP 200**.

Aucune correction scientifique requise. Je n’ai pas modifié le chapitre.
