# Contrôle d’auteur initial — Capacité et complexité des modèles

> Portée historique : ce contrôle concerne l’ébauche Markdown, remplacée ensuite par le pilote natif 02.14 puis par la leçon regroupée `content/courses/02-01-erreur-observee-au-risque-futur.json`. Il ne constitue pas un contrôle de cette version regroupée.

**Statut : brouillon stable pour revue scientifique indépendante. Ce document est un contrôle d’auteur, pas une acceptation indépendante.**

## Vérifications faites

- La borne de classe finie est dérivée sous observations i.i.d. et perte dans $[0,1]$ : $\epsilon=\sqrt{\log(2M/\delta)/(2n)}$; le passage à l’excès ERM donne bien $2\epsilon$ par uniformité.
- Exemple $M=256,n=1000,\delta=0{,}05$ : $\epsilon=0{,}0679487$, sur-risque au plus $0{,}1358974$. Pour $M=8,\delta=0{,}05,\epsilon=0{,}1$, $\log(320)/0{,}02=288{,}4160497897\ldots$, donc la borne exige $n\ge289$.
- La croissance VC pour $d=2,n=4$ vaut $1+4+6=11$. Les seuils de la droite ont VC dimension 1; les séparateurs affines dans $\mathbb R^d$ ont VC dimension $d+1$.
- La borne du prédicteur linéaire normé $\widehat{\mathfrak R}\le BR/\sqrt n$ suit de la dualité euclidienne, de Jensen et de l’annulation des termes croisés des signes indépendants.
- Le bloc Python a été extrait puis exécuté avec `python3 -I`; toutes les assertions passent. Résultats : Rademacher empirique exacte $1{,}2302024$, borne grossière $1{,}7320508$, biais au carré $0$, variance $0{,}5$, MSE prédictive $0{,}5$. L’introduction du bloc décrit maintenant uniquement ces vérifications; elle ne prétend pas calculer un ERM.
- La figure compte sept arêtes; chaque ligne correspond aux syntaxes prises en charge par `renderFlowchart` dans `app.js`. Douze exercices corrigés sont présents.
- Les PDFs de Bartlett–Mendelson, Bartlett et al. sur la VC dimension, Neyshabur et al., Bartlett–Foster–Telgarsky et Belkin et al. ont répondu HTTP 200 et ont été consultés en texte extrait. Le passage sur Bartlett et al. distingue maintenant la borne inférieure existentielle (avec $W>CL>C^2$) de la borne supérieure dépendant de $U$ et de la profondeur moyenne effective $\bar L$; la simplification $O(WL\log W)$ est assortie de $U=O(W)$.

## Correction effectuée pendant l’auto-contrôle

Le brouillon initial a été corrigé sur quatre points signalés par la revue indépendante : adaptation des classes choisies depuis les données; arrondi de l’exercice 3; description exacte de ce que le bloc teste; et quantificateurs/hypothèses des bornes VC de Bartlett et al. L’ancienne expression schématique $d\log(n/d)$ a aussi été remplacée par $d\log(en/d)$ afin que la borne reste informative lorsque $n=d$.

**Pas de revue indépendante effectuée à ce stade.**
