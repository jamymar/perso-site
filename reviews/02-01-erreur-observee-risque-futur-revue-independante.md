# Revue indépendante — « De l’erreur observée au risque futur »

## Verdict final : ACCEPTÉ

La liaison de validation signalée lors de la première revue a été corrigée. Le flux validation aboutit maintenant au modèle final. L’animation discrète du flux population → échantillon est présente et désactivée lorsque `prefers-reduced-motion: reduce` est actif. Le module et le SVG sont maintenant cohérents.

## Vérifications scientifiques et pédagogiques

- **Intervalle de Hoeffding.** Pour `n=5000`, `δ=0,05` et une perte 0–1 dans `[0,1]`, le calcul donne
  \[
  \varepsilon=\sqrt{\frac{\log(2/\delta)}{2n}}
  =\sqrt{\frac{\log 40}{10000}}
  =0{,}0192064558\ldots .
  \]
  Avec `260/5000 = 0,052`, l’intervalle additif à 95 % est `[0,0327935…, 0,0712065…]`, correctement arrondi à `[0,0328, 0,0712]`. La forme bilatérale `2 exp(-2nε²)` et le risque d’échec `δ=0,05` sont cohérents.
- **Hypothèses.** Les observations IID de la population `P`, la stabilité de la population future, la perte bornée et le modèle gelé avant l’évaluation test sont explicités. L’application de Hoeffding au test est cohérente sous ces conditions. Les dépendances possibles entre mesures/images sont signalées, et le score sous `P` n’est pas présenté comme garantie sous un décalage `Q ≠ P`.
- **Capacité et famille finie.** Pour une famille de `M` candidats fixée avant les données, la borne uniforme suit correctement d’une borne bilatérale de Hoeffding et de l’union. Le sur-risque ERM `≤ 2ε` est correctement relatif au meilleur membre de la classe.
- **Adaptation et fuite.** Le test reste réservé après gel de la procédure; choisir le modèle avec le test demande de compter l’adaptation ou de garder une nouvelle évaluation intacte. La normalisation ajustée sur train et test avant séparation est bien signalée comme contamination du protocole inductif standard. Les rôles train, validation et test ne sont pas confondus.
- **Fusion 02.01 + 02.14.** La leçon suit un fil unique, de la moyenne observée au risque futur, puis introduit la capacité via la famille finie et le coût de sélection. Le lien aux deux `chapterIds` est cohérent, et le module précise que le repère 02.14 est intégré plutôt qu’une leçon à suivre séparément. La durée de 12–15 minutes paraît plausible pour ce parcours concis.

## Vérification graphique finale

Le connecteur de validation est désormais tracé par `M428 198H445V145H462`; son extrémité `(462,145)` tombe sur le bord gauche du rectangle « MODÈLE FINAL » (`y=109…181`). Le rendu montre la flèche connectée au modèle. Le trajet train → modèle et les trajets modèle/test → score restent cohérents.

Le SVG est bien formé, garde un titre et une description accessibles, et a été rendu en PNG pour inspection. Le trait animé population → échantillon utilise un mouvement discret; la règle `@media (prefers-reduced-motion: reduce)` désactive l’animation. Aucun autre problème visuel ou de contenu n’a été relevé.

## Intégrité et sources

- Le JSON est valide et contient les huit blocs attendus; la question de contrôle a quatre options et `correctIndex=0` correspond à la bonne réponse.
- Le DOI de Hoeffding renvoie `403` depuis l’hôte éditeur dans cet environnement; Crossref répond `200` et confirme le titre, l’auteur et la date 1963. Les liens Stanford CS229 et *Deep Learning* répondent `200`.
- J’ai inspecté le SVG corrigé et mis à jour le rapport; le module de cours n’a pas été modifié.
