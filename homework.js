const HOMEWORK_FILES = ['enonce.pdf', 'corrige.pdf', 'enonce.tex', 'corrige.tex'];

const HOMEWORK_ASSIGNMENTS = [
  {
    directory: 'content/devoirs/vit-industriel',
    kind: 'DM · COMPUTER VISION · VALIDÉ PAR RELECTURE INDÉPENDANTE',
    title: 'Dimensionner un Vision Transformer industriel',
    description: 'Étude originale de détection de défauts, tokens, attention, calculs et choix d’architecture. Les performances comparées sont explicitement simulées.',
    readme: 'content/devoirs/vit-industriel/README.md'
  },
  {
    directory: 'content/devoirs/processus-stochastiques',
    kind: 'DM · PROCESSUS STOCHASTIQUES · VALIDÉ PAR RELECTURE INDÉPENDANTE',
    title: 'Chaînes de Markov et diffusion brownienne',
    description: 'Transitions, covariance du Brownien, variation quadratique et vérification Monte-Carlo avec sujet et corrigé LaTeX séparés.',
    readme: 'content/devoirs/processus-stochastiques/README.md'
  },
  {
    directory: 'content/devoirs/fondements-deep-learning',
    kind: 'DM · FONDEMENTS DU DEEP LEARNING · VALIDÉ PAR RELECTURE INDÉPENDANTE',
    title: 'Réseaux, activations et approximation universelle',
    description: 'Propagation, rétropropagation, GELU, interpolation ReLU de x² et portée des théorèmes; sujet et corrigé LaTeX séparés.',
    readme: 'content/devoirs/fondements-deep-learning/README.md'
  },
  {
    directory: 'content/devoirs/regularisation-dropout',
    kind: 'DM · RÉGULARISATION ET DROPOUT · VALIDÉ PAR RELECTURE INDÉPENDANTE',
    title: 'Régularisation, dropout et sélection de modèle',
    description: 'Réductions de perte, L1/L2 et MAP, moments du dropout inversé, SGD/AdamW, arrêt anticipé, fuites et augmentation; PDFs LaTeX séparés.',
    readme: 'content/devoirs/regularisation-dropout/README.md'
  }
];

const LABELS = {
  'enonce.pdf': 'Énoncé PDF',
  'corrige.pdf': 'Corrigé PDF',
  'enonce.tex': 'Source LaTeX · énoncé',
  'corrige.tex': 'Source LaTeX · corrigé'
};

export async function listAvailableHomework(fetchHead, resolvePath = (path) => path) {
  const entries = await Promise.all(HOMEWORK_ASSIGNMENTS.map(async (assignment) => {
    const checked = await Promise.all(HOMEWORK_FILES.map(async (file) => {
      const relativePath = `${assignment.directory}/${file}`;
      try {
        const response = await fetchHead(relativePath);
        return response?.ok ? { file, path: resolvePath(relativePath) } : null;
      } catch {
        return null;
      }
    }));
    if (!checked.every(Boolean)) return null;
    return {
      assignment: { ...assignment, readme: resolvePath(assignment.readme) },
      files: checked
    };
  }));
  return entries.filter(Boolean);
}

export function renderHomeworkEntries(entries) {
  if (!entries.length) return '<p class="empty-note">Aucun devoir complet n’est disponible pour le moment.</p>';
  return entries.map(({ assignment, files }) => `<article class="library-entry"><span class="section-kicker">${assignment.kind}</span><h3>${assignment.title}</h3><p>${assignment.description}</p>${files.map(({ file, path }) => `<a href="${path}" download>${LABELS[file]} ↘</a>`).join('<br/>')}<br/><a href="${assignment.readme}" target="_blank" rel="noreferrer">Vérifications, hypothèses et références ↗</a></article>`).join('');
}

export { HOMEWORK_ASSIGNMENTS, HOMEWORK_FILES };
