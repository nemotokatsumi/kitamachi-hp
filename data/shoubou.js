// 地元消防団の活動（shoubou.html に表示されます）
// 書き方は data/katsudo.js の活動報告と同じ（bu は不要）

// ページの一番上に固定して出す内容（団員募集など）。募集が終わったら消す
// label: 見出しの横の赤い文字 / title / text / photos（押すと拡大。images/shoubou/ に置く）
// pickup: トップの「メンバー募集中」欄にも出すときの内容（label / name / lines：日時などを1行ずつ / image：サムネイル / imagePos：'left' で画像の左端を見せる / alt）。外すときは pickup を消す
// docs: カードの中に出す資料PDF [{ title, note, url }]（PDFは pdfs/shoubou/ に置く。省略可）
window.KITAMACHI_SHOUBOU_PINNED = [
    { label: '団員募集中', title: '消防団員を募集しています', text: '「自らのまちは自ら守る」。地域の安全と安心を守るため、一緒に活動しませんか。\n市内在住の18歳以上で健康なかた（性別・職業不問）が対象です。\n\n問い合わせ：川口市消防局 消防総務課 消防団係 048-261-8102', photos: ['images/shoubou/boshu-1.jpg', 'images/shoubou/boshu-2.jpg'], pickup: { label: '団員募集中', name: '消防団（第2支団）', lines: ['市内在住の18歳以上', '性別・職業不問'], image: 'images/shoubou/boshu-2.jpg', imagePos: 'left', alt: '消防団員募集のチラシ' }, docs: [{ title: '消防団について（2026年12月）', note: '消防団の歴史・しくみ・活動の紹介（仲町小学校3年生向けの資料）', url: 'pdfs/shoubou/shoubou-dan-shiryo-2026-12.pdf' }] }
];

// 活動報告（新しいものを先頭に追加してください）
// date: 'YYYY.MM.DD' / photos: 画像のパス（images/katsudo/ に置く。省略可）
// id: ページ内リンク用の名前（shoubou.html#id で開ける。省略可） / links: [{ label, url }] 記事の下に出すリンク（省略可。'#id' ならページ内）
window.KITAMACHI_SHOUBOU = [
    { id: 'dezome-2027', date: '2027.01.17', title: '【開催予定】川口市消防出初式（2027年1月17日）', text: '令和9年1月17日（日）10:00〜11:50、荒川運動公園にて「川口市消防出初式」が実施されます（9:30開場）。\n分列行進・ポンプ車操法・消防演習などが行われます。', links: [{ label: '昨年（2026年）の出初式の様子', url: '#dezome-2026' }, { label: '川口市ホームページ（出初式のご案内）', url: 'https://www.city.kawaguchi.lg.jp/soshiki/05010/010/event/R8dezome/47279.html' }] },
    { date: '2026.12.19', title: '飯塚氷川神社 熊手市特別警戒', text: '12月19日（土）13時〜22時、飯塚氷川神社にて開催された「熊手市」の特別警戒を行いました。\n17時には南消防署長、消防団長らが詰所に激励に訪れ、会場内を一緒に巡回しました。', photos: ['images/katsudo/2026-12-19-kumade-1.jpg', 'images/katsudo/2026-12-19-kumade-2.jpg', 'images/katsudo/2026-12-19-kumade-3.jpg', 'images/katsudo/2026-12-19-kumade-4.jpg', 'images/katsudo/2026-12-19-kumade-5.jpg'] },
    { date: '2026.11.16', title: 'ポンプ車操法訓練', text: '11月16日（月）19時〜21時、南消防署車庫前にて「ポンプ車操法訓練」を行いました。\nこれは、火災消火を想定して、消防ポンプやホースなどの取扱手順・動作を習得するための基本訓練です。\n総務省消防庁の「消防操法の基準」に基づき、防火水槽などからの給水、ホース延長、火点（標的）への放水、撤収・点検までの一連の流れを決められた要領で行います。\n混乱しやすい現場での命令伝達・規律の徹底、ポンプ操作・水圧管理、安全確認、ホースや筒先の確実な扱いを身につけることを目的としています。', photos: ['images/katsudo/2026-11-16-pump-1.jpg', 'images/katsudo/2026-11-16-pump-2.jpg', 'images/katsudo/2026-11-16-pump-3.jpg', 'images/katsudo/2026-11-16-pump-4.jpg', 'images/katsudo/2026-11-16-pump-5.jpg', 'images/katsudo/2026-11-16-pump-6.jpg', 'images/katsudo/2026-11-16-pump-7.jpg'] },
    { date: '2026.11.14', title: '川口花火大会 消防特別警戒', text: '11月14日（土）15時〜21時、荒川運動公園で開催された「第6回川口花火大会」の特別警戒を行いました。', links: [{ label: '川口花火大会 公式サイト', url: 'https://1110hanabi.com/' }], photos: ['images/katsudo/2026-11-14-hanabi-1.jpg', 'images/katsudo/2026-11-14-hanabi-2.jpg', 'images/katsudo/2026-11-14-hanabi-3.jpg', 'images/katsudo/2026-11-14-hanabi-4.jpg', 'images/katsudo/2026-11-14-hanabi-5.jpg', 'images/katsudo/2026-11-14-hanabi-6.jpg', 'images/katsudo/2026-11-14-hanabi-7.jpg', 'images/katsudo/2026-11-14-hanabi-8.jpg', 'images/katsudo/2026-11-14-hanabi-9.jpg'] },
    { date: '2026.11.11', title: '秋の火災予防運動', text: '11月9日（月）〜15日（日）は「秋の火災予防運動」期間でした。\n第2支団も受持ち区域の横曽根地区内を車両で巡回し、予防活動を行いました。', photos: ['images/katsudo/2026-11-11-kasai-1.jpg', 'images/katsudo/2026-11-11-kasai-2.jpg'] },
    { date: '2026.10.17', title: '川口市小学生消防体験教室', text: '10月17日（土）13時30分〜17時、北町地区内にある川口市消防局南消防署にて「川口市小学生消防体験教室」が開催されました。\n市内在住の小学5・6年生23名が各種訓練を体験し、第2支団もサポートを行いました。', links: [{ label: '川口市ホームページ（開催報告）', url: 'https://www.city.kawaguchi.lg.jp/soshiki/05010/020/event/49711.html' }], photos: ['images/katsudo/2026-10-17-taiken-1.jpg', 'images/katsudo/2026-10-17-taiken-2.jpg', 'images/katsudo/2026-10-17-taiken-3.jpg', 'images/katsudo/2026-10-17-taiken-4.jpg'] },
    { date: '2026.09.27', title: 'たたら祭り 消防特別警戒', text: '9月26日（土）〜27日（日）の2日間、川口オートレース場で「第46回たたら祭り」が開催されました。\n消防団第2支団は、最終日の27日（日）の15時から20時までを担当し、来場者の安全確保のため、消防特別警戒として場内警備を行いました。', links: [{ label: 'たたら祭り 公式サイト', url: 'https://www.tatara-matsuri.com/' }], photos: ['images/katsudo/2026-09-27-tatara-1.jpg', 'images/katsudo/2026-09-27-tatara-2.jpg', 'images/katsudo/2026-09-27-tatara-3.jpg', 'images/katsudo/2026-09-27-tatara-4.jpg', 'images/katsudo/2026-09-27-tatara-5.jpg', 'images/katsudo/2026-09-27-tatara-6.jpg', 'images/katsudo/2026-09-27-tatara-7.jpg'] },
    { id: 'dezome-2026', date: '2026.01.18', title: '川口市消防出初式（2026年）', text: '1月18日（日）、「川口市消防出初式」が行われ、第2支団も参加しました。\n各分団の消防車がそろい、一斉放水やはしご車を使った救助の演習などが行われました。', photos: ['images/katsudo/2026-01-18-dezome-1.jpg', 'images/katsudo/2026-01-18-dezome-2.jpg', 'images/katsudo/2026-01-18-dezome-3.jpg', 'images/katsudo/2026-01-18-dezome-4.jpg', 'images/katsudo/2026-01-18-dezome-5.jpg', 'images/katsudo/2026-01-18-dezome-6.jpg'] }
];
