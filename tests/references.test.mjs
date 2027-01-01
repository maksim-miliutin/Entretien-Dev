import assert from 'node:assert/strict';
import test from 'node:test';
import { roles } from '../src/catalog.ts';
import { reference } from '../src/references.ts';

test('Each question points to an HTTPS reading resource', () =>
{
	for (const role of roles)
	{
		for (const question of role.questions)
		{
			const url = reference(role, question);
			assert.equal(new URL(url).protocol, 'https:', question.id);
			if (role.source || role.guide)
			{
				assert.equal(url, role.source ?? role.guide);
			}
		}
	}
});
