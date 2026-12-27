# Groupements proposés pour les cours natifs

## Pourquoi regrouper

Les 39 repères principaux couvrent 25 cours de mathématiques et 14 de fondements du deep learning. Douze leçons natives acceptées regroupent 25 IDs; leurs anciennes pages `.md` ont été retirées. Quatorze de ces 39 cours historiques restent en Markdown, auxquels s’ajoute Self-attention (05.08), soit quinze pages à migrer. Les IDs du catalogue restent des repères; plusieurs IDs peuvent pointer vers le même module JSON. L’objectif pédagogique reste environ 24 leçons reliées par une question commune, plutôt qu’une page autonome par notion.

Cette carte distingue les unités natives déjà livrées des unités encore à migrer. Un ancien `.md` est retiré seulement quand l’unité native qui reprend son contenu est vérifiée et acceptée.

## Carte des 39 cours et de Self-attention vers environ 24 unités

| Unité native | Chapitres | Question qui relie les notions |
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
| Non-linéarité, approximation et profondeur | 02.03 + 02.04 + 02.05 | Comment la non-linéarité et la profondeur changent-elles ce qu’un réseau peut représenter ? |
| Initialisation et gradients profonds — intégrée | 02.07 + 02.08 | Comment garder les signaux et gradients à une échelle exploitable ? |
| Fonctions de coût et régularisation | 02.09 + 02.12 | Quel objectif optimiser, puis comment limiter le surajustement ? |
| Raccourcis et normalisation | 02.10 + 02.11 | Comment les résidus et normalisations modifient-ils le flux des signaux ? |
| Biais inductifs | 02.13 | Quelles hypothèses l’architecture apporte-t-elle au problème ? |
| Self-attention | 05.08 | Comment un token rassemble-t-il les informations de son contexte ? |

## État de migration

**Déjà intégrées et acceptées :** 02.01 + 02.14; 02.02 + 02.06; 02.07 + 02.08; 02.09 + 02.12; 01.01; 01.02 + 01.03; 01.04 + 01.05 + 01.06; 01.08 + 01.09; 01.11 + 01.13; 01.14 + 01.15; 01.19 + 01.20; 02.03 + 02.04 + 02.05.

Les leçons privilégient une question directrice, une explication parlée, un exemple refaisable, une vérification active et une figure SVG originale. Les approfondissements qui ne sont pas repris dans ces cours condensés restent des sujets de migration ou de fiches complémentaires; ils ne sont pas présentés comme des pages disponibles.

## Contrat technique

Un module natif peut déclarer plusieurs `chapterIds` et garder un `id` canonique. Le lecteur associe chaque repère de catalogue au même cours; la table des matières suit le fil pédagogique unique. Les 15 fichiers `.md` encore servis sont des cours historiques; ils restent en place jusqu’à ce que leurs contenus aient été migrés, vérifiés et retirés de la route de lecture.
