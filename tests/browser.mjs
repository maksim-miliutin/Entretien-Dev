import assert from 'node:assert/strict';
import { resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const browser = await chromium.launch({
	executablePath: process.env.CHROME_PATH,
	args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']
});
const directory = resolve('dist');
const origin = 'http://localhost:8113';
const errors = [];

async function serve(route)
{
	const url = new URL(route.request().url());
	const file = resolve(directory, '.' + (url.pathname === '/' ? '/index.html' : url.pathname));
	if (url.origin !== origin || !file.startsWith(directory + sep))
	{
		await route.abort();
		return;
	}
	await route.fulfill({ path: file });
}

let page;
try
{
	page = await browser.newPage({ viewport: { width: 360, height: 800 } });
	page.on('pageerror', error => errors.push(error.message));
	page.setDefaultTimeout(30000);
	page.setDefaultNavigationTimeout(45000);
	await page.route('**/*', serve);
	await page.goto(origin);
	const click = text => page.getByText(text, { exact: true }).click();
	const option = name => page.getByRole('radio', { name, exact: true }).click();
	const button = name => page.getByRole('button', { name, exact: true }).click();

	await button('Interface, Français');
	await option('Русский');
	await click('Начать интервью');
	await click('Перевод');
	await click('Подсказка');
	await click('Пример на французском');
	await page.getByText('Используйте факты из своего опыта.').waitFor();
	await button('Таймер');
	await page.getByText(/^01:5/).first().waitFor();
	await button('Пауза');
	await button('Сбросить');
	await page.getByText('02:00').waitFor();
	await page.locator('textarea').fill('Проверка');
	await click('Ответ отработан');
	for (let index = 1; index < 6; index++)
	{
		await click('Дальше');
	}
	await click('Завершить');
	await page.getByText('Parlez-moi d’un projet dont vous êtes fier.').waitFor();
	await click('К первому пропущенному');
	await page.getByText(/2 \/ 6/).first().waitFor();
	await button('Назад');
	assert.equal(await page.locator('textarea').inputValue(), 'Проверка');

	await page.reload();
	await click('Commencer');
	assert.equal(await page.locator('textarea').inputValue(), 'Проверка');
	await click('Retour');
	await click('Séance');
	await click('PostgreSQL');
	await click('Commencer');
	await page.getByText(/Une recherche par ville/).waitFor();
	assert.equal(await page.locator('textarea').inputValue(), '');
	await page.locator('textarea').fill('EXPLAIN');
	await click('Retour');
	await click('Séance');
	await click('Les bases');
	await click('Commencer');
	assert.equal(await page.locator('textarea').inputValue(), 'Проверка');
	await click('Retour');
	await button('Langue de l’entretien, Français');
	await option('English');
	await click('Commencer');
	assert.equal(await page.locator('textarea').inputValue(), '');
	await click('Retour');
	await click('Type de séance');
	await click('Entretien RH');
	await click('Commencer');
	await page.getByText(/Introduce yourself in one minute/).waitFor();
	await click('Retour');
	await click('Type de séance');
	await click('Cas en entreprise');
	await page.getByRole('link').waitFor();
	await click('Entreprise et métier');
	await click('Decathlon · Vente');
	await click('Commencer');
	await page.getByText(/A beginner runner/).waitFor();
	await click('Exemple en français');
	await page.getByText(/Vous comptez courir/).waitFor();
	await click('Suivante');
	assert.equal(await page.getByText(/Vous comptez courir/).count(), 0);
	await click('Retour');
	await click('Type de séance');
	await click('Par métier');
	await page.setViewportSize({ width: 320, height: 720 });
	await button('Interface, Français');
	await option('العربية');
	await button('المهنة, التقنية · البرمجة');
	await option('الفنادق · الاستقبال');
	await click('ابدأ المقابلة');
	await page.locator('textarea').waitFor();
	assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
	await page.reload();
	await click('Votre métier');
	await option('Test logiciel · QA');
	await page.getByText(/Un défaut reproductible/).waitFor();
	await click('Entretien sans aide');
	await page.getByText(/Comment documenter un panier/).waitFor();
	assert.equal(await page.getByText('Exemple en français').count(), 0);
	await click('Comparer ma réponse');
	await click('Raconter une expérience avec STAR');
	await page.getByText(/Quel changement avez-vous/).waitFor();
	await click('Exemple en français');
	await page.getByText(/Je note la version/).waitFor();
	await click('Suivante');
	await page.getByText('Comparer ma réponse').waitFor();
	assert.equal(await page.getByText(/Je note la version/).count(), 0);
	await click('Retour');
	await click('Commencer');
	await page.getByText('Exemple en français').waitFor();
	await page.reload();
	await page.evaluate(() =>
	{
		Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
			getVoices: () => [
				{ lang: 'fr-FR', localService: true, name: 'Local FR' },
				{ lang: 'en-GB', localService: true, name: 'Local EN' }
			],
			speak: line => { window.spoken = [line.text, line.voice.lang, line.rate]; line.onstart?.(); },
			cancel: () => { window.spoken = null; }
		}});
		Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable: true, value: class
		{
			constructor(text) { this.text = text; }
		}});
	});
	await button('Langue de l’entretien, Français');
	await option('English');
	await click('Entretien sans aide');
	const microphone = page.getByRole('button', { name: 'Enregistrer ma réponse', exact: true });
	await microphone.waitFor();
	assert.equal(await page.getByText('Exemple FR', { exact: true }).count(), 0);
	await page.getByText(/Pour approfondir · www.francetravail.fr/).waitFor();
	const start = await microphone.boundingBox();
	await page.getByText('Suivante', { exact: true }).scrollIntoViewIfNeeded();
	assert.equal((await microphone.boundingBox()).y, start.y);
	await click('1×');
	await page.route('**/audio/*.mp3', route => route.fulfill({ status: 404 }));
	await button('Écouter la question');
	await page.waitForFunction(() => window.spoken?.[1] === 'en-GB');
	assert.deepEqual(await page.evaluate(() => window.spoken), ['Tell me about a project you are proud of.', 'en-GB', 0.8]);
	await click('Arrêter');
	await click('Comparer ma réponse');
	await click('Exemple FR');
	await page.waitForFunction(() => window.spoken?.[1] === 'fr-FR');
	assert.equal((await page.evaluate(() => window.spoken))[1], 'fr-FR');
	await click('Suivante');
	await microphone.waitFor();
	assert.equal(await page.evaluate(() => window.spoken), null);
	await page.evaluate(() => { window.speechSynthesis.speak = () => {}; });
	await click('Question');
	await page.getByText(/Audio indisponible/).waitFor();
	await page.unroute('**/audio/*.mp3');
	await page.evaluate(() =>
	{
		window.savedPlay = HTMLMediaElement.prototype.play;
		HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('', 'NotAllowedError'));
	});
	await click('Question');
	await page.getByText(/Autorisez le son/).waitFor();
	await page.evaluate(() => { HTMLMediaElement.prototype.play = window.savedPlay; });
	await page.evaluate(() =>
	{
		Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: {
			getUserMedia: async () => { throw new Error('Permission denied'); }
		}});
	});
	await microphone.click();
	await page.getByText(/Micro indisponible/).waitFor();
	await page.evaluate(() => { delete navigator.mediaDevices; });
	await microphone.click();
	await page.getByText(/Enregistrement local/).waitFor();
	await page.waitForTimeout(900);
	await click('Arrêter');
	await click('Réécouter');
	await page.getByText('Arrêter', { exact: true }).waitFor();
	await click('Arrêter');
	await click('Effacer');
	assert.equal(await page.getByText('Réécouter', { exact: true }).count(), 0);
	assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
	assert.deepEqual(errors, []);
	console.log('PASS: navigation, timer, progress, language isolation Arabic layout and voice controls');
}
catch (error)
{
	if (page && !page.isClosed())
	{
		try
		{
			const snapshot = await page.locator('body').ariaSnapshot({ timeout: 5000 });
			console.error(snapshot.slice(0, 1800), errors);
			await page.screenshot({ path: 'dist/browser-failure.png', timeout: 5000 });
			console.error('Screenshot: dist/browser-failure.png');
		}
		catch (diagnosticError)
		{
			console.error('Could not capture browser diagnostics', diagnosticError);
		}
	}
	throw error;
}
finally
{
	await browser.close();
}
