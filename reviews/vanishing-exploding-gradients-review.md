# Revue indépendante — Vanishing et exploding gradients

**Verdict : ACCEPTÉ**  
**Périmètre :** ordre des produits de Jacobiennes et bornes singulières, récurrences de seconds moments, exemples numériques, activations, résidus/normalisations/clipping, 12 exercices/corrigés, bloc différences finies, figure Mermaid et références.

## Vérifications mathématiques

La règle de chaîne respecte les formes et l’ordre : $J_F=J^{(L)}\cdots J^{(1)}$ et $\nabla_x\mathcal L=J^{(1)\top}\cdots J^{(L)\top}g^{(L)}$. La sous-multiplicativité fournit bien $\|J_F\|_2\leq\prod_\ell\|J^{(\ell)}\|_2$. La borne inférieure par $\prod s_{\min}(J^{(\ell)})$ est énoncée seulement lorsque chaque application est injective; si une Jacobienne a un noyau, aucune borne inférieure positive générale ne suit. Le texte distingue correctement les valeurs singulières d’un produit de produits coordonnée par coordonnée, et évite de déduire le comportement de toutes les directions depuis la seule norme spectrale.

Les récurrences de moments sont assorties de leurs hypothèses. Pour les poids centrés, indépendants et indépendants de $h$, $\operatorname{Var}(z_j)=\sigma_W^2\sum_i\mathbb E[h_i^2]$; le cas homogène et le terme de biais déterministe sont cohérents. Le facteur ReLU $1/2$ est appliqué au second moment sous symétrie, et non à la variance de la sortie non centrée. La récurrence forward distingue ensuite second moment et variance. La récurrence backward précise la factorisation idéalisée poids/masque/gradient, l’hypothèse d’indépendance du masque et du gradient aval, et le fait que l’indépendance exacte du masque avec les poids n’est pas acquise. Le cas ReLU exclut un atome en zéro.

Les nombres vérifiés sont corrects : $0{,}9^{50}=0{,}0051537752$, $1{,}1^{50}=117{,}3908529$, $1{,}05^{30}=4{,}32194238$, $0{,}8^{30}=0{,}00123794004$, $\sigma'(0)=1/4$, et $\tanh'(3)\approx0{,}009866$. Les calculs de résidus, $I+J_F$, bornes supérieure/inférieure conditionnelles, clipping et diagnostics de normes sont corrects et présentés sans garantie excessive. Les remarques sur normalisations, ReLU inactives et pente Leaky restent nuancées.

Les 12 exercices/corrigés ont été recalculés; leurs résultats sont corrects, incluant la borne de produit, les deux directions diagonales, la récurrence ReLU, le fan-out, le résidu scalaire et le clipping.

## Code, figure et références

Le bloc Python a été extrait et exécuté sous `python3 -I`. Il passe. Le gradient analytique du petit réseau tanh concorde avec les différences finies centrées; l’erreur absolue maximale observée est $2{,}67283695\times10^{-11}$, sous la tolérance annoncée. Les assertions sur $0{,}9^{50}$, $1{,}1^{50}$ et la diagonale de $J^{30}$ passent.

Les six arêtes de la figure satisfont la regex du renderer simplifié, sans incohérence entre libellés répétés. Le schéma distingue bien le produit de Jacobiennes, les moments et le diagnostic observé.

Les quatre références ont été vérifiées par GET : arXiv Pascanu, PMLR Glorot–Bengio, arXiv He et al., et arXiv Ba et al. répondent HTTP 200; les PDFs ont été téléchargés et consultés. Pascanu et al. développent les produits de Jacobiennes dans le cadre récurrent et proposent le clipping pour les gradients explosifs; le chapitre indique la limite de portée vers les architectures feedforward. Glorot–Bengio motive les analyses de propagation/initialisation. He et al. détaillent les récurrences ReLU de seconds moments avant/arrière. Ba et al. décrit LayerNorm et ses observations expérimentales; le chapitre ne transforme pas ces résultats en garantie d’isométrie.

Aucune correction restante identifiée. Je n’ai modifié ni le chapitre ni ses sources.
