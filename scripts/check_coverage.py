#!/usr/bin/env python3
"""Vérifie l'inventaire et les livrables réellement présents (stdlib uniquement)."""
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
with (ROOT / 'COVERAGE.csv').open(newline='', encoding='utf-8') as stream:
    rows = list(csv.DictReader(stream))

assert len(rows) == 423, f"423 chapitres attendus, {len(rows)} trouvés"
assert all(None not in row and all(value is not None for value in row.values()) for row in rows), 'COVERAGE.csv contient une ligne avec un nombre de champs invalide'
ids = [row['chapitre_id'] for row in rows]
assert len(set(ids)) == len(ids), 'IDs de chapitre non uniques'
assert {row['matiere_id'] for row in rows} == {f'{i:02}' for i in range(1, 17)}

attention = next(row for row in rows if row['chapitre_id'] == '05.08')
assert 'revue scientifique indépendante acceptée' in attention['statut']
assert (ROOT / 'content/transformers/self-attention.md').is_file()
vector = next(row for row in rows if row['chapitre_id'] == '01.01')
assert 'revue scientifique indépendante acceptée' in vector['statut']
assert (ROOT / 'content/mathematiques/espaces-vectoriels-transformations-lineaires.md').is_file()
matrix = next(row for row in rows if row['chapitre_id'] == '01.02')
assert 'revue scientifique indépendante acceptée' in matrix['statut']
assert (ROOT / 'content/mathematiques/calcul-matriciel-tenseurs.md').is_file()
tensor = next(row for row in rows if row['chapitre_id'] == '01.03')
assert 'revue scientifique indépendante acceptée' in tensor['statut']
assert (ROOT / 'content/mathematiques/produit-tensoriel-conventions-indices.md').is_file()
norms = next(row for row in rows if row['chapitre_id'] == '01.04')
assert 'revue scientifique indépendante acceptée' in norms['statut']
assert (ROOT / 'content/mathematiques/normes-vectorielles-matricielles.md').is_file()
eigen = next(row for row in rows if row['chapitre_id'] == '01.05')
assert 'revue scientifique indépendante acceptée' in eigen['statut']
assert (ROOT / 'content/mathematiques/valeurs-propres-vecteurs-propres.md').is_file()
svd = next(row for row in rows if row['chapitre_id'] == '01.06')
assert 'revue scientifique indépendante acceptée' in svd['statut']
assert (ROOT / 'content/mathematiques/decomposition-valeurs-singulieres.md').is_file()
psd = next(row for row in rows if row['chapitre_id'] == '01.07')
assert 'deux revues scientifiques indépendantes acceptées' in psd['statut']
assert (ROOT / 'content/mathematiques/matrices-symetriques-semi-definies-positives.md').is_file()
matrix_calculus = next(row for row in rows if row['chapitre_id'] == '01.08')
assert 'revue scientifique indépendante acceptée' in matrix_calculus['statut']
assert (ROOT / 'content/mathematiques/calcul-differentiel-matriciel.md').is_file()
jacobians = next(row for row in rows if row['chapitre_id'] == '01.09')
assert 'deux revues scientifiques indépendantes acceptées' in jacobians['statut']
assert (ROOT / 'content/mathematiques/jacobiennes-hessiennes.md').is_file()
autodiff = next(row for row in rows if row['chapitre_id'] == '01.10')
assert 'revue scientifique indépendante acceptée' in autodiff['statut']
assert (ROOT / 'content/mathematiques/derivation-automatique.md').is_file()
probability = next(row for row in rows if row['chapitre_id'] == '01.11')
assert 'revue scientifique indépendante acceptée' in probability['statut']
assert (ROOT / 'content/mathematiques/probabilites-multivariees.md').is_file()
distributions = next(row for row in rows if row['chapitre_id'] == '01.12')
assert 'revue scientifique indépendante acceptée' in distributions['statut']
assert (ROOT / 'content/mathematiques/distributions-usuelles-machine-learning.md').is_file()
conditional_expectation = next(row for row in rows if row['chapitre_id'] == '01.13')
assert 'revue scientifique indépendante acceptée' in conditional_expectation['statut']
assert (ROOT / 'content/mathematiques/esperance-conditionnelle.md').is_file()
estimation = next(row for row in rows if row['chapitre_id'] == '01.14')
assert 'revue scientifique indépendante acceptée' in estimation['statut']
assert (ROOT / 'content/mathematiques/estimation-statistique.md').is_file()
maximum_likelihood = next(row for row in rows if row['chapitre_id'] == '01.15')
assert 'revue scientifique indépendante acceptée' in maximum_likelihood['statut']
assert (ROOT / 'content/mathematiques/maximum-vraisemblance-et-map.md').is_file()
entropy = next(row for row in rows if row['chapitre_id'] == '01.16')
assert 'revue scientifique indépendante acceptée' in entropy['statut']
assert (ROOT / 'content/mathematiques/entropie-et-theorie-de-l-information.md').is_file()
kl = next(row for row in rows if row['chapitre_id'] == '01.17')
assert 'revue scientifique indépendante acceptée' in kl['statut']
assert (ROOT / 'content/mathematiques/divergence-de-kullback-leibler.md').is_file()
mutual_information = next(row for row in rows if row['chapitre_id'] == '01.18')
assert 'revue scientifique indépendante acceptée' in mutual_information['statut']
assert (ROOT / 'content/mathematiques/information-mutuelle.md').is_file()
optimization = next(row for row in rows if row['chapitre_id'] == '01.19')
assert 'revue scientifique indépendante acceptée' in optimization['statut']
assert (ROOT / 'content/mathematiques/optimisation-convexe-non-convexe.md').is_file()
lagrange = next(row for row in rows if row['chapitre_id'] == '01.20')
assert 'revue scientifique indépendante acceptée' in lagrange['statut']
assert (ROOT / 'content/mathematiques/multiplicateurs-de-lagrange.md').is_file()
numerical_methods = next(row for row in rows if row['chapitre_id'] == '01.21')
assert 'revue scientifique indépendante acceptée' in numerical_methods['statut']
assert (ROOT / 'content/mathematiques/methodes-numeriques.md').is_file()
ordinary_differential_equations = next(row for row in rows if row['chapitre_id'] == '01.22')
assert 'revue scientifique indépendante acceptée' in ordinary_differential_equations['statut']
assert (ROOT / 'content/mathematiques/equations-differentielles-ordinaires.md').is_file()
stochastic_processes = next(row for row in rows if row['chapitre_id'] == '01.23')
assert 'revue scientifique indépendante acceptée' in stochastic_processes['statut']
assert (ROOT / 'content/mathematiques/processus-stochastiques-mouvement-brownien.md').is_file()
stochastic_odes = next(row for row in rows if row['chapitre_id'] == '01.24')
assert 'revue scientifique indépendante acceptée' in stochastic_odes['statut']
assert (ROOT / 'content/mathematiques/introduction-equations-differentielles-stochastiques.md').is_file()
finite_precision = next(row for row in rows if row['chapitre_id'] == '01.25')
assert 'revue scientifique indépendante acceptée' in finite_precision['statut']
assert (ROOT / 'content/mathematiques/calcul-numerique-precision-finie.md').is_file()
supervised_learning = next(row for row in rows if row['chapitre_id'] == '02.01')
assert 'cours natif disponible et accepté' in supervised_learning['statut']
multilayer = next(row for row in rows if row['chapitre_id'] == '02.02')
assert 'cours natif disponible et accepté' in multilayer['statut']
activations = next(row for row in rows if row['chapitre_id'] == '02.03')
assert 'revue scientifique indépendante acceptée' in activations['statut']
assert (ROOT / 'content/fondements-deep-learning/fonctions-activation-modernes.md').is_file()
universal_approximation = next(row for row in rows if row['chapitre_id'] == '02.04')
assert 'revue scientifique indépendante acceptée' in universal_approximation['statut']
assert (ROOT / 'content/fondements-deep-learning/theoremes-approximation-universelle.md').is_file()
expressivity = next(row for row in rows if row['chapitre_id'] == '02.05')
assert 'revue scientifique indépendante acceptée' in expressivity['statut']
assert (ROOT / 'content/fondements-deep-learning/expressivite-profondeur-reseaux.md').is_file()
computation_graph = next(row for row in rows if row['chapitre_id'] == '02.06')
assert 'cours natif disponible et accepté' in computation_graph['statut']
initialization = next(row for row in rows if row['chapitre_id'] == '02.07')
assert 'cours natif disponible et accepté' in initialization['statut']
assert not (ROOT / 'content/fondements-deep-learning/initialisation-xavier-he.md').exists()
vanishing = next(row for row in rows if row['chapitre_id'] == '02.08')
assert 'cours natif disponible et accepté' in vanishing['statut']
assert not (ROOT / 'content/fondements-deep-learning/vanishing-exploding-gradients.md').exists()
cost_functions = next(row for row in rows if row['chapitre_id'] == '02.09')
assert 'cours natif disponible et accepté' in cost_functions['statut']
normalization = next(row for row in rows if row['chapitre_id'] == '02.11')
assert 'revue scientifique indépendante acceptée' in normalization['statut']
assert (ROOT / 'content/fondements-deep-learning/batchnorm-layernorm-rmsnorm.md').is_file()
residuals = next(row for row in rows if row['chapitre_id'] == '02.10')
assert 'revue scientifique indépendante acceptée' in residuals['statut']
assert (ROOT / 'content/fondements-deep-learning/reseaux-residuels.md').is_file()
regularization = next(row for row in rows if row['chapitre_id'] == '02.12')
assert 'cours natif disponible et accepté' in regularization['statut']
assert regularization['DM'] == 'oui' and regularization['corrigé'] == 'oui'
assert regularization['pdf'].startswith('oui')
for name in ('enonce.tex', 'corrige.tex', 'enonce.pdf', 'corrige.pdf', 'verifier_calculs.py', 'README.md'):
    data = (ROOT / 'content/devoirs/regularisation-dropout' / name).read_bytes()
    assert len(data) > 1_000, f'DM régularisation/dropout {name} absent ou invalide'
for name in ('enonce.pdf', 'corrige.pdf'):
    data = (ROOT / 'content/devoirs/regularisation-dropout' / name).read_bytes()
    assert data.startswith(b'%PDF-'), f'DM régularisation/dropout {name} absent ou invalide'
inductive_biases = next(row for row in rows if row['chapitre_id'] == '02.13')
assert 'revue scientifique indépendante acceptée' in inductive_biases['statut']
assert (ROOT / 'content/fondements-deep-learning/biais-inductifs.md').is_file()
capacity = next(row for row in rows if row['chapitre_id'] == '02.14')
assert 'cours natif disponible et accepté' in capacity['statut']
course_index = json.loads((ROOT / 'content/courses/index.json').read_text(encoding='utf-8'))
assert len(course_index['modules']) == 4, 'quatre unités natives regroupées sont attendues'
course_routes = {}
for entry in course_index['modules']:
    assert entry['path'].startswith('content/courses/') and entry['path'].endswith('.json')
    module = json.loads((ROOT / entry['path']).read_text(encoding='utf-8'))
    assert module['id'] == entry['id'] and module['chapterIds'] == entry['chapterIds']
    assert len(set(module['chapterIds'])) == len(module['chapterIds'])
    assert all(chapter_id not in course_routes for chapter_id in module['chapterIds'])
    for chapter_id in module['chapterIds']:
        course_routes[chapter_id] = entry['path']
    assert [block['type'] for block in module['blocks']].count('figure') >= 1
    assert all((ROOT / block['src']).is_file() for block in module['blocks'] if block['type'] == 'figure' and block['src'].startswith('content/'))
assert set(course_routes) == {
    '02-01-formalisation-mathematique-de-l-apprentissage-supervise',
    '02-14-capacite-et-complexite-des-modeles',
    '02-02-reseaux-multicouches',
    '02-06-graphe-de-calcul-et-retropropagation',
    '02-07-initialisation-xavier-et-he',
    '02-08-vanishing-et-exploding-gradients',
    '02-09-fonctions-de-cout',
    '02-12-regularisation-et-dropout',
}
assert not (ROOT / 'content/fondements-deep-learning/formalisation-mathematique-apprentissage-supervise.md').exists()
assert not (ROOT / 'content/fondements-deep-learning/fonctions-de-cout.md').exists()
assert not (ROOT / 'content/fondements-deep-learning/regularisation-dropout.md').exists()
assert not (ROOT / 'content/fondements-deep-learning/reseaux-multicouches.md').exists()
assert not (ROOT / 'content/fondements-deep-learning/graphe-calcul-retropropagation.md').exists()
assert not (ROOT / 'content/fondements-deep-learning/initialisation-xavier-he.md').exists()
assert not (ROOT / 'content/fondements-deep-learning/vanishing-exploding-gradients.md').exists()
pipeline_svg = ROOT / 'content/illustrations/supervised-evaluation-pipeline.svg'
assert pipeline_svg.is_file() and 'prefers-reduced-motion' in pipeline_svg.read_text(encoding='utf-8')
assert (ROOT / 'content/illustrations/network-forward-backward.svg').is_file()
assert (ROOT / 'content/illustrations/signal-scale-in-deep-network.svg').is_file()
vit = next(row for row in rows if row['chapitre_id'] == '04.18')
assert 'cours non rédigé' in vit['statut']
assert vit['DM'] == 'oui' and vit['corrigé'] == 'oui' and vit['pdf'].startswith('oui')

brownian_assignment = next(row for row in rows if row['chapitre_id'] == '01.23')
assert brownian_assignment['DM'] == 'oui' and brownian_assignment['corrigé'] == 'oui'
assert brownian_assignment['pdf'].startswith('oui')
for name in ('enonce.pdf', 'corrige.pdf'):
    data = (ROOT / 'content/devoirs/processus-stochastiques' / name).read_bytes()
    assert data.startswith(b'%PDF-') and len(data) > 10_000, f'DM Brownien {name} absent ou invalide'

for name in ('enonce.pdf', 'corrige.pdf'):
    data = (ROOT / 'content/devoirs/vit-industriel' / name).read_bytes()
    assert data.startswith(b'%PDF-') and len(data) > 10_000, f'{name} absent ou invalide'

deep_learning_assignment = next(row for row in rows if row['chapitre_id'] == '02.02')
assert deep_learning_assignment['DM'] == 'oui' and deep_learning_assignment['corrigé'] == 'oui'
assert deep_learning_assignment['pdf'].startswith('oui')
assert all(next(row for row in rows if row['chapitre_id'] == chapter_id)['DM'] == 'oui' for chapter_id in ('02.03', '02.04'))
for name in ('enonce.pdf', 'corrige.pdf'):
    data = (ROOT / 'content/devoirs/fondements-deep-learning' / name).read_bytes()
    assert data.startswith(b'%PDF-') and len(data) > 10_000, f'DM fondements {name} absent ou invalide'

print(f'Coverage OK: {len(rows)} chapitres, 16 matières, IDs uniques, lignes CSV cohérentes.')
print('Contenus disponibles: 32 sources Markdown historiques; 4 unités natives regroupant 8 IDs, toutes acceptées; Self-attention, 25 cours de mathématiques et 6 cours de fondements encore historiques; quatre devoirs et huit PDFs présents.')
