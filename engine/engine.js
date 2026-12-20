// Guild Master — Simulation Engine V0.1
// Pure logic, no DOM. Can be used in browser or Node.

export const SAVE_VERSION = 1;
export const SAVE_KEY = 'guildmaster_save';

export const CLASSES = ['Gardien', 'Guerrier', 'Assassin', 'Mage', 'Soigneur'];

export function createInitialState() {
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

export function advanceTime(state) {
  if (state.paused || !state.created) return state;
  const next = { ...state };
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

export function formatTime(state) {
  const h = String(state.hour).padStart(2, '0');
  const m = String(state.minute).padStart(2, '0');
  return `Jour ${state.day} — ${h}:${m}`;
}

export function serialize(state) {
  return JSON.stringify({ ...state, version: SAVE_VERSION });
}

export function deserialize(raw) {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return null;
    if (data.version !== SAVE_VERSION) {
      console.warn('Save version mismatch, rejecting');
      return null;
    }
    // Basic validation
    if (typeof data.day !== 'number' || typeof data.gold !== 'number') return null;
    return data;
  } catch {
    return null;
  }
}

export function isValidState(state) {
  return state && typeof state.day === 'number' && typeof state.gold === 'number' && state.version === SAVE_VERSION;
}
