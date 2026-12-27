# Contrôle d’auteur — non-linéarité et profondeur (02.03 + 02.04 + 02.05)

## Intention pédagogique

La leçon regroupe fonctions d’activation, approximation universelle et expressivité de la profondeur autour d’une question : qu’est-ce qu’un réseau peut représenter, et qu’est-ce qu’un théorème de capacité ne garantit pas ? Elle limite la comparaison pratique des activations à ReLU et à son rôle de charnière.

## Vérification des identités

- Deux couches affines donnent `W₂(W₁x+b₁)+b₂=(W₂W₁)x+(W₂b₁+b₂)`, donc leur composition reste affine.
- `|x|=ReLU(x)+ReLU(-x)` est exacte.
- La représentation `c₀+c₁x+Σ_j Δs_j ReLU(x−t_j)` ajoute le saut de pente `Δs_j` au nœud `t_j`.
- `T(x)=2ReLU(x)−4ReLU(x−1/2)+2ReLU(x−1)` vaut `2x` sur `[0,1/2]` et `2−2x` sur `[1/2,1]`; elle renvoie `[0,1]` sur `[0,1]`.
- Chaque composition de `T` divise chaque segment en deux, d’où `2^L` morceaux affines pour `T^{∘L}`.
- Le quiz décrit un résultat d’existence d’approximation uniforme, sans garantie d’optimisation ou de généralisation.

## Figure et limites

Le SVG original contient titre, description et texte alternatif. Il schématise l’identité affine, une charnière ReLU et le décompte des morceaux pour la famille triangulaire; la vignette `Tᴸ` montre huit segments pour `L=3`. Il ne prétend pas que ce gain de profondeur vaut pour toutes les fonctions.

## Vérifications techniques

- Le JSON est analysé et passe `validateNativeCourse`; le renderer produit le cours et le quiz.
- Le SVG est valide en XML et possède un titre ainsi qu’une description.
- Les références Cybenko, Leshno et Telgarsky sont commentées avec leur portée et leurs limites.

La revue indépendante, l’intégration des routes et la suppression des pages Markdown historiques restent à faire après contrôle indépendant.
