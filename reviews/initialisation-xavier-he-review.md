# Revue indépendante — Initialisation Xavier et He

**Verdict : ACCEPTÉ**  
**Périmètre :** variance et termes croisés, second moment de ReLU, hypothèses Xavier/He, propagation avant/arrière et Leaky/PReLU, exemples, convolutions/résidus/framework, 12 exercices/corrigés, Monte Carlo, figure et références.

## Vérifications positives

La dérivation de la variance de la préactivation est correcte sous les hypothèses annoncées : poids centrés indépendants entre eux et du vecteur $a$, variance commune, second moments finis et biais déterministe. Conditionnellement à $a$, les termes croisés entre poids distincts s’annulent; l’indépendance entre les composantes d’activation elles-mêmes n’est pas nécessaire. La formule générale est $\operatorname{Var}(z_j)=\sigma_W^2\sum_i\mathbb E[a_i^2]$; le cas homogène devient $n_{\rm in}\sigma_W^2q_a$. Le biais aléatoire indépendant ajoute sa variance.

Sous une préactivation symétrique, $\mathbb E[\operatorname{ReLU}(Z)^2]=\mathbb E[Z^2]/2$. Pour $Z\sim\mathcal N(0,1)$, la moyenne $1/\sqrt{2\pi}\approx0{,}39894$, le second moment $0{,}5$ et la variance $0{,}5-1/(2\pi)\approx0{,}34085$ sont corrects. Le texte distingue explicitement variance et second moment.

Le compromis Xavier $2/(n_{\rm in}+n_{\rm out})$, son uniforme $c=\sqrt{6/(n_{\rm in}+n_{\rm out})}$, He/ReLU `fan_in` $2/n_{\rm in}$ et `fan_out` $2/n_{\rm out}$ sont corrects dans le modèle de moments exposé. Les formes Leaky/PReLU au forward, $2/((1+\alpha^2)n_{\rm in})$, et les exemples numériques sont également justes sous la symétrie indiquée. La description des fans usuels des convolutions sans groupes, de la covariance dans les résidus et des conventions de formes PyTorch est cohérente et suffisamment nuancée.

J’ai recalculé les 12 exercices/corrigés; tous les résultats sont exacts (notamment $2/52\approx0{,}03846$ pour Leaky ReLU, les fans convolutionnels 288/576 et le terme $2\operatorname{Cov}(x,F(x))$ du résidu).

Le bloc du chapitre a été extrait puis exécuté sous `python3 -I`. Il passe. Avec la graine fixée, les moments ReLU observés sont moyenne $0{,}38777$, variance $0{,}33691$, second moment $0{,}48728$; les variances forward observées/prédites sont Xavier/ReLU $0{,}48227/0{,}48728$, He/ReLU $0{,}95444/0{,}97456$, He/Leaky $0{,}91841/0{,}97525$. Les tolérances Monte Carlo, annoncées comme telles, passent.

La figure possède six arêtes; les six correspondent à la regex du renderer simplifié, et les libellés des nœuds répétés sont cohérents. Les articles Glorot–Bengio et He et al. (PDFs) répondent HTTP 200 et ont été consultés. Le texte primaire de Glorot–Bengio justifie le compromis entre fan-in/fan-out; He et al. exposent les hypothèses de moments forward et backward, ainsi que le facteur PReLU. La documentation PyTorch 2.16 répond HTTP 200; j’ai vérifié les formules Xavier/Kaiming, modes, gain et note sur les formes de tenseurs.

## Vérification de la correction backward Leaky/PReLU

La nouvelle version pose explicitement l’indépendance du gradient aval et du masque $\phi'(Z)$ comme hypothèse du calcul de second moment ou approximation à l’initialisation. Elle exclut une masse en $Z=0$ pour utiliser $\mathbb E[\phi_\alpha'(Z)^2]=(1+\alpha^2)/2$, et précise que la valeur au point nul dépend de la convention si un atome existe. Le choix backward fan-out est maintenant présenté comme conditionnel à cette approximation, et non comme une identité universelle. Ces précisions couvrent le point signalé et concordent avec les hypothèses explicitement prises par He et al.

Le bloc NumPy actuel a été réexécuté après l’intégration; les assertions passent avec les mêmes moments observés/prédits indiqués ci-dessus. La figure, les références et les autres vérifications restent inchangées. Aucune correction restante identifiée. Je n’ai modifié ni le chapitre ni ses sources.
