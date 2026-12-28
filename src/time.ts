export const duration = 120000;

export function clock(milliseconds: number)
{
	const seconds = Math.ceil(Math.max(0, milliseconds) / 1000);
	return [Math.floor(seconds / 60), seconds % 60]
		.map(value => String(value).padStart(2, '0')).join(':');
}
