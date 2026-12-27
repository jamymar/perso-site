import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { nativeCourseToc, renderNativeCourse, validateNativeCourse } from '../course-renderer.js';

const course = JSON.parse(await readFile(new URL('../content/courses/02-14-capacite-complexite.json', import.meta.url), 'utf8'));

test('le module 02.14 suit la trame native et référence une figure SVG lisible', async () => {
  assert.deepEqual(validateNativeCourse(course), []);
  assert.equal(course.id, '02-14-capacite-et-complexite-des-modeles');
  assert.equal(course.duration, '10 min');
  assert.deepEqual(course.blocks.map((block) => block.type), ['intro', 'figure', 'idea', 'example', 'proof', 'check', 'recap', 'sources']);
  const svg = await readFile(new URL('../content/illustrations/capacity-generalization.svg', import.meta.url), 'utf8');
  assert.match(svg, /<svg\b/);
  assert.match(svg, /<title\b/);
  assert.match(svg, /<desc\b/);
  assert.match(svg, /@keyframes capacity-sweep/);
  assert.match(svg, /prefers-reduced-motion:\s*reduce/);
  assert.match(svg, /meilleure erreur d’entraînement possible/);
  const ideaText = JSON.stringify(course.blocks.find((block) => block.type === 'idea'));
  assert.match(ideaText, /meilleure erreur d’entraînement possible/);
  assert.match(ideaText, /algorithme réel peut ne pas l’atteindre/);
});

test('le rendu natif affiche les étapes, les formules et un contrôle accessible', () => {
  const html = renderNativeCourse(course);
  assert.match(html, /class="lesson-question"/);
  assert.match(html, /class="lesson-figure"/);
  assert.match(html, /class="lesson-block lesson-example"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /data-correct-index="0"/);
  assert.match(html, /\\\[/);
  assert.match(html, /Bartlett, Harvey, Liaw et Mehrabian/);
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
  assert.deepEqual(validateNativeCourse({ id: 'incomplet', blocks: 'texte' }).slice(0, 2), ['titre manquant', 'durée manquante']);
  assert.ok(validateNativeCourse({ id: 'incomplet', blocks: 'texte' }).includes('au moins cinq blocs pédagogiques sont requis'));
  assert.ok(validateNativeCourse({ ...course, blocks: [null] }).some((error) => error.includes('type non pris en charge')));
});

test('le rendu échappe le texte fourni par un module', () => {
  const unsafe = { ...course, question: '<script>alert(1)</script>' };
  assert.match(renderNativeCourse(unsafe), /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(renderNativeCourse(unsafe), /<script>/);
});
