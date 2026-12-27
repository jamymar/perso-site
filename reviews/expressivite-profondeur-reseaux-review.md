# Revue scientifique — Expressivité et profondeur des réseaux

**Verdict : ACCEPTÉ**  
**Périmètre :** borne produit 1D, définitions de régions, compromis largeur/profondeur/paramètres, résultats Montúfar et Telgarsky, exercices, bloc NumPy, figure et sources.

## Vérifications mathématiques

La preuve 1D est correcte. Sur chaque intervalle où les activations précédentes sont affines, chacune des $n_\ell$ préactivations est affine et possède au plus un zéro intérieur, sauf si elle est identiquement nulle. L’union des zéros crée au plus $n_\ell+1$ sous-intervalles; la récurrence $P_\ell\le(n_\ell+1)P_{\ell-1}$ donne donc $P_L\le\prod_{\ell=1}^L(n_\ell+1)$. La sortie affine ne crée pas de rupture et peut fusionner des morceaux; $R(F)\le P_L$ est correctement formulé.

Le compte de paramètres $(L-1)n^2+(L+2)n+1$ pour $L$ couches cachées uniformes de largeur $n$ plus sortie affine est correct. La distinction entre borne de régions, oscillations existentielles, approximation, optimisation et généralisation est maintenue et cohérente avec 02.02 et 02.04. L’exemple tente du chapitre 02.02 est utilisé comme borne inférieure existentielle avec $2^q$ morceaux, distincte du plafond $4^q$ pour largeur 3.

La formule de Montúfar (2014) est correctement transcrite sous $n_\ell\ge d$ et correctement qualifiée de borne inférieure sur le maximum. Pour $d=1$, elle devient $(\prod_{\ell=1}^{L-1}n_\ell)(n_L+1)$; l’exemple $(2,3)$ donne 8. Le texte précise qu’une projection affine scalaire après le dernier état caché peut fusionner des régions, ce qui distingue bien les architectures comptées.

L’énoncé cité de Telgarsky (2016) correspond au théorème 1.1 : cible ReLU à $2k^3+8$ couches, $3k^3+12$ nœuds, $4+d$ paramètres distincts, distance $L^1$ au moins $1/64$ sur $[0,1]^d$ aux concurrents du cadre semi-algébrique. La spécialisation ReLU $(t,\alpha,\beta)=(1,1,1)$ donne le budget $2^k$ nœuds. Le chapitre présente la conclusion comme existentielle et respecte la portée de la norme et du domaine.

Les 12 exercices/corrigés ont été recalculés; leurs résultats et précautions sont cohérents.

## Code, figure et sources

Le bloc NumPy complet a été exécuté sous `python3 -I`. Il passe; nombres observés : cellules après couches `[3, 7]`, 7 cellules finales sur $[-2,2]$, contre la borne produit 12. L’assertion d’affinité au milieu de chaque cellule passe.

La figure VIII n’emploie que des nœuds étiquetés entre crochets et des arcs simples `-->`; sa syntaxe est compatible avec le renderer `flowchart` du site. Les notices et PDF arXiv de Montúfar et Telgarsky ont répondu HTTP 200; les textes intégraux ont été consultés. Les paramètres et expressions cités ont été comparés directement aux théorèmes : la source Telgarsky mentionne aussi une classe de combinaisons d’arbres dans son union de concurrents, mais le chapitre explicite seulement le sous-cas des réseaux, qui découle du résultat et n’en élargit pas la portée.

Aucune correction requise. Je n’ai pas modifié le chapitre.
