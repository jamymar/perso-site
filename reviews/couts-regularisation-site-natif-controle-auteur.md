# Contrôle d’auteur — coûts et régularisation (02.09 + 02.12)

## État

Le module `content/courses/02-09-couts-et-regularisation.json` regroupe 02.09 Fonctions de coût et 02.12 Régularisation et Dropout sous l’identifiant canonique de 02.09. Les deux identifiants d’origine sont dans `chapterIds`. C’est un contrôle d’auteur, pas une revue indépendante; les deux fichiers Markdown sources restent en place jusqu’à l’intégration et la revue.

## Trame

- Question centrale : choisir l’objectif qui décrit la tâche, puis décider où un levier de régularisation peut aider.
- Le cours relie MSE/BCE/entropie croisée, L1/L2, dropout, augmentation et arrêt anticipé par leur rôle dans le même parcours d’apprentissage.
- L’SVG original distingue entraînement, validation et test; son titre, sa description, son texte alternatif et sa légende décrivent le même schéma.
- Le parcours fait 16 minutes : intuition, formules minimales, exemple guidé, contrôle actif, quatre points à retenir et détails repliables sur SGD/AdamW et le MAP.

## Recalculs

- BCE depuis logits, `y=1`, `z=2` : `log(1 + exp(-2)) = 0.1269280110429725`, affiché `≈ 0,1269`.
- L2 pour `theta=(3,4)` et `lambda=0,02` : pénalité `lambda/2 * (3²+4²) = 0,25`; gradient ajouté `lambda*theta = (0,06, 0,08)`.
- Dropout inversé, `h=2`, `p=0,25`, `q=0,75` : sorties `0` (probabilité `0,25`) ou `8/3` (probabilité `0,75`); espérance `2`, variance `h² p/q = 4/3`.
- Le SVG est bien formé en XML; le module passe `validateNativeCourse` sans erreur et le renderer produit le cours ainsi que les cinq entrées de sommaire.

## Vérification de l’API citée

La documentation PyTorch 2.16 a été consultée en HTTP GET. `torch.nn.Dropout` précise le facteur `1/(1-p)` à l’entraînement et l’identité à l’évaluation. `torch.optim.AdamW` précise que le weight decay n’alimente pas les moments de momentum et de variance. Ces comportements sont limités à l’API/version citée; le cours ne généralise pas ses détails à tous les frameworks.

## Limites

Le module est un résumé pédagogique et non une comparaison de benchmarks. Les effets de L1/L2, dropout et augmentation dépendent des données, du modèle et du protocole. La validation reste un outil de sélection, pas un test final indépendant. La migration, les routes et la revue indépendante sont à faire avant de retirer les sources historiques.
