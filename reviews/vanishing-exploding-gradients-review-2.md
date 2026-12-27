# Seconde revue indépendante — Vanishing et exploding gradients

**Verdict : ACCEPTÉ.**  
**Périmètre :** seconde vérification ciblée de la précision tanh en section VI, après correction. La nuance ajoutée est suffisante; le reste du rapport conserve les vérifications indépendantes déjà effectuées.

## Passage vérifié après correction

La section VI indique maintenant que le produit des dérivées tanh devient très petit et conditionne l’atténuation du gradient total à l’absence de compensation par les facteurs affines. Elle rappelle ensuite que la Jacobienne locale complète est $D^{(\ell)}W^{(\ell)}$ et que la petite dérivée de tanh ne garantit pas, à elle seule, une faible norme de ce produit. Cette précision corrige entièrement le point signalé. L’exemple de l’exercice 6 demeure conditionné à des poids scalaires unitaires.

## Vérifications mathématiques et numériques

- L’ordre de chaîne est correct : $J_F=J^{(L)}\cdots J^{(1)}$ et $\nabla_x\mathcal L=J^{(1)\top}\cdots J^{(L)\top}g^{(L)}$. La borne spectrale supérieure suit de la sous-multiplicativité. La borne inférieure est annoncée sous l’hypothèse nécessaire que chaque Jacobienne est de rang colonne maximal.
- Pour des poids indépendants, centrés, de variance $\sigma_W^2$, indépendants de $h$, et un biais déterministe $b_j$, les identités $\operatorname{Var}(z_j)=\sigma_W^2\sum_i\mathbb E[h_i^2]$ et $\mathbb E[z_j^2]=n_{\ell-1}\sigma_W^2q_h+b_j^2$ sont correctes lorsque les coordonnées de $h$ ont le même second moment. La distinction entre second moment ReLU et variance de sa sortie est juste.
- La récurrence backward est présentée comme une approximation de propagation des moments et mentionne explicitement les dépendances qui empêchent d’en faire une identité générale. Pour ReLU, le facteur $1/2$ est correct avec préactivation symétrique sans atome en zéro.
- Les calculs vérifiés donnent $0{,}9^{50}=0{,}00515377520732012$, $1{,}1^{50}=117{,}39085287969579$, $1{,}05^{30}=4{,}32194238$, $0{,}8^{30}=0{,}00123794004$, $\tanh'(2)=0{,}07065082485$ et $\tanh'(2)^8=6{,}2078\times10^{-10}$. Les facteurs Leaky ReLU, les exemples résiduels et le clipping sont cohérents.
- Les 12 exercices et corrigés ont été vérifiés numériquement ou algébriquement; aucune erreur de calcul supplémentaire n’a été relevée.

## Code, figure et références

Le bloc Python a été extrait sans modification puis exécuté avec `python3 -I`. Il termine avec succès; les assertions passent et le gradient analytique correspond aux différences finies centrées. L’erreur absolue maximale observée est $2{,}6728369517670103\times10^{-11}$.

Les six arêtes Mermaid sont prises en charge par le renderer de `app.js`; elles forment deux sous-graphes cohérents, l’un pour le produit de Jacobiennes et l’autre pour moments puis initialisation/architecture. Les libellés sont reconnus et tiennent dans les boîtes avec le retour à la ligne du renderer.

Les quatre PDF cités (Pascanu et al.; Glorot et Bengio; He et al.; Ba et al.) ont été récupérés en GET, chacun avec statut 200 et contenu PDF. Le texte extrait confirme les usages annoncés : produits de Jacobiennes et clipping dans le cadre RNN chez Pascanu et al.; propagation/saturation et initialisation chez Glorot et Bengio; hypothèses et facteurs forward/backward ReLU chez He et al.; calcul de LayerNorm et observations de stabilisation des états cachés récurrents chez Ba et al. La portée empirique de LayerNorm reste correctement qualifiée dans le chapitre.

**Aucune modification du chapitre ni des registres n’a été effectuée.**
