import type { Language } from './ui';
type AesCopy = Record<
	| 'encryptTitle'
	| 'decryptTitle'
	| 'encryptDescription'
	| 'decryptDescription'
	| 'encoding'
	| 'mode'
	| 'key'
	| 'iv'
	| 'plain'
	| 'cipher'
	| 'result'
	| 'generate'
	| 'encrypt'
	| 'decrypt'
	| 'advertisement'
	| 'encryptGuide'
	| 'encryptWarning'
	| 'decryptGuide'
	| 'decryptWarning'
	| 'error'
	| 'formatError',
	string
>;
export const aes: Record<Language, AesCopy> = {
	en: {
		encryptTitle: 'AES Encryption Online',
		decryptTitle: 'AES Decryption Online',
		encryptDescription:
			'Encrypt UTF-8 text in your browser with AES-GCM or AES-CBC. Generate a key and IV and output Base64 or Hex ciphertext.',
		decryptDescription:
			'Decrypt AES-GCM or AES-CBC ciphertext in your browser. Enter the original key and IV in Base64 or Hex to recover UTF-8 text.',
		encoding: 'Encoding format',
		mode: 'Algorithm',
		key: 'Key',
		iv: 'Initialization vector (IV)',
		plain: 'Plain text',
		cipher: 'Encrypted text',
		result: 'Decrypted text',
		generate: 'Generate',
		encrypt: 'ENCRYPT',
		decrypt: 'DECRYPT',
		advertisement: 'Advertisement',
		encryptGuide:
			'Select the format and mode, generate a key and IV, then enter a message and encrypt it. Keep the key and IV for decryption.',
		encryptWarning:
			'Use a fresh IV for each encryption with the same key. Practice with sample text and keep your key private.',
		decryptGuide:
			'Choose the same mode and format as the sender. Paste the original key, IV and ciphertext, then decrypt.',
		decryptWarning:
			'With AES-GCM, include the authentication tag at the end of the ciphertext. Check the original data if decryption fails.',
		error: 'Check the encoding, key, IV and input. Make sure the selected mode matches your data.',
		formatError: 'Check the Base64 or Hex format before converting.'
	},
	ko: {
		encryptTitle: 'AES 텍스트 암호화',
		decryptTitle: 'AES 텍스트 복호화',
		encryptDescription:
			'브라우저에서 AES-GCM 또는 AES-CBC로 UTF-8 문장을 암호화합니다. 키와 IV를 생성하고 암호문을 Base64나 16진수로 확인하세요.',
		decryptDescription:
			'브라우저에서 AES-GCM 또는 AES-CBC 암호문을 복호화합니다. 원래 키와 IV를 Base64나 16진수로 입력해 UTF-8 문장을 복원하세요.',
		encoding: '인코딩 형식',
		mode: '알고리즘',
		key: '키',
		iv: '초기화 벡터(IV)',
		plain: '평문',
		cipher: '암호문',
		result: '복호화한 텍스트',
		generate: '생성',
		encrypt: '암호화',
		decrypt: '복호화',
		advertisement: '광고',
		encryptGuide:
			'형식과 방식을 선택해 키와 IV를 생성하세요. 문장을 입력하고 암호화한 뒤 복호화에 필요한 키와 IV를 보관하세요.',
		encryptWarning:
			'같은 키로 암호화할 때마다 새로운 IV를 사용하세요. 연습할 때는 예문을 쓰고 키는 비밀로 유지하세요.',
		decryptGuide:
			'암호화할 때 사용한 방식과 형식을 선택하세요. 원래 키와 IV, 암호문을 붙여 넣고 복호화하세요.',
		decryptWarning:
			'AES-GCM은 암호문 끝에 인증 태그를 포함해야 합니다. 복호화에 실패하면 원본을 확인하세요.',
		error: '인코딩과 키, IV, 입력값을 확인하세요. 선택한 방식이 원본과 일치해야 합니다.',
		formatError: '변환하기 전에 Base64나 16진수 형식을 확인하세요.'
	},
	ja: {
		encryptTitle: 'AESでテキストを暗号化',
		decryptTitle: 'AESでテキストを復号',
		encryptDescription:
			'ブラウザーでAES-GCMまたはAES-CBCを使い、UTF-8の文章を暗号化します。鍵とIVを生成し、暗号文をBase64または16進数で表示します。',
		decryptDescription:
			'ブラウザーでAES-GCMまたはAES-CBCの暗号文を復号します。元の鍵とIVをBase64または16進数で入力し、UTF-8の文章を復元します。',
		encoding: 'エンコード形式',
		mode: 'アルゴリズム',
		key: '鍵',
		iv: '初期化ベクトル（IV）',
		plain: '平文',
		cipher: '暗号文',
		result: '復号したテキスト',
		generate: '生成',
		encrypt: '暗号化',
		decrypt: '復号',
		advertisement: '広告',
		encryptGuide:
			'形式とモードを選んで鍵とIVを生成します。文章を入力して暗号化し、復号に必要な鍵とIVを保管してください。',
		encryptWarning:
			'同じ鍵を使う場合も、暗号化のたびに新しいIVを使用してください。練習には例文を使い、鍵は秘密にしてください。',
		decryptGuide:
			'暗号化したときと同じモードと形式を選び、元の鍵、IV、暗号文を貼り付けて復号します。',
		decryptWarning:
			'AES-GCMでは暗号文の末尾に認証タグを含めてください。復号できない場合は元のデータを確認してください。',
		error:
			'形式、鍵、IV、入力値を確認してください。モードが元のデータと一致している必要があります。',
		formatError: '変換前にBase64または16進数の形式を確認してください。'
	},
	zh: {
		encryptTitle: 'AES 文本加密',
		decryptTitle: 'AES 文本解密',
		encryptDescription:
			'在浏览器中使用 AES-GCM 或 AES-CBC 加密 UTF-8 文本。生成密钥和 IV，以 Base64 或十六进制查看密文。',
		decryptDescription:
			'在浏览器中解密 AES-GCM 或 AES-CBC 密文。以 Base64 或十六进制输入原始密钥和 IV，还原 UTF-8 文本。',
		encoding: '编码格式',
		mode: '算法',
		key: '密钥',
		iv: '初始化向量（IV）',
		plain: '明文',
		cipher: '密文',
		result: '解密后的文本',
		generate: '生成',
		encrypt: '加密',
		decrypt: '解密',
		advertisement: '广告',
		encryptGuide: '选择格式和模式，生成密钥和 IV，然后输入文本并加密。请保存密钥和 IV，以便解密。',
		encryptWarning: '使用同一密钥时，每次加密都要使用新的 IV。练习时请使用示例文本，切勿泄露密钥。',
		decryptGuide: '选择与加密时相同的模式和格式，粘贴原始密钥、IV 和密文，然后解密。',
		decryptWarning: '使用 AES-GCM 时，请在密文末尾保留认证标签。解密失败时请核对原始数据。',
		error: '请检查编码、密钥、IV 和输入内容。所选模式必须与原始数据一致。',
		formatError: '转换前请检查 Base64 或十六进制格式。'
	},
	es: {
		encryptTitle: 'Cifrado de texto con AES',
		decryptTitle: 'Descifrado de texto con AES',
		encryptDescription:
			'Cifra texto UTF-8 en el navegador con AES-GCM o AES-CBC. Genera una clave y un IV y obtén el texto cifrado en Base64 o hexadecimal.',
		decryptDescription:
			'Descifra texto AES-GCM o AES-CBC en el navegador. Introduce la clave y el IV originales en Base64 o hexadecimal para recuperar el texto UTF-8.',
		encoding: 'Formato de codificación',
		mode: 'Algoritmo',
		key: 'Clave',
		iv: 'Vector de inicialización (IV)',
		plain: 'Texto original',
		cipher: 'Texto cifrado',
		result: 'Texto descifrado',
		generate: 'Generar',
		encrypt: 'Cifrar',
		decrypt: 'Descifrar',
		advertisement: 'Publicidad',
		encryptGuide:
			'Elige el formato y el modo, genera una clave y un IV, escribe el mensaje y cífralo. Guarda la clave y el IV para descifrarlo.',
		encryptWarning:
			'Usa un IV nuevo cada vez que cifres con la misma clave. Practica con texto de ejemplo y mantén la clave en secreto.',
		decryptGuide:
			'Elige el modo y el formato utilizados al cifrar. Pega la clave y el IV originales junto con el texto cifrado y pulsa Descifrar.',
		decryptWarning:
			'Con AES-GCM, conserva la etiqueta de autenticación al final del texto cifrado. Si falla el descifrado, revisa los datos originales.',
		error:
			'Comprueba la codificación, la clave, el IV y el texto. El modo debe coincidir con el original.',
		formatError: 'Comprueba el formato Base64 o hexadecimal antes de convertir.'
	},
	fr: {
		encryptTitle: 'Chiffrement de texte AES',
		decryptTitle: 'Déchiffrement de texte AES',
		encryptDescription:
			'Chiffrez du texte UTF-8 dans votre navigateur avec AES-GCM ou AES-CBC. Générez une clé et un IV et obtenez le texte chiffré en Base64 ou en hexadécimal.',
		decryptDescription:
			'Déchiffrez un texte AES-GCM ou AES-CBC dans votre navigateur. Saisissez la clé et l’IV d’origine en Base64 ou en hexadécimal pour récupérer le texte UTF-8.',
		encoding: 'Format d’encodage',
		mode: 'Algorithme',
		key: 'Clé',
		iv: 'Vecteur d’initialisation (IV)',
		plain: 'Texte en clair',
		cipher: 'Texte chiffré',
		result: 'Texte déchiffré',
		generate: 'Générer',
		encrypt: 'Chiffrer',
		decrypt: 'Déchiffrer',
		advertisement: 'Publicité',
		encryptGuide:
			'Choisissez le format et le mode, générez une clé et un IV, puis saisissez votre texte et chiffrez-le. Conservez la clé et l’IV pour le déchiffrement.',
		encryptWarning:
			'Utilisez un nouvel IV à chaque chiffrement avec la même clé. Essayez avec un exemple et gardez la clé secrète.',
		decryptGuide:
			'Choisissez le même mode et le même format que lors du chiffrement. Collez la clé et l’IV d’origine ainsi que le texte chiffré, puis déchiffrez-le.',
		decryptWarning:
			'Avec AES-GCM, conservez le code d’authentification à la fin du texte chiffré. En cas d’échec, vérifiez les données d’origine.',
		error:
			'Vérifiez l’encodage, la clé, l’IV et le texte. Le mode doit correspondre à celui d’origine.',
		formatError: 'Vérifiez le format Base64 ou hexadécimal avant la conversion.'
	},
	pt: {
		encryptTitle: 'Criptografia de texto com AES',
		decryptTitle: 'Descriptografia de texto com AES',
		encryptDescription:
			'Criptografe texto UTF-8 no navegador com AES-GCM ou AES-CBC. Gere uma chave e um IV e veja o texto criptografado em Base64 ou hexadecimal.',
		decryptDescription:
			'Descriptografe texto AES-GCM ou AES-CBC no navegador. Insira a chave e o IV originais em Base64 ou hexadecimal para recuperar o texto UTF-8.',
		encoding: 'Formato de codificação',
		mode: 'Algoritmo',
		key: 'Chave',
		iv: 'Vetor de inicialização (IV)',
		plain: 'Texto original',
		cipher: 'Texto criptografado',
		result: 'Texto descriptografado',
		generate: 'Gerar',
		encrypt: 'Criptografar',
		decrypt: 'Descriptografar',
		advertisement: 'Publicidade',
		encryptGuide:
			'Escolha o formato e o modo, gere uma chave e um IV, digite a mensagem e criptografe-a. Guarde a chave e o IV para descriptografar.',
		encryptWarning:
			'Use um novo IV sempre que criptografar com a mesma chave. Pratique com um exemplo e mantenha a chave em segredo.',
		decryptGuide:
			'Escolha o mesmo modo e formato usados na criptografia. Cole a chave, o IV e o texto criptografado e clique em Descriptografar.',
		decryptWarning:
			'Com AES-GCM, mantenha a etiqueta de autenticação no fim do texto criptografado. Se houver falha, confira os dados originais.',
		error: 'Confira a codificação, a chave, o IV e o texto. O modo deve corresponder ao original.',
		formatError: 'Confira o formato Base64 ou hexadecimal antes da conversão.'
	},
	ru: {
		encryptTitle: 'Шифрование текста AES',
		decryptTitle: 'Расшифровка текста AES',
		encryptDescription:
			'Зашифруйте текст UTF-8 с помощью AES-GCM или AES-CBC в браузере. Создайте ключ и IV и получите шифротекст в Base64 или шестнадцатеричном формате.',
		decryptDescription:
			'Расшифруйте текст AES-GCM или AES-CBC в браузере. Введите исходный ключ и IV в Base64 или шестнадцатеричном формате, чтобы восстановить текст UTF-8.',
		encoding: 'Формат кодирования',
		mode: 'Алгоритм',
		key: 'Ключ',
		iv: 'Вектор инициализации (IV)',
		plain: 'Исходный текст',
		cipher: 'Шифротекст',
		result: 'Расшифрованный текст',
		generate: 'Создать',
		encrypt: 'Зашифровать',
		decrypt: 'Расшифровать',
		advertisement: 'Реклама',
		encryptGuide:
			'Выберите формат и режим, создайте ключ и IV, введите сообщение и зашифруйте его. Сохраните ключ и IV для расшифровки.',
		encryptWarning:
			'При каждом шифровании с тем же ключом используйте новый IV. Для пробы возьмите пример текста и держите ключ в секрете.',
		decryptGuide:
			'Выберите режим и формат, использованные при шифровании. Вставьте исходные ключ, IV и шифротекст и нажмите «Расшифровать».',
		decryptWarning:
			'Для AES-GCM оставьте тег аутентификации в конце шифротекста. При ошибке проверьте исходные данные.',
		error: 'Проверьте кодировку, ключ, IV и текст. Режим должен совпадать с исходным.',
		formatError: 'Перед преобразованием проверьте формат Base64 или шестнадцатеричную запись.'
	},
	de: {
		encryptTitle: 'AES-Textverschlüsselung',
		decryptTitle: 'AES-Textentschlüsselung',
		encryptDescription:
			'Verschlüsseln Sie UTF-8-Text im Browser mit AES-GCM oder AES-CBC. Erzeugen Sie Schlüssel und IV und erhalten Sie den Geheimtext in Base64 oder Hex.',
		decryptDescription:
			'Entschlüsseln Sie AES-GCM- oder AES-CBC-Geheimtext im Browser. Geben Sie den ursprünglichen Schlüssel und IV in Base64 oder Hex ein, um den UTF-8-Text zu lesen.',
		encoding: 'Kodierung',
		mode: 'Algorithmus',
		key: 'Schlüssel',
		iv: 'Initialisierungsvektor (IV)',
		plain: 'Klartext',
		cipher: 'Geheimtext',
		result: 'Entschlüsselter Text',
		generate: 'Erzeugen',
		encrypt: 'Verschlüsseln',
		decrypt: 'Entschlüsseln',
		advertisement: 'Anzeige',
		encryptGuide:
			'Wählen Sie Format und Modus, erzeugen Sie Schlüssel und IV und verschlüsseln Sie Ihren Text. Bewahren Sie Schlüssel und IV zum Entschlüsseln auf.',
		encryptWarning:
			'Verwenden Sie bei gleichem Schlüssel für jede Verschlüsselung einen neuen IV. Üben Sie mit Beispieltext und halten Sie den Schlüssel geheim.',
		decryptGuide:
			'Wählen Sie denselben Modus und dasselbe Format wie bei der Verschlüsselung. Fügen Sie Schlüssel, IV und Geheimtext ein und klicken Sie auf Entschlüsseln.',
		decryptWarning:
			'Belassen Sie bei AES-GCM das Authentifizierungs-Tag am Ende des Geheimtexts. Prüfen Sie bei Fehlern die ursprünglichen Daten.',
		error:
			'Prüfen Sie Kodierung, Schlüssel, IV und Eingabe. Der Modus muss mit dem ursprünglichen Modus übereinstimmen.',
		formatError: 'Prüfen Sie vor der Umwandlung das Base64- oder Hex-Format.'
	},
	it: {
		encryptTitle: 'Cifratura di testo AES',
		decryptTitle: 'Decifratura di testo AES',
		encryptDescription:
			'Cifra testo UTF-8 nel browser con AES-GCM o AES-CBC. Genera una chiave e un IV e ottieni il testo cifrato in Base64 o esadecimale.',
		decryptDescription:
			'Decifra testo AES-GCM o AES-CBC nel browser. Inserisci la chiave e l’IV originali in Base64 o esadecimale per recuperare il testo UTF-8.',
		encoding: 'Formato di codifica',
		mode: 'Algoritmo',
		key: 'Chiave',
		iv: 'Vettore di inizializzazione (IV)',
		plain: 'Testo in chiaro',
		cipher: 'Testo cifrato',
		result: 'Testo decifrato',
		generate: 'Genera',
		encrypt: 'Cifra',
		decrypt: 'Decifra',
		advertisement: 'Pubblicità',
		encryptGuide:
			'Scegli il formato e la modalità, genera una chiave e un IV, poi inserisci il messaggio e cifralo. Conserva la chiave e l’IV per decifrarlo.',
		encryptWarning:
			'Usa un IV nuovo ogni volta che cifri con la stessa chiave. Fai pratica con un esempio e tieni segreta la chiave.',
		decryptGuide:
			'Seleziona la modalità e il formato usati per la cifratura. Incolla la chiave, l’IV e il testo cifrato e seleziona Decifra.',
		decryptWarning:
			'Con AES-GCM, mantieni il tag di autenticazione alla fine del testo cifrato. In caso di errore, controlla i dati originali.',
		error:
			'Verifica la codifica, la chiave, l’IV e il testo. La modalità deve corrispondere a quella originale.',
		formatError: 'Verifica il formato Base64 o esadecimale prima della conversione.'
	},
	hi: {
		encryptTitle: 'AES से टेक्स्ट एन्क्रिप्ट करें',
		decryptTitle: 'AES से टेक्स्ट डिक्रिप्ट करें',
		encryptDescription:
			'ब्राउज़र में AES-GCM या AES-CBC से UTF-8 टेक्स्ट एन्क्रिप्ट करें। कुंजी और IV बनाएँ और एन्क्रिप्ट किया गया टेक्स्ट Base64 या हेक्स में पाएँ।',
		decryptDescription:
			'ब्राउज़र में AES-GCM या AES-CBC से एन्क्रिप्ट किया गया टेक्स्ट डिक्रिप्ट करें। मूल UTF-8 टेक्स्ट पाने के लिए कुंजी और IV को Base64 या हेक्स में डालें।',
		encoding: 'एन्कोडिंग का फ़ॉर्मैट',
		mode: 'एल्गोरिदम',
		key: 'कुंजी',
		iv: 'इनिशियलाइज़ेशन वेक्टर (IV)',
		plain: 'मूल टेक्स्ट',
		cipher: 'एन्क्रिप्ट किया गया टेक्स्ट',
		result: 'डिक्रिप्ट किया गया टेक्स्ट',
		generate: 'बनाएँ',
		encrypt: 'एन्क्रिप्ट करें',
		decrypt: 'डिक्रिप्ट करें',
		advertisement: 'विज्ञापन',
		encryptGuide:
			'फ़ॉर्मैट और मोड चुनें, कुंजी और IV बनाएँ, फिर संदेश लिखकर एन्क्रिप्ट करें। डिक्रिप्ट करने के लिए कुंजी और IV संभालकर रखें।',
		encryptWarning:
			'एक ही कुंजी से हर बार एन्क्रिप्ट करते समय नया IV इस्तेमाल करें। अभ्यास के लिए उदाहरण लें और कुंजी गुप्त रखें।',
		decryptGuide:
			'एन्क्रिप्ट करते समय इस्तेमाल किए गए मोड और फ़ॉर्मैट चुनें। मूल कुंजी, IV और एन्क्रिप्ट किया गया टेक्स्ट पेस्ट करके डिक्रिप्ट करें।',
		decryptWarning:
			'AES-GCM में एन्क्रिप्ट किए गए टेक्स्ट के अंत में प्रमाणीकरण टैग रखें। डिक्रिप्ट न होने पर मूल डेटा जाँचें।',
		error: 'एन्कोडिंग, कुंजी, IV और टेक्स्ट जाँचें। चुना गया मोड मूल मोड से मेल खाना चाहिए।',
		formatError: 'बदलने से पहले Base64 या हेक्स फ़ॉर्मैट जाँचें।'
	},
	id: {
		encryptTitle: 'Enkripsi teks AES',
		decryptTitle: 'Dekripsi teks AES',
		encryptDescription:
			'Enkripsi teks UTF-8 di browser dengan AES-GCM atau AES-CBC. Buat kunci dan IV lalu dapatkan teks terenkripsi dalam Base64 atau heksadesimal.',
		decryptDescription:
			'Dekripsi teks AES-GCM atau AES-CBC di browser. Masukkan kunci dan IV asli dalam Base64 atau heksadesimal untuk memulihkan teks UTF-8.',
		encoding: 'Format pengodean',
		mode: 'Algoritma',
		key: 'Kunci',
		iv: 'Vektor inisialisasi (IV)',
		plain: 'Teks asli',
		cipher: 'Teks terenkripsi',
		result: 'Teks hasil dekripsi',
		generate: 'Buat',
		encrypt: 'Enkripsi',
		decrypt: 'Dekripsi',
		advertisement: 'Iklan',
		encryptGuide:
			'Pilih format dan mode, buat kunci dan IV, lalu masukkan pesan dan enkripsi. Simpan kunci dan IV untuk dekripsi.',
		encryptWarning:
			'Gunakan IV baru setiap kali mengenkripsi dengan kunci yang sama. Berlatihlah dengan teks contoh dan rahasiakan kunci Anda.',
		decryptGuide:
			'Pilih mode dan format yang digunakan saat enkripsi. Tempel kunci, IV asli, dan teks terenkripsi lalu pilih Dekripsi.',
		decryptWarning:
			'Untuk AES-GCM, sertakan tag autentikasi di akhir teks terenkripsi. Periksa data asli jika dekripsi gagal.',
		error: 'Periksa pengodean, kunci, IV, dan teks. Mode yang dipilih harus sama dengan mode awal.',
		formatError: 'Periksa format Base64 atau heksadesimal sebelum konversi.'
	},
	tr: {
		encryptTitle: 'AES metin şifreleme',
		decryptTitle: 'AES şifre çözme',
		encryptDescription:
			'Tarayıcınızda UTF-8 metni AES-GCM veya AES-CBC ile şifreleyin. Anahtar ve IV oluşturup şifreli metni Base64 veya onaltılık biçimde alın.',
		decryptDescription:
			'Tarayıcınızda AES-GCM veya AES-CBC ile şifrelenmiş metni çözün. UTF-8 metni almak için özgün anahtarı ve IV değerini Base64 veya onaltılık biçimde girin.',
		encoding: 'Kodlama biçimi',
		mode: 'Algoritma',
		key: 'Anahtar',
		iv: 'Başlatma vektörü (IV)',
		plain: 'Düz metin',
		cipher: 'Şifreli metin',
		result: 'Şifresi çözülmüş metin',
		generate: 'Oluştur',
		encrypt: 'Şifrele',
		decrypt: 'Şifreyi çöz',
		advertisement: 'Reklam',
		encryptGuide:
			'Biçimi ve modu seçin, anahtar ve IV oluşturun. Mesajı girip şifreleyin. Şifreyi çözmek için anahtarı ve IV değerini saklayın.',
		encryptWarning:
			'Aynı anahtarla her şifrelemede yeni bir IV kullanın. Deneme için örnek metin kullanın ve anahtarı gizli tutun.',
		decryptGuide:
			'Şifrelemede kullanılan modu ve biçimi seçin. Özgün anahtarı, IV değerini ve şifreli metni yapıştırıp şifreyi çözün.',
		decryptWarning:
			'AES-GCM için kimlik doğrulama etiketini şifreli metnin sonunda bırakın. Şifre çözülemezse özgün verileri kontrol edin.',
		error:
			'Kodlamayı, anahtarı, IV değerini ve metni kontrol edin. Mod ilk kullanılanla aynı olmalıdır.',
		formatError: 'Dönüştürmeden önce Base64 veya onaltılık biçimi kontrol edin.'
	},
	vi: {
		encryptTitle: 'Mã hóa văn bản AES',
		decryptTitle: 'Giải mã văn bản AES',
		encryptDescription:
			'Mã hóa văn bản UTF-8 bằng AES-GCM hoặc AES-CBC trong trình duyệt. Tạo khóa và IV rồi nhận bản mã ở dạng Base64 hoặc hệ thập lục phân.',
		decryptDescription:
			'Giải mã văn bản AES-GCM hoặc AES-CBC trong trình duyệt. Nhập khóa và IV gốc ở dạng Base64 hoặc hệ thập lục phân để khôi phục văn bản UTF-8.',
		encoding: 'Định dạng mã hóa',
		mode: 'Thuật toán',
		key: 'Khóa',
		iv: 'Vectơ khởi tạo (IV)',
		plain: 'Bản rõ',
		cipher: 'Bản mã',
		result: 'Văn bản đã giải mã',
		generate: 'Tạo',
		encrypt: 'Mã hóa',
		decrypt: 'Giải mã',
		advertisement: 'Quảng cáo',
		encryptGuide:
			'Chọn định dạng và chế độ, tạo khóa và IV, sau đó nhập nội dung và mã hóa. Giữ lại khóa và IV để giải mã.',
		encryptWarning:
			'Mỗi lần mã hóa bằng cùng một khóa, hãy dùng IV mới. Hãy thử với văn bản mẫu và giữ bí mật khóa.',
		decryptGuide:
			'Chọn đúng chế độ và định dạng đã dùng khi mã hóa. Dán khóa, IV gốc và bản mã rồi chọn Giải mã.',
		decryptWarning:
			'Với AES-GCM, hãy giữ thẻ xác thực ở cuối bản mã. Nếu giải mã không thành công, hãy kiểm tra dữ liệu gốc.',
		error: 'Kiểm tra định dạng, khóa, IV và nội dung. Chế độ phải khớp với chế độ ban đầu.',
		formatError: 'Kiểm tra định dạng Base64 hoặc hệ thập lục phân trước khi chuyển đổi.'
	},
	pl: {
		encryptTitle: 'Szyfrowanie tekstu AES',
		decryptTitle: 'Odszyfrowywanie tekstu AES',
		encryptDescription:
			'Zaszyfruj tekst UTF-8 w przeglądarce za pomocą AES-GCM lub AES-CBC. Wygeneruj klucz i IV, aby uzyskać szyfrogram w formacie Base64 lub szesnastkowym.',
		decryptDescription:
			'Odszyfruj tekst AES-GCM lub AES-CBC w przeglądarce. Wprowadź oryginalny klucz i IV w formacie Base64 lub szesnastkowym, aby odzyskać tekst UTF-8.',
		encoding: 'Format kodowania',
		mode: 'Algorytm',
		key: 'Klucz',
		iv: 'Wektor inicjujący (IV)',
		plain: 'Tekst jawny',
		cipher: 'Szyfrogram',
		result: 'Odszyfrowany tekst',
		generate: 'Generuj',
		encrypt: 'Zaszyfruj',
		decrypt: 'Odszyfruj',
		advertisement: 'Reklama',
		encryptGuide:
			'Wybierz format i tryb, wygeneruj klucz i IV, a następnie wpisz wiadomość i ją zaszyfruj. Zachowaj klucz i IV do odszyfrowania.',
		encryptWarning:
			'Przy każdym szyfrowaniu tym samym kluczem używaj nowego IV. Ćwicz na przykładowym tekście i zachowaj klucz w tajemnicy.',
		decryptGuide:
			'Wybierz tryb i format użyte do szyfrowania. Wklej oryginalny klucz, IV i szyfrogram, a następnie wybierz Odszyfruj.',
		decryptWarning:
			'W przypadku AES-GCM pozostaw znacznik uwierzytelniania na końcu szyfrogramu. Jeśli odszyfrowanie się nie powiedzie, sprawdź dane źródłowe.',
		error: 'Sprawdź kodowanie, klucz, IV i tekst. Tryb musi być taki sam jak przy szyfrowaniu.',
		formatError: 'Przed konwersją sprawdź format Base64 lub zapis szesnastkowy.'
	},
	ar: {
		encryptTitle: 'تشفير النص باستخدام AES',
		decryptTitle: 'فك تشفير النص باستخدام AES',
		encryptDescription:
			'شفّر نص UTF-8 في متصفحك باستخدام AES-GCM أو AES-CBC. أنشئ مفتاحًا ومتجه تهيئة IV واحصل على النص المشفّر بتنسيق Base64 أو النظام الست عشري.',
		decryptDescription:
			'فك تشفير نص AES-GCM أو AES-CBC في متصفحك. أدخل المفتاح ومتجه التهيئة IV الأصليين بتنسيق Base64 أو النظام الست عشري لاستعادة نص UTF-8.',
		encoding: 'تنسيق الترميز',
		mode: 'الخوارزمية',
		key: 'المفتاح',
		iv: 'متجه التهيئة (IV)',
		plain: 'النص الأصلي',
		cipher: 'النص المشفّر',
		result: 'النص بعد فك التشفير',
		generate: 'إنشاء',
		encrypt: 'تشفير',
		decrypt: 'فك التشفير',
		advertisement: 'إعلان',
		encryptGuide:
			'اختر التنسيق والوضع، وأنشئ مفتاحًا ومتجه تهيئة IV، ثم أدخل الرسالة وشفّرها. احتفظ بالمفتاح ومتجه التهيئة لفك التشفير.',
		encryptWarning:
			'استخدم متجه تهيئة IV جديدًا في كل مرة تشفّر فيها بالمفتاح نفسه. تدرّب بنص تجريبي وحافظ على سرية المفتاح.',
		decryptGuide:
			'اختر الوضع والتنسيق المستخدمين في التشفير. الصق المفتاح ومتجه التهيئة IV الأصليين والنص المشفّر ثم اختر فك التشفير.',
		decryptWarning:
			'عند استخدام AES-GCM، احتفظ بوسم المصادقة في نهاية النص المشفّر. إذا تعذّر فك التشفير، فتحقق من البيانات الأصلية.',
		error: 'تحقق من الترميز والمفتاح ومتجه التهيئة IV والنص. يجب أن يتطابق الوضع مع الوضع الأصلي.',
		formatError: 'تحقق من تنسيق Base64 أو النظام الست عشري قبل التحويل.'
	}
};
