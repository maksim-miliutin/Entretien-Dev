import { experience, reference } from './references';
import { review } from './review';
import { Icon } from './Icon';
import { Timer } from './Timer';
import { useState } from 'react';
import { useProgress } from './useProgress';
import { Platform, Linking, Pressable, Text, TextInput, View } from 'react-native';
import type { Role } from './catalog';
import { labels } from './labels';
import { Button, color, s } from './ui';

interface InterviewProps
{
	listen?: () => void;
	revealed: boolean;
	reveal: () => void;
	mock: boolean;
	role: Role;
	ui: number;
	language: number;
	exit: () => void;
	position: number;
	onMove: (target: number) => void;
}

export function Interview({ listen, revealed, reveal, position, mock, role, ui, language, exit, onMove }: InterviewProps)
{
	const [star, setStar] = useState(false);
	const [brokenLink, setBrokenLink] = useState(false);
	const [example, setExample] = useState(false);
	const [hint, setHint] = useState(false);
	const [translation, setTranslation] = useState(false);
	const { progress, status, update } = useProgress(role.id, language);
	const question = role.questions[position];
	const t = (key: keyof typeof labels) => labels[key][ui];

	function openGuide()
	{
		Linking.openURL(experience).catch(() => setBrokenLink(true));
	}

	function move(target: number)
	{
		setBrokenLink(false);
		setStar(false);
		setExample(false);
		setHint(false);
		setTranslation(false);
		onMove(target);
	}

	if (status === 'loading')
	{
		return <Text style={s.body}>{t('loading')}</Text>;
	}

	const { completed, first } = review(role, progress);
	const warning = status === 'error' && <Text accessibilityRole="alert">{t('error')}</Text>;
	if (!question)
	{
		return (
			<>
				<View style={s.line}>
					<View style={{ flex: 1, gap: 6 }}>
						<Text style={s.title}>{t('summary')}</Text>
						<Text style={s.body}>{role.name[ui]}</Text>
						<Text style={s.accent}>{completed} / {role.questions.length} · {t('done')}</Text>
					</View>
					<Icon name="result" size={100} />
				</View>
				{warning}
				<Text style={s.label}>{t('review')}</Text>
				<View style={s.panel}>
					{role.questions.map((item, index) =>
					{
						const done = progress[item.id]?.done;
						return (
							<Pressable
								key={item.id}
								accessibilityRole="button"
								style={[s.line, index > 0 && s.rule, { padding: 13 }]}
								onPress={() => move(index)}
							>
								<Icon name={done ? 'yes' : 'no'} />
								<View style={{ flex: 1 }}>
									<Text style={s.label}>{item.topic[ui]}</Text>
									<Text style={[s.body, { textAlign: language === 3 ? 'right' : 'left' }]}>{item.prompt[language]}</Text>
									<Text style={s.small}>{done ? t('done') : t('pending')}</Text>
								</View>
								<Icon name="right" mirror={ui === 3} />
							</Pressable>
						);
					})}
				</View>
				<Button label={t('back')} action={exit} />
				<Button primary label={first < 0 ? t('start') : t('resume')} action={() => move(Math.max(0, first))} />
			</>
		);
	}

	const url = reference(role, question);
	const answer = progress[question.id] ?? { notes: '', done: false };
	const last = position === role.questions.length - 1;
	return (
		<>
			<View style={s.line}>
				<Pressable accessibilityRole="button" onPress={exit} style={s.line}>
					<Icon name="left" mirror={ui === 3} />
					<Text style={s.accent}>{t('back')}</Text>
				</Pressable>
				<Text style={[s.small, { flex: 1, textAlign: 'right' }]}>{role.name[ui]}</Text>
			</View>
			<View style={s.row} accessibilityLabel={String(position + 1) + ' / ' + role.questions.length}>
				{role.questions.map((item, index) => (
					<View key={item.id} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: index <= position ? color.navy : color.line }} />
				))}
			</View>
			<View style={s.card}>
				<Text style={s.accent}>{position + 1} / {role.questions.length} · {question.topic[ui]}</Text>
				<Text style={[s.title, { textAlign: language === 3 ? 'right' : 'left' }]}>{question.prompt[language]}</Text>
				{Platform.OS === 'web' && (
					<Pressable accessibilityRole="button" onPress={listen} disabled={!listen}
						style={[s.line, s.selected, { borderRadius: 12, paddingHorizontal: 14, opacity: listen ? 1 : 0.55 }]}>
						<Icon name="speaker" />
						<Text style={[s.accent, { flex: 1 }]}>{t('hearQuestion')}</Text>
					</Pressable>
				)}
				<Timer key={question.id} ui={ui} />
				<View style={{ gap: 4 }}>
					<Text style={s.small}>{role.source ? t('caseNote') : t('credit')}</Text>
					<Pressable accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center' }}
						onPress={() => Linking.openURL(url).catch(() => setBrokenLink(true))}>
						<Text style={[s.accent, { textDecorationLine: 'underline' }]}>{t('reading')} · {url.split('/')[2]} ↗</Text>
					</Pressable>
					{brokenLink && <Text accessibilityRole="alert">{t('unavailable')}</Text>}
				</View>
			</View>
			{mock && !revealed ? (
				<Button label={t('reveal')} action={reveal} />
			) : (
				<View style={s.panel}>
					{ui !== language && (
						<Pressable accessibilityRole="button" accessibilityState={{ expanded: translation }} onPress={() => setTranslation(!translation)}>
							<View style={[s.line, { padding: 14 }]}>
								<Icon name="speech" />
								<Text style={[s.accent, { flex: 1 }]}>{t('translation')}</Text>
								<Icon name="down" />
							</View>
							{translation && <Text style={[s.body, { padding: 14, paddingTop: 0 }]}>{question.prompt[ui]}</Text>}
						</Pressable>
					)}
					<Pressable accessibilityRole="button" accessibilityState={{ expanded: hint }} onPress={() => setHint(!hint)} style={ui !== language && s.rule}>
						<View style={[s.line, { padding: 14 }]}>
							<Icon name="bulb" />
							<Text style={[s.accent, { flex: 1 }]}>{t('hint')}</Text>
							<Icon name="down" />
						</View>
						{hint && <Text style={[s.body, { padding: 14, paddingTop: 0 }]}>{question.hint[ui]}</Text>}
					</Pressable>
					<Pressable
						accessibilityRole="button"
						accessibilityState={{ expanded: example }}
						onPress={() => setExample(!example)}
						style={[s.rule, s.line, { padding: 14 }]}
					>
						<Icon name="job" />
						<Text style={[s.accent, { flex: 1 }]}>{t('example')}</Text>
						<Icon name="down" />
					</Pressable>
					{example && (
						<View style={{ padding: 14, paddingTop: 0, gap: 8 }}>
							<Text selectable style={[s.body, { textAlign: 'left', writingDirection: 'ltr' }]}>{question.example}</Text>
							<Text style={s.small}>{t('adapt')}</Text>
						</View>
					)}
					<Pressable accessibilityRole="button" accessibilityState={{ expanded: star }} onPress={() => setStar(!star)} style={[s.line, s.rule]}>
						<Text style={[s.accent, { flex: 1 }]}>{t('star')}</Text>
						<Text style={s.accent}>{star ? '−' : '+'}</Text>
					</Pressable>
					{star && (
						<View style={{ padding: 14, gap: 8 }}>
							<Text style={s.body}>{t('situation')}</Text>
							<Text style={s.body}>{t('task')}</Text>
							<Text style={s.body}>{t('action')}</Text>
							<Text style={s.body}>{t('result')}</Text>
							<Pressable accessibilityRole="link" onPress={openGuide} style={s.line}>
								<Text style={s.accent}>France Travail ↗</Text>
							</Pressable>
						</View>
					)}
				</View>
			)}
			<View style={{ gap: 8 }}>
				<Text style={s.accent}>{t('notes')}</Text>
				<TextInput
					multiline
					placeholder={t('placeholder')}
					placeholderTextColor={color.muted}
					accessibilityLabel={t('notes')}
					style={s.input}
					value={answer.notes}
					onChangeText={notes => update(question.id, { ...answer, notes })}
				/>
				{warning}
				<Pressable
					accessibilityRole="checkbox"
					accessibilityState={{ checked: answer.done }}
					style={s.line}
					onPress={() => update(question.id, { ...answer, done: !answer.done })}
				>
					<Icon name={answer.done ? 'yes' : 'no'} />
					<Text style={[s.accent, { flex: 1 }]}>{t('done')}</Text>
				</Pressable>
			</View>
			<View style={[s.line, { marginTop: 'auto' }]}>
				{position > 0 && (
					<Pressable accessibilityRole="button" accessibilityLabel={t('previous')} onPress={() => move(position - 1)} style={[s.panel, { padding: 14 }]}>
						<Icon name="left" mirror={ui === 3} />
					</Pressable>
				)}
				<View style={{ flex: 1 }}>
					<Button primary label={last ? t('finish') : t('next')} action={() => move(position + 1)} />
				</View>
			</View>
		</>
	);
}
