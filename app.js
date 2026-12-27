import { estimateViT, denseParameterCount, estimateTrainingMemory, mlpDimensions, causalAttentionWeights } from './calculators.js';
import { listAvailableHomework, renderHomeworkEntries } from './homework.js';
import { nativeCourseToc, renderNativeCourse, validateNativeCourse } from './course-renderer.js';
import { buildCourseRouteMap } from './course-index.js';

const APP_ROOT = new URL('.', location.href);
const RESOURCE = (path) => new URL(path, APP_ROOT).toString();
const STORAGE_KEY = 'meridien.progress.v1';
const CHAPTER_FILES = {
  '01-01-espaces-vectoriels-et-transformations-lineaires': 'content/mathematiques/espaces-vectoriels-transformations-lineaires.md',
  '01-02-calcul-matriciel-et-tenseurs': 'content/mathematiques/calcul-matriciel-tenseurs.md',
  '01-03-produit-tensoriel-et-conventions-d-indices': 'content/mathematiques/produit-tensoriel-conventions-indices.md',
  '01-04-normes-vectorielles-et-matricielles': 'content/mathematiques/normes-vectorielles-matricielles.md',
  '01-05-valeurs-propres-et-vecteurs-propres': 'content/mathematiques/valeurs-propres-vecteurs-propres.md',
  '01-06-decomposition-en-valeurs-singulieres': 'content/mathematiques/decomposition-valeurs-singulieres.md',
  '01-07-matrices-symetriques-et-semi-definies-positives': 'content/mathematiques/matrices-symetriques-semi-definies-positives.md',
  '01-08-calcul-differentiel-matriciel': 'content/mathematiques/calcul-differentiel-matriciel.md',
  '01-09-jacobiennes-et-hessiennes': 'content/mathematiques/jacobiennes-hessiennes.md',
  '01-10-derivation-automatique': 'content/mathematiques/derivation-automatique.md',
  '01-11-probabilites-multivariees': 'content/mathematiques/probabilites-multivariees.md',
  '01-12-distributions-usuelles-en-machine-learning': 'content/mathematiques/distributions-usuelles-machine-learning.md',
  '01-13-esperance-conditionnelle': 'content/mathematiques/esperance-conditionnelle.md',
  '01-14-estimation-statistique': 'content/mathematiques/estimation-statistique.md',
  '01-15-maximum-de-vraisemblance-et-map': 'content/mathematiques/maximum-vraisemblance-et-map.md',
  '01-16-entropie-et-theorie-de-l-information': 'content/mathematiques/entropie-et-theorie-de-l-information.md',
  '01-17-divergence-de-kullback-leibler': 'content/mathematiques/divergence-de-kullback-leibler.md',
  '01-18-information-mutuelle': 'content/mathematiques/information-mutuelle.md',
  '01-19-optimisation-convexe-et-non-convexe': 'content/mathematiques/optimisation-convexe-non-convexe.md',
  '01-20-multiplicateurs-de-lagrange': 'content/mathematiques/multiplicateurs-de-lagrange.md',
  '01-21-methodes-numeriques': 'content/mathematiques/methodes-numeriques.md',
  '01-22-equations-differentielles-ordinaires': 'content/mathematiques/equations-differentielles-ordinaires.md',
  '01-23-processus-stochastiques-et-mouvement-brownien': 'content/mathematiques/processus-stochastiques-mouvement-brownien.md',
  '01-24-introduction-aux-equations-differentielles-stochastiques': 'content/mathematiques/introduction-equations-differentielles-stochastiques.md',
  '01-25-calcul-numerique-en-precision-finie': 'content/mathematiques/calcul-numerique-precision-finie.md',
  '02-03-fonctions-d-activation-modernes': 'content/fondements-deep-learning/fonctions-activation-modernes.md',
  '02-04-theoremes-d-approximation-universelle': 'content/fondements-deep-learning/theoremes-approximation-universelle.md',
  '02-05-expressivite-et-profondeur-des-reseaux': 'content/fondements-deep-learning/expressivite-profondeur-reseaux.md',
  '02-07-initialisation-xavier-et-he': 'content/fondements-deep-learning/initialisation-xavier-he.md',
  '02-08-vanishing-et-exploding-gradients': 'content/fondements-deep-learning/vanishing-exploding-gradients.md',
  '02-10-reseaux-residuels': 'content/fondements-deep-learning/reseaux-residuels.md',
  '02-11-batchnorm-layernorm-et-rmsnorm': 'content/fondements-deep-learning/batchnorm-layernorm-rmsnorm.md',
  '02-13-biais-inductifs': 'content/fondements-deep-learning/biais-inductifs.md',
  '05-08-self-attention': 'content/transformers/self-attention.md'
};
let COURSE_MODULE_FILES = {};
const SYNONYMS = {
  attention: ['self-attention', 'auto-attention', 'mécanisme d’attention', 'scaled dot product attention', 'q k v'],
  'self-attention': ['attention', 'auto-attention', 'mécanisme d’attention', 'q k v'],
  'vision transformer': ['vit', 'vision transformer', 'patches', 'computer vision'],
  'mémoire gpu': ['vram', 'kv cache', 'memory', 'gpu memory'],
  'rétropropagation': ['backpropagation', 'gradient', 'dérivation automatique'],
  'apprentissage par renforcement': ['reinforcement learning', 'rl', 'mdp', 'bellman'],
  'modèle de langage': ['language model', 'llm', 'transformer', 'tokenization']
};
const TERMS = {
  Q: { name: 'Query — requête', shape: 'B × H × T × dₖ', meaning: 'Projection apprise qui décrit, à chaque position, les caractéristiques recherchées auprès des positions accessibles.', limit: 'Q ne représente pas une requête symbolique ou une intention humaine; son interprétation dépend des poids appris et du contexte.' },
  K: { name: 'Key — clé', shape: 'B × H × T × dₖ', meaning: 'Projection comparée à chaque requête pour calculer des scores de compatibilité.', limit: 'Un score élevé n’est pas à lui seul une explication causale ni une preuve de similarité sémantique.' },
  V: { name: 'Value — valeur', shape: 'B × H × T × dᵥ', meaning: 'Contenu mélangé par les poids d’attention après le softmax; la sortie d’une tête est AV.', limit: 'La valeur transmise est transformée par les projections et les couches suivantes; elle n’est pas une copie brute du token.' },
  d_k: { name: 'dₖ — dimension de clé', shape: 'scalaire positif; d_model / H dans la configuration usuelle', meaning: 'Dimension des vecteurs query et key d’une tête. Le score q·k est divisé par √dₖ avant le softmax.', limit: 'La division stabilise l’échelle sous des hypothèses simplificatrices; elle ne garantit pas une distribution particulière après entraînement.' }
};
const state = readState();
let catalog;
const articleTexts = {};
const courseModules = {};
const courseModuleLoads = {};
let toastTimer;
let mathJaxPromise;

function readState() {
  const empty = { version: 1, progress: {}, notes: {}, favorites: [], reviews: {}, concepts: {}, tasks: [], errors: [], lastChapter: null, readingPositions: {}, diagnostic: null };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || saved.version !== 1) return empty;
    return { ...empty, ...saved, concepts: saved.concepts || {} };
  } catch { return empty; }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { toast('Enregistrement impossible sur cet appareil. Exportez votre progression.'); }
  updateCounts();
}
function updateCounts() {
  const due = dueReviews().length;
  const reviewCount = document.querySelector('#review-count');
  const errorCount = document.querySelector('#error-count');
  if (reviewCount) reviewCount.textContent = String(due);
  if (errorCount) errorCount.textContent = String(state.errors.length);
}
function todayISO() { return new Date().toISOString().slice(0, 10); }
function dueReviews() {
  const today = todayISO();
  return Object.entries(state.reviews).filter(([, item]) => item && item.due <= today).map(([id, item]) => ({ id, ...item }));
}
function fmtDate(value) {
  if (!value) return 'date non renseignée';
  return new Date(`${value}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
}
function fmtNum(value) { return Number(value).toLocaleString('fr-FR'); }
function fmtBytes(bytes) {
  if (!Number.isFinite(bytes)) return '—';
  const units = ['o', 'Kio', 'Mio', 'Gio', 'Tio'];
  let value = bytes; let i = 0;
  while (value >= 1024 && i < units.length - 1) { value /= 1024; i += 1; }
  return `${value.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} ${units[i]}`;
}
function slug(s) { return s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function norm(s) { return String(s ?? '').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9_]+/g, ' ').trim(); }
function toast(message) {
  const node = document.querySelector('#toast');
  node.textContent = message; node.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove('show'), 2600);
}
function route() {
  const [path, query = ''] = location.hash.slice(1).split('?');
  const parts = path.replace(/^\/?/, '').split('/').filter(Boolean);
  return { page: parts[0] || 'accueil', id: parts[1] || null, section: new URLSearchParams(query).get('section') };
}
function go(path) { location.hash = `/${path}`; }
function getSubject(id) { return catalog.subjects.find((s) => s.id === id); }
function getChapter(id) {
  for (const subject of catalog.subjects) {
    const chapter = subject.chapters.find((c) => c.id === id);
    if (chapter) return { subject, chapter };
  }
  return null;
}
function hasChapterContent(id) { return Object.hasOwn(CHAPTER_FILES, id) || Object.hasOwn(COURSE_MODULE_FILES, id); }
function availableCount() { return new Set([...Object.keys(CHAPTER_FILES), ...Object.keys(COURSE_MODULE_FILES)]).size; }
function availableChapters() { return [...new Set([...Object.keys(CHAPTER_FILES), ...Object.keys(COURSE_MODULE_FILES)])].map((id) => getChapter(id)).filter(Boolean); }

async function loadCourseModule(id) {
  if (Object.hasOwn(courseModules, id)) return courseModules[id];
  const path = COURSE_MODULE_FILES[id];
  if (!path) return null;
  if (!courseModuleLoads[path]) courseModuleLoads[path] = (async () => {
    try {
      const response = await fetch(RESOURCE(path));
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const module = await response.json();
      const errors = validateNativeCourse(module);
      if (errors.length) {
        console.error(`Module de cours ${module.id || path} invalide :`, errors);
        return null;
      }
      return module;
    } catch (error) {
      console.error(`Chargement du module ${path} impossible.`, error);
      return null;
    }
  })();
  const module = await courseModuleLoads[path];
  if (!module || !module.chapterIds.includes(id)) {
    console.error(`Le module de cours ne couvre pas le chapitre ${id}.`);
    return null;
  }
  for (const chapterId of module.chapterIds) courseModules[chapterId] = module;
  return module;
}

async function loadChapterContent(id) {
  if (COURSE_MODULE_FILES[id]) return loadCourseModule(id);
  return loadChapterText(id);
}

async function loadChapterText(id) {
  if (Object.hasOwn(articleTexts, id)) return articleTexts[id];
  if (!CHAPTER_FILES[id]) return '';
  try {
    const response = await fetch(RESOURCE(CHAPTER_FILES[id]));
    if (!response.ok) return '';
    const text = await response.text();
    articleTexts[id] = text.replace(/^---[\s\S]*?---\s*/, '');
    return articleTexts[id];
  } catch { return ''; }
}

async function loadCourseModuleIndex() {
  const response = await fetch(RESOURCE('content/courses/index.json'));
  if (!response.ok) throw new Error(`index des cours HTTP ${response.status}`);
  const index = await response.json();
  COURSE_MODULE_FILES = buildCourseRouteMap(index.modules);
}

function header(pageLabel) {
  document.querySelector('#breadcrumbs').innerHTML = `<span>MÉRIDIEN</span><i>/</i><strong>${esc(pageLabel)}</strong>`;
  const top = route().page;
  document.querySelectorAll('.primary-nav a').forEach((a) => {
    const active = a.dataset.route === top || (top === 'matiere' && a.dataset.route === 'matieres') || (top === 'chapitre' && a.dataset.route === 'matieres');
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}
function shell(title, body) {
  header(title);
  const main = document.querySelector('#main');
  main.innerHTML = body;
  main.focus({ preventScroll: true });
}
function typesetMath(root) {
  if (!root.querySelector('.math-source,.math-display')) return;
  if (window.MathJax?.typesetPromise) { window.MathJax.typesetPromise([root]).catch(() => {}); return; }
  if (!mathJaxPromise) {
    window.MathJax = { tex: { inlineMath: [['\\(', '\\)'], ['$','$']], displayMath: [['\\[','\\]'], ['$$','$$']] }, options: { skipHtmlTags: ['script','noscript','style','textarea','pre','code'] } };
    mathJaxPromise = new Promise((resolve) => {
      const script=document.createElement('script'); script.src='https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js'; script.async=true;
      let settled=false; const finish=(value)=>{if(!settled){settled=true;resolve(value);}};
      script.onload=()=>finish(window.MathJax); script.onerror=()=>finish(null); setTimeout(()=>finish(null),5000); document.head.append(script);
    });
  }
  mathJaxPromise.then((math)=>{if(math?.typesetPromise)math.typesetPromise([root]).catch(()=>{});});
}

function subjectCounts(subject) {
  const studied = subject.chapters.filter((c) => state.progress[c.id]?.status === 'studied').length;
  const started = subject.chapters.filter((c) => state.progress[c.id]?.status === 'started').length;
  return { studied, started, percent: subject.chapterCount ? Math.round((studied / subject.chapterCount) * 100) : 0 };
}
function subjectLink(subject) {
  return `<a class="subject-row" href="#/matiere/${subject.id}"><span class="subject-no">${subject.id}</span><span class="subject-name">${esc(subject.title)}</span><span class="subject-brief">${esc(subject.description)}</span><span class="subject-progress">${subjectCounts(subject).studied} / ${subject.chapterCount} étudiés<div class="meter"><i style="width:${subjectCounts(subject).percent}%"></i></div></span><span class="subject-arrow" aria-hidden="true">↗</span></a>`;
}
function renderHome() {
  const available = availableChapters();
  const mostRecent = state.lastChapter && getChapter(state.lastChapter);
  const resume = mostRecent || available[0];
  const resumeProgress = resume ? state.progress[resume.chapter.id]?.status : null;
  const resumeLabel = resumeProgress === 'studied' ? 'étudié' : resumeProgress === 'started' ? 'commencé' : mostRecent ? 'ouvert' : 'à étudier';
  const due = dueReviews();
  const studied = Object.values(state.progress).filter((p) => p?.status === 'studied').length;
  const started = Object.values(state.progress).filter((p) => p?.status === 'started').length;
  const tasks = [...state.tasks].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  const resumePanel = resume ? `<div class="continue-content"><div><span class="section-kicker">${mostRecent ? 'DERNIÈRE ÉTUDE ENREGISTRÉE' : 'CHAPITRE DISPONIBLE'}</span><h3>${esc(resume.chapter.title)}</h3><p>${esc(resume.subject.title)} · ${resumeLabel}</p><a class="continue-link" href="#/chapitre/${resume.chapter.id}">Ouvrir le chapitre <span>↗</span></a></div><div class="continue-index"><strong>${resume.subject.id}.${String(resume.chapter.number).padStart(2, '0')}</strong><small>CHAPITRE</small></div></div>` : `<p class="empty-note">Aucun chapitre rédigé n’est encore disponible. Le programme complet est indexé; les contenus en préparation restent signalés comme tels.</p>`;
  const taskHtml = tasks.length ? `<div class="task-list">${tasks.map((task) => `<label class="task-row ${task.done ? 'done' : ''}"><input type="checkbox" data-action="task-toggle" data-id="${esc(task.id)}" ${task.done ? 'checked' : ''}/><span>${esc(task.title)}</span><small>${task.date ? fmtDate(task.date) : ''}</small></label>`).join('')}</div>` : `<p class="empty-note">Votre semaine n’a pas encore de tâche enregistrée.</p>`;
  shell('Bureau', `<section class="home-head"><div><p class="page-kicker"><b>TABLE DE TRAVAIL</b> · FORMATION PERSONNELLE</p><h1 class="page-title">Bonjour. <em>On étudie quoi&nbsp;?</em></h1><p class="lead">Un cursus d’intelligence artificielle construit comme un ouvrage de travail : un programme complet, des chapitres vérifiés et des outils qui rendent les calculs manipulables.</p></div><div class="date-mark"><strong>${new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</strong>${new Date().toLocaleDateString('fr-FR', { weekday: 'long' })}<br/>FORMATION INDIVIDUELLE</div></section>
    <div class="metrics-row" aria-label="État réel de la bibliothèque"><div class="metric"><strong>${catalog.subjects.length}</strong><span>matières au programme</span></div><div class="metric"><strong>${catalog.subjects.reduce((n, s) => n + s.chapterCount, 0)}</strong><span>chapitres inventoriés</span></div><div class="metric"><strong>${availableCount()}</strong><span>${availableCount() === 1 ? 'chapitre rédigé disponible' : 'chapitres rédigés disponibles'}</span></div><div class="metric"><strong>${studied} / ${started}</strong><span>étudiés / commencés</span></div></div>
    <div class="home-grid"><section class="panel continue-panel"><div class="panel-head"><h2 class="section-title">Reprendre le fil</h2><span class="section-kicker">LECTURE</span></div>${resumePanel}</section><section class="panel week-panel"><div class="panel-head"><h2 class="section-title">Cette semaine</h2><span class="section-kicker">${tasks.filter((t) => !t.done).length} À FAIRE</span></div>${taskHtml}<form class="inline-form" id="task-form"><input name="title" aria-label="Nouvelle tâche d’étude" placeholder="Ajouter une tâche d’étude" maxlength="120" required/><button class="button" type="submit" aria-label="Ajouter la tâche">＋</button></form></section></div>
    <section class="home-subjects"><div class="panel-head"><h2 class="section-title">Sommaire des matières</h2><a href="#/matieres">Ouvrir le programme ↗</a></div><div class="subject-list">${catalog.subjects.map(subjectLink).join('')}</div></section>
    <div class="home-grid"><section class="panel"><div class="panel-head"><h2 class="section-title">À réviser</h2><a href="#/revision">Voir le cahier ↗</a></div>${due.length ? `<p class="empty-note">${due.length} notion${due.length > 1 ? 's' : ''} à revoir aujourd’hui.</p>` : `<p class="empty-note">Aucune révision échue pour le moment. Les rappels apparaîtront à partir de vos actions.</p>`}</section><section class="panel"><div class="panel-head"><h2 class="section-title">Point de départ</h2></div><p class="empty-note">Le contenu rédigé est visible en vert dans le programme. Les autres chapitres restent au statut « prévu » jusqu’à leur rédaction et leur vérification.</p><a class="continue-link" href="#/chapitre/05-08-self-attention">Lire le chapitre de référence <span>↗</span></a></section></div>`);
}

function renderSubjects() {
  shell('Programme', `<p class="page-kicker"><b>INDEX 00—16</b> · CURSUS</p><h1 class="page-title">Le programme <em>complet.</em></h1><p class="lead">Seize matières et ${catalog.subjects.reduce((n, s) => n + s.chapterCount, 0)} chapitres inventoriés. L’état affiché reflète le contenu et votre progression réellement présents sur cet appareil.</p><div class="metrics-row"><div class="metric"><strong>${catalog.subjects.length}</strong><span>matières</span></div><div class="metric"><strong>${catalog.subjects.reduce((n, s) => n + s.chapterCount, 0)}</strong><span>chapitres prévus</span></div><div class="metric"><strong>${availableCount()}</strong><span>contenu disponible</span></div><div class="metric"><strong>${dueReviews().length}</strong><span>révisions échues</span></div></div><div class="subject-list">${catalog.subjects.map(subjectLink).join('')}</div>`);
}

function renderSubject(id) {
  const subject = getSubject(id);
  if (!subject) return renderNotFound();
  const progress = subjectCounts(subject);
  shell(`${subject.id} · ${subject.title}`, `<p class="page-kicker"><b>MATIÈRE ${subject.id}</b> · ${subject.chapterCount} CHAPITRES AU PROGRAMME</p><section class="subject-hero"><div><h1 class="page-title">${esc(subject.title)}</h1><p class="lead">${esc(subject.description)}</p><p class="subject-brief" style="margin-top:13px">La page recense le programme prévu. Les chapitres sans contenu sont nommés mais ne sont pas présentés comme des cours rédigés.</p></div><aside class="subject-side"><p>Progression personnelle</p><strong>${progress.studied} étudié${progress.studied > 1 ? 's' : ''} · ${progress.started} commencé${progress.started > 1 ? 's' : ''}</strong><div class="meter"><i style="width:${progress.percent}%"></i></div><p style="margin-top:17px">Références de départ</p>${subject.sources.map((s) => `<div class="source-line">${esc(s)}</div>`).join('')}</aside></section><div class="panel-head" style="margin-top:27px"><h2 class="section-title">Chapitres</h2><span class="section-kicker">${subject.chapters.length} AU PROGRAMME · ${subject.chapters.filter((c) => c.status === 'available').length} DISPONIBLE</span></div><div class="chapter-table">${subject.chapters.map((chapter) => {
    const p = state.progress[chapter.id]; const available = chapter.status === 'available' && hasChapterContent(chapter.id);
    return `<div class="chapter-row ${available ? 'available' : ''}" ${available ? `role="link" tabindex="0" data-chapter="${chapter.id}"` : ''}><span class="chapter-num">${subject.id}.${String(chapter.number).padStart(2, '0')}</span><span class="chapter-name">${esc(chapter.title)}</span><span class="chapter-state"><i class="status-symbol"></i>${available ? (p?.status === 'studied' ? 'étudié' : p?.status === 'started' ? 'commencé' : 'rédigé · à étudier') : 'prévu · à rédiger'}</span></div>`;
  }).join('')}</div>`);
}

function mdInline(text) {
  let value = esc(text);
  value = value.replace(/`([^`]+)`/g, '<code>$1</code>');
  value = value.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
  value = value.replace(/\[([^\]]+)\]\((https?:[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1 ↗</a>');
  value = value.replace(/\[([^\]]+)\]\((#\/chapitre\/[a-z0-9-]+(?:\?section=[a-z0-9-]+)?)\)/gi, '<a href="$2">$1</a>');
  value = value.replace(/(\\\([^\n]+?\\\)|\$[^$\n]+\$)/g, '<span class="math-source">$1</span>');
  value = value.replace(/<span class="math-source">\\\((Q|K|V|d_k)\\\)<\/span>/g, '<button class="term-button" type="button" data-term="$1">$1</button>');
  return value;
}
function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r/g, '').split('\n');
  const out = []; let paragraph = []; let list = null; let code = null; let codeLang = ''; let table = [];
  const flushParagraph = () => { if (paragraph.length) { out.push(`<p>${mdInline(paragraph.join(' '))}</p>`); paragraph = []; } };
  const flushList = () => { if (list) { out.push(`</${list}>`); list = null; } };
  const flushTable = () => {
    if (!table.length) return;
    const rows = table.filter((l) => !/^\|?\s*:?-{2,}/.test(l));
    if (rows.length) {
      const cells = (line) => line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((x) => x.trim());
      out.push('<table>');
      rows.forEach((row, i) => { const tag = i === 0 ? 'th' : 'td'; out.push(`<tr>${cells(row).map((c) => `<${tag}>${mdInline(c)}</${tag}>`).join('')}</tr>`); });
      out.push('</table>');
    }
    table = [];
  };
  for (const line of lines) {
    if (line.startsWith('```')) {
      flushParagraph(); flushList(); flushTable();
      if (code === null) { code = []; codeLang = line.slice(3).trim().toLowerCase(); }
      else { const source=code.join('\n'); out.push(codeLang==='mermaid'?renderFlowchart(source):`<pre><code>${esc(source)}</code></pre>`); code = null; codeLang=''; }
      continue;
    }
    if (code !== null) { code.push(line); continue; }
    if (/^\|.*\|$/.test(line)) { flushParagraph(); flushList(); table.push(line); continue; }
    flushTable();
    if (!line.trim()) { flushParagraph(); flushList(); continue; }
    const h = line.match(/^(#{1,4})\s+(.+)$/);
    if (h) { flushParagraph(); flushList(); const level = Math.min(h[1].length + 1, 4); const id = slug(h[2]); out.push(`<h${level} id="${id}">${mdInline(h[2])}</h${level}>`); continue; }
    if (/^---+$/.test(line.trim())) { flushParagraph(); flushList(); out.push('<hr/>'); continue; }
    if (/^>\s?/.test(line)) { flushParagraph(); flushList(); out.push(`<blockquote>${mdInline(line.replace(/^>\s?/, ''))}</blockquote>`); continue; }
    const li = line.match(/^\s*(?:[-*]|\d+\.)\s+(.+)$/);
    if (li) { flushParagraph(); const next = /^\s*\d+\./.test(line) ? 'ol' : 'ul'; if (list !== next) { flushList(); list = next; out.push(`<${list}>`); } out.push(`<li>${mdInline(li[1])}</li>`); continue; }
    paragraph.push(line.trim());
  }
  flushParagraph(); flushList(); flushTable();
  if (code !== null) out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
  return out.join('\n').replace(/\\\[([\s\S]*?)\\\]/g, '<div class="math-display">\\[$1\\]</div>');
}
function renderFlowchart(source) {
  const edges=[]; const nodes=new Map();
  for(const line of source.split('\n')){
    if(/^\s*flowchart\b/i.test(line))continue;
    const edge=line.match(/^\s*([\w-]+)\s*\[([^\]]+)\]\s*-->\s*([\w-]+)\s*\[([^\]]+)\]/);
    if(edge){nodes.set(edge[1],edge[2]);nodes.set(edge[3],edge[4]);edges.push([edge[1],edge[3]]);continue;}
    const plain=line.match(/^\s*([\w-]+)\s*-->\s*([\w-]+)\s*$/);
    if(plain){edges.push([plain[1],plain[2]]);if(!nodes.has(plain[1]))nodes.set(plain[1],plain[1]);if(!nodes.has(plain[2]))nodes.set(plain[2],plain[2]);}
  }
  if(!nodes.size)return `<pre class="mermaid-fallback"><code>${esc(source)}</code></pre>`;
  const levels=new Map([...nodes.keys()].map((id)=>[id,0]));
  for(let pass=0;pass<nodes.size;pass+=1)for(const [a,b] of edges)levels.set(b,Math.max(levels.get(b)||0,(levels.get(a)||0)+1));
  const groups=new Map();for(const id of nodes.keys()){const l=levels.get(id)||0;if(!groups.has(l))groups.set(l,[]);groups.get(l).push(id);}
  const colGap=165,rowGap=80,nodeW=132,nodeH=52,padX=18,padY=21;
  const width=padX*2+(groups.size-1)*colGap+nodeW;
  const maxRows=Math.max(...[...groups.values()].map((group)=>group.length));const height=padY*2+(maxRows-1)*rowGap+nodeH;
  const positions=new Map();for(const [level,ids] of groups){const total=(ids.length-1)*rowGap;ids.forEach((id,index)=>positions.set(id,{x:padX+level*colGap,y:padY+(height-nodeH-total)/2+index*rowGap}));}
  const arrows=edges.map(([a,b])=>{const from=positions.get(a),to=positions.get(b);if(!from||!to)return '';const x1=from.x+nodeW,y1=from.y+nodeH/2,x2=to.x,y2=to.y+nodeH/2;return `<path d="M ${x1} ${y1} C ${x1+25} ${y1}, ${x2-25} ${y2}, ${x2} ${y2}" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#arrow)"/>`;}).join('');
  const boxes=[...nodes].map(([id,label])=>{const p=positions.get(id);const words=label.split(/\s+/);const lines=[];let current='';for(const word of words){if((current+' '+word).trim().length>19&&current){lines.push(current);current=word;}else current=(current+' '+word).trim();}if(current)lines.push(current);const start=p.y+nodeH/2-(lines.length-1)*6;return `<g><rect x="${p.x}" y="${p.y}" width="${nodeW}" height="${nodeH}" fill="var(--surface)" stroke="currentColor" stroke-width="1"/><text x="${p.x+nodeW/2}" y="${start}" text-anchor="middle" fill="currentColor" font-family="IBM Plex Sans,Arial,sans-serif" font-size="10">${lines.map((l,i)=>`<tspan x="${p.x+nodeW/2}" dy="${i?13:0}">${esc(l)}</tspan>`).join('')}</text></g>`;}).join('');
  return `<figure class="flow-figure"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Schéma de flux décrit dans le chapitre"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7" fill="none" stroke="currentColor"/></marker></defs>${arrows}${boxes}</svg><figcaption>Schéma du mécanisme fourni dans le contenu du cours. Les libellés restent consultables au clavier via le texte accessible du SVG.</figcaption></figure>`;
}
function renderCourse(id, text, sectionId = null) {
  const found = getChapter(id);
  if (!found) return renderNotFound();
  const { subject, chapter } = found;
  state.lastChapter = id; saveState();
  const nativeCourse = text && typeof text === 'object' && Array.isArray(text.blocks) ? text : null;
  const courseTitle = nativeCourse?.title || chapter.title;
  const markdown = typeof text === 'string' ? text : '';
  if (!nativeCourse && !markdown) {
    shell(chapter.title, `<p class="page-kicker"><b>${subject.id}.${String(chapter.number).padStart(2, '0')}</b> · ${esc(subject.title)}</p><h1 class="page-title">${esc(chapter.title)}</h1><div class="chapter-banner"><span>Ce chapitre est au programme, mais son contenu n’est pas encore rédigé ou chargé.</span><span class="chapter-state">STATUT : ${esc(chapter.status)}</span></div><a class="continue-link" href="#/matiere/${subject.id}">Retour à la matière <span>↗</span></a>`);
    return;
  }
  const p = state.progress[id]?.status;
  const tocEntries = nativeCourse
    ? nativeCourseToc(nativeCourse)
    : [...markdown.matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => ({ id: slug(m[1]), title: m[1].replace(/^\w+[. —-]+/, '') }));
  const toc = tocEntries.map(({ id: anchor, title }) => `<a href="#/chapitre/${id}?section=${anchor}">${esc(title)}</a>`).join('');
  const article = nativeCourse ? renderNativeCourse(nativeCourse) : renderMarkdown(markdown);
  const note = state.notes[id] || '';
  const fav = state.favorites.includes(id);
  const referencePanel = id === '05-08-self-attention'
    ? `<div class="course-aside-box"><h4>Référence centrale</h4><p>Vaswani et al. (2017), sections 3.2.1–3.2.3.</p></div><div class="course-aside-box"><h4>Glossaire interactif</h4>${Object.keys(TERMS).map((term)=>`<p><button class="term-button" data-term="${term}">${term}</button> · ${esc(TERMS[term].name.split('—')[0].trim())}</p>`).join('')}</div>`
    : `<div class="course-aside-box"><h4>Références</h4><p>${nativeCourse ? 'Sources commentées à la fin de la leçon.' : 'Consulter les sources et les limites à la fin du chapitre.'}</p></div>`;
  const courseMeta = nativeCourse
    ? `<span>LEÇON · ${esc(nativeCourse.duration)}</span><span>UNE QUESTION · UN EXEMPLE</span><span>VÉRIFICATION ACTIVE</span>`
    : '<span>COURS ET EXERCICES</span><span>EXEMPLES NUMÉRIQUES REPRODUCTIBLES</span><span>RÉFÉRENCES ET LIMITES DANS LE TEXTE</span>';
  shell(courseTitle, `<div class="course-layout"><article class="course-article"><header class="course-head"><p class="page-kicker"><b>${subject.id}.${String(chapter.number).padStart(2, '0')}</b> · ${esc(subject.title)}</p><h1 class="course-title">${esc(courseTitle)}</h1><div class="course-meta">${courseMeta}</div><div class="course-actions"><button class="button secondary" data-action="progress-start" data-id="${id}">${p === 'started' ? '✓ Commencé' : 'Marquer commencé'}</button><button class="button secondary" data-action="progress-study" data-id="${id}">${p === 'studied' ? '✓ Étudié' : 'Marquer étudié'}</button><button class="button secondary" data-action="progress-review" data-id="${id}">À revoir</button><button class="button secondary" data-action="favorite" data-id="${id}">${fav ? '★ Favori' : '☆ Ajouter aux favoris'}</button><button class="button secondary" data-action="print">Imprimer / PDF</button></div></header><div class="article-body">${article}</div><section class="article-note"><div class="field"><label for="chapter-note">Annotations personnelles (enregistrées sur cet appareil)</label><textarea id="chapter-note" placeholder="Noter une question, un lien ou une idée à retenir…">${esc(note)}</textarea></div><button class="button" data-action="save-note" data-id="${id}">Enregistrer</button></section></article><aside class="course-toc"><h3>Dans ce chapitre</h3>${toc}<div class="course-aside-box"><h4>État</h4><p>${p === 'studied' ? 'Étudié' : p === 'started' ? 'Commencé' : 'Pas encore marqué'}</p></div>${referencePanel}</aside></div>`);
  typesetMath(document.querySelector('.article-body'));
  const y = state.readingPositions[id];
  if(sectionId)requestAnimationFrame(()=>document.getElementById(sectionId)?.scrollIntoView({behavior:'auto',block:'start'}));
  else if (y && y > 0) window.scrollTo({ top: y, behavior: 'auto' });
}
function renderNotFound() { shell('Ressource introuvable', '<p class="page-kicker"><b>404</b> · INDEX</p><h1 class="page-title">Cette ressource est <em>introuvable.</em></h1><a class="continue-link" href="#/accueil">Retour au bureau <span>↗</span></a>'); }

function renderTools() {
  shell('Outils de calcul', `<p class="page-kicker"><b>LABORATOIRE</b> · CALCULS PARAMÉTRIQUES</p><h1 class="page-title">Rendre les dimensions <em>visibles.</em></h1><p class="lead">Les estimations ci-dessous sont calculées à partir des hypothèses affichées. Elles ne remplacent ni un profilage matériel ni une mesure d’implémentation.</p><div class="tool-grid">
    <section class="tool-panel"><h2>Vision Transformer · dimensionnement</h2><p>Modèle ViT à patches carrés, un token de classe, MLP de largeur 4D et projections avec biais. Les coûts sont calculés pour une image et un passage avant.</p><div class="fields-grid"><div class="field"><label for="vit-resolution">Résolution (carrée)</label><input id="vit-resolution" type="number" min="16" step="16" value="224"/></div><div class="field"><label for="vit-patch">Côté du patch</label><input id="vit-patch" type="number" min="1" value="16"/></div><div class="field"><label for="vit-channels">Canaux d’entrée</label><input id="vit-channels" type="number" min="1" value="3"/></div><div class="field"><label for="vit-width">Dimension D</label><input id="vit-width" type="number" min="1" value="768"/></div><div class="field"><label for="vit-heads">Têtes</label><input id="vit-heads" type="number" min="1" value="12"/></div><div class="field"><label for="vit-layers">Blocs</label><input id="vit-layers" type="number" min="1" value="12"/></div><div class="field"><label for="vit-classes">Classes de sortie</label><input id="vit-classes" type="number" min="1" value="1000"/></div></div><div id="vit-results" class="result-box"></div></section>
    <section class="tool-panel"><h2>Paramètres d’une couche dense</h2><p>Calcul exact pour une transformation affine y = xW + b, avec biais optionnel.</p><div class="fields-grid"><div class="field"><label for="dense-in">Entrées</label><input id="dense-in" type="number" min="1" value="768"/></div><div class="field"><label for="dense-out">Sorties</label><input id="dense-out" type="number" min="1" value="3072"/></div><label class="field" style="display:flex;align-items:center;gap:7px;grid-column:1/-1"><input id="dense-bias" type="checkbox" checked/> Inclure le biais</label></div><div id="dense-results" class="result-box"></div></section>
    <section class="tool-panel"><h2>Estimation mémoire · entraînement</h2><p>Modèle homogène : poids et gradients au format choisi, deux états AdamW en FP32. Les activations et scores sont des estimations simplifiées.</p><div class="fields-grid"><div class="field"><label for="mem-params">Paramètres (millions)</label><input id="mem-params" type="number" min="0.01" step="0.1" value="86.6"/></div><div class="field"><label for="mem-precision">Précision (bits)</label><select id="mem-precision"><option value="2">16 (2 octets)</option><option value="4">32 (4 octets)</option><option value="1">8 (1 octet)</option></select></div><div class="field"><label for="mem-batch">Batch B</label><input id="mem-batch" type="number" min="1" value="1"/></div><div class="field"><label for="mem-seq">Tokens T</label><input id="mem-seq" type="number" min="1" value="197"/></div><div class="field"><label for="mem-width">Dimension D</label><input id="mem-width" type="number" min="1" value="768"/></div><div class="field"><label for="mem-layers">Couches L</label><input id="mem-layers" type="number" min="1" value="12"/></div><div class="field"><label for="mem-heads">Têtes H</label><input id="mem-heads" type="number" min="1" value="12"/></div></div><div id="memory-results" class="result-box"></div><p class="notice">Les optimiseurs réels, activations conservées, copies temporaires, fragmentation mémoire, kernels fusionnés et stratégies de checkpoint modifient fortement le pic observé. Cette estimation n’est pas une mesure de VRAM.</p></section>
    <section class="tool-panel"><h2>Dimensions d’un perceptron multicouche</h2><p>Saisir les largeurs des couches séparées par des virgules; chaque couche est dense et conserve le batch.</p><div class="field"><label for="dims-list">Largeurs, entrée puis sorties</label><input id="dims-list" value="784, 256, 64, 10"/></div><div id="dims-results" class="result-box"></div></section>
    <section class="tool-panel tool-full"><h2>Visualiser un masque causal</h2><p>Petit exemple déterministe : une position ne reçoit de poids que depuis les tokens antérieurs ou courant. Les cellules interdites sont réellement exclues du softmax.</p><div class="attention-viz"><div><div id="attention-matrix" class="attention-matrix" aria-label="Matrice des poids d’attention"></div><div id="attention-token-row" class="attention-token-row"></div></div><div class="attention-controls"><label for="query-position">Position requête <strong id="query-label">3</strong></label><input id="query-position" type="range" min="0" max="4" value="3"/><p id="attention-explanation" class="notice"></p><button class="button secondary" id="attention-step" type="button">Position suivante ↗</button></div></div></section>
    <section class="tool-panel tool-full"><h2>Comparer les familles d’architecture</h2><p>Repères qualitatifs généraux; les coûts exacts dépendent de la tâche, des dimensions, des implémentations et du matériel.</p><div style="overflow-x:auto"><table class="comparison-table"><thead><tr><th>Famille</th><th>Biais inductif utile</th><th>Force pratique</th><th>Limite typique</th><th>Cas à étudier</th></tr></thead><tbody><tr><td>CNN</td><td>Localité et partage spatial</td><td>Bon rendement sur images; hiérarchie locale efficace</td><td>Interactions globales indirectes selon profondeur</td><td>Défauts locaux, données limitées</td></tr><tr><td>ViT global</td><td>Faible structure spatiale native; attention globale</td><td>Relations directes entre patches et transfert par pré-entraînement</td><td>Attention dense en O(N²D); coût sensible à la résolution</td><td>Données abondantes, contexte global</td></tr><tr><td>Architecture hiérarchique</td><td>Échelle et voisinage évolutifs</td><td>Réduit progressivement le nombre de tokens</td><td>Fenêtrage/merging peut limiter les interactions et détails fins</td><td>Détection, segmentation, haute résolution</td></tr></tbody></table></div></section>
    </div>`);
  calculateTools();
}

function calculateViT() {
  const get = (id) => Number(document.querySelector(`#${id}`)?.value);
  const r = get('vit-resolution'), p = get('vit-patch'), c = get('vit-channels'), d = get('vit-width'), h = get('vit-heads'), l = get('vit-layers'), classes = get('vit-classes');
  const box = document.querySelector('#vit-results'); if (!box) return;
  if (![r,p,c,d,h,l,classes].every((v) => Number.isInteger(v) && v > 0)) { box.innerHTML = '<p class="notice">Entrer des entiers strictement positifs.</p>'; return; }
  if (r % p || d % h) { box.innerHTML = '<p class="notice">Dans ce calculateur, la résolution doit être divisible par la taille des patches et D par le nombre de têtes.</p>'; return; }
  const patches = (r / p) ** 2, n = patches + 1, flat = p * p * c, headD = d / h;
  const estimate = estimateViT({ resolution:r, patch:p, channels:c, width:d, heads:h, layers:l, classes });
  const scoreBytes = estimate.attentionScores * 2;
  const row = (label, value) => `<div class="result-line"><span>${label}</span><strong>${value}</strong></div>`;
  box.innerHTML = [row('Grille de patches', `${r / p} × ${r / p} = ${fmtNum(estimate.patches)}`),row('Valeurs brutes par patch', `${p} × ${p} × ${c} = ${fmtNum(estimate.flatPatch)}`),row('Tokens (avec CLS)', `${fmtNum(estimate.tokens)}`),row('Dimension par tête', `${fmtNum(estimate.headWidth)}`),row('Attention, par tête', `${estimate.tokens} × ${estimate.tokens} = ${fmtNum(estimate.attentionScoresPerHead)} scores`),row('Paramètres estimés¹', fmtNum(estimate.parameters)),row('FLOPs avant estimés²', `${(estimate.flops/1e9).toLocaleString('fr-FR',{maximumFractionDigits:2})} GFLOPs`),row('Scores FP16 d’une couche³',fmtBytes(scoreBytes))].join('') + `<p class="notice">¹ Patch projection, CLS, positions apprises, LayerNorm final, blocs ViT avec MLP 4D, biais et tête de ${classes} classes. ² 1 MAC = 2 FLOPs; projections et attention dense incluses, normalisations/activations exclues. ³ Si tous les scores sont matérialisés; FlashAttention évite généralement de stocker la matrice complète en mémoire HBM.</p>`;
}
function calculateDense() {
  const box = document.querySelector('#dense-results'); if (!box) return;
  const i = Number(document.querySelector('#dense-in').value), o = Number(document.querySelector('#dense-out').value), bias = document.querySelector('#dense-bias').checked;
  if (![i,o].every((v) => Number.isInteger(v) && v > 0)) { box.innerHTML = '<p class="notice">Entrer deux dimensions entières positives.</p>'; return; }
  const params = denseParameterCount(i, o, bias);
  box.innerHTML = `<div class="result-line"><span>W</span><strong>${i} × ${o}</strong></div><div class="result-line"><span>b</span><strong>${bias ? o : 0}</strong></div><div class="result-line"><span>Paramètres entraînables</span><strong>${fmtNum(params)}</strong></div><div class="result-line"><span>MAC pour un vecteur</span><strong>${fmtNum(i*o)}</strong></div>`;
}
function calculateMemory() {
  const box = document.querySelector('#memory-results'); if (!box) return;
  const params = Number(document.querySelector('#mem-params').value) * 1e6, bytes = Number(document.querySelector('#mem-precision').value), b = Number(document.querySelector('#mem-batch').value), t = Number(document.querySelector('#mem-seq').value), d = Number(document.querySelector('#mem-width').value), l = Number(document.querySelector('#mem-layers').value), h = Number(document.querySelector('#mem-heads').value);
  if (![params,bytes,b,t,d,l,h].every(Number.isFinite) || [params,b,t,d,l,h].some((v) => v <= 0)) { box.innerHTML = '<p class="notice">Toutes les valeurs doivent être positives.</p>'; return; }
  const memory = estimateTrainingMemory({ parameters:params, bytesPerWeight:bytes, batch:b, tokens:t, width:d, layers:l, heads:h });
  box.innerHTML = `<div class="result-line"><span>Poids</span><strong>${fmtBytes(memory.weights)}</strong></div><div class="result-line"><span>Gradients (même dtype)</span><strong>${fmtBytes(memory.gradients)}</strong></div><div class="result-line"><span>Moments AdamW (2 × FP32)</span><strong>${fmtBytes(memory.adamMoments)}</strong></div><div class="result-line"><span>Activations simplifiées B·T·D·L</span><strong>${fmtBytes(memory.activations)}</strong></div><div class="result-line"><span>Scores d’attention matérialisés B·H·T²</span><strong>${fmtBytes(memory.attentionScores)}</strong></div><div class="result-line"><span>Total estimé sans buffers temporaires</span><strong>${fmtBytes(memory.total)}</strong></div>`;
}
function calculateDimensions() {
  const box = document.querySelector('#dims-results'); if (!box) return;
  const dims = document.querySelector('#dims-list').value.split(/[ ,;]+/).filter(Boolean).map(Number);
  if (dims.length < 2 || dims.some((d) => !Number.isInteger(d) || d <= 0)) { box.innerHTML = '<p class="notice">Entrer au moins deux largeurs entières positives.</p>'; return; }
  box.innerHTML = mlpDimensions(dims).map((layer,i) => `<div class="result-line"><span>Couche dense ${i+1}</span><strong>${layer.input} → ${layer.output} · ${fmtNum(layer.parameters)} paramètres</strong></div>`).join('') + `<div class="result-line"><span>Sortie</span><strong>(B, ${dims.at(-1)})</strong></div>`;
}
function calculateTools() { calculateViT(); calculateDense(); calculateMemory(); calculateDimensions(); renderAttention(); }
function renderAttention() {
  const grid = document.querySelector('#attention-matrix'); if (!grid) return;
  const tokens = ['Je','lis','un','cours','IA'], q = Number(document.querySelector('#query-position').value);
  document.querySelector('#query-label').textContent = String(q + 1);
  const keys = [[1,0],[.7,.3],[.2,.9],[-.2,.8],[.8,-.4]];
  const weightsByPosition = keys.map((_, i) => causalAttentionWeights(keys, i).weights);
  let cells = '';
  for (let i=0;i<tokens.length;i+=1) {
    for(let j=0;j<tokens.length;j+=1){const value=weightsByPosition[i][j]; const color=j<=i?`rgba(36,73,107,${0.06+0.72*value})`:'transparent'; const ink=value>.38?'#fff':'var(--ink)'; cells+=`<div class="attention-cell" title="requête ${i+1}, clé ${j+1}${j>i?' · masquée':''}" style="background:${color};color:${ink}">${j>i?'×':value.toFixed(2)}</div>`;}
  }
  grid.innerHTML=cells;
  document.querySelector('#attention-token-row').innerHTML=tokens.map((t,i)=>`<span class="token-chip" ${i===q?'style="border-color:var(--blue);color:var(--blue)"':''}>${i===q?'q':'k'}${i+1} · ${t}</span>`).join('');
  document.querySelector('#attention-explanation').textContent=`Ligne requête ${q+1} : softmax sur ${q+1} positions autorisées; ${tokens.length-q-1} position(s) future(s) sont masquées. Scores calculés depuis de petits vecteurs déterministes affichés dans le code de l’outil, et non depuis une mesure expérimentale.`;
}

function renderReviews() {
  const items = Object.entries(state.reviews).map(([id, review]) => ({ id, ...review, found: getChapter(id), term: id.startsWith('concept-') ? id.slice('concept-'.length) : null })).filter((x) => x.found || TERMS[x.term]).sort((a,b) => a.due.localeCompare(b.due));
  const due = items.filter((x) => x.due <= todayISO());
  shell('Révisions', `<p class="page-kicker"><b>RÉPÉTITION ESPACÉE</b> · DONNÉES LOCALES</p><h1 class="page-title">Revoir au <em>bon moment.</em></h1><p class="lead">Une notion apparaît ici lorsqu’elle est marquée « à revoir » dans le dictionnaire, ou lorsqu’un chapitre est marqué pour révision. Les intervalles se basent sur vos validations : 1, 3, 7 puis 14 jours.</p><div class="metrics-row"><div class="metric"><strong>${due.length}</strong><span>échues aujourd’hui</span></div><div class="metric"><strong>${items.length}</strong><span>dans la file</span></div><div class="metric"><strong>${state.favorites.length}</strong><span>favoris</span></div><div class="metric"><strong>${Object.values(state.progress).filter((p)=>p.status==='studied').length}</strong><span>chapitres étudiés</span></div></div>${items.length ? items.map((item)=>{const title=item.term?`${item.term} · ${TERMS[item.term].name}`:item.found.chapter.title;const subject=item.term?'Glossaire · Self-attention':item.found.subject.title;const relink=item.term?`<button class="button secondary" data-term="${item.term}">Relire la notion</button>`:`<a class="button secondary" href="#/chapitre/${item.id}">Relire</a>`;return `<article class="review-card"><div><span class="review-date">${item.due <= todayISO() ? 'À RÉVISER' : `PRÉVU LE ${fmtDate(item.due).toLocaleUpperCase('fr-FR')}`}</span><h3>${esc(title)}</h3><p>${esc(subject)} · ${item.stage || 0} révision(s) validée(s)</p></div><div class="progress-actions">${relink}<button class="button" data-action="review-done" data-id="${item.id}">Révision faite</button></div></article>`;}).join('') : '<p class="empty-note">Aucune notion n’est enregistrée pour révision. Dans un chapitre rédigé, choisissez « À revoir » ou ouvrez le dictionnaire interactif.</p>'}`);
}

function renderErrors() {
  const errors = [...state.errors].sort((a,b) => b.createdAt.localeCompare(a.createdAt));
  const options = catalog.subjects.map((s)=>`<option value="${s.id}">${s.id} · ${esc(s.title)}</option>`).join('');
  shell('Cahier d’erreurs', `<p class="page-kicker"><b>ANALYSE DES ERREURS</b> · CAHIER PERSONNEL</p><h1 class="page-title">Comprendre ce qui <em>résiste.</em></h1><p class="lead">Chaque entrée est enregistrée localement. Décrire le raisonnement qui a échoué aide à transformer une erreur ponctuelle en notion à revoir.</p><form class="form-block" id="error-form"><div class="form-grid"><div class="field"><label for="err-subject">Matière</label><select id="err-subject" name="subject" required>${options}</select></div><div class="field"><label for="err-chapter">Chapitre ou exercice</label><input id="err-chapter" name="chapter" maxlength="160" placeholder="Titre, numéro ou lien" required/></div><div class="field wide"><label for="err-mistake">Erreur commise</label><textarea id="err-mistake" name="mistake" required maxlength="2000" placeholder="Quel résultat ou raisonnement était incorrect ?"></textarea></div><div class="field wide"><label for="err-reasoning">Raisonnement incorrect</label><textarea id="err-reasoning" name="reasoning" maxlength="2000" placeholder="Quelles étapes t’ont conduit à l’erreur ?"></textarea></div><div class="field wide"><label for="err-correction">Correction et notion à revoir</label><textarea id="err-correction" name="correction" maxlength="2000" placeholder="Quel raisonnement corrige l’erreur ?"></textarea></div></div><div class="form-actions"><button class="button" type="submit">Ajouter au cahier</button></div></form><section class="error-list">${errors.length ? errors.map((e)=>`<article class="error-card"><div><h3>${esc(e.chapter)}</h3><small>${esc(e.subject)} · ${fmtDate(e.createdAt)}${e.nextReview ? ` · révision ${fmtDate(e.nextReview)}` : ''}</small><p><strong>Erreur :</strong> ${esc(e.mistake)}</p>${e.reasoning ? `<p><strong>Raisonnement :</strong> ${esc(e.reasoning)}</p>`:''}${e.correction ? `<p><strong>Correction :</strong> ${esc(e.correction)}</p>`:''}</div><button class="button secondary" data-action="delete-error" data-id="${esc(e.id)}" aria-label="Supprimer cette entrée">Supprimer</button></article>`).join('') : '<p class="empty-note">Le cahier est vide. Les erreurs ne sont pas préremplies : ajoute uniquement celles que tu rencontres.</p>'}</section>`);
}

function renderLibrary() {
  const entries = [];
  for (const subject of catalog.subjects) for (const source of subject.sources) entries.push({ subject, source });
  const unique = [...new Map(entries.map((x)=>[x.source,x])).values()];
  const urls = {
    'MIT 6.7960 (brief)': 'https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/',
    'MIT 6.5940 (brief)': 'https://hanlab.mit.edu/courses/2024-fall-65940',
    'MIT 6.S184 (brief)': 'https://diffusion.csail.mit.edu/2026/index.html',
    'Stanford CS336 (brief)': 'https://cs336.stanford.edu/',
    'Stanford CS231n (brief)': 'https://cs231n.stanford.edu/',
    'Stanford CS224W (brief)': 'https://snap.stanford.edu/class/cs224w-2025/',
    'Stanford CS224N (brief)': 'https://web.stanford.edu/class/cs224n/',
    'Berkeley CS285 (brief)': 'https://rail.eecs.berkeley.edu/deeprlcourse/',
    'Princeton COS514 (brief)': 'https://princetonuniversity.github.io/princeton-cos514-fall25.github.io/'
  };
  shell('Bibliothèque', `<p class="page-kicker"><b>RESSOURCES</b> · BIBLIOGRAPHIE</p><h1 class="page-title">Une bibliothèque <em>traçable.</em></h1><p class="lead">Les cours listés ci-dessous proviennent du brief. Leur présence dans ce catalogue ne signifie pas que leur disponibilité actuelle a été vérifiée. Le chapitre de référence cite les travaux qu’il utilise.</p><div class="library-list">${unique.map(({subject,source})=>`<article class="library-entry"><span class="section-kicker">MATIÈRE ${subject.id}</span><h3>${esc(source)}</h3><p>${esc(subject.title)} · référence suggérée dans le brief utilisateur; accessibilité à vérifier au fil de la rédaction.</p>${urls[source] ? `<a href="${urls[source]}" target="_blank" rel="noreferrer">Ouvrir le cours institutionnel ↗</a>` : '<span class="notice">Référence à documenter</span>'}</article>`).join('')}<article class="library-entry"><span class="section-kicker">ARTICLE ORIGINAL</span><h3>Attention Is All You Need</h3><p>Ashish Vaswani et al., NeurIPS 2017. Article fondateur du Transformer et des mécanismes d’attention multi-tête.</p><a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noreferrer">arXiv:1706.03762 ↗</a></article></div>`);
}

function renderHomework() {
  shell('Devoirs', `<p class="page-kicker"><b>TRAVAUX DIRIGÉS & DEVOIRS</b> · SUJETS RÉDIGÉS</p><h1 class="page-title">Étudier par le <em>problème.</em></h1><p class="lead">Un devoir n’est listé comme disponible qu’après rédaction et compilation séparées de l’énoncé et du corrigé. Les fichiers sont contrôlés au chargement.</p><div id="homework-list" class="library-list"><p class="empty-note">Chargement des devoirs dont les PDFs et les sources sont présents…</p></div>`);
  listAvailableHomework((path)=>fetch(RESOURCE(path),{method:'HEAD'}),(path)=>RESOURCE(path)).then((available)=>{
    const list=document.querySelector('#homework-list'); if(!list)return;
    list.innerHTML=renderHomeworkEntries(available);
  }).catch(()=>{
    const list=document.querySelector('#homework-list');
    if(list) list.innerHTML=renderHomeworkEntries([]);
  });
}

const DIAGNOSTIC = [
  { q:'Si A est m×n et B est n×p, quelle est la forme de AB ?', options:['n×n','m×p','p×m'], correct:1, skill:'Algèbre linéaire' },
  { q:'Quel axe du tenseur batch-first X∈R^(B×T×D) indexe les tokens ?', options:['B','T','D'], correct:1, skill:'Tenseurs' },
  { q:'Quelle opération calcule le gradient d’une sortie composée par rapport à ses entrées ?', options:['Produit de Kronecker','Règle de chaîne','Décomposition QR'], correct:1, skill:'Calcul différentiel' },
  { q:'Dans une validation temporelle, pourquoi ne pas mélanger aléatoirement les dates ?', options:['Cela change la moyenne','Cela peut injecter le futur dans le passé','Cela empêche le calcul de la variance'], correct:1, skill:'Statistiques' },
  { q:'Pour une classification à C classes, que somme un vecteur softmax ?', options:['C','1','Le nombre de paramètres'], correct:1, skill:'Probabilités' },
  { q:'Dans y=xW+b, avec x de largeur 12 et y de largeur 5, quelle forme a W ?', options:['5×12','12×5','12×12'], correct:1, skill:'Réseaux neuronaux' },
  { q:'En Python, quelle propriété décrit le nombre d’éléments sur chaque axe d’un tableau NumPy ?', options:['shape','dtype','stride'], correct:0, skill:'Python' },
  { q:'Pour un objectif différentiable, SGD met à jour θ dans quelle direction ?', options:['+η∇L','−η∇L','ηL'], correct:1, skill:'Optimisation' }
];
function renderDiagnostic() {
  shell('Diagnostic initial', `<p class="page-kicker"><b>FACULTATIF</b> · DIAGNOSTIC DE PRÉREQUIS</p><h1 class="page-title">Établir un <em>point de départ.</em></h1><p class="lead">Huit questions courtes servent à orienter les rappels. Le résultat est indicatif, enregistré localement et ne conditionne l’accès à aucun cours.</p><form id="diagnostic-form" class="form-block diagnostic">${DIAGNOSTIC.map((item,i)=>`<fieldset class="diagnostic-question"><legend>${i+1}. ${esc(item.q)}</legend>${item.options.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" required/> ${esc(o)}</label>`).join('')}</fieldset>`).join('')}<button class="button" type="submit">Calculer mon résultat</button></form><div id="diagnostic-result">${state.diagnostic ? diagnosticResultHtml(state.diagnostic) : ''}</div>`);
}
function diagnosticResultHtml(result) { return `<section class="diagnostic-result"><strong>${result.score} / ${DIAGNOSTIC.length} réponses exactes.</strong><p>Ce score n’est pas une mesure scientifique de compétence. Points à revoir selon vos réponses : ${result.missed.length ? result.missed.map(esc).join(', ') : 'aucun dans ce court questionnaire'}.</p></section>`; }

async function render() {
  if (!catalog) return;
  const current = route();
  if (current.page === 'accueil' || current.page === 'home') renderHome();
  else if (current.page === 'matieres') renderSubjects();
  else if (current.page === 'matiere') renderSubject(current.id);
  else if (current.page === 'chapitre') renderCourse(current.id, await loadChapterContent(current.id), current.section);
  else if (current.page === 'outils') renderTools();
  else if (current.page === 'revision') renderReviews();
  else if (current.page === 'erreurs') renderErrors();
  else if (current.page === 'bibliotheque') renderLibrary();
  else if (current.page === 'devoirs') renderHomework();
  else if (current.page === 'diagnostic') renderDiagnostic();
  else renderNotFound();
  updateCounts();
}

function searchIndex(query) {
  const q = norm(query); if (!q) return [];
  const terms = [q];
  for (const [key, values] of Object.entries(SYNONYMS)) if (norm(key) === q || values.some((v) => norm(v).includes(q) || q.includes(norm(v)))) terms.push(norm(key), ...values.map(norm));
  const uniqueTerms = [...new Set(terms)]; const results = [];
  for (const subject of catalog.subjects) {
    const sText=norm(`${subject.id} ${subject.title} ${subject.description} ${subject.sources.join(' ')}`);
    if (uniqueTerms.some((term)=>sText.includes(term))) results.push({ href:`#/matiere/${subject.id}`, label:`Matière ${subject.id}`, title:subject.title, excerpt:subject.description, rank:2 });
    for (const chapter of subject.chapters) {
      const nativeCourse = courseModules[chapter.id];
      if (nativeCourse && nativeCourse.id !== chapter.id) continue;
      const body=articleTexts[chapter.id]||JSON.stringify(nativeCourse||'');
      const cText=norm(`${chapter.title} ${body}`);
      if (uniqueTerms.some((term)=>cText.includes(term))) results.push({href:`#/chapitre/${chapter.id}`,label:`Chapitre ${subject.id}.${String(chapter.number).padStart(2,'0')} · ${chapter.status==='available'?'rédigé':'prévu'}`,title:chapter.title,excerpt:chapter.status==='available'?'Contenu de cours disponible.':'Chapitre au programme, contenu à rédiger.',rank:chapter.status==='available'?0:1});
    }
  }
  return results.sort((a,b)=>a.rank-b.rank).slice(0,30);
}
function updateSearch() {
  const q=document.querySelector('#global-search').value; const results=searchIndex(q); const root=document.querySelector('#search-results');
  if(!q.trim()){root.innerHTML='<p class="empty-note">Essayez « attention », « ViT », « optimisation » ou « mémoire GPU ».</p>';return;}
  root.innerHTML=results.length?results.map((r)=>`<a class="search-result" href="${r.href}" data-close-search><small>${esc(r.label)}</small><strong>${esc(r.title)}</strong><span>${esc(r.excerpt)}</span></a>`).join(''):'<p class="empty-note">Aucun résultat dans les titres, le programme et les contenus actuellement rédigés.</p>';
}
function openSearch() { const d=document.querySelector('#search-dialog'); if (!d.open) d.showModal(); document.querySelector('#global-search').focus(); updateSearch(); }
function closeSearch() { document.querySelector('#search-dialog').close(); }
function exportProgress() {
  const file=new Blob([JSON.stringify({ ...state, exportedAt:new Date().toISOString() },null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=`meridien-progression-${todayISO()}.json`;a.click();URL.revokeObjectURL(a.href);toast('Progression exportée.');
}
function importProgress(file) {
  const reader=new FileReader(); reader.onload=()=>{try{const input=JSON.parse(reader.result);if(input.version!==1||typeof input.progress!=='object'||!Array.isArray(input.tasks)||!Array.isArray(input.errors))throw new Error('format');Object.assign(state,{progress:input.progress,notes:input.notes||{},favorites:input.favorites||[],reviews:input.reviews||{},concepts:input.concepts||{},tasks:input.tasks,errors:input.errors,lastChapter:input.lastChapter||null,readingPositions:input.readingPositions||{},diagnostic:input.diagnostic||null});saveState();render();toast('Progression importée.');}catch{toast('Fichier de progression invalide.');}};reader.readAsText(file);
}
function updateReview(id, done) {
  const current=state.reviews[id]||{stage:0}; const intervals=[1,3,7,14]; const stage=done?Math.min((current.stage||0)+1,intervals.length-1):(current.stage||0);
  const due=new Date(); due.setDate(due.getDate()+intervals[stage]); state.reviews[id]={stage,due:due.toISOString().slice(0,10)};
  if(done) {
    if(id.startsWith('concept-')) state.concepts[id.slice('concept-'.length)]='mastered';
    else state.progress[id]={status:'studied',updatedAt:new Date().toISOString()};
  }
  saveState();render();toast(done?'Révision enregistrée et prochain rappel calculé.':'Notion ajoutée à la file de révision.');
}
function showTerm(term) {
  const definition=TERMS[term]; if(!definition)return;
  const status=state.concepts[term]||'non marquée';
  document.querySelector('#term-content').innerHTML=`<section class="term-definition"><h3>${esc(term)} · ${esc(definition.name)}</h3><div class="term-shape">Dimension : ${esc(definition.shape)}</div><p>${esc(definition.meaning)}</p><p><strong>Limite d’interprétation.</strong> ${esc(definition.limit)}</p><p class="notice">Contexte : Self-attention causale · chapitre 05.08. Le dictionnaire est relié au contenu actuellement disponible.</p><p class="section-kicker">ÉTAT PERSONNEL : ${esc(status)}</p><div class="term-status"><button class="button" data-action="concept-mastered" data-id="${term}">${status==='mastered'?'✓ Maîtrisée':'Marquer maîtrisée'}</button><button class="button secondary" data-action="concept-review" data-id="${term}">À revoir</button></div></section>`;
  const dialog=document.querySelector('#term-dialog'); if(!dialog.open)dialog.showModal();
}
function closeTerm() { document.querySelector('#term-dialog').close(); }
function onAction(action, id, target) {
  if(action==='progress-start'){state.progress[id]={status:'started',updatedAt:new Date().toISOString()};saveState();render();toast('Chapitre marqué comme commencé.');}
  else if(action==='progress-study'){state.progress[id]={status:'studied',updatedAt:new Date().toISOString()};delete state.reviews[id];saveState();render();toast('Chapitre marqué comme étudié.');}
  else if(action==='progress-review')updateReview(id,false);
  else if(action==='review-done')updateReview(id,true);
  else if(action==='concept-mastered'){state.concepts[id]='mastered';delete state.reviews[`concept-${id}`];saveState();closeTerm();toast('Notion marquée comme maîtrisée.');}
  else if(action==='concept-review'){updateReview(`concept-${id}`,false);closeTerm();}
  else if(action==='favorite'){state.favorites=state.favorites.includes(id)?state.favorites.filter((x)=>x!==id):[...state.favorites,id];saveState();render();toast(state.favorites.includes(id)?'Ajouté aux favoris.':'Retiré des favoris.');}
  else if(action==='save-note'){state.notes[id]=document.querySelector('#chapter-note').value;saveState();toast('Annotation enregistrée sur cet appareil.');}
  else if(action==='lesson-check'){
    const form=target.closest('.lesson-check');const result=form?.querySelector('.lesson-check-result');const selected=form?.querySelector('input[type="radio"]:checked');
    if(!form||!result)return;
    if(!selected){result.textContent='Choisissez une réponse avant de vérifier.';result.className='lesson-check-result is-pending';return;}
    const correct=Number(selected.value)===Number(form.dataset.correctIndex);
    result.textContent=correct?`Bonne réponse. ${form.dataset.feedback}`:'Pas encore. Comparez votre choix au rappel de la leçon et réessayez.';
    result.className=`lesson-check-result ${correct?'is-correct':'is-incorrect'}`;
  }
  else if(action==='print')window.print();
  else if(action==='delete-error'){state.errors=state.errors.filter((e)=>e.id!==id);saveState();render();toast('Entrée supprimée.');}
}

document.addEventListener('click',(event)=>{
  const term=event.target.closest('[data-term]'); if(term){showTerm(term.dataset.term);return;}
  const attentionStep=event.target.closest('#attention-step');if(attentionStep){const input=document.querySelector('#query-position');input.value=(Number(input.value)+1)%5;renderAttention();return;}
  const action=event.target.closest('[data-action]'); if(action){onAction(action.dataset.action,action.dataset.id,action);return;}
  const chapter=event.target.closest('[data-chapter]'); if(chapter){go(`chapitre/${chapter.dataset.chapter}`);return;}
  const close=event.target.closest('[data-close-search]');if(close)closeSearch();
});
document.addEventListener('keydown',(event)=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();openSearch();}
  if(event.key==='Escape'){document.querySelector('#sidebar').classList.remove('open');document.querySelector('#mobile-menu').setAttribute('aria-expanded','false');}
  const chapter=event.target.closest?.('[data-chapter]');if(chapter&&(event.key==='Enter'||event.key===' ')){event.preventDefault();go(`chapitre/${chapter.dataset.chapter}`);}
});
document.addEventListener('input',(event)=>{
  if(event.target.id==='global-search')updateSearch();
  if(event.target.id==='query-position')renderAttention();
  if(['vit-resolution','vit-patch','vit-channels','vit-width','vit-heads','vit-layers','vit-classes'].includes(event.target.id))calculateViT();
  if(['dense-in','dense-out','dense-bias'].includes(event.target.id))calculateDense();
  if(['mem-params','mem-precision','mem-batch','mem-seq','mem-width','mem-layers','mem-heads'].includes(event.target.id))calculateMemory();
  if(event.target.id==='dims-list')calculateDimensions();
});
document.addEventListener('change',(event)=>{
  if(event.target.matches('[data-action="task-toggle"]')){const task=state.tasks.find((t)=>t.id===event.target.dataset.id);if(task)task.done=event.target.checked;saveState();render();}
  if(event.target.id==='import-progress'&&event.target.files?.[0])importProgress(event.target.files[0]);
});
document.addEventListener('submit',(event)=>{
  event.preventDefault();const form=event.target;
  if(form.id==='task-form'){const data=new FormData(form);const title=String(data.get('title')).trim();if(title){state.tasks.push({id:crypto.randomUUID(),title,date:'',done:false,createdAt:new Date().toISOString()});saveState();render();toast('Tâche ajoutée.');}}
  if(form.id==='error-form'){const data=new FormData(form);state.errors.push({id:crypto.randomUUID(),subject:String(data.get('subject')),chapter:String(data.get('chapter')).trim(),mistake:String(data.get('mistake')).trim(),reasoning:String(data.get('reasoning')).trim(),correction:String(data.get('correction')).trim(),createdAt:todayISO(),nextReview:''});saveState();render();toast('Erreur enregistrée dans le cahier.');}
  if(form.id==='diagnostic-form'){const missed=[];let score=0;DIAGNOSTIC.forEach((q,i)=>{const checked=form.querySelector(`input[name="q${i}"]:checked`);if(Number(checked?.value)===q.correct)score+=1;else missed.push(q.skill);});state.diagnostic={score,missed,completedAt:new Date().toISOString()};saveState();document.querySelector('#diagnostic-result').innerHTML=diagnosticResultHtml(state.diagnostic);}
});
document.querySelector('#search-trigger').addEventListener('click',openSearch);
document.querySelector('#close-search').addEventListener('click',closeSearch);
document.querySelector('#close-term').addEventListener('click',closeTerm);
document.querySelector('#export-progress').addEventListener('click',exportProgress);
document.querySelector('#theme-toggle').addEventListener('click',()=>{document.documentElement.classList.toggle('dark');localStorage.setItem('meridien.theme',document.documentElement.classList.contains('dark')?'dark':'light');});
document.querySelector('#focus-toggle').addEventListener('click',()=>{document.body.classList.toggle('focus-mode');document.querySelector('#focus-toggle').setAttribute('aria-pressed',String(document.body.classList.contains('focus-mode')));});
document.querySelector('#mobile-menu').addEventListener('click',()=>{const open=document.querySelector('#sidebar').classList.toggle('open');document.querySelector('#mobile-menu').setAttribute('aria-expanded',String(open));});
window.addEventListener('hashchange',()=>{document.querySelector('#sidebar').classList.remove('open');render();});
let readingSaveTimer;
window.addEventListener('scroll',()=>{const id=route().page==='chapitre'?route().id:null;if(id){state.readingPositions[id]=window.scrollY;clearTimeout(readingSaveTimer);readingSaveTimer=setTimeout(saveState,500);}},{passive:true});

async function bootstrap(){
  try{const response=await fetch(RESOURCE('content/catalog.json'));if(!response.ok)throw new Error(`catalogue HTTP ${response.status}`);catalog=await response.json();
    await loadCourseModuleIndex();
    await Promise.all([
      ...Object.keys(CHAPTER_FILES).filter((id)=>!Object.hasOwn(COURSE_MODULE_FILES,id)).map((id)=>loadChapterText(id)),
      ...Object.keys(COURSE_MODULE_FILES).map((id)=>loadCourseModule(id))
    ]);
    document.documentElement.classList.toggle('dark',localStorage.getItem('meridien.theme')==='dark');
    document.querySelector('#subject-count').textContent=String(catalog.subjects.length);
    render();
  }catch(error){document.querySelector('#main').innerHTML=`<h1 class="page-title">Le catalogue n’a pas pu être chargé.</h1><p class="lead">${esc(error.message)}. Ouvrez Méridien par HTTP ou HTTPS pour autoriser le chargement du JSON local.</p>`;}
}
bootstrap();

