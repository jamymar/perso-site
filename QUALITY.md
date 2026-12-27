# Contrôle qualité

Dernière vérification : 2026-12-27.

## Tests exécutés

| Vérification | Résultat observé | Portée / limite |
|---|---|---|
| `node --check app.js` | Réussi | Syntaxe JavaScript du client |
| `node --check calculators.js` | Réussi | Syntaxe du module de calculs |
| `node --check homework.js` | Réussi | Syntaxe du catalogue et du rendu des devoirs |
| `node --check course-renderer.js` | Réussi | Syntaxe du rendu natif des modules de cours |
| `npm test` | 30 tests passés, aucun échec | Calculs, catalogue, manifeste de cours, routes regroupées pour huit IDs, rendu natif, quiz, SVG animé et mouvement réduit, figures Mermaid, PDFs et devoirs |
| `python3 scripts/check_coverage.py` | Réussi | 423 chapitres, 16 matières, IDs uniques; quatre unités natives acceptées routent huit IDs |
| Contrôle des modules JSON et SVG | Réussi | Quatre modules natifs valides, figures locales présentes, routes uniques et les sept anciennes sources Markdown remplacées ont été retirées |
| [GitHub Actions `Quality checks`, commit `451bcec` (run 34)](https://github.com/jamymar/perso-site/actions/runs/52099402061) | Réussi | 30 tests Node et inventaire de couverture; les quatre unités natives routent huit IDs |
| Vérification HTTP après publication du commit `451bcec` | Réussi | [Site](https://jamymar.github.io/perso-site/), manifeste, module 02.07/02.08 et SVG répondent HTTP 200 |
| [GitHub Actions `Quality checks`, commit `ece517a` (run 33)](https://github.com/jamymar/perso-site/actions/runs/52096849543) | Réussi | 30 tests Node et inventaire de couverture; les trois leçons natives sont disponibles dans le manifeste |
| [GitHub Pages `pages build and deployment`, commit `ece517a`](https://github.com/jamymar/perso-site/actions/runs/52096848257) | Réussi | Déploiement; site, manifeste, module 02.02/02.06 et SVG répondent HTTP 200 |
| GitHub Actions `Quality checks`, commit `49f41ba` | Réussi | 29 tests Node et inventaire de couverture; exécution distante après intégration du pilote natif |
| GitHub Pages `pages-build-deployment`, run `52091695000` | Réussi | Build et déploiement; l’URL publiée répond HTTP 200 |
| GitHub Actions `Quality checks`, commit `dcf3fdd` | Réussi | Syntaxe JavaScript, 14 tests Node et couverture; exécution distante après intégration du chapitre 02.04 |
| [GitHub Actions `Quality checks`, commit `23448e2` (run 10)](https://github.com/jamymar/perso-site/actions/runs/52073555114) | Réussi | Syntaxe JavaScript, 15 tests Node et couverture; chapitre 02.05, devoir et six PDFs présents |
| [GitHub Actions `Quality checks`, commit `26d85ab` (run 14)](https://github.com/jamymar/perso-site/actions/runs/52075405137) | Réussi | Syntaxe JavaScript, 16 tests Node et couverture; chapitre 02.06, règle des ports, figure Mermaid et six PDFs présents |
| [GitHub Actions `Quality checks`, commit `56dcc9c` (run 16)](https://github.com/jamymar/perso-site/actions/runs/52077049034) | Réussi | Syntaxe JavaScript, 17 tests Node et couverture; chapitre 02.07 et ses deux rapports indépendants présents |
| [GitHub Actions `Quality checks`, commit `4260ecd` (run 18)](https://github.com/jamymar/perso-site/actions/runs/52078830551) | Réussi | Syntaxe JavaScript, 18 tests Node et couverture; chapitre 02.08 accepté après deux revues |
| [GitHub Actions `Quality checks`, commit `4cb9db4` (run 19)](https://github.com/jamymar/perso-site/actions/runs/52078901120) | Réussi | Syntaxe JavaScript, 18 tests Node et couverture après consignation du contrôle 02.08 |
| [GitHub Actions `Quality checks`, commit `5a7fe6c` (run 20)](https://github.com/jamymar/perso-site/actions/runs/52080270272) | Réussi | Syntaxe JavaScript, 19 tests Node et couverture; chapitre 02.09 et son rapport indépendant présents |
| [GitHub Actions `Quality checks`, commit `98fc620` (run 21)](https://github.com/jamymar/perso-site/actions/runs/52080554956) | Réussi | Syntaxe JavaScript, 20 tests Node et couverture; chapitre 02.11 et sa revue indépendante présents |
| [GitHub Actions `Quality checks`, commit `6c4fea2` (run 22)](https://github.com/jamymar/perso-site/actions/runs/52080638550) | Réussi | Syntaxe JavaScript, 20 tests Node et couverture après consignation de la revue 02.11 |
| [GitHub Actions `Quality checks`, commit `ba0969b` (run 23)](https://github.com/jamymar/perso-site/actions/runs/52080945763) | Réussi | Syntaxe JavaScript, 21 tests Node et couverture; chapitre 02.10 et sa revue indépendante présents |
| [GitHub Actions `Quality checks`, commit `1b053e1` (run 24)](https://github.com/jamymar/perso-site/actions/runs/52081027159) | Réussi | Syntaxe JavaScript, 21 tests Node et couverture après consignation du contrôle 02.10 |
| [GitHub Actions `Quality checks`, commit `afbaafd` (run 25)](https://github.com/jamymar/perso-site/actions/runs/52082632633) | Réussi | Syntaxe JavaScript, 22 tests Node et couverture; chapitre 02.12 et sa revue indépendante présents |
| [GitHub Actions `Quality checks`, commit `6f19e62` (run 26)](https://github.com/jamymar/perso-site/actions/runs/52082827841) | Réussi | Syntaxe JavaScript, 22 tests Node et couverture après correction des numéros d’exécution |
| [GitHub Actions `Quality checks`, commit `09ff81c` (run 27)](https://github.com/jamymar/perso-site/actions/runs/52083606953) | Réussi | Syntaxe JavaScript, 23 tests Node et couverture; chapitre 02.13 et sa revue indépendante présents |
| [GitHub Actions `Quality checks`, commit `3bca1e3` (run 29)](https://github.com/jamymar/perso-site/actions/runs/52084961898) | Réussi | Syntaxe JavaScript, 24 tests Node et couverture; devoir Régularisation et Dropout, PDFs et revue indépendante présents |
| `python3 content/devoirs/vit-industriel/verifier_calculs.py` | Toutes les assertions passées | Calculs du devoir et exemple miniature |
| `python3 content/devoirs/processus-stochastiques/verifier_calculs.py` | Toutes les assertions passées | Matrice de Markov, résultats analytiques et simulation Monte-Carlo seedée |
| `python3 content/devoirs/regularisation-dropout/verifier_calculs.py` | Toutes les assertions passées | Réductions, pénalités, MAP, moments dropout, mises à jour et arrêt anticipé |
| LaTeX DM Régularisation et Dropout `enonce.tex` / `corrige.tex` | pdfTeX/latexmk; 2 pages A4 et 3 pages A4 | Aucun débordement; textes et rendu visuel inspectés; énoncé sans solution |
| Revue indépendante DM Régularisation et Dropout | Acceptée | Barème, calculs, sources, compilation et séparation du corrigé vérifiés; rapport sous `reviews/` |
| LaTeX `enonce.tex` | Compilé avec pdfTeX/latexmk; 3 pages A4 | Recompilé après correction du lien arXiv |
| LaTeX `corrige.tex` | Compilé avec pdfTeX/latexmk; 5 pages A4 | Corrigé séparé; compilation contrôlée par l’auteur et revue |
| LaTeX DM Brownien `enonce.tex` et `corrige.tex` | PDFs compilés avec pdfTeX/latexmk; 2 pages A4 chacun | Sujet/corrigé séparés, logs sans avertissement de débordement, PDFs inspectés et revus |
| Revue indépendante Self-attention | Acceptée après corrections | NumPy exécuté; squelette PyTorch non exécuté et déclaré non autonome |
| Revue indépendante Calcul matriciel et tenseurs | Acceptée | Règles `matmul`, broadcasting, `einsum`, démonstrations, exercices, sources et bloc NumPy vérifiés |
| Revue indépendante Espaces vectoriels et transformations linéaires | Acceptée après correction | Sous-espaces, bases, noyau/image/rang, changement de base, six exercices, bloc NumPy et trois références vérifiés |
| Revue indépendante Normes vectorielles et matricielles | Acceptée après clarification | Axiomes, équivalence, bornitude des opérateurs, normes induites, Frobenius/spectrale, six exercices, bloc NumPy et quatre références vérifiés |
| Revue indépendante Valeurs propres et vecteurs propres | Acceptée après clarifications | Corps de diagonalisation, preuve spectrale, valeurs singulières rectangulaires, dynamique, six exercices, bloc NumPy et cinq références vérifiés |
| Revue indépendante Décomposition en valeurs singulières | Acceptée après ajout des preuves | Existence de la SVD, Eckart–Young en normes spectrale et Frobenius, dimensions, pseudo-inverse, six exercices, bloc NumPy et quatre références vérifiés |
| Deux revues indépendantes Matrices symétriques et semi-définies positives | Acceptées | Critères PSD/PD, formes, Cholesky, Gram/covariance, Hessienne, sept exercices, bloc NumPy et cinq références vérifiés par deux reviewers |
| Revue indépendante Calcul différentiel matriciel | Acceptée | Conventions gradient/Jacobienne, dérivées quadratique/Frobenius, chaîne, moindres carrés, six exercices, différences finies et deux références vérifiés |
| Deux revues indépendantes Jacobiennes et Hessiennes | Acceptées | Dimensions, Hessienne/Taylor, extrema, chaîne du second ordre, Gauss–Newton, conditionnement, sept exercices, code et quatre références vérifiés |
| Revue indépendante Dérivation automatique | Acceptée | JVP/VJP, accumulation d’adjoints, distinction AD/symbolique/différences finies, mini-moteurs, sept exercices et trois références vérifiés |
| Revue indépendante Probabilités multivariées | Acceptée | Lois et conditionnelles, covariance affine, dépendance, gaussiennes dégénérées, sept exercices, bloc NumPy et trois références vérifiés |
| Revue indépendante Distributions usuelles en machine learning | Acceptée | Paramétrisations, moments, lois usuelles, neuf exercices, bloc NumPy/SciPy et treize références vérifiés |
| Revue indépendante Espérance conditionnelle | Acceptée | Définition mesure-théorique, variances totales, projection L²/MMSE, neuf exercices, bloc NumPy et trois références vérifiés |
| Revue indépendante Estimation statistique | Acceptée | Hypothèses, biais, preuve de S², LLN/TCL, intervalles, bootstrap, neuf exercices, bloc NumPy/SciPy et huit références vérifiés |
| Revue indépendante Maximum de vraisemblance et MAP | Acceptée | MLE, frontières, vraisemblance, coefficients L1/L2, neuf exercices, bloc NumPy/SciPy et cinq références vérifiés |
| Revue indépendante Entropie et théorie de l’information | Acceptée | Supports, KL, information mutuelle, DPI, entropie différentielle, dix exercices, bloc SciPy et quatre références vérifiés |
| Revue indépendante Divergence de Kullback–Leibler | Acceptée | Mesures et supports, preuves, règle de chaîne, KL gaussienne, Jensen–Shannon, neuf exercices, bloc SciPy et trois références vérifiés |
| Revue indépendante Information mutuelle | Acceptée | MI conditionnelle, gaussienne, XOR, DPI, InfoNCE, neuf exercices, bloc NumPy/SciPy et trois références vérifiés |
| Revue indépendante Optimisation convexe et non convexe | Acceptée | Domaines, Jensen, critères différentiels, minima/selles, logistique, neuf exercices, bloc SciPy et trois références vérifiés |
| Revue indépendante Multiplicateurs de Lagrange | Acceptée | Signes, qualifications, KKT, Slater, dualité, neuf exercices, bloc SLSQP et deux références vérifiés |
| Revue indépendante Méthodes numériques | Acceptée | Flottants, conditionnement, résidu, racines, différences finies, Newton/gradient, neuf exercices, bloc et six références vérifiés |
| Revue indépendante Équations différentielles ordinaires | Acceptée | Picard–Lindelöf, ordres Euler/RK4, stabilité absolue et A-stabilité, rigidité, neuf exercices, bloc SciPy et deux références vérifiés |
| Revue indépendante Processus stochastiques et mouvement brownien | Acceptée | Filtrations, Markov, covariance, martingale, variation quadratique, dix exercices, bloc NumPy et cinq références vérifiés |
| Revue indépendante Introduction aux équations différentielles stochastiques | Acceptée après précision | Intégrale d’Itô prévisible, isométrie, formule d’Itô, ordres Euler–Maruyama, GBM/OU, dix exercices, code et trois références vérifiés |
| Revue indépendante Calcul numérique en précision finie | Acceptée | IEEE 754, arrondi, annulation, Kahan, FP16/BF16/FP32, loss scaling, softmax, dix exercices, code NumPy et neuf URL vérifiés |
| Revue indépendante Formalisation mathématique de l’apprentissage supervisé | Acceptée | Non-biais sous IID, ERM, Hoeffding, fuites, shift, OLS, dix exercices, bloc NumPy et quatre références vérifiés |
| Revue indépendante Réseaux multicouches | Acceptée après corrections | Profondeur/régions ReLU, rétropropagation, second moment, Xavier/He, 12 exercices, bloc NumPy et cinq références vérifiés |
| Revue indépendante Fonctions d’activation modernes | Acceptée après corrections | Activations, dérivées, hypothèses SELU, CDF GELU stable, overflow ±1000, figure, 12 exercices, bloc NumPy et neuf références vérifiés |
| Revue indépendante Théorèmes d’approximation universelle | Acceptée après correction | Cybenko/Leshno, preuve constructive ReLU, quantificateurs, largeurs, nuance Lu, 12 exercices, bloc NumPy et limites d’accès aux textes éditeur documentés |
| Revue indépendante Produit tensoriel et conventions d’indices | Acceptée après corrections | Kronecker, aplatissement C/F, identité de produit mixte, corrigés, bloc NumPy et trois références vérifiés |
| Revue indépendante DM ViT | Acceptée | Barème /20, calculs, séparation sujet/corrigé, compilation et planches vérifiés |
| Revue indépendante DM processus stochastiques | Acceptée | Matrices, calculs Brownien, variation quadratique, simulation, deux PDFs A4 et séparation sujet/corrigé vérifiés |
| Revue indépendante de la bibliothèque de devoirs | Acceptée | Affichage conditionné aux quatre HEAD, liens testés, 404/rejet isolés et état vide couverts par tests comportementaux |
| Parcours Chromium desktop | Réussi après correction | Bureau, chapitre Self-attention et outils visibles; équations MathJax, sommaire et pas-à-pas de l’attention vérifiés |
| Disponibilité HTTP des sources | 12 liens retenus répondent 200 au HEAD le 2026-12-27 | Pas une validation du contenu complet ni une garantie future |
| Test HTTP local | `/`, CSS, modules JS, catalogue, cours et PDFs répondent 200 sur un serveur Python local | Vérification de service statique; ne couvre pas toutes les interactions ni les navigateurs |

## Vérifications de contenu

- Catalogue : 16 matières, 423 chapitres, IDs uniques. Quarante chapitres sont disponibles et acceptés après revue indépendante : 32 sources historiques en Markdown et huit IDs servis par quatre modules natifs regroupés.
- Chapitre Espaces vectoriels : définitions, démonstration du théorème du rang, exemples, six corrigés et changement de base vérifiés; la revue a exécuté le bloc NumPy et contrôlé les trois liens.
- Chapitre Normes : exemples, inégalités, six corrigés et bloc NumPy vérifiés; la revue a accepté la clarification sur les opérateurs bornés et contrôlé les quatre références.
- Chapitre Valeurs propres : corrections de rigueur intégrées sur corps, preuve spectrale et valeurs singulières rectangulaires; calculs et six exercices revus; bloc NumPy et cinq liens contrôlés.
- Chapitre SVD : preuves ajoutées pour l’existence et l’optimalité, et vérifiées indépendamment; code NumPy, calculs manuels, six exercices et quatre références validés.
- Chapitre matrices PSD : deux reviewers ont vérifié les calculs, critères, sept corrigés, factorisation singulière et bloc NumPy; les cinq références répondent HTTP 200.
- Chapitre calcul différentiel : conventions, dérivations, six exercices, différences finies et deux références vérifiés par la revue indépendante.
- Chapitre Jacobiennes/Hessiennes : deux reviewers ont accepté la chaîne d’ordre deux et Gauss–Newton; les sept exercices, le bloc NumPy et quatre liens ont été contrôlés.
- Chapitre Dérivation automatique : la revue a exécuté le mini-mode avant/arrière et le contrôle fini-différentiel; dimensions, accumulation sur DAG, sept corrigés et trois liens vérifiés.
- Chapitre Probabilités multivariées : la revue a recalculé les exemples et sept corrigés, exécuté le bloc NumPy, puis contrôlé les trois liens.
- Chapitre Distributions usuelles : la revue a confirmé les paramétrisations taux/échelle, moments, exemples, neuf corrigés, code NumPy/SciPy et accès aux treize références.
- Chapitre Espérance conditionnelle : la revue a vérifié la définition presque sûre, les décompositions totales, la projection L², neuf corrigés, le code et trois liens.
- Chapitre Estimation statistique : la revue a vérifié les hypothèses, la preuve de variance corrigée, les intervalles, les limites du bootstrap, neuf corrigés, le code et huit liens.
- Chapitre Maximum de vraisemblance et MAP : la revue a vérifié les cas limites, pertes, coefficients de priors, neuf corrigés, le bloc et cinq liens.
- Chapitre Entropie : la revue a vérifié supports, preuves KL/DPI, unités, dix corrigés, bloc SciPy et quatre liens.
- Chapitre Divergence KL : la revue a vérifié l’absolue continuité, Gibbs, chaîne, formule gaussienne, support, neuf corrigés et trois liens.
- Chapitre Information mutuelle : la revue a vérifié les cas singuliers, la gaussienne, XOR, les DPI, InfoNCE et neuf corrigés; l’indépendance des négatifs est explicitée.
- Chapitre Optimisation convexe : la revue a vérifié les hypothèses de domaine, Jensen, gradients/Hessiennes, l’exemple logistique et le point selle factorisé.
- Chapitre Multiplicateurs de Lagrange : la revue a vérifié les signes KKT, les qualifications, Slater, la dualité faible/forte, les exemples et le code SLSQP.
- Chapitre Méthodes numériques : la revue a confirmé les distinctions numériques, bornes résidu-erreur, hypothèses de racine/convergence et neuf corrigés; code et six liens vérifiés.
- Chapitre Équations différentielles ordinaires : la revue a confirmé les hypothèses, ordres, stabilité absolue, neuf corrigés et code; deux références vérifiées.
- Chapitre Processus stochastiques et mouvement brownien : la revue a vérifié la covariance et la variation quadratique, les dix corrigés, le code et cinq sources accessibles.
- Introduction aux EDS : la revue a demandé et vérifié la précision de prévisibilité pour l’intégrale d’Itô; GBM/OU, ordres, exercices, code et trois liens sont acceptés.
- Précision finie : représentations, bornes du modèle relatif, sommes et formats sont vérifiés; dix corrigés, bloc complet NumPy et neuf URL acceptés.
- Apprentissage supervisé : la revue confirme les hypothèses IID, le non-biais pour un paramètre fixé, Hoeffding sur données indépendantes, les dix corrigés, OLS, le code et quatre sources.
- Réseaux multicouches : la revue a corrigé la distinction variance/second moment, le comptage des couches profondes et somme/moyenne du gradient de biais; douze corrigés, différence finie, figure et cinq URL acceptés.
- Fonctions d’activation : la revue a corrigé le rendu Mermaid, l’overflow ELU/SELU et l’annulation de la CDF GELU; dérivées, SELU sous hypothèses, douze corrigés, gradients, neuf références et tests extrêmes acceptés.
- Approximation universelle : l’interpolation ReLU et la borne uniforme sont recalculées; la revue a resserré l’énoncé L¹ de Lu et confirme les hypothèses, les 12 exercices et le bloc. Les sources primaires éditeur indisponibles restent signalées.
- Expressivité et profondeur : preuve de la borne produit, comptage des cellules, résultats Montúfar/Telgarsky avec budgets et hypothèses, paramètres, 12 corrigés, figure, code NumPy et sources vérifiés; revue acceptée.
- Graphe de calcul et rétropropagation : dérivées locales par port, double occurrence de `u·u`, preuve par chemins, dimensions des VJP, fan-out et diffusion, coût/mémoire, batch, 12 corrigés, bloc NumPy/différences finies et 11 arêtes Mermaid vérifiés; revue acceptée après corrections.
- Unité native 02.07/02.08 : le module relie la chaîne de Jacobiennes à He/Xavier et aux gradients qui s’atténuent ou explosent. La revue indépendante a demandé de distinguer les activations entrantes des sorties de la couche; après correction, elle a accepté les calculs pour `W ∈ R^(400×100)`, les hypothèses backward, le quiz et le SVG accessible.
- Fonctions de coût : hypothèses MSE/MAE/Huber, gradients BCE/CE depuis logits, optima pondérés et calibration, label smoothing, log-sum-exp, masques/réductions API 2.16, 12 corrigés, bloc NumPy/différences finies et six arêtes Mermaid vérifiés; revue indépendante acceptée après clarification du dénominateur des targets probabilistes.
- BatchNorm, LayerNorm et RMSNorm : axes, train/inférence, variance BN biaisée/non biaisée, dérivées des trois Jacobiennes, invariances, axes Transformer, epsilon, cas `m=1`, 12 corrigés, code/différences finies (erreurs max `1.82e-10`), six arêtes et quatre sources/PDF vérifiés; revue indépendante acceptée après précision sur BatchNorm1d avec axe temporel.
- Réseaux résiduels : dimensions/projections, Jacobien $I+J_F$, bornes singulières sous hypothèse, post/pré-activation, initialisation et coût, 12 exercices, différences finies, six arêtes et quatre sources/PDF vérifiés; revue indépendante acceptée.
- Régularisation et Dropout : facteurs de pénalisation, MAP sous hypothèses, AdamW, moments du dropout, stochastic depth, MC dropout, validation/augmentation, 12 corrigés, simulations seedées, différences finies, dix arêtes Mermaid et 14 URL vérifiés; revue indépendante acceptée après correction d’un exercice de sélection/validation.
- Biais inductifs : biais-variance sous hypothèses, actions de groupes, CNN/ensembles/graphes/attention, limites de bord et de masque, encodages relatifs/RoPE, MPNN/1-WL qualifié, 12 corrigés, code NumPy, figure et neuf sources primaires vérifiés; revue acceptée après précisions bibliographiques.
- Capacité et complexité 02.14 : module JSON intégré au lecteur, question guidée, SVG original animé avec réduction du mouvement, borne de Hoeffding et sur-risque ERM recalculés, quiz/rendu vérifiés. La revue indépendante finale accepte le module après clarification du minimum d’erreur empirique et confirmation du calcul; rapport sous `reviews/capacite-complexite-site-natif-revue-independante-finale.md`.
- Chapitre de mathématiques : tous les exemples numériques et corrigés ont été recalculés; la revue a exécuté le bloc NumPy, contrôlé les quatre références et accepté le périmètre indiqué.
- Chapitre de produit tensoriel : exemples et corrigés vérifiés; revue indépendante a exécuté le bloc NumPy et vérifié les trois références. Les prérequis éditoriaux ont ensuite été alignés sur le contenu réellement supposé.
- DM ViT : hypothèses numériques et résultats recalculés indépendamment; mesures de performance présentées comme simulées.
- DM processus stochastiques : résultats analytiques et Monte-Carlo reproduits; deux PDFs de deux pages, rendus contrôlés; aucun corrigé n’apparaît dans le sujet.
- DM Fondements du deep learning : gradients des poids et biais contrôlés, décimale ambiguë corrigée, dimensions matricielles explicitées; vérificateur exécuté, deux PDFs de deux pages compilés et inspectés, revue acceptée.
- Quarante chapitres sont disponibles après revue indépendante. Quatre DM sont livrés avec leurs sujets, leurs corrigés et huit PDFs.

## Limites non vérifiées

- Le test Chromium headless n’a pas abouti : le premier lancement a rencontré un profil par défaut en lecture seule et des erreurs TLS; un nouvel essai avec un profil inscriptible a expiré après 25 secondes. L’inspection manuelle desktop a vérifié le bureau, Self-attention, MathJax, le sommaire et un outil, mais pas les vingt-cinq chapitres de mathématiques intégrés ensuite ni les chapitres 02.01 à 02.09 et 02.11. Leur code, leurs fichiers, leurs calculs et leurs revues ont été vérifiés; leur rendu navigateur, les autres tailles d’écran et les parcours restants restent à vérifier.
- Le rendu typographique des équations dépend du chargement optionnel de MathJax à l’ouverture d’un chapitre; la source LaTeX reste visible si le CDN est inaccessible.
- Les graphes Mermaid du contenu sont rendus par un petit convertisseur interne adapté au flux du chapitre; les syntaxes Mermaid plus complexes doivent rester en bloc de code.
- IndexedDB n’est pas utilisé; la progression repose sur `localStorage` et un export JSON manuel.
- La page publiée est accessible et le déploiement GitHub Pages est réussi. Son rendu visuel n’a pas été inspecté dans un navigateur pendant cette vérification; l’URL et les ressources du pilote répondent HTTP 200.
