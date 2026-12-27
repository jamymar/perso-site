# Contrôle d’auteur — initialisation et gradients profonds (02.07 + 02.08)

## État

Le module content/courses/02-07-echelles-initialisation-gradients.json réunit 02-07-initialisation-xavier-et-he et 02-08-vanishing-et-exploding-gradients sous l’identifiant canonique 02.07. Les sources historiques restent présentes. Ce document est un contrôle d’auteur, pas une revue indépendante.

## Parcours pédagogique

- Question centrale : comment garder l’échelle des signaux et gradients utilisable en profondeur ?
- Le cours relie les produits de Jacobiennes aux écarts de gain d’une couche à l’autre, puis au choix d’échelle des poids par fan-in, fan-out, He et Xavier.
- Les formules de moments sont accompagnées de leurs hypothèses dans le corps du cours : poids centrés et indépendants, indépendance vis-à-vis des activations, moments identiques et finis; la propagation arrière utilise une approximation qui factorise poids, gradient aval et masque local.
- Exemple guidé : la couche considérée a `W^(l) ∈ R^(400×100)`. Ses 100 activations entrantes `a^(l−1)` ont `q_a=1/2`; He fan-in avec variance 0,02 donne `Var(z^(l))=1`, et ses sorties ReLU ont ensuite un second moment de 1/2. Les 400 sorties déterminent le fan-out du gradient à travers cette même couche. L’exemple compare aussi les facteurs avant/arrière des deux modes et Xavier.
- La figure SVG originale montre les sens avant/arrière et une évolution scalaire simplifiée. Titre, description, texte alternatif et légende expliquent la portée du dessin. Elle est statique.
- Contrôle visuel du graphe : les courbes 0,9 et 1,1 partent du même niveau; la première décroît avec la profondeur et la seconde croît sans rebroussement.

## Calculs recalculés

- Modèle scalaire de dérive : 0,9^50 ≈ 0,0051538; 1,1^50 ≈ 117,3909.
- Pour ReLU issue d’une variable symétrique de second moment 1, le second moment après activation vaut 1/2.
- He fan-in, avec n_in=100 et second moment 1/2 pour les activations entrantes de la couche 400×100 : variance 2/100=0,02, écart-type sqrt(0,02)≈0,141421; `Var(z_j^(l))=100·0,02·0,5=1`. Après ReLU, les sorties de cette couche ont `q_a=1/2` pour la couche suivante.
- He fan-out, avec n_out=400 : variance 2/400=0,005; sous le facteur arrière ReLU E[φ′(Z)^2]=1/2 et l’approximation d’indépendance, 400·0,005·0,5=1.
- Avec He fan-in 0,02, le facteur arrière simplifié est 400·0,02·0,5=4; avec He fan-out 0,005, le facteur avant est 100·0,005·0,5=0,25.
- Xavier, 2/(100+400)=0,004; dans le calcul ReLU avant choisi, 100·0,004·0,5=0,2. Il ne préserve donc pas ce second moment avant dans cet exemple; le cours le présente comme compromis pour une activation proche d’une pente 1.

## Sources et limites

- Glorot et Bengio (2010), PMLR, et He et al. (2015), arXiv, sont les sources primaires commentées pour les échelles d’initialisation.
- Goodfellow, Bengio et Courville, chapitre 8, est cité comme synthèse sur l’optimisation de réseaux profonds.
- Les règles Xavier/He ciblent des moments sous des hypothèses de départ. Elles ne garantissent pas la stabilité de chaque direction ni celle du réseau après entraînement.
- La validation des routes, l’intégration au manifeste et la revue indépendante ne sont pas incluses dans ce contrôle.

## Vérifications techniques

- Le JSON est analysé et passe validateNativeCourse sans erreur; le renderer produit le cours, la table des matières et le quiz accessible.
- Le SVG est valide en XML et possède un titre ainsi qu’une description. Les deux courbes partent de (132, 420); un échantillonnage de leurs Bézier confirme une décroissance monotone pour 0,9 et une croissance monotone pour 1,1.
- Les trois URL de sources ont répondu HTTP 200 au contrôle.
