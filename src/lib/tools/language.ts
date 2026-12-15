export const editions = [
	['en', 'English'],
	['ko', '한국어'],
	['es', 'Español'],
	['fr', 'Français'],
	['pt', 'Português'],
	['ru', 'Русский'],
	['zh', '中文']
] as const;
export function localized(value: string) {
	return editions.find(([code]) => code === value)?.[0] ?? 'en';
}
export function localePath(code: string) {
	return code === 'en' ? '/compression' : '/' + code + '/compression';
}
export const copy = {
	ko: [
		'GZIP 텍스트 압축',
		'브라우저에서 텍스트를 압축해 Base64 또는 16진수로 복사할 수 있습니다.',
		'압축 방식',
		'압축할 문장',
		'예제 넣기',
		'압축하기',
		'절감률',
		'짧은 문장을 압축하면 왜 더 커질까요?',
		'예제로 한 줄을 압축한 다음 같은 문장을 열 번 붙여 넣고 비교하세요. GZIP은 복원에 필요한 머리말과 검사값을 포함합니다. 반복되는 문장이 많을수록 이 정보가 차지하는 비중이 작아집니다.',
		'하늘에 별이 뜹니다.',
		'GZIP 결과를 Smart Decoder로 복원하기',
		'광고',
		'입력은 1 MiB까지 가능합니다.'
	],
	es: [
		'Comprimir texto con GZIP',
		'Comprime texto en tu navegador y copia el resultado en Base64 o hexadecimal.',
		'Formato',
		'Texto de entrada',
		'Usar ejemplo',
		'Comprimir',
		'Ahorro',
		'¿Por qué aumenta el tamaño de un texto corto?',
		'Comprime la frase de ejemplo una vez y después repítela diez veces. GZIP añade una cabecera y una suma de comprobación. Al repetir la frase, esos datos representan una proporción menor del total.',
		'Las estrellas brillan en el cielo.',
		'Recuperar el texto GZIP con Smart Decoder',
		'Publicidad',
		'El límite de entrada es de 1 MiB.'
	],
	fr: [
		'Compression de texte GZIP',
		'Compressez du texte dans votre navigateur et copiez le résultat en Base64 ou en hexadécimal.',
		'Format',
		'Texte à compresser',
		'Essayer un exemple',
		'Compresser',
		'Gain',
		'Pourquoi un texte court prend-il plus de place ?',
		'Compressez la phrase une fois, puis répétez-la dix fois et comparez les tailles. GZIP ajoute un en-tête et une somme de contrôle. Leur poids relatif diminue quand la phrase se répète.',
		'Les étoiles brillent dans le ciel.',
		'Décompresser le résultat GZIP avec Smart Decoder',
		'Publicité',
		'Le texte ne doit pas dépasser 1 Mio.'
	],
	pt: [
		'Compressão de texto GZIP',
		'Comprima texto no navegador e copie o resultado em Base64 ou hexadecimal.',
		'Formato',
		'Texto de entrada',
		'Usar exemplo',
		'Comprimir',
		'Economia',
		'Por que um texto curto pode ficar maior?',
		'Comprima a frase uma vez e depois repita a frase dez vezes. Compare os tamanhos. O GZIP inclui um cabeçalho e uma soma de verificação. Esses dados ocupam uma parcela menor quando a frase se repete.',
		'As estrelas brilham no céu.',
		'Descomprimir o resultado GZIP no Smart Decoder',
		'Publicidade',
		'O limite de entrada é de 1 MiB.'
	],
	ru: [
		'Сжатие текста GZIP',
		'Сожмите текст в браузере и скопируйте результат в формате Base64 или в шестнадцатеричном виде.',
		'Формат',
		'Исходный текст',
		'Пример',
		'Сжать',
		'Экономия',
		'Почему короткий текст становится больше?',
		'Сожмите фразу один раз, затем повторите её десять раз и сравните размеры. GZIP добавляет заголовок и контрольную сумму. Когда фраза повторяется, доля этих данных уменьшается.',
		'На небе сияют звёзды.',
		'Распаковать результат GZIP в Smart Decoder',
		'Реклама',
		'Максимальный размер текста — 1 МиБ.'
	],
	zh: [
		'GZIP 文本压缩',
		'在浏览器中压缩文本，并复制 Base64 或十六进制结果。',
		'压缩格式',
		'输入文本',
		'使用示例',
		'压缩',
		'节省空间',
		'为什么短文本压缩后反而更大？',
		'先压缩一次示例句子，再把句子重复十次后压缩，比较两次的大小。GZIP 会添加文件头和校验信息。句子重复的次数越多，这些信息占用的比例就越小。',
		'星星在夜空中闪烁。',
		'使用 Smart Decoder 解压 GZIP 结果',
		'广告',
		'输入内容不能超过 1 MiB。'
	]
} as const;

export function pageLanguage(path: string, preferred: string) {
	if (path === '/compression') return 'en';
	const match = /^\/([^/]+)\/compression$/.exec(path);
	return match ? localized(match[1]) : preferred;
}
