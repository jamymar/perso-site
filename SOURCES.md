# Sources et vérification

## État de vérification des liens

Le 27 décembre 2026, une requête HTTP `HEAD` a reçu le statut 200 pour les URL suivantes. Ce contrôle confirme que les adresses répondent; il ne signifie pas que toutes les notes, vidéos, devoirs ou éditions d’un cours ont été lus ni que tout le contenu reste accessible sans authentification. Les cours ont été proposés dans le brief utilisateur.

| Référence | URL | Statut | Utilisation prévue |
|---|---|---:|---|
| MIT 6.7960 Deep Learning, Fall 2024 | https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/ | HEAD 200 | Tronc commun Deep Learning |
| Stanford CS336 Language Modeling from Scratch | https://cs336.stanford.edu/ | HEAD 200 | LLM et préentraînement |
| Stanford CS231n | https://cs231n.stanford.edu/ | HEAD 200 | Vision par ordinateur |
| Stanford CS224W | https://snap.stanford.edu/class/cs224w-2025/ | HEAD 200 | Graph Machine Learning |
| Stanford CS224N | https://web.stanford.edu/class/cs224n/ | HEAD 200 | NLP |
| Berkeley CS285 | https://rail.eecs.berkeley.edu/deeprlcourse/ | HEAD 200 | Reinforcement Learning |
| MIT 6.S184 | https://diffusion.csail.mit.edu/2026/index.html | HEAD 200 | Diffusion et Flow Matching |
| MIT 6.5940 | https://hanlab.mit.edu/courses/2024-fall-65940 | HEAD 200 | ML Systems |
| Princeton COS514 | https://princetonuniversity.github.io/princeton-cos514-fall25.github.io/ | HEAD 200 | Fondements théoriques |

## Publications citées par les éléments rédigés

- Vaswani, A. et al. (2017), “Attention Is All You Need”, *Advances in Neural Information Processing Systems 30*. https://arxiv.org/abs/1706.03762 — HEAD 200. Le chapitre Self-attention renvoie aux sections 3.2.1–3.2.3 et 3.5.
- Dosovitskiy, A. et al. (2021), “An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale”, ICLR. https://arxiv.org/abs/2010.11929 — HEAD 200. Référence du DM ViT.
- Dao, T. et al. (2022), “FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness”, NeurIPS 2022. https://arxiv.org/abs/2205.14135 — HEAD 200. Référence sur le coût mémoire et l’attention exacte.

Une URL OpenReview initialement présente dans un brouillon ViT a redirigé vers une page de challenge générique lors du contrôle; elle a été remplacée par l’identifiant arXiv vérifié. Les statuts HEAD sont datés et doivent être renouvelés lors d’une publication.

## Sources réellement consultées pour le chapitre 01.02

L’auteur a consulté les documents suivants le 27 décembre 2026 pour les règles d’axes et les exemples NumPy; la relecture indépendante a vérifié par GET que ces quatre URL répondaient 200. Cela atteste l’accès et l’usage déclaré, pas la lecture intégrale de chaque référence.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| NumPy User Guide — Broadcasting | https://numpy.org/doc/stable/user/basics.broadcasting.html | Alignement à droite, dimensions égales ou de taille 1 |
| NumPy — `matmul` | https://numpy.org/doc/stable/reference/generated/numpy.matmul.html | Axes matriciels finaux, broadcasting des préfixes et règles des vecteurs |
| NumPy — `einsum` | https://numpy.org/doc/stable/reference/generated/numpy.einsum.html | Indices appariés, réductions et ordre explicite de sortie |
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 2 | https://www.deeplearningbook.org/contents/linear_algebra.html | Contexte d’algèbre linéaire et d’opérations sur tableaux pour l’apprentissage |

## Sources réellement consultées pour le chapitre 01.01

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les trois URL répondaient HTTP 200 en GET. MIT OCW sert de référence de programme pour les notions d’algèbre linéaire; la documentation NumPy soutient les fonctions utilisées dans le bloc, pas les preuves mathématiques.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| MIT OpenCourseWare — 18.06 Linear Algebra, Spring 2010 | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ | Espaces vectoriels, bases, transformations et rang |
| NumPy — `matrix_rank` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.matrix_rank.html | Rang numérique d’une matrice |
| NumPy — `solve` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.solve.html | Résolution du changement de coordonnées |

## Sources réellement consultées pour le chapitre 01.03

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les trois URL répondaient HTTP 200 en GET. Ces pages étayent les comportements NumPy cités; les démonstrations mathématiques sont développées dans le chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| NumPy — `kron` | https://numpy.org/doc/stable/reference/generated/numpy.kron.html | Forme et ordre des blocs du produit de Kronecker |
| NumPy — `outer` | https://numpy.org/doc/stable/reference/generated/numpy.outer.html | Produit extérieur et forme matricielle |
| NumPy — `transpose` | https://numpy.org/doc/stable/reference/generated/numpy.transpose.html | Permutation des axes |

## Sources réellement consultées pour le chapitre 01.04

Le reviewer a vérifié le 27 décembre 2026 que les quatre URL répondaient HTTP 200 en GET. Goodfellow et MIT OCW apportent le contexte mathématique; les pages NumPy documentent les conventions utilisées par le bloc de calcul.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chap. 2, §§2.5–2.6 | https://www.deeplearningbook.org/contents/linear_algebra.html | Normes et matrices en apprentissage |
| MIT OpenCourseWare — 18.06 Linear Algebra, Spring 2010 | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ | Contexte d’algèbre linéaire |
| NumPy — `norm` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.norm.html | Normes vectorielles et matricielles côté logiciel |
| NumPy — `matrix_rank` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.matrix_rank.html | Rang numérique et réserve de tolérance |

## Sources réellement consultées pour le chapitre 01.06

Le reviewer a vérifié le 27 décembre 2026 que les quatre URL répondaient HTTP 200 en GET. Goodfellow donne le cadre d’algèbre linéaire et d’apprentissage; NumPy documente les variantes de SVD, pseudo-inverse et moindres carrés du bloc numérique.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| NumPy — `svd` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html | Décomposition complète ou réduite |
| NumPy — `pinv` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.pinv.html | Pseudo-inverse |
| NumPy — `lstsq` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.lstsq.html | Résolution des moindres carrés |
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 2 | https://www.deeplearningbook.org/contents/linear_algebra.html | Contexte théorique et applications |

## Sources réellement consultées pour le chapitre 01.07

Les deux reviewers ont vérifié le 27 décembre 2026 que les cinq URL répondaient HTTP 200 en GET. Goodfellow/MIT donnent le contexte mathématique; NumPy documente les calculs de spectre, Cholesky et covariance. Cela vérifie l’accès, pas la lecture exhaustive de chaque ressource.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 2 | https://www.deeplearningbook.org/contents/linear_algebra.html | Formes quadratiques et matrices positives |
| MIT OpenCourseWare — 18.06 Linear Algebra, Spring 2010 | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ | Algèbre linéaire et spectre |
| NumPy — `eigvalsh` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.eigvalsh.html | Spectre de matrices symétriques |
| NumPy — `cholesky` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.cholesky.html | Factorisation de Cholesky |
| NumPy — `cov` | https://numpy.org/doc/stable/reference/generated/numpy.cov.html | Covariance empirique |

## Sources réellement consultées pour le chapitre 01.08

Le reviewer a vérifié le 27 décembre 2026 que les deux URL répondaient HTTP 200 en GET. *The Matrix Cookbook* sert de référence pour les identités de dérivation; NumPy documente la comparaison numérique avec tolérance, pas les preuves du chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Petersen et Pedersen — *The Matrix Cookbook* (2012) | https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf | Dérivées de formes matricielles et identités de trace |
| NumPy — `testing.assert_allclose` | https://numpy.org/doc/stable/reference/generated/numpy.testing.assert_allclose.html | Comparaison des gradients analytiques et différences finies |

## Sources réellement consultées pour le chapitre 01.09

Les deux reviewers ont vérifié le 27 décembre 2026 que les quatre URL répondaient HTTP 200 en GET. *The Matrix Cookbook* étaye les identités de dérivation; Goodfellow donne le contexte des calculs et de la rétropropagation; NumPy documente la tolérance de comparaison numérique.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Petersen et Pedersen — *The Matrix Cookbook* (2012) | https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf | Hessiennes, traces et dérivées matricielles |
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 4 | https://www.deeplearningbook.org/contents/numerical.html | Calcul numérique et conditionnement |
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 6 | https://www.deeplearningbook.org/contents/mlp.html | Rétropropagation et composition de dérivées |
| NumPy — `testing.assert_allclose` | https://numpy.org/doc/stable/reference/generated/numpy.testing.assert_allclose.html | Vérification par différences finies |

## Sources réellement consultées pour le chapitre 01.10

Le reviewer a vérifié le 27 décembre 2026 que les trois URL répondaient HTTP 200 en GET. Baydin et al. donnent une synthèse des modes d’AD; Goodfellow documente la rétropropagation; NumPy justifie le contrôle numérique à tolérance.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Baydin, Pearlmutter, Radul et Siskind (2018), “Automatic differentiation in machine learning: a survey” | https://www.jmlr.org/papers/v18/17-468.html | Modes avant/arrière et usages |
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 6 | https://www.deeplearningbook.org/contents/mlp.html | Graphes de calcul et rétropropagation |
| NumPy — `testing.assert_allclose` | https://numpy.org/doc/stable/reference/generated/numpy.testing.assert_allclose.html | Contrôle indépendant à tolérance |

## Sources réellement consultées pour le chapitre 01.05

Le reviewer a vérifié le 27 décembre 2026 que les cinq URL répondaient HTTP 200 en GET. Goodfellow donne le contexte de l’algèbre linéaire en apprentissage; les quatre pages NumPy documentent les comportements numériques employés, pas les preuves du chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 2 | https://www.deeplearningbook.org/contents/linear_algebra.html | Contexte spectral en apprentissage |
| NumPy — `eig` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.eig.html | Spectre et vecteurs propres généraux |
| NumPy — `eigh` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.eigh.html | Matrices symétriques réelles |
| NumPy — `svd` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html | Valeurs singulières |
| NumPy — `poly` | https://numpy.org/doc/stable/reference/generated/numpy.poly.html | Polynôme caractéristique d’une matrice |

## Sources réellement consultées pour le chapitre 01.11

Le reviewer a vérifié le 27 décembre 2026 que les trois URL répondaient HTTP 200 en GET. Goodfellow donne le cadre des lois et moments; NumPy documente la covariance d’échantillon; SciPy documente la densité normale multivariée, dont l’option de covariance singulière. L’accès aux pages n’est pas une validation exhaustive de chaque proposition du chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 3 | https://www.deeplearningbook.org/contents/prob.html | Lois, moments et gaussiennes |
| NumPy — `cov` | https://numpy.org/doc/stable/reference/generated/numpy.cov.html | Convention de covariance empirique |
| SciPy — `multivariate_normal` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.multivariate_normal.html | Loi normale multivariée et covariance singulière |

## Sources réellement consultées pour le chapitre 01.12

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les treize URL répondaient HTTP 200 en GET. SciPy documente les fonctions de masse/densité, paramètres et moments des lois utilisées; NumPy documente le générateur. Cela vérifie l’accès aux pages et les conventions d’API, pas l’adéquation statistique de ces modèles à un jeu de données.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| SciPy `bernoulli` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bernoulli.html | Support et paramètre de Bernoulli |
| SciPy `binom` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.binom.html | Loi binomiale et moments |
| SciPy `multinomial` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.multinomial.html | Comptes catégoriels |
| SciPy `poisson` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.poisson.html | Loi de comptage |
| SciPy `uniform` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.uniform.html | Convention `loc`/`scale` |
| SciPy `expon` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.expon.html | Échelle de l’exponentielle |
| SciPy `gamma` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gamma.html | Paramètres forme et échelle |
| SciPy `beta` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.beta.html | Paramètres et moments de Bêta |
| SciPy `dirichlet` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.dirichlet.html | Concentrations, support et moments |
| SciPy `norm` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.norm.html | Position et écart-type |
| SciPy `t` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.t.html | Degrés de liberté et échelle |
| SciPy `laplace` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.laplace.html | Position et échelle |
| NumPy `Generator` | https://numpy.org/doc/stable/reference/random/generator.html | Tirages pseudo-aléatoires reproductibles |

## Sources réellement consultées pour le chapitre 01.13

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les trois URL répondaient HTTP 200 en GET. MIT 18.175 appuie la définition par mesurabilité et intégrales sur les événements; Statlect documente les calculs usuels, la propriété de la tour et la variance conditionnelle. La page Statlect indique elle-même qu’elle n’est pas entièrement mesure-théorique; le chapitre complète cette présentation par l’argument de Radon–Nikodym.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Scott Sheffield, MIT 18.175, Lecture 25, “Reflections and martingales” (2014) | https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/f33e55917467aa3cf5afa57ec32f4a6a_MIT18_175S14_Lecture25.pdf | Définition, mesurabilité, intégrales, unicité p.s. |
| Scott Sheffield, MIT 18.175, Lecture 5, “More integration and expectation” (2014) | https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/1c016821763783c34c48816b1ac66969_MIT18_175S14_Lecture5.pdf | Intégrabilité et propriétés de l’espérance |
| Marco Taboga, “Conditional expectation”, *Lectures on probability theory and mathematical statistics* (2021) | https://www.statlect.com/fundamentals-of-probability/conditional-expectation | Calculs usuels, tour et variance conditionnelle |

## Sources réellement consultées pour le chapitre 01.14

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les huit URL répondaient HTTP 200 en GET. MIT documente variance, loi faible et TCL; NIST détaille l’intervalle t et son cadre fréquentiste; NumPy et SciPy documentent les conventions numériques et fonctions utilisées. La vérification d’accès aux pages ne remplace pas l’examen des hypothèses des exemples.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Scott Sheffield, MIT 18.600, lecture 10, “Variance” (2019) | https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/f5c595c2001a0e5527677fa6648d6c2f_MIT18_600F19_lec10.pdf | Variance et identités élémentaires |
| Scott Sheffield, MIT 18.600, lecture 27, “Weak law of large numbers” (2019) | https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/c23341155f6563814bbdd0cdfd37a18d_MIT18_600F19_lec27.pdf | Loi faible des grands nombres |
| Scott Sheffield, MIT 18.600, lecture 30, “Central limit theorem” (2019) | https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/45f12dabc0e715494cc10eb0b03fd0fd_MIT18_600F19_lec30.pdf | TCL et sommes normalisées |
| NIST/SEMATECH e-Handbook, “Confidence Limits for the Mean” | https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm | Intervalle t et couverture fréquentiste |
| NumPy, `numpy.var` | https://numpy.org/doc/stable/reference/generated/numpy.var.html | Convention `ddof` et diviseur $N-1$ |
| SciPy, `scipy.stats.norm` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.norm.html | Quantile normal |
| SciPy, `scipy.stats.t` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.t.html | Quantile de Student |
| SciPy, `scipy.stats.bootstrap` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html | Rééchantillonnage et intervalles bootstrap |

## Sources réellement consultées pour le chapitre 01.15

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les cinq URL répondaient HTTP 200 en GET. Goodfellow donne le contexte des MLE, log-vraisemblances, pertes et MAP; scikit-learn décrit les objectifs Ridge/Lasso; SciPy documente les distributions employées dans les exemples et tests. Cela n’établit pas l’adéquation d’un modèle aux données d’une application donnée.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 5, §§5.5–5.6 | https://www.deeplearningbook.org/contents/ml.html | MLE, NLL, MSE et MAP sous hypothèses données |
| scikit-learn — Linear Models, Ridge and Lasso | https://scikit-learn.org/stable/modules/linear_model.html | Objectifs et pénalités L2/L1 |
| SciPy — `bernoulli` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bernoulli.html | Masse et log-masse Bernoulli |
| SciPy — `norm` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.norm.html | Distribution normale |
| SciPy — `poisson` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.poisson.html | Log-masse Poisson |

## Sources réellement consultées pour le chapitre 01.16

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les quatre URL répondaient HTTP 200 en GET. MIT 6.441 fournit les définitions de l’entropie, KL, l’information mutuelle et le traitement des données; SciPy documente l’entropie/KL discrète; Goodfellow donne le contexte des pertes de classification. Les exemples et démonstrations sont rédigés dans le chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 1: “Information measures: Entropy and divergence” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/2243edffb30f57181ed97dcb77691580_MIT6_441S16_chapter_1.pdf | Entropie, unités, KL et entropie différentielle |
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 2: “Information measures: Mutual information” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/184197ca5d5418da2415d37e929860b9_MIT6_441S16_chapter_2.pdf | Information mutuelle, chaîne et DPI |
| SciPy — `stats.entropy` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.entropy.html | Entropie de Shannon, KL discrète et base du logarithme |
| Goodfellow, Bengio et Courville — *Deep Learning* (2016), chapitre 5 | https://www.deeplearningbook.org/contents/ml.html | NLL et cross-entropie en apprentissage |

## Sources réellement consultées pour le chapitre 01.17

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les trois URL répondaient HTTP 200 en GET. MIT 6.441 appuie les définitions de KL et MI, leurs supports, les règles de chaîne et le traitement des données; SciPy documente l’entropie et la KL discrète. La formule gaussienne est dérivée dans le chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 1: “Information measures: Entropy and divergence” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/2243edffb30f57181ed97dcb77691580_MIT6_441S16_chapter_1.pdf | KL, mesure, support, Gibbs et changement de base |
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 2: “Information measures: Mutual information” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/184197ca5d5418da2415d37e929860b9_MIT6_441S16_chapter_2.pdf | Règle de chaîne, MI et DPI |
| SciPy — `stats.entropy` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.entropy.html | Calcul de l’entropie et KL discrète |

## Sources réellement consultées pour le chapitre 01.18

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les trois URL répondaient HTTP 200 en GET. MIT 6.441 appuie les définitions de MI, ses règles de chaîne et le traitement des données; van den Oord et al. documentent le protocole contrastif InfoNCE et sa borne; SciPy documente l’entropie discrète utilisée dans les assertions. Les calculs gaussiens sont dérivés dans le chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| MIT 6.441, *Information Theory*, Spring 2016, Chapter 2: “Information measures: Mutual information” | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/184197ca5d5418da2415d37e929860b9_MIT6_441S16_chapter_2.pdf | MI, MI conditionnelle, règles de chaîne et DPI |
| van den Oord, A., Li, Y. et Vinyals, O. (2018), “Representation Learning with Contrastive Predictive Coding” | https://arxiv.org/abs/1807.03748 | Protocole InfoNCE, négatifs de la marginale et borne |
| SciPy — `stats.entropy` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.entropy.html | Calcul de l’entropie dans les exemples |

## Sources réellement consultées pour le chapitre 01.19

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les trois URL répondaient HTTP 200 en GET. Boyd et Vandenberghe documentent ensembles et fonctions convexes, Jensen, critères par dérivées et forte convexité; Goodfellow traite les paysages d’optimisation profonde; SciPy documente la sigmoïde numérique du bloc. Les exemples et démonstrations sont établis dans le chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Boyd, S. et Vandenberghe, L. (2004), *Convex Optimization*, chapitres 2, 3 et 9 | https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf | Ensembles, fonctions, Jensen et critères différentiels |
| Goodfellow, I., Bengio, Y. et Courville, A. (2016), *Deep Learning*, chapitre 8 | https://www.deeplearningbook.org/contents/optimization.html | Points selles et précautions sur les réseaux profonds |
| SciPy — `special.expit` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.special.expit.html | Sigmoïde stable pour la Hessienne logistique |

## Sources réellement consultées pour le chapitre 01.20

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les deux URL répondaient HTTP 200 en GET. Boyd et Vandenberghe documentent le lagrangien, la fonction duale, la dualité faible, Slater et les conditions KKT dans le cadre convexe; SciPy précise la convention d’inégalité `ineq` non négative de SLSQP. Les exemples et démonstrations du chapitre sont développés indépendamment.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Boyd, S. et Vandenberghe, L. (2004), *Convex Optimization*, chap. 5, §§5.1–5.2 et §5.5 | https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf | Lagrangien, dualité faible/forte, Slater et KKT |
| SciPy, `optimize.minimize` (documentation de SLSQP) | https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.minimize.html | Interface SLSQP et signe des contraintes `ineq` |

## Sources réellement consultées pour le chapitre 01.21

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les six URL répondaient HTTP 200 en GET. Goldberg traite les nombres flottants et l’annulation; Higham distingue conditionnement, erreur avant/arrière et stabilité; NumPy et SciPy documentent les solveurs utilisés par les exemples. Ces références appuient les conventions et méthodes, tandis que les calculs du chapitre sont refaits.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Goldberg, D. (1991), “What Every Computer Scientist Should Know About Floating-Point Arithmetic”, *ACM Computing Surveys*, reprise Oracle | https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html | Représentation, arrondi, annulation et erreurs flottantes |
| Higham, N. J., “What is Numerical Stability?” | https://nhigham.com/2020/08/04/what-is-numerical-stability/ | Conditionnement, erreur avant/arrière et stabilité |
| NumPy — `linalg.cond` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.cond.html | Nombre de condition |
| NumPy — `linalg.solve` | https://numpy.org/doc/stable/reference/generated/numpy.linalg.solve.html | Résolution de systèmes linéaires |
| SciPy — `optimize.root_scalar` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.root_scalar.html | Dichotomie et Newton scalaire |
| SciPy — `optimize.minimize` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.minimize.html | Optimisation et critères d’arrêt |

## Sources réellement consultées pour le chapitre 01.22

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les deux URL répondaient HTTP 200 en GET. Teschl documente le problème de Cauchy, Picard–Lindelöf et les méthodes d’intégration de base; la documentation SciPy décrit `solve_ivp`, les choix de méthodes et les tolérances. Les preuves et calculs de stabilité sont explicités dans le chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Teschl, G. (2012), *Ordinary Differential Equations and Dynamical Systems*, chap. 2 | https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf | Picard–Lindelöf, existence locale, Euler et Runge–Kutta classique |
| SciPy — `scipy.integrate.solve_ivp` | https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html | Intégration adaptative, solveurs explicites/implicites et tolérances `rtol`/`atol` |

## Sources réellement consultées pour le chapitre 01.23

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les cinq URL répondaient HTTP 200 en GET. L’Encyclopedia of Mathematics décrit les processus de Wiener et de Markov; MIT 18.445 appuie la définition des chaînes finies et des martingales; la documentation NumPy indique le générateur normal du code. Les calculs de covariance et de variation quadratique sont explicités dans le chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Encyclopedia of Mathematics, “Wiener process” | https://encyclopediaofmath.org/wiki/Wiener_process | Incréments, variance, covariance, transition et trajectoires |
| Encyclopedia of Mathematics, “Markov process” | https://encyclopediaofmath.org/wiki/Markov_process | Propriété de Markov et noyaux de transition |
| MIT OpenCourseWare, 18.445, Lecture 1: Introduction to Finite Markov Chains | https://ocw.mit.edu/courses/18-445-introduction-to-stochastic-processes-spring-2015/resources/mit18_445s15_lecture1/ | Matrices de transition et chaînes finies |
| MIT OpenCourseWare, 18.445, Lecture 15: Introduction to Martingales | https://ocw.mit.edu/courses/18-445-introduction-to-stochastic-processes-spring-2015/resources/mit18_445s15_lecture15/ | Filtration, espérance conditionnelle et martingale |
| NumPy — `Generator.standard_normal` | https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.standard_normal.html | Génération des incréments Brownien simulés |

## Sources réellement consultées pour le chapitre 01.24

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les trois URL répondaient HTTP 200 en GET. Särkkä et Solin détaillent l’intégrale d’Itô, la formule d’Itô, GBM/OU et Euler–Maruyama; l’Encyclopedia of Mathematics expose la forme intégrale et les hypothèses classiques d’existence-unicité; NumPy documente le générateur utilisé dans le code. La relecture a ajouté une précision sur la prévisibilité des intégrandes d’Itô.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Särkkä, S. et Solin, A. (2019), *Applied Stochastic Differential Equations*, chap. 3, 4 et 8 | https://users.aalto.fi/~ssarkka/pub/sde_book.pdf | Équation intégrale, intégrale d’Itô, formule d’Itô, GBM/OU, Euler–Maruyama et convergence |
| Encyclopedia of Mathematics, “Stochastic differential equation” | https://encyclopediaofmath.org/wiki/Stochastic_differential_equation | Solution forte et conditions de Lipschitz/croissance linéaire |
| NumPy — `Generator.standard_normal` | https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.standard_normal.html | Génération d’incréments gaussiens reproductibles |

## Sources du devoir 01.23 — processus stochastiques

Les références de fond sont les mêmes que celles vérifiées pour le chapitre 01.23. Elles appuient la définition du processus de Wiener, ses incréments et les chaînes de Markov; le devoir et ses calculs sont originaux. Le vérificateur numérique est exécuté avec NumPy et une graine fixe.

| Référence | URL | Utilisation |
|---|---|---|
| Encyclopedia of Mathematics, “Wiener process” | https://encyclopediaofmath.org/wiki/Wiener_process | Loi des incréments, covariance et variation quadratique |
| MIT OpenCourseWare, 18.445, Lecture 1 | https://ocw.mit.edu/courses/18-445-introduction-to-stochastic-processes-spring-2015/resources/mit18_445s15_lecture1/ | Chaînes finies et matrice de transition |

## Sources réellement consultées pour le chapitre 01.25

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les neuf URL répondaient HTTP 200 en GET. Goldberg et IEEE appuient les modèles d’arrondi et formats; NumPy documente les limites, fonctions spécialisées et comparaisons; PyTorch explique la précision mixte, loss scaling et reproductibilité. Les exercices et calculs chiffrés sont établis dans le chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Goldberg, D. (1991), “What Every Computer Scientist Should Know About Floating-Point Arithmetic” | https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html | Représentation, arrondi, annulation et modèle d’erreur |
| IEEE, *IEEE Standard for Floating-Point Arithmetic (IEEE 754-2019)* | https://standards.ieee.org/ieee/754/6210/ | Formats, valeurs spéciales et modes d’arrondi |
| NumPy — `finfo` | https://numpy.org/doc/stable/reference/generated/numpy.finfo.html | Epsilon, précision et limites des flottants |
| NumPy — `log1p` et `expm1` | https://numpy.org/doc/stable/reference/generated/numpy.log1p.html ; https://numpy.org/doc/stable/reference/generated/numpy.expm1.html | Calcul de fonctions près de zéro |
| NumPy — `sum` et `allclose` | https://numpy.org/doc/stable/reference/generated/numpy.sum.html ; https://numpy.org/doc/stable/reference/generated/numpy.allclose.html | Réductions et comparaisons avec tolérances |
| PyTorch 2.16 — Automatic Mixed Precision | https://docs.pytorch.org/docs/2.16/amp.html | `autocast`, `GradScaler` et calcul mixte |
| PyTorch 2.16 — Reproducibility | https://docs.pytorch.org/docs/2.16/notes/randomness.html | Limites de déterminisme et reproductibilité |

## Sources consultées pour l’ancienne version Markdown 02.01

Cette liste documente la version historique, remplacée par une leçon native regroupée avec 02.14. Les références du module actuel figurent plus bas.

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les quatre URL répondaient HTTP 200 en GET. Stanford CS229 appuie la notation supervisée, l’IID, le risque empirique et les bornes de concentration; MIT 6.7960 traite la généralisation des réseaux profonds; Goodfellow et al. discutent les bases du machine learning et la régularisation. Les calculs et exemples sont dérivés dans le chapitre.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Stanford CS229, *Main Notes* | https://cs229.stanford.edu/main_notes.pdf | Espaces, risques, IID, ERM et borne de Hoeffding |
| MIT OpenCourseWare, 6.7960, lecture 6 “Neural Network Generalization” | https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/mit6_7960_f24_lec6.pdf | Généralisation et portée des garanties classiques |
| Goodfellow, Bengio et Courville (2016), *Deep Learning*, chapitre 5 | https://www.deeplearningbook.org/contents/ml.html | Généralisation, risque empirique et concepts de base |
| Goodfellow, Bengio et Courville (2016), *Deep Learning*, chapitre 7 | https://www.deeplearningbook.org/contents/regularization.html | Régularisation et performance hors échantillon |

## Sources consultées pour la version antérieure du chapitre 02.02

Cette liste couvre l’ancien cours long; le module natif regroupé avec 02.06 cite les sources resserrées dans la section finale.

L’auteur et le reviewer ont vérifié le 27 décembre 2026 que les cinq URL répondaient HTTP 200. Goodfellow et al. couvrent les réseaux feedforward, leur expressivité et l’optimisation; MIT 6.7960 traite l’entraînement; Glorot–Bengio étudient la saturation et la propagation des gradients; He et al. motivent l’initialisation pour ReLU. Les démonstrations, le code et les exemples numériques du chapitre sont originaux.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Goodfellow, Bengio et Courville (2016), *Deep Learning*, chapitre 6 “Deep Feedforward Networks” | https://www.deeplearningbook.org/contents/mlp.html | Couches feedforward, profondeur, activations et rétropropagation |
| Goodfellow, Bengio et Courville (2016), *Deep Learning*, chapitre 8 “Optimization for Training Deep Models” | https://www.deeplearningbook.org/contents/optimization.html | Initialisation et propagation des gradients |
| MIT OpenCourseWare, 6.7960, lecture 2 “How to Train a Neural Net” | https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/mit6_7960_f24_lec2.pdf | Entraînement, calcul des gradients et choix pratiques |
| Glorot et Bengio (2010), “Understanding the difficulty of training deep feedforward neural networks” | https://proceedings.mlr.press/v9/glorot10a/glorot10a.pdf | Saturation sigmoid/tanh et initialisation Xavier |
| He, Zhang, Ren et Sun (2015), “Delving Deep into Rectifiers” | https://arxiv.org/pdf/1502.01852 | Motivation et échelle d’initialisation pour ReLU/PReLU |

## Sources réellement consultées pour le chapitre 02.03

Le reviewer et l’auteur ont vérifié les neuf URL par requête HTTP 200 le 27 décembre 2026. Les notices/arXiv et les premières pages des deux PDFs universitaires ont été consultées. He et al. appuient PReLU et l’initialisation rectifier; Klambauer et al. donnent les conditions de SELU; Hendrycks–Gimpel définissent GELU; Elfwing et al. étudient SiLU en RL et Ramachandran et al. la famille Swish. Ces études ne démontrent pas un classement universel des activations. La documentation PyTorch décrit Softplus et son évaluation stable. Les dérivations et exemples du cours sont originaux.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Nair et Hinton (2010), “Rectified Linear Units Improve Restricted Boltzmann Machines” | https://www.cs.toronto.edu/~fritz/absps/reluICML.pdf | Contexte historique des unités rectifiées dans les RBM, pas preuve générale pour tout réseau feedforward |
| Maas, Hannun et Ng (2013), “Rectifier Nonlinearities Improve Neural Network Acoustic Models” | https://ai.stanford.edu/~amaas/papers/relu_hybrid_icml2013_final.pdf | Étude expérimentale de rectifiers et pente négative en modèles acoustiques |
| He, Zhang, Ren et Sun (2015), “Delving Deep into Rectifiers” | https://arxiv.org/abs/1502.01852 | PReLU et initialisation rectifier |
| Clevert, Unterthiner et Hochreiter (2016), “Fast and Accurate Deep Network Learning by Exponential Linear Units” | https://arxiv.org/abs/1511.07289 | ELU et motivation expérimentale |
| Klambauer et al. (2017), “Self-Normalizing Neural Networks” | https://arxiv.org/abs/1706.02515 | SELU et hypothèses de normalisation automatique |
| Hendrycks et Gimpel (2016), “Gaussian Error Linear Units” | https://arxiv.org/abs/1606.08415 | Définition, interprétation et approximation de GELU |
| Elfwing, Uchibe et Doya (2018), “Sigmoid-Weighted Linear Units for Neural Network Function Approximation in Reinforcement Learning” | https://arxiv.org/abs/1702.03118 | SiLU dans le contexte RL étudié |
| Ramachandran, Zoph et Le (2017), “Searching for Activation Functions” | https://arxiv.org/abs/1710.05941 | Swish et recherche empirique d’activations |
| PyTorch, documentation officielle de `torch.nn.Softplus` | https://docs.pytorch.org/docs/stable/generated/torch.nn.Softplus.html | Formule et seuil de calcul stable de l’API |

## Sources réellement consultées pour le chapitre 02.04

Le reviewer et l’auteur ont vérifié le 27 décembre 2026 les notices OpenAlex des articles de Cybenko et Leshno ainsi que les textes arXiv de Hanin–Sellke et Lu et al. Les DOI éditeurs de Cybenko et Leshno ont répondu 503/403; le miroir HAL et l’archive NYU ont aussi échoué (403/503) dans cet environnement. La page SSRN de Leshno répond 200, mais le PDF n’a pas été obtenu. Ces limites sont indiquées plutôt que présentées comme une lecture intégrale. Le PDF de Lu et al. a été consulté pour confirmer exactement son théorème 2; les résultats arXiv et les notices ont répondu 200. La preuve constructive et les exercices sont originaux.

| Référence | URL | Utilisation et portée |
|---|---|---|
| Cybenko (1989), “Approximation by superpositions of a sigmoidal function” | https://doi.org/10.1007/BF02551274 ; notice : https://openalex.org/W2103496339 | Énoncé sigmoïde et preuve discriminante; métadonnées vérifiées, texte intégral éditeur/HAL indisponible depuis cet environnement |
| Leshno, Lin, Pinkus et Schocken (1993), “Multilayer feedforward networks with a nonpolynomial activation function can approximate any function” | https://doi.org/10.1016/S0893-6080(05)80131-5 ; notice : https://openalex.org/W2043005456 ; SSRN : https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1288490 | Condition de non-polynomialité; métadonnées/notice vérifiées, livraison du texte intégral éditeur/NYU indisponible |
| Hanin et Sellke (2017), “Approximating Continuous Functions by ReLU Nets of Minimal Width” | https://arxiv.org/abs/1710.11278 | Approximation uniforme sur le cube par largeur $d+1$ et profondeur variable; notice et PDF consultés |
| Lu et al. (2017), “The Expressive Power of Neural Networks: A View from the Width” | https://arxiv.org/abs/1709.02540 | Théorèmes 1 et 2 : largeur $d+4$ en $L^1$ et obstruction précise pour largeur $le d$; notice et PDF consultés |

## Limites d’usage et licences

Les cours universitaires sont des références de programme et de bibliographie, pas des contenus recopiés. Le texte du chapitre, les exemples et le devoir sont originaux et leurs chiffres industriels sont explicitement simulés lorsque c’est le cas. Avant d’ajouter des figures ou des extraits de ressources externes, vérifier leurs licences et les obligations d’attribution propres à chaque ressource.


## Sources réellement consultées pour le chapitre 02.05

Le 27 décembre 2026, les textes intégraux de Montúfar et al. et Telgarsky ont été obtenus et consultés. La borne de Montúfar est bien une borne inférieure sur le maximum des régions pour les architectures et largeurs indiquées; le théorème de Telgarsky cité porte sur une cible existentielle, une erreur intégrale L¹ sur le cube et un budget précis de couches et de nœuds. Les calculs de la borne produit 1D, du nombre de paramètres et le code NumPy ont été recalculés séparément.

| Référence | URL | Utilisation dans le chapitre |
|---|---|---|
| Montúfar, G., Pascanu, R., Cho, K. et Bengio, Y. (2014), “On the Number of Linear Regions of Deep Neural Networks”, NeurIPS, théorème 4 | https://arxiv.org/abs/1402.1869 | Borne inférieure sur le maximum des régions ReLU; conditions sur les largeurs. PDF consulté. |
| Telgarsky, M. (2016), “Benefits of Depth in Neural Networks”, COLT, théorème 1.1 | https://arxiv.org/abs/1602.04485 | Séparation de profondeur sous distance L¹ et budgets de couches/nœuds; cible profonde avec nombre borné de paramètres distincts. PDF consulté. |
| Méridien, leçon native 02.02 + 02.06 | content/courses/02-02-reseaux-et-retropropagation.json | Construction en tente réutilisée comme exemple d’oscillations. |

## Sources du devoir — Fondements du deep learning

Les questions sur les activations et les théorèmes se réfèrent aux chapitres 02.02 à 02.04 déjà documentés ci-dessus. Les gradients et l’interpolation ReLU ont été vérifiés par calcul et par le script local. Le contenu du devoir est original.

| Référence de cours | URL locale | Utilisation |
|---|---|---|
| Réseau et rétropropagation, 02.02 + 02.06 | content/courses/02-02-reseaux-et-retropropagation.json | Dimensions, rétropropagation et gradients. |
| Fonctions d’activation modernes, 02.03 | content/fondements-deep-learning/fonctions-activation-modernes.md | Leaky ReLU, ELU et GELU. |
| Théorèmes d’approximation universelle, 02.04 | content/fondements-deep-learning/theoremes-approximation-universelle.md | Interpolation ReLU et limites des garanties d’approximation. |


## Sources réellement consultées pour le chapitre 02.06

Le 27 décembre 2026, la page et le PDF du survey JMLR de Baydin et al. ont répondu HTTP 200; le texte du PDF a été consulté pour l’AD avant/arrière et l’accumulation des dérivées. La documentation versionnée PyTorch 2.16 sur autograd a répondu HTTP 200 et a été consultée pour le graphe reconstruit au passage avant et les valeurs conservées. Le miroir universitaire de l’article historique de Rumelhart, Hinton et Williams a livré un PDF HTTP 200, mais son contenu n’a pas pu être extrait textuellement; la page DOI Nature renvoie 503 depuis cet environnement. Cette référence est donnée comme repère historique, sans servir de justification à la preuve.

| Référence | URL | Utilisation et limite |
|---|---|---|
| Baydin, A. G., Pearlmutter, B. A., Radul, A. A. et Siskind, J. M. (2018), “Automatic Differentiation in Machine Learning: a Survey”, JMLR 18(153), 1–43 | https://jmlr.org/papers/v18/17-468.html | Règle de chaîne mécanique, modes avant/arrière, VJP et coût selon entrées/sorties; page/PDF consultés. |
| PyTorch 2.16, “Autograd mechanics” | https://docs.pytorch.org/docs/2.16/notes/autograd.html | Graphe reconstruit au passage avant, gradients et tenseurs sauvegardés; doc pratique, pas preuve générale. |
| Rumelhart, D. E., Hinton, G. E. et Williams, R. J. (1986), “Learning representations by back-propagating errors”, Nature 323, 533–536 | https://doi.org/10.1038/323533a0 ; miroir PDF : https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf | Référence historique. PDF accessible mais non extractible dans cet environnement; DOI éditeur 503. |

## Revue du chapitre 02.06

Rapport indépendant : `reviews/graphe-calcul-retropropagation-review.md`. La relecture a notamment conduit à écrire les dérivées par port d’argument répété et à corriger les 11 arêtes du diagramme pour qu’elles soient prises en charge par le renderer simplifié du site.


## Sources de l’ancienne version Markdown 02.07 (remplacée)

Cette liste conserve la trace des sources de l’ancienne page longue. Le module natif regroupé 02.07/02.08 est documenté dans la section finale de ce fichier.

| Référence | URL | Utilisation |
|---|---|---|
| Glorot, X. et Bengio, Y. (2010), “Understanding the difficulty of training deep feedforward neural networks”, AISTATS, PMLR 9 | https://proceedings.mlr.press/v9/glorot10a.html | Échelle Xavier, propagation des moments et compromis des fans; article et PDF consultés. |
| He, K., Zhang, X., Ren, S. et Sun, J. (2015), “Delving Deep into Rectifiers”, ICCV | https://arxiv.org/abs/1502.01852 | Initialisation ReLU/PReLU, seconds moments et hypothèses forward/backward; notice et PDF consultés. |
| PyTorch 2.16, `torch.nn.init` | https://docs.pytorch.org/docs/2.16/nn.init.html | Gains, modes fan-in/fan-out et calcul des fans depuis la forme du tenseur. |

Rapports indépendants : `reviews/initialisation-xavier-he-review.md` et `reviews/initialisation-xavier-he-review-2.md`. La seconde passe a précisé le cas d’un atome en zéro et l’approximation d’indépendance entre gate d’activation et gradient aval dans le calcul backward.

## Sources de l’ancienne version Markdown 02.08 (remplacée)

Cette liste conserve la trace des références de l’ancienne page longue. Le module natif regroupé 02.07/02.08 est documenté dans la section finale de ce fichier.

| Référence | URL | Utilisation vérifiée |
|---|---|---|
| Pascanu, R., Mikolov, T. et Bengio, Y. (2013), “On the difficulty of training recurrent neural networks”, ICML 2013, PMLR 28(3) | https://arxiv.org/abs/1211.5063 | Produits de Jacobiennes et clipping des gradients explosifs dans le cadre récurrent; article et PDF consultés. |
| Glorot, X. et Bengio, Y. (2010), “Understanding the difficulty of training deep feedforward neural networks”, AISTATS, PMLR 9 | https://proceedings.mlr.press/v9/glorot10a.html | Saturation et propagation de signal dans les réseaux profonds; article et PDF consultés. |
| He, K., Zhang, X., Ren, S. et Sun, J. (2015), “Delving Deep into Rectifiers”, ICCV | https://arxiv.org/abs/1502.01852 | Moments forward/backward et hypothèses de l’échelle ReLU; article et PDF consultés. |
| Ba, J. L., Kiros, J. R. et Hinton, G. E. (2016), “Layer Normalization” | https://arxiv.org/abs/1607.06450 | Définition et calcul de LayerNorm, observations empiriques qualifiées; article et PDF consultés. |

Rapports indépendants : `reviews/vanishing-exploding-gradients-review.md` et `reviews/vanishing-exploding-gradients-review-2.md`. La seconde revue a conduit à expliciter que les dérivées de tanh ne garantissent pas seules la contraction du Jacobien complet $DW$.

## Sources consultées pour l’ancienne version Markdown 02.09

Cette liste documente le cours long qui a précédé le module natif regroupé avec 02.12. La sélection de références de la version actuelle est donnée à la fin du fichier.

Les API PyTorch 2.16 versionnées ci-dessous ont été vérifiées par GET et consultées pour leurs définitions et réductions. L’article NeurIPS de Müller et al. renseigne les effets empiriques du label smoothing sur calibration et distillation dans leurs expériences; ces résultats ne sont pas universels. L’article de Blanchard et al. analyse les questions de dépassement/sous-dépassement et les formes stables de log-sum-exp/softmax. Les équivalences statistiques du chapitre sont dérivées sous les hypothèses indiquées et séparées des constats expérimentaux.

| Référence | URL | Utilisation vérifiée |
|---|---|---|
| PyTorch 2.16, `MSELoss`, `L1Loss`, `HuberLoss` et `GaussianNLLLoss` | https://docs.pytorch.org/docs/2.16/generated/torch.nn.MSELoss.html ; https://docs.pytorch.org/docs/2.16/generated/torch.nn.L1Loss.html ; https://docs.pytorch.org/docs/2.16/generated/torch.nn.HuberLoss.html ; https://docs.pytorch.org/docs/2.16/generated/torch.nn.GaussianNLLLoss.html | Réductions, seuil de Huber, NLL gaussienne et convention de constante `full`; pages versionnées consultées. |
| PyTorch 2.16, `BCEWithLogitsLoss` et `CrossEntropyLoss` | https://docs.pytorch.org/docs/2.16/generated/torch.nn.BCEWithLogitsLoss.html ; https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html | Logits, poids, `pos_weight`, `label_smoothing`, `ignore_index` et dénominateurs différents selon les targets; pages consultées. |
| Müller, R., Kornblith, S. et Hinton, G. (2019), “When Does Label Smoothing Help?”, NeurIPS 2019 | https://proceedings.neurips.cc/paper_files/paper/2019/hash/f1748d6b0fd9d439f71450117eba2725-Abstract.html | Résultats expérimentaux sur calibration et distillation; article et PDF consultés. |
| Blanchard, P., Higham, N. J. et Higham, D. J. (2021), “Accurately computing the log-sum-exp and softmax functions”, *IMA Journal of Numerical Analysis* | https://arxiv.org/abs/1909.03469 | Stabilité numérique de log-sum-exp et softmax; PDF consulté. |

Rapport indépendant : `reviews/fonctions-de-cout-review.md`. La revue a notamment précisé la réduction PyTorch 2.16 pour des targets probabilistes de `CrossEntropyLoss`.

## Sources réellement consultées pour le chapitre 02.11

Les trois articles et les quatre pages versionnées PyTorch 2.6 ci-dessous ont été vérifiés en GET et consultés. Les publications motivent les formules BatchNorm, LayerNorm et RMSNorm ainsi que les observations expérimentales de leurs auteurs; ces expériences ne sont pas transformées en garantie universelle. Les pages PyTorch fixent les conventions d’API versionnées pour axes, affine, momentum, epsilon et estimateurs de variance. La discussion des petits lots sépare explicitement le résultat mathématique du contrôle d’entrée de l’API.

| Référence | URL | Utilisation vérifiée |
|---|---|---|
| Ioffe, S. et Szegedy, C. (2015), “Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift”, ICML 2015 | https://arxiv.org/abs/1502.03167 | Formulation BatchNorm, propagation des gradients et protocole d’évaluation; article/PDF consultés. La motivation « internal covariate shift » est attribuée aux auteurs, pas présentée comme cause unique. |
| Ba, J. L., Kiros, J. R. et Hinton, G. E. (2016), “Layer Normalization” | https://arxiv.org/abs/1607.06450 | Normalisation par exemple, comparaison à BatchNorm et observations empiriques; article/PDF consultés. |
| Zhang, B. et Sennrich, R. (2019), “Root Mean Square Layer Normalization”, NeurIPS 2019 | https://arxiv.org/abs/1910.07467 | Définition RMSNorm, absence de recentrage et résultats de coût/qualité; article/PDF consultés, résultats qualifiés d’empiriques. |
| PyTorch 2.6, `BatchNorm1d`, `BatchNorm2d`, `LayerNorm` et `RMSNorm` | https://docs.pytorch.org/docs/2.6/generated/torch.nn.BatchNorm1d.html ; https://docs.pytorch.org/docs/2.6/generated/torch.nn.BatchNorm2d.html ; https://docs.pytorch.org/docs/2.6/generated/torch.nn.LayerNorm.html ; https://docs.pytorch.org/docs/2.6/generated/torch.nn.RMSNorm.html | Axes, variance biaisée/non biaisée, statistiques mobiles, paramètres affines, `normalized_shape` et epsilon; pages versionnées consultées. |

Rapport indépendant : `reviews/batchnorm-layernorm-rmsnorm-review.md`. La revue a conduit à préciser les formes `B×C` et `B×C×T` qui donnent effectivement une seule valeur statistique par canal en BatchNorm1d.

## Sources réellement consultées pour le chapitre 02.10

Les articles/PDF ci-dessous ont été vérifiés en GET (HTTP 200) et consultés. He et al. (ResNet) documente les blocs résiduels, les raccourcis identité/projection et les résultats expérimentaux sur les jeux étudiés. *Identity Mappings* étudie les chemins identité et les blocs pré-activation avec des comparaisons empiriques propres au protocole. Ioffe–Szegedy fournit le contexte BatchNorm; ses motivations sont distinguées d’une garantie mathématique. Fixup étudie une mise à l’échelle de branche sans normalisation dans des configurations déterminées. Les identités de Jacobiennes et les bornes du chapitre sont dérivées directement sous leurs hypothèses.

| Référence | URL | Utilisation vérifiée |
|---|---|---|
| He, K., Zhang, X., Ren, S. et Sun, J. (2016), “Deep Residual Learning for Image Recognition”, CVPR | https://arxiv.org/abs/1512.03385 | Blocs résiduels, projections et architecture post-activation; article/PDF consultés. Les performances sont expérimentales. |
| He, K., Zhang, X., Ren, S. et Sun, J. (2016), “Identity Mappings in Deep Residual Networks”, ECCV | https://arxiv.org/abs/1603.05027 | Chemins identité, pré-activation et comparaisons selon les configurations étudiées; article/PDF consultés. |
| Ioffe, S. et Szegedy, C. (2015), “Batch Normalization”, ICML | https://proceedings.mlr.press/v37/ioffe15.html ; https://proceedings.mlr.press/v37/ioffe15.pdf | Définition, motivation et placement de BatchNorm; article/PDF consultés. L’effet empirique ne garantit pas une isométrie. |
| Zhang, H., Dauphin, Y. N. et Ma, T. (2019), “Fixup Initialization: Residual Learning Without Normalization”, ICLR | https://arxiv.org/abs/1901.09321 | Mise à l’échelle d’une branche profonde sans normalisation; article/PDF consultés, résultats qualifiés d’empiriques. |

Rapport indépendant : `reviews/reseaux-residuels-review.md`.

## Sources consultées pour l’ancienne version Markdown 02.12

Cette liste documente le cours long qui a précédé le module natif regroupé avec 02.09. La sélection de références de la version actuelle est donnée à la fin du fichier.

Les articles et pages versionnées ci-dessous ont été consultés par GET; les 14 URL distinctes du chapitre ont répondu HTTP 200. Srivastava et al. étudie dropout et ensembles implicites; Gal–Ghahramani propose une interprétation variationnelle sous une construction spécifique. Loshchilov–Hutter distingue weight decay découplé; Huang et al. expose stochastic depth; Vaswani et al. donne les placements de dropout du Transformer original. Les résultats de performance restent liés aux expériences publiées. Les docs PyTorch/Torchvision fixent les conventions d’API versionnées pour l’échelle inversée, l’évaluation, les masques par canal, AdamW et les transformations.

| Référence | URL | Utilisation vérifiée |
|---|---|---|
| Srivastava, N. et al. (2014), “Dropout: A Simple Way to Prevent Neural Networks from Overfitting”, *JMLR* 15 | https://jmlr.org/papers/v15/srivastava14a.html ; https://jmlr.org/papers/volume15/srivastava14a/srivastava14a.pdf | Dropout, réseaux amincis et mise à l’échelle d’évaluation d’origine; article/PDF consultés. Les gains sont expérimentaux. |
| Gal, Y. et Ghahramani, Z. (2016), “Dropout as a Bayesian Approximation”, *ICML/PMLR 48* | https://proceedings.mlr.press/v48/gal16.html ; https://proceedings.mlr.press/v48/gal16.pdf | Interprétation variationnelle et prédictions stochastiques sous construction donnée; article/PDF consultés, pas une interprétation exacte universelle de chaque dropout. |
| Loshchilov, I. et Hutter, F. (2019), “Decoupled Weight Decay Regularization”, *ICLR* | https://arxiv.org/abs/1711.05101 ; https://arxiv.org/pdf/1711.05101 | Équivalence SGD à l’échelle annoncée et motivation du découplage adaptatif; article/PDF consultés. |
| Huang, G. et al. (2016), “Deep Networks with Stochastic Depth”, *ECCV* | https://arxiv.org/abs/1603.09382 ; https://arxiv.org/pdf/1603.09382 | Échantillonnage de branches résiduelles et convention de survie/évaluation; article/PDF consultés. |
| Vaswani, A. et al. (2017), “Attention Is All You Need”, *NeurIPS* | https://arxiv.org/abs/1706.03762 ; https://arxiv.org/pdf/1706.03762 | Section 5.4 : dropout résiduel et dropout des poids d’attention dans le Transformer présenté. |
| PyTorch 2.16, `Dropout`, `Dropout2d`, `AdamW` | https://docs.pytorch.org/docs/2.16/generated/torch.nn.Dropout.html ; https://docs.pytorch.org/docs/2.16/generated/torch.nn.Dropout2d.html ; https://docs.pytorch.org/docs/2.16/generated/torch.optim.AdamW.html | Échelle inversée, mode évaluation, suppression par canal et weight decay découplé; pages versionnées consultées. |
| Torchvision 0.19, transformations | https://docs.pytorch.org/vision/0.19/transforms.html | Familles d’augmentations et transformations coordonnées des entrées/annotations; documentation versionnée consultée. Elle ne garantit pas la conservation d’un label pour une tâche donnée. |

Rapport indépendant : `reviews/regularisation-dropout-review.md`. La revue a clarifié que sélectionner un checkpoint avec la validation est normal; le risque concerne les sélections répétées et l’utilisation du test pour retoucher la décision.

## Sources réellement consultées pour le chapitre 02.13

Les articles/PDF ci-dessous ont été vérifiés en GET (HTTP 200) et consultés. Ils documentent les constructions d’équivariance/invariance, les encodages positionnels, les limites expressives des MPNN et des observations de transfert/double descente. Les résultats restent attachés aux hypothèses ou protocoles de leurs auteurs; ils ne deviennent pas des garanties générales de généralisation.

| Référence | URL | Utilisation vérifiée |
|---|---|---|
| Cohen, T. et Welling, M. (2016), “Group Equivariant Convolutional Networks”, ICML | https://arxiv.org/abs/1602.07576 | Équivariances de groupes et hypothèses de grille/groupe; PDF consulté. |
| Zaheer, M. et al. (2017), “Deep Sets”, NeurIPS | https://arxiv.org/abs/1703.06114 | Invariance aux permutations et structures d’ensembles; PDF consulté. |
| Vaswani, A. et al. (2017), “Attention Is All You Need”, NeurIPS | https://arxiv.org/abs/1706.03762 | Attention et encodages positionnels; PDF consulté. |
| Shaw, P., Uszkoreit, J. et Vaswani, A. (2018), “Self-Attention with Relative Position Representations”, NAACL | https://arxiv.org/abs/1803.02155 | Représentations relatives de position dans l’attention; PDF consulté. |
| Su, J. et al. (2021), “RoFormer: Enhanced Transformer with Rotary Position Embedding” | https://arxiv.org/abs/2104.09864 | Définition RoPE et propriétés étudiées; PDF consulté, extrapolation qualifiée. |
| Battaglia, P. W. et al. (2018), “Relational inductive biases, deep learning, and graph networks” | https://arxiv.org/abs/1806.01261 | Biais relationnels, localité, partage et graph networks; PDF consulté. |
| Xu, K. et al. (2019), “How Powerful are Graph Neural Networks?”, ICLR | https://arxiv.org/abs/1810.00826 | Limites expressives de familles GNN/MPNN et relation à 1-WL sous les hypothèses de l’article; PDF consulté. |
| Belkin, M. et al. (2019), “Reconciling modern machine-learning practice and the classical bias–variance trade-off”, PNAS | https://arxiv.org/abs/1812.11118 | Double descente et nuance de l’histoire biais-variance; PDF consulté. |
| Recht, B. et al. (2019), “Do ImageNet Classifiers Generalize to ImageNet?”, ICML | https://arxiv.org/abs/1902.10811 | Réévaluation sur nouveaux échantillons et limites du transfert d’un test historique; PDF consulté. |

Rapport indépendant : `reviews/biais-inductifs-review.md`. La relecture a conduit à ajouter des sources primaires pour les encodages relatifs/RoPE et à qualifier la limite expressive MPNN/1-WL.

## Sources réellement consultées pour le DM Régularisation et Dropout

Les URL utilisées dans le README du devoir ont été contrôlées par requête GET le 27 décembre 2026; elles ont répondu HTTP 200. Ce contrôle vérifie leur accessibilité, pas une analyse bibliographique exhaustive de chaque résultat empirique.

| Référence | URL | Usage dans le devoir |
|---|---|---|
| Srivastava, N. et al. (2014), “Dropout: A Simple Way to Prevent Neural Networks from Overfitting”, *JMLR* 15 | https://jmlr.org/papers/v15/srivastava14a.html ; https://jmlr.org/papers/volume15/srivastava14a/srivastava14a.pdf | Source primaire sur Dropout et sa convention historique de mise à l’échelle; les observations de généralisation sont présentées comme empiriques. |
| Loshchilov, I. et Hutter, F. (2019), “Decoupled Weight Decay Regularization”, ICLR | https://arxiv.org/abs/1711.05101 | Référence sur le découplage du weight decay; le devoir compare des mises à jour algébriques sous des hypothèses indiquées. |
| Documentation PyTorch 2.16, `torch.nn.Dropout` | https://docs.pytorch.org/docs/2.16/generated/torch.nn.Dropout.html | Convention d’entraînement et d’évaluation du dropout inversé dans cette version de l’API. |
| Documentation PyTorch 2.16, `torch.optim.AdamW` | https://docs.pytorch.org/docs/2.16/generated/torch.optim.AdamW.html | Référence d’API pour le weight decay découplé; l’exemple pédagogique n’est pas une simulation complète d’Adam. |

Rapport de revue indépendante : `reviews/devoir-regularisation-dropout-review.md`.

## Sources du pilote natif autonome 02.14 (version remplacée)

Le pilote a depuis été regroupé avec 02.01. Les références de la leçon actuelle figurent dans la section finale.

Les textes primaires et leurs PDF ont été consultés pour vérifier les notions du module. La revue indépendante de l’ancienne ébauche a demandé plusieurs corrections; le module natif les intègre et a été accepté après une nouvelle revue indépendante.

| Référence | URL | Usage vérifié |
|---|---|---|
| Bartlett, P. L. et Mendelson, S. (2002), “Rademacher and Gaussian Complexities: Risk Bounds and Structural Results”, *JMLR* 3 | https://www.jmlr.org/papers/volume3/bartlett02a/bartlett02a.pdf | Contextualiser les bornes de risque par la complexité d’une classe; les hypothèses de la borne finie du cours sont explicitées séparément. |
| Bartlett, P. L., Harvey, N., Liaw, C. et Mehrabian, A. (2019), “Nearly-tight VC-dimension and pseudodimension bounds for piecewise linear neural networks”, *JMLR* 20 | https://arxiv.org/abs/1703.02930 | Dimension VC des réseaux; l’encadré du cours limite l’affirmation aux hypothèses des théorèmes et ne présente pas la capacité comme une fonction universelle du seul nombre de paramètres. |

`content/illustrations/capacity-generalization.svg` est une création originale Méridien. Elle ne réutilise pas d’image externe.

## Sources des leçons natives regroupées

Les modules JSON rendent les leçons finales directement dans le site. Les références ci-dessous sont celles qui figurent dans les modules; les tableaux historiques plus haut conservent les sources des anciennes pages Markdown.

| Module | Référence | Utilisation et limite |
|---|---|---|
| 02.01 + 02.14 — erreur observée et risque futur | Hoeffding (1963), “Probability Inequalities for Sums of Bounded Random Variables” — https://doi.org/10.1080/01621459.1963.10500830 | Borne additive pour des variables indépendantes bornées; elle ne couvre pas automatiquement les pertes non bornées ou les observations dépendantes. |
| 02.01 + 02.14 — erreur observée et risque futur | Stanford CS229, *Main Notes* — https://cs229.stanford.edu/main_notes.pdf | Formalisation supervisée, risques et repère de concentration; les hypothèses du cours sont reprises dans le texte. |
| 02.01 + 02.14 — erreur observée et risque futur | Goodfellow, Bengio et Courville (2016), *Deep Learning*, chapitre 5 — https://www.deeplearningbook.org/contents/ml.html | Généralisation et sélection; le score test sous une population n’est pas garanti sous un décalage. |
| 02.09 + 02.12 — coût et régularisation | Srivastava et al. (2014), “Dropout: A Simple Way to Prevent Neural Networks from Overfitting” — https://jmlr.org/papers/volume15/srivastava14a/srivastava14a.pdf | Dropout et convention historique d’évaluation; les gains empiriques dépendent des expériences. |
| 02.09 + 02.12 — coût et régularisation | Loshchilov et Hutter (2019), “Decoupled Weight Decay Regularization” — https://arxiv.org/abs/1711.05101 | Distinction Adam/AdamW; la mise à jour SGD sans momentum est formulée à part. |
| 02.09 + 02.12 — coût et régularisation | PyTorch 2.16, `Dropout` et `AdamW` — https://docs.pytorch.org/docs/2.16/generated/torch.nn.Dropout.html ; https://docs.pytorch.org/docs/2.16/generated/torch.optim.AdamW.html | Comportement des API versionnées, notamment dropout inversé et décroissance découplée. |
| 02.02 + 02.06 — réseau et rétropropagation | Rumelhart, Hinton et Williams (1986), “Learning representations by back-propagating errors” — https://doi.org/10.1038/323533a0 | Article fondateur sur la propagation arrière; l’exemple numérique du cours est original. |
| 02.02 + 02.06 — réseau et rétropropagation | Goodfellow, Bengio et Courville, *Deep Learning*, chapitre 6 — https://www.deeplearningbook.org/contents/mlp.html | Couches feedforward et rétropropagation. |
| 02.02 + 02.06 — réseau et rétropropagation | PyTorch, “Autograd mechanics” — https://docs.pytorch.org/docs/stable/notes/autograd.html | Exemple concret de graphe dynamique et de calcul arrière; les détails d’API ne sont pas présentés comme une règle universelle. |
| 02.07 + 02.08 — échelles, initialisation et gradients profonds | Glorot et Bengio (2010), “Understanding the difficulty of training deep feedforward neural networks” — https://proceedings.mlr.press/v9/glorot10a.html | Source primaire pour les effets des activations et le compromis Xavier; le cours énonce les hypothèses de moments et les limites de cette règle. |
| 02.07 + 02.08 — échelles, initialisation et gradients profonds | He et al. (2015), “Delving Deep into Rectifiers” — https://arxiv.org/abs/1502.01852 | Source primaire pour l’initialisation adaptée aux rectificateurs et les échelles liées au fan-in/fan-out. |
| 02.07 + 02.08 — échelles, initialisation et gradients profonds | Goodfellow, Bengio et Courville, *Deep Learning*, chapitre 8 — https://www.deeplearningbook.org/contents/optimization.html | Repère sur les difficultés d’optimisation des réseaux profonds; les recommandations ne sont pas formulées comme des garanties universelles. |

Les schémas `supervised-evaluation-pipeline.svg`, `loss-and-regularization-flow.svg`, `network-forward-backward.svg` et `signal-scale-in-deep-network.svg` sont des créations originales Méridien; aucun visuel externe n’est incorporé à ces leçons natives.
