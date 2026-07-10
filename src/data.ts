import { Station, ServiceAlert, FAQItem, StationMapData, IcocaCard } from './types';

export const STATIONS: Station[] = [
  { id: '1', nameJa: '新大阪', nameEn: 'Shin-Osaka', nameKana: 'しんおおさか', prefecture: '大阪府', isShinkansenStop: true },
  { id: '2', nameJa: '大阪', nameEn: 'Osaka', nameKana: 'おおさか', prefecture: '大阪府', isShinkansenStop: false },
  { id: '3', nameJa: '京都', nameEn: 'Kyoto', nameKana: 'きょうと', prefecture: '京都府', isShinkansenStop: true },
  { id: '4', nameJa: '三ノ宮', nameEn: 'Sannomiya', nameKana: 'さんのみや', prefecture: '兵庫県', isShinkansenStop: false },
  { id: '5', nameJa: '新神戸', nameEn: 'Shin-Kobe', nameKana: 'しんこうべ', prefecture: '兵庫県', isShinkansenStop: true },
  { id: '6', nameJa: '広島', nameEn: 'Hiroshima', nameKana: 'ひろしま', prefecture: '広島県', isShinkansenStop: true },
  { id: '7', nameJa: '岡山', nameEn: 'Okayama', nameKana: 'おかやま', prefecture: '岡山県', isShinkansenStop: true },
  { id: '8', nameJa: '金沢', nameEn: 'Kanazawa', nameKana: 'かなざわ', prefecture: '石川県', isShinkansenStop: true },
  { id: '9', nameJa: '敦賀', nameEn: 'Tsuruga', nameKana: 'つるが', prefecture: '福井県', isShinkansenStop: true },
  { id: '10', nameJa: '姫路', nameEn: 'Himeji', nameKana: 'ひめじ', prefecture: '兵庫県', isShinkansenStop: true },
  { id: '11', nameJa: '奈良', nameEn: 'Nara', nameKana: 'なら', prefecture: '奈良県', isShinkansenStop: false },
  { id: '12', nameJa: '博多', nameEn: 'Hakata', nameKana: 'はかた', prefecture: '福岡県', isShinkansenStop: true },
  { id: '13', nameJa: '東京', nameEn: 'Tokyo', nameKana: 'とうきょう', prefecture: '東京都', isShinkansenStop: true },
  { id: '14', nameJa: '和歌山', nameEn: 'Wakayama', nameKana: 'わかやま', prefecture: '和歌山県', isShinkansenStop: false },
  { id: '15', nameJa: '城崎温泉', nameEn: 'Kinosaki-Onsen', nameKana: 'きのさきおんせん', prefecture: '兵庫県', isShinkansenStop: false },
];

export const INITIAL_ALERTS: ServiceAlert[] = [
  {
    id: 'sanyo_shinkansen',
    lineName: '山陽新幹線',
    status: 'delay',
    statusText: '新大阪〜広島駅間で遅れが発生しています。',
    details: '新大阪駅〜広島駅間の上下線で、一部の列車に15〜30分程度の遅れが発生しています。お急ぎのところ、大変ご迷惑をおかけいたします。',
    affectedSection: '新大阪駅 〜 広島駅',
    cause: '架線点検の影響',
    lastUpdated: '5月20日 10:15現在',
  },
  {
    id: 'biwako_line',
    lineName: '琵琶湖線',
    status: 'suspended',
    statusText: '強風の影響で、運転を見合わせています。',
    details: '米原駅〜京都駅間の上下線で、強風のため運転を見合わせています。運転再開見込みは立っておりません。他社線への振替輸送を実施しています。',
    affectedSection: '米原駅 〜 京都駅',
    cause: '沿線での強風検出',
    lastUpdated: '5月20日 10:15現在',
  },
  {
    id: 'osaka_loop_line',
    lineName: '大阪環状線',
    status: 'normal',
    statusText: '平常どおり運転しています。',
    details: '大阪環状線は概ね平常どおり運転しています。目立った遅れや運休は発生しておりません。',
    lastUpdated: '5月20日 10:15現在',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    category: 'きっぷ・予約',
    question: 'e5489で予約したきっぷは、どこで受け取ることができますか？',
    answer: 'JR西日本の「みどりの窓口」や、黄色のマークがある「みどりの券売機」「みどりの券売機プラス」で受け取ることができます。お受け取りには、予約時の決済クレジットカード、または予約番号（5桁）とご登録の電話番号等が必要です。',
  },
  {
    id: 'faq2',
    category: 'ICOCA',
    question: 'ICOCAを紛失した場合、再発行はできますか？',
    answer: '「記名式ICOCA」および「ICOCA定期券」に限り、紛失再発行が可能です（カード紛失のお届けと同時に、使用停止措置を行います）。再発行には手数料520円と、新カードの預り金（デポジット）500円が必要です。無記名式のICOCAは再発行できませんのでご注意ください。',
  },
  {
    id: 'faq3',
    category: '遅延・証明書',
    question: '遅延証明書はどこでもらえますか？',
    answer: 'JR西日本の主要駅改札口で配付しているほか、JR西日本列車運行情報ホームページ（本サイト）の「遅延証明書発行」メニューから過去45日分の遅延証明書（5分以上の遅延が対象）を印刷・ダウンロードいただけます。',
  },
  {
    id: 'faq4',
    category: 'きっぷ・予約',
    question: '予約した列車の変更やキャンセル（払いもどし）はできますか？',
    answer: '指定席特急券などの予約変更は、きっぷのお受け取り前であればWEB（e5489など）から手数料なしで変更可能です。お受け取り後の払いもどしには、規定の手数料（列車出発日の前日まで340円など）が発生します。詳細はきっぷのルールをご確認ください。',
  },
];

export const MOCK_CARDS: Record<string, IcocaCard> = {
  'JW12345678': {
    cardNumber: 'JW12345678',
    balance: 4320,
    points: 850,
    history: [
      { date: '2026/07/09', type: 'ride', description: 'JR西日本 大阪 → 新大阪', amount: -170, balance: 4320 },
      { date: '2026/07/08', type: 'shopping', description: 'セブン-イレブンハートイン', amount: -680, balance: 4490 },
      { date: '2026/07/05', type: 'charge', description: 'みどりの券売機チャージ', amount: 3000, balance: 5170 },
      { date: '2026/07/05', type: 'ride', description: 'JR西日本 京都 → 大阪', amount: -580, balance: 2170 },
    ]
  },
  'JW87654321': {
    cardNumber: 'JW87654321',
    balance: 850,
    points: 120,
    history: [
      { date: '2026/07/10', type: 'ride', description: 'JR西日本 天王寺 → 大阪', amount: -210, balance: 850 },
      { date: '2026/07/09', type: 'ride', description: 'JR西日本 大阪 → 京都', amount: -580, balance: 1060 },
      { date: '2026/07/09', type: 'charge', description: 'スマートICOCAクイックチャージ', amount: 1000, balance: 1640 },
    ]
  }
};

export const STATION_MAPS: StationMapData[] = [
  {
    stationId: '2',
    stationName: '大阪駅 (Osaka Station)',
    floors: [
      {
        level: '3F',
        title: '連絡橋口改札・連絡通路 (Bridge Gate & Passageway)',
        facilities: [
          { type: 'ticket_gate', name: '連絡橋口改札 (Bridge Gate)', x: 45, y: 50, description: '時空の広場・サウスゲートビル・ノースゲートビルへ直結' },
          { type: 'ticket_office', name: 'みどりの窓口 (Ticket Office)', x: 60, y: 48, description: '営業時間: 7:00〜22:00' },
          { type: 'toilet', name: '化粧室 (Restrooms)', x: 30, y: 35 },
          { type: 'locker', name: 'コインロッカー (Lockers)', x: 25, y: 65 },
          { type: 'shop', name: 'セブン-イレブン ハートイン', x: 70, y: 30 },
        ]
      },
      {
        level: '1F',
        title: '御堂筋口・中央口・桜橋口 (Midosuji, Central & Sakurabashi Gates)',
        facilities: [
          { type: 'ticket_gate', name: '御堂筋口改札 (Midosuji Gate)', x: 80, y: 40, description: '地下鉄御堂筋線・阪急梅田駅方面へのアクセスに便利' },
          { type: 'ticket_gate', name: '中央口改札 (Central Gate)', x: 50, y: 40, description: 'タクシー乗り場・大丸梅田店・ルクア方面' },
          { type: 'ticket_gate', name: '桜橋口改札 (Sakurabashi Gate)', x: 20, y: 60, description: '四つ橋線・阪神梅田駅方面・西梅田方面' },
          { type: 'ticket_office', name: 'みどりの窓口 (中央口前)', x: 55, y: 35 },
          { type: 'toilet', name: 'バリアフリートイレ (Accessible Restroom)', x: 40, y: 75 },
          { type: 'locker', name: '大型コインロッカーエリア', x: 15, y: 45 },
          { type: 'shop', name: 'JR西日本 旅行センター (Tis)', x: 48, y: 20 },
        ]
      },
    ]
  },
  {
    stationId: '1',
    stationName: '新大阪駅 (Shin-Osaka Station)',
    floors: [
      {
        level: '3F',
        title: '新幹線改札口・コンコース (Shinkansen Gates & Concourse)',
        facilities: [
          { type: 'ticket_gate', name: '新幹線中央口改札 (Shinkansen Central)', x: 50, y: 45, description: '新幹線（東京・博多方面）への主要な乗り換え口' },
          { type: 'ticket_gate', name: '新幹線南口改札 (Shinkansen South)', x: 50, y: 70, description: '在来線乗り換えおよび3階タクシー乗り場方面' },
          { type: 'ticket_office', name: 'みどりの窓口 (新幹線切符売場)', x: 62, y: 42 },
          { type: 'shop', name: 'アントレマルシェ (お土産・売店)', x: 35, y: 30, description: '大阪のお土産、弁当、お惣菜が豊富に揃っています' },
          { type: 'toilet', name: '多機能トイレ', x: 75, y: 60 },
        ]
      },
      {
        level: '2F',
        title: '在来線コンコース・アルデ新大阪 (JR Local Lines & arde! Shin-Osaka)',
        facilities: [
          { type: 'ticket_gate', name: '在来線東口改札 (Local East Gate)', x: 75, y: 50 },
          { type: 'ticket_office', name: 'みどりの券売機プラス', x: 70, y: 45 },
          { type: 'shop', name: 'アルデ新大阪 (グルメ・ショッピング街)', x: 40, y: 60, description: 'たこ焼き、串カツなどの大阪名物が楽しめる飲食店街' },
          { type: 'toilet', name: '化粧室 (在来線改札内)', x: 82, y: 35 },
          { type: 'locker', name: 'コインロッカー (改札外通路)', x: 20, y: 40 },
        ]
      }
    ]
  }
];
