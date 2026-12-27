# Revue scientifique — Fonctions d’activation modernes

**Verdict : ACCEPTÉ**  
**Périmètre :** définitions, dérivées, limites/non-différentiabilité, conditions SELU, exemples, 12 corrigés, figures, bloc NumPy et sources.

## Vérifications scientifiques

Les formules et dérivées de ReLU, Leaky ReLU/PReLU, ELU/SELU, softplus, sigmoid, tanh, GELU exacte et approchée, et SiLU/Swish sont correctes. Les raccords en zéro et choix de sous-gradient sont distingués; les dérivées négatives de GELU/SiLU dans la zone négative sont correctement signalées. Les calculs à $x=-2,0,2$ et les dérivées correspondantes concordent avec les formules.

La description de SELU énonce les hypothèses pertinentes (réseau feedforward assez large, échelle des entrées, poids centrés d’échelle compatible, traitement du dropout) et ne présente pas l’auto-normalisation comme une garantie universelle. Les 12 exercices/corrigés ont été vérifiés.

Les corrections d’implémentation présentes dans la version actuelle sont satisfaisantes : le diagramme utilise des nœuds carrés et des flèches `-->` compatibles avec le renderer du site, avec l’arc de la préactivation mémorisée vers le calcul du gradient local; les calculs ELU/SELU bornent l’argument exponentiel avant `np.where`; `normal_cdf` utilise `erfc` pour éviter l’annulation de la queue gaussienne négative. Les assertions couvrent maintenant les cas extrêmes de ELU/SELU et GELU à $\pm1000$, ainsi que $\Phi(-9)$.

## Exécution et preuves

Le bloc NumPy complet a été extrait et exécuté sous `python3 -I` : toutes les assertions passent. Il compare 11 activations/dérivées par différences finies sur un maillage qui évite les points anguleux; l’erreur absolue maximale est `3.256e-10`. Les valeurs ReLU/ELU/SELU/softplus du tableau correspondent aux sorties observées. Les assertions extrêmes d’ELU/SELU passent avec `np.errstate(over="raise", invalid="raise")`; les sorties et pentes GELU restent finies à $\pm1000$.

Les neuf liens de référence sont accessibles. Les PDF Nair–Hinton (Toronto) et Maas et al. (Stanford) répondent HTTP 200 et leurs premières pages correspondent aux titres cités; les cinq pages arXiv répondent HTTP 200. Le lien PyTorch `stable` renvoie un court document de redirection vers sa documentation versionnée 2.16, qui répond HTTP 200 et documente `Softplus`.

Aucune correction restante. Je n’ai pas modifié le chapitre.
