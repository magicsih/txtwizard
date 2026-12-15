import {
	define,
	input,
	area,
	choice,
	numeric,
	integer,
	number,
	formatter,
	lines,
	parts,
	join,
	requireValue
} from './shared';
const time = define('productivity', 'Time planning');
const work = define('productivity', 'Project planning');
const lists = define('productivity', 'Lists and goals');
function minutes(text: string) {
	requireValue(/^([01]\d|2[0-3]):[0-5]\d$/.test(text));
	return Number(text.slice(0, 2)) * 60 + Number(text.slice(3));
}
function clock(m: number) {
	const pad = (n: number) => String(n).padStart(2, '0');
	return (
		pad(Math.floor(m / 60) % 24) +
		':' +
		pad(m % 60) +
		(m >= 1440 ? ' (day ' + (Math.floor(m / 1440) + 1) + ')' : '')
	);
}
function day(s: string) {
	const value = Date.parse(s);
	requireValue(
		/^\d{4}-\d\d-\d\d$/.test(s) &&
			Number.isFinite(value) &&
			new Date(value).toISOString().startsWith(s)
	);
	return value / 86400000;
}
function slot(s: string) {
	const [a, b] = parts(s, 2).map(minutes);
	requireValue(b > a);
	return [a, b];
}
function unique(s: string) {
	const list = lines(s);
	requireValue(new Set(list).size === list.length);
	return list;
}
export const productivity = [
	time(
		'agenda',
		'Meeting agenda planner',
		'Create a timed agenda from a list of topics.',
		'Use a 24-hour start and one topic | minutes pair per line. The clock continues into the next day when necessary.',
		[
			input('Start (HH:MM)', '09:00'),
			area('Topic | minutes', 'Welcome | 5\nReview | 20\nActions | 10')
		],
		'09:05 – 09:25 · Review',
		([start, s]) => {
			let at = minutes(start);
			return lines(s)
				.map((row) => {
					const [name, d] = parts(row, 2),
						before = at;
					at += integer(d, 1, 1440);
					return clock(before) + ' – ' + clock(at) + ' · ' + name;
				})
				.join('\n');
		}
	),
	time(
		'focus-blocks',
		'Focus block schedule',
		'Plan repeated focus periods with breaks between sessions.',
		'Choose a start time, 1 to 48 sessions, and whole minutes of work and rest. No break follows the last session.',
		[
			input('Start (HH:MM)', '08:30'),
			numeric('Sessions', 4),
			numeric('Focus (min)', 25),
			numeric('Break (min)', 5)
		],
		'Finish · 10:25',
		([s, n, d, b], l) => {
			const start = minutes(s),
				count = integer(n, 1, 48),
				work = integer(d, 1, 240),
				rest = integer(b, 0, 120);
			const slots = Array.from(
				{ length: count },
				(_, i) => clock(start + i * (work + rest)) + ' – ' + clock(start + i * (work + rest) + work)
			);
			return [
				...slots,
				'Focus · ' + formatter(l)(count * work) + ' min',
				'Finish · ' + clock(start + count * work + (count - 1) * rest)
			].join('\n');
		}
	),
	time(
		'common-window',
		'Shared availability finder',
		'Find the interval when every participant is free.',
		'Enter one start | end interval per person in the same time zone. Use HH:MM on a single day with end after start.',
		[area('Start | end', '08:00 | 11:00\n09:30 | 12:00\n09:00 | 10:15')],
		'09:30 – 10:15',
		([s], l) => {
			const slots = lines(s).map(slot);
			const start = Math.max(...slots.map((x) => x[0])),
				end = Math.min(...slots.map((x) => x[1]));
			return start >= end
				? 'No shared time.'
				: clock(start) + ' – ' + clock(end) + ' · ' + formatter(l)(end - start) + ' min';
		}
	),
	time(
		'world-meeting',
		'Meeting time across cities',
		'Convert one UTC meeting into local times for a list of locations.',
		'Enter the UTC date and time, then one IANA time zone per line. Local dates reflect time changes supported by this browser. Up to 25 locations.',
		[
			input('UTC date', '2026-01-15', 'date'),
			input('UTC start', '12:00'),
			area('Time zones', 'Asia/Tokyo\nEurope/Paris\nAmerica/New_York')
		],
		'Asia/Tokyo ·',
		([date, t, s], locale) => {
			const stamp = day(date) * 86400000 + minutes(t) * 60000;
			const zones = unique(s);
			requireValue(zones.length <= 25);
			return zones
				.map(
					(zone) =>
						zone +
						' · ' +
						new Intl.DateTimeFormat(locale, {
							timeZone: zone,
							dateStyle: 'medium',
							timeStyle: 'short'
						}).format(stamp)
				)
				.join('\n');
		}
	),
	time(
		'time-log',
		'Time log total',
		'Sum recorded durations and convert the total to decimal hours.',
		'Enter hours:minutes, one duration per line. Hours may exceed 24. Use two digits for minutes.',
		[area('Durations', '1:45\n0:35\n2:10')],
		'4:30',
		([s], l) => {
			const sum = lines(s).reduce((a, row) => {
				requireValue(/^\d{1,5}:[0-5]\d$/.test(row));
				return a + Number(row.split(':')[0]) * 60 + Number(row.slice(-2));
			}, 0);
			return (
				Math.floor(sum / 60) +
				':' +
				String(sum % 60).padStart(2, '0') +
				' · ' +
				formatter(l)(sum / 60) +
				' hours'
			);
		}
	),
	work(
		'daily-quota',
		'Daily workload target',
		'Spread remaining work evenly through a deadline.',
		'Include both the start and end dates. Set the number of unavailable days and round each daily target up to a whole item.',
		[
			numeric('Total items', 120),
			numeric('Completed', 30),
			input('First day', '2026-04-01', 'date'),
			input('Deadline', '2026-04-12', 'date'),
			numeric('Days off', 2)
		],
		'9 items per day',
		([n, d, a, b, x], l) => {
			const total = integer(n, 1, 1e9),
				done = integer(d, 0, total),
				days = day(b) - day(a) + 1 - integer(x, 0, 1e6);
			requireValue(days > 0);
			return (
				formatter(l)(Math.ceil((total - done) / days)) +
				' items per day\n' +
				formatter(l)(days) +
				' available days'
			);
		}
	),
	work(
		'pert',
		'Three-point task estimate',
		'Combine optimistic, likely and pessimistic estimates into a weighted duration.',
		'Enter hours in ascending order. The likely duration receives four times the weight of each extreme. The spread is one sixth of the range.',
		[numeric('Optimistic (h)', 2), numeric('Most likely (h)', 5), numeric('Pessimistic (h)', 14)],
		'Expected · 6 h',
		([a, b, c], l) => {
			const [lo, mid, hi] = [a, b, c].map((s) => number(s));
			requireValue(lo <= mid && mid <= hi);
			const f = formatter(l);
			return 'Expected · ' + f((lo + 4 * mid + hi) / 6) + ' h\nSpread · ' + f((hi - lo) / 6) + ' h';
		}
	),
	work(
		'priority-matrix',
		'Urgency and importance matrix',
		'Sort tasks into four groups for action or review.',
		'Enter task | importance | urgency on each line. Rate both dimensions from 1 to 5. Scores of 4 or 5 are high.',
		[
			area(
				'Task | importance | urgency',
				'Renew license | 5 | 5\nPlan training | 4 | 2\nSort mail | 1 | 2'
			)
		],
		'Do now\n• Renew license',
		([s]) => {
			const groups = ['Do now', 'Schedule', 'Delegate', 'Reconsider'].map((title) => [title]);
			for (const row of lines(s)) {
				const [name, i, u] = parts(row, 3);
				const index = (integer(i, 1, 5) >= 4 ? 0 : 2) + (integer(u, 1, 5) >= 4 ? 0 : 1);
				groups[index].push('• ' + name);
			}
			return groups
				.filter((g) => g.length > 1)
				.map((g) => g.join('\n'))
				.join('\n\n');
		}
	),
	work(
		'decision-grid',
		'Weighted decision matrix',
		'Rank options using the same priorities for every choice.',
		'Enter comma-separated nonnegative weights. Give each option one score from 0 to 10 per weight. Higher is better.',
		[input('Weights', '3,2,1'), area('Option | scores', 'Route A | 9,6,3\nRoute B | 6,9,9')],
		'Route B · 7.5',
		([w, s], l) => {
			const weights = w.split(',').map((x) => number(x));
			const sum = weights.reduce((a, b) => a + b, 0);
			requireValue(sum > 0 && weights.length <= 50);
			const values = lines(s).map((row) => {
				const [name, scores] = parts(row, 2),
					v = scores.split(',').map((x) => number(x, 0, 10));
				requireValue(v.length === weights.length);
				return { name, score: v.reduce((total, x, i) => total + x * weights[i], 0) / sum };
			});
			return values
				.sort((a, b) => b.score - a.score)
				.map((x) => x.name + ' · ' + formatter(l)(x.score))
				.join('\n');
		}
	),
	work(
		'task-status',
		'Task status report',
		'Count completed, active and pending tasks and list unfinished items.',
		'Begin each line with [x] for complete, [~] for active or [ ] for pending. Counts treat every row equally.',
		[area('Task log', '[x] Plan\n[~] Write\n[ ] Review')],
		'Complete · 1 / 3',
		([s], l) => {
			const tasks = lines(s),
				open: string[] = [];
			let done = 0,
				active = 0;
			for (const t of tasks) {
				const m = /^\[([x~ ])\]\s+(.+)$/i.exec(t);
				requireValue(m);
				if (m[1].toLowerCase() === 'x') done++;
				else {
					if (m[1] === '~') active++;
					open.push(t);
				}
			}
			const f = formatter(l);
			return [
				'Complete · ' + f(done) + ' / ' + f(tasks.length),
				'Active · ' + f(active),
				'Pending · ' + f(open.length - active),
				...open
			].join('\n');
		}
	),
	lists(
		'list-sets',
		'List set operations',
		'Collect shared, combined or exclusive entries from two lists.',
		'Comparisons are case sensitive after trimming outside spaces. One entry per line. The first occurrence sets display order.',
		[
			area('List A', 'Maps\nCompass\nSnacks'),
			area('List B', 'Compass\nWater\nMaps'),
			choice('Operation', 'Intersection', 'Union', 'Exclusive')
		],
		'Maps\nCompass',
		([a, b, mode]) => {
			const left = new Set(lines(a)),
				right = new Set(lines(b));
			const combined = [...new Set([...left, ...right])];
			return join(
				combined.filter(
					(v) => mode === 'Union' || (mode === 'Intersection') === (left.has(v) && right.has(v))
				)
			);
		}
	),
	work(
		'assign-tasks',
		'Workload balancer',
		'Assign estimated tasks to the least busy team member.',
		'Give each person a unique name. List one task | hours pair per line. Largest tasks are assigned first. This heuristic ignores skills and dependencies.',
		[area('Team', 'Sam\nLee'), area('Task | hours', 'Report | 4\nSlides | 3\nNotes | 2')],
		'Lee · 5 h',
		([people, s], l) => {
			const team = unique(people).map((name) => ({ name, tasks: [] as string[], hours: 0 }));
			requireValue(team.length <= 100);
			const tasks = lines(s).map((row) => {
				const [name, h] = parts(row, 2);
				return { name, hours: number(h, 0.001, 10000) };
			});
			for (const task of tasks.sort((a, b) => b.hours - a.hours)) {
				const person = team.reduce((a, b) => (a.hours <= b.hours ? a : b));
				person.tasks.push(task.name);
				person.hours += task.hours;
			}
			return team
				.map((p) => p.name + ' · ' + formatter(l)(p.hours) + ' h\n' + p.tasks.join(', '))
				.join('\n\n');
		}
	),
	lists(
		'duty-roster',
		'Rotating duty roster',
		'Create a repeating calendar of assignments in a fixed order.',
		'Enter unique names, one per line, and an interval in calendar days. Produce up to 365 shifts. Weekends and holidays are included.',
		[
			area('Names', 'Sam\nJay\nMia'),
			input('First shift', '2026-05-01', 'date'),
			numeric('Days between shifts', 7),
			numeric('Shifts', 6)
		],
		'2026-05-15 · Mia',
		([s, d, k, n]) => {
			const names = unique(s),
				start = day(d),
				step = integer(k, 1, 365),
				count = integer(n, 1, 365);
			requireValue(names.every((x) => x.length <= 100));
			return Array.from(
				{ length: count },
				(_, i) =>
					new Date((start + i * step) * 86400000).toISOString().split('T')[0] +
					' · ' +
					names[i % names.length]
			).join('\n');
		}
	),
	lists(
		'streaks',
		'Habit streak tracker',
		'Find the longest and most recent run of consecutive dates.',
		'Use one valid YYYY-MM-DD per line. Dates are sorted and duplicates count once. The latest run ends on the last logged date.',
		[area('Completed dates', '2026-03-01\n2026-03-02\n2026-03-03\n2026-03-07')],
		'Longest · 3 days',
		([s], l) => {
			const dates = [...new Set(lines(s).map(day))].sort((a, b) => a - b);
			let best = 0,
				last = 0;
			for (let i = 0; i < dates.length; i++) {
				last = dates[i] - dates[i - 1] === 1 ? last + 1 : 1;
				best = Math.max(best, last);
			}
			return 'Longest · ' + formatter(l)(best) + ' days\nLatest · ' + formatter(l)(last) + ' days';
		}
	),
	lists(
		'milestone-progress',
		'Milestone progress report',
		'Measure progress across milestones of different sizes.',
		'Use one name | completed | total per line. The overall percentage weights each milestone by its total units. Use a common unit throughout.',
		[area('Milestone | completed | total', 'Research | 10 | 10\nDraft | 5 | 20')],
		'Overall · 50%',
		([s], l) => {
			let completed = 0,
				total = 0;
			const fmt = formatter(l, 2);
			const results = lines(s).map((line) => {
				const [name, x, n] = parts(line, 3),
					all = integer(n, 1, 1e9),
					done = integer(x, 0, all);
				completed += done;
				total += all;
				return name + ' · ' + fmt((done * 100) / all) + '%';
			});
			return ['Overall · ' + fmt((100 * completed) / total) + '%', ...results].join('\n');
		}
	)
];
