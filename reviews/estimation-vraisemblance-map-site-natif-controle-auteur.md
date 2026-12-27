# Contrôle auteur — estimation, vraisemblance et MAP

## Périmètre et état

Le module `content/courses/01-14-estimer-et-choisir-un-modele.json` regroupe 01.14 et 01.15 autour d’un seul exemple Bernoulli; il garde les blocs pédagogiques natifs et ne modifie pas les routes, le catalogue, les tests ni les chapitres Markdown. Le visuel original est `content/illustrations/mle-vers-map.svg`.

**État : prêt pour la revue indépendante.** Il s’agit du contrôle de l’auteur, pas d’une validation indépendante.

## Vérifications scientifiques et numériques

- Le modèle annoncé est un échantillon IID de Bernoulli avec paramètre fixe `p`; la loi et le mécanisme de collecte sont identifiés. Sous ces hypothèses, `K/n` est sans biais et a variance `p(1−p)/n`.
- Pour `n=5,k=3`, la vraisemblance est proportionnelle à `p³(1−p)²`. Sa dérivée de log-vraisemblance s’annule à `k/n`, donc le MLE et l’estimation réalisée valent `3/5 = 0,6`.
- Sous le prior `Beta(2,2)`, le posterior est `Beta(2+3,2+2)=Beta(5,4)`. Ses deux formes étant supérieures à un, le mode en coordonnée `p` vaut `(5−1)/(5+4−2)=4/7≈0,57143`.
- La moyenne du posterior vaut `5/9≈0,55556`, différente du mode. Pour `φ=logit(p)`, le jacobien `dp/dφ=p(1−p)` transforme la densité en une densité proportionnelle à `p⁵(1−p)⁴`; son mode correspond à `p=5/9`. L’exemple illustre bien la dépendance du MAP à la paramétrisation, alors que le MLE se transforme sous une bijection.
- Les calculs ont été recalculés avec Python standard. Le JSON passe `validateNativeCourse()` sans erreur et se rend avec `renderNativeCourse()`; le SVG se parse comme XML.

## Pédagogie, accessibilité et références

La leçon sépare explicitement estimateur et estimation, vraisemblance et loi sur le paramètre, prior et posterior, mode et moyenne. Elle précise la limite du point estimé et les hypothèses IID. Le quiz vérifie les valeurs MLE/MAP et les limites d’interprétation du mode. Le SVG contient un `<title>`, un `<desc>` et le module fournit un texte alternatif et une légende cohérents.

Les trois sources commentées sont accessibles (HTTP 200) : NIST/SEMATECH pour la vraisemblance et le MLE; StatProofBook pour les cas du mode Beta; documentation SciPy 1.15.3 pour la convention et les statistiques de la loi Beta. La mise à jour Beta–Bernoulli et la remarque sur la paramétrisation sont dérivées dans le cours.
