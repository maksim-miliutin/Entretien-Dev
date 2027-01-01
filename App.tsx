import { Voice } from './src/Voice';
import { Choice } from './src/Choice';
import { Icon } from './src/Icon';
import { useFonts } from 'expo-font';
import { AtkinsonHyperlegibleNext_400Regular } from '@expo-google-fonts/atkinson-hyperlegible-next/400Regular';
import { AtkinsonHyperlegibleNext_700Bold } from '@expo-google-fonts/atkinson-hyperlegible-next/700Bold';
import { Interview } from './src/Interview';
import { useRef, useState } from 'react';
import { Linking, Pressable, Keyboard, ScrollView, StatusBar, useWindowDimensions, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { lessonsFor, roles } from './src/catalog';
import { labels, languages } from './src/labels';
import { Button, color, s } from './src/ui';

export default function App()
{
	const questionAudio = useRef<(() => void) | null>(null);
	const [busy, setBusy] = useState(false);
	const scroll = useRef<ScrollView>(null);
	const { width, fontScale } = useWindowDimensions();
	const compact = width < 360 || fontScale > 1.25;
	const [ui, setUi] = useState(0);
	const [language, setLanguage] = useState(0);
	const [mode, setMode] = useState(0);
	const [lesson, setLesson] = useState(0);
	const [job, setJob] = useState(0);
	const [brokenLink, setBrokenLink] = useState(false);
	const [revealed, setRevealed] = useState(false);
	const [position, setPosition] = useState(0);
	const [session, setSession] = useState<'practice' | 'mock' | null>(null);
	const [ready, error] = useFonts(
	{
		Atkinson: AtkinsonHyperlegibleNext_400Regular,
		AtkinsonBold: AtkinsonHyperlegibleNext_700Bold
	});
	if (!ready && !error)
	{
		return null;
	}
	const groups = [
		roles.filter(item => !item.source && item.id !== 'hr'),
		roles.filter(item => item.id === 'hr'),
		roles.filter(item => item.source)
	];
	const options = groups[mode];
	const lessons = lessonsFor(options[job]);
	const role = lessons[lesson];
	const item = role.questions[position];

	const t = (key: keyof typeof labels) => labels[key][ui];

	function selectRole(index: number)
	{
		setBrokenLink(false);
		setLesson(0);
		setJob(index);
	}

	function selectMode(index: number)
	{
		setMode(index);
		selectRole(0);
	}

	function openSource()
	{
		const url = role.source ?? role.guide;
		if (url)
		{
			Linking.openURL(url).catch(() => setBrokenLink(true));
		}
	}

	function scrollToQuestion(target: number)
	{
		setRevealed(false);
		setPosition(target);
		Keyboard.dismiss();
		scroll.current?.scrollTo({ y: 0, animated: false });
	}

	const setup = (
		<>
			<View style={s.line}>
				<View style={{ flex: 1, gap: 8 }}>
					<Text style={s.title}>{t('title')}</Text>
					<Text style={s.body}>{t('intro')}</Text>
				</View>
				<Icon name="mic" size={compact ? 68 : 104} />
			</View>
			<Text style={s.accent}>{t('languages')}</Text>
			<View style={s.panel}>
				<Choice icon="world" label={t('ui')} options={languages} value={ui} onSelect={setUi} />
				<View style={s.rule}>
					<Choice icon="speech" label={t('language')} options={languages} value={language} onSelect={setLanguage} />
				</View>
			</View>
			<Text style={s.accent}>{t('track')}</Text>
			<View style={s.panel}>
				<Choice icon="speech" label={t('mode')} options={[t('professions'), t('hr'), t('companies')]} value={mode} onSelect={selectMode} />
				{options.length > 1 && (
					<View style={s.rule}>
						<Choice
							key={mode}
							icon="job"
							label={mode === 2 ? t('company') : t('job')}
							options={options.map(item => item.name[ui])}
							value={job}
							onSelect={selectRole}
						/>
					</View>
				)}
			</View>
			{lessons.length > 1 && (
				<View style={s.panel}>
					<Choice
						key={role.id}
						icon="bulb"
						label={t('lesson')}
						options={lessons.map(item => item.questions[0].lesson?.[ui] ?? t('basics'))}
						value={lesson}
						onSelect={setLesson}
					/>
				</View>
			)}
			{role.guide && (
				<View style={s.card}>
					<Text style={s.label}>{role.questions[0].lesson?.[ui]}</Text>
					<Text style={s.body}>{role.questions[0].theory?.[ui]}</Text>
					<Pressable accessibilityRole="link" onPress={openSource} style={s.line}>
						<Text style={[s.accent, { flex: 1 }]}>{t('source')} · {role.guide.includes('apec.fr') ? 'Apec' : 'Onisep'} ↗</Text>
					</Pressable>
					{brokenLink && <Text accessibilityRole="alert">{t('unavailable')}</Text>}
				</View>
			)}
			{role.source && (
				<View style={s.card}>
					<Text style={s.body}>{t('caseNote')}</Text>
					<Pressable accessibilityRole="link" onPress={openSource} style={s.line}>
						<Text style={[s.accent, { flex: 1, textDecorationLine: 'underline' }]}>{t('source')}</Text>
					</Pressable>
					{brokenLink && <Text accessibilityRole="alert">{t('unavailable')}</Text>}
				</View>
			)}
			<View style={[s.line, { backgroundColor: color.sky, padding: 16, borderRadius: 14 }]}>
				<Icon name="time" size={32} />
				<View style={{ flex: 1 }}>
					<Text style={s.accent}>{t('total')} · {role.questions.length}</Text>
					<Text style={s.body}>{t('duration')}</Text>
				</View>
			</View>
			<View style={{ marginTop: 'auto' }}>
				<Button primary label={t('start')} action={() => setSession('practice')} />
				<Button label={t('mock')} action={() => setSession('mock')} />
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
				<ScrollView ref={scroll} automaticallyAdjustKeyboardInsets key={String(session)} keyboardShouldPersistTaps="handled" contentContainerStyle={[s.content, compact && { padding: 12 }, { direction: ui === 3 ? 'rtl' : 'ltr' }]}>
					{session ? <Interview listen={busy ? undefined : () => questionAudio.current?.()} revealed={revealed} reveal={() => setRevealed(true)} position={position} mock={session === 'mock'} onMove={scrollToQuestion} role={role} ui={ui} language={language} exit={() => { setPosition(0); setRevealed(false); setSession(null); }} /> : setup}
				</ScrollView>
				{session && item && <Voice ref={questionAudio} onBusy={setBusy} key={item.id} id={item.id} ui={ui} language={language} prompt={item.prompt[language]} example={session === 'practice' || revealed ? item.example : undefined} />}
			</SafeAreaView>
		</SafeAreaProvider>
	);
}
