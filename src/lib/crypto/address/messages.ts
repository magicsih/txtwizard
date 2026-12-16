import type { Language } from '../../i18n/ui';
type Messages = {
	btcGuide: string;
	ethGuide: string;
	pointGuide: string;
	address: string;
	point: string;
	warning: string;
	bad: string;
	badKey: string;
	valid: string;
	verified: string;
	uniform: string;
	keyHash: string;
	scriptHash: string;
	outputKey: string;
	account: string;
	unknown: string;
	threat: string;
	quantum: string;
	limits: string;
	sources: string;
};

export const messages: Record<Language, Messages> = {
	en: {
		btcGuide:
			'Enter one Bitcoin mainnet address starting with 1, 3 or bc1. The prefix alone is not enough to identify the output.',
		ethGuide:
			'Enter 0x followed by 40 hexadecimal digits. Ethereum addresses do not identify a network.',
		pointGuide:
			'Use a public key starting with 02, 03 or 04. Its encoding changes the Bitcoin P2PKH address but leaves the Ethereum address unchanged.',
		address: 'Public address',
		point: 'Public key',
		warning:
			'Use public data only. Never enter a private key or recovery phrase. Never send funds to example addresses.',
		bad: 'Check the address format, network and checksum.',
		badKey: 'Enter a valid SEC1 point on secp256k1 in hexadecimal.',
		valid: 'Address format and checksum verified.',
		verified: 'Mixed case matches EIP-55.',
		uniform: 'No mixed-case checksum to verify. Compare the full address before use.',
		keyHash: 'The address contains a public key hash. Spending can reveal the public key.',
		scriptHash:
			'The address contains a script hash. Spending can reveal the script and any keys in it.',
		outputKey: 'The Taproot output key is visible. It may differ from the internal key.',
		account:
			'The address alone shows neither the account type nor a public key. A sender’s key can be recovered from a signed transaction.',
		unknown: 'Unrecognized witness program. Key exposure is unknown.',
		threat:
			'A sufficiently powerful quantum computer could threaten secp256k1 signatures when a public key is known.',
		quantum:
			'An address cannot establish quantum resistance. A hidden key may already be public elsewhere.',
		limits:
			'This local check cannot confirm ownership, transaction history or the safety of funds.',
		sources: 'References'
	},
	ko: {
		btcGuide:
			'1, 3 또는 bc1로 시작하는 비트코인 메인넷 주소 하나를 입력하세요. 접두사만으로는 출력 유형을 확정할 수 없습니다.',
		ethGuide:
			'0x 뒤에 16진수 40자리를 입력하세요. 이더리움 주소만으로는 네트워크를 알 수 없습니다.',
		pointGuide:
			'02, 03 또는 04로 시작하는 공개 키를 입력하세요. 같은 키의 압축 여부에 따라 비트코인 P2PKH 주소는 달라지고 이더리움 주소는 같습니다.',
		address: '공개 주소',
		point: '공개 키',
		warning:
			'공개 정보만 사용하세요. 개인 키나 복구 문구를 입력하지 마세요. 예시 주소로 자금을 보내지 마세요.',
		bad: '주소 형식과 네트워크, 체크섬을 확인하세요.',
		badKey: '유효한 secp256k1 곡선 위의 점을 SEC1 형식의 16진수로 입력하세요.',
		valid: '주소 형식과 체크섬이 일치합니다.',
		verified: '대소문자 조합이 EIP-55와 일치합니다.',
		uniform:
			'대소문자가 섞여 있지 않아 체크섬을 검증할 수 없습니다. 사용 전 주소 전체를 대조하세요.',
		keyHash:
			'주소에는 공개 키의 해시가 들어 있습니다. 자금을 사용할 때 공개 키가 드러날 수 있습니다.',
		scriptHash:
			'주소에는 스크립트 해시가 들어 있습니다. 자금을 사용할 때 스크립트와 그 안의 키가 드러날 수 있습니다.',
		outputKey: 'Taproot 출력 키가 보입니다. 내부 키와 다를 수 있습니다.',
		account:
			'주소만으로는 계정 유형이나 공개 키를 알 수 없습니다. 서명된 거래에서 보낸 사람의 공개 키를 복원할 수 있습니다.',
		unknown: '판별할 수 없는 위트니스 프로그램입니다. 키 노출 여부를 알 수 없습니다.',
		threat:
			'공개 키가 알려진 경우 충분히 강력한 양자 컴퓨터가 secp256k1 서명의 안전성을 위협할 수 있습니다.',
		quantum:
			'주소만으로 양자내성을 확인할 수 없습니다. 주소에 없는 키도 다른 곳에 공개됐을 수 있습니다.',
		limits: '로컬 검사로는 소유권, 거래 이력이나 자산의 안전을 확인할 수 없습니다.',
		sources: '참고 자료'
	},
	ja: {
		btcGuide:
			'1、3、bc1 で始まるビットコインのメインネットアドレスを1つ入力します。先頭だけで出力の種類は決まりません。',
		ethGuide:
			'0x に続けて16進数を40桁入力します。イーサリアムアドレスだけではネットワークを判別できません。',
		pointGuide:
			'02、03、04 で始まる公開鍵を入力します。圧縮の有無でビットコインの P2PKH アドレスは変わりますが、イーサリアムアドレスは同じです。',
		address: '公開アドレス',
		point: '公開鍵',
		warning:
			'公開情報のみを使ってください。秘密鍵や復元フレーズは入力しないでください。 例のアドレスには送金しないでください。',
		bad: 'アドレスの形式、ネットワーク、チェックサムを確認してください。',
		badKey: 'secp256k1 上の有効な点を SEC1 形式の16進数で入力してください。',
		valid: 'アドレス形式とチェックサムを確認しました。',
		verified: '大小文字の組み合わせは EIP-55 と一致します。',
		uniform: '大小文字が混在していないため検証できません。使用前にアドレス全体を照合してください。',
		keyHash:
			'アドレスには公開鍵のハッシュが含まれます。支出時に公開鍵が明らかになる場合があります。',
		scriptHash:
			'アドレスにはスクリプトのハッシュが含まれます。支出時にスクリプトとその中の鍵が公開される場合があります。',
		outputKey: 'Taproot の出力鍵が見えます。内部鍵とは異なる場合があります。',
		account:
			'アドレスだけではアカウントの種類や公開鍵はわかりません。署名済み取引から送信者の公開鍵を復元できます。',
		unknown: '未対応のウィットネスプログラムです。鍵の公開状況は不明です。',
		threat:
			'公開鍵が既知の場合、十分に強力な量子コンピューターは secp256k1 署名を脅かす可能性があります。',
		quantum:
			'アドレスだけでは耐量子性を確認できません。ここにない鍵も他で公開済みの可能性があります。',
		limits: 'ローカル検査では所有者、取引履歴、資産の安全性は確認できません。',
		sources: '参考資料'
	},
	zh: {
		btcGuide: '输入一个以 1、3 或 bc1 开头的比特币主网地址。仅凭前缀无法确定输出类型。',
		ethGuide: '输入 0x 和随后的 40 位十六进制数字。仅凭以太坊地址无法确定网络。',
		pointGuide:
			'输入以 02、03 或 04 开头的公钥。压缩与否会改变比特币 P2PKH 地址，但以太坊地址不变。',
		address: '公开地址',
		point: '公钥',
		warning: '仅使用公开信息。切勿输入私钥或助记词。 请勿向示例地址转账。',
		bad: '请检查地址格式、网络和校验和。',
		badKey: '请输入 secp256k1 曲线上有效点的 SEC1 十六进制编码。',
		valid: '地址格式和校验和验证通过。',
		verified: '大小写组合符合 EIP-55。',
		uniform: '没有混合大小写可供验证。使用前请核对完整地址。',
		keyHash: '地址包含公钥哈希。花费这笔资金时可能会披露公钥。',
		scriptHash: '地址包含脚本哈希。花费这笔资金时可能会披露脚本及其中的密钥。',
		outputKey: 'Taproot 输出公钥可见，可能与内部公钥不同。',
		account: '仅凭地址无法判断账户类型或获知公钥。可通过已签名的交易恢复发送方的公钥。',
		unknown: '无法识别此见证程序，密钥披露情况未知。',
		threat: '如果公钥已知，性能足够强的量子计算机可能威胁 secp256k1 签名的安全。',
		quantum: '仅凭地址无法确定抗量子能力。未显示的公钥可能已在其他地方公开。',
		limits: '本地检查无法确认所有权、交易历史或资金安全。',
		sources: '参考资料'
	},
	es: {
		btcGuide:
			'Introduce una dirección de la red principal de Bitcoin que empiece por 1, 3 o bc1. El prefijo no basta para identificar la salida.',
		ethGuide:
			'Introduce 0x seguido de 40 dígitos hexadecimales. La dirección Ethereum no identifica la red.',
		pointGuide:
			'Usa una clave pública que empiece por 02, 03 o 04. Comprimirla cambia la dirección P2PKH de Bitcoin, pero no la de Ethereum.',
		address: 'Dirección pública',
		point: 'Clave pública',
		warning:
			'Usa solo datos públicos. Nunca introduzcas claves privadas ni frases de recuperación. No envíes fondos a las direcciones de ejemplo.',
		bad: 'Revisa el formato, la red y la suma de control de la dirección.',
		badKey: 'Introduce un punto válido de secp256k1 en formato SEC1 hexadecimal.',
		valid: 'Formato y suma de control verificados.',
		verified: 'Las mayúsculas y minúsculas coinciden con EIP-55.',
		uniform:
			'Sin combinación de mayúsculas y minúsculas que verificar. Compara la dirección completa antes de usarla.',
		keyHash:
			'La dirección contiene el hash de una clave pública. Al gastar se puede revelar la clave.',
		scriptHash:
			'La dirección contiene el hash de un script. Al gastar se pueden revelar el script y sus claves.',
		outputKey: 'La clave de salida Taproot es visible. Puede diferir de la clave interna.',
		account:
			'La dirección no revela el tipo de cuenta ni la clave pública. Una transacción firmada permite recuperar la clave pública del remitente.',
		unknown: 'Programa de testigo desconocido. No se puede determinar la exposición de la clave.',
		threat:
			'Si se conoce la clave pública, un ordenador cuántico suficientemente potente podría poner en riesgo las firmas secp256k1.',
		quantum:
			'Una dirección no demuestra resistencia cuántica. La clave podría ser pública en otro lugar.',
		limits:
			'Esta comprobación local no confirma la titularidad, el historial ni la seguridad de los fondos.',
		sources: 'Referencias'
	},
	fr: {
		btcGuide:
			'Saisissez une adresse du réseau principal Bitcoin commençant par 1, 3 ou bc1. Le préfixe ne suffit pas à identifier la sortie.',
		ethGuide:
			'Saisissez 0x suivi de 40 chiffres hexadécimaux. L’adresse Ethereum ne précise pas le réseau.',
		pointGuide:
			'Saisissez une clé publique commençant par 02, 03 ou 04. Sa compression modifie l’adresse Bitcoin P2PKH et laisse l’adresse Ethereum inchangée.',
		address: 'Adresse publique',
		point: 'Clé publique',
		warning:
			'Utilisez uniquement des données publiques. Ne saisissez jamais de clé privée ni de phrase de récupération. N’envoyez pas de fonds aux adresses d’exemple.',
		bad: 'Vérifiez le format de l’adresse, le réseau et la somme de contrôle.',
		badKey: 'Saisissez un point valide de secp256k1 au format SEC1 hexadécimal.',
		valid: 'Format et somme de contrôle vérifiés.',
		verified: 'La casse mixte correspond à EIP-55.',
		uniform: 'Pas de casse mixte à vérifier. Comparez toute l’adresse avant utilisation.',
		keyHash: 'L’adresse contient le hachage d’une clé publique. Une dépense peut révéler la clé.',
		scriptHash:
			'L’adresse contient le hachage d’un script. Une dépense peut révéler le script et ses clés.',
		outputKey: 'La clé de sortie Taproot est visible. Elle peut différer de la clé interne.',
		account:
			'L’adresse ne révèle ni le type de compte ni la clé publique. Une transaction signée permet de retrouver la clé publique de l’expéditeur.',
		unknown: 'Programme témoin non reconnu. L’exposition de la clé reste inconnue.',
		threat:
			'Si la clé publique est connue, un ordinateur quantique assez puissant pourrait menacer les signatures secp256k1.',
		quantum:
			'Une adresse ne prouve pas la résistance quantique. La clé peut déjà être publique ailleurs.',
		limits:
			'Ce contrôle local ne confirme ni le propriétaire, ni l’historique, ni la sécurité des fonds.',
		sources: 'Références'
	},
	pt: {
		btcGuide:
			'Digite um endereço da rede principal do Bitcoin iniciado por 1, 3 ou bc1. O prefixo não basta para identificar a saída.',
		ethGuide:
			'Digite 0x seguido de 40 dígitos hexadecimais. O endereço Ethereum não identifica a rede.',
		pointGuide:
			'Use uma chave pública iniciada por 02, 03 ou 04. A compressão muda o endereço P2PKH do Bitcoin, mas mantém o endereço Ethereum.',
		address: 'Endereço público',
		point: 'Chave pública',
		warning:
			'Use apenas dados públicos. Nunca digite uma chave privada ou frase de recuperação. Não envie fundos para os endereços de exemplo.',
		bad: 'Confira o formato, a rede e a soma de verificação do endereço.',
		badKey: 'Digite um ponto válido de secp256k1 em formato SEC1 hexadecimal.',
		valid: 'Formato e soma de verificação confirmados.',
		verified: 'A combinação de maiúsculas e minúsculas segue o EIP-55.',
		uniform:
			'Não há combinação de maiúsculas e minúsculas para verificar. Compare o endereço completo antes de usar.',
		keyHash: 'O endereço contém o hash da chave pública. Um gasto pode revelar a chave.',
		scriptHash:
			'O endereço contém o hash de um script. Um gasto pode revelar o script e suas chaves.',
		outputKey: 'A chave de saída Taproot está visível. Ela pode ser diferente da chave interna.',
		account:
			'O endereço não revela o tipo da conta nem a chave pública. Uma transação assinada permite recuperar a chave pública do remetente.',
		unknown: 'Programa de testemunha desconhecido. Não é possível determinar a exposição da chave.',
		threat:
			'Com a chave pública conhecida, um computador quântico suficientemente potente poderia comprometer assinaturas secp256k1.',
		quantum:
			'Um endereço não comprova resistência quântica. A chave pode já estar pública em outro lugar.',
		limits:
			'Esta verificação local não confirma a titularidade, o histórico ou a segurança dos fundos.',
		sources: 'Referências'
	},
	ru: {
		btcGuide:
			'Введите один адрес основной сети Bitcoin, начинающийся с 1, 3 или bc1. Одного префикса недостаточно для определения типа выхода.',
		ethGuide: 'Введите 0x и 40 шестнадцатеричных цифр. По адресу Ethereum нельзя определить сеть.',
		pointGuide:
			'Введите открытый ключ с префиксом 02, 03 или 04. Сжатие меняет адрес Bitcoin P2PKH, а адрес Ethereum остаётся прежним.',
		address: 'Публичный адрес',
		point: 'Открытый ключ',
		warning:
			'Используйте только общедоступные данные. Не вводите приватный ключ или фразу восстановления. Не отправляйте средства на адреса из примеров.',
		bad: 'Проверьте формат адреса, сеть и контрольную сумму.',
		badKey: 'Введите допустимую точку secp256k1 в шестнадцатеричном формате SEC1.',
		valid: 'Формат и контрольная сумма проверены.',
		verified: 'Смешанный регистр соответствует EIP-55.',
		uniform: 'Нет смешанного регистра для проверки. Сверьте весь адрес перед использованием.',
		keyHash: 'Адрес содержит хеш открытого ключа. Расходование средств может раскрыть ключ.',
		scriptHash:
			'Адрес содержит хеш скрипта. Расходование средств может раскрыть скрипт и его ключи.',
		outputKey: 'Выходной ключ Taproot виден. Он может отличаться от внутреннего ключа.',
		account:
			'Адрес не показывает тип учётной записи и открытый ключ. По подписанной транзакции можно восстановить открытый ключ отправителя.',
		unknown: 'Неизвестная программа свидетеля. Нельзя определить, раскрыт ли ключ.',
		threat:
			'Если открытый ключ известен, достаточно мощный квантовый компьютер может создать угрозу для подписей secp256k1.',
		quantum:
			'Адрес не доказывает квантовую устойчивость. Ключ уже мог быть опубликован в другом месте.',
		limits:
			'Локальная проверка не подтверждает право владения, историю транзакций или безопасность средств.',
		sources: 'Источники'
	},
	de: {
		btcGuide:
			'Geben Sie eine Bitcoin-Hauptnetzadresse mit 1, 3 oder bc1 am Anfang ein. Das Präfix allein bestimmt den Ausgabetyp nicht.',
		ethGuide:
			'Geben Sie 0x und danach 40 Hexadezimalziffern ein. Die Ethereum-Adresse kennzeichnet kein bestimmtes Netzwerk.',
		pointGuide:
			'Verwenden Sie einen öffentlichen Schlüssel mit dem Präfix 02, 03 oder 04. Die Komprimierung ändert die Bitcoin-P2PKH-Adresse. Die Ethereum-Adresse bleibt gleich.',
		address: 'Öffentliche Adresse',
		point: 'Öffentlicher Schlüssel',
		warning:
			'Nur öffentliche Daten verwenden. Niemals private Schlüssel oder Wiederherstellungsphrasen eingeben. Senden Sie kein Geld an Beispieladressen.',
		bad: 'Prüfen Sie Adressformat, Netzwerk und Prüfsumme.',
		badKey: 'Geben Sie einen gültigen secp256k1-Punkt im hexadezimalen SEC1-Format ein.',
		valid: 'Adressformat und Prüfsumme geprüft.',
		verified: 'Groß- und Kleinschreibung stimmen mit EIP-55 überein.',
		uniform:
			'Keine gemischte Schreibweise zum Prüfen. Vergleichen Sie vor Gebrauch die gesamte Adresse.',
		keyHash:
			'Die Adresse enthält den Hash des öffentlichen Schlüssels. Eine Ausgabe kann den Schlüssel offenlegen.',
		scriptHash:
			'Die Adresse enthält einen Skript-Hash. Eine Ausgabe kann das Skript und seine Schlüssel offenlegen.',
		outputKey:
			'Der Taproot-Ausgabeschlüssel ist sichtbar. Er kann vom internen Schlüssel abweichen.',
		account:
			'Die Adresse zeigt weder Kontotyp noch öffentlichen Schlüssel. Aus einer signierten Transaktion lässt sich der öffentliche Schlüssel des Absenders ermitteln.',
		unknown: 'Unbekanntes Witness-Programm. Die Offenlegung des Schlüssels ist unklar.',
		threat:
			'Bei bekanntem öffentlichem Schlüssel könnte ein ausreichend leistungsfähiger Quantencomputer secp256k1-Signaturen gefährden.',
		quantum:
			'Eine Adresse belegt keine Quantenresistenz. Der Schlüssel kann bereits anderswo öffentlich sein.',
		limits:
			'Diese lokale Prüfung bestätigt weder Eigentum noch Transaktionsverlauf oder Sicherheit des Guthabens.',
		sources: 'Quellen'
	},
	it: {
		btcGuide:
			'Inserisci un indirizzo della rete principale Bitcoin che inizi con 1, 3 o bc1. Il prefisso non basta per identificare il tipo di output.',
		ethGuide:
			'Inserisci 0x seguito da 40 cifre esadecimali. L’indirizzo Ethereum non identifica la rete.',
		pointGuide:
			'Usa una chiave pubblica che inizi con 02, 03 o 04. La compressione modifica l’indirizzo Bitcoin P2PKH e lascia invariato quello Ethereum.',
		address: 'Indirizzo pubblico',
		point: 'Chiave pubblica',
		warning:
			'Usa solo dati pubblici. Non inserire mai una chiave privata o una frase di recupero. Non inviare fondi agli indirizzi di esempio.',
		bad: 'Controlla formato, rete e somma di controllo dell’indirizzo.',
		badKey: 'Inserisci un punto valido di secp256k1 in formato SEC1 esadecimale.',
		valid: 'Formato e somma di controllo verificati.',
		verified: 'Maiuscole e minuscole corrispondono a EIP-55.',
		uniform:
			'Nessuna combinazione di maiuscole e minuscole da verificare. Confronta l’intero indirizzo prima dell’uso.',
		keyHash: 'L’indirizzo contiene l’hash della chiave pubblica. Una spesa può rivelare la chiave.',
		scriptHash:
			'L’indirizzo contiene l’hash di uno script. Una spesa può rivelare lo script e le sue chiavi.',
		outputKey: 'La chiave di output Taproot è visibile. Può essere diversa dalla chiave interna.',
		account:
			'L’indirizzo non rivela il tipo di conto né la chiave pubblica. Da una transazione firmata si può ricavare la chiave pubblica del mittente.',
		unknown: 'Programma witness sconosciuto. Esposizione della chiave non determinabile.',
		threat:
			'Se la chiave pubblica è nota, un computer quantistico abbastanza potente potrebbe compromettere le firme secp256k1.',
		quantum:
			'Un indirizzo non dimostra resistenza quantistica. La chiave potrebbe già essere pubblica altrove.',
		limits:
			'Questa verifica locale non conferma titolarità, cronologia delle transazioni o sicurezza dei fondi.',
		sources: 'Fonti'
	},
	hi: {
		btcGuide:
			'1, 3 या bc1 से शुरू होने वाला बिटकॉइन मेननेट पता डालें। केवल शुरुआत से आउटपुट का प्रकार तय नहीं होता।',
		ethGuide: '0x के बाद 40 हेक्साडेसिमल अंक डालें। एथेरियम पते से नेटवर्क का पता नहीं चलता।',
		pointGuide:
			'02, 03 या 04 से शुरू होने वाली पब्लिक की डालें। इसे संपीड़ित करने पर बिटकॉइन P2PKH पता बदलता है और एथेरियम पता वही रहता है।',
		address: 'सार्वजनिक पता',
		point: 'पब्लिक की',
		warning:
			'केवल सार्वजनिक जानकारी डालें। प्राइवेट की या रिकवरी फ़्रेज़ कभी न डालें। उदाहरण वाले पतों पर धन न भेजें।',
		bad: 'पते का फ़ॉर्मैट, नेटवर्क और चेकसम जाँचें।',
		badKey: 'secp256k1 का मान्य बिंदु हेक्साडेसिमल SEC1 फ़ॉर्मैट में डालें।',
		valid: 'पते का फ़ॉर्मैट और चेकसम सही हैं।',
		verified: 'बड़े और छोटे अक्षरों का संयोजन EIP-55 से मेल खाता है।',
		uniform:
			'जाँचने के लिए बड़े और छोटे अक्षरों का मिश्रण नहीं है। इस्तेमाल से पहले पूरा पता मिलाएँ।',
		keyHash: 'पते में पब्लिक की का हैश है। खर्च करते समय पब्लिक की सामने आ सकती है।',
		scriptHash:
			'पते में स्क्रिप्ट का हैश है। खर्च करते समय स्क्रिप्ट और उसकी कुंजियाँ सामने आ सकती हैं।',
		outputKey: 'Taproot की आउटपुट कुंजी दिख रही है। यह आंतरिक कुंजी से अलग हो सकती है।',
		account:
			'सिर्फ़ पते से खाते का प्रकार या पब्लिक की पता नहीं चलती। हस्ताक्षरित लेनदेन से भेजने वाले की पब्लिक की निकाली जा सकती है।',
		unknown: 'विटनेस प्रोग्राम की पहचान नहीं हुई। कुंजी उजागर हुई है या नहीं, यह अज्ञात है।',
		threat:
			'पब्लिक की का पता होने पर पर्याप्त शक्तिशाली क्वांटम कंप्यूटर secp256k1 हस्ताक्षरों के लिए जोखिम बन सकता है।',
		quantum:
			'पते से क्वांटम हमलों से सुरक्षा की पुष्टि नहीं होती। कुंजी पहले से कहीं और सार्वजनिक हो सकती है।',
		limits: 'इस स्थानीय जाँच से मालिक, लेनदेन के इतिहास या धन की सुरक्षा की पुष्टि नहीं होती।',
		sources: 'स्रोत'
	},
	id: {
		btcGuide:
			'Masukkan satu alamat jaringan utama Bitcoin yang diawali 1, 3, atau bc1. Awalan saja tidak menentukan jenis keluaran.',
		ethGuide:
			'Masukkan 0x diikuti 40 digit heksadesimal. Alamat Ethereum tidak menunjukkan jaringan yang digunakan.',
		pointGuide:
			'Gunakan kunci publik berawalan 02, 03, atau 04. Kompresi mengubah alamat P2PKH Bitcoin, sedangkan alamat Ethereum tetap sama.',
		address: 'Alamat publik',
		point: 'Kunci publik',
		warning:
			'Gunakan data publik saja. Jangan masukkan kunci privat atau frasa pemulihan. Jangan kirim dana ke alamat contoh.',
		bad: 'Periksa format alamat, jaringan, dan checksum.',
		badKey: 'Masukkan titik secp256k1 yang valid dalam format SEC1 heksadesimal.',
		valid: 'Format alamat dan checksum terverifikasi.',
		verified: 'Huruf besar dan kecil sesuai dengan EIP-55.',
		uniform:
			'Tidak ada kombinasi huruf besar dan kecil untuk diverifikasi. Bandingkan seluruh alamat sebelum digunakan.',
		keyHash: 'Alamat berisi hash kunci publik. Pengeluaran dana dapat mengungkap kuncinya.',
		scriptHash:
			'Alamat berisi hash skrip. Pengeluaran dana dapat mengungkap skrip dan kunci di dalamnya.',
		outputKey: 'Kunci keluaran Taproot terlihat. Kunci ini bisa berbeda dari kunci internal.',
		account:
			'Alamat saja tidak menunjukkan jenis akun atau kunci publik. Kunci publik pengirim dapat diperoleh dari transaksi bertanda tangan.',
		unknown: 'Program witness tidak dikenali. Keterpaparan kunci belum diketahui.',
		threat:
			'Jika kunci publik diketahui, komputer kuantum yang cukup kuat dapat mengancam keamanan tanda tangan secp256k1.',
		quantum:
			'Alamat tidak membuktikan ketahanan kuantum. Kunci mungkin sudah dipublikasikan di tempat lain.',
		limits:
			'Pemeriksaan lokal ini tidak memastikan kepemilikan, riwayat transaksi, atau keamanan dana.',
		sources: 'Referensi'
	},
	tr: {
		btcGuide:
			'1, 3 veya bc1 ile başlayan bir Bitcoin ana ağ adresi girin. Ön ek tek başına çıktı türünü belirlemez.',
		ethGuide: '0x ve ardından 40 onaltılık basamak girin. Ethereum adresi ağı belirtmez.',
		pointGuide:
			'02, 03 veya 04 ile başlayan bir açık anahtar girin. Sıkıştırma Bitcoin P2PKH adresini değiştirir, Ethereum adresi aynı kalır.',
		address: 'Açık adres',
		point: 'Açık anahtar',
		warning:
			'Yalnızca herkese açık veriler kullanın. Özel anahtar veya kurtarma ifadesi girmeyin. Örnek adreslere para göndermeyin.',
		bad: 'Adres biçimini, ağı ve sağlama toplamını kontrol edin.',
		badKey: 'Geçerli bir secp256k1 noktasını onaltılık SEC1 biçiminde girin.',
		valid: 'Adres biçimi ve sağlama toplamı doğrulandı.',
		verified: 'Büyük ve küçük harfler EIP-55 ile uyumlu.',
		uniform:
			'Doğrulanacak büyük ve küçük harf karışımı yok. Kullanmadan önce adresin tamamını karşılaştırın.',
		keyHash: 'Adres, açık anahtarın özetini içerir. Harcama sırasında anahtar açığa çıkabilir.',
		scriptHash:
			'Adres, betiğin özetini içerir. Harcama sırasında betik ve içindeki anahtarlar açığa çıkabilir.',
		outputKey: 'Taproot çıktı anahtarı görünür. İç anahtardan farklı olabilir.',
		account:
			'Adres tek başına hesap türünü veya açık anahtarı göstermez. Gönderenin açık anahtarı imzalı işlemden elde edilebilir.',
		unknown: 'Tanık programı tanınmıyor. Anahtarın açığa çıkıp çıkmadığı bilinmiyor.',
		threat:
			'Açık anahtar biliniyorsa yeterince güçlü bir kuantum bilgisayarı secp256k1 imzalarını tehdit edebilir.',
		quantum: 'Adres, kuantum direncini kanıtlamaz. Anahtar başka yerde yayınlanmış olabilir.',
		limits: 'Bu yerel kontrol sahipliği, işlem geçmişini veya fonların güvenliğini doğrulamaz.',
		sources: 'Kaynaklar'
	},
	vi: {
		btcGuide:
			'Nhập một địa chỉ mạng chính Bitcoin bắt đầu bằng 1, 3 hoặc bc1. Chỉ tiền tố chưa đủ để xác định loại đầu ra.',
		ethGuide:
			'Nhập 0x rồi đến 40 chữ số thập lục phân. Địa chỉ Ethereum không cho biết mạng được dùng.',
		pointGuide:
			'Nhập khóa công khai bắt đầu bằng 02, 03 hoặc 04. Việc nén khóa thay đổi địa chỉ Bitcoin P2PKH nhưng giữ nguyên địa chỉ Ethereum.',
		address: 'Địa chỉ công khai',
		point: 'Khóa công khai',
		warning:
			'Chỉ dùng dữ liệu công khai. Không nhập khóa riêng hay cụm từ khôi phục. Không gửi tiền đến địa chỉ ví dụ.',
		bad: 'Kiểm tra định dạng địa chỉ, mạng và mã kiểm tra.',
		badKey: 'Nhập điểm secp256k1 hợp lệ ở dạng SEC1 thập lục phân.',
		valid: 'Đã xác minh định dạng địa chỉ và mã kiểm tra.',
		verified: 'Chữ hoa và chữ thường khớp với EIP-55.',
		uniform:
			'Không có kết hợp chữ hoa và chữ thường để xác minh. Hãy đối chiếu toàn bộ địa chỉ trước khi dùng.',
		keyHash: 'Địa chỉ chứa giá trị băm của khóa công khai. Giao dịch chi tiêu có thể làm lộ khóa.',
		scriptHash:
			'Địa chỉ chứa giá trị băm của tập lệnh. Giao dịch chi tiêu có thể tiết lộ tập lệnh và các khóa trong đó.',
		outputKey: 'Khóa đầu ra Taproot hiển thị công khai. Khóa này có thể khác khóa nội bộ.',
		account:
			'Chỉ dựa vào địa chỉ thì không biết loại tài khoản hay khóa công khai. Có thể khôi phục khóa công khai của người gửi từ giao dịch đã ký.',
		unknown: 'Chưa nhận dạng được chương trình witness. Chưa rõ khóa đã bị lộ hay chưa.',
		threat: 'Khi đã biết khóa công khai, máy tính lượng tử đủ mạnh có thể đe dọa chữ ký secp256k1.',
		quantum:
			'Địa chỉ không chứng minh khả năng kháng lượng tử. Khóa có thể đã công khai ở nơi khác.',
		limits:
			'Kiểm tra cục bộ không xác nhận quyền sở hữu, lịch sử giao dịch hay độ an toàn của tài sản.',
		sources: 'Tài liệu tham khảo'
	},
	pl: {
		btcGuide:
			'Wpisz adres sieci głównej Bitcoin zaczynający się od 1, 3 lub bc1. Sam prefiks nie wystarczy do ustalenia typu wyjścia.',
		ethGuide: 'Wpisz 0x i 40 cyfr szesnastkowych. Adres Ethereum nie określa sieci.',
		pointGuide:
			'Wpisz klucz publiczny zaczynający się od 02, 03 lub 04. Kompresja zmienia adres Bitcoin P2PKH, a adres Ethereum pozostaje bez zmian.',
		address: 'Adres publiczny',
		point: 'Klucz publiczny',
		warning:
			'Używaj tylko danych publicznych. Nigdy nie wpisuj klucza prywatnego ani frazy odzyskiwania. Nie wysyłaj środków na przykładowe adresy.',
		bad: 'Sprawdź format adresu, sieć i sumę kontrolną.',
		badKey: 'Podaj prawidłowy punkt secp256k1 w formacie szesnastkowym SEC1.',
		valid: 'Format adresu i suma kontrolna są prawidłowe.',
		verified: 'Wielkość liter jest zgodna z EIP-55.',
		uniform:
			'Brak połączenia małych i wielkich liter do weryfikacji. Przed użyciem porównaj cały adres.',
		keyHash: 'Adres zawiera skrót klucza publicznego. Wydanie środków może ujawnić klucz.',
		scriptHash:
			'Adres zawiera skrót skryptu. Wydanie środków może ujawnić skrypt i zawarte w nim klucze.',
		outputKey: 'Klucz wyjściowy Taproot jest widoczny. Może różnić się od klucza wewnętrznego.',
		account:
			'Sam adres nie ujawnia typu konta ani klucza publicznego. Klucz publiczny nadawcy można odzyskać z podpisanej transakcji.',
		unknown: 'Nieznany program świadka. Nie wiadomo, czy klucz został ujawniony.',
		threat:
			'Gdy klucz publiczny jest znany, odpowiednio mocny komputer kwantowy mógłby zagrozić podpisom secp256k1.',
		quantum:
			'Adres nie potwierdza odporności kwantowej. Klucz mógł już zostać ujawniony gdzie indziej.',
		limits:
			'Lokalna kontrola nie potwierdza własności, historii transakcji ani bezpieczeństwa środków.',
		sources: 'Źródła'
	},
	ar: {
		btcGuide:
			'أدخل عنوانًا واحدًا لشبكة بيتكوين الرئيسية يبدأ بالرمز 1 أو 3 أو bc1. لا تكفي البادئة وحدها لتحديد نوع المخرج.',
		ethGuide: 'أدخل 0x متبوعًا بأربعين خانة ست عشرية. لا يحدد عنوان إيثريوم الشبكة.',
		pointGuide:
			'استخدم مفتاحًا عامًا يبدأ بالرمز 02 أو 03 أو 04. يغيّر ضغط المفتاح عنوان بيتكوين P2PKH ويبقى عنوان إيثريوم كما هو.',
		address: 'العنوان العام',
		point: 'المفتاح العام',
		warning:
			'استخدم البيانات العامة فقط. لا تُدخل مفتاحًا خاصًا أو عبارة استرداد. لا ترسل أموالًا إلى عناوين الأمثلة.',
		bad: 'تحقق من تنسيق العنوان والشبكة ومجموع التحقق.',
		badKey: 'أدخل نقطة صالحة على منحنى secp256k1 بصيغة SEC1 الست عشرية.',
		valid: 'تم التحقق من تنسيق العنوان ومجموع التحقق.',
		verified: 'يتوافق مزيج الأحرف الكبيرة والصغيرة مع EIP-55.',
		uniform:
			'لا يوجد مزيج من الأحرف الكبيرة والصغيرة للتحقق منه. قارن العنوان بالكامل قبل الاستخدام.',
		keyHash: 'يحتوي العنوان على تجزئة المفتاح العام. قد يظهر المفتاح عند الإنفاق.',
		scriptHash: 'يحتوي العنوان على تجزئة البرنامج النصي. قد يظهر البرنامج ومفاتيحه عند الإنفاق.',
		outputKey: 'مفتاح مخرج Taproot ظاهر وقد يختلف عن المفتاح الداخلي.',
		account:
			'لا يكشف العنوان وحده نوع الحساب أو المفتاح العام. يمكن استعادة المفتاح العام للمرسل من معاملة موقّعة.',
		unknown: 'برنامج الشاهد غير معروف. لا يمكن تحديد ما إذا كان المفتاح قد ظهر.',
		threat: 'عند معرفة المفتاح العام، قد يهدد حاسوب كمّي قوي بما يكفي أمان توقيعات secp256k1.',
		quantum: 'لا يثبت العنوان مقاومة الهجمات الكمّية. قد يكون المفتاح منشورًا في مكان آخر.',
		limits: 'لا يؤكد الفحص المحلي الملكية أو سجل المعاملات أو سلامة الأموال.',
		sources: 'المراجع'
	}
};
