# Relecture indépendante — Équations différentielles ordinaires et intégration numérique

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/equations-differentielles-ordinaires.md`

## Périmètre

Relecture des hypothèses et preuves de Picard–Lindelöf, de l’ordre global d’Euler, de RK4 et de la stabilité absolue/A-stabilité, du pas adaptatif et de la rigidité, des exemples et neuf corrigés, du bloc Python/SciPy et des deux références consultées.

## Vérifications et éléments de preuve

- **Picard–Lindelöf :** continuité locale en `(t,y)` et Lipschitz local en `y` uniformément en `t` sont des hypothèses suffisantes. L’argument de contraction mentionne aussi le contrôle du voisinage. L’exemple `y′=√|y|`, `y(0)=0` fournit bien les solutions `0` et `t²/4` pour `t≥0`; l’explosion de `y′=y²` à `t=1` illustre la portée locale.
- **Euler et ordre global :** Taylor donne un défaut local `O(h²)`. La récurrence `eₙ₊₁≤(1+Lh)eₙ+Ch²` sur un intervalle fixe conduit bien à `eₙ=O(h)`, sous les hypothèses indiquées. Pour `y′=y`, `h=0,1`, `1,1¹⁰≈2,59374246` et l’erreur absolue est `≈0,12453937`.
- **RK4 :** les pentes, poids et facteurs `h` sont bien placés. Sous régularité suffisante, défaut local `O(h⁵)` et erreur globale `O(h⁴)`. L’étape donnée à `h=0,1` produit `1,1051708333`, cohérente avec `e^0,1≈1,1051709181`.
- **Stabilité :** Euler explicite a `R(z)=1+z` et disque `|1+z|≤1`; pour `λ<0` réel, la condition est `0≤h≤2/|λ|`, avec égalité de module à la frontière. Euler implicite a `R(z)=1/(1−z)` et le calcul établit correctement `|R|≤1` pour `Re(z)≤0`, donc A-stabilité. Stabilité et précision sont séparées clairement.
- **Pas adaptatif et rigidité :** le contrôle SciPy est correctement décrit comme étant de type `atol+rtol|y|` par composante, sans le présenter comme une borne d’erreur globale. La définition opérationnelle de rigidité et les réserves sur les transitoires sont appropriées.
- **Ordres vérifiés par le code :** l’exécution du bloc donne les erreurs Euler `[0,22996183; 0,12453937; 0,06498412]` pour `h=0,2;0,1;0,05`, compatibles avec l’ordre 1. RK4 donne `[3,0692·10⁻⁵; 2,0843·10⁻⁶; 1,3580·10⁻⁷]`, avec ratios proches de 16.
- **Exercices :** les neuf corrigés ont été recalculés. L’étape Euler, les quatre pentes RK4, les intervalles de stabilité, la valeur exacte d’Euler implicite et l’interprétation des tolérances sont cohérents.
- **Code Python/SciPy :** le bloc unique a été extrait du Markdown et exécuté tel quel. Les assertions d’ordre, `solve_ivp`, racines et stabilité passent; sortie observée : `solve_ivp, stability factors and order checks passed.`
- **Références :** GET effectué le 27 décembre 2026 : le PDF de Teschl répond `200` avec type `application/pdf`; SciPy `solve_ivp` répond `200` en HTML. Ce contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de condition, de preuve d’ordre, de région de stabilité ou de calcul n’a été relevée. Les limites des tolérances et de la rigidité sont correctement formulées. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « en attente de revue scientifique indépendante ».
