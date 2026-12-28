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
				<Text style={s.body}>{role.questions[0].prompt[language]}</Text>
			</View>
		</>
	);

	return (
		<SafeAreaProvider>
			<SafeAreaView style={s.page}>
				<StatusBar barStyle="dark-content" />
				<ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.content, { direction: ui === 3 ? 'rtl' : 'ltr' }]}>
					<Text style={s.brand}>Entretien Dev</Text>
					{setup}
				</ScrollView>
			</SafeAreaView>
		</SafeAreaProvider>
	);
}
