const test = require('node:test');
const assert = require('node:assert');
const { calculateStock } = require('../stock');

test('valid case: returns remaining stock', () => {
  assert.strictEqual(calculateStock(100, 30), 70);
});

test('invalid case: sold exceeds quantity throws', () => {
  assert.throws(() => calculateStock(10, 20));
});
