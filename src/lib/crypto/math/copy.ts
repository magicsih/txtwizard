import type { Language } from '$lib/i18n/ui';
type Id =
	| 'btc-satoshi'
	| 'eth-units'
	| 'bitcoin-fee'
	| 'ethereum-gas'
	| 'profit'
	| 'dca'
	| 'staking'
	| 'mining';
export type Labels = Record<
	| 'amount'
	| 'unit'
	| 'vsize'
	| 'rate'
	| 'price'
	| 'gas'
	| 'gasPrice'
	| 'buy'
	| 'sell'
	| 'buyFee'
	| 'sellFee'
	| 'each'
	| 'prices'
	| 'perFee'
	| 'annual'
	| 'days'
	| 'cut'
	| 'daily'
	| 'power'
	| 'kwh'
	| 'fixed'
	| 'fee'
	| 'net'
	| 'returnRate'
	| 'cost'
	| 'average'
	| 'reward'
	| 'worth'
	| 'dailyNet'
	| 'revenue'
	| 'electricity'
	| 'estimate'
	| 'invalid'
	| 'manual',
	string
>;
export const copy: Record<Language, Labels & Record<Id, string>> = {
	en: {
		amount: 'Coin quantity',
		unit: 'Input unit',
		vsize: 'Virtual size',
		rate: 'Fee rate',
		price: 'Price per coin',
		gas: 'Gas used',
		gasPrice: 'Effective gas price',
		buy: 'Buy price per coin',
		sell: 'Sell price per coin',
		buyFee: 'Buy fee',
		sellFee: 'Sell fee',
		each: 'Purchase amount before fees',
		prices: 'Purchase prices, one per line (1–50)',
		perFee: 'Fee per purchase',
		annual: 'Annual rate',
		days: 'Days',
		cut: 'Reward commission',
		daily: 'Coins mined daily',
		power: 'Power draw',
		kwh: 'Electricity rate',
		fixed: 'Other daily costs',
		fee: 'Fee',
		net: 'Profit or loss',
		returnRate: 'Return',
		cost: 'Total cost',
		average: 'Average cost per coin',
		reward: 'Net reward in coins',
		worth: 'Reward value',
		dailyNet: 'Daily profit or loss',
		revenue: 'Daily revenue',
		electricity: 'Daily electricity cost',
		estimate:
			'Estimates use your inputs only. No live prices or taxes. USD results are rounded to 8 decimals.',
		invalid:
			'Check each amount, unit and decimal precision. Use whole counts, positive purchase prices and a commission of 0–100%.',
		manual:
			'Enter a nonnegative decimal without grouping. The smallest unit must be a whole number.',
		'btc-satoshi': 'Convert bitcoin and satoshis exactly, with up to eight decimal places for BTC.',
		'eth-units':
			'Convert ETH, Gwei and Wei without rounding. Use up to 18 decimal places for ETH or 9 for Gwei.',
		'bitcoin-fee':
			'Estimate Bitcoin fees from virtual size and your fee rate. Fractions round up to the next satoshi.',
		'ethereum-gas':
			'Estimate Ethereum gas fees from gas used and the effective price per gas, including the tip.',
		profit: 'Calculate your gain or loss after subtracting both fixed trading fees in USD.',
		dca: 'Compare equal purchases at regular intervals. The cost includes each fee. The current valuation excludes selling fees.',
		staking:
			'Estimate simple staking rewards over a 365-day year after commission, without compounding or penalties.',
		mining:
			'Estimate daily mining income after electricity and other costs, assuming constant power for 24 hours.'
	},
	ko: {
		amount: '코인 수량',
		unit: '입력 단위',
		vsize: '가상 크기',
		rate: '수수료율',
		price: '코인당 가격',
		gas: '사용한 가스량',
		gasPrice: '가스당 실제 가격',
		buy: '코인당 매수가',
		sell: '코인당 매도가',
		buyFee: '매수 수수료',
		sellFee: '매도 수수료',
		each: '수수료를 제외한 회당 매수액',
		prices: '회차별 매수가, 한 줄에 하나씩 1~50개',
		perFee: '회당 매수 수수료',
		annual: '연간 보상률',
		days: '일수',
		cut: '보상 수수료율',
		daily: '하루 채굴량',
		power: '소비 전력',
		kwh: '전기 요금 단가',
		fixed: '하루 기타 비용',
		fee: '수수료',
		net: '손익',
		returnRate: '수익률',
		cost: '총비용',
		average: '코인당 평균 원가',
		reward: '수수료 차감 후 보상 수량',
		worth: '보상 가치',
		dailyNet: '일일 손익',
		revenue: '일일 매출',
		electricity: '하루 전기 요금',
		estimate:
			'입력한 값으로 추정합니다. 실시간 시세와 세금은 반영하지 않으며 달러 금액은 소수점 아래 8자리까지 반올림합니다.',
		invalid:
			'금액과 단위, 소수 자릿수를 확인하세요. 횟수는 정수, 매수가는 양수, 보상 수수료율은 0~100%로 입력하세요.',
		manual: '자릿수 구분 없이 0 이상의 수를 입력하세요. 최소 단위는 정수여야 합니다.',
		'btc-satoshi':
			'비트코인과 사토시를 정확히 변환합니다. BTC는 소수점 아래 8자리까지 입력할 수 있습니다.',
		'eth-units':
			'ETH, Gwei, Wei를 반올림 없이 변환합니다. ETH는 소수점 아래 18자리, Gwei는 9자리까지 입력하세요.',
		'bitcoin-fee':
			'가상 크기와 수수료율로 비트코인 수수료를 계산합니다. 1사토시 미만의 끝수는 올림합니다.',
		'ethereum-gas': '사용한 가스량과 팁을 포함한 실제 가스 단가로 이더리움 수수료를 추정합니다.',
		profit: '매수와 매도에 각각 지불한 정액 수수료를 달러로 차감해 손익을 계산합니다.',
		dca: '같은 금액으로 정기 매수한 코인의 평균 원가를 계산합니다. 매수 수수료를 포함하고 현재 평가액에서 매도 수수료는 빼지 않습니다.',
		staking:
			'1년을 365일로 보고 수수료를 차감한 단리 스테이킹 보상을 추정합니다. 복리와 벌금은 제외합니다.',
		mining:
			'24시간 일정한 전력으로 채굴한다고 가정해 전기 요금과 기타 비용을 뺀 하루 손익을 계산합니다.'
	},
	ja: {
		amount: 'コイン数量',
		unit: '入力単位',
		vsize: '仮想サイズ',
		rate: '手数料率',
		price: 'コイン単価',
		gas: 'ガス使用量',
		gasPrice: '実効ガス単価',
		buy: '購入単価',
		sell: '売却単価',
		buyFee: '購入手数料',
		sellFee: '売却手数料',
		each: '手数料を除く毎回の購入額',
		prices: '購入単価を1行に1つずつ（1〜50件）',
		perFee: '毎回の購入手数料',
		annual: '年率',
		days: '日数',
		cut: '報酬手数料率',
		daily: '1日の採掘量',
		power: '消費電力',
		kwh: '電気料金の単価',
		fixed: '1日のその他の費用',
		fee: '手数料',
		net: '損益',
		returnRate: '収益率',
		cost: '総費用',
		average: '平均取得単価',
		reward: '手数料控除後の報酬数量',
		worth: '報酬の価値',
		dailyNet: '1日の損益',
		revenue: '1日の売上',
		electricity: '1日の電気代',
		estimate:
			'入力値による試算です。リアルタイム価格と税金は反映せず、米ドルは小数第8位までに丸めます。',
		invalid:
			'金額、単位、小数桁数を確認してください。回数は整数、購入単価は正の数、報酬手数料率は0〜100%で入力します。',
		manual: '桁区切りなしで0以上の数を入力します。最小単位は整数にしてください。',
		'btc-satoshi': 'ビットコインとサトシを正確に換算します。BTCは小数第8位まで入力できます。',
		'eth-units':
			'ETH、Gwei、Weiを丸めずに換算します。ETHは小数第18位、Gweiは第9位まで入力できます。',
		'bitcoin-fee':
			'仮想サイズと手数料率からビットコイン手数料を計算し、1サトシ未満を切り上げます。',
		'ethereum-gas': 'ガス使用量とチップ込みの実効ガス単価からイーサリアム手数料を試算します。',
		profit: '購入と売却の固定手数料を米ドルで差し引いた損益を計算します。',
		dca: '定額積立の平均取得単価に購入手数料を含めます。現在の評価額から売却手数料は引きません。',
		staking:
			'1年を365日とし、複利とペナルティを除いて手数料控除後のステーキング報酬を単利で試算します。',
		mining: '24時間一定の電力を使うと仮定し、電気代とその他の費用を引いた採掘の損益を計算します。'
	},
	zh: {
		amount: '代币数量',
		unit: '输入单位',
		vsize: '虚拟大小',
		rate: '费率',
		price: '代币单价',
		gas: '已用燃料量',
		gasPrice: '实际燃料单价',
		buy: '买入单价',
		sell: '卖出单价',
		buyFee: '买入手续费',
		sellFee: '卖出手续费',
		each: '每次买入金额（不含手续费）',
		prices: '买入单价，每行一个（1–50 个）',
		perFee: '每次买入手续费',
		annual: '年化率',
		days: '天数',
		cut: '奖励佣金率',
		daily: '每日挖矿产量',
		power: '功率',
		kwh: '电价',
		fixed: '每日其他成本',
		fee: '手续费',
		net: '盈亏',
		returnRate: '收益率',
		cost: '总成本',
		average: '平均持仓单价',
		reward: '扣除佣金后的奖励数量',
		worth: '奖励价值',
		dailyNet: '每日盈亏',
		revenue: '每日收入',
		electricity: '每日电费',
		estimate: '仅按输入值估算，不包含实时行情或税费。美元结果四舍五入至小数点后 8 位。',
		invalid: '请检查金额、单位和小数位数。次数应为整数，买入价必须大于零，佣金率应为 0–100%。',
		manual: '请输入不带千位分隔符的非负数，最小单位必须是整数。',
		'btc-satoshi': '精确换算比特币和聪，BTC 最多可输入 8 位小数。',
		'eth-units': '精确换算 ETH、Gwei 和 Wei，不进行舍入。ETH 最多支持 18 位小数，Gwei 最多 9 位。',
		'bitcoin-fee': '根据虚拟大小和费率估算比特币手续费，不足 1 聪的部分向上取整。',
		'ethereum-gas': '根据实际使用的燃料量和包含小费的实际燃料单价估算以太坊手续费。',
		profit: '计算扣除买入和卖出两笔固定美元手续费后的盈亏。',
		dca: '估算定期定额买入的平均成本。计入每次买入手续费，当前估值不扣除卖出手续费。',
		staking: '按每年 365 天以单利估算扣除佣金后的质押奖励，不计复利或罚金。',
		mining: '假设全天 24 小时功率恒定，估算扣除电费及其他成本后的每日挖矿盈亏。'
	},
	es: {
		amount: 'Cantidad de monedas',
		unit: 'Unidad de entrada',
		vsize: 'Tamaño virtual',
		rate: 'Tarifa',
		price: 'Precio por moneda',
		gas: 'Gas usado',
		gasPrice: 'Precio efectivo del gas',
		buy: 'Precio de compra por moneda',
		sell: 'Precio de venta por moneda',
		buyFee: 'Comisión de compra',
		sellFee: 'Comisión de venta',
		each: 'Compra periódica sin comisión',
		prices: 'Precios de compra, uno por línea (1–50)',
		perFee: 'Comisión por compra',
		annual: 'Tasa anual',
		days: 'Días',
		cut: 'Comisión sobre recompensas',
		daily: 'Monedas minadas al día',
		power: 'Potencia',
		kwh: 'Tarifa eléctrica',
		fixed: 'Otros costes diarios',
		fee: 'Comisión',
		net: 'Ganancia o pérdida',
		returnRate: 'Rentabilidad',
		cost: 'Coste total',
		average: 'Coste medio por moneda',
		reward: 'Recompensa neta en monedas',
		worth: 'Valor de la recompensa',
		dailyNet: 'Resultado diario',
		revenue: 'Ingresos diarios',
		electricity: 'Coste eléctrico diario',
		estimate:
			'Estimación con tus datos, sin cotizaciones en tiempo real ni impuestos. Los importes en USD se redondean a 8 decimales.',
		invalid:
			'Revisa importes, unidades y decimales. Usa recuentos enteros, precios de compra positivos y una comisión del 0 al 100 %.',
		manual: 'Usa números no negativos sin separador de miles. La unidad menor debe ser entera.',
		'btc-satoshi': 'Convierte bitcoins y satoshis con precisión. BTC admite hasta 8 decimales.',
		'eth-units': 'Convierte ETH, Gwei y Wei sin redondear. ETH admite 18 decimales y Gwei, 9.',
		'bitcoin-fee':
			'Estima la comisión de Bitcoin según el tamaño virtual y la tarifa. Se redondea hacia arriba a satoshis enteros.',
		'ethereum-gas':
			'Calcula la comisión de Ethereum con el gas usado y el precio efectivo, incluida la propina.',
		profit:
			'Calcula ganancias o pérdidas tras descontar las comisiones fijas de compra y venta en USD.',
		dca: 'Calcula el coste medio de compras periódicas iguales. Incluye las comisiones de compra y excluye las de venta.',
		staking:
			'Estima recompensas de staking con interés simple y 365 días al año. Descuenta la comisión sin capitalización ni penalizaciones.',
		mining:
			'Calcula el resultado diario de minería descontando electricidad y otros costes a potencia constante durante 24 horas.'
	},
	fr: {
		amount: 'Quantité de jetons',
		unit: 'Unité saisie',
		vsize: 'Taille virtuelle',
		rate: 'Tarif',
		price: 'Prix unitaire',
		gas: 'Gaz consommé',
		gasPrice: 'Prix effectif du gaz',
		buy: 'Prix d’achat unitaire',
		sell: 'Prix de vente unitaire',
		buyFee: 'Frais d’achat',
		sellFee: 'Frais de vente',
		each: 'Montant périodique hors frais',
		prices: 'Prix d’achat, un par ligne (1 à 50)',
		perFee: 'Frais par achat',
		annual: 'Taux annuel',
		days: 'Jours',
		cut: 'Commission sur les récompenses',
		daily: 'Jetons minés par jour',
		power: 'Puissance',
		kwh: 'Tarif électrique',
		fixed: 'Autres coûts quotidiens',
		fee: 'Frais',
		net: 'Gain ou perte',
		returnRate: 'Rendement',
		cost: 'Coût total',
		average: 'Coût moyen par jeton',
		reward: 'Récompense nette en jetons',
		worth: 'Valeur de la récompense',
		dailyNet: 'Résultat quotidien',
		revenue: 'Recettes quotidiennes',
		electricity: 'Coût électrique quotidien',
		estimate:
			'Estimation basée sur vos données, hors cours en direct et impôts. Montants en USD arrondis à 8 décimales.',
		invalid:
			'Vérifiez les montants, les unités et les décimales. Utilisez des nombres entiers pour les quantités dénombrables, des prix d’achat positifs et une commission de 0 à 100 %.',
		manual:
			'Saisissez un nombre positif ou nul sans séparateur de milliers. La plus petite unité doit être entière.',
		'btc-satoshi':
			'Convertissez précisément les bitcoins en satoshis et inversement avec 8 décimales au maximum pour le BTC.',
		'eth-units':
			'Convertissez ETH, Gwei et Wei sans arrondi. Utilisez au maximum 18 décimales en ETH et 9 en Gwei.',
		'bitcoin-fee':
			'Estimez les frais Bitcoin selon la taille virtuelle et le tarif. Les fractions sont arrondies au satoshi supérieur.',
		'ethereum-gas':
			'Estimez les frais Ethereum selon le gaz consommé et le prix effectif, pourboire inclus.',
		profit:
			'Calculez le gain ou la perte après déduction des frais fixes d’achat et de vente en USD.',
		dca: 'Calculez le coût moyen des achats réguliers à montant fixe, frais d’achat inclus et frais de vente exclus.',
		staking:
			'Estimez les récompenses de staking sur 365 jours par an, après commission, sans capitalisation ni pénalités.',
		mining:
			'Estimez le résultat minier après électricité et autres coûts, à puissance constante pendant 24 heures.'
	},
	pt: {
		amount: 'Quantidade de moedas',
		unit: 'Unidade de entrada',
		vsize: 'Tamanho virtual',
		rate: 'Taxa por vB',
		price: 'Preço por moeda',
		gas: 'Gás usado',
		gasPrice: 'Preço efetivo do gás',
		buy: 'Preço unitário de compra',
		sell: 'Preço unitário de venda',
		buyFee: 'Taxa de compra',
		sellFee: 'Taxa de venda',
		each: 'Compra periódica sem taxas',
		prices: 'Preços de compra, um por linha (1–50)',
		perFee: 'Taxa por compra',
		annual: 'Taxa anual',
		days: 'Dias',
		cut: 'Comissão sobre recompensas',
		daily: 'Moedas mineradas por dia',
		power: 'Potência',
		kwh: 'Tarifa de energia',
		fixed: 'Outros custos diários',
		fee: 'Taxa',
		net: 'Lucro ou prejuízo',
		returnRate: 'Retorno',
		cost: 'Custo total',
		average: 'Custo médio por moeda',
		reward: 'Recompensa líquida em moedas',
		worth: 'Valor da recompensa',
		dailyNet: 'Resultado diário',
		revenue: 'Receita diária',
		electricity: 'Custo diário de energia',
		estimate:
			'Estimativa com os dados inseridos, sem cotações ao vivo nem impostos. Valores em USD arredondados para 8 casas decimais.',
		invalid:
			'Confira valores, unidades e casas decimais. Use contagens inteiras, preços de compra positivos e comissão de 0 a 100%.',
		manual:
			'Digite um número não negativo sem separador de milhar. A menor unidade deve ser inteira.',
		'btc-satoshi': 'Converta bitcoins e satoshis com precisão de até 8 casas decimais em BTC.',
		'eth-units':
			'Converta ETH, Gwei e Wei sem arredondar. Use até 18 casas decimais em ETH e 9 em Gwei.',
		'bitcoin-fee':
			'Estime a taxa de Bitcoin pelo tamanho virtual e pela tarifa. Frações são arredondadas para o próximo satoshi.',
		'ethereum-gas':
			'Estime a taxa de Ethereum pelo gás usado e preço efetivo, incluindo a gorjeta.',
		profit: 'Calcule o lucro ou prejuízo após descontar as taxas fixas de compra e venda em USD.',
		dca: 'Calcule o custo médio de compras periódicas iguais. Inclui taxas de compra e exclui taxas de venda.',
		staking:
			'Estime recompensas de staking com juros simples em um ano de 365 dias, após comissão, sem reinvestimento ou multas.',
		mining:
			'Estime o resultado diário da mineração após energia e outros custos, com potência constante por 24 horas.'
	},
	ru: {
		amount: 'Количество монет',
		unit: 'Единица ввода',
		vsize: 'Виртуальный размер',
		rate: 'Ставка комиссии',
		price: 'Цена монеты',
		gas: 'Использованный газ',
		gasPrice: 'Фактическая цена газа',
		buy: 'Цена покупки за монету',
		sell: 'Цена продажи за монету',
		buyFee: 'Комиссия за покупку',
		sellFee: 'Комиссия за продажу',
		each: 'Сумма одной покупки без комиссии',
		prices: 'Цены покупки по одной на строку (1–50)',
		perFee: 'Комиссия за одну покупку',
		annual: 'Годовая ставка',
		days: 'Дни',
		cut: 'Комиссия с вознаграждения',
		daily: 'Монет добыто за сутки',
		power: 'Мощность',
		kwh: 'Тариф на электроэнергию',
		fixed: 'Прочие расходы за сутки',
		fee: 'Комиссия',
		net: 'Прибыль или убыток',
		returnRate: 'Доходность',
		cost: 'Общие затраты',
		average: 'Средняя стоимость монеты',
		reward: 'Чистая награда в монетах',
		worth: 'Стоимость награды',
		dailyNet: 'Прибыль за сутки',
		revenue: 'Выручка за сутки',
		electricity: 'Затраты на электричество за сутки',
		estimate:
			'Расчёт по вашим данным без текущих котировок и налогов. Суммы в USD округлены до 8 знаков после запятой.',
		invalid:
			'Проверьте суммы, единицы и точность. Укажите целые значения для счётчиков, положительные цены покупки и комиссию от 0 до 100%.',
		manual:
			'Введите неотрицательное число без разделителей разрядов. Количество минимальных единиц должно быть целым.',
		'btc-satoshi':
			'Переводите биткоины в сатоши и обратно с точностью до восьми знаков после запятой для BTC.',
		'eth-units':
			'Переводите ETH, Gwei и Wei без округления. Допустимо до 18 знаков после запятой для ETH и 9 для Gwei.',
		'bitcoin-fee':
			'Оцените комиссию Bitcoin по виртуальному размеру и ставке с округлением вверх до целого сатоши.',
		'ethereum-gas': 'Оцените комиссию Ethereum по расходу газа и фактической цене с учётом чаевых.',
		profit:
			'Узнайте прибыль или убыток после вычета фиксированных комиссий за покупку и продажу в USD.',
		dca: 'Рассчитайте среднюю стоимость регулярных покупок на равные суммы с учётом комиссий за покупку и без комиссий за продажу.',
		staking:
			'Оцените награду за стейкинг за вычетом комиссии по простой ставке за 365 дней без капитализации и штрафов.',
		mining:
			'Оцените суточную прибыль от майнинга за вычетом электричества и прочих расходов при постоянной мощности в течение 24 часов.'
	},
	de: {
		amount: 'Anzahl der Coins',
		unit: 'Eingabeeinheit',
		vsize: 'Virtuelle Größe',
		rate: 'Gebührensatz',
		price: 'Preis pro Coin',
		gas: 'Verbrauchtes Gas',
		gasPrice: 'Effektiver Gaspreis',
		buy: 'Kaufpreis pro Coin',
		sell: 'Verkaufspreis pro Coin',
		buyFee: 'Kaufgebühr',
		sellFee: 'Verkaufsgebühr',
		each: 'Kaufbetrag ohne Gebühren',
		prices: 'Kaufpreise, einer pro Zeile (1–50)',
		perFee: 'Gebühr pro Kauf',
		annual: 'Jahreszins',
		days: 'Tage',
		cut: 'Provision auf Prämien',
		daily: 'Coins pro Tag',
		power: 'Leistungsaufnahme',
		kwh: 'Stromtarif',
		fixed: 'Sonstige Tageskosten',
		fee: 'Gebühr',
		net: 'Gewinn oder Verlust',
		returnRate: 'Rendite',
		cost: 'Gesamtkosten',
		average: 'Durchschnittskosten pro Coin',
		reward: 'Nettoprämie in Coins',
		worth: 'Wert der Prämie',
		dailyNet: 'Tagesergebnis',
		revenue: 'Tageserlös',
		electricity: 'Stromkosten pro Tag',
		estimate:
			'Schätzung anhand Ihrer Eingaben ohne Live-Kurse und Steuern. USD-Beträge werden auf 8 Nachkommastellen gerundet.',
		invalid:
			'Prüfen Sie Beträge, Einheiten und Nachkommastellen. Verwenden Sie ganze Zählwerte, positive Kaufpreise und 0 bis 100 % Provision.',
		manual:
			'Geben Sie eine nichtnegative Zahl ohne Tausendertrennzeichen ein. Die kleinste Einheit muss ganzzahlig sein.',
		'btc-satoshi':
			'Rechnen Sie Bitcoin und Satoshi exakt um. Bei BTC sind bis zu acht Nachkommastellen möglich.',
		'eth-units':
			'Rechnen Sie ETH, Gwei und Wei ohne Rundung um. ETH erlaubt bis zu 18 Nachkommastellen, Gwei bis zu 9.',
		'bitcoin-fee':
			'Schätzen Sie die Bitcoin-Gebühr aus virtueller Größe und Gebührensatz. Bruchteile werden auf ganze Satoshi aufgerundet.',
		'ethereum-gas':
			'Schätzen Sie die Ethereum-Gebühr anhand des verbrauchten Gases und des effektiven Gaspreises inklusive Trinkgeld.',
		profit:
			'Berechnen Sie Gewinn oder Verlust nach Abzug der festen Kauf- und Verkaufsgebühren in USD.',
		dca: 'Berechnen Sie die Durchschnittskosten regelmäßiger Käufe gleicher Höhe inklusive Kaufgebühren und ohne Verkaufsgebühren.',
		staking:
			'Schätzen Sie Staking-Prämien nach Provision auf Basis von 365 Tagen ohne Zinseszins und Strafabzüge.',
		mining:
			'Schätzen Sie das Mining-Ergebnis nach Strom und anderen Kosten bei konstanter Leistung über 24 Stunden.'
	},
	it: {
		amount: 'Quantità di monete',
		unit: 'Unità di partenza',
		vsize: 'Dimensione virtuale',
		rate: 'Tariffa',
		price: 'Prezzo per moneta',
		gas: 'Gas usato',
		gasPrice: 'Prezzo effettivo del gas',
		buy: 'Prezzo unitario di acquisto',
		sell: 'Prezzo unitario di vendita',
		buyFee: 'Commissione di acquisto',
		sellFee: 'Commissione di vendita',
		each: 'Acquisto periodico senza commissioni',
		prices: 'Prezzi di acquisto, uno per riga (1–50)',
		perFee: 'Commissione per acquisto',
		annual: 'Tasso annuo',
		days: 'Giorni',
		cut: 'Commissione sui premi',
		daily: 'Monete estratte al giorno',
		power: 'Potenza',
		kwh: 'Tariffa elettrica',
		fixed: 'Altri costi giornalieri',
		fee: 'Commissione',
		net: 'Utile o perdita',
		returnRate: 'Rendimento',
		cost: 'Costo totale',
		average: 'Costo medio per moneta',
		reward: 'Premio netto in monete',
		worth: 'Valore del premio',
		dailyNet: 'Risultato giornaliero',
		revenue: 'Ricavi giornalieri',
		electricity: 'Costo elettrico giornaliero',
		estimate:
			'Stima basata sui dati inseriti, senza quotazioni in tempo reale né imposte. Importi in USD arrotondati a 8 decimali.',
		invalid:
			'Verifica importi, unità e decimali. Usa conteggi interi, prezzi di acquisto positivi e commissioni dallo 0 al 100%.',
		manual:
			'Inserisci un numero non negativo senza separatore delle migliaia. L’unità minima deve essere intera.',
		'btc-satoshi': 'Converti bitcoin e satoshi con precisione fino a 8 decimali per BTC.',
		'eth-units':
			'Converti ETH, Gwei e Wei senza arrotondamenti. Usa fino a 18 decimali per ETH e 9 per Gwei.',
		'bitcoin-fee':
			'Stima la commissione Bitcoin con dimensione virtuale e tariffa, arrotondando al satoshi superiore.',
		'ethereum-gas':
			'Stima la commissione Ethereum dal gas utilizzato e dal prezzo effettivo, mancia inclusa.',
		profit: 'Calcola l’utile o la perdita dopo le commissioni fisse di acquisto e vendita in USD.',
		dca: 'Calcola il costo medio degli acquisti periodici di pari importo, incluse le commissioni di acquisto ed escluse quelle di vendita.',
		staking:
			'Stima i premi di staking a interesse semplice su 365 giorni al netto della commissione, senza capitalizzazione o penali.',
		mining:
			'Stima il risultato del mining al netto di elettricità e altri costi con potenza costante per 24 ore.'
	},
	hi: {
		amount: 'कॉइन की संख्या',
		unit: 'इनपुट इकाई',
		vsize: 'वर्चुअल आकार',
		rate: 'शुल्क दर',
		price: 'प्रति कॉइन कीमत',
		gas: 'इस्तेमाल की गई गैस',
		gasPrice: 'गैस की प्रभावी कीमत',
		buy: 'प्रति कॉइन खरीद कीमत',
		sell: 'प्रति कॉइन बिक्री कीमत',
		buyFee: 'खरीद शुल्क',
		sellFee: 'बिक्री शुल्क',
		each: 'शुल्क के बिना हर खरीद की राशि',
		prices: 'खरीद की कीमतें, हर पंक्ति में एक (1–50)',
		perFee: 'हर खरीद का शुल्क',
		annual: 'वार्षिक दर',
		days: 'दिन',
		cut: 'रिवॉर्ड पर कमीशन',
		daily: 'रोज़ माइन किए गए कॉइन',
		power: 'बिजली की खपत',
		kwh: 'बिजली दर',
		fixed: 'अन्य दैनिक खर्च',
		fee: 'शुल्क',
		net: 'लाभ या हानि',
		returnRate: 'प्रतिफल',
		cost: 'कुल लागत',
		average: 'प्रति कॉइन औसत लागत',
		reward: 'कॉइन में शुद्ध रिवॉर्ड',
		worth: 'रिवॉर्ड का मूल्य',
		dailyNet: 'दैनिक लाभ या हानि',
		revenue: 'दैनिक आय',
		electricity: 'रोज़ का बिजली खर्च',
		estimate:
			'अनुमान आपके इनपुट पर आधारित है। इसमें लाइव कीमतें और टैक्स शामिल नहीं हैं। USD राशि को 8 दशमलव स्थानों तक दिखाया जाता है।',
		invalid:
			'राशि, इकाई और दशमलव जाँचें। गिनती पूर्णांक में, खरीद कीमत शून्य से अधिक और कमीशन 0 से 100% तक रखें।',
		manual:
			'हज़ार का विभाजक लगाए बिना शून्य या उससे बड़ी संख्या डालें। सबसे छोटी इकाई पूर्णांक में होनी चाहिए।',
		'btc-satoshi': 'बिटकॉइन और सातोशी को सटीक रूप से बदलें। BTC में 8 दशमलव स्थान तक लिखें।',
		'eth-units':
			'ETH, Gwei और Wei के बीच सटीक बदलाव करें। ETH में 18 और Gwei में 9 दशमलव स्थान तक लिखें।',
		'bitcoin-fee':
			'वर्चुअल आकार और दर से बिटकॉइन शुल्क का अनुमान लगाएँ। अंश को अगली पूरी सातोशी तक बढ़ाया जाता है।',
		'ethereum-gas': 'इस्तेमाल हुई गैस और टिप सहित प्रभावी कीमत से एथेरियम शुल्क का अनुमान लगाएँ।',
		profit: 'खरीद और बिक्री के तय USD शुल्क घटाकर लाभ या हानि निकालें।',
		dca: 'नियमित अंतराल पर बराबर राशि की खरीद की औसत लागत निकालें। खरीद शुल्क शामिल है, बिक्री शुल्क नहीं।',
		staking:
			'365 दिन के साल और साधारण ब्याज से कमीशन के बाद स्टेकिंग रिवॉर्ड का अनुमान लगाएँ। चक्रवृद्धि और दंड शामिल नहीं हैं।',
		mining:
			'24 घंटे एक समान बिजली खपत मानकर बिजली और अन्य खर्च घटाने के बाद माइनिंग का दैनिक लाभ निकालें।'
	},
	id: {
		amount: 'Jumlah koin',
		unit: 'Satuan masukan',
		vsize: 'Ukuran virtual',
		rate: 'Tarif biaya',
		price: 'Harga per koin',
		gas: 'Gas terpakai',
		gasPrice: 'Harga gas efektif',
		buy: 'Harga beli per koin',
		sell: 'Harga jual per koin',
		buyFee: 'Biaya beli',
		sellFee: 'Biaya jual',
		each: 'Nilai pembelian sebelum biaya',
		prices: 'Harga beli, satu per baris (1–50)',
		perFee: 'Biaya tiap pembelian',
		annual: 'Tingkat tahunan',
		days: 'Hari',
		cut: 'Komisi imbalan',
		daily: 'Koin ditambang per hari',
		power: 'Daya listrik',
		kwh: 'Tarif listrik',
		fixed: 'Biaya harian lain',
		fee: 'Biaya',
		net: 'Laba atau rugi',
		returnRate: 'Imbal hasil',
		cost: 'Total biaya',
		average: 'Biaya rata-rata per koin',
		reward: 'Imbalan bersih dalam koin',
		worth: 'Nilai imbalan',
		dailyNet: 'Laba atau rugi harian',
		revenue: 'Pendapatan harian',
		electricity: 'Biaya listrik harian',
		estimate:
			'Estimasi hanya dari masukan Anda, tanpa harga langsung atau pajak. Nilai USD dibulatkan hingga 8 desimal.',
		invalid:
			'Periksa nilai, satuan, dan desimal. Gunakan hitungan bulat, harga beli positif, dan komisi 0–100%.',
		manual:
			'Gunakan angka nonnegatif tanpa pemisah ribuan. Satuan terkecil harus berupa bilangan bulat.',
		'btc-satoshi':
			'Konversikan bitcoin dan satoshi secara tepat dengan maksimal 8 desimal untuk BTC.',
		'eth-units':
			'Konversikan ETH, Gwei, dan Wei tanpa pembulatan. Gunakan hingga 18 desimal untuk ETH dan 9 untuk Gwei.',
		'bitcoin-fee':
			'Perkirakan biaya Bitcoin dari ukuran virtual dan tarif. Pecahan dibulatkan ke atas ke satoshi utuh.',
		'ethereum-gas': 'Perkirakan biaya Ethereum dari gas terpakai dan harga efektif termasuk tip.',
		profit:
			'Hitung laba atau rugi setelah mengurangi biaya tetap pembelian dan penjualan dalam USD.',
		dca: 'Hitung rata-rata biaya pembelian berkala dengan jumlah yang sama. Biaya beli disertakan dan biaya jual dikecualikan.',
		staking:
			'Perkirakan imbalan staking berbunga sederhana selama 365 hari per tahun setelah komisi, tanpa bunga majemuk atau penalti.',
		mining:
			'Perkirakan hasil penambangan harian setelah listrik dan biaya lain dengan daya tetap selama 24 jam.'
	},
	tr: {
		amount: 'Coin miktarı',
		unit: 'Giriş birimi',
		vsize: 'Sanal boyut',
		rate: 'Ücret oranı',
		price: 'Birim fiyat',
		gas: 'Kullanılan gaz',
		gasPrice: 'Efektif gaz fiyatı',
		buy: 'Birim alış fiyatı',
		sell: 'Birim satış fiyatı',
		buyFee: 'Alış ücreti',
		sellFee: 'Satış ücreti',
		each: 'Ücret hariç alım tutarı',
		prices: 'Her satırda bir alış fiyatı (1–50)',
		perFee: 'Alım başına ücret',
		annual: 'Yıllık oran',
		days: 'Gün',
		cut: 'Ödül komisyonu',
		daily: 'Günlük çıkarılan coin',
		power: 'Güç tüketimi',
		kwh: 'Elektrik tarifesi',
		fixed: 'Diğer günlük giderler',
		fee: 'Ücret',
		net: 'Kâr veya zarar',
		returnRate: 'Getiri',
		cost: 'Toplam maliyet',
		average: 'Ortalama birim maliyet',
		reward: 'Coin olarak net ödül',
		worth: 'Ödül değeri',
		dailyNet: 'Günlük kâr veya zarar',
		revenue: 'Günlük gelir',
		electricity: 'Günlük elektrik gideri',
		estimate:
			'Tahmin girdiğiniz değerlere dayanır. Canlı fiyatlar ve vergiler hariçtir. USD değerleri 8 ondalık basamağa yuvarlanır.',
		invalid:
			'Tutarları, birimleri ve ondalık basamakları kontrol edin. Sayımlarda tam sayı, alışta pozitif fiyat ve %0–100 komisyon kullanın.',
		manual:
			'Binlik ayırıcı olmadan sıfır veya pozitif bir sayı girin. En küçük birim tam sayı olmalıdır.',
		'btc-satoshi':
			'Bitcoin ve satoshi arasında tam dönüşüm yapın. BTC için 8 ondalık basamağa kadar girebilirsiniz.',
		'eth-units':
			'ETH, Gwei ve Wei arasında yuvarlamadan dönüşüm yapın. ETH için 18, Gwei için 9 ondalık basamak kullanabilirsiniz.',
		'bitcoin-fee':
			'Sanal boyut ve ücret oranından Bitcoin ücretini tahmin edin. Kesirler tam satoshiye yukarı yuvarlanır.',
		'ethereum-gas':
			'Kullanılan gaz ve bahşiş dahil efektif gaz fiyatıyla Ethereum ücretini hesaplayın.',
		profit: 'USD cinsinden sabit alış ve satış ücretlerini düşerek kâr veya zararı hesaplayın.',
		dca: 'Düzenli eşit tutarlı alımların ortalama maliyetini hesaplayın. Alış ücretleri dahil, satış ücretleri hariçtir.',
		staking:
			'Yılı 365 gün kabul ederek basit faizle komisyon sonrası staking ödülünü hesaplayın. Bileşik faiz ve cezalar hariçtir.',
		mining:
			'24 saat sabit güçle çalışıldığını varsayarak elektrik ve diğer giderlerden sonra günlük madencilik sonucunu hesaplayın.'
	},
	vi: {
		amount: 'Số lượng đồng',
		unit: 'Đơn vị đầu vào',
		vsize: 'Kích thước ảo',
		rate: 'Mức phí',
		price: 'Giá mỗi đồng',
		gas: 'Gas đã dùng',
		gasPrice: 'Giá gas thực tế',
		buy: 'Giá mua mỗi đồng',
		sell: 'Giá bán mỗi đồng',
		buyFee: 'Phí mua',
		sellFee: 'Phí bán',
		each: 'Số tiền mỗi lần mua chưa gồm phí',
		prices: 'Giá mua, mỗi dòng một giá (1–50)',
		perFee: 'Phí mỗi lần mua',
		annual: 'Tỷ lệ năm',
		days: 'Số ngày',
		cut: 'Hoa hồng trên phần thưởng',
		daily: 'Số đồng đào mỗi ngày',
		power: 'Công suất',
		kwh: 'Giá điện',
		fixed: 'Chi phí khác mỗi ngày',
		fee: 'Phí',
		net: 'Lãi hoặc lỗ',
		returnRate: 'Tỷ suất sinh lời',
		cost: 'Tổng chi phí',
		average: 'Giá vốn trung bình mỗi đồng',
		reward: 'Phần thưởng ròng bằng đồng',
		worth: 'Giá trị phần thưởng',
		dailyNet: 'Lãi hoặc lỗ mỗi ngày',
		revenue: 'Doanh thu mỗi ngày',
		electricity: 'Tiền điện mỗi ngày',
		estimate:
			'Ước tính dựa trên dữ liệu nhập, chưa tính thuế và không lấy giá trực tiếp. Số tiền USD được làm tròn đến 8 chữ số thập phân.',
		invalid:
			'Kiểm tra giá trị, đơn vị và số lẻ. Dùng số nguyên cho số đếm, giá mua dương và hoa hồng từ 0 đến 100%.',
		manual:
			'Nhập số không âm, không dùng dấu phân cách hàng nghìn. Đơn vị nhỏ nhất phải là số nguyên.',
		'btc-satoshi':
			'Quy đổi chính xác giữa bitcoin và satoshi với tối đa 8 chữ số thập phân cho BTC.',
		'eth-units':
			'Quy đổi ETH, Gwei và Wei không làm tròn. Dùng tối đa 18 chữ số thập phân cho ETH và 9 cho Gwei.',
		'bitcoin-fee':
			'Ước tính phí Bitcoin theo kích thước ảo và mức phí. Phần lẻ được làm tròn lên một satoshi.',
		'ethereum-gas': 'Ước tính phí Ethereum từ lượng gas đã dùng và giá thực tế bao gồm tiền tip.',
		profit: 'Tính lãi hoặc lỗ sau khi trừ phí mua và phí bán cố định bằng USD.',
		dca: 'Tính giá vốn trung bình khi mua định kỳ với số tiền bằng nhau, bao gồm phí mua và chưa tính phí bán.',
		staking:
			'Ước tính phần thưởng staking theo lãi đơn với 365 ngày mỗi năm sau hoa hồng, không tính lãi kép hay tiền phạt.',
		mining:
			'Ước tính kết quả đào mỗi ngày sau tiền điện và các chi phí khác với công suất không đổi trong 24 giờ.'
	},
	pl: {
		amount: 'Liczba monet',
		unit: 'Jednostka wejściowa',
		vsize: 'Rozmiar wirtualny',
		rate: 'Stawka opłaty',
		price: 'Cena monety',
		gas: 'Zużyty gaz',
		gasPrice: 'Efektywna cena gazu',
		buy: 'Cena zakupu monety',
		sell: 'Cena sprzedaży monety',
		buyFee: 'Opłata za zakup',
		sellFee: 'Opłata za sprzedaż',
		each: 'Kwota zakupu bez opłat',
		prices: 'Ceny zakupu, po jednej w wierszu (1–50)',
		perFee: 'Opłata za każdy zakup',
		annual: 'Stopa roczna',
		days: 'Liczba dni',
		cut: 'Prowizja od nagród',
		daily: 'Monety wydobywane dziennie',
		power: 'Pobór mocy',
		kwh: 'Stawka za prąd',
		fixed: 'Inne koszty dzienne',
		fee: 'Opłata',
		net: 'Zysk lub strata',
		returnRate: 'Stopa zwrotu',
		cost: 'Koszt całkowity',
		average: 'Średni koszt monety',
		reward: 'Nagroda netto w monetach',
		worth: 'Wartość nagrody',
		dailyNet: 'Dzienny zysk lub strata',
		revenue: 'Przychód dzienny',
		electricity: 'Dzienny koszt prądu',
		estimate:
			'Szacunki na podstawie wpisanych danych, bez cen na żywo i podatków. Kwoty w USD są zaokrąglone do 8 miejsc po przecinku.',
		invalid:
			'Sprawdź kwoty, jednostki i miejsca po przecinku. Użyj liczb całkowitych do zliczania, dodatnich cen zakupu i prowizji 0–100%.',
		manual:
			'Wpisz liczbę nieujemną bez separatora tysięcy. Najmniejsza jednostka musi być całkowita.',
		'btc-satoshi':
			'Przeliczaj bitcoiny i satoshi dokładnie, podając do 8 miejsc po przecinku dla BTC.',
		'eth-units':
			'Przeliczaj ETH, Gwei i Wei bez zaokrąglania. Użyj maksymalnie 18 miejsc po przecinku dla ETH lub 9 dla Gwei.',
		'bitcoin-fee':
			'Oszacuj opłatę Bitcoin według rozmiaru wirtualnego i stawki. Ułamki zaokrąglamy w górę do pełnego satoshi.',
		'ethereum-gas':
			'Oszacuj opłatę Ethereum według zużycia gazu i jego efektywnej ceny z napiwkiem.',
		profit: 'Oblicz zysk lub stratę po odjęciu stałych opłat za zakup i sprzedaż w USD.',
		dca: 'Oblicz średni koszt regularnych zakupów za równą kwotę z opłatami za zakup, bez opłat za sprzedaż.',
		staking:
			'Oszacuj nagrody ze stakingu po prowizji przy odsetkach prostych i roku liczącym 365 dni, bez kapitalizacji i kar.',
		mining:
			'Oszacuj dzienny wynik wydobycia po odjęciu prądu i innych kosztów przy stałej mocy przez 24 godziny.'
	},
	ar: {
		amount: 'كمية العملات',
		unit: 'وحدة الإدخال',
		vsize: 'الحجم الافتراضي',
		rate: 'معدل الرسوم',
		price: 'سعر العملة',
		gas: 'الغاز المستخدم',
		gasPrice: 'سعر الغاز الفعلي',
		buy: 'سعر شراء العملة',
		sell: 'سعر بيع العملة',
		buyFee: 'رسوم الشراء',
		sellFee: 'رسوم البيع',
		each: 'مبلغ الشراء قبل الرسوم',
		prices: 'أسعار الشراء، سعر في كل سطر (1–50)',
		perFee: 'رسوم كل عملية شراء',
		annual: 'المعدل السنوي',
		days: 'عدد الأيام',
		cut: 'عمولة المكافآت',
		daily: 'العملات المعدّنة يوميًا',
		power: 'استهلاك الطاقة',
		kwh: 'تعرفة الكهرباء',
		fixed: 'التكاليف اليومية الأخرى',
		fee: 'الرسوم',
		net: 'الربح أو الخسارة',
		returnRate: 'نسبة العائد',
		cost: 'التكلفة الإجمالية',
		average: 'متوسط تكلفة العملة',
		reward: 'صافي المكافأة بالعملات',
		worth: 'قيمة المكافأة',
		dailyNet: 'الربح أو الخسارة اليومية',
		revenue: 'الإيراد اليومي',
		electricity: 'تكلفة الكهرباء اليومية',
		estimate:
			'تقدير حسب القيم المدخلة دون أسعار مباشرة أو ضرائب. تُقرّب قيم الدولار إلى 8 منازل عشرية.',
		invalid:
			'تحقق من القيم والوحدات والمنازل العشرية. استخدم أعدادًا صحيحة للعد وأسعار شراء موجبة وعمولة بين 0 و100%.',
		manual: 'أدخل عددًا غير سالب دون فواصل الآلاف. يجب أن تكون أصغر وحدة عددًا صحيحًا.',
		'btc-satoshi': 'حوّل بين البيتكوين والساتوشي بدقة تصل إلى 8 منازل عشرية لمبالغ BTC.',
		'eth-units': 'حوّل بين ETH وGwei وWei دون تقريب. استخدم حتى 18 منزلة عشرية لـ ETH و9 لـ Gwei.',
		'bitcoin-fee':
			'قدّر رسوم البيتكوين من الحجم الافتراضي ومعدل الرسوم. تُقرّب الكسور إلى أعلى ساتوشي صحيح.',
		'ethereum-gas': 'قدّر رسوم إيثريوم من الغاز المستخدم وسعره الفعلي بما فيه الإكرامية.',
		profit: 'احسب الربح أو الخسارة بعد خصم رسوم الشراء والبيع الثابتة بالدولار.',
		dca: 'احسب متوسط تكلفة الشراء الدوري بمبالغ متساوية مع رسوم الشراء ودون رسوم البيع.',
		staking:
			'قدّر مكافأة التحصيص بعد العمولة بحساب بسيط على أساس 365 يومًا في السنة دون تراكم أو عقوبات.',
		mining:
			'قدّر نتيجة التعدين اليومية بعد خصم الكهرباء والتكاليف الأخرى بافتراض قدرة ثابتة طوال 24 ساعة.'
	}
};
export function mathDescription(slug: string, lang: Language) {
	return copy[lang][slug as Id];
}
