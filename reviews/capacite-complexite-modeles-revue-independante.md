# Revue indépendante — capacité et complexité des modèles (02.14)

> Portée historique : cette revue porte sur l’ancienne ébauche Markdown. Ses corrections ont été reprises d’abord dans le pilote natif 02.14, puis dans la leçon regroupée `content/courses/02-01-erreur-observee-au-risque-futur.json`. Son verdict ne vaut pas revue de la leçon regroupée; voir `reviews/02-01-erreur-observee-risque-futur-revue-independante.md`.

## Verdict : CORRECTIONS OBLIGATOIRES

Le chapitre est globalement bien structuré et la majorité des définitions, preuves et corrigés sont justes. Je ne le marque pas accepté en raison d’une approximation numérique erronée, d’une description trompeuse du contrôle effectué par le bloc NumPy et de conditions nécessaires à préciser pour les classes dépendantes des données et les bornes VC des réseaux ReLU.

## Corrections requises

1. **Section I, phrase sur la « petite classe » dépendant des données (ligne 29).** La phrase peut laisser croire qu’une classe adaptative reste couverte par les bornes usuelles pour classe fixée. Préciser qu’il s’agit d’une classe choisie à partir des données, que les garanties classiques à classe fixe ne s’y appliquent pas telles quelles, et qu’il faut comptabiliser l’adaptation ou utiliser une borne adaptée. La borne finie de la section II donne ensuite correctement l’hypothèse de candidats fixés avant l’échantillon.

2. **Exercice 3, valeur numérique (ligne 228).** Le calcul exact est
   \[
   \frac{\log(320)}{0{,}02}=288{,}4160497897\ldots,
   \]
   et non environ `288,65`. Le plus petit entier reste `289`; le bloc Python confirme ce résultat entier, mais ne relève pas la valeur décimale fautive du corrigé.

3. **Introduction du bloc NumPy (ligne 286).** Elle dit que le code vérifie « l’identité ERM », mais le code ne calcule aucun ERM et ne vérifie pas l’inégalité de sur-risque. Il vérifie les valeurs de la borne finie, Sauer–Shelah, les bornes de Rademacher et une identité biais² + variance. Retirer la mention ERM ou ajouter un exemple/assertion qui vérifie effectivement l’inégalité de la section II.

4. **Conditions du résultat VC sur ReLU (ligne 149).** L’énoncé actuel omet les quantificateurs essentiels. Dans Bartlett, Harvey, Liaw et Mehrabian, la borne inférieure est une construction existentielle pour des `W,L` satisfaisant `W > C L > C²`, avec au plus `W` paramètres et au plus `L` couches; elle ne vaut pas pour toute architecture fixée. La borne supérieure de la version complète est exprimée via le nombre `U` d’unités et la profondeur moyenne effective `L̄` (pour activation ReLU : ordre `L̄ W log U`); l’écriture plus simple `O(W L log W)` requiert notamment de contrôler `U` par `W` dans le cadre architectural considéré. Donner cette réserve ou renvoyer explicitement aux hypothèses/quantificateurs du théorème. La source primaire confirme bien l’ordre annoncé sous ces conditions.

## Contrôles effectués

- **Bloc Python :** extrait puis exécuté avec succès. Sorties : `epsilon = 0.06794871926163693`, sur-risque ERM `0.13589743852327385`, Sauer–Shelah `11`, complexité de Rademacher exacte `1.2302024066204724`, borne échantillon `1.3228756555` et borne grossière `1.7320508075688774`, biais² `0`, variance `0.5`, MSE `0.5`. Les assertions passent. L’exemple numérique de la section II et les exercices 2, 7 et 9 sont cohérents.
- **Exercices 1–12 :** vérifiés. Les réponses conceptuelles sont correctes; l’exercice 3 contient la seule erreur numérique relevée. Les valeurs VC des seuils (1), des séparateurs affines dans `R^d` (`d+1`) et le calcul Sauer–Shelah (11) sont corrects.
- **Diagramme :** 7 arêtes; chacune correspond au format du renderer `ID[label] --> ID[label]`. Aucun identifiant ou label ne fait échouer le contrôle syntaxique.
- **Intégrité :** le front matter est fermé et les blocs de code sont équilibrés. Je n’ai pas modifié le chapitre.
- **Sources :** les 5 URL de la table et leurs PDFs directs ont répondu HTTP 200. J’ai consulté les PDFs de Bartlett–Mendelson (JMLR 2002), Bartlett et al. (arXiv 1703.02930 / JMLR 2019), Neyshabur et al. (arXiv 1503.00036), Bartlett–Foster–Telgarsky (arXiv 1706.08498) et Belkin et al. (arXiv 1812.11118). Les références et les sujets résumés correspondent aux articles; l’article de VC confirme notamment les formes de borne, avec les conditions détaillées ci-dessus.

