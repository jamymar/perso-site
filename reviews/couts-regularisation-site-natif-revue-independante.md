# Revue indépendante — coûts et régularisation (02.09)

**Verdict : ACCEPTÉ.** Les deux points du rapport initial sont corrigés : l’équivalence d’optimisation est qualifiée et les deux routes sont désormais portées par le manifeste puis chargées comme cours natifs. Aucun défaut scientifique ou blocage d’intégration restant n’a été trouvé.

## Vérification des corrections

- Le bloc de précision indique maintenant « SGD sans momentum », avec même pas `η` et même pénalité `λ||θ||²/2`; il relie l’ajout de `λθ` au gradient à la contraction `(1−ηλ)θ`. Il précise que l’équivalence ne vaut pas en général avec momentum et distingue le traitement d’Adam/AdamW. La portée est correcte.
- `content/courses/index.json` déclare 02.09 et 02.12 comme chapitres du module `content/courses/02-09-couts-et-regularisation.json`. `buildCourseRouteMap()` produit une entrée pour chacun. Dans `app.js`, le bootstrap charge cet index avant le contenu; les deux routes appellent ensuite `loadCourseModule()`, qui vérifie que l’identifiant est inclus dans `chapterIds` et met le module en cache pour les deux chapitres. Les Markdown correspondants sont exclus du préchargement quand une route native existe.
- Les tests couvrent les deux entrées du manifeste et le rendu accessible des modules regroupés. `npm test` passe avec **33/33** tests.

## Contrôle scientifique et pédagogique

- Pour une cible binaire `y ∈ {0,1}`, la BCE depuis un logit `z`, `softplus(z)−yz`, est correcte. Pour une classe `c` avec logits `z_k`, `log(sum_k exp(z_k))−z_c` est la perte multiclasses correcte. Le texte expose clairement que le calcul depuis les logits évite le détour numérique par une probabilité arrondie.
- Le choix MSE/régression, BCE/binaire et entropie croisée/multiclasse est présenté comme un repère de tâche, sans prétendre garantir la généralisation.
- L’objectif `moyenne(ℓ)+λΩ(θ)` et le changement d’échelle requis lorsqu’on somme les pertes sont cohérents. Pour `Ω=||θ||²/2`, `θ=(3,4)` et `λ=0,02`, la pénalité vaut `0,25` et son gradient vaut `(0,06, 0,08)`.
- Pour le dropout inversé `h=2`, `p=0,25`, `q=0,75`, la valeur non nulle est `8/3`; l’espérance conditionnelle vaut `2` et la variance conditionnelle `4/3`. Le mode d’évaluation standard sans masque est expliqué correctement.
- La BCE de l’exemple avec `z=2,y=1` vaut `log(1+exp(-2)) ≈ 0,1269`. La pénalité L2 et son gradient sont calculés correctement.
- Texte et figure séparent l’entraînement, le choix du checkpoint en validation et le test final. Le texte interdit à juste titre d’utiliser le test pour régler les choix et indique qu’une validation qui se dégrade n’identifie pas, à elle seule, la cause.
- Le SVG est un XML valide; il contient `<title>` et `<desc>`. La description, l’alt et la légende concordent sur les mécanismes illustrés.
- Le rendu natif donne une figure sémantique; le quiz repose sur `fieldset`/`legend`, des radios labellisés et un retour `aria-live`. Le module passe directement `validateNativeCourse()` et produit un rendu avec `renderNativeCourse()`.
- Les quatre références répondent HTTP 200 : article JMLR sur Dropout, article arXiv sur AdamW et pages PyTorch 2.16 pour `Dropout` et `AdamW`. Les notes de source décrivent leur portée sans généraliser les résultats expérimentaux.
