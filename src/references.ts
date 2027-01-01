import type { Role } from './catalog';

const onisep = 'https://www.onisep.fr/ressources/univers-metier/metiers/';
const professions: Record<string, string> =
{
	dev: 'developpeur-developpeuse-informatique',
	hotel: 'receptionniste',
	sales: 'vendeur-vendeuse-en-magasin',
	restaurant: 'serveur-serveuse-en-restauration-restaurant-cafe-bar-brasserie',
	warehouse: 'magasinier-magasiniere-cariste'
};

const technical: Record<string, string> =
{
	'React Native': 'https://reactnative.dev/docs/components-and-apis',
	'API et HTTP': 'https://developer.mozilla.org/fr/docs/Web/HTTP',
	PostgreSQL: 'https://www.postgresql.org/docs/current/',
	'Go et concurrence': 'https://go.dev/doc/effective_go',
	'Tests et livraison': 'https://reactnative.dev/docs/testing-overview'
};

export const experience = 'https://www.francetravail.fr/candidat/vos-recherches/preparer-votre-candidature/entretien/recherche-d%27emploi-vendez-votre.html';

export function reference(role: Role, question: Role['questions'][number])
{
	if (role.source || role.guide)
	{
		return role.source || role.guide!;
	}
	if (role.id === 'hr' || ['dev-introduction', 'dev-teamwork'].includes(question.id))
	{
		return experience;
	}
	if (role.id === 'dev' && question.lesson)
	{
		return technical[question.lesson[0]];
	}
	return professions[role.id] && onisep + professions[role.id];
}
