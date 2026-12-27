import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { HOMEWORK_ASSIGNMENTS, HOMEWORK_FILES, listAvailableHomework, renderHomeworkEntries } from '../homework.js';
import { validateNativeCourse } from '../course-renderer.js';
import { buildCourseRouteMap } from '../course-index.js';

const catalog = JSON.parse(await readFile(new URL('../content/catalog.json', import.meta.url), 'utf8'));
const courseIndex = JSON.parse(await readFile(new URL('../content/courses/index.json', import.meta.url), 'utf8'));
const retiredMarkdownCourseFiles = [
  '../content/mathematiques/espaces-vectoriels-transformations-lineaires.md',
  '../content/mathematiques/calcul-matriciel-tenseurs.md',
  '../content/mathematiques/produit-tensoriel-conventions-indices.md',
  '../content/mathematiques/normes-vectorielles-matricielles.md',
  '../content/mathematiques/valeurs-propres-vecteurs-propres.md',
  '../content/mathematiques/decomposition-valeurs-singulieres.md',
  '../content/mathematiques/calcul-differentiel-matriciel.md',
  '../content/mathematiques/jacobiennes-hessiennes.md',
  '../content/mathematiques/probabilites-multivariees.md',
  '../content/mathematiques/esperance-conditionnelle.md',
  '../content/mathematiques/estimation-statistique.md',
  '../content/mathematiques/maximum-vraisemblance-et-map.md',
  '../content/mathematiques/optimisation-convexe-non-convexe.md',
  '../content/mathematiques/multiplicateurs-de-lagrange.md',
  '../content/fondements-deep-learning/fonctions-activation-modernes.md',
  '../content/fondements-deep-learning/theoremes-approximation-universelle.md',
  '../content/fondements-deep-learning/expressivite-profondeur-reseaux.md',
];
const retiredMarkdownCourseNames = retiredMarkdownCourseFiles.map((path) => path.split('/').at(-1).replace(/\.md$/, ''));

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
    '01-07-matrices-symetriques-et-semi-definies-positives': '../content/mathematiques/matrices-symetriques-semi-definies-positives.md',
    '01-10-derivation-automatique': '../content/mathematiques/derivation-automatique.md',
    '01-12-distributions-usuelles-en-machine-learning': '../content/mathematiques/distributions-usuelles-machine-learning.md',
    '01-16-entropie-et-theorie-de-l-information': '../content/mathematiques/entropie-et-theorie-de-l-information.md',
    '01-17-divergence-de-kullback-leibler': '../content/mathematiques/divergence-de-kullback-leibler.md',
    '01-18-information-mutuelle': '../content/mathematiques/information-mutuelle.md',
    '01-21-methodes-numeriques': '../content/mathematiques/methodes-numeriques.md',
    '01-22-equations-differentielles-ordinaires': '../content/mathematiques/equations-differentielles-ordinaires.md',
    '01-23-processus-stochastiques-et-mouvement-brownien': '../content/mathematiques/processus-stochastiques-mouvement-brownien.md',
    '01-24-introduction-aux-equations-differentielles-stochastiques': '../content/mathematiques/introduction-equations-differentielles-stochastiques.md',
    '01-25-calcul-numerique-en-precision-finie': '../content/mathematiques/calcul-numerique-precision-finie.md',
    '02-10-reseaux-residuels': '../content/fondements-deep-learning/reseaux-residuels.md',
    '02-11-batchnorm-layernorm-et-rmsnorm': '../content/fondements-deep-learning/batchnorm-layernorm-rmsnorm.md',
    '02-13-biais-inductifs': '../content/fondements-deep-learning/biais-inductifs.md',
    '05-08-self-attention': '../content/transformers/self-attention.md'
  };
  const nativeRoutes = buildCourseRouteMap(courseIndex.modules);
  const nativeCourseIds = Object.keys(nativeRoutes);
  assert.deepEqual(available.map((c) => c.id).sort(), [...Object.keys(contentFiles), ...nativeCourseIds].sort());
  assert.equal(nativeCourseIds.length, 25);
  for (const relativePath of retiredMarkdownCourseFiles) {
    assert.equal(await (async () => { try { await readFile(new URL(relativePath, import.meta.url)); return true; } catch { return false; } })(), false, `ancienne page de cours encore présente : ${relativePath}`);
  }
  for (const moduleEntry of courseIndex.modules) {
    const module = JSON.parse(await readFile(new URL(`../${moduleEntry.path}`, import.meta.url), 'utf8'));
    assert.deepEqual(validateNativeCourse(module), []);
    assert.deepEqual(module.chapterIds, moduleEntry.chapterIds);
    assert.ok(module.blocks.some((block) => block.type === 'figure'));
  }
  const chapterSections = {
    '01-07-matrices-symetriques-et-semi-definies-positives': ['Pourquoi ces matrices sont importantes','Prérequis et conventions','Formes bilinéaires et quadratiques','PSD, PD et indéfinitude','Critère spectral','Critères pratiques et tests','Décomposition de Cholesky','Matrices de Gram et covariances','Figure — de la forme quadratique aux facteurs','Vérification NumPy reproductible','erreurs fréquentes','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-10-derivation-automatique': ['Pourquoi la dérivation automatique est au cœur','Prérequis et conventions','Graphe de calcul et dérivées locales','Mode avant','Mode arrière','Coût, dimensions et choix du mode','Mémoire, graphe et checkpointing',"Ce que AD n'est pas",'Non-lissité','Figure — propagation avant et accumulation arrière','Mini-moteurs avant et arrière','Exercices progressifs et corrigés','Synthèse, sources et limites'],
    '01-12-distributions-usuelles-en-machine-learning': ['Pourquoi choisir une loi','Notations et paramétrisations','Lois discrètes','Bernoulli : une réponse binaire','Binomiale : nombre de succès sur','Catégorielle : une classe parmi','Multinomiale : comptes par catégorie',"Poisson : compte d'événements",'Lois continues','Uniforme sur un intervalle','Exponentielle et Gamma','Bêta et Dirichlet','Normale : bruit symétrique et régression','Student-t et Laplace : queues lourdes et résidus robustes','Carte de choix','Tableau de révision','Paramétrisations en SciPy et NumPy','Bloc NumPy/SciPy reproductible','Erreurs fréquentes','Exercices progressifs et corrigés','Périmètre et limites','Sources consultées et vérification'],
    '01-16-entropie-et-theorie-de-l-information': ['Entropie discrète : une moyenne de longueurs','Entropie et codage','Entropie conditionnelle et règle de chaîne','Entropie croisée et divergence de Kullback–Leibler','Preuve de non-négativité de KL','Information mutuelle et indépendance','Inégalité de traitement des données','Entropie différentielle : la prudence sur les unités','Figure de synthèse','Liens prudents avec le machine learning','Bloc NumPy/SciPy reproductible','Erreurs fréquentes','Exercices progressifs et corrigés','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-17-divergence-de-kullback-leibler': ['Définition discrète et question de support','Définition mesure-théorique et cas continus','Non-négativité et égalité','Preuve par Jensen','Changement de base','Règle de chaîne','KL entre deux normales multivariées','Dérivation','Orientation forward/reverse et Jensen–Shannon','Deux orientations, deux questions','Jensen–Shannon : symétriser avec un mélange','Liens avec NLL et information mutuelle','Figure de synthèse','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy/SciPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-18-information-mutuelle': ['Définition par la loi jointe','Équivalences avec les entropies','Exemple : canal binaire symétrique','Information mutuelle conditionnelle','règles de chaîne','Exemple de synergie par XOR','Cas gaussien bivarié','Inégalité de traitement des données','Représentations et InfoNCE','Les méthodes contrastives','Figure de synthèse','Bloc NumPy/SciPy reproductible','Erreurs fréquentes','Exercices progressifs et corrigés','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-21-methodes-numeriques': ['Nombres flottants et erreurs élémentaires','Annulation et forme stable','Conditionnement du problème et stabilité de l’algorithme','Conditionnement','Résidu, erreur avant et erreur arrière','Conditionnement et algorithme','Recherche de racines','Dichotomie : garantie par encadrement','Newton : rapide mais local','Différences finies : le pas est un compromis','Optimisation numérique','Descente de gradient et choix du pas','Newton et recherche linéaire','Arrêt et échelle','Figure de synthèse','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy/SciPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-22-equations-differentielles-ordinaires': ['Problème de Cauchy et existence locale','Euler explicite : dérivation et ordre','Runge–Kutta classique d’ordre 4','Stabilité absolue sur l’équation test','Euler implicite et preuve d’A-stabilité','Pas adaptatif et rigidité','Applications avec prudence','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy/SciPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-23-processus-stochastiques-et-mouvement-brownien': ['Processus, lois finidimensionnelles et information au cours du temps','Filtration et adaptation','Chaînes de Markov et transitions','Mouvement brownien standard','Démonstration de la covariance','Loi de transition et propriété de Markov','Échelle, dérive et diffusivité','Trajectoires et martingale','Simulation discrète','Figure de synthèse','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-24-introduction-aux-equations-differentielles-stochastiques': ['Cadre probabiliste et sens de l’équation','Définition sur des processus simples','Espérance nulle','Isométrie d’Itô','Pourquoi apparaît un terme de variance','Formule d’Itô : dérivation et interprétation','Existence et unicité','Euler–Maruyama','Couplage des pas et convergence forte','Convergence faible','Mouvement Brownien géométrique','Ornstein–Uhlenbeck','Exercices progressifs et corrigés','Bloc NumPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '01-25-calcul-numerique-en-precision-finie': ['Modèle flottant normalisé','Epsilon machine, unité d’arrondi et ULP','Pourquoi $0{,}1$ n’est pas exactement représentable','Annulation et reformulations stables','Somme flottante : non-associativité et compensation','Sommation de Kahan','FP16, bfloat16 et FP32','Précision mixte et loss scaling','Formules stables en probabilités','Réductions GPU et reproductibilité','Tests avec tolérance','Figure : origine et traitement des écarts','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
    '02-01-formalisation-mathematique-de-l-apprentissage-supervise': ['Espaces de données et loi jointe','Tâche, modèle, prédiction et perte','Risque populationnel et risque empirique','Démonstration : absence de biais pour un paramètre fixé','Paramètre appris sur l’échantillon','Objectifs d’apprentissage, régularisation et algorithme','Entraînement, validation, test et fuite de données','Généralisation, écart et borne de Hoeffding','Une borne simple, sous hypothèses explicites','Exemple de gap observé','Décalage de distribution et portée des conclusions','Exemple calculé : régression linéaire','Figure : du modèle à l’évaluation','Erreurs fréquentes','Exercices progressifs et corrigés','Bloc NumPy reproductible','Périmètre et limites','Sources consultées et liens vérifiés'],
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
  for (const name of retiredMarkdownCourseNames) assert.doesNotMatch(app, new RegExp(`${name}\\.md`));
  const homework = await readFile(new URL('../homework.js', import.meta.url), 'utf8');
  assert.match(html, /lang="fr"/);
  assert.match(html, /app\.js/);
  assert.match(app, /fetch\(RESOURCE\('content\/catalog\.json'\)\)/);
  assert.match(app, /content\/courses\/index\.json/);
  assert.match(app, /buildCourseRouteMap\(index\.modules\)/);
  assert.ok(app.includes('#\\/chapitre\\/'));
  assert.match(app, /aria-label="Schéma de flux décrit dans le chapitre"/);
  assert.doesNotMatch(app, /Schéma du mécanisme d’attention à partir de la source Markdown/);
  assert.match(app, /content\/transformers\/self-attention\.md/);
  assert.match(app, /content\/mathematiques\/matrices-symetriques-semi-definies-positives\.md/);
  assert.match(app, /content\/mathematiques\/derivation-automatique\.md/);
  assert.match(app, /content\/mathematiques\/distributions-usuelles-machine-learning\.md/);
  assert.match(app, /content\/mathematiques\/entropie-et-theorie-de-l-information\.md/);
  assert.match(app, /content\/mathematiques\/divergence-de-kullback-leibler\.md/);
  assert.match(app, /content\/mathematiques\/information-mutuelle\.md/);
  assert.match(app, /content\/mathematiques\/methodes-numeriques\.md/);
  assert.match(app, /content\/mathematiques\/equations-differentielles-ordinaires\.md/);
  assert.match(app, /content\/mathematiques\/processus-stochastiques-mouvement-brownien\.md/);
  assert.match(app, /content\/mathematiques\/introduction-equations-differentielles-stochastiques\.md/);
  assert.match(app, /content\/mathematiques\/calcul-numerique-precision-finie\.md/);
  assert.doesNotMatch(app, /content\/fondements-deep-learning\/(initialisation-xavier-he|vanishing-exploding-gradients)\.md/);
  assert.match(app, /content\/fondements-deep-learning\/batchnorm-layernorm-rmsnorm\.md/);
  assert.match(app, /content\/fondements-deep-learning\/reseaux-residuels\.md/);
  assert.doesNotMatch(app, /content\/fondements-deep-learning\/(formalisation-mathematique-apprentissage-supervise|reseaux-multicouches|graphe-calcul-retropropagation|fonctions-de-cout|regularisation-dropout)\.md/);
  assert.match(app, /content\/fondements-deep-learning\/biais-inductifs\.md/);
  assert.match(app, /homework\.js/);
  assert.match(homework, /Chaînes de Markov et diffusion brownienne/);
  assert.match(homework, /content\/devoirs\/processus-stochastiques/);
  const staticIds = new Set([...html.matchAll(/id="([^"]+)"/g)].map(([, id]) => id));
  const startupListeners = [...app.matchAll(/document\.querySelector\('#([^']+)'\)\.addEventListener/g)].map(([, id]) => id);
  assert.ok(startupListeners.length > 0);
  for (const id of startupListeners) assert.ok(staticIds.has(id), `écouteur de démarrage sur un élément absent du HTML initial: #${id}`);
});

test('la leçon regroupée sur les échelles couvre Xavier, He et la dérive des gradients sans page Markdown', async () => {
  const module = JSON.parse(await readFile(new URL('../content/courses/02-07-echelles-initialisation-gradients.json', import.meta.url), 'utf8'));
  const source = JSON.stringify(module);
  assert.deepEqual(module.chapterIds, ['02-07-initialisation-xavier-et-he', '02-08-vanishing-et-exploding-gradients']);
  assert.match(source, /0\{,}9\^\{50\}/);
  assert.match(source, /1\{,}1\^\{50\}/);
  assert.match(source, /fan-in/);
  assert.match(source, /fan-out/);
  assert.match(source, /second moment/);
  assert.match(source, /gradient/);
  assert.ok(module.blocks.some((block) => block.type === 'figure' && block.src === 'content/illustrations/signal-scale-in-deep-network.svg'));
  assert.equal(await (async () => { try { await readFile(new URL('../content/fondements-deep-learning/initialisation-xavier-he.md', import.meta.url)); return true; } catch { return false; } })(), false);
  assert.equal(await (async () => { try { await readFile(new URL('../content/fondements-deep-learning/vanishing-exploding-gradients.md', import.meta.url)); return true; } catch { return false; } })(), false);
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
