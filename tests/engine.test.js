// Simple Node-compatible tests for the engine logic
// Run with: node tests/engine.test.js

function createInitialState() {
  return {
    version: 1,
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

function serialize(s) {
  return JSON.stringify(Object.assign({}, s, { version: 1 }));
}

function deserialize(raw) {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return null;
    if (data.version !== 1) return null;
    if (typeof data.day !== 'number' || typeof data.gold !== 'number') return null;
    return data;
  } catch (e) {
    return null;
  }
}

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) {
    passed++;
    console.log('✓', msg);
  } else {
    failed++;
    console.error('✗', msg);
  }
}

// Tests
const s0 = createInitialState();
assert(s0.day === 1 && s0.hour === 8 && s0.gold === 700, 'Initial state correct');

const s1 = advanceTime(Object.assign({}, s0, { created: true }));
assert(s1.minute === 5, 'Time advances 5 minutes');

let s = Object.assign({}, s0, { created: true, minute: 55 });
s = advanceTime(s);
assert(s.hour === 9 && s.minute === 0, 'Hour rolls over correctly');

s = Object.assign({}, s0, { created: true, hour: 23, minute: 55 });
s = advanceTime(s);
assert(s.day === 2 && s.hour === 0 && s.minute === 0, 'Day rolls over correctly');

const paused = Object.assign({}, s0, { created: true, paused: true });
const stillPaused = advanceTime(paused);
assert(stillPaused.minute === 0, 'Paused state does not advance');

const raw = serialize(s0);
const loaded = deserialize(raw);
assert(loaded && loaded.gold === 700 && loaded.version === 1, 'Serialize / deserialize roundtrip');

const bad = deserialize('{"version":2,"day":1,"gold":100}');
assert(bad === null, 'Rejects wrong version');

const invalid = deserialize('not json');
assert(invalid === null, 'Rejects invalid JSON');

console.log('\n---');
console.log(passed + ' tests passed, ' + failed + ' failed');
if (failed > 0) process.exit(1);
