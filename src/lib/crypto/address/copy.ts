import type { Language } from '../../i18n/ui';

const descriptions = {
	en: {
		'bitcoin-address':
			'Check a Bitcoin mainnet address and its Base58Check, Bech32 or Bech32m checksum.',
		'ethereum-address':
			'Check an Ethereum address and see whether its letter case verifies the EIP-55 checksum.',
		'ethereum-checksum':
			'Convert an Ethereum address to EIP-55 case and detect inconsistent mixed case.',
		'public-key-to-address':
			'Derive Bitcoin P2PKH and Ethereum addresses from a public secp256k1 key.',
		'bitcoin-address-type':
			'Identify legacy, SegWit and Taproot formats and what their outputs encode.',
		'quantum-risk':
			'Review what a Bitcoin or Ethereum address can tell you about exposure to quantum attacks.',
		'public-key-exposure':
			'Separate public key data visible in the address from information a transaction could reveal.'
	},
	ko: {
		'bitcoin-address':
			'비트코인 메인넷 주소의 형식과 Base58Check, Bech32 또는 Bech32m 체크섬을 검사합니다.',
		'ethereum-address':
			'이더리움 주소의 형식을 검사하고 대소문자로 EIP-55 체크섬을 검증할 수 있는지 확인합니다.',
		'ethereum-checksum':
			'이더리움 주소를 EIP-55 표기로 바꾸고 대소문자 조합이 잘못된 주소를 걸러냅니다.',
		'public-key-to-address':
			'secp256k1 공개 키에서 비트코인 P2PKH 주소와 이더리움 주소를 계산합니다.',
		'bitcoin-address-type':
			'기존 비트코인 주소와 SegWit, Taproot를 구분하고 각 출력에 담긴 정보를 확인합니다.',
		'quantum-risk':
			'비트코인이나 이더리움 주소로 양자 공격 위험을 어디까지 파악할 수 있는지 확인합니다.',
		'public-key-exposure':
			'주소에 직접 표시되는 공개 키 정보와 거래 과정에서 드러날 수 있는 정보를 구분합니다.'
	},
	ja: {
		'bitcoin-address':
			'ビットコインのメインネットアドレスと Base58Check、Bech32、Bech32m のチェックサムを検証します。',
		'ethereum-address':
			'イーサリアムアドレスの形式と、大小文字による EIP-55 の検証結果を確認します。',
		'ethereum-checksum':
			'イーサリアムアドレスを EIP-55 表記に変換し、大小文字の混在に誤りがあれば検出します。',
		'public-key-to-address':
			'secp256k1 公開鍵からビットコインの P2PKH とイーサリアムのアドレスを求めます。',
		'bitcoin-address-type': '従来形式、SegWit、Taproot を識別し、出力に含まれる情報を確認します。',
		'quantum-risk':
			'ビットコインやイーサリアムのアドレスから量子攻撃のリスクをどこまで判断できるか確認します。',
		'public-key-exposure':
			'アドレス自体が示す公開鍵の情報と、取引で明らかになる可能性がある情報を区別します。'
	},
	zh: {
		'bitcoin-address': '检查比特币主网地址及其 Base58Check、Bech32 或 Bech32m 校验和。',
		'ethereum-address': '检查以太坊地址格式，判断能否通过字母大小写验证 EIP-55 校验和。',
		'ethereum-checksum': '将以太坊地址转换为 EIP-55 格式，并识别错误的大小写组合。',
		'public-key-to-address': '通过 secp256k1 公钥计算比特币 P2PKH 地址和以太坊地址。',
		'bitcoin-address-type': '区分传统地址、SegWit 和 Taproot，了解交易输出中包含的信息。',
		'quantum-risk': '了解比特币或以太坊地址能提供哪些与量子攻击风险有关的信息。',
		'public-key-exposure': '区分地址直接包含的公钥信息和交易可能披露的信息。'
	},
	es: {
		'bitcoin-address':
			'Comprueba el formato y la suma de control de una dirección de la red principal de Bitcoin.',
		'ethereum-address':
			'Verifica el formato de una dirección Ethereum y comprueba si sus mayúsculas validan EIP-55.',
		'ethereum-checksum':
			'Convierte una dirección Ethereum al formato EIP-55 y detecta combinaciones de mayúsculas incorrectas.',
		'public-key-to-address':
			'Calcula las direcciones Bitcoin P2PKH y Ethereum de una clave pública secp256k1.',
		'bitcoin-address-type':
			'Identifica formatos clásicos, SegWit y Taproot y los datos que contiene cada salida.',
		'quantum-risk':
			'Consulta qué indica una dirección Bitcoin o Ethereum sobre la exposición a ataques cuánticos.',
		'public-key-exposure':
			'Distingue los datos de la clave pública visibles en la dirección de los que podría revelar una transacción.'
	},
	fr: {
		'bitcoin-address':
			'Vérifiez le format et la somme de contrôle d’une adresse du réseau principal Bitcoin.',
		'ethereum-address':
			'Examinez le format d’une adresse Ethereum et vérifiez si sa casse valide la somme EIP-55.',
		'ethereum-checksum':
			'Convertissez une adresse Ethereum au format EIP-55 et repérez les erreurs de casse mixte.',
		'public-key-to-address':
			'Calculez les adresses Bitcoin P2PKH et Ethereum associées à une clé publique secp256k1.',
		'bitcoin-address-type':
			'Identifiez les formats classiques, SegWit et Taproot et les données contenues dans la sortie.',
		'quantum-risk':
			'Découvrez ce qu’une adresse Bitcoin ou Ethereum indique sur l’exposition aux attaques quantiques.',
		'public-key-exposure':
			'Distinguez les données de clé publique visibles dans une adresse de celles qu’une transaction peut révéler.'
	},
	pt: {
		'bitcoin-address':
			'Confira o formato e a soma de verificação de um endereço da rede principal do Bitcoin.',
		'ethereum-address':
			'Confira o formato de um endereço Ethereum e veja se o uso de maiúsculas valida o EIP-55.',
		'ethereum-checksum':
			'Converta um endereço Ethereum para EIP-55 e detecte combinações incorretas de maiúsculas e minúsculas.',
		'public-key-to-address':
			'Calcule os endereços Bitcoin P2PKH e Ethereum de uma chave pública secp256k1.',
		'bitcoin-address-type':
			'Identifique formatos tradicionais, SegWit e Taproot e os dados que cada saída contém.',
		'quantum-risk':
			'Veja o que um endereço Bitcoin ou Ethereum indica sobre a exposição a ataques quânticos.',
		'public-key-exposure':
			'Diferencie os dados da chave pública visíveis no endereço dos que uma transação pode revelar.'
	},
	ru: {
		'bitcoin-address': 'Проверьте формат и контрольную сумму адреса основной сети Bitcoin.',
		'ethereum-address':
			'Проверьте формат адреса Ethereum и узнайте, подтверждает ли регистр букв контрольную сумму EIP-55.',
		'ethereum-checksum':
			'Преобразуйте адрес Ethereum в формат EIP-55 и выявите ошибки смешанного регистра.',
		'public-key-to-address':
			'Вычислите адреса Bitcoin P2PKH и Ethereum по открытому ключу secp256k1.',
		'bitcoin-address-type':
			'Определите классический формат, SegWit или Taproot и узнайте, что содержит выход транзакции.',
		'quantum-risk':
			'Узнайте, что адрес Bitcoin или Ethereum говорит об уязвимости к квантовым атакам.',
		'public-key-exposure':
			'Сравните сведения об открытом ключе в адресе с тем, что может раскрыть транзакция.'
	},
	de: {
		'bitcoin-address':
			'Prüfen Sie das Format und die Prüfsumme einer Bitcoin-Adresse im Hauptnetz.',
		'ethereum-address':
			'Prüfen Sie das Ethereum-Adressformat und ob die Schreibweise die EIP-55-Prüfsumme bestätigt.',
		'ethereum-checksum':
			'Wandeln Sie eine Ethereum-Adresse in das EIP-55-Format um und erkennen Sie Fehler bei gemischter Groß- und Kleinschreibung.',
		'public-key-to-address':
			'Berechnen Sie Bitcoin-P2PKH- und Ethereum-Adressen aus einem öffentlichen secp256k1-Schlüssel.',
		'bitcoin-address-type':
			'Erkennen Sie klassische Adressen, SegWit und Taproot und erfahren Sie, welche Daten die Ausgabe enthält.',
		'quantum-risk':
			'Erfahren Sie, was eine Bitcoin- oder Ethereum-Adresse über das Risiko von Quantenangriffen aussagt.',
		'public-key-exposure':
			'Unterscheiden Sie sichtbare Schlüsseldaten in der Adresse von möglichen Offenlegungen durch Transaktionen.'
	},
	it: {
		'bitcoin-address':
			'Controlla il formato e la somma di controllo di un indirizzo della rete principale Bitcoin.',
		'ethereum-address':
			'Verifica il formato di un indirizzo Ethereum e se le maiuscole confermano il checksum EIP-55.',
		'ethereum-checksum':
			'Converti un indirizzo Ethereum in formato EIP-55 e rileva errori nella combinazione di maiuscole e minuscole.',
		'public-key-to-address':
			'Calcola gli indirizzi Bitcoin P2PKH ed Ethereum di una chiave pubblica secp256k1.',
		'bitcoin-address-type':
			'Distingui i formati tradizionali, SegWit e Taproot e scopri quali dati contiene ogni output.',
		'quantum-risk':
			'Scopri cosa può indicare un indirizzo Bitcoin o Ethereum sul rischio di attacchi quantistici.',
		'public-key-exposure':
			'Distingui i dati della chiave pubblica visibili nell’indirizzo da quelli che una transazione potrebbe rivelare.'
	},
	hi: {
		'bitcoin-address': 'बिटकॉइन मेननेट पते का फ़ॉर्मैट और चेकसम जाँचें।',
		'ethereum-address':
			'एथेरियम पते का फ़ॉर्मैट जाँचें और देखें कि बड़े और छोटे अक्षर EIP-55 से मेल खाते हैं या नहीं।',
		'ethereum-checksum':
			'एथेरियम पता EIP-55 में बदलें और बड़े व छोटे अक्षरों के गलत संयोजन का पता लगाएँ।',
		'public-key-to-address': 'secp256k1 पब्लिक की से बिटकॉइन P2PKH और एथेरियम पते निकालें।',
		'bitcoin-address-type':
			'पारंपरिक, SegWit और Taproot पते पहचानें और जानें कि आउटपुट में क्या है।',
		'quantum-risk':
			'जानें कि बिटकॉइन या एथेरियम पते से क्वांटम हमलों के जोखिम का कितना पता चलता है।',
		'public-key-exposure':
			'पते में दिखने वाली पब्लिक की की जानकारी और लेनदेन से सामने आ सकने वाली जानकारी का अंतर जानें।'
	},
	id: {
		'bitcoin-address': 'Periksa format dan checksum alamat jaringan utama Bitcoin.',
		'ethereum-address':
			'Periksa format alamat Ethereum dan apakah kapitalisasinya sesuai dengan checksum EIP-55.',
		'ethereum-checksum':
			'Ubah alamat Ethereum ke format EIP-55 dan deteksi kesalahan kombinasi huruf besar dan kecil.',
		'public-key-to-address':
			'Hitung alamat Bitcoin P2PKH dan Ethereum dari kunci publik secp256k1.',
		'bitcoin-address-type':
			'Kenali format lama, SegWit, dan Taproot serta data dalam setiap keluaran.',
		'quantum-risk':
			'Lihat informasi tentang risiko serangan kuantum yang dapat diketahui dari alamat Bitcoin atau Ethereum.',
		'public-key-exposure':
			'Bedakan data kunci publik yang terlihat di alamat dari informasi yang dapat terungkap lewat transaksi.'
	},
	tr: {
		'bitcoin-address': 'Bitcoin ana ağ adresinin biçimini ve sağlama toplamını kontrol edin.',
		'ethereum-address':
			'Ethereum adresinin biçimini ve harflerin EIP-55 sağlama toplamına uygunluğunu denetleyin.',
		'ethereum-checksum':
			'Ethereum adresini EIP-55 biçimine dönüştürün ve karışık harf kullanımındaki hataları bulun.',
		'public-key-to-address':
			'secp256k1 açık anahtarından Bitcoin P2PKH ve Ethereum adreslerini hesaplayın.',
		'bitcoin-address-type':
			'Geleneksel adresleri, SegWit ve Taproot biçimlerini ve çıktıdaki bilgileri belirleyin.',
		'quantum-risk':
			'Bir Bitcoin veya Ethereum adresinin kuantum saldırısı riski hakkında neler gösterdiğini öğrenin.',
		'public-key-exposure':
			'Adreste görünen açık anahtar bilgileriyle bir işlemin açığa çıkarabileceği bilgileri ayırt edin.'
	},
	vi: {
		'bitcoin-address': 'Kiểm tra định dạng và mã kiểm tra của địa chỉ trên mạng chính Bitcoin.',
		'ethereum-address':
			'Kiểm tra định dạng địa chỉ Ethereum và cách viết hoa, viết thường theo EIP-55.',
		'ethereum-checksum':
			'Chuyển địa chỉ Ethereum sang dạng EIP-55 và phát hiện lỗi khi dùng lẫn chữ hoa và chữ thường.',
		'public-key-to-address': 'Tính địa chỉ Bitcoin P2PKH và Ethereum từ khóa công khai secp256k1.',
		'bitcoin-address-type':
			'Phân biệt địa chỉ truyền thống, SegWit và Taproot và xem dữ liệu trong đầu ra.',
		'quantum-risk':
			'Tìm hiểu địa chỉ Bitcoin hoặc Ethereum cho biết gì về nguy cơ tấn công lượng tử.',
		'public-key-exposure':
			'Phân biệt thông tin khóa công khai có trong địa chỉ với dữ liệu giao dịch có thể tiết lộ.'
	},
	pl: {
		'bitcoin-address': 'Sprawdź format i sumę kontrolną adresu w sieci głównej Bitcoin.',
		'ethereum-address':
			'Sprawdź format adresu Ethereum i zgodność wielkości liter z sumą kontrolną EIP-55.',
		'ethereum-checksum':
			'Zamień adres Ethereum na format EIP-55 i wykryj błędy w zapisie małych i wielkich liter.',
		'public-key-to-address':
			'Wyznacz adresy Bitcoin P2PKH i Ethereum na podstawie klucza publicznego secp256k1.',
		'bitcoin-address-type':
			'Rozpoznaj adresy tradycyjne, SegWit i Taproot oraz dane zawarte w wyjściu transakcji.',
		'quantum-risk': 'Sprawdź, co adres Bitcoin lub Ethereum mówi o ryzyku ataków kwantowych.',
		'public-key-exposure':
			'Odróżnij dane klucza publicznego widoczne w adresie od tych, które może ujawnić transakcja.'
	},
	ar: {
		'bitcoin-address': 'تحقق من تنسيق عنوان شبكة بيتكوين الرئيسية ومجموع التحقق الخاص به.',
		'ethereum-address': 'افحص تنسيق عنوان إيثريوم وتحقق من مطابقة حالة الأحرف لمعيار EIP-55.',
		'ethereum-checksum':
			'حوّل عنوان إيثريوم إلى صيغة EIP-55 واكتشف الأخطاء في مزيج الأحرف الكبيرة والصغيرة.',
		'public-key-to-address':
			'احسب عنوان بيتكوين P2PKH وعنوان إيثريوم من مفتاح عام من نوع secp256k1.',
		'bitcoin-address-type':
			'ميّز بين العناوين التقليدية وSegWit وTaproot وتعرّف على البيانات التي يحتويها المخرج.',
		'quantum-risk': 'اعرف ما يمكن استنتاجه من عنوان بيتكوين أو إيثريوم عن مخاطر الهجمات الكمّية.',
		'public-key-exposure':
			'ميّز بين بيانات المفتاح العام الظاهرة في العنوان وتلك التي قد تكشفها المعاملات.'
	}
} satisfies Record<Language, Record<string, string>>;

export function addressDescription(slug: string, lang: Language): string {
	const copy = descriptions[lang];
	if (!Object.hasOwn(copy, slug)) throw Error();
	return copy[slug as keyof typeof copy];
}
