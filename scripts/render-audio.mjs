import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { roles } from '../src/catalog.ts';

const voices = ['fr-fr', 'en-gb', 'ru', 'ar'];
const files = new Set();

function render(id, voice, text)
{
	if (!/^[a-z0-9-]+$/.test(id) || files.has(id) || !text.trim())
	{
		throw new Error('Invalid audio entry: ' + id);
	}

	const file = 'dist/audio/' + id + '.mp3';
	const input = execFileSync('espeak-ng', ['--stdin', '--stdout', '-v', voice, '-s', '150'],
	{
		input: text,
		maxBuffer: 8 * 1024 * 1024
	});
	execFileSync('lame', ['--silent', '-b', '56', '-', file], { input });
	if (statSync(file).size < 1000)
	{
		throw new Error('Incomplete audio: ' + file);
	}
	files.add(id);
}

mkdirSync('dist/audio', { recursive: true });
for (const question of roles.flatMap(role => role.questions))
{
	voices.forEach((voice, index) => render(question.id + '-' + index, voice, question.prompt[index]));
	render(question.id + '-example', voices[0], question.example);
}
console.log('Generated audio files:', files.size);
