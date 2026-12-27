# Relecture indépendante — Distributions usuelles en machine learning

**Verdict : ACCEPTÉ**  
**Date : 27 décembre 2026**  
**Chapitre :** `content/mathematiques/distributions-usuelles-machine-learning.md`

## Périmètre

Contrôle indépendant des formules de masse et de densité, moments et supports, paramétrisations de taux/échelle et de Student-t, liens aux pertes, exemples numériques, neuf exercices et corrigés, bloc NumPy/SciPy et 13 URL de référence listées dans le chapitre.

## Vérifications

- **Lois discrètes :** les moments Bernoulli, binomiale, catégorielle, multinomiale et Poisson sont exacts. La covariance one-hot `diag(p)−ppᵀ` et sa version multinomiale multipliée par `n` sont correctes. Les calculs donnent bien `P(Bin(5,0,4)=2)=0,3456`, `P(Multinomial((1,2,1)))=0,18`, et `P(Poisson(2,5)=0)=e^(−2,5)`.
- **Lois continues et échelles :** les densités, supports et moments de l’uniforme, exponentielle, Gamma, Bêta, normale et Laplace sont cohérents avec les paramétrisations annoncées. Le taux exponentiel `λ` est bien associé à `scale=1/λ` dans SciPy; le taux Gamma `β` à `scale=1/β`. La densité Gamma exemple à `x=1` vaut `4e^(−2)`. Pour la normale `N(1,2²)`, la densité à 3 est bien `e^(−1/2)/(2√(2π))`.
- **Bêta/Dirichlet :** les formules de moyenne et variance/covariance sont justes. Les deux mises à jour conjuguées Bêta donnent bien Beta(10,4) et Beta(7,5), avec moyennes `5/7` et `7/12`.
- **Student-t :** pour l’échelle `s`, la formule `Var=s²ν/(ν−2)` ne s’applique que pour `ν>2`; la moyenne `μ` n’existe que pour `ν>1`. Le texte distingue correctement le cas `1<ν≤2` et évite d’interpréter une variance divergente comme une valeur finie.
- **Pertes et usages :** la BCE correspond à la vraisemblance Bernoulli, le carré des résidus à une normale d’échelle fixée (avec rappel du terme `log σ` si elle change), et la perte absolue à une vraisemblance Laplace d’échelle fixée. Les usages sont présentés comme des hypothèses à confronter aux données.
- **Exercices :** les neuf corrigés ont été recalculés. Les paramètres taux/échelle, score normalisé, variance Student-t et hypothèses de Poisson sont bien traités.
- **Bloc de code :** le bloc unique Python a été extrait du Markdown et exécuté tel quel. Toutes les assertions passent et la sortie est `Toutes les assertions de distributions passent.` Cela couvre notamment les moments SciPy, les densités et masses, la covariance/moyenne Dirichlet et le support d’un tirage NumPy.
- **Références :** GET effectué le 27 décembre 2026 sur les 13 liens du tableau : les 12 pages de distributions SciPy et la page du générateur NumPy répondent toutes HTTP `200`; leurs titres correspondent aux API nommées dans le tableau. Le GET confirme l’accès aux pages, pas une validation exhaustive de chaque formule par confrontation aux sources.

## Conclusion

Je n’ai trouvé aucune erreur de paramétrisation, de moment, de calcul, de code ou de corrigé nécessitant une modification. **Aucune correction n’est nécessaire**; le chapitre peut quitter l’état « revue indépendante en attente ».
