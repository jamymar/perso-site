import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { HOMEWORK_ASSIGNMENTS, HOMEWORK_FILES, listAvailableHomework, renderHomeworkEntries } from '../homework.js';

const catalog = JSON.parse(await readFile(new URL('../content/catalog.json', import.meta.url), 'utf8'));

test('le catalogue contient les 16 matières et exactement 423 chapitres uniques', () => {
  assert.equal(catalog.subjects.length, 16);
  const chapters = catalog.subjects.flatMap((s) => s.chapters);
  assert.equal(chapters.length, 423);
  assert.equal(new Set(chapters.map((c) => c.id)).size, chapters.length);
  assert.ok(catalog.subjects.every((s) => s.chapterCount === s.chapters.length));
});

test('seuls les chapitres réellement rédigés ont le statut disponible', async () => {
  const chapters = catalog.subjects.flatMap((s) => s.chapters);
  const available = chapters.filter((c) => c.status === 'available');
  const contentFiles = {
    '01-01-espaces-vectoriels-et-transformations-lineaires': '../content/mathematiques/espaces-vectoriels-transformations-lineaires.md',
    '01-02-calcul-matriciel-et-tenseurs': '../content/mathematiques/calcul-matriciel-tenseurs.md',
    '01-03-produit-tensoriel-et-conventions-d-indices': '../content/mathematiques/produit-tensoriel-conventions-indices.md',
    '01-04-normes-vectorielles-et-matricielles': '../content/mathematiques/normes-vectorielles-matricielles.md',
    '01-05-valeurs-propres-et-vecteurs-propres': '../content/mathematiques/valeurs-propres-vecteurs-propres.md',
    '01-06-decomposition-en-valeurs-singulieres': '../content/mathematiques/decomposition-valeurs-singulieres.md',
    '01-07-matrices-symetriques-et-semi-definies-positives': '../content/mathematiques/matrices-symetriques-semi-definies-positives.md',
    '01-08-calcul-differentiel-matriciel': '../content/mathematiques/calcul-differentiel-matriciel.md',
    '01-09-jacobiennes-et-hessiennes': '../content/mathematiques/jacobiennes-hessiennes.md',
    '01-10-derivation-automatique': '../content/mathematiques/derivation-automatique.md',
    '01-11-probabilites-multivariees': '../content/mathematiques/probabilites-multivariees.md',
    '01-12-distributions-usuelles-en-machine-learning': '../content/mathematiques/distributions-usuelles-machine-learning.md',
    '01-13-esperance-conditionnelle': '../content/mathematiques/esperance-conditionnelle.md',
    '01-14-estimation-statistique': '../content/mathematiques/estimation-statistique.md',
    '01-15-maximum-de-vraisemblance-et-map': '../content/mathematiques/maximum-vraisemblance-et-map.md',
    '01-16-entropie-et-theorie-de-l-information': '../content/mathematiques/entropie-et-theorie-de-l-information.md',
    '01-17-divergence-de-kullback-leibler': '../content/mathematiques/divergence-de-kullback-leibler.md',
    '01-18-information-mutuelle': '../content/mathematiques/information-mutuelle.md',
    '01-19-optimisation-convexe-et-non-convexe': '../content/mathematiques/optimisation-convexe-non-convexe.md',
    '01-20-multiplicateurs-de-lagrange': '../content/mathematiques/multiplicateurs-de-lagrange.md',
    '01-21-methodes-numeriques': '../content/mathematiques/methodes-numeriques.md',
    '01-22-equations-differentielles-ordinaires': '../content/mathematiques/equations-differentielles-ordinaires.md',
    '01-23-processus-stochastiques-et-mouvement-brownien': '../content/mathematiques/processus-stochastiques-mouvement-brownien.md',
    '01-24-introduction-aux-equations-differentielles-stochastiques': '../content/mathematiques/introduction-equations-differentielles-stochastiques.md',
    '01-25-calcul-numerique-en-precision-finie': '../content/mathematiques/calcul-numerique-precision-finie.md',
    '02-01-formalisation-mathematique-de-l-apprentissage-supervise': '../content/fondements-deep-learning/formalisation-mathematique-apprentissage-supervise.md',
    '02-02-reseaux-multicouches': '../content/fondements-deep-learning/reseaux-multicouches.md',
    '02-03-fonctions-d-activation-modernes': '../content/fondements-deep-learning/fonctions-activation-modernes.md',
    '02-04-theoremes-d-approximation-universelle': '../content/fondements-deep-learning/theoremes-approximation-universelle.md',
    '02-05-expressivite-et-profondeur-des-reseaux': '../content/fondements-deep-learning/expressivite-profondeur-reseaux.md',
    '02-06-graphe-de-calcul-et-retropropagation': '../content/fondements-deep-learning/graphe-calcul-retropropagation.md',
    '02-07-initialisation-xavier-et-he': '../content/fondements-deep-learning/initialisation-xavier-he.md',
    '02-08-vanishing-et-exploding-gradients': '../content/fondements-deep-learning/vanishing-exploding-gradients.md',
    '02-09-fonctions-de-cout': '../content/fondements-deep-learning/fonctions-de-cout.md',
    '02-10-reseaux-residuels': '../content/fondements-deep-learning/reseaux-residuels.md',
    '02-11-batchnorm-layernorm-et-rmsnorm': '../content/fondements-deep-learning/batchnorm-layernorm-rmsnorm.md',
    '02-12-regularisation-et-dropout': '../content/fondements-deep-learning/regularisation-dropout.md',
    '02-13-biais-inductifs': '../content/fondements-deep-learning/biais-inductifs.md',
    '05-08-self-attention': '../content/transformers/self-attention.md'
  };
  const nativeCourseIds = ['02-14-capacite-et-complexite-des-modeles'];
  assert.deepEqual(available.map((c) => c.id).sort(), [...Object.keys(contentFiles), ...nativeCourseIds].sort());
  const capacityCourse = JSON.parse(await readFile(new URL('../content/courses/02-14-capacite-complexite.json', import.meta.url), 'utf8'));
  assert.equal(capacityCourse.id, nativeCourseIds[0]);
  assert.ok(capacityCourse.blocks.some((block) => block.type === 'figure' && block.src === 'content/illustrations/capacity-generalization.svg'));
  const chapterSections = {
    '01-01-espaces-vectoriels-et-transformations-lineaires': ['Pourquoi ces notions reviennent','Prérequis et conventions','Sous-espaces','Indépendance, base et dimension','Applications linéaires','Noyau, image, rang et théorème du rang','Matrice d\'une application dans des bases fixées','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-02-calcul-matriciel-et-tenseurs': ['Motivation','Prérequis','Objectifs pédagogiques','Notation','Broadcasting','Contraction tensorielle','Démonstration','Exemple numérique 1','Exemple numérique 2','Implémentation NumPy','Erreurs fréquentes','Exercices progressifs','Références consultées'],
    '01-03-produit-tensoriel-et-conventions-d-indices': ['Pourquoi cette distinction compte','Prérequis et conventions','Produit tensoriel de vecteurs','Produit de Kronecker de matrices','démonstration du produit mixte','Vérification NumPy reproductible','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-04-normes-vectorielles-et-matricielles': ['Pourquoi mesurer une taille','Norme vectorielle','Normes $p$','Comparer les normes',"Norme d'opérateur induite",'Norme de Frobenius et norme spectrale','Vérification NumPy reproductible','erreurs fréquentes','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-05-valeurs-propres-et-vecteurs-propres': ['Pourquoi les valeurs propres sont utiles','Prérequis et conventions','Définition, espace propre et polynôme caractéristique','Multiplicités algébrique et géométrique','Diagonalisation','Matrices symétriques réelles et théorème spectral','Valeurs propres et valeurs singulières','Itération de puissance et dynamique linéaire','Vérification NumPy reproductible','erreurs fréquentes','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-06-decomposition-en-valeurs-singulieres': ['Pourquoi la SVD est centrale','Prérequis et conventions','SVD complète, réduite et compacte','Démonstration — existence de la SVD','Vecteurs singuliers, rang et noyaux','Interprétation géométrique','Pseudo-inverse et moindres carrés','Approximation de rang et théorème d\'Eckart–Young','Démonstration — optimalité','Vérification NumPy reproductible','erreurs fréquentes','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-07-matrices-symetriques-et-semi-definies-positives': ['Pourquoi ces matrices sont importantes','Prérequis et conventions','Formes bilinéaires et quadratiques','PSD, PD et indéfinitude','Critère spectral','Critères pratiques et tests','Décomposition de Cholesky','Matrices de Gram et covariances','Figure — de la forme quadratique aux facteurs','Vérification NumPy reproductible','erreurs fréquentes','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-08-calcul-differentiel-matriciel': ['Pourquoi le calcul différentiel matriciel est essentiel','Prérequis et conventions','Dérivée et différentielle','Gradient colonne','Différentielle matricielle et produit de Frobenius','Règle de chaîne','Moindres carrés et gradient','Figure — dériver puis composer','Vérification par différences finies','erreurs fréquentes','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-09-jacobiennes-et-hessiennes': ["Pourquoi ces dérivées d'ordre supérieur comptent",'Prérequis et conventions','Jacobienne','Hessienne et dérivées directionnelles',"Taylor d'ordre deux",'Points stationnaires','Chaîne au second ordre','Moindres carrés non linéaires et Gauss','Sensibilité et conditionnement','Figure — Jacobienne, noyau et courbure','Vérification NumPy reproductible','erreurs fréquentes','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-10-derivation-automatique': ['Pourquoi la dérivation automatique est au cœur','Prérequis et conventions','Graphe de calcul et dérivées locales','Mode avant','Mode arrière','Coût, dimensions et choix du mode','Mémoire, graphe et checkpointing',"Ce que AD n'est pas",'Non-lissité','Figure — propagation avant et accumulation arrière','Mini-moteurs avant et arrière','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-11-probabilites-multivariees': ['Pourquoi les lois multivariées sont essentielles en IA','Prérequis et conventions','Objectifs pédagogiques','Vecteur aléatoire, loi jointe et distributions marginales','Espérance et covariance matricielles','Covariance, corrélation et indépendance','Transformation affine : moyenne et covariance','Dérivation par résidu indépendant','Gaussienne multivariée','Conditionnelles gaussiennes',"Covariance théorique et covariance d'échantillon",'Figure — marginalisation, transformation et conditionnement','Vérification NumPy reproductible','Erreurs fréquentes et méthode de diagnostic','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-12-distributions-usuelles-en-machine-learning': ['Pourquoi choisir une loi','Notations et paramétrisations','Lois discrètes','Bernoulli : une réponse binaire','Binomiale : nombre de succès sur','Catégorielle : une classe parmi','Multinomiale : comptes par catégorie',"Poisson : compte d'événements",'Lois continues','Uniforme sur un intervalle','Exponentielle et Gamma','Bêta et Dirichlet','Normale : bruit symétrique et régression','Student-t et Laplace : queues lourdes et résidus robustes','Carte de choix','Tableau de révision','Paramétrisations en SciPy et NumPy','Bloc NumPy/SciPy reproductible','Erreurs fréquentes','Exercices progressifs et corrigés','Périmètre et limites','Sources consultées et vérification'],
    '01-13-esperance-conditionnelle': ['Pourquoi conditionner','Définition rigoureuse par une tribu','Conditionner sur un événement','Information discrète','Variables continues et densités','Propriétés fondamentales','Propriété de la tour','Variance totale et covariance totale','Décomposition de la variance totale','Formule vectorielle de covariance totale','Projection dans','estimateur MMSE',"Preuve d'orthogonalité",'Figure de synthèse','Usage prudent en régression','Bloc NumPy reproductible','Erreurs fréquentes','Exercices progressifs et corrigés','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-14-estimation-statistique': ['Population, échantillon et hypothèses','Biais, variance, erreur quadratique moyenne et erreur standard',"Moyenne et variance d'échantillon",'Moyenne : absence de biais et variance','Variance corrigée : pourquoi','Consistance, loi des grands nombres et théorème central limite',"TCL : approximation de la distribution d'échantillonnage",'Intervalles de confiance fréquentistes','Interprétation de la couverture','Moyenne avec écart-type de population connu','Moyenne avec écart-type inconnu','Proportion : approximation et précautions','Bootstrap : principe et limites',"Lien avec l'estimation des modèles",'Bloc NumPy/SciPy reproductible','Erreurs fréquentes','Exercices progressifs et corrigés','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-15-maximum-de-vraisemblance-et-map': ['Vraisemblance : une fonction du paramètre après observation','Estimateur du maximum de vraisemblance','Hypothèses et propriétés','Bernoulli : la proportion observée','Poisson : la moyenne des comptes','Normale : moyenne et variance, deux diviseurs','Vraisemblance et fonctions de perte en machine learning','Bernoulli et catégorielle : entropie croisée','Gaussienne : erreur quadratique','MAP : ajouter un a priori','Prior gaussien et pénalité L2','Prior Laplace et pénalité L1','Figure : vraisemblance, prior et posterior','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy/SciPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-16-entropie-et-theorie-de-l-information': ['Entropie discrète : une moyenne de longueurs','Entropie et codage','Entropie conditionnelle et règle de chaîne','Entropie croisée et divergence de Kullback–Leibler','Preuve de non-négativité de KL','Information mutuelle et indépendance','Inégalité de traitement des données','Entropie différentielle : la prudence sur les unités','Figure de synthèse','Liens prudents avec le machine learning','Bloc NumPy/SciPy reproductible','Erreurs fréquentes','Exercices progressifs et corrigés','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-17-divergence-de-kullback-leibler': ['Définition discrète et question de support','Définition mesure-théorique et cas continus','Non-négativité et égalité','Preuve par Jensen','Changement de base','Règle de chaîne','KL entre deux normales multivariées','Dérivation','Orientation forward/reverse et Jensen–Shannon','Deux orientations, deux questions','Jensen–Shannon : symétriser avec un mélange','Liens avec NLL et information mutuelle','Figure de synthèse','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy/SciPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-18-information-mutuelle': ['Définition par la loi jointe','Équivalences avec les entropies','Exemple : canal binaire symétrique','Information mutuelle conditionnelle','règles de chaîne','Exemple de synergie par XOR','Cas gaussien bivarié','Inégalité de traitement des données','Représentations et InfoNCE','Les méthodes contrastives','Figure de synthèse','Bloc NumPy/SciPy reproductible','Erreurs fréquentes','Exercices progressifs et corrigés','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-19-optimisation-convexe-et-non-convexe': ['Ensembles convexes et combinaisons convexes','Fonctions convexes : définition, stricte convexité et Jensen','Inégalité de Jensen','Forte convexité','Caractérisations par les dérivées','Condition de premier ordre','Condition de second ordre','Minima, stationnarité et points selles',"Tout minimum local d'une fonction convexe est global",'Gradient nul : nécessaire ou suffisant','Exemples analytiques','Fonction quadratique','Normes','Régression logistique','Non-convexité en apprentissage','Petit exemple factorisé','Figure de synthèse','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy/SciPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-20-multiplicateurs-de-lagrange': ['Pourquoi introduire des multiplicateurs','Égalités : condition de Lagrange','Dérivation par les directions tangentes','Exemple calculé : projection sur une droite','Inégalités : conditions KKT et convention de signe','Exemple calculé : optimum au bord d’une région','Quand les KKT sont-elles nécessaires','Quand les KKT sont-elles suffisantes','Convexité et Slater','Dualité faible et forte','Interprétation et lien avec l’apprentissage','Schéma de lecture des KKT','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy/SciPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-21-methodes-numeriques': ['Nombres flottants et erreurs élémentaires','Annulation et forme stable','Conditionnement du problème et stabilité de l’algorithme','Conditionnement','Résidu, erreur avant et erreur arrière','Conditionnement et algorithme','Recherche de racines','Dichotomie : garantie par encadrement','Newton : rapide mais local','Différences finies : le pas est un compromis','Optimisation numérique','Descente de gradient et choix du pas','Newton et recherche linéaire','Arrêt et échelle','Figure de synthèse','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy/SciPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-22-equations-differentielles-ordinaires': ['Problème de Cauchy et existence locale','Euler explicite : dérivation et ordre','Runge–Kutta classique d’ordre 4','Stabilité absolue sur l’équation test','Euler implicite et preuve d’A-stabilité','Pas adaptatif et rigidité','Applications avec prudence','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy/SciPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-23-processus-stochastiques-et-mouvement-brownien': ['Processus, lois finidimensionnelles et information au cours du temps','Filtration et adaptation','Chaînes de Markov et transitions','Mouvement brownien standard','Démonstration de la covariance','Loi de transition et propriété de Markov','Échelle, dérive et diffusivité','Trajectoires et martingale','Simulation discrète','Figure de synthèse','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-24-introduction-aux-equations-differentielles-stochastiques': ['Cadre probabiliste et sens de l’équation','Définition sur des processus simples','Espérance nulle','Isométrie d’Itô','Pourquoi apparaît un terme de variance','Formule d’Itô : dérivation et interprétation','Existence et unicité','Euler–Maruyama','Couplage des pas et convergence forte','Convergence faible','Mouvement Brownien géométrique','Ornstein–Uhlenbeck','Exercices progressifs et corrigés','Bloc NumPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-25-calcul-numerique-en-precision-finie': ['Modèle flottant normalisé','Epsilon machine, unité d’arrondi et ULP','Pourquoi $0{,}1$ n’est pas exactement représentable','Annulation et reformulations stables','Somme flottante : non-associativité et compensation','Sommation de Kahan','FP16, bfloat16 et FP32','Précision mixte et loss scaling','Formules stables en probabilités','Réductions GPU et reproductibilité','Tests avec tolérance','Figure : origine et traitement des écarts','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '02-01-formalisation-mathematique-de-l-apprentissage-supervise': ['Espaces de données et loi jointe','Tâche, modèle, prédiction et perte','Risque populationnel et risque empirique','Démonstration : absence de biais pour un paramètre fixé','Paramètre appris sur l’échantillon','Objectifs d’apprentissage, régularisation et algorithme','Entraînement, validation, test et fuite de données','Généralisation, écart et borne de Hoeffding','Une borne simple, sous hypothèses explicites','Exemple de gap observé','Décalage de distribution et portée des conclusions','Exemple calculé : régression linéaire','Figure : du modèle à l’évaluation','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '02-02-reseaux-multicouches': ['Architecture et conventions de dimensions','Exemple de dimensions','Composition affine et rôle des activations','Plusieurs couches affines se réduisent à une','Calcul de sortie contrôlable','Exemple démontré d’expressivité de la profondeur','Rétropropagation : une couche','Rétropropagation : deux couches','Calcul numérique des gradients','Initialisation et propagation des gradients','Pourquoi l’échelle initiale compte','Xavier/Glorot et He/Kaiming','Saturation, gradients qui disparaissent ou explosent','Cas de sortie et apprentissage','Figure de calcul','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible','Limites et périmètre','Sources consultées et liens vérifiés'],
    '02-03-fonctions-d-activation-modernes': ['Motivation : pourquoi ajouter une fonction après une couche affine','Prérequis, conventions et objectifs','Carte d’ensemble','Fonctions par morceaux : ReLU, Leaky ReLU, PReLU','ReLU','Leaky ReLU et PReLU','Exemple calculé','ELU et SELU : branche négative saturante','ELU','SELU et son domaine de validité','Activations lisses de base : softplus, sigmoid et tanh','Softplus','Sigmoid et tanh','GELU : pondération douce par une probabilité gaussienne','SiLU et Swish','Exemple comparatif et lecture géométrique','Dérivation locale et chaîne de gradient','Choix pratique, limites et erreurs fréquentes','Repères de choix','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible : dérivées et différences finies','Sources consultées et liens vérifiés','Limites et périmètre','Valeurs et URLs contrôlées'],
    '02-04-theoremes-d-approximation-universelle': ['Motivation : que signifie','Cadre mathématique et quantificateurs','Cybenko : activation sigmoïde discriminante','Mécanisme fonctionnel de la preuve','Leshno et al. : activation non polynomiale','Comparaison des énoncés','Preuve constructive : interpolation affine par morceaux avec ReLU','Maillage et interpolant','Borne uniforme tirée de la continuité uniforme','Représentation de l’interpolant par des ReLU','Exemple numérique exact','Largeur, profondeur et variantes ReLU','Couche cachée unique','Profondeur variable et largeur bornée','Ce que le théorème ne garantit pas','Figure : preuve constructive en une dimension','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible : interpolation ReLU et borne exacte','Sources primaires, liens et vérifications','Limites et statut'],
    '02-05-expressivite-et-profondeur-des-reseaux': ['Motivation : compter la complexité d’une fonction de réseau','Architecture et définitions en dimension 1','Borne produit sur le nombre d’intervalles affines','Preuve par récurrence sur les couches','Régions, fonctions représentées et oscillations','Largeur, profondeur et paramètres','Résultats publiés et restrictions','Ce que ces résultats établissent — et ce qu’ils ne tranchent pas','Figure : décompte par couche','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible : partition d’un petit réseau','Sources consultées et liens vérifiés','Limites et statut'],
    '02-06-graphe-de-calcul-et-retropropagation': ['Motivation : d’une formule à un graphe','Prérequis, conventions et relation avec les chapitres voisins','Représenter les dépendances d’un calcul','Règle de chaîne sur un DAG avec embranchements','Pourquoi le sens inverse et la somme sont nécessaires','Exemple numérique détaillé : addition, multiplications et fan-out','Mode arrière et mode avant : coût et mémoire','Partage des paramètres et accumulation sur un lot','Figure : dépendances avant, accumulation arrière','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible : accumulation et différences finies','Sources consultées et limites','Limites et statut'],
    '02-07-initialisation-xavier-et-he': ['Motivation et lien avec les chapitres voisins','Notations et dénombrement des connexions','Dérivation de la variance d’une préactivation','Pourquoi le second moment apparaît','ReLU : le facteur $1/2$ porte sur le second moment','Propagation vers l’avant et vers l’arrière','Xavier/Glorot : compromis entre les deux fans','Distributions usuelles','He/Kaiming : compenser la demi-masse supprimée par ReLU','Leaky ReLU et PReLU','Exemples chiffrés','Ce qui change selon les activations et les données','Couches convolutionnelles, résiduelles et conventions de framework','Contre-exemples et limites des hypothèses','Figure : moment transmis par une couche','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible : comparaison empirique des moments','Sources primaires, documentation et vérifications','Limites et statut'],
    '02-08-vanishing-et-exploding-gradients': ['I. Prérequis et lien avec les chapitres voisins','II. Notations d’un réseau profond','III. Produit de Jacobiennes : borne exacte et lecture directionnelle','V. Propagation des seconds moments sous hypothèses','VI. Activations et mécanismes de disparition','VII. Résidus et normalisations : aides conditionnelles','VIII. Diagnostiquer et limiter les gradients extrêmes','XI. Exercices progressifs et corrigés','XII. Bloc NumPy reproductible : produit de Jacobiennes et différences finies','XIII. Sources consultées','XIV. Limites et statut'],
    '02-09-fonctions-de-cout': ['I. Perte, risque et objectif d’apprentissage','II. Régression : MSE, MAE et Huber','III. Classification binaire : Bernoulli et BCE','IV. Classification multiclasse : softmax et entropie croisée','V. Déséquilibre de classes et pondérations','VI. Lissage des étiquettes : régularisation du target','VII. Stabilité numérique : log-sum-exp et logits extrêmes','VIII. Masques, padding et réduction','IX. Choisir la perte selon l’hypothèse','X. Contre-exemples et erreurs fréquentes','XI. Exercices progressifs et corrigés','XII. Bloc NumPy reproductible : losses et différences finies','XIII. Sources primaires et documentation versionnée','XIV. Limites et statut'],
    '02-10-reseaux-residuels': ['I. Pourquoi ajouter un raccourci ?','II. Blocs et compatibilité des dimensions','III. Jacobien et propagation du gradient','IV. Post-activation et pré-activation','V. Initialisation et branches profondes','VI. Normalisation, activation et limites pratiques','VII. Exemples chiffrés','VIII. Figure : chemin identité et branche résiduelle','IX. Erreurs fréquentes','X. Exercices progressifs et corrigés','XI. Bloc NumPy reproductible : Jacobien résiduel et différences finies','XII. Sources primaires consultées et portée','XIII. Limites et statut'],
    '02-11-batchnorm-layernorm-et-rmsnorm': ['I. Prérequis, conventions et lien avec les chapitres voisins','II. BatchNorm : statistiques d’un lot par caractéristique','III. LayerNorm : statistiques par exemple','IV. RMSNorm : normaliser sans recentrer','V. Invariances et contre-exemples','VI. Exemples numériques','VII. Placements usuels selon l’architecture','VIII. Stabilité numérique et précision','IX. Figure : choix du groupe statistique','X. Erreurs fréquentes','XI. Exercices progressifs et corrigés','XII. Bloc NumPy reproductible et vérification par différences finies','XIII. Sources primaires et documentation versionnée consultées','XIV. Limites et statut'],
    '02-12-regularisation-et-dropout': ['I. Du risque empirique à l’objectif pénalisé','II. Pénalités L2 et L1','III. Interprétation probabiliste : quand L1/L2 sont des MAP','IV. L2, weight decay couplé et AdamW','V. Dropout inversé : définition et moments','VI. Où appliquer le dropout ?','VII. Dropout à l’inférence et incertitude approximative','VIII. Arrêt anticipé et usage honnête de la validation','IX. Augmentation : une hypothèse d’invariance','X. Généralisation ou optimisation : lire les signes','XI. Exemples et erreurs fréquentes','XII. Exercices corrigés','XIII. Figure : où agit chaque méthode ?','XIV. Bloc NumPy reproductible','XV. Sources primaires et documentation versionnée consultées','XVI. Limites et statut'],
    '02-13-biais-inductifs': ['I. Qu’est-ce qu’un biais inductif ?','II. Biais et variance : une décomposition précise','III. Symétrie, invariance et équivariance','IV. Ce que favorisent les architectures','V. Biais de représentation, d’algorithme et de données','VI. Transfert et décalage de distribution','VII. Figure : choisir la relation de symétrie','VIII. Erreurs fréquentes','IX. Exercices progressifs et corrigés','X. Bloc NumPy reproductible : symétries et décomposition','XI. Sources primaires consultées et portée','XII. Limites et statut'],
    '05-08-self-attention': ['Motivation','Prérequis','Objectifs pédagogiques','Intuition','Formalisation','Démonstration','Exemple numérique','Implémentation','Analyse critique','Erreurs fréquentes','Synthèse','Exercices','Pour aller plus loin']
  };
  for (const [id, file] of Object.entries(contentFiles)) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8');
    assert.match(source, /^---\n[\s\S]*?\n---/, `Métadonnées absentes: ${id}`);
    if (id === '02-05-expressivite-et-profondeur-des-reseaux') {
      assert.match(source, /^status: "Rédigé — revue scientifique indépendante acceptée"$/m);
    }
    if (id === '02-06-graphe-de-calcul-et-retropropagation') {
      assert.match(source, /^status: "Rédigé — revue scientifique indépendante acceptée"$/m);
    }
    if (id === '02-07-initialisation-xavier-et-he') {
      assert.match(source, /^status: "Rédigé — revue scientifique indépendante acceptée"$/m);
    }
    if (id === '02-08-vanishing-et-exploding-gradients') {
      assert.match(source, /^status: "Rédigé — deux revues scientifiques indépendantes acceptées"$/m);
    }
    if (id === '02-09-fonctions-de-cout') {
      assert.match(source, /^status: "Rédigé — revue scientifique indépendante acceptée"$/m);
    }
    if (id === '02-11-batchnorm-layernorm-et-rmsnorm') {
      assert.match(source, /^status: "Rédigé — revue scientifique indépendante acceptée"$/m);
    }
    if (id === '02-10-reseaux-residuels') {
      assert.match(source, /^status: "Rédigé — revue scientifique indépendante acceptée"$/m);
    }
    if (id === '02-12-regularisation-et-dropout') {
      assert.match(source, /^status: "Rédigé — revue scientifique indépendante acceptée"$/m);
    }
    if (id === '02-13-biais-inductifs') {
      assert.match(source, /^status: "Rédigé — revue scientifique indépendante acceptée"$/m);
    }
    for (const section of chapterSections[id]) assert.ok(source.includes(section), `Section absente dans ${id}: ${section}`);
  }
});

test('le code et les sources sont présents sans référence locale cassée', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
  const homework = await readFile(new URL('../homework.js', import.meta.url), 'utf8');
  assert.match(html, /lang="fr"/);
  assert.match(html, /app\.js/);
  assert.match(app, /fetch\(RESOURCE\('content\/catalog\.json'\)\)/);
  assert.match(app, /aria-label="Schéma de flux décrit dans le chapitre"/);
  assert.doesNotMatch(app, /Schéma du mécanisme d’attention à partir de la source Markdown/);
  assert.match(app, /content\/transformers\/self-attention\.md/);
  assert.match(app, /content\/mathematiques\/espaces-vectoriels-transformations-lineaires\.md/);
  assert.match(app, /content\/mathematiques\/normes-vectorielles-matricielles\.md/);
  assert.match(app, /content\/mathematiques\/valeurs-propres-vecteurs-propres\.md/);
  assert.match(app, /content\/mathematiques\/decomposition-valeurs-singulieres\.md/);
  assert.match(app, /content\/mathematiques\/matrices-symetriques-semi-definies-positives\.md/);
  assert.match(app, /content\/mathematiques\/calcul-differentiel-matriciel\.md/);
  assert.match(app, /content\/mathematiques\/jacobiennes-hessiennes\.md/);
  assert.match(app, /content\/mathematiques\/derivation-automatique\.md/);
  assert.match(app, /content\/mathematiques\/probabilites-multivariees\.md/);
  assert.match(app, /content\/mathematiques\/distributions-usuelles-machine-learning\.md/);
  assert.match(app, /content\/mathematiques\/esperance-conditionnelle\.md/);
  assert.match(app, /content\/mathematiques\/estimation-statistique\.md/);
  assert.match(app, /content\/mathematiques\/maximum-vraisemblance-et-map\.md/);
  assert.match(app, /content\/mathematiques\/entropie-et-theorie-de-l-information\.md/);
  assert.match(app, /content\/mathematiques\/divergence-de-kullback-leibler\.md/);
  assert.match(app, /content\/mathematiques\/information-mutuelle\.md/);
  assert.match(app, /content\/mathematiques\/optimisation-convexe-non-convexe\.md/);
  assert.match(app, /content\/mathematiques\/multiplicateurs-de-lagrange\.md/);
  assert.match(app, /content\/mathematiques\/methodes-numeriques\.md/);
  assert.match(app, /content\/mathematiques\/equations-differentielles-ordinaires\.md/);
  assert.match(app, /content\/mathematiques\/processus-stochastiques-mouvement-brownien\.md/);
  assert.match(app, /content\/mathematiques\/introduction-equations-differentielles-stochastiques\.md/);
  assert.match(app, /content\/mathematiques\/calcul-numerique-precision-finie\.md/);
  assert.match(app, /content\/fondements-deep-learning\/formalisation-mathematique-apprentissage-supervise\.md/);
  assert.match(app, /content\/fondements-deep-learning\/reseaux-multicouches\.md/);
  assert.match(app, /content\/fondements-deep-learning\/fonctions-activation-modernes\.md/);
  assert.match(app, /content\/fondements-deep-learning\/theoremes-approximation-universelle\.md/);
  assert.match(app, /content\/fondements-deep-learning\/expressivite-profondeur-reseaux\.md/);
  assert.match(app, /content\/fondements-deep-learning\/graphe-calcul-retropropagation\.md/);
  assert.match(app, /content\/fondements-deep-learning\/initialisation-xavier-he\.md/);
  assert.match(app, /content\/fondements-deep-learning\/vanishing-exploding-gradients\.md/);
  assert.match(app, /content\/fondements-deep-learning\/fonctions-de-cout\.md/);
  assert.match(app, /content\/fondements-deep-learning\/batchnorm-layernorm-rmsnorm\.md/);
  assert.match(app, /content\/fondements-deep-learning\/reseaux-residuels\.md/);
  assert.match(app, /content\/fondements-deep-learning\/regularisation-dropout\.md/);
  assert.match(app, /content\/fondements-deep-learning\/biais-inductifs\.md/);
  assert.match(app, /homework\.js/);
  assert.match(homework, /Chaînes de Markov et diffusion brownienne/);
  assert.match(homework, /content\/devoirs\/processus-stochastiques/);
  assert.match(app, /content\/mathematiques\/calcul-matriciel-tenseurs\.md/);
  assert.match(app, /content\/mathematiques\/produit-tensoriel-conventions-indices\.md/);
  const staticIds = new Set([...html.matchAll(/id="([^"]+)"/g)].map(([, id]) => id));
  const startupListeners = [...app.matchAll(/document\.querySelector\('#([^']+)'\)\.addEventListener/g)].map(([, id]) => id);
  assert.ok(startupListeners.length > 0);
  for (const id of startupListeners) assert.ok(staticIds.has(id), `écouteur de démarrage sur un élément absent du HTML initial: #${id}`);
});

test('les 11 arêtes du DAG 02.06 utilisent une syntaxe Mermaid prise en charge', async () => {
  const source = await readFile(new URL('../content/fondements-deep-learning/graphe-calcul-retropropagation.md', import.meta.url), 'utf8');
  const diagram = source.match(/```mermaid\n([\s\S]*?)\n```/)?.[1];
  assert.ok(diagram, 'figure Mermaid absente');
  const edges = diagram.split(/\r?\n/).filter((line) => line.trim() && !/^\s*flowchart\b/i.test(line));
  const labelledEdge = /^\s*[\w-]+\s*\[[^\]]+\]\s*-->\s*[\w-]+\s*\[[^\]]+\]\s*$/;
  const plainEdge = /^\s*[\w-]+\s*-->\s*[\w-]+\s*$/;
  assert.equal(edges.length, 11);
  assert.ok(edges.every((edge) => labelledEdge.test(edge) || plainEdge.test(edge)), 'chaque arête doit correspondre aux formes acceptées par le renderer');
});

test('les 6 arêtes du schéma d’initialisation 02.07 utilisent une syntaxe Mermaid prise en charge', async () => {
  const source = await readFile(new URL('../content/fondements-deep-learning/initialisation-xavier-he.md', import.meta.url), 'utf8');
  const diagram = source.match(/```mermaid\n([\s\S]*?)\n```/)?.[1];
  assert.ok(diagram, 'figure Mermaid absente');
  const edges = diagram.split(/\r?\n/).filter((line) => line.trim() && !/^\s*flowchart\b/i.test(line));
  const labelledEdge = /^\s*[\w-]+\s*\[[^\]]+\]\s*-->\s*[\w-]+\s*\[[^\]]+\]\s*$/;
  const plainEdge = /^\s*[\w-]+\s*-->\s*[\w-]+\s*$/;
  assert.equal(edges.length, 6);
  assert.ok(edges.every((edge) => labelledEdge.test(edge) || plainEdge.test(edge)), 'chaque arête doit correspondre aux formes acceptées par le renderer');
});

test('les 6 arêtes du schéma des gradients 02.08 utilisent une syntaxe Mermaid prise en charge', async () => {
  const source = await readFile(new URL('../content/fondements-deep-learning/vanishing-exploding-gradients.md', import.meta.url), 'utf8');
  const diagram = source.match(/```mermaid\n([\s\S]*?)\n```/)?.[1];
  assert.ok(diagram, 'figure Mermaid absente');
  const edges = diagram.split(/\r?\n/).filter((line) => line.trim() && !/^\s*flowchart\b/i.test(line));
  const labelledEdge = /^\s*[\w-]+\s*\[[^\]]+\]\s*-->\s*[\w-]+\s*\[[^\]]+\]\s*$/;
  const plainEdge = /^\s*[\w-]+\s*-->\s*[\w-]+\s*$/;
  assert.equal(edges.length, 6);
  assert.ok(edges.every((edge) => labelledEdge.test(edge) || plainEdge.test(edge)), 'chaque arête doit correspondre aux formes acceptées par le renderer');
});

test('les 6 arêtes du schéma des pertes 02.09 utilisent une syntaxe Mermaid prise en charge', async () => {
  const source = await readFile(new URL('../content/fondements-deep-learning/fonctions-de-cout.md', import.meta.url), 'utf8');
  const diagram = source.match(/```mermaid\n([\s\S]*?)\n```/)?.[1];
  assert.ok(diagram, 'figure Mermaid absente');
  const edges = diagram.split(/\r?\n/).filter((line) => line.trim() && !/^\s*flowchart\b/i.test(line));
  const labelledEdge = /^\s*[\w-]+\s*\[[^\]]+\]\s*-->\s*[\w-]+\s*\[[^\]]+\]\s*$/;
  const plainEdge = /^\s*[\w-]+\s*-->\s*[\w-]+\s*$/;
  assert.equal(edges.length, 6);
  assert.ok(edges.every((edge) => labelledEdge.test(edge) || plainEdge.test(edge)), 'chaque arête doit correspondre aux formes acceptées par le renderer');
});

test('les 6 arêtes du schéma de normalisation 02.11 utilisent une syntaxe Mermaid prise en charge', async () => {
  const source = await readFile(new URL('../content/fondements-deep-learning/batchnorm-layernorm-rmsnorm.md', import.meta.url), 'utf8');
  const diagram = source.match(/```mermaid\n([\s\S]*?)\n```/)?.[1];
  assert.ok(diagram, 'figure Mermaid absente');
  const edges = diagram.split(/\r?\n/).filter((line) => line.trim() && !/^\s*flowchart\b/i.test(line));
  const labelledEdge = /^\s*[\w-]+\s*\[[^\]]+\]\s*-->\s*[\w-]+\s*\[[^\]]+\]\s*$/;
  const plainEdge = /^\s*[\w-]+\s*-->\s*[\w-]+\s*$/;
  assert.equal(edges.length, 6);
  assert.ok(edges.every((edge) => labelledEdge.test(edge) || plainEdge.test(edge)), 'chaque arête doit correspondre aux formes acceptées par le renderer');
});

test('les 6 arêtes du schéma résiduel 02.10 utilisent une syntaxe Mermaid prise en charge', async () => {
  const source = await readFile(new URL('../content/fondements-deep-learning/reseaux-residuels.md', import.meta.url), 'utf8');
  const diagram = source.match(/```mermaid\n([\s\S]*?)\n```/)?.[1];
  assert.ok(diagram, 'figure Mermaid absente');
  const edges = diagram.split(/\r?\n/).filter((line) => line.trim() && !/^\s*flowchart\b/i.test(line));
  const labelledEdge = /^\s*[\w-]+\s*\[[^\]]+\]\s*-->\s*[\w-]+\s*\[[^\]]+\]\s*$/;
  const plainEdge = /^\s*[\w-]+\s*-->\s*[\w-]+\s*$/;
  assert.equal(edges.length, 6);
  assert.ok(edges.every((edge) => labelledEdge.test(edge) || plainEdge.test(edge)), 'chaque arête doit correspondre aux formes acceptées par le renderer');
});

test('les 10 arêtes du schéma régularisation 02.12 utilisent une syntaxe Mermaid prise en charge', async () => {
  const source = await readFile(new URL('../content/fondements-deep-learning/regularisation-dropout.md', import.meta.url), 'utf8');
  const diagram = source.match(/```mermaid\n([\s\S]*?)\n```/)?.[1];
  assert.ok(diagram, 'figure Mermaid absente');
  const edges = diagram.split(/\r?\n/).filter((line) => line.trim() && !/^\s*flowchart\b/i.test(line));
  const labelledEdge = /^\s*[\w-]+\s*\[[^\]]+\]\s*-->\s*[\w-]+\s*\[[^\]]+\]\s*$/;
  const plainEdge = /^\s*[\w-]+\s*-->\s*[\w-]+\s*$/;
  assert.equal(edges.length, 10);
  assert.ok(edges.every((edge) => labelledEdge.test(edge) || plainEdge.test(edge)), 'chaque arête doit correspondre aux formes acceptées par le renderer');
});

test('les 6 arêtes du schéma biais inductifs 02.13 utilisent une syntaxe Mermaid prise en charge', async () => {
  const source = await readFile(new URL('../content/fondements-deep-learning/biais-inductifs.md', import.meta.url), 'utf8');
  const diagram = source.match(/```mermaid\n([\s\S]*?)\n```/)?.[1];
  assert.ok(diagram, 'figure Mermaid absente');
  const edges = diagram.split(/\r?\n/).filter((line) => line.trim() && !/^\s*flowchart\b/i.test(line));
  const labelledEdge = /^\s*[\w-]+\s*\[[^\]]+\]\s*-->\s*[\w-]+\s*\[[^\]]+\]\s*$/;
  const plainEdge = /^\s*[\w-]+\s*-->\s*[\w-]+\s*$/;
  assert.equal(edges.length, 6);
  assert.ok(edges.every((edge) => labelledEdge.test(edge) || plainEdge.test(edge)), 'chaque arête doit correspondre aux formes acceptées par le renderer');
});

test('le devoir ViT possède des sources LaTeX et deux PDFs réels séparés', async () => {
  for (const file of ['enonce.tex', 'corrige.tex', 'enonce.pdf', 'corrige.pdf', 'verifier_calculs.py']) {
    const data = await readFile(new URL(`../content/devoirs/vit-industriel/${file}`, import.meta.url));
    assert.ok(data.byteLength > 1000, `${file} semble vide ou absent`);
    if (file.endsWith('.pdf')) assert.equal(data.subarray(0, 5).toString(), '%PDF-');
  }
});

test('le devoir brownien possède un énoncé, un corrigé et deux PDFs compilés séparés', async () => {
  for (const file of ['enonce.tex', 'corrige.tex', 'enonce.pdf', 'corrige.pdf', 'verifier_calculs.py', 'README.md']) {
    const data = await readFile(new URL(`../content/devoirs/processus-stochastiques/${file}`, import.meta.url));
    assert.ok(data.byteLength > 1000, `${file} semble vide ou absent`);
    if (file.endsWith('.pdf')) assert.equal(data.subarray(0, 5).toString(), '%PDF-');
  }
});

test('le devoir de fondements possède un énoncé et un corrigé LaTeX séparés avec PDFs compilés', async () => {
  for (const file of ['enonce.tex', 'corrige.tex', 'enonce.pdf', 'corrige.pdf', 'verifier_calculs.py', 'README.md']) {
    const data = await readFile(new URL(`../content/devoirs/fondements-deep-learning/${file}`, import.meta.url));
    assert.ok(data.byteLength > 1000, `${file} semble vide ou absent`);
    if (file.endsWith('.pdf')) assert.equal(data.subarray(0, 5).toString(), '%PDF-');
  }
});

test('le devoir régularisation et dropout possède deux sources LaTeX, deux PDFs et son vérificateur', async () => {
  for (const file of ['enonce.tex', 'corrige.tex', 'enonce.pdf', 'corrige.pdf', 'verifier_calculs.py', 'README.md']) {
    const data = await readFile(new URL(`../content/devoirs/regularisation-dropout/${file}`, import.meta.url));
    assert.ok(data.byteLength > 1000, `${file} semble vide ou absent`);
    if (file.endsWith('.pdf')) assert.equal(data.subarray(0, 5).toString(), '%PDF-');
  }
});

test('la bibliothèque affiche les quatre devoirs complets avec leurs quatre liens vérifiés', async () => {
  let headRequests = 0;
  const entries = await listAvailableHomework(async () => {
    headRequests += 1;
    return { ok: true };
  }, (path) => `/site/${path}`);
  assert.equal(headRequests, HOMEWORK_ASSIGNMENTS.length * HOMEWORK_FILES.length);
  assert.equal(entries.length, 4);
  assert.ok(entries.every((entry) => entry.files.length === 4));
  assert.ok(entries.every((entry) => entry.files.every(({ path }) => path.startsWith('/site/content/devoirs/'))));
  const html = renderHomeworkEntries(entries);
  assert.match(html, /Dimensionner un Vision Transformer industriel/);
  assert.match(html, /Chaînes de Markov et diffusion brownienne/);
  assert.match(html, /Réseaux, activations et approximation universelle/);
  assert.match(html, /Régularisation, dropout et sélection de modèle/);
  assert.match(html, /href="\/site\/content\/devoirs\/processus-stochastiques\/enonce\.pdf"/);
  assert.match(html, /href="\/site\/content\/devoirs\/processus-stochastiques\/corrige\.pdf"/);
  assert.match(html, /href="\/site\/content\/devoirs\/processus-stochastiques\/enonce\.tex"/);
  assert.match(html, /href="\/site\/content\/devoirs\/processus-stochastiques\/corrige\.tex"/);
  assert.match(html, /href="\/site\/content\/devoirs\/regularisation-dropout\/enonce\.pdf"/);
});

test('un devoir incomplet ou dont le HEAD échoue est masqué sans cacher les autres', async () => {
  const entries = await listAvailableHomework(async (path) => {
    if (path === 'content/devoirs/processus-stochastiques/corrige.pdf') return { ok: false, status: 404 };
    if (path === 'content/devoirs/processus-stochastiques/enonce.tex') throw new Error('network unavailable');
    return { ok: true };
  });
  assert.equal(entries.length, 3);
  assert.ok(entries.some((entry) => entry.assignment.title === 'Dimensionner un Vision Transformer industriel'));
  assert.ok(entries.some((entry) => entry.assignment.title === 'Réseaux, activations et approximation universelle'));
  assert.ok(entries.some((entry) => entry.assignment.title === 'Régularisation, dropout et sélection de modèle'));
  assert.ok(entries.every((entry) => entry.files.length === HOMEWORK_FILES.length));
  const html = renderHomeworkEntries(entries);
  assert.match(html, /Dimensionner un Vision Transformer industriel/);
  assert.doesNotMatch(html, /Chaînes de Markov et diffusion brownienne/);
});

test('si aucun devoir n’a ses quatre fichiers, la liste affiche le message vide', async () => {
  const entries = await listAvailableHomework(async () => ({ ok: false, status: 503 }));
  assert.deepEqual(entries, []);
  const html = renderHomeworkEntries(entries);
  assert.match(html, /Aucun devoir complet n’est disponible/);
  assert.doesNotMatch(html, /Chargement des devoirs/);
});
