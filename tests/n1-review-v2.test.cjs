const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const review = require('../data/n1-ko-review-v2/review.json');
const docs = path.join(__dirname, '../docs');
const read = file => fs.readFileSync(path.join(docs, file), 'utf8');

test('N1 review accounts for every original flag and five unflagged entries per batch', () => {
  const deck = vm.runInNewContext(read('openjlpt.js') + '\nOPENJLPT_WORDS.filter(w => w.level === "N1")');
  const sources = new Map(Array.from(deck, w => [w.id, w]));
  assert.equal(deck.length, 2953);
  assert.equal(sources.size, 2953);
  const flagged = new Set();
  const entries = new Map();
  for (let i = 1; i <= 30; i++) {
    const batch = String(i).padStart(3, '0');
    const name = 'ko-n1-' + batch + '.js';
    const code = read(name);
    const flags = JSON.parse(/^\/\/ REVIEW (\[.*\])$/m.exec(code)[1]);
    for (const flag of flags) {
      assert.ok(!flagged.has(flag.id), flag.id);
      flagged.add(flag.id);
    }
    const obj = JSON.parse(/^Object\.assign\(URARA_KO,(\{[\s\S]*\})\);\s*$/m.exec(code)[1]);
    assert.deepEqual(Object.keys(obj), Array.from(deck.slice((i - 1) * 100, i * 100), w => w.id));
    for (const [id, ko] of Object.entries(obj)) entries.set(id, { ko, batch });
    assert.ok(!read('index.html').includes(name) && !read('sw.js').includes(name), name);
  }
  assert.equal(flagged.size, 116);
  assert.equal(entries.size, 2953);
  const seen = new Set();
  const batchSamples = new Map();
  const buckets = ['keep', 'revise', 'hold', 'source-note'];
  const empty = () => Object.fromEntries(buckets.map(key => [key, 0]));
  const totals = { flagged: empty(), sample: empty(), total: empty() };
  for (const record of review.records) {
    const { id, batch, word, reading, pos, scope, status } = record;
    const source = sources.get(id);
    assert.ok(source && !seen.has(id), id);
    seen.add(id);
    assert.deepEqual([word, reading, pos], [source.word, source.reading, source.pos], id);
    assert.equal(entries.get(id).batch, batch, id);
    assert.equal(scope, flagged.has(id) ? 'flagged' : 'sample', id);
    assert.ok(buckets.includes(status), id);
    totals[scope][status]++;
    totals.total[status]++;
    if (scope === 'sample') {
      assert.ok(record.selection, id);
      batchSamples.set(batch, (batchSamples.get(batch) || 0) + 1);
    }
    if (scope === 'flagged' || status !== 'keep') assert.match(record.reason, /[가-힣]/, id);
    if (status === 'revise') {
      assert.notEqual(record.before, record.after, id);
      assert.equal(entries.get(id).ko, record.after, id);
    } else {
      assert.ok(!Object.hasOwn(record, 'after'), id);
    }
    if (status === 'hold') assert.equal(entries.get(id).ko, record.retained, id);
  }
  assert.equal(seen.size, 266);
  assert.ok([...flagged].every(id => seen.has(id)));
  assert.equal(batchSamples.size, 30);
  assert.ok([...batchSamples.values()].every(count => count === 5));
  assert.deepEqual(totals, review.totals);
  assert.deepEqual(review.scope, {original: 2953, flagged: 116, unflagged: 2837, sampled: 150, unreviewed: 2687});
});
