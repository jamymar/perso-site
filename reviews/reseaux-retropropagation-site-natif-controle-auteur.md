# Contrôle d’auteur — calcul d’un réseau et rétropropagation (02.02 + 02.06)

## État

Le module `content/courses/02-02-reseaux-et-retropropagation.json` regroupe les identifiants `02-02-reseaux-multicouches` et `02-06-graphe-de-calcul-et-retropropagation` sous l’ID canonique 02.02. Ce contrôle d’auteur a été suivi d’une revue indépendante acceptée dans `reviews/02-02-reseaux-retropropagation-revue-independante.md`; les deux anciennes sources Markdown ont ensuite été retirées. Ce document ne constitue pas à lui seul une revue indépendante.

## Parcours pédagogique

- Question fil rouge : comment une entrée produit une sortie, puis comment la sensibilité de la perte revient-elle vers les poids et l’entrée ?
- Le fil oral relie une couche affine et son activation, la lecture en graphe de calcul, puis l’application arrière de la règle de chaîne et l’accumulation des contributions.
- Exemple guidé en trois étapes : calcul de la préactivation et de la sortie, calcul de la perte, propagation des gradients jusqu’à l’entrée. La durée cible est de 14 minutes.
- La dérivation générale de l’accumulation dans un graphe est repliée dans « Pourquoi cela marche »; le corps garde les formules utiles à l’exemple.
- La figure SVG originale distingue explicitement le sens du calcul avant du sens du retour de gradient. Elle porte un titre, une description, un texte alternatif et une légende. Elle est statique, donc ne demande pas de gestion du mouvement réduit.

## Recalcul de l’exemple

Avec `x=(1,-1)`, `W¹=[[1,2],[-1,1]]`, `b¹=(2,3)`, les produits donnent `W¹x=(-1,-2)`, donc `z¹=(1,1)` et `a¹=ReLU(z¹)=(1,1)`.

Avec `W²=(2,-1)` et `b²=0,5`, la prédiction est `ŷ=2·1−1·1+0,5=1,5`. Pour `y=1` et `ℒ=½(ŷ−y)²`, la perte vaut `0,125` et `δ²=∂ℒ/∂ŷ=0,5`.

Les gradients de la sortie sont `∇W²=(0,5,0,5)` et `∇b²=0,5`. Puis `δ¹=(W²)ᵀδ²=(1,−0,5)`, puisque ReLU′ vaut 1 sur les deux préactivations positives. Ainsi `∇W¹=δ¹xᵀ=[[1,−1],[−0,5,0,5]]` et `∇b¹=δ¹`.

Enfin `(W¹)ᵀδ¹=(1·1+(−1)·(−0,5), 2·1+1·(−0,5))=(1,5,1,5)`. Pour chaque coordonnée d’entrée, les deux chemins par les neurones cachés ont bien été additionnés.

## Sources et vérifications

- Le calcul des valeurs, la perte et les gradients sont vérifiés symboliquement et numériquement ci-dessus; aucune convention de dérivée de ReLU à zéro n’est sollicitée.
- La documentation officielle PyTorch `Autograd mechanics` a répondu HTTP 200 lors du contrôle d’accès. Le module cite cette documentation pour relier le graphe au comportement d’une bibliothèque; il ne prétend pas que ses détails d’implémentation soient universels.
- La page du chapitre 6 de *Deep Learning* a répondu HTTP 200. L’article Rumelhart, Hinton et Williams (1986) est identifié par son DOI `10.1038/323533a0` et par son titre dans Crossref; le service DOI/éditeur renvoyait une indisponibilité temporaire lors de ce contrôle, ce qui ne change pas le DOI publié.

## Limites de ce contrôle

Ce contrôle vérifie la cohérence interne du module, les dimensions, les calculs, les liens sources et l’illustration. Il ne valide pas les routes du site ni une intégration au catalogue, et ne remplace pas une revue scientifique indépendante.
