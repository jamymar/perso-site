# Revue indépendante — Réseaux résiduels

**Verdict : ACCEPTÉ.**  
**Périmètre :** compatibilité des dimensions, Jacobiennes et bornes singulières, post/pré-activation, initialisation et coût, 12 exercices, code, figure et références.

## Dérivations et dimensions

Les formes sont compatibles dans les exemples : l’identité exige des sorties de même forme; une projection dense ou convolutionnelle permet un changement de dimension/résolution; le stride 2 de la projection $1\times1$ transforme bien $56\times56$ en $28\times28$. La formule de taille spatiale d’une convolution est correcte pour noyau, stride, padding et dilation indiqués. Les dimensions de la branche dense et du bottleneck sont cohérentes.

Les règles de chaîne sont exactes : $J=I+J_F$ pour l’identité sans opération post-somme, $J=J_P+J_F$ avec projection et $J=D_\phi(I+J_F)$ en post-activation. Le gradient transmis par transposée est dans le bon ordre. La dérivation pré-activation conserve bien la branche identité dans $J=I+J_{F\circ A}$. Le texte distingue correctement le raccourci projeté de l’identité et les effets d’une activation après l’addition.

Les bornes $s_{\min}(I+J_F)\geq1-\varepsilon$ et $s_{\max}(I+J_F)\leq1+\varepsilon$ sous $\|J_F\|_2\leq\varepsilon<1$ suivent des inégalités triangulaires. L’exemple de cancellation $J_F=-I$, le cas directionnel diagonal et la réserve sur les valeurs singulières de produits/additions sont justes. Les formulations sur les échelles initiales, les facteurs nuls, la normalisation et les résultats empiriques restent conditionnelles.

Les comptes de paramètres sont exacts : bottleneck $256\to64\to64\to256$ avec $1\times1,3\times3,1\times1$ : $69\,632$ poids; convolution pleine $3\times3$ $256\to256$ : $589\,824$. L’addition, la mémoire d’activations et les coûts des projections sont présentés sans conclure que le nombre de poids suffit à prédire les performances.

## Exercices, code et figure

Les 12 exercices et corrigés ont été recalculés. Points numériques contrôlés : $1{,}1^{20}=6{,}7274999493$, $0{,}9^{20}=0{,}1215766546$, $1{,}05^{10}=1{,}6288946268$; pour l’exercice 4, $(I+J_F)^T(2,4)^\top=(0,6)^\top$; les bornes $0{,}8$ et $1{,}2$, les $69\,632$ paramètres et le gradient nul pour les poids de branche lorsque $\alpha=0$ sont corrects.

Le bloc Python a été extrait sans modification et exécuté avec `python3 -I`. Toutes les assertions passent. Le gradient analytique du petit bloc égale les différences finies à l’affichage ($[0{,}44078203,-0{,}82988507]$); les valeurs singulières sont $[1{,}2,0{,}7]$, les facteurs de pile scalaire et la projection dimensionnée concordent avec le texte.

Les six arêtes Mermaid sont prises en charge par `renderFlowchart` dans `app.js`; les identifiants répétés ont des libellés concordants et la figure montre bien les deux chemins puis leur somme.

## Références

Les PDFs de ResNet (He et al., arXiv:1512.03385), *Identity Mappings* (He et al., arXiv:1603.05027), BatchNorm (Ioffe–Szegedy, PMLR 37) et Fixup (Zhang et al., arXiv:1901.09321) ont répondu HTTP 200 en GET et ont été consultés en texte extrait. Ils étayent respectivement les blocs/projections post-activation, les raccourcis et la pré-activation, le contexte de BatchNorm et le redimensionnement de branche sans normalisation. Le chapitre limite les conclusions empiriques au protocole étudié et développe ses propres identités de Jacobiennes.

**Aucune modification du chapitre n’a été effectuée.**
