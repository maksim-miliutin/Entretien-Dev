import { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { labels } from './labels';
import { color, s } from './ui';

interface VoiceProps
{
	ui: number;
	language: number;
	prompt: string;
	example?: string;
}

const locales = ['fr-FR', 'en-GB', 'ru-RU', 'ar-SA'];

export function Voice({ ui, language, prompt, example }: VoiceProps)
{
	const t = (key: keyof typeof labels) => labels[key][ui];
	const [slow, setSlow] = useState(false);
	const [message, setMessage] = useState('');
	const [speaking, setSpeaking] = useState(false);
	const current = useRef<SpeechSynthesisUtterance | null>(null);

	function silence()
	{
		if (current.current)
		{
			current.current = null;
			window.speechSynthesis.cancel();
		}
	}

	useEffect(() =>
	{
		if (Platform.OS !== 'web')
		{
			return;
		}
		window.speechSynthesis?.getVoices();
		function hide()
		{
			if (document.hidden)
			{
				silence();
				setSpeaking(false);
			}
		}
		document.addEventListener('visibilitychange', hide);
		return () =>
		{
			document.removeEventListener('visibilitychange', hide);
			silence();
		};
	}, []);

	function speak(text: string, locale: string)
	{
		silence();
		setSpeaking(false);
		setMessage('');
		try
		{
			const voices = window.speechSynthesis.getVoices().filter(item => item.localService);
			const voice = voices.find(item => item.lang === locale)
				?? voices.find(item => item.lang.toLowerCase().split(/[-_]/)[0] === locale.slice(0, 2));
			if (!voice)
			{
				setMessage(t('voiceMissing'));
				return;
			}
			const line = new SpeechSynthesisUtterance(text);
			line.lang = voice.lang;
			line.voice = voice;
			line.rate = slow ? 0.8 : 1;
			line.onend = line.onerror = (event: SpeechSynthesisEvent) =>
			{
				if (current.current === line)
				{
					current.current = null;
					setSpeaking(false);
					if (event.type === 'error')
					{
						setMessage(t('voiceMissing'));
					}
				}
			};
			current.current = line;
			setMessage(voice.name + ' · ' + voice.lang);
			setSpeaking(true);
			window.speechSynthesis.speak(line);
		}
		catch
		{
			current.current = null;
			setSpeaking(false);
			setMessage(t('voiceMissing'));
		}
	}

	if (Platform.OS !== 'web')
	{
		return null;
	}

	function control(label: string, action: () => void)
	{
		return (
			<Pressable accessibilityRole="button" onPress={action} style={[s.button, s.selected, { paddingHorizontal: 10 }]}>
				<Text style={s.accent}>{label}</Text>
			</Pressable>
		);
	}

	return (
		<View style={{ backgroundColor: 'white', borderTopWidth: 1, borderColor: color.line }}>
			<View style={{ maxWidth: 620, width: '100%', alignSelf: 'center', padding: 10, gap: 6, direction: ui === 3 ? 'rtl' : 'ltr' }}>
				<View style={s.row}>
					{speaking ? control(t('stopVoice'), () => { silence(); setSpeaking(false); })
						: control(t('listen'), () => speak(prompt, locales[language]))}
					{!speaking && example && control(t('modelVoice'), () => speak(example, 'fr-FR'))}
					{!speaking && control(slow ? '0.8×' : '1×', () => setSlow(!slow))}
				</View>
				<Text accessibilityLiveRegion="polite" style={s.small}>{message || t('voiceSource') + ' · ' + locales[language]}</Text>
			</View>
		</View>
	);
}
