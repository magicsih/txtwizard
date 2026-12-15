// The same bounds are enforced by the HTML controls and by each task.
export type Field = [string, string, 'color' | 'lines' | string[] | number, number?];
type Config = { guide: string; fields: Field[] };
const config = (guide: string, ...fields: Field[]): Config => ({ guide, fields });
const page: Field = ['Page number', '1', 1, 100];
const range: Field = ['Pages, e.g. 1,3-5', '1', 90];
const paper: Field = ['Sheet', 'A4', ['A4', 'Letter']];
const gaps: Field = ['Mode', 'Practice', ['Practice', 'Reference']];
export const controls: Record<string, Config> = {
	'photo-crop': config(
		'Choose a frame such as 4:5 for a portrait. The largest centered rectangle with that ratio is kept at its original resolution.',
		['Frame', '1:1', ['1:1', '4:5', '3:2', '16:9', '9:16']]
	),
	'photo-reflect': config(
		'Try a horizontal reflection for a selfie. Letters and numbers will also be reversed.',
		['Direction', 'Left to right', ['Left to right', 'Top to bottom']]
	),
	'photo-turn': config(
		'Pick the clockwise angle after your device has applied camera orientation. A quarter turn swaps width and height.',
		['Clockwise', '90°', ['90°', '180°', '270°']]
	),
	'photo-frame': config(
		'For a 20 pixel frame the image gains 40 pixels in both dimensions. Transparency inside the photo is preserved.',
		['Width (px)', '20', 1, 500],
		['Border', '#f6eee2', 'color']
	),
	'photo-avatar': config(
		'A centered circle is cut from the shortest side of your photo. Recenter the subject before importing for best results.'
	),
	'photo-caption': config(
		'Enter a name or short credit. White text scales to fit a dark, translucent strip in the selected corner.',
		['Credit', 'Studio North', 48],
		['Corner', 'Bottom right', ['Bottom right', 'Bottom left', 'Top right', 'Top left']]
	),
	'photo-sheet': config(
		'Select several files together. Each photo fits inside a 320 × 240 slot in selection order. Short rows leave empty space.',
		['Columns', '3', 1, 5]
	),
	'photo-alpha': config(
		'Try a white background with a tolerance of 15. Pixels within that RGB distance turn transparent, including matching colors inside the subject.',
		['Background', '#ffffff', 'color'],
		['Tolerance', '15', 0, 200]
	),
	'photo-duo': config(
		'Each pixel is placed between the two colors according to its brightness. Try blue shadows and warm yellow highlights.',
		['Shadow', '#213951', 'color'],
		['Highlight', '#ffdc92', 'color']
	),
	'photo-blocks': config(
		'Increase the size to make a coarser mosaic. This decorative effect is unsuitable for concealing private details.',
		['Block width (px)', '12', 2, 200]
	),
	'photo-ink': config(
		'Pixels darker than the threshold become black. Increase the value to retain faint writing on light paper.',
		['Threshold', '145', 1, 254]
	),
	'photo-tone': config(
		'Raise brightness for dark pictures. Positive contrast moves colors away from middle gray. The adjustments apply to all three RGB channels.',
		['Brightness', '10', -100, 100],
		['Contrast (%)', '15', -100, 100]
	),
	'photo-palette': config(
		'The photo is sampled in a small preview. Similar colors share a bucket and each swatch shows the average RGB in a top bucket. Transparent pixels are skipped.',
		['Maximum colors', '6', 2, 12]
	),
	'photo-ascii': config(
		'Use a fixed-width font to display the downloaded text. The grid allows extra height for each character and uses dark symbols for shadows.',
		['Columns', '60', 15, 150]
	),
	'pdf-folios': config(
		'Use 1 for a complete report or another starting number for a chapter. Numbers appear in the bottom center. Leave room for them in the source.',
		['First number', '1', 0, 99999]
	),
	'pdf-stamp': config(
		'Choose a short label such as DRAFT. Each diagonal stamp is scaled to the visible page width. Use basic Latin text.',
		['Label', 'DRAFT', 40]
	),
	'pdf-cover': config(
		'Enter a short title and subtitle in basic Latin text. A portrait A4 page is inserted at the front.',
		['Title', 'Design review', 55],
		['Subtitle', 'Working notes', 65]
	),
	'pdf-crop': config(
		'For example, 18 points hides a quarter inch along every edge. Cropping only changes the visible area. Hidden data can still be recovered.',
		['Margin (pt)', '18', 1, 250]
	),
	'pdf-blanks': config(
		'Enter 1 to add a notes page between the first and second pages. The new page matches the preceding page dimensions.',
		page
	),
	'pdf-drop': config(
		'Enter page numbers starting at 1, with ranges separated by commas. At least one page must remain. The file can retain unreferenced data.',
		range
	),
	'pdf-repeat': config(
		'Choose non-overlapping pages or ranges. For instance, entering 1,3 places another copy directly after each of those pages.',
		range
	),
	'pdf-flatten': config(
		'Choose a standard filled PDF form. Check the result before sharing, especially for custom fonts. Unsupported fields and XFA forms may not flatten correctly.'
	),
	'pdf-info': config(
		'Set the title and author in the document properties. This changes descriptive labels only. Other metadata and the visible page contents remain.',
		['Document title', 'Field notes', 90],
		['Author', 'Studio North', 60]
	),
	'pdf-sizes': config(
		'The downloaded spreadsheet lists crop box widths and heights in PDF points and page rotation in degrees. A standard PDF point is 1/72 inch.'
	),
	'pdf-handout': config(
		'Use two pages for slides or four for compact review copies. Each source page is centered in its cell on a landscape sheet.',
		paper,
		['Pages per sheet', '2', ['2', '4']]
	),
	'pdf-paper': config(
		'Each source page scales proportionally to fit a portrait sheet with a small margin. Use Letter for an 8.5 by 11 inch printout.',
		paper
	),
	'pdf-spreads': config(
		'Cut each sheet at the midpoint of its visible width. Choose the first half for the reading direction. This changes visible page boxes, not the underlying content.',
		['Reading order', 'Left first', ['Left first', 'Right first']]
	),
	'pdf-text': config(
		'Try an article with selectable text. A plain text file follows the document’s internal text order, which can differ from its visual columns. Scans need separate OCR.'
	),
	'pdf-picture': config(
		'A selected page is rendered at twice its PDF point resolution, with a 3200 pixel limit on the longest side. The PNG preserves its visible layout.',
		page
	),
	'sheet-table': config(
		'For example, choose 10 to practice products up to 100. Hide some answers for a quiz or show them all to make a reference sheet.',
		['Highest factor', '10', 5, 12],
		gaps
	),
	'sheet-lines': config(
		'Each line advances by the same step. Start at the first labeled tick and count up to fill the gaps.',
		['Step', '5', 1, 25]
	),
	'sheet-fractions': config(
		'Compare aligned boundaries across rows. For example, a half covers the same distance as two quarters.',
		['Last row denominator', '10', 3, 12]
	),
	'sheet-clocks': config(
		'Read the short hour hand before the longer minute hand. Write a time below each face and compare with the answers.',
		['Minute step', '5', ['5', '15', '30']]
	),
	'sheet-points': config(
		'Start at the origin and move along x before moving along y. For example, (3, −1) means three right and one down.'
	),
	'sheet-cube': config(
		'Cut the outer outline, then fold along dashed lines. Fold the tabs inward and glue them under the adjoining faces. Print at actual size for the indicated dimensions.',
		['Edge (mm)', '32', 20, 38]
	),
	'sheet-music': config(
		'Use fewer staves for more space between systems. Add a clef at the beginning of each staff before writing the melody.',
		['Staves', '8', 4, 12]
	),
	'sheet-dots': config(
		'Try a 5 mm grid for a journal or larger spacing for early writing. Print at actual size to maintain the selected spacing.',
		['Spacing (mm)', '5', 4, 15]
	),
	'sheet-cards': config(
		'Enter up to eight lines. Separate the front and back with a vertical bar. Cut the solid edges and fold at the dotted center.',
		[
			'Word | meaning',
			'River | Flowing water\nIsland | Land surrounded by water\nDelta | Land at a river mouth',
			'lines'
		]
	),
	'sheet-story': config(
		'Try six scenes for a short film. Draw the scene in the frame and write camera or dialogue notes on the lines below.',
		['Frames', '6', ['4', '6', '8']]
	)
};

export function options(id: string, values: string[]) {
	return controls[id].fields.map(([label, , rule, max], i) => {
		const value = (values[i] ?? '').trim();
		let valid = value.length > 0;
		if (Array.isArray(rule)) valid = rule.includes(value);
		else if (rule === 'color') valid = /^#[a-f0-9]{6}$/i.test(value);
		else if (rule === 'lines') {
			const lines = value.split('\n');
			valid =
				valid &&
				lines.length <= 8 &&
				lines.every(
					(line) =>
						line.split('|').length === 2 &&
						line.split('|').every((s) => s.trim().length > 0 && s.trim().length <= 30)
				);
			if (!valid)
				throw Error(
					'Use one pair per line, up to eight pairs. Keep each side within 30 characters.'
				);
		} else if (max !== undefined)
			valid = valid && Number.isInteger(Number(value)) && +value >= rule && +value <= max;
		else valid = valid && value.length <= rule;
		if (!valid)
			throw Error(
				max === undefined
					? 'Check “' + label + '”.'
					: 'Use a whole number from ' + rule + ' to ' + max + ' for “' + label + '”.'
			);
		return value;
	});
}
