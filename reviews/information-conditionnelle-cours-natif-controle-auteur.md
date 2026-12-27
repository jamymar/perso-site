# Contrôle d’auteur — information conditionnelle (01.11 + 01.13)

## Intention pédagogique

La leçon regroupe lois multivariées et espérance conditionnelle autour de la question : que change l’information observée pour la prédiction moyenne et son incertitude ? Elle part d’un exemple discret, puis relie moyenne globale, variances intra-groupe et inter-groupes.

## Vérification de l’exemple

`P(X=0)=P(X=1)=1/2`.

- Si `X=0`, `Y∈{0,2}` équiprobables : `E[Y|X=0]=1` et `Var(Y|X=0)=1`.
- Si `X=1`, `Y∈{2,4}` équiprobables : `E[Y|X=1]=3` et `Var(Y|X=1)=1`.
- `E[Y]=(1+3)/2=2`.
- `E[Var(Y|X)]=1` et `Var(E[Y|X])=Var({1,3})=1`, donc `Var(Y)=2`.
- Pour le quiz, la variance totale est `1+1=2`.

La propriété d’optimalité est limitée aux prédicteurs fonctions de `X` pour l’erreur quadratique et aux variables de second moment fini.

## Figure et limites

Le SVG original contient titre, description et texte alternatif. Il place correctement les deux distributions conditionnelles, leurs moyennes et la moyenne globale. Il s’agit d’un modèle discret à deux groupes, non d’une représentation de toute loi multivariée.

## État

La revue indépendante, l’intégration des routes et la suppression des pages Markdown historiques restent à faire après contrôle indépendant.
