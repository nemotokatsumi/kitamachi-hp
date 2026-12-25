// 各部の紹介のデータ
// 部の一覧（並び順のまま表示されます）
window.KITAMACHI_BUKAI = [
    { id: 'fujin',   name: '婦人部',           icon: 'flower-2' },
    { id: 'taiiku',  name: '体育部',           icon: 'trophy' },
    { id: 'bousai',  name: '防災部',           icon: 'shield-alert' },
    { id: 'bouhan',  name: '防犯部',           icon: 'siren' },
    { id: 'eisei',   name: '衛生部',           icon: 'sparkles' },
    { id: 'shigen',  name: '資源部',           icon: 'recycle' },
    { id: 'seishonen', name: '青少年部／子ども会', icon: 'smile' }
];

// 部の資料（予定表など。部のページの「資料」に並びます。並び順のまま表示）
// bu: 上の id / title: 題名 / note: 題名の下の説明（省略可） / url: PDFのパス（pdfs/部の名前/ に置く）
window.KITAMACHI_BUKAI_DOCS = [
    { bu: 'eisei', title: '公園清掃予定表（2026年4月〜2027年3月）', note: '西川口四丁目公園・北町公園の清掃日と担当の班', url: 'pdfs/eisei/2026-koen-seisou-yoteihyo.pdf' }
];

// 部のページの一番上に固定して出す内容（団員募集など）。募集が終わったら消す
// bu: 部の id / label: 見出しの横の赤い文字 / title / text / photos（押すと拡大）
window.KITAMACHI_BUKAI_PINNED = [];

// 活動報告（新しいものを先頭に追加してください）
// bu: 上の id / date: 'YYYY.MM.DD' / photos: 画像のパス（images/katsudo/ に置く。省略可）
// 防災部の「防災だより」は data/kairan.js から自動で一覧になるので、ここに書かなくてOK
// 何日も続く行事は1つの記事にまとめ、日ごとに本文の「・12/15（火）の様子…」の行と photos を足していく（date は最新の日に更新）
// id: ページ内リンク用の名前（bukai.html#id で開ける。省略可） / links: [{ label, url }] 記事の下に出すリンク（省略可。'#id' ならページ内）
// 例：
// { bu: 'eisei', date: '2026.11.15', title: 'クリーンタウン作戦に参加しました', text: '本文', photos: ['images/katsudo/2026-11-cleantown-1.jpg'] },
window.KITAMACHI_KATSUDO = [
    { bu: 'bouhan', date: '2026.12.15', title: '歳末パトロール（12/14〜12/20）', text: '12月14日（月）から20日（日）まで、毎晩20:00〜21:00に歳末パトロールを行っています。反射ベストと誘導灯を身につけ、皆さんで夜の町内を歩いて見回っています。\n\n・12/15（火）の様子を掲載しました（写真7枚）\n\nご参加・ご協力いただいている皆さん、ありがとうございます。', photos: ['images/katsudo/2026-12-15-patrol-1.jpg', 'images/katsudo/2026-12-15-patrol-2.jpg', 'images/katsudo/2026-12-15-patrol-3.jpg', 'images/katsudo/2026-12-15-patrol-4.jpg', 'images/katsudo/2026-12-15-patrol-5.jpg', 'images/katsudo/2026-12-15-patrol-6.jpg', 'images/katsudo/2026-12-15-patrol-7.jpg'] },
    { bu: 'eisei', date: '2026.11.15', title: '第27回 全市一斉クリーンタウン作戦', text: '11月15日（日）9時〜10時、市内全域で「全市一斉クリーンタウン作戦」が行われました。\n自宅周辺から近隣の一時集積所までの道路や公園を清掃し、市全体で約9,300人が参加、8,700kgのごみが回収されました。', links: [{ label: '川口市ホームページ（実施結果）', url: 'https://www.city.kawaguchi.lg.jp/soshiki/01100/060/1/kurinntaun/43923.html' }], photos: ['images/katsudo/2026-11-15-cleantown-1.jpg', 'images/katsudo/2026-11-15-cleantown-2.jpg', 'images/katsudo/2026-11-15-cleantown-3.jpg', 'images/katsudo/2026-11-15-cleantown-4.jpg', 'images/katsudo/2026-11-15-cleantown-5.jpg', 'images/katsudo/2026-11-15-cleantown-6.jpg', 'images/katsudo/2026-11-15-cleantown-annai.png'] }
];
