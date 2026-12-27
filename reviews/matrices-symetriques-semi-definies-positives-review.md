# Revue indépendante — Matrices symétriques et semi-définies positives

- **Objet relu :** `content/mathematiques/matrices-symetriques-semi-definies-positives.md`
- **Verdict :** **ACCEPTÉ** pour le périmètre indiqué dans le chapitre.
- **Portée :** formes bilinéaires et quadratiques réelles, matrices symétriques, critères PSD/PD, Cholesky, Gram/covariance, exemples et bloc NumPy. Cette revue ne valide pas les chapitres voisins ni toute la matière de mathématiques.

## Vérifications scientifiques

- La partie symétrique $S=(A+A^\top)/2$ est bien la seule qui contribue à $x^\top Ax$; la partie antisymétrique $K$ satisfait $x^\top Kx=0$. L'identité de polarisation et la loi de congruence sont correctement formulées.
- Sous l'hypothèse explicite $A=A^\top$ sur $\mathbb R$, PSD équivaut à des valeurs propres toutes non négatives et PD à des valeurs propres strictement positives. La caractérisation $x^\top Ax=0\Longleftrightarrow Ax=0$ est correcte dans le cas PSD.
- Pour une matrice symétrique $2\times2$, les critères PSD ($a,c\ge0$ et $ac-b^2\ge0$) et PD ($a>0$ et $ac-b^2>0$) sont justes. Le texte distingue correctement le critère de Sylvester pour PD de la vérification de tous les mineurs principaux pour PSD; le contre-exemple $\operatorname{diag}(0,-1)$ illustre la limite des seuls mineurs dominants non négatifs.
- La factorisation de Cholesky de $\begin{bmatrix}2&1\\1&2\end{bmatrix}$ est correcte. L'exemple singulier $L(t)L(t)^\top=\operatorname{diag}(0,1)$ pour $0\le t\le1$ confirme qu'une factorisation triangulaire semi-définie peut ne pas être unique; la distinction avec les préconditions des bibliothèques est pertinente.
- Les preuves de positivité des matrices de Gram et de covariance empirique sont correctes. Les conditions de rang, de centrage, de dénominateurs $N$ et $N-1$, et la possibilité d'une covariance singulière sont correctement précisées.
- La nuance sur les Hessiennes est correcte : PSD est nécessaire à un minimum local intérieur $C^2$; PD est suffisante pour un minimum local strict au point stationnaire sous régularité $C^2$.
- Les corrigés des sept exercices sont cohérents, y compris les formes quadratiques, rangs, covariance, facteurs et distinction entre matrice non symétrique et sa partie symétrique.

## Exécution et références

- Le bloc Python extrait du chapitre s'exécute et affiche `Tous les tests du chapitre passent.`
- Les vérifications supplémentaires des facteurs triangulaires singuliers et de la partie symétrique donnent les valeurs annoncées.
- Requêtes HTTP GET effectuées le 27 décembre 2026 : Goodfellow, Bengio et Courville (2016) et MIT OCW répondent **200**; NumPy `eigvalsh`, `cholesky` et `cov` répondent tous **200**.
- Les réponses HTTP confirment l'accessibilité des liens, pas l'examen exhaustif de chaque ressource.

## Conclusion

Le chapitre est accepté pour les matrices réelles symétriques et les formes quadratiques de dimension finie, avec les limites annoncées. Aucun défaut scientifique bloquant n'a été relevé. La revue ne couvre pas la théorie hermitienne en détail, les noyaux de Mercer en dimension infinie ni les algorithmes de factorisation à grande échelle.
