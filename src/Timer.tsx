import { Icon } from './Icon';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { labels } from './labels';
import { color, s } from './ui';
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
		<View style={[s.line, { backgroundColor: color.sky, borderRadius: 12, padding: 8 }]}>
			<Pressable
				accessibilityRole="button"
				accessibilityLabel={deadline ? labels.pause[ui] : labels.timer[ui]}
				onPress={toggle}
				style={{ backgroundColor: color.navy, padding: 11, borderRadius: 24 }}
			>
				<Icon name={deadline ? 'pause' : 'play'} />
			</Pressable>
			<Text style={[s.brand, { flex: 1, fontVariant: ['tabular-nums'], fontSize: 24 }]}>{clock(remaining)}</Text>
			<Pressable accessibilityRole="button" accessibilityLabel={labels.reset[ui]} onPress={reset} style={{ padding: 10 }}>
				<Icon name="reset" />
			</Pressable>
		</View>
	);
}
