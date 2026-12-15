import type { Utility } from './model';
type Scale = Record<string, number>;
const groups: Record<string, Record<string, Scale>> = {
	'Space & motion': {
		length: {
			m: 1,
			cm: 0.01,
			mm: 0.001,
			km: 1000,
			inch: 0.0254,
			ft: 0.3048,
			yd: 0.9144,
			mi: 1609.344,
			'nautical mile': 1852
		},
		area: {
			'm²': 1,
			'cm²': 0.0001,
			'km²': 1e6,
			hectare: 1e4,
			'ft²': 0.3048 ** 2,
			acre: 43560 * 0.3048 ** 2,
			'mi²': 1609.344 ** 2
		},
		volume: {
			L: 1,
			mL: 0.001,
			'm³': 1000,
			'US gallon': 3.785411784,
			'US cup': 3.785411784 / 16,
			'US fl oz': 3.785411784 / 128,
			'Imperial gallon': 4.54609
		},
		speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, knot: 1852 / 3600, 'ft/s': 0.3048 },
		acceleration: { 'm/s²': 1, 'cm/s²': 0.01, 'ft/s²': 0.3048, 'standard gravity': 9.80665 },
		angle: {
			degree: 1,
			radian: 180 / Math.PI,
			turn: 360,
			gradian: 0.9,
			arcminute: 1 / 60,
			arcsecond: 1 / 3600
		},
		'angular-speed': { rpm: 1, 'rev/s': 60, 'rad/s': 30 / Math.PI, 'degrees/s': 1 / 6 },
		time: { s: 1, ms: 0.001, µs: 1e-6, min: 60, h: 3600, day: 86400, week: 604800 }
	},
	'Physical quantities': {
		mass: {
			kg: 1,
			g: 0.001,
			mg: 1e-6,
			tonne: 1000,
			lb: 0.45359237,
			oz: 0.45359237 / 16,
			stone: 0.45359237 * 14
		},
		density: { 'kg/m³': 1, 'g/cm³': 1000, 'lb/ft³': 0.45359237 / 0.3048 ** 3, 'g/L': 1 },
		force: { N: 1, kN: 1000, dyn: 1e-5, lbf: 0.45359237 * 9.80665, kgf: 9.80665 },
		pressure: {
			Pa: 1,
			kPa: 1000,
			bar: 1e5,
			atm: 101325,
			psi: (0.45359237 * 9.80665) / 0.0254 ** 2,
			Torr: 101325 / 760
		},
		energy: { J: 1, kJ: 1000, Wh: 3600, kWh: 36e5, 'kcal (thermochemical)': 4184 },
		power: { W: 1, kW: 1000, MW: 1e6, 'mechanical hp': 550 * 0.3048 * 0.45359237 * 9.80665 },
		torque: {
			'N·m': 1,
			'N·cm': 0.01,
			'lb·ft': 0.3048 * 0.45359237 * 9.80665,
			'lb·in': 0.0254 * 0.45359237 * 9.80665
		},
		'flow-rate': {
			'L/min': 1,
			'L/s': 60,
			'm³/h': 1000 / 60,
			'US gal/min': 3.785411784,
			'ft³/s': 0.3048 ** 3 * 60000
		},
		illuminance: { lux: 1, 'foot-candle': 1 / 0.3048 ** 2, phot: 10000 }
	},
	'Electronics & data': {
		frequency: { Hz: 1, kHz: 1000, MHz: 1e6, GHz: 1e9 },
		voltage: { V: 1, mV: 0.001, µV: 1e-6, kV: 1000 },
		current: { A: 1, mA: 0.001, µA: 1e-6, kA: 1000 },
		resistance: { Ω: 1, kΩ: 1e3, MΩ: 1e6, mΩ: 0.001 },
		charge: { C: 1, Ah: 3600, mAh: 3.6, µC: 1e-6 },
		'data-size': {
			byte: 1,
			bit: 1 / 8,
			kB: 1e3,
			MB: 1e6,
			GB: 1e9,
			TB: 1e12,
			KiB: 1024,
			MiB: 1024 ** 2,
			GiB: 1024 ** 3,
			TiB: 1024 ** 4
		},
		'data-rate': {
			'bit/s': 1,
			'kbit/s': 1e3,
			'Mbit/s': 1e6,
			'Gbit/s': 1e9,
			'MB/s': 8e6,
			'MiB/s': 8 * 1024 ** 2
		}
	}
};
export function format(n: number, locale: string) {
	if (!Number.isFinite(n)) throw Error();
	return new Intl.NumberFormat(locale, {
		maximumSignificantDigits: 12,
		notation: n !== 0 && (Math.abs(n) < 1e-7 || Math.abs(n) >= 1e13) ? 'scientific' : 'standard'
	}).format(n === 0 ? 0 : n);
}
function converter(group: string, id: string, scale: Scale): Utility {
	const names = Object.keys(scale);
	const name = id.replace('-', ' ');
	return {
		category: 'units',
		group,
		id,
		title: name[0].toUpperCase() + name.slice(1) + ' converter',
		description:
			'Convert ' +
			name +
			' between ' +
			names.slice(0, -1).join(', ') +
			' and ' +
			names.at(-1) +
			'.',
		guide:
			'Multiply by the source factor, then divide by the destination factor. Reference values in ' +
			names[0] +
			': ' +
			names
				.slice(1)
				.map((u) => '1 ' + u + ' = ' + format(scale[u], 'en'))
				.join(' · ') +
			'.',
		fields: [
			['Value', '1'],
			['From', names[0], names],
			['To', names[1], names]
		],
		expected: format(1 / scale[names[1]], 'en') + ' ' + names[1],
		run: ([n, a, b], locale) => format(Number(n) * (scale[a] / scale[b]), locale) + ' ' + b
	};
}
const temperatures = ['°C', '°F', 'K'];
export const units: Utility[] = [
	{
		id: 'temperature',
		category: 'units',
		group: 'Physical quantities',
		title: 'Temperature converter',
		description: 'Switch between Celsius, Fahrenheit and kelvin.',
		guide:
			'Subtract 32 from Fahrenheit and multiply by 5/9 to get Celsius. Add 273.15 to Celsius to get kelvin. Temperatures below absolute zero are invalid.',
		fields: [
			['Value', '32'],
			['From', '°F', temperatures],
			['To', '°C', temperatures]
		],
		expected: '0 °C',
		run: ([n, a, b], locale) => {
			const c =
				a === '°F' ? ((Number(n) - 32) * 5) / 9 : a === 'K' ? Number(n) - 273.15 : Number(n);
			if (c < -273.15 - 1e-12) throw Error();
			const value = b === '°F' ? (c * 9) / 5 + 32 : b === 'K' ? c + 273.15 : c;
			return format(Math.abs(value) < 1e-12 ? 0 : value, locale) + ' ' + b;
		}
	},
	...Object.entries(groups).flatMap(([group, scales]) =>
		Object.entries(scales).map(([id, scale]) => converter(group, id, scale))
	)
];
