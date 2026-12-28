import { Timer } from './Timer';
import { useState } from 'react';
import { useProgress } from './useProgress';
import { Text, TextInput, View } from 'react-native';
import type { Role } from './catalog';
import { labels } from './labels';
import { Button, s } from './ui';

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
			<View style={s.row}>
				<Button label={t('back')} action={exit} />
			</View>
			<View style={s.card}>
				<Text style={s.brand}>{position + 1} / {role.questions.length} · {question.topic[ui]}</Text>
				<Text style={[s.title, { textAlign: language === 3 ? 'right' : 'left' }]}>{question.prompt[language]}</Text>
				<Timer key={question.id} ui={ui} />
				<View style={s.row}>
					{ui !== language && <Button label={t('translation')} selected={translation} action={() => setTranslation(!translation)} />}
					<Button label={t('hint')} selected={hint} action={() => setHint(!hint)} />
				</View>
				{translation && <Text style={s.body}>{question.prompt[ui]}</Text>}
				{hint && <Text style={s.body}>{question.hint[ui]}</Text>}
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
