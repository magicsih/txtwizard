import type { Language } from './ui';

interface KeyCopy {
	title: string;
	description: string;
	generate: string;
	numeric: string;
	address: string;
	privateKey: string;
	publicKey: string;
	invalid: string;
	unavailable: string;
	safety: string;
	usage: string;
	ad: string;
}

export const keyCopy = {
	en: {
		title: 'Bitcoin & Ethereum Private Key Generator (BTC, ETH)',
		description:
			'Generate a test private key in your browser. See its Bitcoin WIF and Ethereum HEX formats, public keys and addresses, or enter a decimal test number.',
		generate: 'Generate keys (Bitcoin, Ethereum)',
		numeric: 'Private key (decimal)',
		address: 'Address',
		privateKey: 'Private key',
		publicKey: 'Public key',
		invalid: 'Enter a whole number in the range shown below using digits 0–9.',
		unavailable: 'Could not generate keys. Check your browser and try again.',
		safety:
			'For testing only. Never enter a wallet’s private key or send funds to these addresses.',
		usage:
			'Generate a random key or enter a decimal test number and press Enter. Both networks use the same secret in this example. Change the number to compare the resulting addresses.',
		ad: 'Advertisement'
	},
	ko: {
		title: '비트코인·이더리움 개인 키 생성기 (BTC, ETH)',
		description:
			'브라우저에서 테스트용 개인 키를 생성하고 비트코인 WIF와 이더리움 HEX 형식, 공개 키와 주소를 확인하세요. 직접 입력한 10진수로도 비교할 수 있습니다.',
		generate: '테스트 키 생성',
		numeric: '개인 키(10진수)',
		address: '주소',
		privateKey: '개인 키',
		publicKey: '공개 키',
		invalid: '0부터 9까지의 숫자로 아래 범위에 해당하는 정수를 입력하세요.',
		unavailable: '키를 생성하지 못했습니다. 브라우저 환경을 확인하고 다시 시도하세요.',
		safety:
			'테스트 전용입니다. 실제 지갑의 개인 키를 입력하거나 여기에 표시되는 주소로 자금을 보내지 마세요.',
		usage:
			'무작위 키를 생성하거나 테스트용 10진수를 입력하고 Enter 키를 누르세요. 이 예제에서는 하나의 개인 키로 두 네트워크의 주소를 만듭니다. 숫자를 바꿔 주소가 어떻게 달라지는지 비교해 보세요.',
		ad: '광고'
	},
	ja: {
		title: 'ビットコイン・イーサリアム秘密鍵生成ツール（BTC・ETH）',
		description:
			'ブラウザーでテスト用の秘密鍵を作成し、ビットコインの WIF 形式とイーサリアムの HEX 形式、公開鍵、アドレスを確認できます。10進数の入力にも対応しています。',
		generate: 'テスト用の鍵を生成',
		numeric: '秘密鍵（10進数）',
		address: 'アドレス',
		privateKey: '秘密鍵',
		publicKey: '公開鍵',
		invalid: '0～9 の数字で、下記の範囲内の整数を入力してください。',
		unavailable: '鍵を生成できませんでした。ブラウザーの設定を確認して、もう一度お試しください。',
		safety:
			'テスト専用です。実際のウォレットの秘密鍵を入力したり、表示されたアドレスに送金したりしないでください。',
		usage:
			'ランダムな鍵を生成するか、テスト用の10進数を入力して Enter キーを押します。この例では両方のネットワークに同じ秘密鍵を使います。数値を変えてアドレスを比較してみましょう。',
		ad: '広告'
	},
	zh: {
		title: '比特币和以太坊私钥生成器（BTC、ETH）',
		description:
			'在浏览器中生成测试私钥，查看比特币 WIF 和以太坊 HEX 格式、对应的公钥和地址。也可以输入十进制整数进行比较。',
		generate: '生成测试密钥',
		numeric: '私钥（十进制）',
		address: '地址',
		privateKey: '私钥',
		publicKey: '公钥',
		invalid: '请用数字 0–9 输入下列范围内的整数。',
		unavailable: '无法生成密钥。请检查浏览器设置后重试。',
		safety: '仅供测试。请勿输入真实钱包的私钥，也不要向此处显示的地址转账。',
		usage:
			'随机生成密钥，或输入十进制测试数值并按回车键。此示例在两个网络中使用同一私钥。更改数值，比较生成的地址。',
		ad: '广告'
	},
	es: {
		title: 'Generador de claves privadas de Bitcoin y Ethereum',
		description:
			'Genera una clave de prueba en tu navegador. Consulta los formatos WIF de Bitcoin y HEX de Ethereum, las claves públicas y las direcciones a partir de un número decimal.',
		generate: 'Generar claves de prueba',
		numeric: 'Clave privada (decimal)',
		address: 'Dirección',
		privateKey: 'Clave privada',
		publicKey: 'Clave pública',
		invalid: 'Introduce un entero dentro del intervalo indicado con los dígitos del 0 al 9.',
		unavailable: 'No se pudieron generar las claves. Revisa tu navegador e inténtalo de nuevo.',
		safety:
			'Solo para pruebas. Nunca introduzcas la clave privada de una cartera real ni envíes fondos a estas direcciones.',
		usage:
			'Genera una clave aleatoria o introduce un número decimal de prueba y pulsa Intro. Este ejemplo usa la misma clave privada para ambas redes. Cambia el número para comparar las direcciones.',
		ad: 'Publicidad'
	},
	fr: {
		title: 'Générateur de clés privées Bitcoin et Ethereum',
		description:
			'Créez une clé de test dans votre navigateur. Affichez la clé aux formats WIF pour Bitcoin et HEX pour Ethereum, les clés publiques et les adresses associées.',
		generate: 'Générer des clés de test',
		numeric: 'Clé privée (décimale)',
		address: 'Adresse',
		privateKey: 'Clé privée',
		publicKey: 'Clé publique',
		invalid: 'Saisissez un entier dans la plage indiquée avec les chiffres de 0 à 9.',
		unavailable: 'Impossible de générer les clés. Vérifiez votre navigateur et réessayez.',
		safety:
			'Réservé aux tests. Ne saisissez jamais la clé privée d’un vrai portefeuille et n’envoyez pas de fonds à ces adresses.',
		usage:
			'Générez une clé aléatoire ou saisissez un nombre décimal de test et appuyez sur Entrée. Cet exemple utilise la même clé privée pour les deux réseaux. Modifiez le nombre et comparez les adresses.',
		ad: 'Publicité'
	},
	pt: {
		title: 'Gerador de chaves privadas de Bitcoin e Ethereum',
		description:
			'Gere uma chave de teste no navegador. Veja os formatos WIF do Bitcoin e HEX do Ethereum, as chaves públicas e os endereços correspondentes.',
		generate: 'Gerar chaves de teste',
		numeric: 'Chave privada (decimal)',
		address: 'Endereço',
		privateKey: 'Chave privada',
		publicKey: 'Chave pública',
		invalid: 'Digite um número inteiro dentro do intervalo indicado usando os dígitos de 0 a 9.',
		unavailable: 'Não foi possível gerar as chaves. Verifique o navegador e tente novamente.',
		safety:
			'Apenas para testes. Nunca digite a chave privada de uma carteira real nem envie fundos para estes endereços.',
		usage:
			'Gere uma chave aleatória ou digite um número decimal de teste e pressione Enter. Este exemplo usa a mesma chave privada nas duas redes. Altere o número e compare os endereços.',
		ad: 'Publicidade'
	},
	ru: {
		title: 'Генератор приватных ключей Bitcoin и Ethereum',
		description:
			'Создайте тестовый ключ в браузере. Посмотрите его в форматах WIF для Bitcoin и HEX для Ethereum, а также проверьте открытые ключи и адреса.',
		generate: 'Создать тестовые ключи',
		numeric: 'Приватный ключ (десятичное число)',
		address: 'Адрес',
		privateKey: 'Приватный ключ',
		publicKey: 'Открытый ключ',
		invalid: 'Введите целое число в указанном диапазоне, используя цифры от 0 до 9.',
		unavailable: 'Не удалось создать ключи. Проверьте настройки браузера и повторите попытку.',
		safety:
			'Только для тестирования. Никогда не вводите приватный ключ реального кошелька и не отправляйте средства на эти адреса.',
		usage:
			'Создайте случайный ключ или введите тестовое десятичное число и нажмите Enter. В этом примере обе сети используют один приватный ключ. Измените число и сравните адреса.',
		ad: 'Реклама'
	},
	de: {
		title: 'Generator für private Bitcoin- und Ethereum-Schlüssel',
		description:
			'Erzeugen Sie einen Testschlüssel im Browser. Vergleichen Sie Bitcoin im WIF-Format und Ethereum im HEX-Format sowie die öffentlichen Schlüssel und Adressen.',
		generate: 'Testschlüssel erzeugen',
		numeric: 'Privater Schlüssel (dezimal)',
		address: 'Adresse',
		privateKey: 'Privater Schlüssel',
		publicKey: 'Öffentlicher Schlüssel',
		invalid: 'Geben Sie mit den Ziffern 0 bis 9 eine ganze Zahl im angegebenen Bereich ein.',
		unavailable:
			'Die Schlüssel konnten nicht erzeugt werden. Prüfen Sie Ihren Browser und versuchen Sie es erneut.',
		safety:
			'Nur für Tests. Geben Sie nie den privaten Schlüssel einer echten Wallet ein und senden Sie kein Geld an diese Adressen.',
		usage:
			'Erzeugen Sie einen zufälligen Schlüssel oder geben Sie eine dezimale Testzahl ein und drücken Sie die Eingabetaste. Das Beispiel verwendet für beide Netzwerke denselben privaten Schlüssel. Ändern Sie die Zahl und vergleichen Sie die Adressen.',
		ad: 'Anzeige'
	},
	it: {
		title: 'Generatore di chiavi private Bitcoin ed Ethereum',
		description:
			'Genera una chiave di prova nel browser. Consulta i formati WIF per Bitcoin e HEX per Ethereum, le chiavi pubbliche e i relativi indirizzi.',
		generate: 'Genera chiavi di prova',
		numeric: 'Chiave privata (decimale)',
		address: 'Indirizzo',
		privateKey: 'Chiave privata',
		publicKey: 'Chiave pubblica',
		invalid: 'Inserisci un numero intero nell’intervallo indicato usando le cifre da 0 a 9.',
		unavailable: 'Impossibile generare le chiavi. Controlla il browser e riprova.',
		safety:
			'Solo per test. Non inserire mai la chiave privata di un portafoglio reale e non inviare fondi a questi indirizzi.',
		usage:
			'Genera una chiave casuale oppure inserisci un numero decimale di prova e premi Invio. In questo esempio le due reti usano la stessa chiave privata. Cambia il numero e confronta gli indirizzi.',
		ad: 'Pubblicità'
	},
	hi: {
		title: 'बिटकॉइन और एथेरियम प्राइवेट की जनरेटर (BTC, ETH)',
		description:
			'ब्राउज़र में टेस्ट के लिए प्राइवेट की बनाएँ। बिटकॉइन का WIF और एथेरियम का HEX फ़ॉर्मैट देखें। दोनों नेटवर्क की पब्लिक की और पते भी देखें।',
		generate: 'टेस्ट के लिए कुंजियाँ बनाएँ',
		numeric: 'प्राइवेट की (दशमलव)',
		address: 'पता',
		privateKey: 'प्राइवेट की',
		publicKey: 'पब्लिक की',
		invalid: '0 से 9 तक के अंकों से नीचे दी गई सीमा में एक पूर्णांक दर्ज करें।',
		unavailable: 'कुंजियाँ नहीं बन सकीं। ब्राउज़र की सेटिंग जाँचें और फिर कोशिश करें।',
		safety:
			'सिर्फ़ टेस्ट के लिए। किसी असली वॉलेट की प्राइवेट की कभी दर्ज न करें और इन पतों पर पैसे न भेजें।',
		usage:
			'कोई रैंडम कुंजी बनाएँ या टेस्ट के लिए दशमलव संख्या दर्ज करके Enter दबाएँ। इस उदाहरण में दोनों नेटवर्क के लिए एक ही प्राइवेट की का उपयोग होता है। संख्या बदलकर पतों की तुलना करें।',
		ad: 'विज्ञापन'
	},
	id: {
		title: 'Generator kunci privat Bitcoin dan Ethereum',
		description:
			'Buat kunci uji di peramban. Lihat kunci dalam format WIF untuk Bitcoin dan HEX untuk Ethereum, beserta kunci publik dan alamat masing-masing.',
		generate: 'Buat kunci uji',
		numeric: 'Kunci privat (desimal)',
		address: 'Alamat',
		privateKey: 'Kunci privat',
		publicKey: 'Kunci publik',
		invalid: 'Masukkan bilangan bulat dalam rentang di bawah dengan angka 0–9.',
		unavailable: 'Kunci tidak dapat dibuat. Periksa peramban dan coba lagi.',
		safety:
			'Hanya untuk pengujian. Jangan masukkan kunci privat dompet asli atau kirim dana ke alamat ini.',
		usage:
			'Buat kunci acak atau masukkan bilangan desimal untuk pengujian lalu tekan Enter. Contoh ini menggunakan satu kunci privat untuk kedua jaringan. Ubah angkanya untuk membandingkan alamat.',
		ad: 'Iklan'
	},
	tr: {
		title: 'Bitcoin ve Ethereum özel anahtar oluşturucu',
		description:
			'Tarayıcıda bir test anahtarı oluşturun. Bitcoin için WIF, Ethereum için HEX biçimlerini, açık anahtarları ve adresleri görüntüleyin.',
		generate: 'Test anahtarları oluştur',
		numeric: 'Özel anahtar (ondalık)',
		address: 'Adres',
		privateKey: 'Özel anahtar',
		publicKey: 'Açık anahtar',
		invalid: '0–9 rakamlarını kullanarak aşağıdaki aralıkta bir tam sayı girin.',
		unavailable: 'Anahtarlar oluşturulamadı. Tarayıcınızı kontrol edip tekrar deneyin.',
		safety:
			'Yalnızca test içindir. Gerçek cüzdanınızın özel anahtarını girmeyin ve bu adreslere para göndermeyin.',
		usage:
			'Rastgele bir anahtar oluşturun veya ondalık bir test sayısı girip Enter tuşuna basın. Bu örnekte iki ağ da aynı özel anahtarı kullanır. Sayıyı değiştirip adresleri karşılaştırın.',
		ad: 'Reklam'
	},
	vi: {
		title: 'Trình tạo khóa riêng Bitcoin và Ethereum',
		description:
			'Tạo khóa thử nghiệm trong trình duyệt. Xem định dạng WIF của Bitcoin và HEX của Ethereum, cùng các khóa công khai và địa chỉ tương ứng.',
		generate: 'Tạo khóa thử nghiệm',
		numeric: 'Khóa riêng (hệ thập phân)',
		address: 'Địa chỉ',
		privateKey: 'Khóa riêng',
		publicKey: 'Khóa công khai',
		invalid: 'Nhập số nguyên trong phạm vi bên dưới bằng các chữ số từ 0 đến 9.',
		unavailable: 'Không tạo được khóa. Hãy kiểm tra trình duyệt rồi thử lại.',
		safety:
			'Chỉ dùng để thử nghiệm. Không nhập khóa riêng của ví thật hoặc gửi tiền đến các địa chỉ này.',
		usage:
			'Tạo khóa ngẫu nhiên hoặc nhập số thập phân để thử rồi nhấn Enter. Ví dụ này dùng cùng một khóa riêng cho cả hai mạng. Đổi số để so sánh các địa chỉ.',
		ad: 'Quảng cáo'
	},
	pl: {
		title: 'Generator kluczy prywatnych Bitcoin i Ethereum',
		description:
			'Wygeneruj klucz testowy w przeglądarce. Sprawdź format WIF dla Bitcoin i HEX dla Ethereum, klucze publiczne i odpowiadające im adresy.',
		generate: 'Generuj klucze testowe',
		numeric: 'Klucz prywatny (dziesiętny)',
		address: 'Adres',
		privateKey: 'Klucz prywatny',
		publicKey: 'Klucz publiczny',
		invalid: 'Wpisz liczbę całkowitą z podanego zakresu, używając cyfr od 0 do 9.',
		unavailable:
			'Nie udało się wygenerować kluczy. Sprawdź ustawienia przeglądarki i spróbuj ponownie.',
		safety:
			'Tylko do testów. Nigdy nie wpisuj klucza prywatnego prawdziwego portfela ani nie przesyłaj środków na te adresy.',
		usage:
			'Wygeneruj losowy klucz albo wpisz testową liczbę dziesiętną i naciśnij Enter. W tym przykładzie obie sieci korzystają z tego samego klucza prywatnego. Zmień liczbę i porównaj adresy.',
		ad: 'Reklama'
	},
	ar: {
		title: 'مولّد المفاتيح الخاصة لبيتكوين وإيثريوم (BTC وETH)',
		description:
			'أنشئ مفتاحًا تجريبيًا في متصفحك. اعرض المفتاح بصيغة WIF لبيتكوين وصيغة HEX لإيثريوم، مع المفاتيح العامة والعناوين المقابلة.',
		generate: 'إنشاء مفاتيح تجريبية',
		numeric: 'المفتاح الخاص (عدد عشري)',
		address: 'العنوان',
		privateKey: 'المفتاح الخاص',
		publicKey: 'المفتاح العام',
		invalid: 'أدخل عددًا صحيحًا ضمن النطاق الموضح أدناه باستخدام الأرقام من 0 إلى 9.',
		unavailable: 'تعذّر إنشاء المفاتيح. تحقّق من إعدادات المتصفح وحاول مجددًا.',
		safety: 'للاختبار فقط. لا تُدخل المفتاح الخاص لمحفظة حقيقية ولا ترسل أموالًا إلى هذه العناوين.',
		usage:
			'أنشئ مفتاحًا عشوائيًا أو أدخل عددًا عشريًا للاختبار واضغط على Enter. يستخدم هذا المثال المفتاح الخاص نفسه للشبكتين. غيّر العدد وقارن العناوين الناتجة.',
		ad: 'إعلان'
	}
} satisfies Record<Language, KeyCopy>;
