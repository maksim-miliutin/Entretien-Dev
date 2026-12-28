import { Icon } from './src/Icon';
import { useFonts } from 'expo-font';
import { AtkinsonHyperlegibleNext_400Regular } from '@expo-google-fonts/atkinson-hyperlegible-next/400Regular';
import { AtkinsonHyperlegibleNext_700Bold } from '@expo-google-fonts/atkinson-hyperlegible-next/700Bold';
import { Interview } from './src/Interview';
import { useState } from 'react';
import { ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { roles } from './src/catalog';
import { labels, languages } from './src/labels';
import { Button, s } from './src/ui';

export default function App()
{
	const [ui, setUi] = useState(0);
	const [language, setLanguage] = useState(0);
	const [job, setJob] = useState(0);
	const [active, setActive] = useState(false);
	const [ready, error] = useFonts(
	{
		Atkinson: AtkinsonHyperlegibleNext_400Regular,
		AtkinsonBold: AtkinsonHyperlegibleNext_700Bold
	});
	if (!ready && !error)
	{
		return null;
	}
	const role = roles[job];
	const t = (key: keyof typeof labels) => labels[key][ui];

	function choices(items: string[], current: number, choose: (value: number) => void)
	{
		return (
			<View style={s.row}>
				{items.map((label, index) => (
					<Button key={label} label={label} selected={current === index} action={() => choose(index)} />
				))}
			</View>
		);
	}

	const setup = (
		<>
			<Text style={s.title}>{t('title')}</Text>
			<View style={s.card}>
				<Text style={s.label}>{t('ui')}</Text>
				{choices(languages, ui, setUi)}
				<Text style={s.label}>{t('language')}</Text>
				{choices(languages, language, setLanguage)}
			</View>
			<View style={s.card}>
				<Text style={s.label}>{t('job')}</Text>
				{choices(roles.map(item => item.name[ui]), job, setJob)}
				<Button primary label={t('start')} action={() => setActive(true)} />
			</View>
		</>
	);

	return (
		<SafeAreaProvider>
			<SafeAreaView style={s.page}>
				<StatusBar barStyle="dark-content" />
				<View style={{ backgroundColor: 'white', borderBottomWidth: 1, borderColor: '#d3dfea' }}>
					<View style={[s.line, { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 16, direction: ui === 3 ? 'rtl' : 'ltr' }]}>
						<Icon name="logo" size={36} />
						<Text style={[s.brand, { flex: 1 }]}>Entretien Dev</Text>
						<Text style={s.small}>{languages[ui]}</Text>
					</View>
				</View>
				<ScrollView key={String(active)} keyboardShouldPersistTaps="handled" contentContainerStyle={[s.content, { direction: ui === 3 ? 'rtl' : 'ltr' }]}>
					{active ? <Interview role={role} ui={ui} language={language} exit={() => setActive(false)} /> : setup}
				</ScrollView>
			</SafeAreaView>
		</SafeAreaProvider>
	);
}
