import { Pressable, StyleSheet, Text } from 'react-native';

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
			style={({ pressed }) => [s.button, selected && s.selected, primary && s.primary, pressed && { opacity: 0.7 }]}
		>
			<Text style={[s.buttonText, primary && { color: 'white' }]}>{label}</Text>
		</Pressable>
	);
}

export const s = StyleSheet.create(
{
	page: { flex: 1, backgroundColor: '#f4f3fc' },
	content: { width: '100%', maxWidth: 660, alignSelf: 'center', padding: 20, gap: 16, paddingBottom: 60 },
	card: { backgroundColor: '#fff', borderRadius: 24, padding: 20, gap: 14 },
	row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
	brand: { fontWeight: '800', color: '#5d3bcd', fontSize: 19 },
	title: { fontSize: 29, fontWeight: '800', color: '#20193e', lineHeight: 38 },
	label: { fontSize: 16, fontWeight: '700', color: '#36304e' },
	body: { fontSize: 17, lineHeight: 26, color: '#494261' },
	button: { borderWidth: 1, borderColor: '#dedbee', borderRadius: 14, minHeight: 46, justifyContent: 'center', paddingHorizontal: 13, paddingVertical: 10 },
	selected: { backgroundColor: '#ebe5ff', borderColor: '#7754dd' },
	primary: { backgroundColor: '#5934cf', borderColor: '#5934cf', minHeight: 54 },
	buttonText: { color: '#492ab1', fontWeight: '600', fontSize: 16, textAlign: 'center' },
	input: { borderRadius: 12, borderWidth: 1, borderColor: '#c4bed9', minHeight: 96, fontSize: 16, padding: 12, color: '#221d39', textAlignVertical: 'top' }
});
