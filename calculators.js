export function denseParameterCount(inputWidth, outputWidth, bias = true) {
  if (![inputWidth, outputWidth].every(Number.isInteger) || inputWidth < 1 || outputWidth < 1) throw new RangeError('Dimensions de couche invalides.');
  return inputWidth * outputWidth + (bias ? outputWidth : 0);
}

export function estimateViT({ resolution, patch, channels = 3, width, heads, layers, classes = 1000, mlpRatio = 4 }) {
  const values = [resolution, patch, channels, width, heads, layers, classes, mlpRatio];
  if (!values.every(Number.isInteger) || values.some((v) => v < 1)) throw new RangeError('Les dimensions doivent être des entiers strictement positifs.');
  if (resolution % patch !== 0) throw new RangeError('La résolution doit être divisible par la taille des patches.');
  if (width % heads !== 0) throw new RangeError('La dimension D doit être divisible par le nombre de têtes.');
  const patches = (resolution / patch) ** 2;
  const tokens = patches + 1;
  const flatPatch = patch ** 2 * channels;
  const headWidth = width / heads;
  const patchEmbeddingParams = flatPatch * width + width;
  const classAndPositionParams = width + tokens * width + 2 * width; // token CLS, positions apprises et LayerNorm final.
  // Q,K,V + sortie: 4D² + 4D; MLP 4D: 8D² + 5D; 2 LayerNorm: 4D.
  const blockParams = 12 * width ** 2 + 13 * width;
  const classifierParams = width * classes + classes;
  const parameters = patchEmbeddingParams + classAndPositionParams + layers * blockParams + classifierParams;
  // MAC count: projections (4ND²), MLP (8ND²), attention QKᵀ and AV (2N²D).
  const macPerLayer = 12 * tokens * width ** 2 + 2 * tokens ** 2 * width;
  const flops = 2 * layers * macPerLayer;
  return { patches, tokens, flatPatch, headWidth, attentionScores: heads * tokens ** 2, attentionScoresPerHead: tokens ** 2, parameters, flops, blockParams, macPerLayer };
}

export function estimateTrainingMemory({ parameters, bytesPerWeight, batch, tokens, width, layers, heads, activationBytes = bytesPerWeight }) {
  const values = [parameters, bytesPerWeight, batch, tokens, width, layers, heads, activationBytes];
  if (!values.every(Number.isFinite) || values.some((v) => v <= 0)) throw new RangeError('Toutes les dimensions mémoire doivent être positives.');
  const weights = parameters * bytesPerWeight;
  const gradients = parameters * bytesPerWeight;
  const adamMoments = parameters * 8; // deux moments FP32; paramètres conservés dans le dtype estimé.
  const activations = batch * tokens * width * layers * activationBytes;
  const attentionScores = batch * heads * tokens ** 2 * activationBytes;
  return { weights, gradients, adamMoments, activations, attentionScores, total: weights + gradients + adamMoments + activations + attentionScores };
}

export function mlpDimensions(widths) {
  if (!Array.isArray(widths) || widths.length < 2 || widths.some((v) => !Number.isInteger(v) || v < 1)) throw new RangeError('Il faut au moins deux largeurs entières positives.');
  return widths.slice(0, -1).map((input, i) => ({ input, output: widths[i + 1], parameters: denseParameterCount(input, widths[i + 1]) }));
}

export function causalAttentionWeights(embeddings, queryIndex) {
  if (!Array.isArray(embeddings) || !embeddings.length || !Number.isInteger(queryIndex) || queryIndex < 0 || queryIndex >= embeddings.length) throw new RangeError('Séquence ou position requête invalide.');
  const d = embeddings[queryIndex].length;
  if (d < 1 || embeddings.some((v) => v.length !== d)) throw new RangeError('Les embeddings doivent avoir une dimension commune non nulle.');
  const q = embeddings[queryIndex];
  const scores = embeddings.map((k, j) => j <= queryIndex ? q.reduce((sum, x, r) => sum + x * k[r], 0) / Math.sqrt(d) : -Infinity);
  const max = Math.max(...scores.filter(Number.isFinite));
  const exps = scores.map((s) => Number.isFinite(s) ? Math.exp(s - max) : 0);
  const sum = exps.reduce((a, b) => a + b, 0);
  return { scores, weights: exps.map((x) => x / sum) };
}
