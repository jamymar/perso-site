# Revue indépendante — estimation, vraisemblance et MAP (01.14 + 01.15)

## Verdict

**Accepté.** Le module content/courses/01-14-estimer-et-choisir-un-modele.json est cohérent avec la question annoncée, ses calculs sont corrects et ses limites principales sont explicites. Le contrôle auteur et cette revue sont deux lectures distinctes.

## Vérification scientifique

- **Échantillonnage.** Le modèle est posé comme des variables Bernoulli indépendantes de même paramètre p. L’introduction répète l’hypothèse de probabilité constante et la signale comme hypothèse sur la collecte, pas comme une conséquence du compte observé. Sous ces conditions, K/n a bien espérance p et variance p(1−p)/n.
- **Vraisemblance et MLE.** Pour k succès sur n essais, le produit des probabilités est proportionnel à pᵏ(1−p)ⁿ⁻ᵏ; le facteur binomial du compte ne dépend pas de p. La dérivée de log-vraisemblance k/p−(n−k)/(1−p) s’annule en k/n. Les maxima de bord k=0 et k=n sont également signalés.
- **Mise à jour Beta–Bernoulli.** Multiplier la densité Beta(a,b) par la vraisemblance donne Beta(a+k,b+n−k). Pour n=5, k=3 et Beta(2,2), le posterior est Beta(5,4).
- **Mode MAP.** Quand les deux paramètres de forme du posterior sont supérieurs à un, le mode intérieur est (α−1)/(α+β−2). Ici (5−1)/(5+4−2)=4/7≈0,57143. La moyenne 5/9≈0,55556 est différente.
- **Changement de paramétrisation.** Pour φ=logit(p), dp/dφ=p(1−p); multiplier la densité Beta(5,4), proportionnelle à p⁴(1−p)³, par ce jacobien donne une densité en φ proportionnelle à p⁵(1−p)⁴. Son mode correspond à p=5/9. Le MLE, lui, se transforme par la bijection de paramètre. Les distinctions données dans le texte sont exactes.
- **Calculs indépendants.** Recalcul numérique : MLE 0,6; MAP en p 0,571428…; moyenne du posterior et valeur en p du mode après logit 0,555555….

## Pédagogie, figure et vérifications

- Le parcours suit un seul échantillon de l’estimateur à la vraisemblance, puis au posterior et au MAP; il sépare règle d’estimation, observation, prior, posterior, mode et moyenne sans transformer la leçon en glossaire.
- Le module conditionne la formule du mode intérieur aux deux formes >1. Les autres cas de mode Beta ne sont pas développés, ce qui convient à ce cas d’étude compact; la source dédiée est donnée pour les cas de frontière.
- Le SVG est valide en XML et porte un titre ainsi qu’une description. Le texte alternatif et la légende concordent avec les nombres affichés. Les flèches montrent la vraisemblance et le prior convergeant vers le posterior, puis le mode; les libellés restent lisibles sans dépendre de la couleur. Le titre du bloc prior utilise désormais #6b4f1d sur #f5eddc, soit un contraste de 6,53:1. La figure est statique.
- Le JSON passe validateNativeCourse; le renderer produit le bloc de question, le sommaire et le contrôle de connaissances accessible.
- Les trois URL du module ont répondu HTTP 200. NIST couvre le MLE, StatProofBook le mode Beta et la documentation versionnée SciPy la loi Beta; l’actualisation conjuguée et le jacobien sont aussi dérivés directement dans le cours.

## Limites de la revue

Cette revue vérifie le contenu mathématique, la pédagogie native et le SVG ciblés. Elle ne porte pas sur l’intégration aux routes, au manifeste ou à la couverture du site.
