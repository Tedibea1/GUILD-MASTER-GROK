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

  exports.deserialize = function deserialize(raw) {
    if (!raw) return null;
    try {
      const data = JSON.parse(raw);
      if (typeof data !== 'object' || data === null) return null;
      if (data.version !== exports.SAVE_VERSION) {
        return null;
      }
      // Basic validation — incomplete saves are rejected
      if (typeof data.day !== 'number' || typeof data.gold !== 'number' ||
          typeof data.hour !== 'number' || typeof data.minute !== 'number' ||
          typeof data.paused !== 'boolean' || typeof data.masterClass !== 'string') {
        return null;
      }
      return data;
    } catch (e) {
      return null;
    }
  };

  exports.isValidState = function isValidState(state) {
    return state && typeof state.day === 'number' && typeof state.gold === 'number' &&
           typeof state.hour === 'number' && state.version === exports.SAVE_VERSION;
  };

  // Browser global
  if (typeof window !== 'undefined') {
    window.GuildEngine = exports;
  }
})(typeof module !== 'undefined' && module.exports ? module.exports : {});
