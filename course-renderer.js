const SAFE_ASSET = /^(?:content\/illustrations\/[\w./-]+|https:\/\/[^\s]+)$/;

export function escapeCourseText(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function renderParts(parts = []) {
  return parts.map((part) => {
    if (typeof part?.text === 'string') return escapeCourseText(part.text);
    if (typeof part?.math === 'string') return `<span class="math-source">\\(${escapeCourseText(part.math)}\\)</span>`;
    return '';
  }).join('');
}

function renderParagraphs(paragraphs = []) {
  return paragraphs.map((parts) => `<p>${renderParts(parts)}</p>`).join('');
}

function blockAnchor(block, index) {
  return `lesson-${String(block.id || block.title || block.type || index).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

export function nativeCourseToc(course) {
  return course.blocks
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => block.title && !['figure', 'check'].includes(block.type))
    .map(({ block, index }) => ({ id: blockAnchor(block, index), title: block.title }));
}

export function validateNativeCourse(course) {
  const errors = [];
  if (!course || typeof course !== 'object' || Array.isArray(course)) return ['le module doit être un objet JSON'];
  const paragraphsAreValid = (paragraphs) => Array.isArray(paragraphs) && paragraphs.every((paragraph) => Array.isArray(paragraph) && paragraph.every((part) => (typeof part?.text === 'string') !== (typeof part?.math === 'string')));
  if (typeof course.id !== 'string' || !course.id) errors.push('id manquant');
  if (!Array.isArray(course.chapterIds) || course.chapterIds.length < 1 || course.chapterIds.some((id) => typeof id !== 'string' || !id) || new Set(course.chapterIds).size !== course.chapterIds.length || !course.chapterIds.includes(course.id)) errors.push('chapterIds doivent contenir des identifiants uniques, dont l’id canonique');
  if (typeof course.title !== 'string' || !course.title) errors.push('titre manquant');
  if (typeof course.duration !== 'string' || !course.duration) errors.push('durée manquante');
  if (typeof course.question !== 'string' || !course.question) errors.push('question centrale manquante');
  if (!Array.isArray(course.blocks) || course.blocks.length < 5) errors.push('au moins cinq blocs pédagogiques sont requis');
  const blocks = Array.isArray(course.blocks) ? course.blocks : [];
  const supported = new Set(['intro', 'figure', 'idea', 'example', 'proof', 'check', 'recap', 'sources']);
  const checkIds = new Set();
  for (const [index, block] of blocks.entries()) {
    if (!supported.has(block?.type)) {
      errors.push(`bloc ${index + 1} : type non pris en charge`);
      continue;
    }
    if (['intro', 'idea', 'proof'].includes(block.type) && !paragraphsAreValid(block.paragraphs)) errors.push(`bloc ${index + 1} : paragraphes ou segments texte/formule invalides`);
    if (block.type === 'figure') {
      const external = /^https:\/\//.test(block.src || '');
      if (!SAFE_ASSET.test(block.src || '') || !block.alt || !block.caption || (external && (!block.source || !block.license))) errors.push(`bloc ${index + 1} : figure, texte alternatif, légende ou attribution invalide`);
    }
    if (['idea', 'proof'].includes(block.type) && block.equation !== undefined && typeof block.equation !== 'string') errors.push(`bloc ${index + 1} : formule invalide`);
    if (block.type === 'example') {
      if (!Array.isArray(block.steps) || block.steps.length < 2) errors.push(`bloc ${index + 1} : l’exemple guidé demande deux étapes au minimum`);
      else if (block.steps.some((step) => typeof step?.label !== 'string' || !paragraphsAreValid(step.paragraphs) || (step.equation !== undefined && typeof step.equation !== 'string')) || (block.result !== undefined && !paragraphsAreValid([block.result]))) errors.push(`bloc ${index + 1} : étape ou formule invalide`);
    }
    if (block.type === 'check') {
      if (!block.id || checkIds.has(block.id)) errors.push(`bloc ${index + 1} : identifiant de vérification absent ou dupliqué`);
      checkIds.add(block.id);
      if (typeof block.question !== 'string' || !Array.isArray(block.options) || block.options.length < 2 || block.options.length > 5 || block.options.some((option) => typeof option !== 'string')) errors.push(`bloc ${index + 1} : question ou options invalides`);
      if (!Number.isInteger(block.correctIndex) || block.correctIndex < 0 || block.correctIndex >= (block.options?.length || 0)) errors.push(`bloc ${index + 1} : correctIndex invalide`);
      if (typeof block.feedback !== 'string' || !block.feedback) errors.push(`bloc ${index + 1} : feedback manquant`);
    }
    if (block.type === 'recap' && (!Array.isArray(block.items) || block.items.length < 3 || block.items.length > 5 || block.items.some((item) => typeof item !== 'string'))) errors.push(`bloc ${index + 1} : le rappel doit contenir trois à cinq éléments texte`);
    if (block.type === 'sources' && (!Array.isArray(block.items) || block.items.some((item) => typeof item?.title !== 'string' || !/^https:\/\//.test(item.url || '') || (item.note !== undefined && typeof item.note !== 'string')))) errors.push(`bloc ${index + 1} : sources HTTPS commentées manquantes`);
  }
  for (const required of ['figure', 'idea', 'example', 'check', 'recap', 'sources']) {
    if (!blocks.some((block) => block?.type === required)) errors.push(`bloc requis absent : ${required}`);
  }
  return errors;
}

export function renderNativeCourse(course) {
  const blocks = course.blocks.map((block, index) => {
    const id = blockAnchor(block, index);
    if (block.type === 'intro') return `<section class="lesson-block lesson-intro" id="${id}">${block.title ? `<h2>${escapeCourseText(block.title)}</h2>` : ''}${renderParagraphs(block.paragraphs)}</section>`;
    if (block.type === 'figure') {
      const source = block.source && /^https:\/\//.test(block.source) ? ` <a href="${escapeCourseText(block.source)}" target="_blank" rel="noreferrer">Source de l’image ↗</a> · Licence : ${escapeCourseText(block.license)}` : '';
      return `<figure class="lesson-figure" id="${id}"><img src="${escapeCourseText(block.src)}" alt="${escapeCourseText(block.alt)}" loading="lazy"/><figcaption>${escapeCourseText(block.caption)}${source}</figcaption></figure>`;
    }
    if (block.type === 'idea') return `<section class="lesson-block lesson-idea" id="${id}"><span class="lesson-label">À COMPRENDRE</span><h2>${escapeCourseText(block.title)}</h2>${renderParagraphs(block.paragraphs)}${block.equation ? `<div class="lesson-equation">\\[${escapeCourseText(block.equation)}\\]</div>` : ''}${block.conditions?.length ? `<ul>${block.conditions.map((item) => `<li>${escapeCourseText(item)}</li>`).join('')}</ul>` : ''}</section>`;
    if (block.type === 'example') return `<section class="lesson-block lesson-example" id="${id}"><span class="lesson-label">ON LE FAIT ENSEMBLE</span><h2>${escapeCourseText(block.title)}</h2><ol>${block.steps.map((step) => `<li><strong>${escapeCourseText(step.label)}</strong>${renderParagraphs(step.paragraphs)}${step.equation ? `<div class="lesson-equation">\\[${escapeCourseText(step.equation)}\\]</div>` : ''}</li>`).join('')}</ol>${block.result ? `<p class="lesson-result"><strong>Résultat :</strong> ${renderParts(block.result)}</p>` : ''}</section>`;
    if (block.type === 'proof') return `<details class="lesson-proof" id="${id}"><summary>${escapeCourseText(block.title)}</summary>${renderParagraphs(block.paragraphs)}${block.equation ? `<div class="lesson-equation">\\[${escapeCourseText(block.equation)}\\]</div>` : ''}</details>`;
    if (block.type === 'check') return `<form class="lesson-check" data-check-id="${escapeCourseText(block.id)}" data-correct-index="${block.correctIndex}" data-feedback="${escapeCourseText(block.feedback)}"><fieldset><legend>${escapeCourseText(block.question)}</legend>${block.options.map((option, optionIndex) => `<label><input type="radio" name="${escapeCourseText(course.id)}-${escapeCourseText(block.id)}" value="${optionIndex}"/> ${escapeCourseText(option)}</label>`).join('')}</fieldset><button class="button" type="button" data-action="lesson-check" data-id="${escapeCourseText(block.id)}">Vérifier</button><p class="lesson-check-result" aria-live="polite"></p></form>`;
    if (block.type === 'recap') return `<aside class="lesson-recap" id="${id}"><span class="lesson-label">À RETENIR</span><h2>${escapeCourseText(block.title || 'Les trois idées')}</h2><ul>${block.items.map((item) => `<li>${escapeCourseText(item)}</li>`).join('')}</ul></aside>`;
    if (block.type === 'sources') return `<section class="lesson-sources" id="${id}"><h2>${escapeCourseText(block.title || 'Pour aller plus loin')}</h2><ul>${block.items.map((item) => `<li><a href="${escapeCourseText(item.url)}" target="_blank" rel="noreferrer">${escapeCourseText(item.title)} ↗</a>${item.note ? `<p>${escapeCourseText(item.note)}</p>` : ''}</li>`).join('')}</ul></section>`;
    return '';
  }).join('');
  return `<div class="native-lesson"><section class="lesson-question"><span class="lesson-label">LA QUESTION</span><p>${escapeCourseText(course.question)}</p><span class="lesson-duration">${escapeCourseText(course.duration)}</span></section>${blocks}</div>`;
}
