// Guild Master — Simulation Engine V0.1.1
// Pure logic, no DOM. Shared between browser (file://) and Node tests.

(function (exports) {
  'use strict';

  exports.SAVE_VERSION = 1;
  exports.SAVE_KEY = 'guildmaster_save';

  exports.CLASSES = ['Gardien', 'Guerrier', 'Assassin', 'Mage', 'Soigneur'];

  exports.createInitialState = function createInitialState() {
    return {
      version: exports.SAVE_VERSION,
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
  };

  exports.advanceTime = function advanceTime(state) {
    if (state.paused || !state.created) return state;
    const next = Object.assign({}, state);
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
  };

  exports.formatTime = function formatTime(state) {
    const h = String(state.hour).padStart(2, '0');
    const m = String(state.minute).padStart(2, '0');
    return 'Jour ' + state.day + ' — ' + h + ':' + m;
  };

  exports.serialize = function serialize(state) {
    return JSON.stringify(Object.assign({}, state, { version: exports.SAVE_VERSION }));
  };

  // Migrate and validate a V0 / V0.1 save.
  // Preserves hour, gold, masterClass, paused.
  // Rejects incomplete saves or out-of-range time.
  exports.deserialize = function deserialize(raw) {
    if (!raw) return null;
    try {
      const data = JSON.parse(raw);
      if (typeof data !== 'object' || data === null) return null;

      // Accept version 1 (V0 / V0.1) and migrate
      if (data.version !== 1 && data.version !== exports.SAVE_VERSION) {
        return null;
      }

      // Required fields used by the game
      if (typeof data.day !== 'number' || data.day < 1 ||
          typeof data.hour !== 'number' || data.hour < 0 || data.hour > 23 ||
          typeof data.minute !== 'number' || data.minute < 0 || data.minute > 59 ||
          typeof data.gold !== 'number' ||
          typeof data.paused !== 'boolean' ||
          typeof data.masterClass !== 'string' ||
          !exports.CLASSES.includes(data.masterClass)) {
        return null;
      }

      // Build migrated state (fill defaults for optional fields)
      const migrated = {
        version: exports.SAVE_VERSION,
        guildName: typeof data.guildName === 'string' ? data.guildName : '',
        masterClass: data.masterClass,
        day: data.day,
        hour: data.hour,
        minute: data.minute,
        paused: data.paused,
        gold: data.gold,
        reputation: typeof data.reputation === 'number' ? data.reputation : 0,
        guildLevel: typeof data.guildLevel === 'number' ? data.guildLevel : 1,
        masterRank: typeof data.masterRank === 'string' ? data.masterRank : 'E',
        created: typeof data.created === 'boolean' ? data.created : true
      };

      return migrated;
    } catch (e) {
      return null;
    }
  };

  exports.isValidState = function isValidState(state) {
    return state && typeof state.day === 'number' && typeof state.gold === 'number' &&
           typeof state.hour === 'number' && state.hour >= 0 && state.hour <= 23 &&
           state.version === exports.SAVE_VERSION;
  };

  // Browser global
  if (typeof window !== 'undefined') {
    window.GuildEngine = exports;
  }
})(typeof module !== 'undefined' && module.exports ? module.exports : {});
