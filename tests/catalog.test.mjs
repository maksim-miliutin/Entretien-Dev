import test from 'node:test';
import assert from 'node:assert/strict';
import { roles } from '../src/catalog.ts';

test('Each question has a stable unique id and four translations', () =>
{
	const questions = roles.flatMap(role => role.questions);
	assert.equal(roles.length, 11);
	assert.equal(questions.length, 44);
	assert.equal(new Set(questions.map(item => item.id)).size, questions.length);
	const fields = questions.flatMap(item => [item.topic, item.prompt, item.hint]);
	for (const values of [...roles.map(role => role.name), ...fields])
	{
		assert.equal(values.length, 4);
		assert.ok(values.every(value => value.trim()));
	}
});

import { labels, languages } from '../src/labels.ts';

test('All interface actions are translated', () =>
{
	for (const values of Object.values(labels))
	{
		assert.equal(values.length, languages.length);
		assert.ok(values.every(value => value.trim()));
	}
});

test('Each question has a distinct French sample answer', () =>
{
	const examples = roles.flatMap(role => role.questions.map(item => item.example.trim()));
	assert.ok(examples.every(Boolean));
	assert.equal(new Set(examples).size, examples.length);
});

test('Practice cases link to role descriptions on employer domains', () =>
{
	const hosts = ['careers.doctolib.fr', 'recrutement.decathlon.fr', 'recrute.carrefour.fr', 'careers.accor.com'];
	const cases = roles.filter(role => role.id.startsWith('case-'));
	assert.ok(cases.length);
	for (const role of cases)
	{
		const url = new URL(role.source);
		assert.equal(url.protocol, 'https:');
		assert.ok(hosts.includes(url.hostname));
		assert.equal(role.questions.length, 4);
	}
});
