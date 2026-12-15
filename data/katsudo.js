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

// 活動報告（新しいものを先頭に追加してください）
// bu: 上の id / date: 'YYYY.MM.DD' / photos: 画像のパス（images/katsudo/ に置く。省略可）
// 防災部の「防災だより」は data/kairan.js から自動で一覧になるので、ここに書かなくてOK
// 例：
// { bu: 'eisei', date: '2026.11.15', title: 'クリーンタウン作戦に参加しました', text: '本文', photos: ['images/katsudo/2026-11-cleantown-1.jpg'] },
window.KITAMACHI_KATSUDO = [
];
