import { Timer } from './Timer';
import { useState } from 'react';
import { Text, View } from 'react-native';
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
	const question = role.questions[position];
	const t = (key: keyof typeof labels) => labels[key][ui];

	function move(offset: number)
	{
		setHint(false);
		setTranslation(false);
		setPosition(position + offset);
	}

	if (!question)
	{
		return (
			<View style={s.card}>
				<Text style={s.title}>{t('summary')}</Text>
				{role.questions.map(item => <Text key={item.id} style={s.body}>{item.prompt[language]}</Text>)}
				<Button primary label={t('back')} action={exit} />
			</View>
		);
	}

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
			<Button primary label={last ? t('finish') : t('next')} action={() => move(1)} />
			{position > 0 && <Button label={t('previous')} action={() => move(-1)} />}
		</>
	);
}
