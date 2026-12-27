import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { nativeCourseToc, renderNativeCourse, validateNativeCourse } from '../course-renderer.js';
import { buildCourseRouteMap } from '../course-index.js';

const courseIndex = JSON.parse(await readFile(new URL('../content/courses/index.json', import.meta.url), 'utf8'));
const course = JSON.parse(await readFile(new URL('../content/courses/02-01-erreur-observee-au-risque-futur.json', import.meta.url), 'utf8'));
const scaleCourse = JSON.parse(await readFile(new URL('../content/courses/02-07-echelles-initialisation-gradients.json', import.meta.url), 'utf8'));

test('la leçon 02.01/02.14 suit la trame native et référence une figure SVG animée', async () => {
  assert.deepEqual(validateNativeCourse(course), []);
  assert.equal(course.id, '02-01-formalisation-mathematique-de-l-apprentissage-supervise');
  assert.deepEqual(course.chapterIds, [course.id, '02-14-capacite-et-complexite-des-modeles']);
  assert.equal(course.duration, '12–15 min');
  assert.deepEqual(course.blocks.map((block) => block.type), ['intro', 'figure', 'idea', 'example', 'proof', 'check', 'recap', 'sources']);
  const svg = await readFile(new URL('../content/illustrations/supervised-evaluation-pipeline.svg', import.meta.url), 'utf8');
  assert.match(svg, /<svg\b/);
  assert.match(svg, /<title\b/);
  assert.match(svg, /<desc\b/);
  assert.match(svg, /@keyframes signal/);
  assert.match(svg, /prefers-reduced-motion:\s*reduce/);
  const ideaText = JSON.stringify(course.blocks.find((block) => block.type === 'idea'));
  assert.match(ideaText, /capacité/);
  assert.match(ideaText, /meilleure erreur train possible/);
});

test('le rendu natif affiche les étapes, les formules et un contrôle accessible', () => {
  const html = renderNativeCourse(course);
  assert.match(html, /class="lesson-question"/);
  assert.match(html, /class="lesson-figure"/);
  assert.match(html, /class="lesson-block lesson-example"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /data-correct-index="0"/);
  assert.match(html, /\\\[/);
  assert.match(html, /Stanford CS229/);
  assert.equal(nativeCourseToc(course).length, 5);
});

test('le validateur refuse une figure sans description et une réponse hors plage', () => {
  const invalid = structuredClone(course);
  invalid.blocks.find((block) => block.type === 'figure').alt = '';
  invalid.blocks.find((block) => block.type === 'check').correctIndex = 8;
  const errors = validateNativeCourse(invalid).join(' ');
  assert.match(errors, /figure, texte alternatif, légende ou attribution invalide/);
  assert.match(errors, /correctIndex invalide/);
});

test('le validateur retourne un diagnostic si le tableau de blocs manque', () => {
  const errors = validateNativeCourse({ id: 'incomplet', blocks: 'texte' });
  assert.ok(errors.includes('titre manquant'));
  assert.ok(errors.includes('durée manquante'));
  assert.ok(errors.includes('au moins cinq blocs pédagogiques sont requis'));
  assert.ok(validateNativeCourse({ ...course, blocks: [null] }).some((error) => error.includes('type non pris en charge')));
});

test('le validateur exige une liste unique de chapitres incluse dans l’identifiant canonique', () => {
  const merged = { ...course, id: '02-01-apprentissage-supervise', chapterIds: ['02-01-apprentissage-supervise', course.id] };
  assert.deepEqual(validateNativeCourse(merged), []);
  const invalid = { ...course, chapterIds: [course.id, course.id] };
  assert.ok(validateNativeCourse(invalid).some((error) => error.includes('chapterIds')));
});

test('le rendu échappe le texte fourni par un module', () => {
  const unsafe = { ...course, question: '<script>alert(1)</script>' };
  assert.match(renderNativeCourse(unsafe), /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(renderNativeCourse(unsafe), /<script>/);
});

test('le manifeste route les chapitres regroupés vers leurs leçons natives', () => {
  const routes = buildCourseRouteMap(courseIndex.modules);
  assert.equal(Object.keys(routes).length, 8);
  assert.equal(routes['02-02-reseaux-multicouches'], 'content/courses/02-02-reseaux-et-retropropagation.json');
  assert.equal(routes['02-06-graphe-de-calcul-et-retropropagation'], routes['02-02-reseaux-multicouches']);
  assert.equal(routes['02-01-formalisation-mathematique-de-l-apprentissage-supervise'], 'content/courses/02-01-erreur-observee-au-risque-futur.json');
  assert.equal(routes['02-14-capacite-et-complexite-des-modeles'], routes['02-01-formalisation-mathematique-de-l-apprentissage-supervise']);
  assert.equal(routes['02-09-fonctions-de-cout'], 'content/courses/02-09-couts-et-regularisation.json');
  assert.equal(routes['02-12-regularisation-et-dropout'], routes['02-09-fonctions-de-cout']);
  assert.equal(routes['02-07-initialisation-xavier-et-he'], 'content/courses/02-07-echelles-initialisation-gradients.json');
  assert.equal(routes['02-08-vanishing-et-exploding-gradients'], routes['02-07-initialisation-xavier-et-he']);
});

test('les cours regroupés ont un rendu et une figure SVG accessibles', async () => {
  for (const [modulePath, figurePath] of [
    ['../content/courses/02-01-erreur-observee-au-risque-futur.json', '../content/illustrations/supervised-evaluation-pipeline.svg'],
    ['../content/courses/02-02-reseaux-et-retropropagation.json', '../content/illustrations/network-forward-backward.svg'],
    ['../content/courses/02-07-echelles-initialisation-gradients.json', '../content/illustrations/signal-scale-in-deep-network.svg'],
    ['../content/courses/02-09-couts-et-regularisation.json', '../content/illustrations/loss-and-regularization-flow.svg']
  ]) {
    const module = JSON.parse(await readFile(new URL(modulePath, import.meta.url), 'utf8'));
    assert.deepEqual(validateNativeCourse(module), []);
    assert.match(renderNativeCourse(module), /class="lesson-question"/);
    assert.match(renderNativeCourse(module), /aria-live="polite"/);
    const svg = await readFile(new URL(figurePath, import.meta.url), 'utf8');
    assert.match(svg, /<svg\b/);
    assert.match(svg, /<title\b/);
    assert.match(svg, /<desc\b/);
    if (figurePath.includes('supervised-evaluation-pipeline')) {
      assert.match(svg, /H445V145H462/);
      assert.match(svg, /@keyframes signal/);
      assert.match(svg, /prefers-reduced-motion:\s*reduce/);
    }
    if (figurePath.includes('network-forward-backward')) {
      assert.match(svg, /gradient reçu : g₁ \+ g₂/);
      assert.match(svg, /M375 569H460V584H472/);
      assert.match(svg, /M375 634H460V619H472/);
    }
    if (figurePath.includes('signal-scale-in-deep-network')) {
      assert.match(svg, /Même profondeur, deux sens de circulation/);
      assert.match(svg, /facteur local 0,9 : décroît/);
      assert.match(svg, /facteur local 1,1 : croît/);
    }
  }
});

test('la leçon sur les échelles distingue les activations entrantes des sorties de la couche', () => {
  assert.deepEqual(validateNativeCourse(scaleCourse), []);
  assert.deepEqual(scaleCourse.chapterIds, ['02-07-initialisation-xavier-et-he', '02-08-vanishing-et-exploding-gradients']);
  const text = JSON.stringify(scaleCourse);
  assert.match(text, /W\^\{\(l\)\}\\\\in/);
  assert.match(text, /a_i\^\{\(l-1\)\}/);
  assert.match(text, /100\\\\times0\{,\}02\\\\times0\{,\}5=1/);
  assert.match(text, /400\\\\times0\{,\}005\\\\times0\{,\}5=1/);
  assert.match(text, /gradient aval et masque ReLU sont factorisés/);
});

test('le manifeste refuse les chemins distants et les chapitres déclarés deux fois', () => {
  const valid = { id: '02-01', chapterIds: ['02-01'], path: 'content/courses/cours.json' };
  assert.throws(() => buildCourseRouteMap([{ ...valid, path: 'https://example.test/cours.json' }]), /entrée 1 invalide/);
  assert.throws(() => buildCourseRouteMap([valid, { id: '02-02', chapterIds: ['02-02', '02-01'], path: 'content/courses/autre.json' }]), /déclaré dans plusieurs modules/);
});
