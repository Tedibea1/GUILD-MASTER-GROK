// Guild Master V0.1 — UI + Engine (non-module for file:// compatibility)

const SAVE_VERSION = 1;
const SAVE_KEY = 'guildmaster_save';
const CLASSES = ['Gardien', 'Guerrier', 'Assassin', 'Mage', 'Soigneur'];

function createInitialState() {
  return {
    version: SAVE_VERSION,
    guildName: '',
    masterClass: 'Guerrier',
    day: 1,
    hour: 8,
    minute: 0,
    paused: false,
    gold: 700,
    reputation: 0,
    guildLevel: 1,
    masterRank: 'E',
    created: false
  };
}

function advanceTime(s) {
  if (s.paused || !s.created) return s;
  const next = Object.assign({}, s);
  next.minute += 5;
  if (next.minute >= 60) {
    next.minute = 0;
    next.hour += 1;
    if (next.hour >= 24) {
      next.hour = 0;
      next.day += 1;
    }
  }
  return next;
}

function formatTime(s) {
  const h = String(s.hour).padStart(2, '0');
  const m = String(s.minute).padStart(2, '0');
  return 'Jour ' + s.day + ' — ' + h + ':' + m;
}

function serialize(s) {
  return JSON.stringify(Object.assign({}, s, { version: SAVE_VERSION }));
}

function deserialize(raw) {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return null;
    if (data.version !== SAVE_VERSION) return null;
    if (typeof data.day !== 'number' || typeof data.gold !== 'number') return null;
    return data;
  } catch (e) {
    return null;
  }
}

function isValidState(s) {
  return s && typeof s.day === 'number' && typeof s.gold === 'number' && s.version === SAVE_VERSION;
}

// --- State ---
let state = createInitialState();
let tickInterval = null;
let autoSaveCounter = 0;

function tick() {
  if (state.paused || !state.created) return;
  state = advanceTime(state);
  autoSaveCounter++;
  if (autoSaveCounter >= 12) {
    autoSave();
    autoSaveCounter = 0;
  }
  updateTimeDisplay();
  updateDayInStats();
}

function startTick() {
  if (tickInterval) clearInterval(tickInterval);
  tickInterval = setInterval(tick, 1000);
}

function togglePause() {
  state.paused = !state.paused;
  updatePauseButton();
  showToast(state.paused ? 'Jeu en pause' : 'Jeu repris');
  autoSave();
}

function updatePauseButton() {
  const btn = document.getElementById('btn-pause');
  if (btn) btn.textContent = state.paused ? 'Reprendre' : 'Pause';
}

function updateTimeDisplay() {
  const el = document.getElementById('time-display');
  if (el) el.textContent = formatTime(state);
}

function updateDayInStats() {
  const dayEl = document.querySelector('.stat-day .value');
  if (dayEl) dayEl.textContent = state.day;
}

function autoSave() {
  if (!state.created) return;
  try {
    localStorage.setItem(SAVE_KEY, serialize(state));
  } catch (e) {}
}

function manualSave() {
  autoSave();
  showToast('Partie sauvegardée');
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY);
  const loaded = deserialize(raw);
  if (!loaded || !isValidState(loaded)) return false;
  state = loaded;
  return true;
}

function hasSave() {
  const raw = localStorage.getItem(SAVE_KEY);
  return !!deserialize(raw);
}

function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 2200);
}

function renderMenu() {
  const main = document.getElementById('main-screen');
  const has = hasSave();
  main.innerHTML = '<div class="screen"><h2>Guild Master</h2><div class="menu-buttons">' +
    '<button class="primary" id="btn-new">Nouvelle partie</button>' +
    (has ? '<button id="btn-continue">Continuer</button>' : '') +
    '</div></div>';
  document.getElementById('btn-new').onclick = renderCreate;
  if (has) {
    document.getElementById('btn-continue').onclick = function() {
      if (loadGame()) {
        state.created = true;
        renderGame();
        startTick();
        updatePauseButton();
        showToast('Partie chargée');
      } else {
        showToast('Sauvegarde invalide');
      }
    };
  }
}

function renderCreate() {
  const main = document.getElementById('main-screen');
  let options = '';
  for (let i = 0; i < CLASSES.length; i++) {
    options += '<option value="' + CLASSES[i] + '">' + CLASSES[i] + '</option>';
  }
  main.innerHTML = '<div class="screen"><h2>Créer une guilde</h2>' +
    '<div class="form-group"><label>Nom de la guilde</label>' +
    '<input type="text" id="input-name" maxlength="24" placeholder="Ex : Les Lames d\'Argent" /></div>' +
    '<div class="form-group"><label>Classe du maître de guilde</label>' +
    '<select id="select-class">' + options + '</select></div>' +
    '<div style="display:flex; gap:0.75rem; margin-top:1.5rem;">' +
    '<button class="primary" id="btn-create">Créer la partie</button>' +
    '<button id="btn-back">Retour</button></div></div>';
  document.getElementById('btn-create').onclick = function() {
    const name = document.getElementById('input-name').value.trim();
    if (!name) { showToast('Entre un nom de guilde'); return; }
    state = createInitialState();
    state.guildName = name;
    state.masterClass = document.getElementById('select-class').value;
    state.created = true;
    state.paused = false;
    autoSave();
    renderGame();
    startTick();
    updatePauseButton();
    showToast('Guilde créée');
  };
  document.getElementById('btn-back').onclick = renderMenu;
}

function renderGame() {
  const main = document.getElementById('main-screen');
  main.innerHTML = '<div class="screen"><h2>' + (state.guildName || 'Ma Guilde') + '</h2>' +
    '<p style="opacity:0.75; margin-bottom:1rem;">Maître de guilde : ' + state.masterClass + ' — Rang ' + state.masterRank + '</p>' +
    '<div class="stats">' +
    '<div class="stat-card"><div class="label">Or</div><div class="value">' + state.gold + '</div></div>' +
    '<div class="stat-card"><div class="label">Réputation</div><div class="value">' + state.reputation + '</div></div>' +
    '<div class="stat-card"><div class="label">Niveau guilde</div><div class="value">' + state.guildLevel + '</div></div>' +
    '<div class="stat-card stat-day"><div class="label">Jour</div><div class="value">' + state.day + '</div></div>' +
    '</div>' +
    '<div style="margin-top:2rem; display:flex; gap:0.75rem;">' +
    '<button id="btn-save">Sauvegarder</button>' +
    '<button id="btn-menu">Retour au menu</button></div></div>';
  document.getElementById('btn-save').onclick = manualSave;
  document.getElementById('btn-menu').onclick = function() {
    autoSave();
    clearInterval(tickInterval);
    state.created = false;
    renderMenu();
  };
  updateTimeDisplay();
  updatePauseButton();
}

document.getElementById('btn-pause').onclick = togglePause;
renderMenu();
