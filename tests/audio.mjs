import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { roles } from '../src/catalog.ts';

const directory = resolve('dist');
const expected = roles.flatMap(role => role.questions.flatMap(question =>
	[0, 1, 2, 3, 'example'].map(part => question.id + '-' + part + '.mp3')));
assert.deepEqual(readdirSync('dist/audio').sort(), expected.sort());

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try
{
	const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
	const origin = 'http://localhost:8113';
	page.setDefaultTimeout(12000);
	await page.route('**/*', route =>
	{
		const url = new URL(route.request().url());
		const path = resolve(directory, '.' + (url.pathname === '/' ? '/index.html' : url.pathname));
		if (url.origin !== origin || !path.startsWith(directory + sep))
		{
			return route.abort();
		}
		return route.fulfill({ path });
	});

	// A system voice can claim success while producing no sound.
	await page.addInitScript(() =>
	{
		Object.defineProperty(window, 'speechSynthesis', { value: {
			getVoices: () => [{ lang: 'fr-FR', localService: true }],
			speak: line => line.onstart?.()
		} });
		window.Audio = class extends Audio
		{
			constructor(url)
			{
				super(url);
				this.muted = true;
				this.volume = 0;
				window.player = this;
				const context = new AudioContext();
				const analyser = context.createAnalyser();
				context.createMediaElementSource(this).connect(analyser).connect(context.destination);
				window.signal = () =>
				{
					const samples = new Float32Array(analyser.fftSize);
					analyser.getFloatTimeDomainData(samples);
					return samples.some(sample => Math.abs(sample) > 0.005);
				};
			}
		};
	});

	const click = text => page.getByText(text, { exact: true }).click();
	async function playing(file)
	{
		await page.waitForFunction(name => window.player?.src.endsWith('/' + name)
			&& !window.player.paused && window.player.currentTime > 0.1
			&& !window.player.muted && window.player.volume > 0 && window.signal(), file);
	}

	await page.goto(origin);
	await click('Votre métier');
	await click('Commerce · Vente');
	await click('Commencer');
	await click('Écouter la question');
	await playing('sales-needs-0.mp3');
	await page.getByText('02:00').waitFor();
	await click('Arrêter');
	assert.ok(await page.evaluate(() => window.player.paused));
	await click('1×');
	await click('Exemple FR');
	await playing('sales-needs-example.mp3');
	assert.equal(await page.evaluate(() => window.player.playbackRate), 0.8);
	await click('Suivante');
	await page.waitForFunction(() => window.player.paused);
	assert.equal(await page.getByText('Arrêter', { exact: true }).count(), 0);
	console.log('PASS:', expected.length, 'files, question, timer, example, speed and stop on navigation');
}
finally
{
	await browser.close();
}
