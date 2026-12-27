import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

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
  assert.deepEqual(available.map((c) => c.id), ['05-08-self-attention']);
  const source = await readFile(new URL('../content/transformers/self-attention.md', import.meta.url), 'utf8');
  assert.match(source, /^---\n[\s\S]*?\n---/);
  for (const section of ['Motivation','Prérequis','Objectifs pédagogiques','Intuition','Formalisation','Démonstration','Exemple numérique','Implémentation','Analyse critique','Erreurs fréquentes','Synthèse','Exercices','Pour aller plus loin']) assert.ok(source.includes(section), `Section absente: ${section}`);
});

test('le code et les sources sont présents sans référence locale cassée', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
  assert.match(html, /lang="fr"/);
  assert.match(html, /app\.js/);
  assert.match(app, /fetch\(RESOURCE\('content\/catalog\.json'\)\)/);
  assert.match(app, /content\/transformers\/self-attention\.md/);
});

test('le devoir ViT possède des sources LaTeX et deux PDFs réels séparés', async () => {
  for (const file of ['enonce.tex', 'corrige.tex', 'enonce.pdf', 'corrige.pdf', 'verifier_calculs.py']) {
    const data = await readFile(new URL(`../content/devoirs/vit-industriel/${file}`, import.meta.url));
    assert.ok(data.byteLength > 1000, `${file} semble vide ou absent`);
    if (file.endsWith('.pdf')) assert.equal(data.subarray(0, 5).toString(), '%PDF-');
  }
});
