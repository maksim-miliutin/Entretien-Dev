import test from 'node:test';
import assert from 'node:assert/strict';
import { clock, duration } from '../src/time.ts';

test('The timer rounds up and never goes negative', () =>
{
	assert.equal(clock(duration), '02:00');
	assert.equal(clock(59999), '01:00');
	assert.equal(clock(1), '00:01');
	assert.equal(clock(-1), '00:00');
});
