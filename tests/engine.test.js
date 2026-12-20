// Tests for Guild Master engine — uses the real shared engine
// Run with: node tests/engine.test.js

const engine = require('../engine/engine.js');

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
const s0 = engine.createInitialState();
assert(s0.day === 1 && s0.hour === 8 && s0.gold === 700, 'Initial state correct');

const s1 = engine.advanceTime(Object.assign({}, s0, { created: true }));
assert(s1.minute === 5, 'Time advances 5 minutes');

let s = Object.assign({}, s0, { created: true, minute: 55 });
s = engine.advanceTime(s);
assert(s.hour === 9 && s.minute === 0, 'Hour rolls over correctly');

s = Object.assign({}, s0, { created: true, hour: 23, minute: 55 });
s = engine.advanceTime(s);
assert(s.day === 2 && s.hour === 0 && s.minute === 0, 'Day rolls over correctly');

const paused = Object.assign({}, s0, { created: true, paused: true });
const stillPaused = engine.advanceTime(paused);
assert(stillPaused.minute === 0, 'Paused state does not advance');

const raw = engine.serialize(s0);
const loaded = engine.deserialize(raw);
assert(loaded && loaded.gold === 700 && loaded.version === 1 && loaded.masterClass === 'Guerrier', 'Serialize / deserialize roundtrip');

const bad = engine.deserialize('{"version":2,"day":1,"gold":100}');
assert(bad === null, 'Rejects wrong version');

const invalid = engine.deserialize('not json');
assert(invalid === null, 'Rejects invalid JSON');

const incomplete = engine.deserialize('{"version":1,"day":1,"gold":100}');
assert(incomplete === null, 'Rejects incomplete save (missing fields)');

console.log('\n---');
console.log(passed + ' tests passed, ' + failed + ' failed');
if (failed > 0) process.exit(1);
