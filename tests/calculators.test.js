import test from 'node:test';
import assert from 'node:assert/strict';
import { denseParameterCount, estimateViT, estimateTrainingMemory, mlpDimensions, causalAttentionWeights } from '../calculators.js';

test('ViT-B/16 à 224 px donne les dimensions attendues', () => {
  const result = estimateViT({ resolution: 224, patch: 16, channels: 3, width: 768, heads: 12, layers: 12, classes: 1000 });
  assert.equal(result.patches, 196);
  assert.equal(result.tokens, 197);
  assert.equal(result.flatPatch, 768);
  assert.equal(result.headWidth, 64);
  assert.equal(result.attentionScoresPerHead, 197 * 197);
  assert.equal(result.attentionScores, 12 * 197 * 197);
  assert.equal(result.parameters, 86_567_656);
});

test('les scores attention croissent avec le carré du nombre de tokens', () => {
  const small = estimateViT({ resolution: 224, patch: 16, width: 768, heads: 12, layers: 12 });
  const large = estimateViT({ resolution: 1024, patch: 16, width: 768, heads: 12, layers: 12 });
  assert.equal(large.tokens, 4097);
  assert.equal(large.attentionScoresPerHead, 4097 ** 2);
  assert.ok(large.attentionScoresPerHead / small.attentionScoresPerHead > 400);
});

test('paramètres denses et dimensions MLP incluent les biais', () => {
  assert.equal(denseParameterCount(12, 5), 65);
  assert.equal(denseParameterCount(12, 5, false), 60);
  assert.deepEqual(mlpDimensions([12, 5, 2]), [
    { input: 12, output: 5, parameters: 65 },
    { input: 5, output: 2, parameters: 12 }
  ]);
});

test('l’attention causale normalise les poids et annule le futur', () => {
  const keys = [[1,0],[.7,.3],[.2,.9],[-.2,.8],[.8,-.4]];
  const row = causalAttentionWeights(keys, 2);
  assert.ok(Math.abs(row.weights.reduce((a,b)=>a+b,0)-1) < 1e-12);
  assert.equal(row.weights[3], 0);
  assert.equal(row.weights[4], 0);
  assert.ok(row.weights.slice(0,3).every((x)=>x>0));
});

test('estimateur mémoire explicite poid, gradient, moments, activations et scores', () => {
  const m = estimateTrainingMemory({ parameters: 1_000_000, bytesPerWeight: 2, batch: 1, tokens: 10, width: 8, layers: 2, heads: 2 });
  assert.equal(m.weights, 2_000_000);
  assert.equal(m.gradients, 2_000_000);
  assert.equal(m.adamMoments, 8_000_000);
  assert.equal(m.activations, 320);
  assert.equal(m.attentionScores, 400);
  assert.equal(m.total, 12_000_720);
});

test('les configurations impossibles échouent explicitement', () => {
  assert.throws(() => estimateViT({ resolution: 225, patch: 16, width: 768, heads: 12, layers: 12 }), /divisible/);
  assert.throws(() => estimateViT({ resolution: 224, patch: 16, width: 770, heads: 12, layers: 12 }), /divisible/);
  assert.throws(() => denseParameterCount(0, 5), /invalides/);
});
