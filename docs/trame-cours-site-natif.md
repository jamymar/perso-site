# Trame des cours natifs Méridien

## Point de départ

On enseigne une question utile, comme on l’expliquerait à un collègue devant un tableau blanc : une situation, un dessin, l’idée qui fait avancer, puis un exemple qu’on peut refaire. L’objectif est que l’étudiant puisse résumer le résultat et reconnaître quand il s’applique, sans devoir traverser un chapitre de manuel.

Une leçon suit un fil conducteur, pas une liste de définitions. Elle peut réunir plusieurs notions si elles répondent ensemble à la même question. Par exemple, expliquer la généralisation peut demander de relier capacité, erreur d’entraînement, erreur sur de nouvelles données et taille de l’échantillon dans une même séance. À l’inverse, une notion mérite un cours séparé lorsqu’elle pose une question distincte ou demande une autre méthode.

## Parcours visible

1. **La question** — une situation, une décision ou un résultat surprenant que l’étudiant pourra expliquer à la fin.
2. **Le dessin au tableau** — un SVG original animé ou statique, ou une image internet attribuée. Le visuel doit porter l’idée, pas décorer la page. Une animation illustre un changement précis et respecte `prefers-reduced-motion`.
3. **L’idée qui répond** — quelques paragraphes en langage oral, la formule minimale si elle aide, puis ses hypothèses. Définir les symboles au moment où ils apparaissent; donner d’abord le sens, ensuite le nom formel.
4. **On le fait ensemble** — un exemple court, avec les étapes utiles, le résultat interprété et une erreur fréquente si elle change la compréhension.
5. **À vous** — une vérification courte dans le site, avec retour immédiat qui explique le raisonnement.
6. **À retenir** — trois à cinq idées réutilisables et quelques références commentées.

La durée cible est de 10 à 20 minutes. Un détail de preuve peut être replié dans « Pourquoi cela marche »; il ne doit pas interrompre le fil oral. Garder les tableaux, variantes et hypothèses avancées seulement s’ils changent la conclusion ou la décision pratique. Éviter de redire la même idée dans plusieurs blocs.

## Format source et composants

Les cours sont des modules JSON rendus dans le site; aucun fichier Markdown ne constitue la page de cours. Le module ne contient ni HTML libre ni Markdown. Le texte reste dans `text`, les formules dans `math`, et les paragraphes sont des listes de segments.

```json
{
  "id": "02-01-formalisation-mathematique-de-l-apprentissage-supervise",
  "chapterIds": ["02-01-formalisation-mathematique-de-l-apprentissage-supervise", "02-14-capacite-et-complexite-des-modeles"],
  "title": "De l’erreur observée au risque futur",
  "duration": "12–15 min",
  "question": "Que nous apprend un score test sur les prochaines données ?",
  "blocks": [
    { "type": "intro", "paragraphs": [[{"text":"..."}]] },
    { "type": "figure", "src": "content/illustrations/supervised-evaluation-pipeline.svg", "alt": "...", "caption": "..." },
    { "type": "idea", "title": "L’idée qui répond", "paragraphs": [[{"text":"..."},{"math":"\\mathcal H"}]] },
    { "type": "example", "title": "On le fait ensemble", "steps": [{"label":"1 · ...", "paragraphs":[[{"text":"..."}]], "equation":"..."}] },
    { "type": "proof", "title": "Pourquoi cela marche", "paragraphs": [[{"text":"..."}]] },
    { "type": "check", "question": "...", "options": ["...", "..."], "correctIndex": 1, "feedback": "..." },
    { "type": "recap", "items": ["...", "..."] },
    { "type": "sources", "items": [{"title":"...", "url":"https://...", "note":"..."}] }
  ]
}
```

Le lecteur prend en charge les blocs `intro`, `figure`, `idea`, `example`, `proof`, `check`, `recap` et `sources`. `chapterIds` associe un module à un ou plusieurs IDs conservés dans le catalogue; cela permet de garder une entrée programme tout en enseignant les notions reliées dans une seule leçon. Les figures utilisent un SVG local ou une image distante en HTTPS; une image distante indique sa source et sa licence. Chaque figure fournit un texte alternatif et une légende. Une illustration SVG créée pour le cours est présentée comme originale.

## Règles d’écriture et de science

- Garder une question centrale, mais regrouper les notions qui doivent être comprises ensemble pour y répondre.
- Employer une explication parlée et directe. Éviter le jargon lorsqu’une phrase ordinaire suffit; si un terme technique est nécessaire, le définir avec un exemple.
- Placer une formule après l’intuition et dire ce qu’elle permet de conclure. Distinguer une borne, une approximation et un résultat observé.
- Montrer un calcul intermédiaire, puis expliquer en une phrase ce que signifie son résultat.
- Garder dans le corps du cours les hypothèses qui conditionnent la conclusion. Replier les démonstrations longues et les variantes expertes.
- Faire correspondre la question active à l’objectif annoncé; son retour explique la bonne réponse.
- Citer peu de sources, de préférence primaires, avec la section utile et la portée du résultat.
- Migrer les chapitres historiques un à un : intégrer le nouveau module au site, vérifier son rendu, puis retirer le `.md` qui servait de cours.
