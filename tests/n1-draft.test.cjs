const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const docs = path.join(__dirname, '../docs');
const read = file => fs.readFileSync(path.join(docs, file), 'utf8');
test('N1 draft overlays cover consecutive source IDs without changing or enabling the source deck', () => {
  const source = read('openjlpt.js');
  assert.equal(crypto.createHash('sha256').update(source).digest('hex'), '187ba671748c2844069e6f55aede848fbd5823fc8d5eb5615b5f22ed902f9a40');
  const ctx = vm.createContext({});
  const deck = vm.runInContext(source + '\nOPENJLPT_WORDS.filter(w => w.level === "N1")', ctx);
  assert.equal(deck.length, 2953);
  const names = fs.readdirSync(docs).filter(name => /^ko-n1-\d{3}\.js$/.test(name)).sort();
  assert.ok(names.length > 0 && names.length <= 30);
  const overlays = new Set();
  for (const [i, name] of names.entries()) {
    assert.equal(name, 'ko-n1-' + String(i + 1).padStart(3, '0') + '.js');
    assert.ok(!read('index.html').includes(name) && !read('sw.js').includes(name));
    const code = read(name);
    const objText = /^Object\.assign\(URARA_KO,(\{[\s\S]*\})\);\s*$/m.exec(code)?.[1];
    assert.ok(objText, name);
    const obj = JSON.parse(objText);
    const keys = Object.keys(obj);
    assert.equal((objText.match(/^\s*"openjlpt-[^"]+":/gm)||[]).length, keys.length, name);
    const expected = Array.from(deck.slice(i*100,(i+1)*100), w => w.id);
    assert.deepEqual(keys, expected, name);
    const isolated = {URARA_KO: Object.create(null)};
    vm.runInNewContext(code, isolated, {timeout:1000});
    assert.deepEqual(Object.entries(isolated.URARA_KO), Object.entries(obj));
    for (const [id, value] of Object.entries(obj)) {
      assert.ok(!overlays.has(id));
      overlays.add(id);
      assert.ok(typeof value === 'string' && /[가-힣]/.test(value) && value.trim() === value, id);
    }
    const flagged = JSON.parse(/^\/\/ REVIEW (\[.*\])$/m.exec(code)?.[1] || 'null');
    assert.ok(Array.isArray(flagged), name);
    assert.equal(new Set(flagged.map(x=>x.id)).size, flagged.length);
    for (const flag of flagged) assert.ok(Object.hasOwn(obj,flag.id) && /[가-힣]/.test(flag.note), name);
  }
  assert.equal(overlays.size, Math.min(names.length*100, 2953));
});
