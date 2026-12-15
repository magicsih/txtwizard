type Category = 'photos' | 'documents' | 'learn' | 'puzzles';
function group(category: Category, group: string, items: [string, string, string][]) {
	return items.map(([id, title, description]) => ({
		id,
		title,
		description,
		category,
		group,
		href: '/create/' + id
	}));
}
export const creative = [
	...group('photos', 'Crop & compose', [
		[
			'photo-crop',
			'Aspect ratio crop',
			'Crop the center of a photo to a square, portrait or widescreen frame.'
		],
		['photo-reflect', 'Image mirror', 'Reflect a picture horizontally or vertically.'],
		['photo-turn', 'Photo rotation', 'Turn a picture by a quarter, half or three-quarter turn.'],
		[
			'photo-frame',
			'Photo borders',
			'Add a solid border without covering the edges of your picture.'
		],
		[
			'photo-avatar',
			'Circular avatar',
			'Cut a round portrait with transparent corners for profile icons.'
		],
		['photo-caption', 'Image watermark', 'Place a translucent text credit in a corner of a photo.'],
		[
			'photo-sheet',
			'Image contact sheet',
			'Arrange multiple photos in an evenly spaced preview grid.'
		]
	]),
	...group('photos', 'Effects & analysis', [
		['photo-alpha', 'Color to transparency', 'Remove a solid background by color and tolerance.'],
		['photo-duo', 'Duotone maker', 'Map shadows and highlights to two new colors.'],
		['photo-blocks', 'Pixel art filter', 'Convert a photograph into large square color blocks.'],
		['photo-ink', 'Black and white threshold', 'Turn a scan into pure black ink on white paper.'],
		[
			'photo-tone',
			'Brightness and contrast',
			'Adjust the light and separation between tones in an image.'
		],
		[
			'photo-palette',
			'Photo palette extractor',
			'Find the most common color families in a photo and save their hex values.'
		],
		[
			'photo-ascii',
			'Image to character art',
			'Make a plain text version of a picture using a ramp of characters.'
		]
	]),
	...group('documents', 'Edit pages', [
		['pdf-folios', 'PDF page numbers', 'Print sequential page numbers on an existing document.'],
		['pdf-stamp', 'PDF watermark', 'Stamp a light diagonal label across each page.'],
		['pdf-cover', 'PDF cover page', 'Add a title page with a subtitle before the first page.'],
		[
			'pdf-crop',
			'PDF margin crop',
			'Hide equal margins around each page without changing the source.'
		],
		['pdf-blanks', 'Insert blank PDF page', 'Place a matching blank sheet after a chosen page.'],
		['pdf-drop', 'Delete PDF pages', 'Remove unwanted pages by number or range.'],
		['pdf-repeat', 'Duplicate PDF pages', 'Repeat selected pages next to their originals.'],
		['pdf-flatten', 'Flatten PDF form', 'Turn filled form fields into fixed page content.']
	]),
	...group('documents', 'Inspect & export', [
		[
			'pdf-info',
			'PDF title and author',
			'Update the document properties used by many PDF readers.'
		],
		[
			'pdf-sizes',
			'PDF dimensions report',
			'List the visible size and rotation of every page as CSV.'
		],
		['pdf-handout', 'PDF handouts', 'Fit two or four document pages on each landscape sheet.'],
		[
			'pdf-paper',
			'Standardize PDF paper',
			'Fit mixed page sizes onto uniform A4 or US Letter sheets.'
		],
		[
			'pdf-spreads',
			'Separate PDF spreads',
			'Cut each wide scanned spread into left and right pages.'
		],
		['pdf-text', 'PDF to text', 'Extract selectable words from a document as plain text.'],
		['pdf-picture', 'PDF page to PNG', 'Save a selected page as a high resolution image.']
	]),
	...group('learn', 'Practice sheets', [
		['sheet-table', 'Multiplication chart', 'Print a times table with optional practice gaps.'],
		[
			'sheet-lines',
			'Number line worksheet',
			'Mark missing positions on a set of scaled number lines.'
		],
		['sheet-fractions', 'Fraction wall', 'Compare equal slices and see which fractions line up.'],
		[
			'sheet-clocks',
			'Tell the time worksheet',
			'Read analog clocks and check the times with an answer key.'
		],
		[
			'sheet-points',
			'Coordinate plane activity',
			'Plot labeled points on a four-quadrant grid and reveal the answers.'
		]
	]),
	...group('learn', 'Classroom supplies', [
		[
			'sheet-cube',
			'Paper cube net',
			'Cut and fold a six-sided die with numbered faces and glue tabs.'
		],
		['sheet-music', 'Music staff paper', 'Print blank five-line staves for composing music.'],
		['sheet-dots', 'Dot grid paper', 'Create a dotted page for sketching and hand lettering.'],
		['sheet-cards', 'Vocabulary cards', 'Make foldable flashcards from your own word pairs.'],
		[
			'sheet-story',
			'Storyboard planner',
			'Frame a sequence of scenes with space for action and dialogue notes.'
		]
	]),
	...group('puzzles', 'Logic boards', [
		['lantern-grid', 'Lantern grid', 'Switch off every light with cross-shaped moves.'],
		[
			'garden-queens',
			'Garden queens',
			'Place six queens so that none share a row, column or diagonal.'
		],
		[
			'four-square',
			'Latin square challenge',
			'Complete a small number grid with no repeated values in a row or column.'
		],
		['row-balance', 'Row and column sums', 'Select numbers to match all the edge totals.'],
		[
			'color-neighbors',
			'Neighbor colors',
			'Assign three colors so that adjacent cells always differ.'
		],
		['fifteen-square', 'Fifteen square', 'Arrange the digits so every line adds up to fifteen.'],
		['hidden-stars', 'Star map', 'Locate hidden stars from the counts of neighboring stars.']
	]),
	...group('puzzles', 'Memory & movement', [
		['number-race', 'Number trail', 'Find numbers from 1 to 16 in ascending order.'],
		[
			'pair-garden',
			'Matching pairs',
			'Remember each hidden shape and uncover eight matching pairs.'
		],
		['knight-walk', 'Knight walk', 'Visit every cell once by moving in L shapes.'],
		[
			'slide-nine',
			'Sliding numbers',
			'Slide eight tiles into numerical order around a single empty cell.'
		],
		['corner-tide', 'Corner tide', 'Grow one connected color region from the upper left.'],
		[
			'river-crossing',
			'River crossing',
			'Swap the positions of two groups with forward steps and jumps.'
		]
	])
];
