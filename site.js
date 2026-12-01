const agentSelect = document.querySelector('#agent');
const sceneButtons = Array.from(document.querySelectorAll('[data-scene]'));
const comparisonGrid = document.querySelector('#comparison-grid');
let activeScene = 'indoor';

function resultFrame(entry, label, sceneName, extraLabel) {
  const figure = document.createElement('figure');
  const heading = sceneName + ' — ' + label + (extraLabel ? ' · ' + extraLabel : '');
  if (entry.src) {
    const link = document.createElement('a');
    link.className = 'enlarge';
    link.href = entry.src;
    link.dataset.caption = heading;
    link.setAttribute('aria-label', 'Enlarge ' + heading);
    const image = document.createElement('img');
    image.src = entry.src;
    image.alt = entry.alt || heading;
    image.loading = 'lazy';
    link.append(image);
    figure.append(link);
  } else {
    figure.className = 'missing-render';
    const message = document.createElement('div');
    message.className = 'empty-frame';
    message.textContent = entry.text;
    figure.append(message);
  }
  const caption = document.createElement('figcaption');
  const title = document.createElement('strong');
  title.textContent = label;
  caption.append(title);
  if (extraLabel) {
    const context = document.createElement('span');
    context.textContent = extraLabel;
    caption.append(context);
  }
  figure.append(caption);
  return figure;
}

function updateComparison(key) {
  activeScene = key;
  const scene = sceneCatalog[key];
  const models = agentSelect.value === 'all' ? Object.keys(agentNames) : [agentSelect.value];
  document.querySelector('#comparison-title').textContent = scene.name;
  sceneButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.scene === key)));
  comparisonGrid.classList.toggle('two-frames', models.length === 1);
  const reference = resultFrame(scene.files.ref,'Reference view',scene.name);
  comparisonGrid.replaceChildren(reference,...models.map(model => resultFrame(scene.files[model],agentNames[model],scene.name)));
}
sceneButtons.forEach(button => button.addEventListener('click', () => updateComparison(button.dataset.scene)));
agentSelect.addEventListener('change', () => updateComparison(activeScene));
updateComparison(activeScene);

const editSelect = document.querySelector('#edit-case');
const stageSelectEdit = document.querySelector('#edit-stage');
function showEdits(resetStage) {
  const scene = editingCases.find(item => item.id === editSelect.value);
  const pair = scene.models.find(model => model.checkpoints?.length);
  document.querySelector('#edit-stage-control').hidden = !pair;
  if (resetStage) {
    const checkpoints = pair?.checkpoints || [];
    stageSelectEdit.replaceChildren(...checkpoints.map((stage,i) => new Option(stage.label,String(i))));
    stageSelectEdit.selectedIndex = checkpoints.length - 1;
  }
  const before = resultFrame(scene.reference,'Before editing',scene.name);
  const frames = scene.models.map(model => {
    const stage = model.checkpoints?.[stageSelectEdit.selectedIndex];
    return resultFrame(stage || model,model.name,scene.name,stage?.label);
  });
  document.querySelector('#edit-agent-grid').replaceChildren(before,...frames);
  document.querySelector('#edit-summary').textContent = scene.summary;
  const source = document.createElement('a');
  source.href = scene.source.url;
  source.textContent = scene.source.label;
  const note = document.querySelector('#edit-source-note');
  note.replaceChildren(source);
  if (scene.id === 'P013') note.append(' · The Opus checkpoint views come from the authors’ saved scenes.');
  if (scene.id === 'P014') note.append(' · Agent outcomes are from the benchmark runs.');
}
function restoreEditAnchor() {
  const match = editingCases.find(scene => '#' + scene.anchor === location.hash);
  if (match) {
    editSelect.value = match.id;
    showEdits(true);
  }
}
editSelect.addEventListener('change', () => {
  showEdits(true);
  const scene = editingCases.find(item => item.id === editSelect.value);
  history.replaceState(null,'','#'+scene.anchor);
});
stageSelectEdit.addEventListener('change', () => showEdits(false));
window.addEventListener('hashchange', restoreEditAnchor);
showEdits(true);
restoreEditAnchor();
const viewer = document.querySelector('#image-viewer');
document.addEventListener('click', event => {
  const link = event.target.closest('a.enlarge');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof viewer.showModal !== 'function') return;
  event.preventDefault();
  const image = document.querySelector('#viewer-image');
  image.src = link.href;
  document.querySelector('#viewer-original').href = link.href;
  image.alt = link.querySelector('img').alt;
  document.querySelector('#viewer-caption').textContent = link.dataset.caption;
  viewer.showModal();
});
document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });

const stageSelect = document.querySelector('#pipeline-stage');
const stagePlate = document.querySelector('.pipeline-plate');
stageSelect.addEventListener('change', () => {
  const value = stageSelect.value;
  const title = stageSelect.selectedOptions[0].textContent;
  const full = value === 'overview';
  const link = stagePlate.querySelector('.enlarge');
  link.href = 'assets/method/' + (full ? 'pipeline-overview' : 'stage-' + value) + '.webp';
  link.dataset.caption = full ? 'Data construction pipeline' : 'Data construction — ' + title;
  link.setAttribute('aria-label', 'Enlarge ' + link.dataset.caption);
  const image = link.querySelector('img');
  image.src = link.href;
  image.alt = link.dataset.caption;
  stagePlate.classList.toggle('focused-stage', !full);
});

const datasetCards = Array.from(document.querySelectorAll('.dataset-card'));
const datasetFilters = Array.from(document.querySelectorAll('[data-filter]'));
datasetFilters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  let count = 0;
  datasetCards.forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.setting !== filter;
    if (!card.hidden) count++;
  });
  datasetFilters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('#dataset-count').textContent = count + ' scenes';
}));
