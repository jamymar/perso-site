# Revue indépendante — non-linéarité et profondeur (02.03–02.05)

## Verdict : ACCEPTÉ

J’ai revérifié indépendamment le module `content/courses/02-03-nonlinearite-et-profondeur.json` et son SVG. Après correction du tracé final, les formules, le décompte et la représentation concordent. Je n’ai trouvé aucun blocage résiduel.

## Vérifications mathématiques

- La composition affine est développée correctement : `W₂(W₁x+b₁)+b₂=(W₂W₁)x+(W₂b₁+b₂)`.
- `|x|=ReLU(x)+ReLU(−x)` est exacte. Dans la forme par charnières, `Δs_j` correspond au saut de pente au point `t_j`; chaque ReLU ajoute ce saut à droite du seuil.
- La fonction triangulaire donnée vaut `2x` sur `[0,1/2]` et `2−2x` sur `[1/2,1]`, atteint `1` au milieu, vaut `0` aux deux extrémités et envoie `[0,1]` sur lui-même.
- Sur chaque segment de `T^{∘k}`, la fonction affine envoie ce segment sur `[0,1]`. Le seuil `1/2` de la composition suivante y a donc une préimage intérieure; chaque segment se divise en deux. Par induction, le nombre exact de segments de `T^{∘L}` est `2^L` pour `L≥1`.
- L’énoncé d’approximation est cadré pour des cibles continues sur un compact de dimension finie et des activations continues non polynomiales, avec ReLU comme exemple. Le module distingue correctement capacité d’approximation, taille pratique, optimisation et généralisation.

## Figure et accessibilité

Le SVG possède `role="img"`, `title`, `desc` et un texte alternatif cohérent. Il est bien formé et son rendu est lisible. Dans la version corrigée, le dernier tracé contient neuf sommets alternés, donc huit segments; il illustre maintenant `T^{∘3}` et correspond à `2^3`. Les vignettes précédentes montrent correctement deux et quatre segments. La figure accompagne le texte sans suggérer que le gain de profondeur vaut pour toute fonction.

## Références et contrôles

Les DOI Cybenko (1989) et Leshno et al. (1993) ont été validés par les métadonnées Crossref. Les requêtes directes aux pages éditeur ont rencontré des réponses réseau 503/403 dans cet environnement; ces réponses ne signalent pas un DOI invalide. La page arXiv de Telgarsky (2016) répond HTTP 200. Les références et les limites associées sont appropriées au propos.

## Périmètre

Revue limitée aux mathématiques, au déroulé pédagogique, au SVG associé et aux références. Aucun module, registre ou fichier d’intégration n’a été modifié.
