import { Path, Rect, Svg } from 'react-native-svg';
import { type Ref, useImperativeHandle, useEffect, useRef, useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { labels } from './labels';
import { color, s } from './ui';

interface VoiceProps
{
	ref: Ref<() => void>;
	onBusy: (busy: boolean) => void;
	id: string;
	ui: number;
	language: number;
	prompt: string;
	example?: string;
}

const locales = ['fr-FR', 'en-GB', 'ru-RU', 'ar-SA'];

export function Voice({ ref, onBusy, id, ui, language, prompt, example }: VoiceProps)
{
	const t = (key: keyof typeof labels) => labels[key][ui];
	const [slow, setSlow] = useState(false);
	const [message, setMessage] = useState('');
	const [speaking, setSpeaking] = useState(false);
	const startTimeout = useRef<number | undefined>(undefined);
	const current = useRef<SpeechSynthesisUtterance | null>(null);

	const [phase, setPhase] = useState<'idle' | 'asking' | 'recording' | 'playing'>('idle');
	const [clip, setClip] = useState('');
	const recorder = useRef<MediaRecorder | null>(null);
	const playback = useRef<HTMLAudioElement | null>(null);
	const request = useRef(0);
	const limit = useRef<number | undefined>(undefined);

	useEffect(() =>
	{
		if (clip)
		{
			return () => URL.revokeObjectURL(clip);
		}
	}, [clip]);

	function release(discard: boolean)
	{
		request.current++;
		window.clearTimeout(limit.current);
		playback.current?.pause();
		playback.current = null;
		const active = recorder.current;
		recorder.current = null;
		if (active)
		{
			if (discard)
			{
				active.onstop = null;
			}
			if (active.state !== 'inactive')
			{
				active.stop();
			}
			active.stream.getTracks().forEach(track => track.stop());
		}
	}

	function stop()
	{
		release(false);
		setPhase('idle');
		setMessage('');
	}

	async function record()
	{
		if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder)
		{
			setMessage(t('micFail'));
			return;
		}
		const id = ++request.current;
		setPhase('asking');
		setMessage(t('micWait'));
		let stream: MediaStream | undefined;
		try
		{
			stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			if (id !== request.current)
			{
				stream.getTracks().forEach(track => track.stop());
				return;
			}
			const active = new MediaRecorder(stream);
			const parts: Blob[] = [];
			recorder.current = active;
			active.ondataavailable = event =>
			{
				if (event.data.size)
				{
					parts.push(event.data);
				}
			};
			active.onstop = () =>
			{
				if (recorder.current === active)
				{
					stop();
				}
				if (request.current !== id + 1)
				{
					return;
				}
				if (parts.length)
				{
					setClip(URL.createObjectURL(new Blob(parts, { type: active.mimeType || parts[0].type })));
				}
				else
				{
					setMessage(t('micFail'));
				}
			};
			active.onerror = () =>
			{
				if (recorder.current === active)
				{
					release(true);
					setPhase('idle');
					setMessage(t('micFail'));
				}
			};
			active.start();
			setPhase('recording');
			setMessage(t('micLive'));
			limit.current = window.setTimeout(stop, 120000);
		}
		catch
		{
			stream?.getTracks().forEach(track => track.stop());
			if (id === request.current)
			{
				release(true);
				setPhase('idle');
				setMessage(t('micFail'));
			}
		}
	}

	function play(url: string, rate = 1, retry?: () => void)
	{
		const player = new Audio(url);
		player.muted = false;
		player.volume = 1;
		player.playbackRate = rate;
		playback.current = player;
		setPhase('playing');
		player.onended = () =>
		{
			if (playback.current === player)
			{
				stop();
			}
		};
		function failed(error?: unknown)
		{
			if (playback.current === player)
			{
				stop();
				if (error instanceof DOMException && error.name === 'NotAllowedError')
				{
					setMessage(t('audioBlocked'));
					return;
				}
				if (retry)
				{
					retry();
					return;
				}
				setMessage(t('micFailedAudio'));
			}
		}
		function watch()
		{
			if (playback.current === player)
			{
				window.clearTimeout(limit.current);
				limit.current = window.setTimeout(failed, 15000);
			}
		}
		watch();
		player.onwaiting = watch;
		player.onplaying = () =>
		{
			if (playback.current === player)
			{
				window.clearTimeout(limit.current);
			}
		};
		player.onerror = failed;
		player.play().catch(failed);
	}

	function silence()
	{
		window.clearTimeout(startTimeout.current);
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
		function loadVoices()
		{
			window.speechSynthesis?.getVoices();
		}
		loadVoices();
		window.speechSynthesis?.addEventListener?.('voiceschanged', loadVoices);
		function hide()
		{
			if (document.hidden)
			{
				stop();
				silence();
				setSpeaking(false);
			}
		}
		document.addEventListener('visibilitychange', hide);
		return () =>
		{
			release(true);
			document.removeEventListener('visibilitychange', hide);
			window.speechSynthesis?.removeEventListener?.('voiceschanged', loadVoices);
			silence();
		};
	}, []);

	function speak(text: string, locale: string, part: string)
	{
		setMessage(t('audioFile') + ' · ' + locale + ' · eSpeak NG');
		play('/audio/' + id + '-' + part + '.mp3', slow ? 0.8 : 1, () => readAloud(text, locale));
	}

	function readAloud(text: string, locale: string)
	{
		silence();
		setSpeaking(false);
		try
		{
			const voices = window.speechSynthesis.getVoices().filter(item => item.localService);
			const voice = voices.find(item => item.lang === locale)
				?? voices.find(item => item.lang.toLowerCase().split(/[-_]/)[0] === locale.slice(0, 2));
			if (!voice)
			{
				setMessage(t('noVoice'));
				return;
			}
			const line = new SpeechSynthesisUtterance(text);
			line.lang = voice.lang;
			line.voice = voice;
			line.rate = slow ? 0.8 : 1;
			line.onstart = () =>
			{
				if (current.current === line)
				{
					window.clearTimeout(startTimeout.current);
				}
			};
			line.onend = line.onerror = (event: SpeechSynthesisEvent) =>
			{
				if (current.current === line)
				{
					window.clearTimeout(startTimeout.current);
					current.current = null;
					setSpeaking(false);
					if (event.type === 'error')
					{
						setMessage(t('noVoice'));
					}
				}
			};
			current.current = line;
			setMessage(t('voiceSource') + ' · ' + voice.name + ' · ' + voice.lang);
			setSpeaking(true);
			// Some engines accept a request without ever starting the voice.
			startTimeout.current = window.setTimeout(() =>
			{
				if (current.current === line)
				{
					silence();
					setSpeaking(false);
					setMessage(t('noVoice'));
				}
			}, 3500);
			if (window.speechSynthesis.paused)
			{
				window.speechSynthesis.resume();
			}
			window.speechSynthesis.speak(line);
		}
		catch
		{
			window.clearTimeout(startTimeout.current);
			current.current = null;
			setSpeaking(false);
			setMessage(t('noVoice'));
		}
	}

	function listen()
	{
		if (!speaking && phase === 'idle')
		{
			speak(prompt, locales[language], String(language));
		}
	}

	useImperativeHandle(ref, () => listen);
	useEffect(() =>
	{
		onBusy(speaking || phase !== 'idle');
	}, [speaking, phase, onBusy]);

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
				{phase === 'idle' && !speaking ? (
					<View style={[s.row, { gap: 5 }]}>
						{(
							<Pressable accessibilityRole="button" accessibilityLabel={t('recordVoice')} onPress={record}
								style={{ backgroundColor: color.navy, padding: 11, borderRadius: 24 }}>
								<Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
									<Rect x={9} y={2} width={6} height={12} rx={3} />
									<Path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-4 0h8" strokeLinecap="round" />
								</Svg>
							</Pressable>
						)}
						{control(t('listen'), listen)}
						{example && control(t('modelVoice'), () => speak(example, 'fr-FR', 'example'))}
						{control(slow ? '0.8×' : '1×', () => setSlow(!slow))}
						{clip && control(t('micReplay'), () => play(clip))}
						{clip && control(t('micDelete'), () => { setClip(''); setMessage(''); })}
					</View>
				) : control(t('stopVoice'), () => { silence(); setSpeaking(false); stop(); })}
				<Text accessibilityLiveRegion="polite" style={s.small}>{message || (clip ? t('micTemp') : t('listenReady') + ' · ' + locales[language])}</Text>
			</View>
		</View>
	);
}
