# Revue indépendante — 02.14 Capacité et complexité

> Portée historique : cette acceptation concerne le pilote natif autonome 02.14. Celui-ci a depuis été intégré dans `content/courses/02-01-erreur-observee-au-risque-futur.json`, dont la revue indépendante est consignée dans `reviews/02-01-erreur-observee-risque-futur-revue-independante.md`.

**Verdict : ACCEPTÉ.** Le point scientifique relevé lors de la première revue a été corrigé dans le texte, le texte alternatif et la légende de la figure. Aucun autre correctif obligatoire ni risque d’intégration bloquant n’a été trouvé.

## Vérification de la correction

Dans le bloc `idea` de `content/courses/02-14-capacite-complexite.json`, la monotonie est maintenant attribuée à « la meilleure erreur d’entraînement possible » sur les familles emboîtées. Le texte précise aussi que cela suppose de trouver ce meilleur ajustement et qu’un algorithme réel peut ne pas l’atteindre. Le `alt` et la légende de la figure décrivent de même la courbe bleue comme le meilleur ajustement possible. Cette distinction entre minimum empirique et résultat effectif de l’optimisation est mathématiquement correcte.

## Vérifications effectuées

- **Borne de classe finie :** hypothèses indiquées : classe finie fixée avant les données, observations i.i.d. et perte dans `[0,1]`. La borne uniforme `sqrt(log(2M/δ)/(2n))` est celle obtenue par Hoeffding et union. Pour un minimiseur empirique, la borne d’excès `2ε` est correcte.
- **Calcul :** pour `M=256`, `n=1000`, `δ=0,05`, `ε=sqrt(log(10240)/2000) ≈ 0,06795`, arrondi à `0,068`; `2ε ≈ 0,13590 (arrondi à 0,136)`.
- **Dimension VC :** définition correcte pour le cas binaire. Le cours ne présente pas le nombre de paramètres comme une mesure universelle de la généralisation et rappelle que les bornes VC dépendent de la structure et des hypothèses des théorèmes.
- **Figure et pédagogie :** courbes et labels distinguent entraînement et nouveaux exemples; la remontée test est décrite comme possible, pas systématique. L’animation du repère est désactivée avec `prefers-reduced-motion: reduce`; titre, description, texte alternatif et légende sont cohérents.
- **Quiz et accessibilité :** le rendu utilise `fieldset` et `legend`, des `label` pour les boutons radio et une zone `aria-live="polite"`. Le texte fourni par le JSON est échappé.
- **Intégration :** l’identifiant figure dans le catalogue et le mapping `app.js`; le chargement valide le module avant affichage. Le rendu natif alimente la table des matières. La figure est un asset local.
- **Références :** les deux URL répondent HTTP 200; les notes indiquent correctement la portée des articles et la nécessité de lire les hypothèses des théorèmes.
- **Tests :** `npm test` passe avec 29 tests sur 29, incluant la structure et le rendu du module, la figure, le quiz, le validateur et l’échappement.
