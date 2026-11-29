// "Buying with savings" maths for /calculators/lvr/ (run: node --test tests/savings-lvr.test.js)
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '../src/assets/js/calculators.js'), 'utf8');
const body = src.slice(src.indexOf('  function dutyEngine(DATA) {'), src.indexOf('  /* end savingsEngine */'));
const savingsEngine = new Function(body + '\nreturn savingsEngine;')();
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/_data/stampduty.json'), 'utf8'));
const E = savingsEngine(DATA);
const cents = (n) => Math.round(n * 100) / 100;

test('FHB concession edges (homes)', () => {
  const want = [[750000, 0], [800000, 0], [850000, 9796.75], [900000, 19593.5], [950000, 29390.25], [990000, 37227.65], [1000000, 39187], [1200000, 48187]];
  for (const [v, w] of want) assert.strictEqual(cents(E.dutyAt('NSW', v, true)), w, 'FHB $' + v);
});

test('general duty edges', () => {
  const want = [[18001, 226.5], [1000, 20], [1000000, 39187], [3870000, 194137], [3870100, 194144]];
  for (const [v, w] of want) assert.strictEqual(cents(E.dutyAt('NSW', v, false)), w, 'general $' + v);
});

test('80% solver: $250k savings, $3k fees', () => {
  const p = E.solve80('NSW', 250000, 3000, false);
  assert.ok(Math.abs(p - 1031887) <= 1);
  assert.strictEqual(p, 1031887);
  const r = E.at('NSW', p, 250000, 3000, false);
  assert.strictEqual(r.duty, 40622.5);
  assert.strictEqual(r.deposit, 206377.5);
  assert.strictEqual(r.loan, 825509.5);
  assert.ok(r.lvr < 0.8 && r.lvr > 0.7999998);
  assert.ok(E.at('NSW', p + 1, 250000, 3000, false).lvr > 0.8);
  assert.strictEqual(E.solve80('NSW', 250000, 3000, true), 1031887);
});

test('80% solver: FHB under the exemption cap ($150k savings)', () => {
  const p = E.solve80('NSW', 150000, 3000, true);
  assert.strictEqual(p, 735000);
  assert.strictEqual(E.at('NSW', p, 150000, 3000, true).duty, 0);
});

test('80% solver: FHB in the concession band ($200k savings, s78A(2))', () => {
  const p = E.solve80('NSW', 200000, 3000, true);
  assert.strictEqual(p, 893443);
  const r = E.at('NSW', p, 200000, 3000, true);
  assert.strictEqual(cents(r.duty), 18311.32);
  assert.strictEqual(cents(E.dutyAt('NSW', p, false)), 34394.5);
  assert.strictEqual(cents(r.deposit), 178688.68);
  assert.ok(r.deposit >= 0.2 * p - 1e-9);
  assert.ok(!(E.at('NSW', p + 1, 200000, 3000, true).deposit >= 0.2 * (p + 1) - 1e-9));
});

test('80% solver: FHB above the $1m cap equals non-FHB ($250k savings)', () => {
  const p = E.solve80('NSW', 250000, 3000, true);
  assert.strictEqual(p, 1031887);
  assert.strictEqual(E.at('NSW', p, 250000, 3000, true).duty, 40622.5);
});

test('no solution when savings do not cover fees', () => {
  assert.strictEqual(E.solve80('NSW', 2000, 3000, false), null);
});

test('table crossings, target $1.2m', () => {
  const t = E.table('NSW', 250000, 3000, false, 1200000);
  assert.strictEqual(t.rows[0].price, 1000000);
  assert.strictEqual(t.rows[t.rows.length - 1].price, 1400000);
  assert.strictEqual(t.rows.length, 17);
  assert.strictEqual(t.cross[80], 1050000);
  assert.strictEqual(t.cross[85], 1300000);
  assert.strictEqual(t.cross[90], null);
  assert.strictEqual(t.cross[95], null);
  const r = t.rows.find((x) => x.price === 1050000);
  assert.strictEqual(r.duty, 41437);
  assert.strictEqual(r.deposit, 205563);
  assert.ok(Math.abs(r.lvr * 100 - 80.4226) < 0.001);
  assert.ok(Math.abs(t.rows.find((x) => x.price === 1025000).lvr * 100 - 79.8353) < 0.001);
  const r2 = t.rows.find((x) => x.price === 1300000);
  assert.strictEqual(r2.duty, 52787);
  assert.strictEqual(r2.deposit, 194213);
  assert.ok(Math.abs(r2.lvr * 100 - 85.0605) < 0.001);
});
