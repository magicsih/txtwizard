import {
	define,
	input,
	area,
	choice,
	numeric,
	integer,
	number,
	formatter,
	requireValue
} from './shared';
const paint = define('design', 'Color');
const css = define('design', 'CSS');
const size = define('design', 'Layout');
const color = (label: string, value: string) => input(label, value, 'color');
function rgb(hex: string) {
	requireValue(/^#[\da-f]{6}$/i.test(hex));
	return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}
function hex(channels: number[]) {
	return (
		'#' +
		channels
			.map((v) => Math.round(v).toString(16).padStart(2, '0'))
			.join('')
			.toUpperCase()
	);
}
function mix(a: number[], b: number[], t: number) {
	return a.map((v, i) => v + (b[i] - v) * t);
}
function hsl(channels: number[]) {
	const [r, g, b] = channels.map((v) => v / 255);
	const hi = Math.max(r, g, b),
		lo = Math.min(r, g, b),
		delta = hi - lo;
	const light = (hi + lo) / 2;
	if (!delta) return [0, 0, light];
	const hue = hi === r ? (g - b) / delta : hi === g ? 2 + (b - r) / delta : 4 + (r - g) / delta;
	return [(hue * 60 + 360) % 360, delta / (1 - Math.abs(2 * light - 1)), light];
}
function hueToRgb(h: number, s: number, l: number) {
	const a = s * Math.min(l, 1 - l);
	return [0, 8, 4].map((offset) => {
		const k = (offset + h / 30) % 12;
		return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
	});
}
// https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
function luminance(channels: number[]) {
	return channels.reduce((sum, v, i) => {
		const c = v / 255;
		return (
			sum + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
		);
	}, 0);
}
function decimal(x: number) {
	return String(+x.toFixed(5));
}
export const design = [
	paint(
		'color-values',
		'Color value converter',
		'Read an sRGB color in HEX, RGB, HSL and approximate CMYK.',
		'Pick an opaque color. The CMYK conversion assumes ideal inks and is only a starting point for print work.',
		[color('Color', '#336699')],
		'rgb(51, 102, 153)',
		([c]) => {
			const channels = rgb(c),
				[h, s, l] = hsl(channels),
				max = Math.max(...channels);
			const ink = channels
				.map((x) => (max ? 1 - x / max : 0))
				.concat(1 - max / 255)
				.map((v) => Math.round(v * 100) + '%');
			return [
				hex(channels),
				'rgb(' + channels.join(', ') + ')',
				'hsl(' + decimal(h) + ' ' + decimal(s * 100) + '% ' + decimal(l * 100) + '%)',
				'CMYK ' + ink.join(' ')
			].join('\n');
		}
	),
	paint(
		'color-contrast',
		'Text contrast checker',
		'Check an opaque foreground against its background using relative luminance.',
		'The WCAG AA thresholds are 4.5:1 for regular text and 3:1 for large text. Decisions use the unrounded ratio. Check every background separately.',
		[color('Text', '#222222'), color('Background', '#ffffff')],
		'Regular AA · Pass',
		([a, b], l) => {
			const [x, y] = [a, b].map((c) => luminance(rgb(c))).sort((u, v) => u - v);
			const ratio = (y + 0.05) / (x + 0.05);
			return [
				a + ' on ' + b,
				formatter(l, 4)(ratio) + ':1',
				'Regular AA · ' + (ratio >= 4.5 ? 'Pass' : 'Fail'),
				'Large AA · ' + (ratio >= 3 ? 'Pass' : 'Fail')
			].join('\n');
		}
	),
	paint(
		'hue-harmony',
		'Color harmony palette',
		'Build a coordinated palette by rotating a color around the HSL wheel.',
		'Pick a non-gray base color. Saturation and lightness stay fixed. Check contrast before using a pair for text.',
		[color('Base', '#ff0000'), choice('Harmony', 'Triad', 'Complement', 'Neighbors', 'Square')],
		'#00FF00',
		([base, m]) => {
			const [h, s, l] = hsl(rgb(base));
			requireValue(s > 0);
			const offsets =
				m === 'Triad'
					? [0, 120, 240]
					: m === 'Square'
						? [0, 90, 180, 270]
						: m === 'Complement'
							? [0, 180]
							: [330, 0, 30];
			return offsets.map((v) => hex(hueToRgb((h + v) % 360, s, l))).join('\n');
		}
	),
	paint(
		'tonal-scale',
		'Tint and shade scale',
		'Create a scale of lighter and darker swatches from a base color.',
		'Choose one to ten steps per side. The outermost swatches approach white and black without reaching them. Mixing uses sRGB channels.',
		[color('Base', '#0088ff'), numeric('Steps per side', 2)],
		'#55B0FF',
		([base, n]) => {
			const count = integer(n, 1, 10),
				channels = rgb(base);
			return Array.from({ length: 2 * count + 1 }, (_, i) =>
				hex(
					mix(channels, i < count ? [255, 255, 255] : [0, 0, 0], Math.abs(i - count) / (count + 1))
				)
			).join('\n');
		}
	),
	paint(
		'flatten-opacity',
		'Opacity preview',
		'Find the solid equivalent of a translucent overlay on an opaque surface.',
		'Opacity runs from 0 to 100 percent. Each sRGB channel blends linearly and rounds to the nearest byte.',
		[color('Overlay', '#000000'), color('Surface', '#ffffff'), numeric('Opacity (%)', 50)],
		'#808080',
		([top, base, t]) => hex(mix(rgb(base), rgb(top), number(t, 0, 100) / 100))
	),
	paint(
		'nearest-swatch',
		'Nearest palette color',
		'Rank a list of swatches by distance from a target color.',
		'Enter up to 100 six-digit hex codes separated by spaces. Euclidean distance uses raw RGB bytes and does not model human perception.',
		[color('Target', '#111111'), area('Palette', '#000000 #ffffff #888888')],
		'#000000 · 29.445',
		([target, palette], l) => {
			const t = rgb(target),
				list = palette.trim().split(/\s+/);
			requireValue(list.length <= 100);
			return list
				.map((v) => ({ v, d: Math.hypot(...rgb(v).map((x, i) => x - t[i])) }))
				.sort((a, b) => a.d - b.d)
				.map(({ v, d }) => v + ' · ' + formatter(l)(d))
				.join('\n');
		}
	),
	css(
		'linear-gradient',
		'CSS gradient builder',
		'Build a linear gradient with an adjustable middle stop.',
		'Enter a clockwise angle in degrees from the upward axis, then choose where the middle color appears along the gradient.',
		[
			color('Start', '#002244'),
			color('Middle', '#4477bb'),
			color('End', '#ccffff'),
			numeric('Middle stop (%)', 40),
			numeric('Angle (°)', 120)
		],
		'linear-gradient(120deg',
		([a, b, c, stop, angle]) =>
			'background: linear-gradient(' +
			number(angle, 0, 360) +
			'deg, ' +
			hex(rgb(a)) +
			' 0%, ' +
			hex(rgb(b)) +
			' ' +
			number(stop, 0, 100) +
			'%, ' +
			hex(rgb(c)) +
			' 100%);'
	),
	css(
		'box-shadow',
		'Box shadow builder',
		'Write a CSS shadow with independent offsets, spread, blur and transparency.',
		'Pixels may be negative for offset and spread. Blur starts at zero and opacity ends at 100 percent.',
		[
			numeric('Right (px)', 0),
			numeric('Down (px)', 6),
			numeric('Blur (px)', 16),
			numeric('Spread (px)', 0),
			color('Shadow', '#123456'),
			numeric('Opacity (%)', 20)
		],
		'6px 16px 0px',
		([x, y, b, s, c, o]) =>
			'box-shadow: ' +
			[x, y, b, s].map((v, i) => number(v, i === 2 ? 0 : -10000, 10000) + 'px').join(' ') +
			' rgb(' +
			rgb(c).join(' ') +
			' / ' +
			number(o, 0, 100) +
			'%);'
	),
	css(
		'corner-radius',
		'Corner radius planner',
		'Fit four requested radii to a rectangular box.',
		'Adjacent radii cannot exceed the shared side. A common scale factor shrinks all corners when needed. Values are in pixels.',
		[
			numeric('Width', 120),
			numeric('Height', 60),
			numeric('Top left', 50),
			numeric('Top right', 30),
			numeric('Bottom right', 10),
			numeric('Bottom left', 50)
		],
		'30px 18px 6px 30px',
		([w, h, ...r]) => {
			const width = number(w, 1),
				height = number(h, 1);
			const radii = r.map((v) => number(v));
			const ratio = Math.min(
				1,
				...radii.map((n, i) => (i % 2 ? height : width) / (n + radii[(i + 1) % 4]))
			);
			return 'border-radius: ' + radii.map((n) => decimal(n * ratio) + 'px').join(' ') + ';';
		}
	),
	size(
		'column-grid',
		'Column grid calculator',
		'Calculate content width and column start positions.',
		'Subtract two equal side margins and the gaps before dividing the rest among 1 to 64 columns. Fractional positions are rounded only for display.',
		[
			numeric('Canvas (px)', 1200),
			numeric('Columns', 12),
			numeric('Gutter (px)', 20),
			numeric('Margin per side (px)', 40)
		],
		'Column width · 75 px',
		([w, n, g, m], l) => {
			const width = number(w, 1),
				cols = integer(n, 1, 64),
				gap = number(g),
				margin = number(m),
				format = formatter(l);
			const unit = (width - 2 * margin - gap * (cols - 1)) / cols;
			requireValue(unit > 0);
			return [
				'Column width · ' + format(unit) + ' px',
				...Array.from(
					{ length: cols },
					(_, i) => format(i + 1) + ' · ' + format(margin + i * (unit + gap)) + ' px'
				)
			].join('\n');
		}
	),
	css(
		'fluid-type',
		'Fluid font sizing',
		'Create a CSS clamp rule that interpolates between two viewport widths.',
		'Enter increasing viewport widths and font sizes in pixels. The font stops growing at the upper width. Check zoom and legibility on actual screens.',
		[
			numeric('Narrow viewport (px)', 320),
			numeric('Wide viewport (px)', 1280),
			numeric('Minimum text (px)', 16),
			numeric('Maximum text (px)', 28)
		],
		'clamp(16px, 12px + 1.25vw, 28px)',
		([a, b, c, d]) => {
			const [start, end, lo, hi] = [a, b, c, d].map((x) => integer(x, 1, 50000));
			requireValue(end > start && hi > lo);
			const slope = (hi - lo) / (end - start);
			return (
				'font-size: clamp(' +
				lo +
				'px, ' +
				decimal(lo - slope * start) +
				'px + ' +
				decimal(100 * slope) +
				'vw, ' +
				hi +
				'px);'
			);
		}
	),
	size(
		'type-scale',
		'Typography scale',
		'Build a hierarchy of font sizes from a base and ratio.',
		'Each higher level multiplies by the ratio. Two smaller levels divide by the same ratio. Choose up to eight heading levels.',
		[numeric('Base (px)', 16), numeric('Ratio', 1.25), numeric('Larger sizes', 4)],
		'+2 · 25 px',
		([b, r, n], l) => {
			const base = number(b, 1, 1000),
				ratio = number(r, 1.01, 3),
				count = integer(n, 1, 8);
			return Array.from(
				{ length: count + 3 },
				(_, i) =>
					(i > 2 ? '+' : '') + (i - 2) + ' · ' + formatter(l)(base * ratio ** (i - 2)) + ' px'
			).join('\n');
		}
	),
	size(
		'crop-window',
		'Center crop planner',
		'Find the largest centered crop for a target aspect ratio.',
		'Use source dimensions in pixels and a width-to-height ratio. Odd leftover pixels go to the right or bottom. This returns coordinates only.',
		[
			numeric('Width (px)', 1920),
			numeric('Height (px)', 1080),
			numeric('Ratio width', 1),
			numeric('Ratio height', 1)
		],
		'Left · 420 px',
		([x, y, a, b], l) => {
			const [w, h, r, s] = [x, y, a, b].map((v) => integer(v, 1, 1e6));
			const width = Math.min(w, Math.round((h * r) / s)),
				height = Math.min(h, Math.round((w * s) / r));
			requireValue(width && height);
			return [Math.floor((w - width) / 2), Math.floor((h - height) / 2), width, height]
				.map((n, i) => ['Left', 'Top', 'Width', 'Height'][i] + ' · ' + formatter(l)(n) + ' px')
				.join('\n');
		}
	),
	size(
		'print-resolution',
		'Print resolution check',
		'Estimate pixel density and the largest natural print size at a target resolution.',
		'Enter the image dimensions in pixels and the intended width in inches. The calculation keeps aspect ratio and excludes bleed.',
		[
			numeric('Pixel width', 3000),
			numeric('Pixel height', 2000),
			numeric('Print width (in)', 10),
			numeric('Target pixels per inch', 300)
		],
		'300 PPI',
		([a, b, c, d], l) => {
			const w = integer(a, 1, 1e6),
				h = integer(b, 1, 1e6),
				width = number(c, 0.01, 10000),
				ppi = number(d, 1, 10000),
				f = formatter(l);
			return f(w / width) + ' PPI\nAt target · ' + f(w / ppi) + ' × ' + f(h / ppi) + ' in';
		}
	),
	css(
		'sprite-offset',
		'Sprite sheet position',
		'Find the CSS offsets for one tile on a uniform sprite sheet.',
		'Count from tile one in the top left and read across each row. The sheet must have no gutters or outer padding.',
		[
			numeric('Tile width (px)', 32),
			numeric('Tile height (px)', 32),
			numeric('Columns', 8),
			numeric('Tile number', 12)
		],
		'-96px -32px',
		([x, y, n, k]) => {
			const w = integer(x),
				h = integer(y),
				cols = integer(n),
				i = integer(k, 1, 1e6) - 1;
			return 'background-position: ' + -(i % cols) * w + 'px ' + -Math.floor(i / cols) * h + 'px;';
		}
	)
];
