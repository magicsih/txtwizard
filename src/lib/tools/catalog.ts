export const developers = [
	[
		'json-repair',
		'JSON Repair',
		'Preview missing quotes, commas and brackets before copying the repaired document.',
		"{city: 'Oslo', days: [1, 2,],}",
		'Compare the original and repaired keys. A parser cannot tell whether a missing value meant zero or null. Check the preview before using it.'
	],
	[
		'json-csv',
		'JSON to CSV',
		'Turn an array of flat records into spreadsheet rows.',
		'[{"city":"Lima","days":3},{"city":"Paris","days":5}]',
		'Each key becomes a column. Missing fields produce empty cells. Formula-like values are prefixed with an apostrophe for spreadsheet safety. Flatten nested records first.'
	],
	[
		'csv-json',
		'CSV to JSON',
		'Use the first row as headers and keep values as strings.',
		'name,code\n"Lee, Sam",001\nAna,007',
		'Quote fields containing commas or line breaks. Keeping cells as text preserves leading zeroes in codes like 007. Use unique column names.'
	],
	[
		'json-yaml',
		'JSON to YAML',
		'Convert a JSON object or list to indented YAML.',
		'{"service":"api","ports":[80,443]}',
		'Arrays become lists beginning with a dash. Check that quoted text such as "true" stays distinct from a boolean. Use strings for long numeric IDs.'
	],
	[
		'yaml-json',
		'YAML to JSON',
		'Convert one YAML document to formatted JSON.',
		'service: api\nports:\n  - 80\n  - 443',
		'Indent list items with spaces. Comments are not represented in JSON. Expand aliases and replace custom types with plain values first.'
	],
	[
		'typescript',
		'JSON to TypeScript',
		'Infer a TypeScript type from sample JSON.',
		'{"id":42,"tags":["blue",null],"active":true}',
		'An array of mixed values becomes a union. Fields present in one sample are required in this output. Review optional fields against the full data contract.'
	],
	[
		'sql',
		'SQL Formatter',
		'Indent a SQL statement without executing it.',
		'select city, count(*) from orders where paid = true group by city order by city;',
		'Look for the WHERE condition before checking the grouped rows. Formatting only changes presentation. Use generic SQL syntax and remove confidential values.'
	],
	[
		'logs',
		'Log Level Counter',
		'Count each line by its first severity label.',
		'10:15 INFO started\n10:16 WARN busy\n10:17 ERROR timeout\n10:18 WARN retry',
		'WARN and WARNING have separate counts. Unlabelled lines appear under OTHER, including stack trace lines. Counts represent lines, not incidents.'
	],
	[
		'cron',
		'Cron Generator & Explainer',
		'Generate a schedule or read the next five runs in a chosen time zone.',
		'0 9 * * 1-5',
		'The five fields are minute, hour, day of month, month and weekday. The sample runs at 09:00 Monday through Friday. Check the zone used by your scheduler.'
	],
	[
		'regex',
		'Regex Explainer',
		'Break a JavaScript pattern into tokens without matching a target string.',
		'^\\d+$',
		'Enter a pattern without enclosing slashes. A caret starts the match, a digit class accepts one digit, and the plus repeats it. A dollar sign marks the end.'
	],
	[
		'uuid',
		'Bulk UUID Generator',
		'Generate 1 to 10,000 random version 4 identifiers.',
		'5',
		'Each line is one UUID. Run the example twice to get two independent batches. These identifiers are for labelling records, not authentication.'
	]
].map(([id, title, description, sample, guide]) => ({
	id,
	title,
	description,
	sample,
	guide,
	href: '/dev/' + id
}));
export const images = [
	['heic-jpg', 'HEIC to JPG', 'Convert the primary photo from a HEIC file into a JPEG.'],
	['webp-png', 'WebP to PNG', 'Save a still WebP image as a transparent PNG.'],
	['png-jpg', 'PNG to JPG', 'Flatten a PNG onto white and export a JPEG.'],
	['svg-png', 'SVG to PNG', 'Rasterize a self-contained SVG with explicit width and height.'],
	['compress', 'Compress to size', 'Save a JPEG under a target number of kilobytes.'],
	['resize', 'Batch resize', 'Limit the longest side of each picture without stretching it.'],
	[
		'remove-exif',
		'Remove EXIF',
		'Rebuild an image from its visible pixels without the original metadata.'
	],
	[
		'image-base64',
		'Image to Base64',
		'Copy a raster image as a data URL, including its original metadata.'
	],
	['base64-image', 'Base64 to image', 'Preview PNG, JPG or WebP data and save a PNG.'],
	['favicon', 'Favicon generator', 'Download a ZIP of 16, 32, 48 and 180 px PNG icons.'],
	['app-icons', 'App icon generator', 'Export a ZIP of square icons from 48 to 1024 px.']
].map(([id, title, description]) => ({ id, title, description, href: '/images/' + id }));
export const pdfTools = [
	['merge', 'Merge PDF', 'Combine pages from several PDF files in a chosen order.'],
	[
		'split',
		'Split PDF',
		'Extract a page range, or save selected pages as individual PDFs in a ZIP.'
	],
	['reorder', 'Reorder PDF', 'Move pages and save a new document in preview order.'],
	['rotate', 'Rotate PDF', 'Turn individual pages clockwise in 90 degree steps.'],
	['images', 'Images to PDF', 'Place one JPEG or PNG per page on a new PDF.']
].map(([id, title, description]) => ({ id, title, description, href: '/pdf/' + id }));
export const finance = [
	[
		'loan',
		'Fixed-rate loan calculator',
		'Estimate equal monthly payments and see how the outstanding balance falls.'
	],
	[
		'compound',
		'Compound interest calculator',
		'Project a balance with monthly compounding and regular deposits.'
	],
	['goal', 'Savings goal calculator', 'Find the monthly deposit needed to reach a target balance.']
].map(([id, title, description]) => ({ id, title, description, href: '/finance/' + id }));
export const printable = [
	['calendar', 'Monthly calendar', 'Choose a month and print a Sunday-first calendar.'],
	['graph', 'Graph paper', 'Print a grid with 5 mm spacing at actual size.'],
	['lined', 'Lined paper', 'Make a lined sheet for notes or study.'],
	['checklist', 'Checklist', 'Turn a list of tasks into a printable checklist.'],
	['sudoku', 'Printable Sudoku', 'Generate a unique-solution puzzle and a separate answer sheet.'],
	['words', 'Word search worksheet', 'Find eight words in a 10 by 10 grid.'],
	['math', 'Math worksheet', 'Practice addition with two numbers up to 49.'],
	['handwriting', 'Handwriting practice', 'Trace a word and repeat it on ruled lines.'],
	['bingo', 'Number bingo', 'Make a new bingo card with a free center square.'],
	['planner', 'Weekly planner', 'Plan seven days with room for notes.']
].map(([id, title, description]) => ({ id, title, description, href: '/print/' + id }));
export const daily = [
	['sudoku', 'Daily Sudoku', 'Solve a new, uniquely solvable number puzzle each day.'],
	['words', 'Daily word search', 'Find eight hidden words in a fresh grid every day.']
].map(([id, title, description]) => ({ id, title, description, href: '/play/' + id }));
