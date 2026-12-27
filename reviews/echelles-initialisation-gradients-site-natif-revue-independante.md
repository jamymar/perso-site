# Revue indépendante — initialisation et gradients profonds (02.07 + 02.08)

## Verdict

**Accepté après correction.** La première revue a relevé une ambiguïté d’indice dans l’exemple fan-in/fan-out. Le module et le contrôle auteur ont été corrigés, puis la vérification ciblée a confirmé les dimensions, les moments et les facteurs des deux sens.

## Périmètre contrôlé

- Cohérence du regroupement 02.07 + 02.08 autour de la question des échelles en profondeur.
- Formules d’initialisation, hypothèses de moments, exemples numériques, compromis Xavier/He et représentation SVG.
- Dimensions et rôle du fan-in/fan-out dans le calcul avant et le calcul du gradient arrière.

## Vérification des calculs

- Le schéma scalaire donne `0,9^50 ≈ 0,0051538` et `1,1^50 ≈ 117,3909`; il est explicitement présenté comme une illustration, pas comme une dynamique exacte de réseau.
- Pour `W^(l) ∈ R^(400×100)`, les 100 activations entrantes ont `q_a=1/2`. He fan-in donne `Var(W)=2/100=0,02`, puis `Var(z_j^(l))=100·0,02·0,5=1`. Les sorties ReLU de cette couche ont ensuite un second moment de `1/2` pour la couche suivante.
- Avec `fan-out=400`, He fan-out donne `Var(W)=2/400=0,005`; sous la factorisation de moments explicitée dans le cours, le facteur arrière est `400·0,005·0,5=1`.
- Dans ce même modèle, le facteur arrière sous la variance fan-in est `4`; le facteur avant sous la variance fan-out est `0,25`. Xavier donne `2/(100+400)=0,004` et le facteur avant ReLU de cet exemple vaut `0,2`.
- Les hypothèses de symétrie pour ReLU et de factorisation des poids, du gradient aval et du masque sont explicites; les règles sont limitées à des moments moyens et ne garantissent pas la stabilité de toutes les directions.

## Figure et décision de regroupement

Le SVG original est accessible avec un titre, une description et un texte alternatif. Les courbes partent du même niveau; celle étiquetée `0,9` décroît et celle étiquetée `1,1` croît. Le regroupement est pertinent : les produits de Jacobiennes expliquent pourquoi la profondeur motive le choix d’échelle des poids.

## Rapport d’auteur

Le contrôle des hypothèses et des calculs est consigné dans `reviews/echelles-initialisation-gradients-site-natif-controle-auteur.md`. La revue indépendante confirme qu’aucun défaut bloquant ne reste.
