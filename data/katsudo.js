// 各部の紹介のデータ
// 部の一覧（並び順のまま表示されます）
window.KITAMACHI_BUKAI = [
    { id: 'fujin',   name: '婦人部',           icon: 'flower-2' },
    { id: 'taiiku',  name: '体育部',           icon: 'trophy' },
    { id: 'bousai',  name: '防災部',           icon: 'shield-alert' },
    { id: 'bouhan',  name: '防犯部',           icon: 'siren' },
    { id: 'eisei',   name: '衛生部',           icon: 'sparkles' },
    { id: 'shigen',  name: '資源部',           icon: 'recycle' },
    { id: 'seishonen', name: '青少年部／子ども会', icon: 'smile' },
    { id: 'shoubou', name: '消防団', icon: 'flame' }
];

// 部の資料（予定表など。部のページの「資料」に並びます。並び順のまま表示）
// bu: 上の id / title: 題名 / note: 題名の下の説明（省略可） / url: PDFのパス（pdfs/部の名前/ に置く）
window.KITAMACHI_BUKAI_DOCS = [
    { bu: 'eisei', title: '公園清掃予定表（2026年4月〜2027年3月）', note: '西川口四丁目公園・北町公園の清掃日と担当の班', url: 'pdfs/eisei/2026-koen-seisou-yoteihyo.pdf' },
    { bu: 'shoubou', title: '消防団について（2026年12月）', note: '消防団の歴史・しくみ・活動の紹介（仲町小学校3年生向けの資料）', url: 'pdfs/shoubou/shoubou-dan-shiryo-2026-12.pdf' }
];

// 部のページの一番上に固定して出す内容（団員募集など）。募集が終わったら消す
// bu: 部の id / label: 見出しの横の赤い文字 / title / text / photos（押すと拡大）
window.KITAMACHI_BUKAI_PINNED = [
    { bu: 'shoubou', label: '団員募集中', title: '消防団員を募集しています', text: '「自らのまちは自ら守る」。地域の安全と安心を守るため、一緒に活動しませんか。\n市内在住の18歳以上で健康なかた（性別・職業不問）が対象です。\n\n問い合わせ：川口市消防局 消防総務課 消防団係 048-261-8102', photos: ['images/shoubou/boshu-1.jpg', 'images/shoubou/boshu-2.jpg'] }
];

// 活動報告（新しいものを先頭に追加してください）
// bu: 上の id / date: 'YYYY.MM.DD' / photos: 画像のパス（images/katsudo/ に置く。省略可）
// 防災部の「防災だより」は data/kairan.js から自動で一覧になるので、ここに書かなくてOK
// 何日も続く行事は1つの記事にまとめ、日ごとに本文の「・12/15（火）の様子…」の行と photos を足していく（date は最新の日に更新）
// id: ページ内リンク用の名前（bukai.html#id で開ける。省略可） / links: [{ label, url }] 記事の下に出すリンク（省略可。'#id' ならページ内）
// 例：
// { bu: 'eisei', date: '2026.11.15', title: 'クリーンタウン作戦に参加しました', text: '本文', photos: ['images/katsudo/2026-11-cleantown-1.jpg'] },
window.KITAMACHI_KATSUDO = [
    { bu: 'shoubou', id: 'dezome-2027', date: '2027.01.17', title: '【開催予定】川口市消防出初式（2027年1月17日）', text: '令和9年1月17日（日）10:00〜11:50、荒川運動公園にて「川口市消防出初式」が実施されます（9:30開場）。\n分列行進・ポンプ車操法・消防演習などが行われます。', links: [{ label: '昨年（2026年）の出初式の様子', url: '#dezome-2026' }, { label: '川口市ホームページ（出初式のご案内）', url: 'https://www.city.kawaguchi.lg.jp/soshiki/05010/010/event/R8dezome/47279.html' }] },
    { bu: 'shoubou', date: '2026.12.19', title: '飯塚氷川神社 熊手市特別警戒', text: '12月19日（土）13時〜22時、飯塚氷川神社にて開催された「熊手市」の特別警戒を行いました。\n17時には南消防署長、消防団長らが詰所に激励に訪れ、会場内を一緒に巡回しました。', photos: ['images/katsudo/2026-12-19-kumade-1.jpg', 'images/katsudo/2026-12-19-kumade-2.jpg', 'images/katsudo/2026-12-19-kumade-3.jpg', 'images/katsudo/2026-12-19-kumade-4.jpg', 'images/katsudo/2026-12-19-kumade-5.jpg'] },
    { bu: 'bouhan', date: '2026.12.15', title: '歳末パトロール（12/14〜12/20）', text: '12月14日（月）から20日（日）まで、毎晩20:00〜21:00に歳末パトロールを行っています。反射ベストと誘導灯を身につけ、皆さんで夜の町内を歩いて見回っています。\n\n・12/15（火）の様子を掲載しました（写真7枚）\n\nご参加・ご協力いただいている皆さん、ありがとうございます。', photos: ['images/katsudo/2026-12-15-patrol-1.jpg', 'images/katsudo/2026-12-15-patrol-2.jpg', 'images/katsudo/2026-12-15-patrol-3.jpg', 'images/katsudo/2026-12-15-patrol-4.jpg', 'images/katsudo/2026-12-15-patrol-5.jpg', 'images/katsudo/2026-12-15-patrol-6.jpg', 'images/katsudo/2026-12-15-patrol-7.jpg'] },
    { bu: 'shoubou', date: '2026.11.16', title: 'ポンプ車操法訓練', text: '11月16日（月）19時〜21時、南消防署車庫前にて「ポンプ車操法訓練」を行いました。\nこれは、火災消火を想定して、消防ポンプやホースなどの取扱手順・動作を習得するための基本訓練です。\n総務省消防庁の「消防操法の基準」に基づき、防火水槽などからの給水、ホース延長、火点（標的）への放水、撤収・点検までの一連の流れを決められた要領で行います。\n混乱しやすい現場での命令伝達・規律の徹底、ポンプ操作・水圧管理、安全確認、ホースや筒先の確実な扱いを身につけることを目的としています。', photos: ['images/katsudo/2026-11-16-pump-1.jpg', 'images/katsudo/2026-11-16-pump-2.jpg', 'images/katsudo/2026-11-16-pump-3.jpg', 'images/katsudo/2026-11-16-pump-4.jpg', 'images/katsudo/2026-11-16-pump-5.jpg', 'images/katsudo/2026-11-16-pump-6.jpg', 'images/katsudo/2026-11-16-pump-7.jpg'] },
    { bu: 'shoubou', date: '2026.11.14', title: '川口花火大会 消防特別警戒', text: '11月14日（土）15時〜21時、荒川運動公園で開催された「第6回川口花火大会」の特別警戒を行いました。', links: [{ label: '川口花火大会 公式サイト', url: 'https://1110hanabi.com/' }], photos: ['images/katsudo/2026-11-14-hanabi-1.jpg', 'images/katsudo/2026-11-14-hanabi-2.jpg', 'images/katsudo/2026-11-14-hanabi-3.jpg', 'images/katsudo/2026-11-14-hanabi-4.jpg', 'images/katsudo/2026-11-14-hanabi-5.jpg', 'images/katsudo/2026-11-14-hanabi-6.jpg', 'images/katsudo/2026-11-14-hanabi-7.jpg', 'images/katsudo/2026-11-14-hanabi-8.jpg', 'images/katsudo/2026-11-14-hanabi-9.jpg'] },
    { bu: 'shoubou', date: '2026.11.11', title: '秋の火災予防運動', text: '11月9日（月）〜15日（日）は「秋の火災予防運動」期間でした。\n第2支団も受持ち区域の横曽根地区内を車両で巡回し、予防活動を行いました。', photos: ['images/katsudo/2026-11-11-kasai-1.jpg', 'images/katsudo/2026-11-11-kasai-2.jpg'] },
    { bu: 'shoubou', date: '2026.10.17', title: '川口市小学生消防体験教室', text: '10月17日（土）13時30分〜17時、北町地区内にある川口市消防局南消防署にて「川口市小学生消防体験教室」が開催されました。\n市内在住の小学5・6年生23名が各種訓練を体験し、第2支団もサポートを行いました。', links: [{ label: '川口市ホームページ（開催報告）', url: 'https://www.city.kawaguchi.lg.jp/soshiki/05010/020/event/49711.html' }], photos: ['images/katsudo/2026-10-17-taiken-1.jpg', 'images/katsudo/2026-10-17-taiken-2.jpg', 'images/katsudo/2026-10-17-taiken-3.jpg', 'images/katsudo/2026-10-17-taiken-4.jpg'] },
    { bu: 'shoubou', date: '2026.09.27', title: 'たたら祭り 消防特別警戒', text: '9月26日（土）〜27日（日）の2日間、川口オートレース場で「第46回たたら祭り」が開催されました。\n消防団第2支団は、最終日の27日（日）の15時から20時までを担当し、来場者の安全確保のため、消防特別警戒として場内警備を行いました。', links: [{ label: 'たたら祭り 公式サイト', url: 'https://www.tatara-matsuri.com/' }], photos: ['images/katsudo/2026-09-27-tatara-1.jpg', 'images/katsudo/2026-09-27-tatara-2.jpg', 'images/katsudo/2026-09-27-tatara-3.jpg', 'images/katsudo/2026-09-27-tatara-4.jpg', 'images/katsudo/2026-09-27-tatara-5.jpg', 'images/katsudo/2026-09-27-tatara-6.jpg', 'images/katsudo/2026-09-27-tatara-7.jpg'] },
    { bu: 'shoubou', id: 'dezome-2026', date: '2026.01.18', title: '川口市消防出初式（2026年）', text: '1月18日（日）、「川口市消防出初式」が行われ、第2支団も参加しました。\n各分団の消防車がそろい、一斉放水やはしご車を使った救助の演習などが行われました。', photos: ['images/katsudo/2026-01-18-dezome-1.jpg', 'images/katsudo/2026-01-18-dezome-2.jpg', 'images/katsudo/2026-01-18-dezome-3.jpg', 'images/katsudo/2026-01-18-dezome-4.jpg', 'images/katsudo/2026-01-18-dezome-5.jpg', 'images/katsudo/2026-01-18-dezome-6.jpg'] }
];
