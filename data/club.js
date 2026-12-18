// クラブ／サークル紹介のデータ（並び順のまま表示されます）
// id: club.html#id で開ける名前 / icon: Lucide のアイコン名
// 中身（lead など）が無いクラブは「紹介は準備中です。」と表示されます
// recruit: 'メンバー募集中' などを書くと見出しの横に表示（トップの「メンバー募集中」欄は index.html に直接書いています）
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
        form: { label: '見学・体験の申込みフォーム', url: 'https://forms.gle/cR7jGzp6EWbpUJ4K7' }
    },
    {
        id: 'softvolley', name: '少女ソフトバレーボール', icon: 'volleyball',
        recruit: 'メンバー募集中',
        title: 'ソフトバレー メンバー募集',
        lead: '北町町会・仁志一町会のチームです。小学1年生〜6年生（主に女子メンバー）を募集しています。会費は無料です。',
        schedule: [['きたまちコース', '毎週土曜 17:00〜19:00（仲町小学校 体育館）'], ['にしいちコース', '毎週日曜 13:00〜15:00（仲町小学校 体育館）'], ['会費', '無料']],
        flyer: 'images/club/softvolley.jpg',
        form: { label: '練習体験・見学の申込みフォーム', url: 'https://forms.gle/jJoVRii53pNpFEmR6' }
    },
    { id: 'takkyu',      name: '卓球',     icon: 'target' },
    { id: 'minitennis',  name: 'ミニテニス', icon: 'circle-dot' }
];
