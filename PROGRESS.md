# État du projet

Dernière mise à jour : 2026-12-27.

## Réalisé dans cette version

- Application statique Méridien, servie sans backend ni API payante : bureau, index des matières, pages matières, lecteur de cours, recherche, mode sombre, mode lecture et navigation responsive.
- État local réel : chapitre commencé/étudié, notions du glossaire maîtrisées ou à revoir, rappels espacés, annotations, favoris, tâches d’étude, cahier d’erreurs, diagnostic facultatif, import/export JSON.
- Outils calculés : dimensionnement ViT, nombre de paramètres d’une couche dense, mémoire d’entraînement sous hypothèses explicites, dimensions d’un MLP et visualisation pas à pas d’un masque causal.
- Programme de 16 matières et 423 chapitres indexé dans `content/catalog.json` et `COVERAGE.csv`.
- Trois leçons natives sont intégrées et acceptées après revue indépendante : 02.01 + 02.14, 02.02 + 02.06 et 02.09 + 02.12. Elles relient les notions autour d’une question, avec exemples recalculés, quiz et SVG originaux accessibles; le premier module anime son flux avec `prefers-reduced-motion`, et le deuxième schématise l’addition des branches. Les cinq anciennes sources Markdown correspondantes ont été retirées; l’application route les six IDs vers les trois modules. La carte pédagogique prévoit environ 24 unités pour les 39 chapitres historiques.
- Chapitre de référence Self-attention causale rédigé, vérifié par calcul et accepté après revue scientifique indépendante. Son périmètre est celui de l’attention causale; il ne constitue pas encore une reconstruction exhaustive de tout le décodeur Transformer.
- Chapitre Espaces vectoriels et transformations linéaires rédigé, définitions, preuves, exercices et bloc NumPy vérifiés et accepté après revue indépendante. Le périmètre est celui des espaces réels de dimension finie et des applications linéaires.
- Chapitre Calcul matriciel et tenseurs (formes, produit matriciel, broadcasting, contractions et `einsum`) rédigé, exemples/corrigés recalculés, bloc NumPy exécuté et accepté après revue indépendante. Le périmètre ne couvre pas toute l’algèbre tensorielle avancée.
- Chapitre Produit tensoriel et conventions d’indices rédigé, preuves, formes et corrigés vérifiés, bloc NumPy exécuté et accepté après revue indépendante. Le périmètre couvre espaces de dimension finie, Kronecker et conventions d’axes.
- Chapitre Normes vectorielles et matricielles rédigé, exemples, inégalités, corrigés et bloc NumPy vérifiés et accepté après revue indépendante. Le périmètre porte sur les espaces réels de dimension finie et les opérateurs matriciels denses.
- Chapitre Valeurs propres et vecteurs propres rédigé, diagonalisation, théorème spectral, valeurs singulières, dynamique, exemples et exercices vérifiés et acceptés après revue indépendante.
- Chapitre Décomposition en valeurs singulières rédigé, preuves d’existence et d’Eckart–Young, SVD complète/réduite/compacte, pseudo-inverse, calculs et exercices vérifiés et acceptés après revue indépendante.
- Chapitre Matrices symétriques et semi-définies positives rédigé, critères spectraux et mineurs, Cholesky, Gram/covariance, calculs et exercices vérifiés et accepté après deux revues indépendantes.
- Chapitre Calcul différentiel matriciel rédigé, différentielle, Jacobienne, gradient colonne, règle de chaîne, traces/Frobenius, moindres carrés et différences finies vérifiés après revue indépendante.
- Chapitre Jacobiennes et Hessiennes rédigé, Taylor d’ordre deux, conditions sur les points stationnaires, chaîne du second ordre, Gauss–Newton, calculs et exercices vérifiés après deux revues indépendantes.
- Chapitre Dérivation automatique rédigé, graphe de calcul, JVP/VJP, accumulation d’adjoints, modes avant/arrière, mini-moteurs et différences finies vérifiés après revue indépendante.
- Chapitre Probabilités multivariées rédigé; lois jointes, moments, transformations affines, indépendance, gaussiennes régulières et singulières, conditionnelles, covariance d’échantillon, sept corrigés et bloc NumPy vérifiés après revue indépendante.
- Chapitre Distributions usuelles en machine learning rédigé; treize lois discrètes et continues, paramétrisations, moments, démonstrations, neuf corrigés et bloc NumPy/SciPy vérifiés après revue indépendante.
- Chapitre Espérance conditionnelle rédigé; définition par tribu, cas discrets et continus, propriété de la tour, variance/covariance totales, projection L², MMSE, neuf corrigés et bloc NumPy vérifiés après revue indépendante.
- Chapitre Estimation statistique rédigé; biais, EQM, moyenne et variance corrigée, LLN/TCL, intervalles z/t/Wald, bootstrap, neuf corrigés et bloc NumPy/SciPy vérifiés après revue indépendante.
- Chapitre Maximum de vraisemblance et MAP rédigé; MLE Bernoulli/Poisson/normal, pertes probabilistes, cas limites, pénalités L1/L2 dérivées des priors, neuf corrigés et bloc NumPy/SciPy vérifiés après revue indépendante.
- Chapitre Entropie et théorie de l’information rédigé; unités, entropie conditionnelle, cross-entropie, KL, information mutuelle, traitement des données, entropie différentielle, dix corrigés et bloc SciPy vérifiés après revue indépendante.
- Chapitre Divergence de Kullback–Leibler rédigé; définition mesure-théorique, supports, preuves, règle de chaîne, lois gaussiennes, orientations, Jensen–Shannon, neuf corrigés et bloc SciPy vérifiés après revue indépendante.
- Chapitre Information mutuelle rédigé; définition par KL, cas conditionnel, chaînes, gaussienne, XOR, traitement des données, InfoNCE avec protocole explicite, neuf corrigés et bloc NumPy/SciPy vérifiés après revue indépendante.
- Chapitre Optimisation convexe et non convexe rédigé; Jensen, critères par dérivées, forte convexité, minima/selles, logistique, factorisation, neuf corrigés et bloc NumPy/SciPy vérifiés après revue indépendante.
- Chapitre Multiplicateurs de Lagrange rédigé; égalités, KKT, LICQ, Slater, dualité, SVM, neuf corrigés et optimisations SciPy vérifiés après revue indépendante.
- Chapitre Méthodes numériques rédigé; flottants, conditionnement, résidus, dichotomie, Newton, différences finies, optimisation numérique, neuf corrigés et bloc SciPy vérifiés après revue indépendante.
- Chapitre Équations différentielles ordinaires rédigé; problème de Cauchy, existence/unicité locale, Euler, RK4, stabilité absolue, rigidité, neuf exercices et bloc NumPy/SciPy acceptés après revue indépendante.
- Chapitre Processus stochastiques et mouvement brownien rédigé; filtrations, chaînes de Markov, Brownien standard, covariance, diffusivité, martingale, variation quadratique, dix exercices et bloc NumPy acceptés après revue indépendante.
- Introduction aux équations différentielles stochastiques rédigée; intégrale d’Itô, isométrie, formule d’Itô, hypothèses d’existence-unicité, Euler–Maruyama, GBM, OU, dix exercices et code vérifiés après revue indépendante.
- Calcul numérique en précision finie rédigé; IEEE 754, epsilon/ULP, annulation, Kahan, accumulation, formats bas-précision, loss scaling, softmax stable, tolérances, dix exercices et bloc NumPy acceptés après revue indépendante.
- Formalisation mathématique de l’apprentissage supervisé rédigée; risques empirique/populationnel, non-biais pour paramètre fixé, ERM, fuites, Hoeffding, shift, OLS, dix exercices et code NumPy acceptés après revue indépendante.
- Réseaux multicouches rédigé; dimensions, composition affine, expressivité de profondeur par fonction tente, rétropropagation une/deux couches, Xavier/He, gradients et saturation, douze exercices et bloc NumPy acceptés après revue indépendante.
- Fonctions d’activation modernes rédigées; ReLU, PReLU, ELU/SELU, softplus, sigmoid/tanh, GELU, SiLU/Swish, dérivées, stabilité numérique, douze exercices et code acceptés après revue indépendante.
- Théorèmes d’approximation universelle rédigés; Cybenko/Leshno sous hypothèses, preuve constructive ReLU en dimension 1, module de continuité, bornes de largeur, 12 exercices et code acceptés après revue indépendante.
- Expressivité et profondeur des réseaux rédigé; borne produit démontrée par récurrence, distinction cellules/régions, comptage des paramètres, résultats Montúfar et Telgarsky sous hypothèses, 12 exercices corrigés et bloc NumPy exécuté; revue indépendante acceptée.
- Graphe de calcul et rétropropagation rédigé; règle de chaîne sur ports d’argument répétés, preuve par chemins sur DAG, fan-out, VJP, gradients batch, 12 exercices, code NumPy/différences finies et figure à 11 arêtes vérifiés; revue indépendante acceptée.
- Initialisation Xavier et He rédigée; dérivation exacte de la variance de préactivation sous hypothèses, second moment ReLU distinct de sa variance, formules Xavier/He/Leaky-PReLU, cas backward, convolution et résidus, 12 exercices, Monte Carlo seedé, six arêtes Mermaid et deux revues indépendantes acceptées après clarification.
- Vanishing et Exploding Gradients rédigé; produit de Jacobiennes, bornes singulières, moments forward/backward sous hypothèses, saturation et ReLU inactives, résidus, normalisation et clipping, diagnostics, 12 exercices corrigés et NumPy/différences finies; deux revues indépendantes acceptées après précision sur la compensation possible par les poids affines.
- Fonctions de coût rédigé; risque et réduction, MSE/MAE/Huber, BCE/CE depuis logits, pondérations et calibration, label smoothing, log-sum-exp, masques et conventions PyTorch 2.16; 12 exercices corrigés, NumPy/différences finies et figure; revue indépendante acceptée après précision sur le dénominateur des targets probabilistes.
- BatchNorm, LayerNorm et RMSNorm rédigé; axes et statistiques train/inférence, gradients analytiques, invariances et epsilon, effets de petits lots, placements MLP/CNN/Transformer, 12 exercices et NumPy/différences finies; revue indépendante acceptée après précision des formes BatchNorm1d/2d pour le cas $m=1$.
- Réseaux résiduels rédigé; addition identité/projection, dimensions et bottlenecks, $J=I+J_F$, cancellation et bornes singulières, pré/post-activation, initialisation, coût, 12 exercices et NumPy/différences finies; revue indépendante acceptée.
- Régularisation et Dropout rédigé; échelles L1/L2 et interprétation MAP conditionnelle, différence AdamW, moments du dropout inversé, MC dropout nuancé, stochastic depth, validation et augmentation; 12 exercices, NumPy seedé, différences finies, 10 arêtes Mermaid, 14 URL et revue indépendante acceptés.
- Biais inductifs rédigé; biais statistique vs inductif, décomposition biais-variance, invariance/équivariance sous actions explicites, CNN/attention/graphes, encodages relatifs/RoPE, limite 1-WL qualifiée, transfert; 12 exercices, NumPy et six sources primaires vérifiés; revue acceptée après ajout des références Shaw/Su/Xu.
- DM de référence Vision Transformer : sujets et corrigés LaTeX séparés, PDFs compilés, calculs vérifiés par script et revue indépendante acceptée.
- DM Chaînes de Markov et diffusion brownienne : énoncé et corrigé LaTeX séparés, deux PDFs A4 compilés (2 pages chacun), Monte-Carlo vérifié, rendu inspecté et revue indépendante acceptée.
- DM Fondements du deep learning : propagation/rétropropagation, activations, interpolation ReLU et portée des théorèmes; sujet/corrigé LaTeX compilés séparément en deux PDFs A4 de deux pages, calculs et rendu vérifiés, revue indépendante acceptée.
- DM Régularisation et Dropout : échelle des pénalités L1/L2 et interprétation MAP, dropout inversé, SGD/AdamW, arrêt anticipé, fuites et augmentation; sources LaTeX séparées, énoncé de deux pages et corrigé de trois pages compilés, calculs seedés et rendu inspectés, revue indépendante acceptée.
- Brief conservé dans `docs/brief-plateforme.md`; sources institutionnelles consultées au niveau de la disponibilité HTTP et distinguées de leur contenu scientifique.

## Vérifications faites

- `node --check app.js` et `node --check calculators.js`.
- `npm test` : tests unitaires des calculs et tests de cohérence catalogue/contenus.
- `python3 scripts/check_coverage.py` : nombre de lignes, unicité des IDs et statuts.
- `python3 content/devoirs/vit-industriel/verifier_calculs.py` : assertions numériques du DM.
- Compilation LaTeX de l’énoncé et du corrigé; tailles A4, pagination et extraction du texte contrôlées. L’énoncé a été recompilé après remplacement du lien arXiv.
- Revue scientifique indépendante de Self-attention causale et revue indépendante du DM; rapports sous `reviews/`.
- Revue scientifique indépendante d’Espaces vectoriels et transformations linéaires; calculs, théorème du rang, changement de base, exercices et code vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Calcul matriciel et tenseurs; exemples recodés, exercice et références vérifiés, rapport sous `reviews/`.
- Revue scientifique indépendante de Produit tensoriel et conventions d’indices; formes, calculs, bloc NumPy et sources vérifiés, rapport sous `reviews/`.
- Revue scientifique indépendante de Normes vectorielles et matricielles; axiomes, équivalence, normes induites, Frobenius/spectrale, calculs et code vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Valeurs propres et vecteurs propres; preuve spectrale, multiplicités, diagonalisation, valeurs singulières, code, exercices et références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Décomposition en valeurs singulières; preuves, dimensions, pseudo-inverse, Eckart–Young, calculs, bloc NumPy et sources vérifiés; rapport sous `reviews/`.
- Deux revues scientifiques indépendantes de Matrices symétriques et semi-définies positives; critères PSD/PD, Cholesky singulier, Gram/covariance, Hessienne, calculs, exercices, code et références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Calcul différentiel matriciel; conventions, dérivations, six exercices, différences finies et références vérifiés; rapport sous `reviews/`.
- Deux revues scientifiques indépendantes de Jacobiennes et Hessiennes; chaîne au second ordre, Gauss–Newton, Hessiennes, conditionnement, code, sept exercices et sources vérifiés; rapports sous `reviews/`.
- Revue scientifique indépendante de Dérivation automatique; JVP/VJP, accumulation DAG, mini-moteurs, sept exercices, contrôle fini-différentiel et références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Probabilités multivariées; hypothèses, dimensions, calculs, sept corrigés, bloc NumPy et trois références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Distributions usuelles en machine learning; formules, paramétrisations, calculs, neuf corrigés, bloc NumPy/SciPy et treize références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante d’Espérance conditionnelle; définition presque sûre, identités totales, projection L², neuf corrigés, bloc NumPy et trois références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante d’Estimation statistique; hypothèses IID, preuve de S², LLN/TCL, intervalles, bootstrap, neuf corrigés, code et huit références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Maximum de vraisemblance et MAP; cas limites, normalisations, dérivations MLE, coefficients L1/L2, neuf corrigés, code et cinq références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante d’Entropie et théorie de l’information; supports, KL, DPI, unités, dix corrigés, bloc SciPy et quatre références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Divergence KL; support, Gibbs, chaîne, formule gaussienne, orientations, Jensen–Shannon, neuf corrigés, bloc et trois références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante d’Information mutuelle; MI conditionnelle, cas singuliers, deux chaînes DPI, InfoNCE, neuf corrigés, code et trois références vérifiés; précision sur l’indépendance des négatifs intégrée.
- Revue scientifique indépendante d’Optimisation convexe et non convexe; domaines, critères d’optimalité, Hessiennes, neuf corrigés, bloc SciPy et trois références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Multiplicateurs de Lagrange; signes KKT, LICQ/Slater, dualité, exemples, neuf corrigés, bloc SLSQP et deux références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Méthodes numériques; erreurs/conditionnement/stabilité, bornes, hypothèses de convergence, neuf corrigés, code et six références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante d’Équations différentielles ordinaires; hypothèses de Picard–Lindelöf, ordres Euler/RK4, stabilité, pas adaptatif, rigidité, neuf corrigés, bloc SciPy et deux références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante de Processus stochastiques et mouvement brownien; définitions, covariance, martingale, variation quadratique, dix corrigés, code NumPy et cinq références vérifiés; rapport sous `reviews/`.
- Revue scientifique indépendante d’Introduction aux équations différentielles stochastiques; intégrale d’Itô, prévisibilité, isométrie, formule d’Itô, ordres fort/faible, GBM/OU, dix corrigés, code NumPy et trois références vérifiés; la précision demandée sur la classe d’intégrandes a été intégrée.
- Revue du catalogue dynamique des devoirs; les quatre fichiers requis, les chemins de liens, les réponses HTTP et le cas vide sont vérifiés par tests comportementaux.
- Revue scientifique indépendante de Calcul numérique en précision finie; IEEE 754, ULP, annulation, sommes, formats, softmax, dix corrigés, bloc NumPy et neuf URL vérifiés; aucun changement scientifique demandé.
- Revue scientifique indépendante de Formalisation mathématique de l’apprentissage supervisé; IID, non-biais, distinction modèle fixé/appris, Hoeffding, fuites/shift, OLS, dix corrigés, code NumPy et quatre URL vérifiés.
- Revue scientifique indépendante de Réseaux multicouches; notation des profondeurs, preuve des régions ReLU, second moment pour l’initialisation, gradients de biais par lot, douze corrigés, code NumPy et cinq références vérifiés après corrections.
- Revue scientifique indépendante de Fonctions d’activation modernes; dérivées, conditions SELU, CDF stable de GELU, stabilité aux grandes amplitudes, figure, douze corrigés, code et neuf URL vérifiés après corrections.
- Revue scientifique indépendante des Théorèmes d’approximation universelle; quantificateurs, preuve ReLU, théorèmes de largeur et nuances de Lu, 12 corrigés, code, sources et limites d’accès documentés.
- Requête HTTP HEAD de 12 sources institutionnelles et publications retenues le 2026-12-27; réponse 200. Cela vérifie l’accès aux URL, pas l’examen du contenu pédagogique complet.

## Reste à faire

- Rédiger et vérifier 383 chapitres supplémentaires; migrer 34 pages historiques `.md` vers les unités natives proposées.
- Produire d’autres TD, séries d’exercices et corrigés associés aux chapitres, au-delà des exercices de Self-attention et des quatre DM déjà livrés.
- Produire la reconstruction complète d’un Transformer decoder-only et le chapitre complet ViT demandé dans le brief.
- Cartographier systématiquement les prérequis, dépendances, compétences, références et tests dans le graphe du cursus.
- Produire davantage de PDFs de chapitres et de devoirs; quatre DM complets sont actuellement livrés avec leurs huit PDFs compilés.
- Étendre la recherche de titres à un index de plein texte structuré pour tous les cours, les équations, définitions et exercices.
- Ajouter les visualisations demandées par matière et vérifier leur affichage clavier/lecteur d’écran.
- Terminer l’inspection responsive sur mobile et d’autres tailles; le bureau, Self-attention, MathJax, le sommaire et le pas-à-pas de l’attention ont été vérifiés dans Chromium desktop. Les vingt-cinq chapitres de mathématiques et les chapitres 02.01 à 02.13 intégrés ensuite n’ont pas encore été inspectés dans le navigateur.
- Inspecter visuellement le rendu publié et les tailles mobiles; le déploiement GitHub Pages est actif et la page publiée répond HTTP 200.

Le programme complet est prévu, mais seuls les éléments listés comme rédigés/vérifiés dans `COVERAGE.csv` peuvent être considérés comme disponibles.
