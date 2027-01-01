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
		<View style={[s.line, { gap: 6 }]}>
			<Pressable
				accessibilityRole="button"
				accessibilityLabel={deadline ? labels.pause[ui] : labels.timer[ui]}
				onPress={toggle}
				style={[s.line, { gap: 6, flexShrink: 1, paddingHorizontal: 4 }]}
			>
				<Icon name="time" />
				<Text style={[s.accent, { flexShrink: 1 }]}>{deadline ? labels.pause[ui] : labels.timer[ui]}</Text>
			</Pressable>
			<Text style={[s.brand, { flexGrow: 1, textAlign: 'center', fontVariant: ['tabular-nums'], fontSize: 20 }]}>{clock(remaining)}</Text>
			<Pressable accessibilityRole="button" accessibilityLabel={labels.reset[ui]} onPress={reset} style={{ padding: 10 }}>
				<Icon name="reset" />
			</Pressable>
		</View>
	);
}
