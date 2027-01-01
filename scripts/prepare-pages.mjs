import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

const file = 'dist/index.html';
const page = readFileSync(file, 'utf8');
const head = `<title>Entretien Dev — Préparer un entretien en français | Kit Futé</title>
    <link rel="canonical" href="https://entretien.kitfute.org/">
    <link rel="icon" href="/icon.svg?v=2">
    <meta name="description" content="Préparez votre entretien par métier. Écoutez les questions et comparez vos réponses aux exemples en français.">`;

if (!page.includes('<title>Entretien Dev</title>') || !page.includes('<html lang="en">'))
{
	throw new Error('Review the Expo HTML template before publishing');
}

const html = page.replace('<html lang="en">', '<html lang="fr">')
	.replace('<title>Entretien Dev</title>', head)
	.replace('You need to enable JavaScript to run this app.', 'Activez JavaScript pour ouvrir les séances. <a href="https://kitfute.org/">Retour à Kit Futé</a>');

writeFileSync(file, html);
copyFileSync('node_modules/@expo-google-fonts/atkinson-hyperlegible-next/LICENSE_FONT', 'dist/font-license.txt');
