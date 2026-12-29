import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Icon, type IconName } from './Icon';
import { s } from './ui';

interface ChoiceProps
{
	icon: IconName;
	label: string;
	options: string[];
	value: number;
	onSelect: (index: number) => void;
}

export function Choice({ icon, label, options, value, onSelect }: ChoiceProps)
{
	const [expanded, setExpanded] = useState(false);

	function select(index: number)
	{
		onSelect(index);
		setExpanded(false);
	}

	return (
		<View>
			<Pressable
				accessibilityRole="button"
				accessibilityLabel={label + ', ' + options[value]}
				accessibilityState={{ expanded }}
				style={[s.line, { padding: 15 }]}
				onPress={() => setExpanded(!expanded)}
			>
				<Icon name={icon} size={32} />
				<View style={{ flex: 1 }}>
					<Text style={s.small}>{label}</Text>
					<Text style={s.label}>{options[value]}</Text>
				</View>
				<Icon name="down" />
			</Pressable>
			{expanded && options.map((option, index) => (
				<Pressable
					key={option}
					accessibilityRole="radio"
					accessibilityState={{ checked: value === index }}
					style={[s.line, s.rule, { paddingHorizontal: 16 }, value === index && s.selected]}
					onPress={() => select(index)}
				>
					<Text style={[s.body, { flex: 1 }]}>{option}</Text>
					{value === index && <Icon name="yes" />}
				</Pressable>
			))}
		</View>
	);
}
