import { Pressable, StyleSheet, Text } from 'react-native';

export const color =
{
	navy: '#0b3a75',
	ink: '#0e1a2b',
	muted: '#4a5a70',
	paper: '#f4f8fd',
	line: '#d3dfea',
	sky: '#e8f2fd'
};

interface ButtonProps
{
	label: string;
	action: () => void;
	selected?: boolean;
	primary?: boolean;
}

export function Button({ label, action, selected, primary }: ButtonProps)
{
	return (
		<Pressable
			accessibilityRole="button"
			accessibilityState={{ selected }}
			onPress={action}
			style={({ pressed }) => [s.button, selected && s.selected, primary && s.primary, pressed && s.pressed]}
		>
			<Text style={[s.buttonText, primary && { color: 'white' }]}>{label}</Text>
		</Pressable>
	);
}

export const s = StyleSheet.create(
{
	page: { flex: 1, backgroundColor: color.paper },
	content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 18, gap: 16, paddingBottom: 32, flexGrow: 1 },
	panel: { backgroundColor: 'white', borderRadius: 15, borderWidth: 1, borderColor: color.line, overflow: 'hidden' },
	card: { backgroundColor: 'white', borderRadius: 15, borderWidth: 1, borderColor: color.line, padding: 18, gap: 16 },
	row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
	line: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 50 },
	rule: { borderTopWidth: 1, borderTopColor: color.line },
	brand: { fontFamily: 'AtkinsonBold', color: color.navy, fontSize: 21 },
	title: { fontFamily: 'AtkinsonBold', fontSize: 30, color: color.ink, lineHeight: 35, letterSpacing: -0.5 },
	label: { fontFamily: 'AtkinsonBold', fontSize: 18, color: color.ink },
	body: { fontFamily: 'Atkinson', fontSize: 17, lineHeight: 23, color: color.muted },
	small: { fontFamily: 'Atkinson', fontSize: 15, color: color.muted },
	accent: { fontFamily: 'AtkinsonBold', fontSize: 16, color: color.navy },
	button: { borderRadius: 13, minHeight: 46, justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 10 },
	selected: { backgroundColor: color.sky },
	primary: { backgroundColor: color.navy, minHeight: 55 },
	pressed: { opacity: 0.65 },
	buttonText: { color: color.navy, fontFamily: 'AtkinsonBold', fontSize: 18, textAlign: 'center', flexShrink: 1 },
	input: { backgroundColor: 'white', borderRadius: 12, borderWidth: 1, borderColor: color.line, minHeight: 90, fontFamily: 'Atkinson', fontSize: 17, padding: 12, color: color.ink, textAlignVertical: 'top' }
});
