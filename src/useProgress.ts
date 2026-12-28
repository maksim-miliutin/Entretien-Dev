import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { readProgress, type Answer, type Progress } from './progress';

let pending = Promise.resolve();

export function useProgress(role: string, language: number)
{
	const key = 'entretien:v1:' + role + ':' + language;
	const [progress, setProgress] = useState<Progress>({});
	const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

	useEffect(() =>
	{
		let active = true;
		pending.then(() => AsyncStorage.getItem(key)).then(readProgress).then(saved =>
		{
			if (active)
			{
				setProgress(saved);
				setStatus('ready');
			}
		}).catch(() =>
		{
			if (active)
			{
				setStatus('error');
			}
		});
		return () => { active = false; };
	}, [key]);

	function update(id: string, answer: Answer)
	{
		const next = { ...progress, [id]: answer };
		setProgress(next);
		if (status === 'ready')
		{
			pending = pending.then(() => AsyncStorage.setItem(key, JSON.stringify(next)))
				.catch(() => setStatus('error'));
		}
	}

	return { progress, status, update };
}
