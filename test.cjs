const test = require('node:test');
const assert = require('node:assert/strict');
const { budget } = require('./app.js');

test('all prices are represented as cents', () => {
  assert.deepEqual(budget('3', '11.10', true, '0.20'), {
    base: 1110,
    supplement: 20,
    unit: 1130,
    total: 3390,
  });
  assert.equal(budget('2', '0.05', true, '0.10').total, 30);
});

test('exclude hidden supplements and accept explicit free admission', () => {
  assert.equal(budget('2', '13.9', false, '20').total, 2780);
  assert.equal(budget('2', '13.9', true, '0').total, 2780);
  assert.equal(budget('1', '0', false, '').total, 0);
});

test('reject blank prices and invalid visitor counts', () => {
  for (const input of [
    ['1', '', false, ''],
    ['1', '10', true, ''],
    ['2', '10', true, '-1'],
    ['1', '0.005', false, ''],
    ['1', '10000', false, ''],
    ['1', '1e1', false, ''],
    ['0', '5'],
    ['2.5', '5'],
    ['100', '5'],
    ['', '5'],
  ])
    assert.throws(() => budget(...input));
});
