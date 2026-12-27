# État du projet

Dernière mise à jour : 2026-12-27.

## Réalisé dans cette version

- Application statique Méridien, servie sans backend ni API payante : bureau, index des matières, pages matières, lecteur de cours, recherche, mode sombre, mode lecture et navigation responsive.
- État local réel : chapitre commencé/étudié, notions du glossaire maîtrisées ou à revoir, rappels espacés, annotations, favoris, tâches d’étude, cahier d’erreurs, diagnostic facultatif, import/export JSON.
- Outils calculés : dimensionnement ViT, nombre de paramètres d’une couche dense, mémoire d’entraînement sous hypothèses explicites, dimensions d’un MLP et visualisation pas à pas d’un masque causal.
- Programme de 16 matières et 423 chapitres indexé dans `content/catalog.json` et `COVERAGE.csv`.
- Douze leçons natives regroupent 25 IDs et ont toutes été acceptées après revue indépendante; les 15 anciennes pages `.md` remplacées ont été retirées. Quinze cours historiques restent servis en Markdown et sont clairement marqués dans `COVERAGE.csv`.
- 01.01 — transformations et espaces : noyau, image et rang-nullité sont reliés par un même exemple de transformation linéaire et une figure SVG originale.
- 01.02 + 01.03 — formes, axes et tenseurs : une seule leçon relie shape, contraction, produit extérieur et produit de Kronecker à des exemples calculés.
- 01.04 + 01.05 + 01.06 — action d’une matrice : normes, directions propres, valeurs singulières et SVD servent à expliquer ce qu’une matrice étire et conserve.
- 01.08 + 01.09 — variations et courbure : différentielle, Jacobienne et Hessienne sont introduites avec une approximation locale et un exemple de courbure.
- 01.11 + 01.13 — information conditionnelle : les moments et la moyenne conditionnelle aboutissent à une prédiction et à la décomposition de variance totale.
- 01.14 + 01.15 — estimation et choix du modèle : le même exemple Bernoulli relie vraisemblance, MLE et effet d’un a priori MAP.
- 01.19 + 01.20 — optimisation avec contraintes : la leçon distingue candidat stationnaire, optimum global et conditions KKT, avec conventions de signe explicites.
- 02.01 + 02.14 — erreur observée et risque futur; 02.02 + 02.06 — calcul avant et retour du gradient; 02.07 + 02.08 — échelles des signaux en profondeur; 02.09 + 02.12 — choix de l’objectif et régularisation.
- 02.03 + 02.04 + 02.05 — non-linéarité, approximation universelle et profondeur : ReLU, portée des théorèmes et capacité expressive sont regroupées sous une question commune.
- Chapitre de référence Self-attention causale rédigé, vérifié par calcul et accepté après revue scientifique indépendante. Son périmètre est celui de l’attention causale; il ne constitue pas encore une reconstruction exhaustive de tout le décodeur Transformer.
- Chapitre Matrices symétriques et semi-définies positives rédigé, critères spectraux et mineurs, Cholesky, Gram/covariance, calculs et exercices vérifiés et accepté après deux revues indépendantes.
- Chapitre Dérivation automatique rédigé, graphe de calcul, JVP/VJP, accumulation d’adjoints, modes avant/arrière, mini-moteurs et différences finies vérifiés après revue indépendante.
- Chapitre Distributions usuelles en machine learning rédigé; treize lois discrètes et continues, paramétrisations, moments, démonstrations, neuf corrigés et bloc NumPy/SciPy vérifiés après revue indépendante.
- Chapitre Entropie et théorie de l’information rédigé; unités, entropie conditionnelle, cross-entropie, KL, information mutuelle, traitement des données, entropie différentielle, dix corrigés et bloc SciPy vérifiés après revue indépendante.
- Chapitre Divergence de Kullback–Leibler rédigé; définition mesure-théorique, supports, preuves, règle de chaîne, lois gaussiennes, orientations, Jensen–Shannon, neuf corrigés et bloc SciPy vérifiés après revue indépendante.
- Chapitre Information mutuelle rédigé; définition par KL, cas conditionnel, chaînes, gaussienne, XOR, traitement des données, InfoNCE avec protocole explicite, neuf corrigés et bloc NumPy/SciPy vérifiés après revue indépendante.
- Chapitre Méthodes numériques rédigé; flottants, conditionnement, résidus, dichotomie, Newton, différences finies, optimisation numérique, neuf corrigés et bloc SciPy vérifiés après revue indépendante.
- Chapitre Équations différentielles ordinaires rédigé; problème de Cauchy, existence/unicité locale, Euler, RK4, stabilité absolue, rigidité, neuf exercices et bloc NumPy/SciPy acceptés après revue indépendante.
- Chapitre Processus stochastiques et mouvement brownien rédigé; filtrations, chaînes de Markov, Brownien standard, covariance, diffusivité, martingale, variation quadratique, dix exercices et bloc NumPy acceptés après revue indépendante.
- Introduction aux équations différentielles stochastiques rédigée; intégrale d’Itô, isométrie, formule d’Itô, hypothèses d’existence-unicité, Euler–Maruyama, GBM, OU, dix exercices et code vérifiés après revue indépendante.
- Calcul numérique en précision finie rédigé; IEEE 754, epsilon/ULP, annulation, Kahan, accumulation, formats bas-précision, loss scaling, softmax stable, tolérances, dix exercices et bloc NumPy acceptés après revue indépendante.
- BatchNorm, LayerNorm et RMSNorm rédigé; axes et statistiques train/inférence, gradients analytiques, invariances et epsilon, effets de petits lots, placements MLP/CNN/Transformer, 12 exercices et NumPy/différences finies; revue indépendante acceptée après précision des formes BatchNorm1d/2d pour le cas $m=1$.
- Réseaux résiduels rédigé; addition identité/projection, dimensions et bottlenecks, $J=I+J_F$, cancellation et bornes singulières, pré/post-activation, initialisation, coût, 12 exercices et NumPy/différences finies; revue indépendante acceptée.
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

- Rédiger et vérifier 383 chapitres supplémentaires; migrer 15 pages historiques `.md` vers les unités natives proposées.
- Produire d’autres TD, séries d’exercices et corrigés associés aux chapitres, au-delà des exercices de Self-attention et des quatre DM déjà livrés.
- Produire la reconstruction complète d’un Transformer decoder-only et le chapitre complet ViT demandé dans le brief.
- Cartographier systématiquement les prérequis, dépendances, compétences, références et tests dans le graphe du cursus.
- Produire davantage de PDFs de chapitres et de devoirs; quatre DM complets sont actuellement livrés avec leurs huit PDFs compilés.
- Étendre la recherche de titres à un index de plein texte structuré pour tous les cours, les équations, définitions et exercices.
- Ajouter les visualisations demandées par matière et vérifier leur affichage clavier/lecteur d’écran.
- Terminer l’inspection responsive sur mobile et d’autres tailles; le bureau, Self-attention, MathJax, le sommaire et le pas-à-pas de l’attention ont été vérifiés dans Chromium desktop. Les vingt-cinq chapitres de mathématiques et les chapitres 02.01 à 02.13 intégrés ensuite n’ont pas encore été inspectés dans le navigateur.
- Inspecter visuellement le rendu publié et les tailles mobiles; le déploiement GitHub Pages est actif et la page publiée répond HTTP 200.

Le programme complet est prévu, mais seuls les éléments listés comme rédigés/vérifiés dans `COVERAGE.csv` peuvent être considérés comme disponibles.
