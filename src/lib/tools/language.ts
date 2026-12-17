import { cryptoPaths } from '../crypto/catalog';
import { languages, type Language } from '../i18n/ui';
export const editions = Object.entries(languages) as [Language, string][];
export const editionPaths = [
	'/compression',
	'/key-generation',
	'/encryption',
	'/decryption',
	'/crypto',
	...cryptoPaths
] as const;
export type EditionPath = (typeof editionPaths)[number];
export function isEditionPath(path: string): path is EditionPath {
	return editionPaths.some((item) => item === path);
}
export function localized(value: string): Language {
	return Object.hasOwn(languages, value) ? (value as Language) : 'en';
}
export function localePath(code: string, path: EditionPath = '/compression') {
	return code === 'en' ? path : '/' + code + path;
}
export function categoryPath(id: string, code: string) {
	const path = '/' + id;
	return isEditionPath(path) ? localePath(code, path) : path;
}
export function edition(path: string) {
	const bare = path.replace(/\/$/, '');
	if (isEditionPath(bare)) return { code: 'en' as const, path: bare };
	const parts = /^\/([a-z]{2})(\/.+)$/.exec(bare);
	if (!parts || !isEditionPath(parts[2])) return;
	const code = localized(parts[1]);
	if (code !== 'en') return { code, path: parts[2] };
}
export function pageLanguage(path: string, preferred: string) {
	return edition(path)?.code ?? preferred;
}

type CompressionLabels = Record<
	| 'title'
	| 'description'
	| 'format'
	| 'input'
	| 'sample'
	| 'run'
	| 'savings'
	| 'question'
	| 'answer'
	| 'example'
	| 'recover'
	| 'ad'
	| 'limit'
	| 'maxZip',
	string
>;
export const copy = {
	ko: {
		maxZip: 'ZIP (최대 압축)',
		title: 'GZIP 텍스트 압축',
		description: '브라우저에서 텍스트를 압축해 Base64 또는 16진수로 복사할 수 있습니다.',
		format: '압축 방식',
		input: '압축할 문장',
		sample: '예제 넣기',
		run: '압축하기',
		savings: '절감률',
		question: '짧은 문장을 압축하면 왜 더 커질까요?',
		answer:
			'예제로 한 줄을 압축한 다음 같은 문장을 열 번 붙여 넣고 비교하세요. GZIP은 복원에 필요한 머리말과 검사값을 포함합니다. 반복되는 문장이 많을수록 이 정보가 차지하는 비중이 작아집니다.',
		example: '하늘에 별이 뜹니다.',
		recover: 'GZIP 결과를 Smart Decoder로 복원하기',
		ad: '광고',
		limit: '입력은 1 MiB까지 가능합니다.'
	},
	es: {
		maxZip: 'ZIP (compresión máxima)',
		title: 'Comprimir texto con GZIP',
		description: 'Comprime texto en tu navegador y copia el resultado en Base64 o hexadecimal.',
		format: 'Formato',
		input: 'Texto de entrada',
		sample: 'Usar ejemplo',
		run: 'Comprimir',
		savings: 'Ahorro',
		question: '¿Por qué aumenta el tamaño de un texto corto?',
		answer:
			'Comprime la frase de ejemplo una vez y después repítela diez veces. GZIP añade una cabecera y una suma de comprobación. Al repetir la frase, esos datos representan una proporción menor del total.',
		example: 'Las estrellas brillan en el cielo.',
		recover: 'Recuperar el texto GZIP con Smart Decoder',
		ad: 'Publicidad',
		limit: 'El límite de entrada es de 1 MiB.'
	},
	fr: {
		maxZip: 'ZIP (compression maximale)',
		title: 'Compression de texte GZIP',
		description:
			'Compressez du texte dans votre navigateur et copiez le résultat en Base64 ou en hexadécimal.',
		format: 'Format',
		input: 'Texte à compresser',
		sample: 'Essayer un exemple',
		run: 'Compresser',
		savings: 'Gain',
		question: 'Pourquoi un texte court prend-il plus de place ?',
		answer:
			'Compressez la phrase une fois, puis répétez-la dix fois et comparez les tailles. GZIP ajoute un en-tête et une somme de contrôle. Leur poids relatif diminue quand la phrase se répète.',
		example: 'Les étoiles brillent dans le ciel.',
		recover: 'Décompresser le résultat GZIP avec Smart Decoder',
		ad: 'Publicité',
		limit: 'Le texte ne doit pas dépasser 1 Mio.'
	},
	pt: {
		maxZip: 'ZIP (compressão máxima)',
		title: 'Compressão de texto GZIP',
		description: 'Comprima texto no navegador e copie o resultado em Base64 ou hexadecimal.',
		format: 'Formato',
		input: 'Texto de entrada',
		sample: 'Usar exemplo',
		run: 'Comprimir',
		savings: 'Economia',
		question: 'Por que um texto curto pode ficar maior?',
		answer:
			'Comprima a frase uma vez e depois repita a frase dez vezes. Compare os tamanhos. O GZIP inclui um cabeçalho e uma soma de verificação. Esses dados ocupam uma parcela menor quando a frase se repete.',
		example: 'As estrelas brilham no céu.',
		recover: 'Descomprimir o resultado GZIP no Smart Decoder',
		ad: 'Publicidade',
		limit: 'O limite de entrada é de 1 MiB.'
	},
	ru: {
		maxZip: 'ZIP (максимальное сжатие)',
		title: 'Сжатие текста GZIP',
		description:
			'Сожмите текст в браузере и скопируйте результат в формате Base64 или в шестнадцатеричном виде.',
		format: 'Формат',
		input: 'Исходный текст',
		sample: 'Пример',
		run: 'Сжать',
		savings: 'Экономия',
		question: 'Почему короткий текст становится больше?',
		answer:
			'Сожмите фразу один раз, затем повторите её десять раз и сравните размеры. GZIP добавляет заголовок и контрольную сумму. Когда фраза повторяется, доля этих данных уменьшается.',
		example: 'На небе сияют звёзды.',
		recover: 'Распаковать результат GZIP в Smart Decoder',
		ad: 'Реклама',
		limit: 'Максимальный размер текста — 1 МиБ.'
	},
	zh: {
		maxZip: 'ZIP (最大压缩)',
		title: 'GZIP 文本压缩',
		description: '在浏览器中压缩文本，并复制 Base64 或十六进制结果。',
		format: '压缩格式',
		input: '输入文本',
		sample: '使用示例',
		run: '压缩',
		savings: '节省空间',
		question: '为什么短文本压缩后反而更大？',
		answer:
			'先压缩一次示例句子，再把句子重复十次后压缩，比较两次的大小。GZIP 会添加文件头和校验信息。句子重复的次数越多，这些信息占用的比例就越小。',
		example: '星星在夜空中闪烁。',
		recover: '使用 Smart Decoder 解压 GZIP 结果',
		ad: '广告',
		limit: '输入内容不能超过 1 MiB。'
	},
	ja: {
		maxZip: 'ZIP (最高圧縮率)',
		title: 'GZIP テキスト圧縮',
		description: 'ブラウザでテキストを圧縮し、Base64 または16進数で結果をコピーできます。',
		format: '圧縮形式',
		input: '入力テキスト',
		sample: '例を入力',
		run: '圧縮する',
		savings: '削減率',
		question: '短い文を圧縮するとサイズが増えるのはなぜ？',
		answer:
			'例文を1回だけ圧縮したときと、10回繰り返して圧縮したときを比べてください。GZIP はヘッダーと検査用の値を付加します。繰り返しが多いほど付加情報の割合が小さくなります。',
		example: '夜空に星が輝いています。',
		recover: 'Smart Decoder で GZIP データを展開',
		ad: '広告',
		limit: '入力できるのは 1 MiB までです。'
	},
	de: {
		maxZip: 'ZIP (maximale Komprimierung)',
		title: 'Text mit GZIP komprimieren',
		description:
			'Komprimieren Sie Text im Browser und kopieren Sie das Ergebnis als Base64 oder Hexadezimalwert.',
		format: 'Format',
		input: 'Eingabetext',
		sample: 'Beispiel einfügen',
		run: 'Komprimieren',
		savings: 'Ersparnis',
		question: 'Warum wird ein kurzer Text größer?',
		answer:
			'Komprimieren Sie den Beispielsatz einmal und dann zehnmal hintereinander als einen Text. GZIP fügt Kopfdaten und eine Prüfsumme hinzu. Bei vielen Wiederholungen fällt dieser Zusatz weniger ins Gewicht.',
		example: 'Die Sterne leuchten am Himmel.',
		recover: 'GZIP mit Smart Decoder entpacken',
		ad: 'Anzeige',
		limit: 'Die Eingabe darf höchstens 1 MiB groß sein.'
	},
	it: {
		maxZip: 'ZIP (compressione massima)',
		title: 'Compressione di testo con GZIP',
		description:
			'Comprimi il testo nel browser e copia il risultato in Base64 o in formato esadecimale.',
		format: 'Formato',
		input: 'Testo da comprimere',
		sample: 'Usa esempio',
		run: 'Comprimi',
		savings: 'Risparmio',
		question: 'Perché una frase breve occupa più spazio dopo la compressione?',
		answer:
			'Comprimi la frase di esempio una volta e poi prova con dieci copie della frase insieme. GZIP aggiunge un’intestazione e una somma di controllo. Con più ripetizioni questi dati incidono meno.',
		example: 'Le stelle brillano nel cielo.',
		recover: 'Decomprimi GZIP con Smart Decoder',
		ad: 'Pubblicità',
		limit: 'Il limite di input è 1 MiB.'
	},
	hi: {
		maxZip: 'ZIP (अधिकतम संपीड़न)',
		title: 'GZIP से टेक्स्ट संपीड़ित करें',
		description: 'ब्राउज़र में टेक्स्ट का आकार घटाएँ और नतीजा Base64 या हेक्स में कॉपी करें।',
		format: 'प्रारूप',
		input: 'टेक्स्ट',
		sample: 'उदाहरण भरें',
		run: 'संपीड़ित करें',
		savings: 'बचत',
		question: 'छोटे वाक्य का आकार क्यों बढ़ जाता है?',
		answer:
			'पहले उदाहरण वाला वाक्य संपीड़ित करें। फिर उसी वाक्य को दस बार लिखकर एक साथ संपीड़ित करें और दोनों नतीजों की तुलना करें। GZIP एक हेडर और चेकसम जोड़ता है। वाक्य दोहराने पर इस अतिरिक्त डेटा का अनुपात घटता है।',
		example: 'आसमान में तारे चमक रहे हैं।',
		recover: 'Smart Decoder से GZIP खोलें',
		ad: 'विज्ञापन',
		limit: 'अधिकतम आकार 1 MiB है।'
	},
	id: {
		maxZip: 'ZIP (kompresi maksimum)',
		title: 'Kompresi teks GZIP',
		description:
			'Kompres teks di peramban dan salin hasilnya dalam format Base64 atau heksadesimal.',
		format: 'Format',
		input: 'Teks masukan',
		sample: 'Gunakan contoh',
		run: 'Kompres',
		savings: 'Penghematan',
		question: 'Mengapa kalimat pendek justru menjadi lebih besar?',
		answer:
			'Kompres satu kalimat contoh, lalu bandingkan dengan sepuluh salinan yang dikompres sekaligus. GZIP menambahkan header dan checksum. Semakin banyak pengulangan, semakin kecil proporsi data tambahan ini.',
		example: 'Bintang bersinar di langit.',
		recover: 'Buka hasil GZIP dengan Smart Decoder',
		ad: 'Iklan',
		limit: 'Ukuran masukan maksimal 1 MiB.'
	},
	tr: {
		maxZip: 'ZIP (en yüksek sıkıştırma)',
		title: 'GZIP ile metin sıkıştırma',
		description: 'Metni tarayıcıda sıkıştırın ve sonucu Base64 veya onaltılık biçimde kopyalayın.',
		format: 'Biçim',
		input: 'Giriş metni',
		sample: 'Örneği kullan',
		run: 'Sıkıştır',
		savings: 'Tasarruf',
		question: 'Kısa bir cümle sıkıştırılınca neden büyür?',
		answer:
			'Örnek cümleyi bir kez sıkıştırın. Ardından aynı cümleyi on kez tekrarlayıp tek seferde sıkıştırın ve karşılaştırın. GZIP bir başlık ve sağlama toplamı ekler. Tekrar sayısı arttıkça bu ek verinin payı azalır.',
		example: 'Gökyüzünde yıldızlar parlıyor.',
		recover: 'Smart Decoder ile GZIP verisini açın',
		ad: 'Reklam',
		limit: 'En fazla 1 MiB veri girebilirsiniz.'
	},
	vi: {
		maxZip: 'ZIP (nén tối đa)',
		title: 'Nén văn bản bằng GZIP',
		description:
			'Nén văn bản trong trình duyệt và sao chép kết quả ở dạng Base64 hoặc hệ thập lục phân.',
		format: 'Định dạng',
		input: 'Văn bản đầu vào',
		sample: 'Dùng ví dụ',
		run: 'Nén',
		savings: 'Tiết kiệm',
		question: 'Tại sao câu ngắn lại lớn hơn sau khi nén?',
		answer:
			'Nén câu mẫu một lần rồi so sánh với kết quả khi nén cùng lúc mười bản sao của câu đó. GZIP thêm phần đầu và giá trị kiểm tra. Càng lặp lại nhiều, tỉ lệ dữ liệu bổ sung càng nhỏ.',
		example: 'Những vì sao tỏa sáng trên bầu trời.',
		recover: 'Giải nén GZIP bằng Smart Decoder',
		ad: 'Quảng cáo',
		limit: 'Giới hạn đầu vào là 1 MiB.'
	},
	pl: {
		maxZip: 'ZIP (maksymalna kompresja)',
		title: 'Kompresja tekstu GZIP',
		description:
			'Skompresuj tekst w przeglądarce i skopiuj wynik w formacie Base64 lub szesnastkowym.',
		format: 'Format',
		input: 'Tekst wejściowy',
		sample: 'Wstaw przykład',
		run: 'Kompresuj',
		savings: 'Oszczędność',
		question: 'Dlaczego krótkie zdanie zajmuje więcej miejsca po kompresji?',
		answer:
			'Skompresuj przykładowe zdanie, a następnie dziesięć jego kopii razem. Porównaj wyniki. GZIP dodaje nagłówek i sumę kontrolną. Im więcej powtórzeń, tym mniejszy udział tych danych.',
		example: 'Na niebie świecą gwiazdy.',
		recover: 'Rozpakuj GZIP za pomocą Smart Decoder',
		ad: 'Reklama',
		limit: 'Limit danych wejściowych wynosi 1 MiB.'
	},
	ar: {
		maxZip: 'ZIP (أقصى ضغط)',
		title: 'ضغط النص باستخدام GZIP',
		description: 'اضغط النص في متصفحك وانسخ النتيجة بترميز Base64 أو بالنظام الست عشري.',
		format: 'صيغة الضغط',
		input: 'النص المدخل',
		sample: 'استخدام المثال',
		run: 'ضغط',
		savings: 'نسبة التوفير',
		question: 'لماذا يزداد حجم الجملة القصيرة بعد الضغط؟',
		answer:
			'اضغط جملة المثال مرة واحدة، ثم كررها عشر مرات واضغط النص كاملًا وقارن النتيجتين. يضيف GZIP ترويسة ومجموع تحقق. كلما زاد التكرار انخفضت نسبة هذه البيانات الإضافية.',
		example: 'تلمع النجوم في السماء.',
		recover: 'فك ضغط GZIP باستخدام Smart Decoder',
		ad: 'إعلان',
		limit: 'الحد الأقصى للإدخال هو 1 MiB.'
	}
} satisfies Record<Exclude<Language, 'en'>, CompressionLabels>;
