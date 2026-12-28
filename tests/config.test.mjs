import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Expo and npm share the release version', () =>
{
	const read = file => JSON.parse(readFileSync(file, 'utf8'));
	const { expo } = read('app.json');
	assert.equal(expo.version, read('package.json').version);
	assert.equal(expo.slug, read('package.json').name);
});
