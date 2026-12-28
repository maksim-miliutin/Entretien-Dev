import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { labels } from './labels';
import { Button, s } from './ui';
import { clock, duration } from './time';

export function Timer({ ui }: { ui: number })
{
	const [remaining, setRemaining] = useState(duration);
	const [deadline, setDeadline] = useState(0);

	useEffect(() =>
	{
		if (!deadline)
		{
			return;
		}
		const interval = setInterval(() =>
		{
			const left = Math.max(0, deadline - Date.now());
			setRemaining(left);
			if (!left)
			{
				setDeadline(0);
			}
		}, 200);
		return () => clearInterval(interval);
	}, [deadline]);

	function toggle()
	{
		if (deadline)
		{
			setRemaining(Math.max(0, deadline - Date.now()));
			setDeadline(0);
			return;
		}
		setRemaining(remaining || duration);
		setDeadline(Date.now() + (remaining || duration));
	}

	function reset()
	{
		setDeadline(0);
		setRemaining(duration);
	}

	return (
		<View style={[s.row, { alignItems: 'center' }]}>
			<Text style={s.brand}>{clock(remaining)}</Text>
			<Button label={deadline ? labels.pause[ui] : labels.timer[ui]} action={toggle} />
			<Button label={labels.reset[ui]} action={reset} />
		</View>
	);
}
