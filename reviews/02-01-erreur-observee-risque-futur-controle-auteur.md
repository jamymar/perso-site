# Contrôle d’auteur — cours natif 02.01 / 02.14

## Portée

Le module proposé est `content/courses/02-01-erreur-observee-au-risque-futur.json`. Son champ `chapterIds` lie la leçon à 02.01 et 02.14; son `id` reste celui de 02.01. La notion de capacité et la borne finie de 02.14 sont intégrées dans le même fil « score observé → risque futur ». Le texte précise explicitement que 02.14 est un repère intégré, pas une deuxième leçon. L’ancien Markdown n’est ni modifié ni supprimé. L’intégration des routes/catalogue et la revue indépendante restent au parent.

## Vérifications d’auteur

- Module JSON décodé; `validateNativeCourse` retourne `[]`.
- Ordre de blocs : `intro`, `figure`, `idea`, `example`, `proof`, `check`, `recap`, `sources`.
- Le dessin SVG est original, valide en XML et montre la séparation train/validation/test, le gel du modèle et la limite en cas de décalage de distribution.
- L’exemple : `260/5000 = 0,052`. Pour `n=5000`, `delta=0,05` et une perte 0–1, `epsilon = sqrt(log(40)/(2·5000)) = 0,0192064558263984`. L’intervalle conservateur `0,052 ± epsilon` vaut `[0,0327935441736016; 0,0712064558263984]`, arrondi dans le cours à `[0,0328; 0,0712]`.
- Hoeffding suppose un prédicteur fixé indépendamment de l’échantillon test, des observations IID et une perte bornée dans `[0,1]`; ces hypothèses apparaissent dans le cours. La borne uniforme sur une famille finie exige que les `M` candidats soient fixés avant l’échantillon; l’adaptation postérieure n’est pas déclarée couverte sans correction.
- Les trois URL du bloc `sources` ont répondu HTTP 200 ou redirection HTTP 302 vers l’éditeur pour le DOI de Hoeffding.

## Limite

Ce contrôle est un contrôle d’auteur, pas une revue indépendante. Le module n’a pas encore été ajouté aux routes/catalogue, et le fichier `.md` historique n’a pas encore été retiré.
