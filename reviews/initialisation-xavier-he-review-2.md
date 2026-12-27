# Seconde revue indépendante — Initialisation Xavier et He

**Verdict de suivi : ACCEPTÉ après clarification des hypothèses**  
**Périmètre :** variance de préactivation, moments ReLU, Xavier/Glorot, He/Kaiming, fan-in/fan-out, Leaky/PReLU, exemples, convolutions/résidus, code, figure et références.

## Vérification mathématique

La formule de variance est correcte sous les hypothèses annoncées. Pour un $a$ indépendant des poids centrés indépendants, le conditionnement donne $\mathbb E[z_j\mid a]=b_j$ et $\operatorname{Var}(z_j\mid a)=\sigma_W^2\sum_i a_i^2$. La variance totale donne $\sigma_W^2\sum_i\mathbb E[a_i^2]$; il n’est pas nécessaire que les activations entre elles soient indépendantes. La variante avec biais aléatoire indépendant ajoute bien sa variance.

La distinction variance/second moment pour ReLU est juste : pour $Z$ symétrique, $\mathbb E[\rho(Z)^2]=\mathbb E[Z^2]/2$. Pour la normale centrée réduite, la moyenne vaut environ $0{,}39894$, le second moment $0{,}5$ et la variance $0{,}34085$.

Les facteurs Xavier $2/(n_{\rm in}+n_{\rm out})$ et He/ReLU $2/n_{\rm in}$ sont présentés comme des choix d’échelle sous les hypothèses et approximations indiquées. Le rôle du `fan_out` en rétropropagation, les bornes uniformes $\sqrt{6/(n_{\rm in}+n_{\rm out})}$ et $\sqrt{6/n_{\rm in}}$, ainsi que la formule Leaky/PReLU $2/((1+\alpha^2)n_{\rm in})$ sont corrects. Les gains, saturations, corrélations, convolutions et résidus sont accompagnés des réserves adaptées; le texte ne prétend pas garantir l’entraînement ou la généralisation.

Les 12 exercices/corrigés ont des résultats et dimensions cohérents. Les calculs numériques de variance, d’écart-type, de borne uniforme et de convolution ont été recalculés.

## Code, figure et sources

J’ai extrait et exécuté l’unique bloc Python. Il passe avec les résultats seedés : $q_{\rm ReLU}=0{,}48728$, variance ReLU observée $0{,}33691$; variance de sortie Xavier observée/prédite $0{,}48227/0{,}48728$; He/ReLU $0{,}95444/0{,}97456$; He/Leaky $0{,}91841/0{,}97525$. Les écarts respectent la tolérance Monte Carlo annoncée et le texte distingue cette observation de la preuve.

Les six arêtes Mermaid correspondent à l’une des deux formes prises en charge par le renderer (`ID[label] --> ID[label]` ou `ID --> ID`). Les liens PMLR, arXiv et documentation PyTorch 2.16 répondent HTTP 200. J’ai consulté les articles Glorot–Bengio et He, notamment les hypothèses de moments, d’indépendance et de facteur ReLU; la documentation PyTorch étaye les conventions `fan_in`, `fan_out` et gain.

## Vérification de suivi : dérivée Leaky/PReLU en zéro et backward

Le chapitre courant explicite désormais $\mathbb P(Z=0)=0$ pour la formule $\mathbb E[\phi_\alpha'(Z)^2]=(1+\alpha^2)/2$ et indique que si un atome existe, la contribution dépend de la convention de dérivée ou de sous-gradient en zéro. Cette précision rend la formule exacte sous les hypothèses annoncées.

La section V.2 explicite également l’hypothèse ou approximation d’indépendance entre le masque local $\phi'(Z)$ et le gradient aval avant de factoriser le second moment backward; la section VII y renvoie et qualifie le facteur `fan_out` comme règle de préservation sous ces hypothèses, pas comme égalité universelle. Ces ajouts résolvent le point soulevé. Aucune correction restante identifiée.
