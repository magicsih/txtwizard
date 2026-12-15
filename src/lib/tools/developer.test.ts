import { it, expect } from 'vitest';
import { convert } from './developer';
it('round trips quoted CSV', async () => {
	const input = [{ name: 'green, blue', story: 'one\ntwo' }];
	expect(
		JSON.parse(await convert('csv-json', await convert('json-csv', JSON.stringify(input))))
	).toEqual(input);
});
it('repairs invalid JSON and converts YAML', async () => {
	expect(JSON.parse(await convert('json-repair', "{a: 'ok',}"))).toEqual({ a: 'ok' });
	expect(JSON.parse(await convert('yaml-json', await convert('json-yaml', '{"a":1}')))).toEqual({
		a: 1
	});
});
it('handles heterogeneous arrays and log counts', async () => {
	expect(await convert('typescript', '[1,"a"]')).toContain('number | string');
	expect(await convert('logs', 'WARN one\nWARN two')).toContain('WARN: 2');
});
it('generates bounded unique ids and upcoming dates', async () => {
	expect(new Set((await convert('uuid', '5')).split('\n')).size).toBe(5);
	await expect(convert('uuid', '10001')).rejects.toThrow();
	expect(
		(await convert('cron', '0 9 * * 1-5', 'UTC')).split('\n').filter((v) => v.includes('UTC'))
			.length
	).toBeGreaterThanOrEqual(5);
});
it('explains the pattern and formats SQL', async () => {
	expect(await convert('regex', '^a+$')).toContain('one or more');
	expect(await convert('sql', 'select * from items')).toContain('\n');
});
