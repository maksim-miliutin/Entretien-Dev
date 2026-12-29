import assert from 'node:assert/strict';
import { resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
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

try
{
	const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
	page.on('pageerror', error => errors.push(error.message));
	page.setDefaultTimeout(7000);
	await page.route('**/*', serve);
	await page.goto(origin);
	const click = text => page.getByText(text, { exact: true }).first().click();
	const button = name => page.getByRole('button', { name, exact: true }).click();

	await click('Interface');
	await click('Русский');
	await click('Начать интервью');
	await click('Перевод');
	await click('Подсказка');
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
	await click('К первому пропущенному');
	await page.getByText(/2 \/ 6/).first().waitFor();
	await button('Назад');
	assert.equal(await page.locator('textarea').inputValue(), 'Проверка');

	await page.reload();
	await click('Commencer');
	assert.equal(await page.locator('textarea').inputValue(), 'Проверка');
	await click('Retour');
	await click('Langue de l’entretien');
	await click('English');
	await click('Commencer');
	assert.equal(await page.locator('textarea').inputValue(), '');
	await click('Retour');
	await page.setViewportSize({ width: 320, height: 720 });
	await click('Interface');
	await click('العربية');
	await click('المهنة');
	await click('الفنادق · الاستقبال');
	await click('ابدأ المقابلة');
	await page.locator('textarea').waitFor();
	assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
	assert.deepEqual(errors, []);
	console.log('PASS: navigation, timer, progress, language isolation and Arabic layout');
}
finally
{
	await browser.close();
}
