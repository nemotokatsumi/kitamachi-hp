// クラブ／サークル紹介のデータ（並び順のまま表示されます）
// id: club.html#id で開ける名前 / icon: Lucide のアイコン名
// 中身（lead など）が無いクラブは「紹介は準備中です。」と表示されます
// recruit: 'メンバー募集中' などを書くと club.html の見出しの横に表示
// pickup: トップの「メンバー募集中」欄に出す内容（チラシは flyer の画像を使います）。募集が終わったら pickup を消す
//   label: 赤い小見出し / lines: 日時・場所（1行ずつ） / alt: チラシ画像の説明（読み上げ用）
//   pickup のあるクラブが1つも無いと、トップの欄ごと表示されません
// flyer: チラシ画像（images/club/ に置く。押すと拡大）
// 例：
// { id: 'takkyu', name: '卓球', icon: 'target', lead: '紹介文', schedule: [['練習', '毎週◯曜 19:00〜21:00'], ['場所', '◯◯']], photos: ['images/club/takkyu-1.jpg'] },
window.KITAMACHI_CLUB = [
    { id: 'soft-sonen',  name: '壮年ソフトボール', icon: 'trophy' },
    { id: 'soft-youth',  name: 'ユースソフトボール（大学生以上）', icon: 'trophy' },
    { id: 'soft-shonen', name: '少年ソフトボール', icon: 'trophy' },
    {
        id: 'mama-volley', name: '婦人バレーボール', icon: 'volleyball',
        recruit: '部員募集中',
        title: 'ママさんバレーボール 部員募集中',
        lead: '育児や家事の合間に、体を動かしてリフレッシュしませんか？\n年齢・経験不問！運動が久しぶりの方も大歓迎です。子ども連れOK、未経験者も大歓迎です。',
        schedule: [['練習', '毎週火曜 19:00〜21:00'], ['場所', '仲町中学校 体育館']],
        flyer: 'images/club/mama-volley.jpg',
        pickup: { label: '部員募集中', lines: ['毎週火曜 19:00〜21:00', '仲町中学校 体育館'], alt: 'ママさんバレーボール部員募集のチラシ' },
        form: { label: '見学・体験の申込みフォーム', url: 'https://forms.gle/cR7jGzp6EWbpUJ4K7' }
    },
    {
        id: 'softvolley', name: '少女ソフトバレーボール', icon: 'volleyball',
        recruit: 'メンバー募集中',
        title: 'ソフトバレー メンバー募集',
        lead: '北町町会・仁志一町会のチームです。小学1年生〜6年生（主に女子メンバー）を募集しています。会費は無料です。',
        schedule: [['きたまちコース', '毎週土曜 17:00〜19:00（仲町小学校 体育館）'], ['にしいちコース', '毎週日曜 13:00〜15:00（仲町小学校 体育館）'], ['会費', '無料']],
        flyer: 'images/club/softvolley.jpg',
        pickup: { label: 'メンバー募集中（小1〜6年）', lines: ['毎週土曜 17:00〜19:00', '毎週日曜 13:00〜15:00', '仲町小学校 体育館'], alt: '少女ソフトバレーボール メンバー募集のチラシ' },
        form: { label: '練習体験・見学の申込みフォーム', url: 'https://forms.gle/jJoVRii53pNpFEmR6' }
    },
    { id: 'takkyu',      name: '卓球',     icon: 'target' },
    { id: 'minitennis',  name: 'ミニテニス', icon: 'circle-dot' }
];
