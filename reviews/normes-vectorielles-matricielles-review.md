# Relecture indépendante — Normes vectorielles et matricielles

- **Objet relu :** `content/mathematiques/normes-vectorielles-matricielles.md`
- **Verdict :** **ACCEPTÉ après clarification de la bornitude**
- **Portée :** axiomes et normes $p$, équivalence en dimension finie, normes d’opérateur induites, Frobenius et spectrale, inégalités, exemples et exercices.

## Correction demandée et vérifiée

Dans la section VII, le texte définissait initialement `||A||_(X→Y)` pour une application linéaire quelconque entre deux espaces munis de normes, puis affirmait que c’est « le plus petit réel $L$ » qui borne l’opérateur. En dimension infinie, une application linéaire entre espaces normés peut être non bornée : le supremum affiché peut être infini et ne définit alors pas une norme d’opérateur finie.

Le mainteneur a ajouté les hypothèses nécessaires : toute application linéaire considérée en dimension finie est bornée; en dimension infinie $A$ est supposée bornée; si elle ne l’est pas, le supremum peut être infini; et « plus petit réel $L$ » est limité aux cas bornés. Les applications composées sont également précisées comme bornées en dimension infinie. La section VII a été relue après cette correction.

## Points vérifiés

### Définitions et résultats

- Les trois axiomes de la norme vectorielle sont corrects. Les formules des normes $p$ pour $1\le p<\infty$ et $\infty$ sont correctes; la formule $p=1/2$ donne bien $4$ pour $(1,1)$, contre $2$ pour la somme des deux normes des vecteurs de base.
- Les comparaisons $\|x\|_q\le\|x\|_p\le d^{1/p-1/q}\|x\|_q$ pour $1\le p\le q\le\infty$ sont correctes avec la convention donnée. Les exemples $4\le5\le4\sqrt2$ et $5\le7\le5\sqrt2$ sont valides.
- La preuve esquissée de l’équivalence de normes en dimension finie est cohérente : majoration par les coordonnées dans une base, minimum strictement positif sur la sphère compacte, puis homogénéité. L’exemple $\mathbf1_d$ montre correctement que les constantes $\ell_1/\ell_2$ ne sont pas uniformes quand $d$ augmente.
- Les formules matricielles induites $\|A\|_1$ (maximum des sommes de colonnes), $\|A\|_\infty$ (maximum des sommes de lignes) et $\|A\|_2=\sigma_{\max}(A)$ sont exactes pour les matrices finies indiquées.
- Les identités $\|A\|_F^2=\operatorname{tr}(A^\top A)=\sum_k\sigma_k^2$ et $\|A\|_2\le\|A\|_F\le\sqrt{\operatorname{rang}(A)}\|A\|_2\le\sqrt{\min(m,n)}\|A\|_2$ sont correctes, y compris pour $A=0$. Les bornes mixtes et la sous-multiplicativité Frobenius sont exactes pour les dimensions compatibles.
- La borne de Lipschitz d’une couche affine et le produit des constantes pour une composition sont décrits avec les précautions adaptées; la remarque sur la borne potentiellement lâche est juste.

### Calculs, exercices, code et références

- Pour $x=(3,-4)$, les normes $1$, $2$, $\infty$ et $3$ sont respectivement $7$, $5$, $4$ et $\sqrt[3]{91}\approx4{,}498$.
- Pour $A=[[1,-2],[2,0]]$, les normes induites $1$ et $\infty$ valent $3$, Frobenius vaut $3$, $A^\top A=[[5,-2],[-2,4]]$, $\lambda_{\max}=(9+\sqrt{17})/2$, et $\|A\|_2\approx2{,}562$. Le déterminant vaut $4$, donc le rang est $2$; il y a quatre entrées et leur somme absolue vaut $5$.
- Les six corrigés concordent avec les formules et les hypothèses, notamment la borne $\|x\|_1\le\sqrt d\|x\|_2$ et l’exemple diagonal.
- J’ai extrait et exécuté directement le bloc Python du Markdown : tous les assertions passent et la sortie est `Tous les tests du chapitre passent.`
- Les requêtes HTTP GET effectuées le 27 décembre 2026 ont répondu **200** pour les quatre références citées : Goodfellow, Bengio et Courville, *Deep Learning*, chapitre sur l’algèbre linéaire; MIT OCW 18.06; NumPy `numpy.linalg.norm`; NumPy `numpy.linalg.matrix_rank`. Cela confirme l’accessibilité des URLs, pas la lecture exhaustive de chaque ressource.

## Conclusion

Les calculs, inégalités, exemples, corrigés, bloc NumPy, hypothèses de bornitude et sources sont cohérents dans le périmètre contrôlé. Le chapitre est accepté après clarification de la section VII. Le rapport ne valide pas les chapitres voisins ni des espaces fonctionnels de dimension infinie.
