# Relecture indépendante — Introduction aux équations différentielles stochastiques

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/introduction-equations-differentielles-stochastiques.md`

## Réévaluation de la correction

La formulation initialement imprécise de la section II.3 a été corrigée : l’extension par complétion vise maintenant les processus prévisibles `H` vérifiant `E∫₀ᵀ H_t² dt < ∞`, avec les processus progressivement mesurables donnés comme condition suffisante courante. L’énoncé d’espérance nulle a lui aussi été qualifié pour les intégrandes prévisibles. Cela résout le seul point relevé : l’intégrale d’Itô n’est plus attribuée à tout processus simplement adapté.

## Vérifications effectuées

- **Cadre probabiliste :** Brownien adapté à une filtration où les incréments futurs sont indépendants du passé; condition initiale `F₀`-mesurable et processus solution adapté. Ces hypothèses sont cohérentes avec le cadre fort annoncé.
- **Isométrie d’Itô :** pour les processus simples, les termes diagonaux donnent `E[H_k²]Δt_k`; les termes croisés s’annulent par conditionnement sur la filtration avant le dernier incrément. La formule obtenue est `E[(∫H dW)²]=E∫H²dt`.
- **Variation quadratique et Itô :** `E[Q_n]=T`, `Var(Q_n)=2T²/n`; sur subdivisions dyadiques, Chebyshev/Borel–Cantelli donne la convergence presque sûre vers `T`. Le terme `½σ²fₓₓ` est correctement dérivé. L’expression `[X]_t=∫₀ᵗσ²(s,X_s)ds` est celle d’une solution continue d’EDS sous les conditions d’intégrabilité usuelles.
- **Existence/unicité :** Lipschitz global en l’état, croissance linéaire, mesurabilité temporelle et `E|ξ|²<∞` constituent un cadre standard suffisant pour une solution forte continue unique.
- **Euler–Maruyama :** l’incrément `√h Z` a la variance correcte `h`. L’ordre fort `1/2` général (diffusion d’état) et l’ordre faible 1 sont présentés sous des hypothèses supplémentaires de régularité; le couplage utilise les mêmes incréments Brownien.
- **Exemples et exercices :** GBM a le correctif Itô `−σ²/2`; sa moyenne vaut `S₀e^{μt}` et sa médiane `S₀e^{(μ−σ²/2)t}`. La solution OU et sa variance `σ²(1−e^{−2θt})/(2θ)` sont justes. Les dix exercices ont été recalculés.
- **Code NumPy :** le bloc unique a été extrait et exécuté. Les assertions passent. Pour le seed 2026, les erreurs fortes EM sont `[0,08787; 0,06135; 0,04335; 0,03069]` et les ratios `[1,4321; 1,4152; 1,4128]`; les biais faibles ont des ratios `[1,9824; 1,9911; 1,9955]`, compatibles avec les ordres annoncés.
- **Sources :** GET effectué le 27 décembre 2026 : Särkkä–Solin répond `200` avec type PDF; Encyclopedia of Mathematics et NumPy `standard_normal` répondent `200` en HTML. Les ressources sont accessibles; le contrôle HTTP ne constitue pas une confrontation exhaustive de toutes les preuves à leurs sources.

## Conclusion

La correction ciblée résout le seul point relevé. Les dérivations, hypothèses de convergence, exemples et code sont cohérents. **Aucune correction supplémentaire n’est nécessaire**; le chapitre peut quitter l’état « en attente de revue indépendante ».
