import { Icon } from './Icon';
import { Pressable } from 'react-native';
import { Timer } from './Timer';
import { useState } from 'react';
import { useProgress } from './useProgress';
import { Text, TextInput, View } from 'react-native';
import type { Role } from './catalog';
import { labels } from './labels';
import { Button, color, s } from './ui';

interface InterviewProps
{
	role: Role;
	ui: number;
	language: number;
	exit: () => void;
}

export function Interview({ role, ui, language, exit }: InterviewProps)
{
	const [position, setPosition] = useState(0);
	const [hint, setHint] = useState(false);
	const [translation, setTranslation] = useState(false);
	const { progress, status, update } = useProgress(role.id, language);
	const question = role.questions[position];
	const t = (key: keyof typeof labels) => labels[key][ui];

	function move(offset: number)
	{
		setHint(false);
		setTranslation(false);
		setPosition(position + offset);
	}

	if (status === 'loading')
	{
		return <Text style={s.body}>{t('loading')}</Text>;
	}

	const count = role.questions.filter(item => progress[item.id]?.done).length;
	const warning = status === 'error' && <Text accessibilityRole="alert">{t('error')}</Text>;
	if (!question)
	{
		return (
			<View style={s.card}>
				<Text style={s.title}>{t('summary')} · {count} / {role.questions.length}</Text>
				{warning}
				{role.questions.map(item => <Text key={item.id} style={s.body}>{progress[item.id]?.done ? '✓ ' : ''}{item.prompt[language]}</Text>)}
				<Button primary label={t('back')} action={exit} />
			</View>
		);
	}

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
				<Timer key={question.id} ui={ui} />
			</View>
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
			</View>
			<View style={s.card}>
				<Text style={s.label}>{t('notes')}</Text>
				<TextInput
					multiline
					accessibilityLabel={t('notes')}
					style={s.input}
					value={answer.notes}
					onChangeText={notes => update(question.id, { ...answer, notes })}
				/>
				{warning}
				<Button
					label={(answer.done ? '✓ ' : '') + t('done')}
					selected={answer.done}
					action={() => update(question.id, { ...answer, done: !answer.done })}
				/>
			</View>
			<Button primary label={last ? t('finish') : t('next')} action={() => move(1)} />
			{position > 0 && <Button label={t('previous')} action={() => move(-1)} />}
		</>
	);
}
