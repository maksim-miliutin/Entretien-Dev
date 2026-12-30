import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonsFor, roles } from '../src/catalog.ts';

test('Each question has a stable unique id and four translations', () =>
{
	const questions = roles.flatMap(role => role.questions);
	assert.equal(roles.length, 13);
	assert.equal(questions.length, 212);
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
		assert.equal(lessonsFor(role)[0].questions.length, 4);
	}
});

test('Lessons preserve progress keys, question order and company links', () =>
{
	for (const role of roles)
	{
		const lessons = lessonsFor(role);
		assert.deepEqual(lessons.flatMap(item => item.questions), role.questions);
		for (const lesson of lessons)
		{
			assert.equal(lesson.id, role.id);
			assert.equal(lesson.source, role.source);
			assert.ok(lesson.questions.length >= 3 && lesson.questions.length <= 6);
		}
	}
});

test('All lessons have unique prompts per language', () =>
{
	assert.equal(roles.flatMap(lessonsFor).length, 50);
	const questions = roles.flatMap(role => role.questions);
	for (const language of languages.keys())
	{
		const prompts = questions.map(item => item.prompt[language].trim());
		assert.equal(new Set(prompts).size, 212);
		for (const role of roles)
		{
			const names = lessonsFor(role).map(lesson => lesson.questions[0].lesson?.[language] ?? labels.basics[language]);
			assert.equal(new Set(names).size, names.length);
		}
	}
});

test('Career lessons include theory and an external role description', () =>
{
	const careers = roles.filter(role => role.guide);
	assert.ok(careers.length);
	for (const role of careers)
	{
		assert.equal(new URL(role.guide).protocol, 'https:');
		for (const lesson of lessonsFor(role))
		{
			const theory = lesson.questions[0].theory;
			assert.equal(theory.length, languages.length);
			assert.ok(theory.every(value => value.trim()));
		}
	}
});
