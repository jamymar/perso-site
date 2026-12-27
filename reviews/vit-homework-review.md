# Relecture indépendante — DM ViT industriel

- **Objet relu :** `content/devoirs/vit-industriel/`
- **Statut :** **accepté**
- **Portée :** cohérence entre `enonce.tex` et `corrige.tex`, calculs et barème, données simulées, séparation des documents, compilation PDF et contrôle visuel des planches de pages.

## Résultat de la relecture

- L’énoncé expose un contexte et des contraintes chiffrés, cinq parties progressives, les prérequis, les livrables et une recommandation argumentée. La correction répond aux questions posées et n’introduit pas de donnée nécessaire qui serait absente du sujet.
- Les performances du tableau sont qualifiées de **simulées** dans l’énoncé et de données hypothétiques dans la correction. Elles ne sont pas présentées comme des mesures observées. Les 4 seuils appliqués en V.1 sont bien ceux du contexte : rappel fin ≥ 0,86; rappel large ≥ 0,94; latence p95 ≤ 80 ms; pic mémoire ≤ 16 GiB.
- Le barème détaillé est cohérent : I 1,5 + 1,5 = 3; II 2,5 + 1,5 = 4; III 1,5 + 2 + 1,5 = 5; IV 2 + 1 = 3; V 3 + 2 = 5; total **20**.
- Aucune correction ni réponse numérique n’apparaît dans le texte extrait de l’énoncé. L’énoncé et le corrigé sont séparés dans leurs propres `.tex` et `.pdf`.
- `enonce.pdf` et `corrige.pdf` sont des PDF existants, chacun au format A4. `pdfinfo` indique 3 pages pour l’énoncé et 5 pages pour la correction. Les journaux n’ont pas de ligne d’erreur TeX, de référence non résolue ou d’avertissement `Overfull`/`Underfull`. Une planche de toutes les pages montre une mise en page lisible, sans débordement manifeste ni figure coupée.
- Les liens de départ vers l’article ViT de Dosovitskiy et al. (ICLR 2021), Stanford CS231n et l’article Transformer de Vaswani et al. (NeurIPS 2017) sont pertinents pour le devoir. Leur disponibilité HTTP actuelle n’a pas été vérifiée par cette relecture.

## Recalcul indépendant

J’ai recodé les formules dans un script Python distinct du fichier de vérification livré, puis comparé les valeurs des questions I à V. Conventions appliquées : `L=(1024/p)^2+1`, `P_bloc=12D²+13D`, `MAC_bloc=12LD²+2L²D`, mémoire de carte `B·h·L²·2` octets, FP16 = 2 octets, `1 MiB=2²⁰` octets, `1 GiB=2³⁰` octets.

Les valeurs recalculées correspondent à celles du corrigé :

| Valeur | p = 16 | p = 32 |
|---|---:|---:|
| Nombre de patches / longueur `L` | 4 096 / 4 097 | 1 024 / 1 025 |
| Dimension aplatie RGB `3p²` | 768 | 3 072 |
| Scores par tête `L²` | 16 785 409 | 1 050 625 |
| Scores par couche `hL²` | 201 424 908 | 12 607 500 |
| Paramètres totaux | 88 795 394 | 88 205 570 |
| MAC sur 12 blocs | 657 365 944 320 | 106 423 142 400 |
| FLOP sur 12 blocs à 2 FLOP/MAC | 1 314 731 888 640 | 212 846 284 800 |
| Cartes FP16, une couche, batch 8 | 3 073,50 MiB | 192,38 MiB |
| Cartes FP16, 12 couches retenues | 36,0176 GiB | 2,2544 GiB |
| Poids FP16 seuls | 169,36 MiB | 168,24 MiB |

Le calcul miniature donne `softmax([1/√2,0])=(0,6697615493; 0,3302384507)`; l’autre ligne échange les coefficients. Puisque `V=I₂`, la sortie `AV` est égale à `A`, comme dans le corrigé. Les ratios d’aire du défaut sont `36/256 = 14,0625 %` et `36/1024 = 3,515625 %`. Le seul candidat qui satisfait les quatre contraintes simulées est l’hybride.

Le script propre au devoir (`verifier_calculs.py`) passe également ses assertions (`All arithmetic assertions passed.`). La réponse modèle de V.2 a 286 mots selon un comptage lexical simple, donc respecte la plage demandée de 250 à 400.

## Conclusion

Aucune correction bloquante ou arithmétique requise. Le sujet est autonome, le corrigé est séparé, les valeurs sont traçables aux hypothèses affichées, et les sorties PDF sont réellement compilées et contrôlées. L’acceptation porte sur ce DM de référence seulement; elle ne valide pas les autres matières ou devoirs du programme.
