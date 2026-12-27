# Revue scientifique — Théorèmes d’approximation universelle

**Verdict : ACCEPTÉ**  
**Périmètre :** énoncés et quantificateurs, Cybenko/Leshno, résultats de largeur ReLU, preuve constructive 1D, exemple $x^2$, 12 exercices/corrigés, figure, code et références.

## Vérifications mathématiques

- La définition dans $C(K)$ utilise correctement la norme uniforme et les quantificateurs. La réduction d’un compact quelconque à un cube par extension de Tietze est valide pour les fonctions réelles continues sur un compact fermé.
- L’énoncé attribué à Cybenko (sigmoïde continue de limites 0 et 1, cube, une couche cachée, densité uniforme) est correct. Le mécanisme Hahn–Banach/Riesz et la discrimination par les demi-espaces sont décrits avec les réserves adaptées aux hyperplans portant une masse.
- Les conditions données pour Leshno et al. (activation localement bornée, continue par morceaux et non polynomiale, avec la convention presque partout) sont des hypothèses suffisantes correctes. La distinction avec Cybenko et l’application à ReLU sont justes.
- La preuve constructive d’interpolation est valide : les sauts de pente donnent les coefficients ReLU; l’erreur est bornée par $\omega_f(h)$. Pour $x^2$ sur $[-1,1]$, les pentes $(-1{,}5,-0{,}5,0{,}5,1{,}5)$, les sauts unitaires et l’erreur exacte $h^2/4=1/M^2$ sont corrects.
- Les résultats de Hanin–Sellke (largeur $d+1$ pour cible scalaire continue sur le cube, profondeur libre) et de Lu et al. (largeur $d+4$ en $L^1(\mathbb R^d)$) sont distingués des théorèmes peu profonds en norme uniforme. La version actuelle du résultat inférieur de Lu est précise : pour $\|f\|_1>0$ et largeur $\le d$, l’erreur est infinie ou égale à $\|f\|_1$; le cas $f=0$ presque partout est explicitement isolé.
- Les 12 exercices/corrigés concordent avec les résultats et calculs du texte. La figure IX emploie des nœuds carrés et des arcs simples compatibles avec le renderer du site.

## Exécution

Le bloc NumPy complet a été extrait et exécuté sous `python3 -I` : toutes les assertions passent. Résultats observés : pentes `[-1.5, -0.5, 0.5, 1.5]`, pas `0.5`, erreur théorique et observée `0.0625`, borne de continuité `2h = 1.0`.

## Sources et limites d’accès

Les notices arXiv et PDF Hanin–Sellke et Lu et al. répondent HTTP 200; leurs énoncés intégraux confirment les portées citées, dont le théorème 2 de Lu et al. Les notices OpenAlex répondent HTTP 200 et l’API confirme les métadonnées (titre, auteurs, année et DOI) de Cybenko (1989) et Leshno et al. (1993).

Les accès directs au DOI éditeur de Cybenko et au miroir HAL ont respectivement renvoyé 503 et 403; le DOI éditeur de Leshno et le PDF NYU ont renvoyé 403 et 503. Une notice SSRN de l’article de Leshno répond HTTP 200 et confirme titre/auteurs/résumé, mais sa route de livraison a redirigé vers la notice plutôt que vers le PDF. Ainsi, les métadonnées sont recoupées, mais je n’ai pas pu vérifier les textes intégraux originaux de Cybenko et Leshno dans cet environnement. Le chapitre documente cette limite et ne prétend pas avoir consulté ces textes intégraux.

Aucune correction restante. Je n’ai pas modifié le chapitre.
