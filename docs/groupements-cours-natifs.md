# Groupements proposés pour les cours natifs

## Pourquoi regrouper

Le catalogue comptait 39 cours historiques en `.md`; sept sources sont remplacées par quatre leçons natives acceptées et retirées. Il reste 32 pages historiques en Markdown à migrer. Ces fichiers sont des points de programme utiles, mais ils ne doivent pas imposer une page autonome par notion. L’audit pédagogique propose environ 24 leçons natives reliées par une question commune. Les IDs de catalogue restent présents comme repères; plusieurs IDs peuvent pointer vers le même module JSON.

Cette carte est une proposition de migration, pas la déclaration que les cours sont déjà réécrits. Un ancien `.md` est retiré seulement quand l’unité native qui reprend son contenu est vérifiée et acceptée.

## Carte des 39 cours vers environ 24 unités

| Unité native proposée | Chapitres actuels | Question qui relie les notions |
|---|---|---|
| Espaces et transformations | 01.01 | Comment une transformation agit-elle sur un espace ? |
| Formes, tenseurs et indices | 01.02 + 01.03 | Comment calculer avec plusieurs axes sans perdre leur rôle ? |
| Mesurer l’action d’une matrice | 01.04 + 01.05 + 01.06 | Comment décrire les directions et l’ampleur d’un étirement ? |
| Matrices positives et Cholesky | 01.07 | Quand une forme quadratique est-elle positive et quelle factorisation en tirer ? |
| Dérivées, sensibilité et courbure | 01.08 + 01.09 | Comment une variation d’entrée ou de paramètre change-t-elle une sortie ? |
| Dérivation automatique | 01.10 | Comment appliquer la règle de chaîne à un programme ? |
| Lois multivariées et conditionnement | 01.11 + 01.13 | Que peut-on prédire avec l’information observée ? |
| Distributions usuelles | 01.12 | Quelle loi est un repère utile pour quel type de donnée ? |
| Estimation, vraisemblance et MAP | 01.14 + 01.15 | Comment estimer un paramètre et que change l’ajout d’un a priori ? |
| Entropie et divergence KL | 01.16 + 01.17 | Comment comparer l’incertitude et deux distributions ? |
| Dépendance et information mutuelle | 01.18 | Quelle information deux variables partagent-elles ? |
| Optimisation avec et sans contraintes | 01.19 + 01.20 | Qu’est-ce qu’un optimum et comment les contraintes changent-elles la réponse ? |
| Calcul numérique fiable | 01.21 + 01.25 | Pourquoi un résultat exact sur le papier peut-il être faux numériquement ? |
| Équations différentielles ordinaires | 01.22 | Comment décrire une évolution déterministe et choisir un solveur ? |
| Brownien et équations stochastiques | 01.23 + 01.24 | Comment le bruit entre-t-il dans une dynamique ? |
| Apprentissage supervisé et généralisation | 02.01 + 02.14 | Quand l’erreur observée nous apprend-elle quelque chose sur le risque futur ? |
| Calcul d’un réseau et rétropropagation | 02.02 + 02.06 | Comment une entrée produit-elle une sortie, puis comment le gradient revient-il ? |
| Fonctions d’activation | 02.03 | Quelle non-linéarité convient au signal et à l’architecture ? |
| Approximation et profondeur | 02.04 + 02.05 | Que peut représenter un réseau et qu’apporte sa profondeur ? |
| Initialisation et gradients profonds — intégrée | 02.07 + 02.08 | Comment garder les signaux et gradients à une échelle exploitable ? |
| Fonctions de coût et régularisation | 02.09 + 02.12 | Quel objectif optimiser, puis comment limiter le surajustement ? |
| Raccourcis et normalisation | 02.10 + 02.11 | Comment les résidus et normalisations modifient-ils le flux des signaux ? |
| Biais inductifs | 02.13 | Quelles hypothèses l’architecture apporte-t-elle au problème ? |
| Self-attention | 05.08 | Comment un token rassemble-t-il les informations de son contexte ? |

## Ordre de migration

1. **Terminé et accepté :** réunir 02.01 et 02.14 dans une leçon sur le passage de l’erreur observée au risque futur.
2. **Terminé et accepté :** réunir 02.09 et 02.12 autour du choix d’objectif et de la maîtrise du surajustement.
3. **Terminé et accepté :** enchaîner 02.02 avec 02.06.
4. **Terminé et accepté :** réunir initialisation et gradients profonds (02.07 + 02.08) sous la question des échelles en profondeur.
5. Réunir ensuite 01.08 avec 01.09, puis 01.14 avec 01.15.
6. Migrer les unités restantes en suivant les prérequis, sans transformer les comparatifs de référence en longues suites de définitions.

Les unités denses, notamment 02.03, 02.09 et 02.12, gardent seulement les distinctions qui changent une décision. Les variantes, dérivations longues et paramètres d’API qui ne servent pas à la question restent consultables en approfondissement ou dans une fiche.

## Contrat technique

Un module natif peut déclarer plusieurs `chapterIds` et garder un `id` canonique. Le lecteur associe chaque repère de catalogue au même cours; la table des matières suit le fil pédagogique unique. Les fichiers `.md` historiques restent en place jusqu’à ce que leurs contenus aient été migrés, vérifiés et retirés de la route de lecture.
