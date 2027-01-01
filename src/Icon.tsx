import { SvgXml } from 'react-native-svg';

const drawings =
{
	"logo": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"32\" height=\"32\" rx=\"9\" stroke=\"none\" fill=\"#0b3a75\"/><path d=\"M7 8h18v13H15l-6 5v-5H7Z\" fill=\"white\" stroke=\"white\"/><path d=\"M11 13h10m-10 4h6\"/><circle cx=\"24\" cy=\"21\" r=\"4\" fill=\"#ffe17a\"/></svg>",
	"arrow": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 16h21m-9-9 9 9-9 9\" stroke=\"white\"/></svg>",
	"left": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M27 16H6m9-9-9 9 9 9\" stroke=\"#0b3a75\"/></svg>",
	"down": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 13 7 7 7-7\"/></svg>",
	"right": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m13 9 7 7-7 7\"/></svg>",
	"job": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"9\" width=\"26\" height=\"18\" rx=\"4\" fill=\"#c5e1fa\"/><path d=\"M11 9V5h10v4M3 16q13 5 26 0\"/><rect x=\"13\" y=\"15\" width=\"6\" height=\"6\" rx=\"1\" fill=\"#ffe17a\"/></svg>",
	"world": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"#c5e1fa\"/><ellipse cx=\"16\" cy=\"16\" rx=\"6\" ry=\"13\" fill=\"white\"/><path d=\"M3 16h26\"/></svg>",
	"speech": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 6h26v17H16l-8 5v-5H3Z\" fill=\"#c5e1fa\"/><path d=\"M9 12h14M9 17h8\"/></svg>",
	"bulb": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 23C12 18 6 18 6 12a10 10 0 0 1 20 0c0 6-6 6-6 11Z\" fill=\"#ffe17a\"/><path d=\"M13 26h6m-5 3h4m-2-7v-8m-3-2 3 3 3-3\"/></svg>",
	"time": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"18\" r=\"11\" fill=\"white\"/><path fill=\"#ffe17a\" d=\"M16 7v11l8-7A11 11 0 0 0 16 7Z\"/><path d=\"M13 3h6m-3 0v4m9 3 2-2\"/></svg>",
	"speaker": '<svg viewBox="0 0 24 24" fill="none" stroke="#0b3a75" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 6q6 6 0 12"/></svg>',
	"play": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 7v18l14-9Z\" fill=\"white\" stroke=\"white\"/></svg>",
	"pause": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 8v16m10-16v16\" stroke=\"white\" stroke-width=\"5\"/></svg>",
	"reset": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 13a11 11 0 1 1 1 9M5 5v9h9\"/></svg>",
	"yes": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"13\" stroke=\"#17733d\" fill=\"#e1f6e8\"/><path d=\"m10 16 4 4 8-9\" stroke=\"#17733d\"/></svg>",
	"no": "<svg  viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"#0b3a75\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"12\" stroke=\"#8296ac\" stroke-dasharray=\"4 4\"/></svg>",
	"mic": "<svg viewBox=\"0 0 120 120\" stroke=\"#0b3a75\" stroke-width=\"3.3\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><circle cx=\"61\" cy=\"63\" r=\"51\" fill=\"#dcedff\" stroke=\"none\"/><path d=\"M14 101h94\"/><path d=\"M28 34h52q9 0 9 9v20q0 9-9 9H54L36 85V72h-8q-8 0-8-9V43q0-9 8-9Z\" fill=\"#c5e1fa\"/><rect x=\"39\" y=\"11\" width=\"32\" height=\"53\" rx=\"16\" fill=\"white\"/><path d=\"M39 28h10m-10 9h10m22-9H61m10 9H61M29 48a26 26 0 0 0 52 0M55 75v20m-16 5q16-10 32 0\"/><path d=\"M78 14h25q9 0 9 9v17q0 8-9 8h-2v10L89 48H78q-7 0-7-8V23q0-9 7-9Z\" fill=\"#ffe17a\"/><path d=\"M86 27q1-7 8-5 7 4 0 9l-3 2v1m0 6h.1\"/></svg>",
	"result": "<svg viewBox=\"0 0 120 120\" stroke=\"#0b3a75\" stroke-width=\"3.3\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><circle cx=\"61\" cy=\"63\" r=\"51\" fill=\"#dcedff\" stroke=\"none\"/><path d=\"M14 101h94\"/><g transform=\"rotate(8 60 60)\"><rect x=\"29\" y=\"16\" width=\"63\" height=\"84\" rx=\"8\" fill=\"#c5e1fa\"/><rect x=\"36\" y=\"23\" width=\"49\" height=\"70\" rx=\"4\" fill=\"white\"/><rect x=\"47\" y=\"11\" width=\"27\" height=\"16\" rx=\"5\" fill=\"#ffe17a\"/><path d=\"m43 43 4 4 7-9m-11 20 4 4 7-9m5-10h18m-18 15h13M44 76h22\"/></g><circle cx=\"88\" cy=\"83\" r=\"20\" fill=\"#ffe17a\"/><path d=\"m78 83 7 7 13-15\"/></svg>"
};

export type IconName = keyof typeof drawings;

export function Icon({ name, size = 24, mirror = false }: { name: IconName; size?: number; mirror?: boolean })
{
	return (
		<SvgXml
			xml={drawings[name]}
			width={size}
			height={size}
			accessible={false}
			style={mirror ? { transform: [{ scaleX: -1 }] } : undefined}
		/>
	);
}
