# Revue indépendante — Devoir Régularisation et Dropout

## Verdict : ACCEPTÉ

L’énoncé et le corrigé sont mathématiquement cohérents, le barème totalise 20 points, le script NumPy passe et les PDFs actuels se compilent et se lisent correctement. Les corrections de mise en page observées pendant la revue sont présentes dans les sources stabilisées : la macro de points est corrigée et l’énoncé tient maintenant sur deux pages sans page presque vide.

## Périmètre et vérifications

- Lecture de `enonce.tex`, `corrige.tex`, `README.md` et `verifier_calculs.py` dans `content/devoirs/regularisation-dropout/`.
- Exécution de `python3 content/devoirs/regularisation-dropout/verifier_calculs.py` : code de sortie 0. Les résultats seedés observés sont `Nλ=3`, `mλ=0,6`, pénalité L2 `0,1`, gradient `(0,08, 0, −0,04)`, pénalité L1 `0,3`, coefficients MAP `(0,005, 0,04)`, moyennes dropout empiriques `(1,9979, −0,9982)`, variances `(1,3361, 0,3346)`, mise à jour SGD `1,93`, préconditionneur couplé/découplé `1,86/1,90` et arrêt/point restauré `4/2`.
- Compilation de copies temporaires des sources courantes avec `latexmk -pdf -interaction=nonstopmode -halt-on-error`. Les deux documents compilent; le premier passage de `latexmk` demande le rerun normal de `rerunfilecheck`, puis les sorties sont stables. Aucun avertissement `Overfull` ou `Underfull` ne figure dans les logs compilés.
- `pdfinfo` et rendu vérifiés : `enonce.pdf` fait 2 pages A4; `corrige.pdf` fait 3 pages A4. Les textes extraits et les pages rendues sont lisibles. Les PDFs de production sont postérieurs à leurs sources TeX.
- Contrôle de séparation : l’énoncé contient les questions, données et conventions, sans les réponses calculées; le corrigé séparé contient les solutions et le barème détaillé.
- Les liens du README pour l’article JMLR, son PDF, l’article AdamW et les deux API PyTorch 2.16 répondent HTTP 200.

## Exactitude et cohérence

1. **Réductions et coefficient.** Pour l’objectif moyen avec $N=100$ et $\lambda=0{,}03$, la forme en somme a $N\lambda=3$. Pour $m=20$, le coefficient dans la somme de lot est $m\lambda=0{,}6$; garder $0{,}03$ rend la pénalité 20 fois plus faible relativement à la somme. L’énoncé (lignes 29–38) et le corrigé (25–47) concordent.
2. **L1/L2 et MAP.** Pour $\theta=(2,0,-1)$, $\Omega_2=2{,}5$, sa pénalité vaut $0{,}1$ et son gradient $(0{,}08,0,-0{,}04)$. $\Omega_1=3$, pénalité $0{,}3$ et le sous-gradient à la coordonnée nulle est $[-0{,}1,0{,}1]$. Sous les NLL moyennes et priors annoncés, les coefficients MAP $1/(50\cdot4)=0{,}005$ et $1/(50\cdot0{,}5)=0{,}04$ sont corrects.
3. **Dropout inversé.** Avec $p=0{,}25$, $q=0{,}75$, les sorties possibles sont $0$ ou $8/3$ pour $h_1=2$, et $0$ ou $-4/3$ pour $h_2=-1$. Les espérances sont $(2,-1)$, les variances $4/3$ et $1/3$, et la covariance conditionnelle croisée est nulle sous l’indépendance des masques. Sans l’échelle inverse l’espérance devient $(1{,}5,-0{,}75)$; à l’évaluation standard, le dropout inversé est désactivé sans nouvelle multiplication par $q$.
4. **SGD et préconditionneur.** Les deux formes SGD valent $1{,}93$. Avec $A(u)=u/0{,}5$ fixé, les formes couplée et découplée valent respectivement $1{,}86$ et $1{,}90$. La portée est correctement limitée : il s’agit d’un exemple scalaire à dénominateur fixe, pas d’une simulation complète des moments et corrections de biais d’Adam.
5. **Arrêt anticipé et données.** La meilleure validation est à l’époque 2; deux époques successives sans amélioration conduisent à l’arrêt après l’époque 4 et à la restauration du checkpoint 2. Le corrigé distingue correctement fuite de statistiques de prétraitement, sélection répétée sur test et transformation qui change l’étiquette.
6. **Barème.** Les cinq sections valent 4 points chacune; leurs sous-points concordent entre l’énoncé et le corrigé et totalisent 20.

## Rendu et limites résiduelles

La macro de score de l’énoncé, ligne 15, affiche maintenant une unité abrégée `pt` sans le littéral « point(s) »; le rendu courant ne casse plus ces libellés sur deux lignes. La page 2 de l’énoncé contient les sections III–V complètes et la note de fin. Le corrigé utilise une page de plus et garde une marge inférieure généreuse sur la page 3, sans contenu tronqué ni chevauchement.

Les assertions confirment les calculs indiqués, pas la qualité de généralisation d’un modèle ni les performances de l’optimiseur. La question adaptative précise cette limite. Aucune correction obligatoire ne reste dans les fichiers examinés.
