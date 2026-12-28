import test from 'node:test';
import assert from 'node:assert/strict';
import { readProgress } from '../src/progress.ts';

test('Progress preserves Unicode and completion flags', () =>
{
	assert.deepEqual(readProgress(null), {});
	const sample = { one: { notes: 'é · مرحبا · привет', done: true } };
	assert.deepEqual(readProgress(JSON.stringify(sample)), sample);
});

test('Corrupt stored answers are rejected', () =>
{
	for (const value of ['null', '[1]', '{', '{"x":false}', '{"x":{"done":1,"notes":""}}'])
	{
		assert.throws(() => readProgress(value));
	}
});
