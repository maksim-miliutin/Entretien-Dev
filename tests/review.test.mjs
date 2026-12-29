import assert from 'node:assert/strict';
import test from 'node:test';
import { roles } from '../src/catalog.ts';
import { review } from '../src/review.ts';

const role = roles[0];
const done = { notes: '', done: true };

test('Review skips completed questions and ignores unrelated progress', () =>
{
	const progress = { [role.questions[0].id]: done, [roles[1].questions[0].id]: done };
	assert.deepEqual(review(role, progress), { completed: 1, first: 1 });
});

test('Complete sessions offer a restart', () =>
{
	const progress = Object.fromEntries(role.questions.map(item => [item.id, done]));
	assert.deepEqual(review(role, progress), { completed: role.questions.length, first: -1 });
});
