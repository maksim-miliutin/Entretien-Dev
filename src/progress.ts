export interface Answer
{
	notes: string;
	done: boolean;
}

export type Progress = Record<string, Answer>;

export function readProgress(value: string | null): Progress
{
	if (value === null)
	{
		return {};
	}
	const data = JSON.parse(value);
	if (!data || typeof data !== 'object' || Array.isArray(data))
	{
		throw new Error('Invalid progress');
	}
	for (const item of Object.values(data) as Answer[])
	{
		if (!item || typeof item.notes !== 'string' || typeof item.done !== 'boolean')
		{
			throw new Error('Invalid answer');
		}
	}
	return data;
}
