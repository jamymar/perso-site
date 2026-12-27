# Revue scientifique — Réseaux multicouches

**Verdict : ACCEPTÉ**  
**Périmètre :** dimensions et compositions, preuve de régions linéaires, rétropropagation, initialisation, exemples, exercices, figure, code NumPy et sources.

## Vérifications scientifiques

La composition affine et les conventions de dimensions sont correctes. L’exemple forward donne bien $z_1=a_1=(1,1)^T$, $\hat y=1{,}5$ et la perte quadratique $0{,}125$. Les gradients analytiques affichés sont cohérents avec la règle de chaîne; le gradient d’entrée vaut $(1{,}5,1{,}5)^T$.

La construction tente $T$ est exacte : elle vaut 0 hors de $[0,1]$, monte puis redescend sur cet intervalle, et ses compositions ont bien $2^q$ segments. Une couche cachée ReLU scalaire de largeur $m$ a au plus $m$ ruptures, d’où la borne $m\ge 2^q-1$. La notation corrigée distingue maintenant $q$ copies/$q$ couches cachées ReLU de la sortie affine, soit $q+1$ couches affines selon la convention de la section I; l’exercice et le code utilisent aussi $q$.

La formule de propagation de variance de la version actuelle emploie le second moment $\mathbb E[a_i^2]$, avec les hypothèses indiquées de poids centrés et indépendants et de biais fixé. Elle est cohérente avec l’argument de He. La dérivée de sigmoid et les explications qualitatives sur saturation et gradients sont correctes.

Pour le gradient de biais sur un lot, le texte distingue désormais somme, moyenne et moyenne pondérée. La formule pondérée donnée correspond à l’objectif défini $B^{-1}\sum_i w_i\ell_i$.

Les 12 exercices/corrigés ont été vérifiés. Le bloc a été extrait et exécuté sous `python3 -I` (interpréteur isolé) après les corrections : toutes les assertions passent. Résultats : sortie/perte `1.5 / 0.125`; gradients conformes aux matrices du cours; écart maximal différences finies/gradient analytique `6.295008958545623e-11`; 16 régions pour $T^{\circ q}$ avec $q=4$.

La figure VIII est un schéma forward/backward cohérent et suit la syntaxe `flowchart` prise en charge par le rendu du site. Les cinq références ont répondu HTTP 200 : Goodfellow chapitres 6 et 8, MIT OCW 6.7960 lecture 2, Glorot–Bengio (AISTATS) et He et al. (arXiv). Leur contenu correspond au rôle qui leur est attribué.

Aucune correction restante. Je n’ai pas modifié le chapitre.
