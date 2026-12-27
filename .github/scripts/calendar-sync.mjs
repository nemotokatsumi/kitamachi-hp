// 北町カレンダー（Googleカレンダーの公開データ）を読み、トップの「これからの予定」用に data/events.js を書き出す。
// 予定が変わっていなければファイルは書き換えない（更新日時だけの差分を出さないため）。
import fs from 'node:fs';

const ICS_URL = 'https://calendar.google.com/calendar/ical/nishikawaguchi.kitamachi%40gmail.com/public/basic.ics';
const OUT = 'data/events.js';
const SITE = 'https://nishikawaguchi-kitamachi.jp/';
const KEEP_PAST_DAYS = 35;    // 少し前の予定も残す（表示側で今日以降に絞る）
const KEEP_FUTURE_DAYS = 400;

const src = process.env.ICS_FILE ? fs.readFileSync(process.env.ICS_FILE, 'utf8') : await (async () => {
    const res = await fetch(ICS_URL);
    if (!res.ok) throw new Error(`カレンダーを読めませんでした（${res.status}）`);
    return res.text();
})();

// --- iCalendar の読み取り ---
const lines = src.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '').split(/\r?\n/);
const vevents = [];
let cur = null;
for (const line of lines) {
    if (line === 'BEGIN:VEVENT') { cur = {}; continue; }
    if (line === 'END:VEVENT') { vevents.push(cur); cur = null; continue; }
    if (!cur) continue;
    const i = line.indexOf(':');
    if (i < 0) continue;
    const [name, ...params] = line.slice(0, i).split(';');
    const value = line.slice(i + 1);
    const p = Object.fromEntries(params.map(s => s.split('=')));
    if (name === 'EXDATE') (cur.EXDATE ||= []).push(...value.split(',').map(v => ({ v, p })));
    else cur[name] = { v: value, p };
}
const unescape = (s = '') => s.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1').trim();

// 日時はすべて「日本時間の壁時計」を UTC の Date として扱う
function parseDT(prop) {
    if (!prop) return null;
    const v = prop.v;
    if (prop.p.VALUE === 'DATE' || /^\d{8}$/.test(v)) {
        return { d: new Date(Date.UTC(+v.slice(0, 4), +v.slice(4, 6) - 1, +v.slice(6, 8))), allDay: true };
    }
    const m = v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/);
    if (!m) return null;
    let t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
    if (m[7] === 'Z') t += 9 * 3600e3; // UTC → 日本時間
    return { d: new Date(t), allDay: false };
}
const DAY = 86400e3;
const ymd = d => d.toISOString().slice(0, 10);
const hm = d => d.toISOString().slice(11, 16);

// 繰り返し予定（毎日・毎週、回数または終了日つき）を展開
function occurrences(ev, start, durMs) {
    const rr = ev.RRULE && Object.fromEntries(ev.RRULE.v.split(';').map(s => s.split('=')));
    if (!rr) return [start];
    const step = (+(rr.INTERVAL || 1)) * (rr.FREQ === 'WEEKLY' ? 7 : rr.FREQ === 'DAILY' ? 1 : NaN) * DAY;
    if (!step) throw new Error(`未対応の繰り返し：${ev.RRULE.v}（${unescape(ev.SUMMARY?.v)}）`);
    if (rr.BYDAY && rr.FREQ === 'WEEKLY' && rr.BYDAY.includes(',')) throw new Error(`未対応の繰り返し：${ev.RRULE.v}`);
    const until = rr.UNTIL ? parseDT({ v: rr.UNTIL, p: {} }).d : null;
    const count = rr.COUNT ? +rr.COUNT : Infinity;
    const out = [];
    for (let t = start.getTime(), n = 0; n < count && n < 1000; t += step, n++) {
        if (until && t > until.getTime()) break;
        out.push(new Date(t));
    }
    const ex = new Set((ev.EXDATE || []).map(x => parseDT(x)?.d.getTime()));
    return out.filter(d => !ex.has(d.getTime()));
}

const now = new Date(Date.now() + 9 * 3600e3);
const from = new Date(now.getTime() - KEEP_PAST_DAYS * DAY);
const to = new Date(now.getTime() + KEEP_FUTURE_DAYS * DAY);

// 繰り返しの一部だけ変えた予定（RECURRENCE-ID）を集める
const overrides = new Map();
for (const ev of vevents) {
    if (ev['RECURRENCE-ID']) {
        const key = ev.UID?.v + '|' + parseDT(ev['RECURRENCE-ID']).d.getTime();
        overrides.set(key, ev);
    }
}

function linkOf(desc) {
    const m = desc.match(/https?:\/\/\S+/);
    if (!m) return null;
    return m[0].startsWith(SITE) ? m[0].slice(SITE.length) || 'index.html' : m[0];
}
function item(ev, s, e, allDay) {
    const desc = unescape(ev.DESCRIPTION?.v);
    const o = { title: unescape(ev.SUMMARY?.v) || '（予定）', start: ymd(s) };
    if (allDay) {
        const last = new Date(e.getTime() - DAY); // 終日予定の終わりは翌日0時
        if (ymd(last) !== o.start) o.end = ymd(last);
    } else {
        o.time = hm(s);
        if (e && ymd(e) === o.start && hm(e) !== o.time) o.endTime = hm(e);
    }
    const loc = unescape(ev.LOCATION?.v);
    if (loc) o.place = loc;
    const note = desc.replace(/https?:\/\/\S+/g, '').trim();
    if (note) o.note = note;
    const link = linkOf(desc);
    if (link) o.link = link;
    return o;
}

const events = [];
for (const ev of vevents) {
    if (ev['RECURRENCE-ID'] || ev.STATUS?.v === 'CANCELLED') continue;
    const s = parseDT(ev.DTSTART);
    if (!s) continue;
    const eDT = parseDT(ev.DTEND);
    const dur = eDT ? eDT.d.getTime() - s.d.getTime() : (s.allDay ? DAY : 0);
    const occ = occurrences(ev, s.d, dur);
    const plain = [];
    for (const d of occ) {
        const ov = overrides.get(ev.UID?.v + '|' + d.getTime());
        if (ov) {
            if (ov.STATUS?.v === 'CANCELLED') continue;
            const os = parseDT(ov.DTSTART), oe = parseDT(ov.DTEND);
            events.push(item(ov, os.d, oe ? oe.d : null, os.allDay));
            continue;
        }
        plain.push(d);
    }
    if (ev.RRULE && /FREQ=DAILY/.test(ev.RRULE.v) && plain.length > 1 && plain.every((d, i) => i === 0 || d - plain[i - 1] === DAY)) {
        // 毎日続く予定は1行にまとめる（例：歳末パトロール 12/14〜12/20）
        const o = item(ev, plain[0], new Date(plain[0].getTime() + dur), s.allDay);
        o.end = ymd(plain.at(-1));
        o.daily = true;
        events.push(o);
    } else {
        for (const d of plain) events.push(item(ev, d, new Date(d.getTime() + dur), s.allDay));
    }
}

const inRange = events.filter(o => (o.end || o.start) >= ymd(from) && o.start <= ymd(to));
inRange.sort((a, b) => (a.start + (a.time || '')).localeCompare(b.start + (b.time || '')) || a.title.localeCompare(b.title, 'ja'));

const body = '[\n' + inRange.map(o => '    ' + JSON.stringify(o)).join(',\n') + '\n]';
const text = `// 北町カレンダー（Googleカレンダー）から自動で作るファイルです。手で直さず、カレンダーの方を直してください。\n// カレンダーを変えたら node .github/scripts/calendar-sync.mjs で作り直します（Actions の手動ボタンでも可）。\nwindow.KITAMACHI_EVENTS = ${body};\n`;
const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
if (old === text) {
    console.log('予定に変更はありません');
} else {
    fs.writeFileSync(OUT, text);
    console.log(`data/events.js を更新しました（${inRange.length}件）`);
}
