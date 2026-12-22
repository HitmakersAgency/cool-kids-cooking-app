// The sums a kid relies on while cooking: doubling a recipe, and the timers read from the steps.
import assert from 'node:assert/strict';
import test from 'node:test';
import { clock, scale, timerSecs } from '../src/lib/qty.ts';

test('doubles and halves the amount at the start of an ingredient', () => {
  assert.equal(scale('1 1/2 cups flour', 2), '3 cups flour');
  assert.equal(scale('1/2 cup milk', 0.5), '1/4 cup milk');
  assert.equal(scale('2 eggs', 4), '8 eggs');
  assert.equal(scale('1 cup rice', 0.5), '1/2 cup rice');
});

test('leaves lines without an amount alone, and never changes later numbers', () => {
  assert.equal(scale('Pinch of salt', 2), 'Pinch of salt');
  assert.equal(scale('1 can (14 oz) beans', 2), '2 can (14 oz) beans');
  assert.equal(scale('3/4 cup sugar', 1), '3/4 cup sugar');
});

test('reads the first time in a step, using the shorter end of a range', () => {
  assert.equal(timerSecs('Bake 10 to 12 minutes until golden.'), 600);
  assert.equal(timerSecs('Microwave for 30 seconds.'), 30);
  assert.equal(timerSecs('Chill 1 hour.'), 3600);
  assert.equal(timerSecs('Stir until smooth.'), 0);
});

test('shows time as minutes and seconds', () => {
  assert.equal(clock(605), '10:05');
  assert.equal(clock(-3), '0:00');
});
