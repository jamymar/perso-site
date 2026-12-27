# Revue indépendante — DM Fondements des réseaux d’apprentissage

**Verdict : ACCEPTÉ**  
**Fichiers examinés :** `content/devoirs/fondements-deep-learning/enonce.tex`, `corrige.tex`, `verifier_calculs.py`, `README.md`, `enonce.pdf` et `corrige.pdf`.

## Vérification scientifique et numérique

Les résultats du devoir sont corrects :

- Réseau $2\to2\to1$ : $z_1=a_1=(1,1)^T$, $\hat y=1{,}5$, $\mathcal L=0{,}125$, $\delta_2=0{,}5$, $\nabla_{W_2}=[0{,}5\;0{,}5]$, $\nabla_{b_2}=0{,}5$, $\delta_1=(1,-0{,}5)^T$, $\nabla_{W_1}=\begin{bmatrix}1&-1\\-0{,}5&0{,}5\end{bmatrix}$, $\nabla_{b_1}=(1,-0{,}5)^T$ et $\nabla_x=(1{,}5,1{,}5)^T$. Les dimensions indiquées sont cohérentes avec les paramètres : $\nabla_{W_2}\in\mathbb R^{1\times2}$, $\nabla_{W_1}\in\mathbb R^{2\times2}$, et les gradients de biais ont respectivement 1 et 2 composantes.
- Partie activation : la définition par morceaux de la Leaky ReLU donne à $x=-2$ la valeur $-0{,}2$, la pente $0{,}1$ et le gradient transmis $0{,}3$; l’ELU a les dérivées unilatérales $\alpha$ et 1, égales si et seulement si $\alpha=1$; la GELU exacte donne $g(0)=0$ et $g'(0)=1/2$.
- Interpolation ReLU : valeurs $(1,0{,}25,0,0{,}25,1)$, pentes $(-1{,}5,-0{,}5,0{,}5,1{,}5)$, quatre sauts unitaires, formule $p_4$ et erreur uniforme exacte $h^2/4=1/16$, atteinte aux milieux des cellules. La représentation compte quatre unités cachées.
- Les réponses de portée théorique sont justes, notamment l’absence de garantie d’optimisation ou de généralisation et la borne affine $E\ge1/2$.

`python3 content/devoirs/fondements-deep-learning/verifier_calculs.py` passe. Le script contrôle les valeurs et dimensions des deux gradients de poids et des deux gradients de biais, ainsi que l’entrée, les valeurs de l’interpolant et l’erreur aux milieux. Sortie observée : `sortie=1.5; perte=0.125; erreur interpolation=0.0625; gradients de poids et biais vérifiés`.

## PDFs et rendu

`pdfinfo` confirme **2 pages A4 par PDF**. L’extraction du texte confirme que l’énoncé et le corrigé sont séparés et que l’énoncé ne contient pas les solutions. J’ai rendu les quatre pages courantes en images : formules, accents, matrices, barème et sauts de page sont lisibles; les corrections restent dans les marges et aucun chevauchement ni contenu coupé n’est visible. Le barème est cohérent : 5 + 4 + 6 + 5 = 20 points. Les fichiers PDF sont présents et non vides; aucun fichier de log LaTeX n’est présent dans le dossier.

Les trois points précédemment signalés sont résolus dans les fichiers courants :

1. La Leaky ReLU de l’énoncé est maintenant donnée par morceaux ($0{,}1x$ pour $x<0$, $x$ pour $x\ge0$), ce qui lève l’ambiguïté entre virgule décimale et séparateur de `max`.
2. Le corrigé nomme explicitement les formes de $\nabla_{W_2}$ et $\nabla_{W_1}$.
3. Le vérificateur asserte les valeurs et formes des gradients $\nabla_{b_1}$ et $\nabla_{b_2}$.

Aucune correction restante. Je n’ai pas modifié les sources du devoir.
