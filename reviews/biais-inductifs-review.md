# Revue scientifique indépendante — Biais inductifs (02.13)

## Verdict : ACCEPTÉ

La rigueur mathématique, les exemples, les douze corrigés, le bloc NumPy, la figure et la portée des références sont acceptés après vérification des ajouts demandés. Les références à Shaw et al. (2018), Su et al. (2021) et Xu et al. (2019) couvrent maintenant les affirmations sur positions relatives/RoPE et l’expressivité des MPNN sous les hypothèses indiquées.

## Périmètre et preuves

- Lecture des sections I–XII, y compris les conditions de la décomposition biais-variance, les actions de groupes, les cas CNN/attention/graphes, les exceptions liées aux masques, stride, padding et frontières, et les douze corrigés.
- Exécution du bloc Python dans un processus isolé avec NumPy : code terminé avec le code de sortie 0. Résultats observés : équivariance de la convolution circulaire et des couches de message passing sous permutation vérifiées; agrégation Deep Sets invariante; biais² `0.0`, variance `0.5`, MSE de prédiction `0.5`; l’ajout de variance de bruit `0.2` donne l’erreur attendue `0.7` attestée par assertion.
- Vérification de la figure avec la regex du renderer dans `app.js` : 6 arêtes sur 6 parsées sous la forme `ID[label] --> ID[label]`.
- Les neuf paires arXiv `abs`/PDF ont répondu HTTP 200 : Cohen–Welling, Deep Sets, Transformer, Shaw et al., Su et al., Battaglia et al., Xu et al., Belkin et al., Recht et al. Les PDF ont été téléchargés et leur texte extrait; les passages sur équivariance, Deep Sets, encodages positionnels, expressivité MPNN/1-WL, double descente et nouveaux jeux de test ont été contrôlés.

## Contrôle scientifique

### Décomposition biais-variance

La formule

\[
\mathbb E_{S,Y\mid x}(f_S(x)-Y)^2
= (\mathbb E_S f_S(x)-f^*(x))^2 + \operatorname{Var}_S(f_S(x)) + \sigma^2(x)
\]

est exacte avec $Y=f^*(x)+\epsilon$, $\mathbb E[\epsilon\mid x]=0$, variance conditionnelle $\sigma^2(x)$ et bruit de test conditionnellement indépendant de l’entraînement. La preuve par annulation des termes croisés est valide sous ces hypothèses. Le mini-exemple et les exercices 1–2 donnent respectivement $0{,}5$ et $0{,}7$, résultats corrects. Le texte précise correctement que cette identité quadratique n’impose pas une courbe en U universelle et distingue biais statistique, approximation et optimisation.

### Invariance, équivariance et architectures

Les définitions sont cohérentes. Les distinctions suivantes sont correctement maintenues : convolution généralement équivariante aux translations dans un domaine/grille et avec des conventions compatibles, mais pas automatiquement invariante; classification pouvant viser l’invariance tandis qu’une segmentation vise l’équivariance; relabellisation de graphe différente d’une transformation géométrique; attention sans information de position équivariante aux permutations seulement si le masque et les autres opérations suivent la permutation.

Les réserves sur les effets de bord, padding, stride, pooling, position, masque causal et sémantique du label sont adéquates. Les exemples de somme d’ensemble, de partage de paramètres et de perte d’ordre sont corrects. Les exercices 3–12 sont cohérents avec les formules et les conditions exposées.

### Réévaluation des ajouts bibliographiques

1. **Section IV, encodages positionnels.** Les références Shaw et al. (2018), *Self-Attention with Relative Position Representations*, [arXiv:1803.02155](https://arxiv.org/abs/1803.02155), et Su et al. (2021), *RoFormer: Enhanced Transformer with Rotary Position Embedding*, [arXiv:2104.09864](https://arxiv.org/abs/2104.09864), correspondent aux mécanismes nommés dans le texte. Les passages consultés établissent respectivement les représentations relatives et RoPE comme méthode intégrant une dépendance relative dans l’auto-attention. La formulation demeure prudente sur l’extrapolation, qui dépend de la méthode et du protocole.
2. **Section IV, MPNN et 1-WL.** Xu et al. (2019), *How Powerful are Graph Neural Networks?*, [arXiv:1810.00826](https://arxiv.org/abs/1810.00826), étudie l’expressivité des GNN et sa relation au test de Weisfeiler–Lehman pour des familles/hypothèses définies. La phrase du tableau est désormais qualifiée par « MPNN usuels » et « sous les hypothèses étudiées par Xu et al. (2019) »; elle ne prétend donc pas borner toute architecture de graphe.

Les deux lacunes documentaires du rapport initial sont résolues. Je n’ai pas identifié d’erreur dans les équations ou les résultats numériques vérifiés.

## Limites de la revue

La vérification numérique confirme les instances codées, non une preuve pour tous les réseaux. Les propriétés générales de convolution, attention et message passing restent celles énoncées sous les hypothèses du chapitre. Les sources arXiv et leurs PDFs étaient accessibles au moment de la revue; les conclusions expérimentales citées restent limitées aux protocoles des articles.
