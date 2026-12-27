# Relecture indépendante — Entropie et théorie de l’information

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/entropie-et-theorie-de-l-information.md`

## Périmètre

Relecture des définitions et unités, règle de chaîne, entropie croisée/KL et non-négativité avec support, lien information mutuelle/indépendance, hypothèse et preuve du DPI, entropie différentielle et changement d’unité, exemples, bloc SciPy/NumPy, dix corrigés et quatre références.

## Vérifications et éléments de preuve

- **Définitions et unités :** les conventions bits/nats et le facteur `ln(2)` sont corrects. Les formules d’entropie et d’entropie conditionnelle sont exactes pour les variables discrètes annoncées; les cas de masse nulle sont traités par continuité ou exclus de la somme. L’interprétation du codage préfixe et les comparaisons de perplexité sont assorties de réserves de protocole adéquates.
- **Règle de chaîne :** la preuve applique `p(x,y)=p(y)p(x|y)` sur les couples de probabilité non nulle; la règle multivariée par répétition suit correctement. L’inégalité `H(X|Y)≤H(X)` avec égalité si indépendance est limitée aux entropies discrètes finies.
- **Cross-entropie et KL :** `H(p,q)=H(p)+D_KL(p||q)` est correcte. La convention `p>0, q=0 ⇒ KL=+∞` et le terme `p=0 ⇒ 0` sont explicites. La preuve Jensen est valide : quand `q` est positive sur le support de `p`, `q` sert de poids de somme 1 et l’espérance de `p/q` vaut 1; si `q` omet de la masse positive de `p`, KL est infinie. La stricte convexité donne l’égalité seulement pour `p=q`; le changement de base conserve le signe. Les exemples donnent `H(p)=0,8113`, cross-entropie `1` et KL `0,1887` bit.
- **Information mutuelle et DPI :** `I(X;Y)=D_KL(pXY||pXpY)` est non négative et nulle exactement pour l’indépendance dans le cadre discret annoncé. La preuve du DPI utilise bien la chaîne de Markov `X→Y→Z`, soit `X ⟂ Z | Y`; `I(X;Z|Y)=0` et `I(X;Y|Z)≥0` donnent `I(X;Z)≤I(X;Y)`. Les exemples de canal BSC donnent une erreur composée `0,26`, MI initiale ≈`0,5310` bit et après traitement ≈`0,1733` bit, en accord avec le DPI.
- **Entropie différentielle :** la règle de changement d’échelle `h(aX+b)=h(X)+log|a|` est démontrée correctement. Les exemples uniforme (`ln 0,5≈−0,6931` nat) et gaussien (`σ=0,5`, `h≈0,7258` nat) sont exacts. La dépendance aux unités et les conditions d’existence des identités continues sont correctement signalées; la définition de MI par KL est présentée comme plus fondamentale.
- **Exercices :** les dix corrigés ont été recalculés. Entropies, cross-entropies/KL, support nul, MI et indépendance, DPI, changement d’unité, gaussienne et perplexité sont corrects.
- **Code :** le bloc unique Python a été extrait du Markdown et exécuté tel quel. Toutes les assertions passent et la sortie est `Toutes les assertions d'information passent.` SciPy renvoie les valeurs annoncées pour entropie/KL; les calculs de MI et d’entropie différentielle concordent.
- **Références :** GET effectué le 27 décembre 2026. Les deux PDF MIT 6.441 répondent `200` avec type `application/pdf`; SciPy `entropy` et le chapitre Goodfellow répondent `200` en HTML. Ce contrôle confirme l’accès, pas une validation exhaustive de chaque proposition par confrontation ligne à ligne aux sources.

## Conclusion

Aucune erreur de définition, de preuve, de support ou de calcul n’a été relevée. Les hypothèses du DPI et les réserves sur l’entropie différentielle sont explicites. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « revue indépendante en attente ».
