<script lang="ts">
	export let name: string;
	export let size = 20;
	export let filled = false;
	const paths: Record<string, string> = {
		crypto: 'M12 2 3 7v10l9 5 9-5V7L12 2Zm0 0v20M3 7l9 5 9-5M3 17l9-5 9 5',
		text: 'M4 6h16M4 10h12M4 14h16M4 18h9',
		design: 'M4 16L17 3l4 4L8 20l-6 2zM14 6l4 4M5 15l4 4',
		productivity: 'M3 6l2 2 4-5M12 6h9M3 16l2 2 4-5M12 16h9',
		finance: 'M3 9l9-6 9 6H3M3 20h18M6 12v5m6-5v5m6-5v5',
		marketing: 'M3 20h18M6 16v-4m6 4V8m6 8V4',
		globe: 'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
		units: 'M2 16 16 2l6 6-14 14zM6 12l3 3M10 8l2 2M14 4l3 3',
		everyday: 'M4 3h16v18H4zM4 9h16M8 1v4M16 1v4M9 15l2 2 4-4',
		random:
			'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1M7 7h.5M16 7h.5M12 12h.5M7 17h.5M16 17h.5',
		dev: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
		images:
			'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-5 5 5M16 7a1 1 0 1 0 0 .1',
		pdf: 'M14 2H5v20h14V7l-5-5v5h5M9 12h6M9 16h4',
		calc: 'M5 2h14v20H5zM9 6h6M9 11h.5m5 0h.5M9 15h.5m5 0h.5M9 19h.5m5 0h.5',
		print: 'M6 8V2h12v6M6 17H2V8h20v9h-4M6 14h12v8H6zM18 11h.1',
		play: 'M3 4h6a3 3 0 1 1 6 0h5v6a3 3 0 1 1 0 6v5h-6a3 3 0 1 0-6 0H3v-6a3 3 0 1 0 0-6z',
		star: 'M12 2l3.1 6.4 7 1-5 5 1.1 7L12 18l-6.2 3.4 1.1-7-5-5 7-1Z',
		search: 'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
		close: 'M5 5l14 14M5 19L19 5',
		menu: 'M3 5h18M3 12h18M3 19h18',
		down: 'M5 9l7 7 7-7',
		arrow: 'M3 12h18m-7-7 7 7-7 7',
		wand: 'M3 18 15 6l3 3L6 21zM11 10l3 3M5 2v6M2 5h6M19 15v6m-3-3h6M20 2v2m-1-1h2'
	};
</script>

<svg
	aria-hidden="true"
	width={size}
	height={size}
	viewBox="0 0 24 24"
	stroke="currentColor"
	fill={filled ? 'currentColor' : 'none'}
	stroke-width="1.8"
	stroke-linecap="round"
	stroke-linejoin="round"><path d={paths[name]} /></svg
>
