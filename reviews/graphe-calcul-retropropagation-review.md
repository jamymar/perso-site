# Revue indépendante — Graphe de calcul et rétropropagation

**Verdict : ACCEPTÉ**  
**Périmètre :** règle de chaîne sur DAG, fan-out et ports répétés, preuve par chemins et ordre inverse, VJP et formes, exemple, coût et mémoire, réduction de lot, 12 exercices/corrigés, bloc NumPy, figure et sources.

## Vérifications scientifiques et numériques

La règle de chaîne distingue les positions d’argument (*ports*). Pour une opération $q=f_q(x_{q,1},\ldots,x_{q,r_q})$, elle somme $\bar q\,\partial f_q/\partial x_{q,k}$ sur chaque port qui reçoit le nœud $v$. La dérivée locale est prise en traitant les ports comme arguments indépendants. La formule de chemins utilise les mêmes ports. Pour $q=u\cdot u$, les deux contributions locales valent $u\bar q$ et s’additionnent en $2u\bar q$, sans compter deux fois la dérivée totale $2u$. Le nouvel exemple dans le code vérifie cette accumulation à deux ports.

Les formes VJP sont correctes : pour $F:\mathbb R^n\to\mathbb R^m$, $J_F\in\mathbb R^{m\times n}$, $J_Fu\in\mathbb R^m$ et $J_F^\top v\in\mathbb R^n$. Les règles $\bar x=W^\top\bar z$, $\bar W=\bar z x^\top$ et $\bar b=\bar z$ ont les dimensions annoncées. La réduction du broadcast $Y_{ij}=X_{ij}+b_j$ donne correctement $\bar b_j=\sum_i\bar Y_{ij}$.

La preuve par ordre topologique inverse est valide pour un DAG fini : les contributions de tous les successeurs d’un nœud ont été accumulées avant le traitement de ses ports. Le partage de nœuds et les occurrences d’un même nœud à plusieurs ports sont pris en compte.

L’exemple $u=x+y$, $v=ux$, $w=uy$, $L=v+w$ au point $(2,3)$ donne $u=5$, $v=10$, $w=15$, $L=25$ et gradients $\bar x=\bar y=10$, confirmés par $L=(x+y)^2$. Les remarques de coût et de mémoire restent qualifiées comme des tendances dépendant des primitives et de l’implémentation. Les conventions somme, moyenne et somme pondérée du lot sont cohérentes avec les exemples. Les 12 exercices et corrigés ont été vérifiés; leurs dimensions et résultats sont corrects.

J’ai extrait et exécuté le bloc Markdown sous `python3 -I`. Il passe, y compris le nouveau contrôle à deux ports pour $u\cdot u$. Sortie observée : gradients inverses `[10.0, 10.0]`, différences finies `[9.999999999621423, 10.00000000139778]`, gradients batch somme/moyenne `5.0` et `2.5`. `npm test` passe : **15/15**.

## Figure et accessibilité

Le diagramme emploie maintenant la forme d’arête étiquetée des deux côtés. J’ai appliqué la regex du renderer à chaque ligne : **11 arêtes sur 11 reconnues**, sans libellé divergent pour les nœuds réutilisés. Les neuf nœuds et toutes les branches du DAG, y compris la chaîne arrière $L\to S\to A\to G$, sont donc fournis au générateur SVG. Le texte des libellés tient dans les lignes produites par le renderer.

Le SVG porte le libellé accessible générique « Schéma de flux décrit dans le chapitre ». Le test de contenu vérifie sa présence et l’absence de l’ancien libellé fixe relatif à l’attention.

## Sources et limites d’accès

- La page et le PDF du survey de Baydin et al. (JMLR) répondent HTTP 200; j’ai consulté le texte du PDF de 43 pages. Il décrit explicitement la rétropropagation comme liée au mode inverse de l’AD et étaye les explications de règle de chaîne et de coûts.
- La documentation PyTorch 2.16 répond HTTP 200 et son HTML est consultable. Elle étaye les remarques pratiques sur la reconstruction du graphe au passage avant et les tenseurs sauvegardés pour le calcul arrière; elle n’est pas invoquée comme preuve mathématique.
- Le miroir universitaire Toronto de l’article de Rumelhart, Hinton et Williams répond HTTP 200 et livre un PDF de quatre pages. Le PDF ne possède pas de texte extractible (la conversion texte ne rend que l’avis de copyright); la page Nature/DOI renvoie HTTP 503 ici. La référence est accessible comme fichier mais son contenu n’a pas pu être vérifié textuellement dans cet environnement. Son usage dans le tableau est historique, pas une justification de la preuve DAG.

Aucune correction restante identifiée. Je n’ai modifié ni le chapitre ni l’application.
