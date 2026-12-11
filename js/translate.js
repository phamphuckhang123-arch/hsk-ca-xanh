'use strict';
/* ========== Dịch đoạn văn Việt ↔ Trung từ những từ đã thuộc ==========
   Đoạn văn nằm trong js/passages.js, đã tách sẵn thành từ nên biết đoạn nào chỉ gồm từ đã thuộc.
   Người học đọc cả đoạn rồi dịch lần lượt từng câu. File này chỉ khai báo hàm; app.js gọi passView() khi vào #/dich. */
let TR = null; // các đoạn đã phân tích, tạo ở lần dùng đầu

const trHan = t => [...t].filter(isHan).join('');
// pinyin không dấu để chấm khi người học gõ pinyin thay cho chữ Hán (ü, v coi như u)
const trPlain = t => t.toLowerCase().normalize('NFD').replace(/v/g, 'u').replace(/[^a-z]/g, '');
// Tiếng Việt: bỏ hoa thường, dấu câu và khác biệt đặt dấu (hoà/hòa) trước khi so
const trViNorm = t => t.toLowerCase().normalize('NFD').replace(/[^\p{L}\p{M}\d\s]/gu, ' ').trim().split(/\s+/).filter(Boolean)
  .map(w => w.replace(/[̣̀́̃̉]/g, '') + (w.match(/[̣̀́̃̉]/) || [''])[0]);

// (các bảng dưới đây được chuẩn hóa cùng cách với câu người học gõ)
const trN = t => trViNorm(t).join(' ');

// Đoạn: {n, id, lv, les, zh, vi, words: từ phải thuộc, ss: các câu}. Câu: {toks, zh, vi, viToks, accept, acceptPy}
function trData() {
  if (TR) return TR;
  const by = {}, ext = {};
  WORDS.forEach(x => (by[x.w] = by[x.w] || []).push(x));
  [3, 2, 1].forEach(b => LESSONS[b].forEach(l => l.ext.forEach(x => { ext[x.w] = x; })));
  // need = các từ phải thuộc để hiểu từ này; null = từ ngoài đề cương, luôn cần gợi ý
  const tok = raw => {
    const m = raw.match(/^([㐀-鿿]+)(?:\{(\d)\})?(.*)$/) || [raw, raw, '', ''], w = m[1], end = m[3], nm = SENT_NAMES[w];
    if (nm) return { w, end, syl: nm[1], name: true, need: [], info: { w, py: nm[0], vi: nm[2] } };
    if (by[w]) { const x = by[w][(m[2] || 1) - 1]; return { w, end, syl: x.syl, need: [x], info: x }; }
    if (w === '没') return { w, end, syl: 'méi', need: [by['没有'][0]], info: { w, py: 'méi', vi: 'không; chưa' } };
    const d = [...w].map(c => (by[c] || [])[0]);
    if (/^[零一二三四五六七八九十百千万两]+$/.test(w) && d.every(Boolean)) return { w, end, num: true, syl: d.map(x => x.syl).join(' '), need: d, info: { w, py: d.map(x => x.py).join(''), vi: 'số ' + d.map(x => x.vi.split(/[;(]/)[0].trim()).join(' ') } };
    const x = ext[w] || { w, py: '', syl: '', vi: '' }; return { w, end, syl: x.syl, need: null, info: x };
  };
  // Tên riêng tiếng Việt = từ viết hoa ở giữa câu; từ đầu câu không phải tên riêng thì viết thường để khỏi lộ vị trí
  const bare = t => t.replace(/[.,?!:;]+$/, ''), cap = t => t[0] !== t[0].toLowerCase(), proper = new Set();
  const starts = (a, i) => !i || /[.?!]$/.test(a[i - 1]);
  PASSAGES.forEach(p => p[3].forEach(s => s[1].split(' ').forEach((t, i, a) => { if (!starts(a, i) && cap(t)) proper.add(bare(t)); })));
  const sent = r => {
    const toks = r[0].split(' ').map(tok), orders = [toks].concat((r[2] || []).map(v => v.split(' ').map(tok)));
    const t = trTimeMove(toks); if (t) orders.push(t);
    const syl = o => o.map(k => k.syl || '').join('');
    return {
      toks, zh: toks.map(k => k.w + k.end).join(''), vi: r[1].replace(/_/g, ' '),
      viToks: r[1].split(' ').map((x, i, a) => { const w = bare(x); return (starts(a, i) && !proper.has(w) && !/_\p{Lu}/u.test(w) ? w[0].toLowerCase() + w.slice(1) : w).replace(/_/g, ' '); }),
      accept: new Set(orders.map(o => o.map(k => k.w).join(''))), acceptPy: new Set(orders.map(o => trPlain(syl(o)))),
    };
  };
  TR = PASSAGES.map((p, n) => {
    const ss = p[3].map(sent), tt = p[1].split(' ').map(tok), id = tt.map(k => k.w).join('');
    return { n, id, lv: p[0] / 100 | 0, les: p[0] % 100, zh: id, zt: { toks: tt }, vi: p[2], ss, words: [...new Set(ss.flatMap(s => s.toks.flatMap(k => k.need || [])))] };
  });
  // Hai câu Trung khác nhau mà cùng một câu Việt: đáp án của câu này cũng đúng cho câu kia
  const byVi = {};
  trAll().forEach(s => { const k = trN(s.vi), o = byVi[k]; if (!o) { byVi[k] = s; return; } s.accept.forEach(x => o.accept.add(x)); s.acceptPy.forEach(x => o.acceptPy.add(x)); s.accept = o.accept; s.acceptPy = o.acceptPy; });
  return TR;
}
const trAll = () => trData().flatMap(p => p.ss);
// Từ chỉ thời gian đứng trước hay sau chủ ngữ đều đúng: 明天我去 = 我明天去
function trTimeMove(a) {
  const T = /^(今天|明天|昨天|后天|前天|现在|早上|上午|中午|下午|晚上|今年|明年|去年|后年|前年|周末|平时|最近|以前|以后|后来|刚才)$/, S = /^(我|你|您|他|她|我们|你们|他们|她们|大家)$/;
  const sub = k => k && (S.test(k.w) || k.name) && !k.end, time = k => k && T.test(k.w) && !k.end;
  const run = i => { let n = i; while (time(a[n])) n++; return n; };
  if (sub(a[0])) { const n = run(1); if (n > 1 && n < a.length) return [...a.slice(1, n), a[0], ...a.slice(n)]; }
  const n = run(0); if (n > 0 && sub(a[n]) && n + 1 < a.length) return [a[n], ...a.slice(0, n), ...a.slice(n + 1)];
  return null;
}

/* ----- Chọn đoạn ----- */
const trKnown = k => !!k.need && k.need.every(x => known.has(wkey(x)));
// Tiến độ lưu ở 'trp': {chiều + tên đoạn: [số câu dịch đúng nhiều nhất, số câu, ngày]}
const passRight = (st, dir, p) => Math.min((st[dir + p.id] || [0])[0], p.ss.length);
// ready = đoạn chỉ gồm từ đã thuộc (chưa xong xếp trước, theo thứ tự bài); rest = còn từ chưa thuộc, ít từ lạ xếp trước
function passList(sc, dir) {
  const st = store.get('trp', {});
  const a = trData().filter(p => !sc || p.lv === sc).map(p => { const r = passRight(st, dir, p); return { p, unk: p.words.filter(x => !known.has(wkey(x))).length, right: r, full: r === p.ss.length }; });
  const ready = a.filter(x => !x.unk);
  return { ready: ready.filter(x => !x.full).concat(ready.filter(x => x.full)), rest: a.filter(x => x.unk).sort((x, y) => x.unk - y.unk) };
}
const passNext = (sc, dir, not) => { const l = passList(sc, dir); return [...l.ready, ...l.rest].find(x => !x.full && x.p !== not); };

/* ----- Hiển thị ----- */
// Pinyin theo đúng nghĩa của từ trong câu, có biến điệu của 不 và 一
function trTokZh(k, next, prev) {
  let sy = (k.syl || '').toLowerCase().split(' '); const ch = [...k.w];
  if (next && prev && next.w === prev.w && /^[不一]$/.test(k.w)) sy = [k.w === '不' ? 'bu' : 'yi']; // 好不好, 想一想 đọc nhẹ
  else if (next && (k.w === '不' || k.w === '一')) {
    const four = /[àèìòùǜ]/.test((next.syl || '').toLowerCase().split(' ')[0]);
    if (k.w === '不') sy = [four ? 'bú' : 'bù'];
    else if (!(prev && (/^(第|星期|周)$/.test(prev.w) || prev.num)) && !/^(月|号|日|年级)$/.test(next.w)) sy = [four ? 'yí' : 'yì'];
  }
  return ch.length === sy.length ? ch.map((c, i) => `<ruby>${c}<rt>${sy[i]}</rt></ruby>`).join('') : ruby(k.w);
}
const trZh = s => `<span class="zh">${s.toks.map((k, i) => `<span class="tw">${trTokZh(k, k.end ? null : s.toks[i + 1], s.toks[i - 1])}${esc(k.end)}</span>`).join('')}</span>`;
const trDir = d => d === 'zh' ? 'Việt → Trung' : 'Trung → Việt';

function passView(p) {
  const sc = [1, 2, 3].includes(+p[1]) ? +p[1] : 0;
  return (p[2] === 'zh' || p[2] === 'vi') && trData()[p[3]] ? passRun(sc, p[2], trData()[p[3]]) : passMenu(sc);
}
const trSeg = (cur, list) => `<div class="seg">${list.map(([v, t]) => `<button data-v="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${t}</button>`).join('')}</div>`;

function passMenu(sc, undo) {
  const dir = store.get('trdir', 'zh'), { ready, rest } = passList(sc, dir), next = passNext(sc, dir), k = knownCount(sc ? LV_WORDS[sc] : WORDS);
  // Người học HSK 2–3 hay bỏ qua ✓ của cấp dưới, khiến đoạn nào cũng còn từ lạ (我, 的, 是…): mời đánh dấu cả cấp
  const low = [1, 2].find(l => l < (sc || 3) && knownCount(LV_WORDS[l]) < LV_WORDS[l].length * 0.6 && [2, 3].some(h => h > l && knownCount(LV_WORDS[h]) >= 5));
  const row = x => `<a class="lessonrow ${x.full ? 'done' : ''}" href="#/dich/${sc}/${dir}/${x.p.n}"><span class="ln">${x.full ? '✓' : x.p.les}</span><span class="lt"><b>${esc(x.p.vi)}</b><span class="muted">${esc(x.p.zh)} · HSK ${x.p.lv} bài ${x.p.les} · ${x.p.ss.length} câu</span></span><span class="muted lk">${x.unk ? x.unk + ' từ mới' : x.right ? `${x.right}/${x.p.ss.length}` : ''}</span></a>`;
  app.innerHTML = `${sc ? back(`#/l/${sc}`, 'HSK ' + sc) : back('#/', 'Trang chủ')}<h1>Dịch đoạn văn Việt ↔ Trung</h1>
  <div class="fld" style="margin-top:0">Từ đã thuộc của<div id="sc">${trSeg(sc, [[0, 'Tất cả'], [1, 'HSK 1'], [2, 'HSK 2'], [3, 'HSK 3']])}</div></div>
  <div class="fld">Chiều dịch<div id="dr">${trSeg(dir, [['zh', trDir('zh')], ['vi', trDir('vi')]])}</div></div>
  ${undo ? `<div class="card row" style="margin-top:14px"><span style="flex:1">Đã đánh dấu thuộc cả HSK ${undo.l} (thêm ${undo.add.length} từ).</span><button class="chip lt" data-undo>↩ Hoàn tác</button></div>` : ''}
  ${low ? `<div class="card" style="margin-top:14px;border:2px solid var(--pink-s)"><b>Bạn đã thuộc HSK ${low} rồi phải không?</b><div class="muted" style="margin:4px 0 10px">Đoạn nào cũng có từ HSK ${low}${low === 1 ? ' (我, 的, 是…)' : ''}, mà bạn mới đánh dấu thuộc ${knownCount(LV_WORDS[low])}/${LV_WORDS[low].length} từ, nên phần lớn đoạn bị tính là còn từ mới.</div><button class="btn block" data-low="${low}">✓ Đánh dấu thuộc cả HSK ${low}</button></div>` : ''}
  <div class="card" style="margin-top:14px">${ready.length ? `<b>${ready.length} đoạn văn</b> chỉ gồm những từ bạn đã thuộc <span class="muted">(${k} từ${sc ? ' HSK ' + sc : ''})</span>.`
    : `<b>${k ? 'Chưa có đoạn văn nào chỉ gồm từ bạn đã thuộc' : 'Bạn chưa đánh dấu từ nào là đã thuộc' + (sc ? ' ở HSK ' + sc : '')}</b>`}
    ${ready.length < 4 ? `<div class="muted" style="margin-top:6px">Học xong bài nào, bạn vào bài đó bấm “✓ Thuộc cả bài” (hoặc ✓ cạnh từng từ) thì các đoạn văn của bài sẽ chuyển lên mục đủ từ. Đoạn còn từ mới vẫn làm được, có kèm gợi ý nghĩa. <a href="#/l/${sc || 1}/vocab" style="color:var(--pri-d);font-weight:600">Đến danh sách bài ›</a></div>` : ''}
    ${next ? `<a class="btn block" style="margin-top:12px" href="#/dich/${sc}/${dir}/${next.p.n}">Bắt đầu: ${esc(next.p.vi)} ›</a>` : ''}</div>
  ${ready.length ? `<h2>Đủ từ đã thuộc (${ready.length})</h2>${ready.map(row).join('')}` : ''}
  ${rest.length ? `<h2>Còn từ chưa thuộc (${rest.length})</h2>${rest.slice(0, 6).map(row).join('')}${rest.length > 6 ? `<details class="trmore"><summary>Xem thêm ${rest.length - 6} đoạn</summary>${rest.slice(6).map(row).join('')}</details>` : ''}` : ''}`;
  app.onclick = e => {
    const m = e.target.closest('[data-low]');
    if (m) { // gồm cả vài từ sách cấp này dạy trước dù đề cương xếp ở cấp trên (蛋糕…)
      const l = +m.dataset.low, add = [...new Set(LV_WORDS[l].concat(LESSONS[l].flatMap(x => x.all)).map(wkey))].filter(x => !known.has(x)); add.forEach(x => known.add(x)); saveKnown(); return passMenu(sc, { l, add }); }
    if (undo && e.target.closest('[data-undo]')) { undo.add.forEach(x => known.delete(x)); saveKnown(); return passMenu(sc); }
    const b = e.target.closest('[data-v]'); if (!b) return;
    if (b.closest('#sc')) return location.replace('#/dich/' + b.dataset.v);
    store.set('trdir', b.dataset.v); passMenu(sc, undo);
  };
  cleanup = () => { app.onclick = null; };
}

/* ----- Chấm ----- */
// Số viết bằng chữ số đổi ra chữ để "12点" = "十二点", "12 giờ" = "mười hai giờ"
const trNumZh = t => t.replace(/\d{1,5}/g, d => {
  const n = String(+d); let o = '', z = false;
  [...n].forEach((c, i) => { if (c === '0') { z = true; return; } if (z) o += '零'; z = false; o += '零一二三四五六七八九'[c] + ['', '十', '百', '千', '万'][n.length - 1 - i]; });
  return (o || '零').replace(/^一十/, '十');
});
const trNumVi = t => t.replace(/(\d)[.,](?=\d{3})/g, '$1').replace(/\d+/g, d => {
  const C = 'không một hai ba bốn năm sáu bảy tám chín'.split(' '), n = +d; if (n > 99) return d;
  const a = n / 10 | 0, b = n % 10; if (!a) return C[b];
  return (a === 1 ? 'mười' : C[a] + ' mươi') + (!b ? '' : ' ' + (b === 5 ? 'lăm' : b === 1 && a > 1 ? 'mốt' : C[b]));
});
// Những cách viết khác nhau nhưng cùng nghĩa
const TR_SAME_ZH = [[/没有/g, '没'], [/([这那哪])[儿边]/g, '$1里'], [/([^女])儿(?!子)/g, '$1'], [/汉语/g, '中文'], [/上午/g, '早上'], [/块钱|元/g, '块'], [/(月[一二三四五六七八九十]+)日/g, '$1号'], [/星期日/g, '星期天']];
const trZhNorm = t => TR_SAME_ZH.reduce((x, r) => x.replace(r[0], r[1]), trHan(trNumZh(t)));
const TR_SAME = { cuốn: 'quyển', chiếc: 'cái', trái: 'quả', mình: 'tôi', tớ: 'tôi', cậu: 'bạn', má: 'mẹ', trễ: 'muộn', nha: 'nhé', vậy: 'thế', đó: 'đấy', hoặc: 'hay', hán: 'trung', ngàn: 'nghìn', chờ: 'đợi', lớn: 'to', bé: 'nhỏ', xinh: 'đẹp', mau: 'nhanh', ly: 'cốc', chén: 'bát', muỗng: 'thìa', cha: 'bố' };
const TR_PHRASE = [['trái cây', 'hoa quả'], ['thức dậy', 'dậy'], ['ngủ dậy', 'dậy'], ['xinh đẹp', 'đẹp'], ['điện thoại di động', 'điện thoại'], ['máy vi tính', 'máy tính'], ['cực kỳ', 'vô cùng'], ['hiện tại', 'bây giờ'], ['hiện giờ', 'bây giờ'],
  ['bởi vì', 'vì'], ['cho nên', 'nên'], ['vì vậy', 'nên'], ['vì thế', 'nên'], ['nhưng mà', 'nhưng'], ['mặc dù', 'tuy'], ['tuy rằng', 'tuy'], ['tan ca', 'tan làm'], ['tan sở', 'tan làm'],
  ['sang năm', 'năm sau'], ['năm tới', 'năm sau'], ['buổi sáng', 'sáng'], ['buổi trưa', 'trưa'], ['buổi chiều', 'chiều'], ['buổi tối', 'tối'], ['cơm trưa', 'bữa trưa'], ['cơm tối', 'bữa tối'], ['ba mẹ', 'bố mẹ'], ['ba tôi', 'bố tôi'], ['ti vi', 'tivi'], ['xe taxi', 'taxi'], ['xe hơi', 'ô tô'], ['nhân dân tệ', 'tệ'],
  ...['sáng', 'trưa', 'chiều', 'tối', 'đêm'].flatMap(b => [[b + ' hôm qua', b + ' qua'], [b + ' hôm nay', b + ' nay'], [b + ' ngày mai', b + ' mai']])];
const TR_TIME = /(^| )((?:sáng|trưa|chiều|tối|đêm) (?:nay|mai|qua|kia)|(?:hôm|ngày) (?:nay|mai|qua|kia|kìa)|bây giờ|(?:năm|tháng|tuần) (?:nay|này|sau|trước|ngoái)|cuối tuần(?: này| sau| trước)?|chủ nhật|thứ (?:hai|ba|tư|năm|sáu|bảy)|sáng|trưa|chiều|tối)(?= |$)/;
// Từ đệm, thiếu hoặc thừa cũng không đổi nghĩa
const TR_MINOR = new Set('của là thì mà đã rồi à ạ nhé thế đấy cái con quyển quả những các rất lắm quá ở vào nó hả'.split(' '));
const TR_SAME_N = Object.fromEntries(Object.entries(TR_SAME).map(e => e.map(trN))), TR_MINOR_N = new Set([...TR_MINOR].map(trN)), TR_PHRASE_N = TR_PHRASE.map(e => e.map(x => ` ${trN(x)} `));
const TR_TIME_N = new RegExp(TR_TIME.source.replace(/[\p{L}\p{M}]+/gu, w => trN(w)), '');
// Cụm chỉ thời gian đứng đầu hay cuối câu đều được, nên dời hết về cuối trước khi so
function trViCanon(t) {
  const u = TR_PHRASE_N.reduce((x, r) => x.split(r[0]).join(r[1]), ` ${trViNorm(trNumVi(t)).join(' ')} `).trim();
  const a = u.split(' ').map(w => TR_SAME_N[w] || w).join(' '), m = a.match(TR_TIME_N);
  return (m ? (a.slice(0, m.index) + a.slice(m.index + m[0].length)).trim() + ' ' + m[2] : a).split(' ').filter(Boolean);
}
// Trả về {ok, near}: near = chỉ khác vài từ đệm, tạm tính đúng và để người học tự quyết.
// tile = câu ghép từ các ô cho sẵn: thừa ô nào là sai, chỉ được thiếu từ đệm
function trJudge(s, dir, text, tile) {
  if (dir === 'zh') {
    if (!trHan(text)) return { ok: s.acceptPy.has(trPlain(text)) };
    const h = trZhNorm(text), all = [...s.accept].map(trZhNorm); if (all.includes(h)) return { ok: true };
    const de = t => t.replace(/的/g, ''), near = all.some(x => de(x) === de(h)); return { ok: near, near };
  }
  const a = trViCanon(text), b = trViCanon(s.vi); if (a.join(' ') === b.join(' ')) return { ok: true };
  const rest = (x, y) => { const k = trDiff(x, y); return x.filter((_, i) => !k[i]); };
  const more = rest(a, b), near = a.length > 0 && !(tile && more.length) && more.concat(rest(b, a)).every(w => TR_MINOR_N.has(w)); return { ok: near, near };
}
// Đánh dấu những phần khác đáp án (dãy con chung dài nhất)
function trDiff(a, b) {
  const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const keep = []; let i = 0, j = 0;
  while (i < n) { if (j < m && a[i] === b[j]) { keep.push(true); i++; j++; } else if (j < m && d[i][j + 1] >= d[i + 1][j]) j++; else { keep.push(false); i++; } }
  return keep;
}

/* ----- Làm bài ----- */
// Hiện cả đoạn ở trên, câu đang dịch được tô màu; dịch xong từng câu thì sang câu sau, cuối cùng xem lại toàn đoạn
function passRun(sc, dir, p) {
  const toZh = dir === 'zh', N = p.ss.length, res = p.ss.map(() => null); // res: true đúng, false sai, null chưa làm
  let todo = p.ss.map((_, k) => k), i = 0; // todo: những câu làm trong lượt này
  const right = () => res.filter(Boolean).length;
  const mark = ok => {
    res[todo[i]] = ok; const st = store.get('trp', {});
    st[dir + p.id] = [Math.max(right(), best), N, Math.round(Date.now() / 864e5 * 100) / 100]; store.set('trp', st);
  };
  const best = passRight(store.get('trp', {}), dir, p);

  // Ô từ: các từ của đáp án + vài từ gây nhiễu (từ đã thuộc, ưu tiên cùng từ loại)
  const tilesOf = s => {
    const n = Math.max(2, Math.min(4, Math.round((toZh ? s.toks : s.viToks).length / 2)));
    if (toZh) {
      const mean = x => (x.vi || '').replace(/\([^)]*\)/g, '').split(/[;,]/).map(t => t.trim()).filter(Boolean);
      const inS = new Set(s.toks.map(k => k.w)), same = new Set(s.toks.flatMap(k => mean(k.info))), pos = new Set(s.toks.flatMap(k => k.info.pos ? [k.info.pos.slice(0, 1)] : []));
      const bag = [...new Map(shuffle(WORDS.filter(x => known.has(wkey(x)) && !inS.has(x.w) && !mean(x).some(t => same.has(t)))).map(x => [x.w, x])).values()];
      const ex = bag.filter(x => pos.has((x.pos || '').slice(0, 1))).concat(bag).filter((x, k, a) => a.indexOf(x) === k).slice(0, n);
      return shuffle(s.toks.map(k => ({ t: k.w, h: `<span class="zh">${trTokZh(k)}</span>` })).concat(ex.map(x => ({ t: x.w, h: `<span class="zh">${trTokZh(x)}</span>` }))));
    }
    const inS = new Set(s.viToks.map(t => t.toLowerCase())), bag = [];
    for (const r of shuffle(trData().filter(x => x.lv <= p.lv).flatMap(x => x.ss))) { const t = pick(r.viToks, 1)[0]; if (!inS.has(t.toLowerCase()) && !TR_MINOR.has(t.toLowerCase())) { inS.add(t.toLowerCase()); bag.push(t); } if (bag.length >= n) break; }
    return shuffle(s.viToks.concat(bag).map(t => ({ t, h: esc(t) })));
  };
  // Cả đoạn ở ngôn ngữ z ('zh' hay 'vi'), mỗi câu một màu theo kết quả
  const para = (z, cur) => p.ss.map((s, k) => `<span class="ps ${k === cur ? 'on' : res[k] === true ? 'ok' : res[k] === false ? 'bad' : ''}">${z === 'zh' ? trZh(s) : esc(s.vi)}</span>`).join(z === 'zh' ? '' : ' ');
  const whole = p.ss.map(s => s.zh).join('');

  const draw = () => {
    if (i >= todo.length) return finish();
    const cur = todo[i], s = p.ss[cur], mode = store.get('trmode', 'tile');
    const hints = [...new Map(s.toks.filter(k => k.name || !trKnown(k)).map(k => [k.w, k])).values()];
    app.innerHTML = `${back(`#/dich/${sc}`, 'Dịch đoạn văn')}
    <div class="row"><b>${trDir(dir)}</b><span class="spacer"></span><span class="muted" id="cnt"></span></div>
    <div class="bar"><i style="width:${i / todo.length * 100}%"></i></div>
    <div class="card pgc">
      <div class="row" style="flex-wrap:nowrap"><b>${toZh ? esc(p.vi) : trZh(p.zt)}</b><span class="spacer"></span>${toZh ? '' : '<button class="chip trmode" id="all">🔊 Cả đoạn</button>'}</div>
      ${i || right() ? '' : '<div class="muted">Đọc cả đoạn một lượt, rồi dịch từng câu được tô màu.</div>'}
      <div class="pg ${i ? 'sm' : ''}" id="pg">${para(toZh ? 'vi' : 'zh', cur)}</div></div>
    <div class="card">
      <div class="row" style="flex-wrap:nowrap"><b>Dịch câu ${cur + 1}/${N}</b><span class="spacer"></span>${toZh ? '' : '<button class="ibtn" id="say" aria-label="Nghe câu này">🔊</button>'}<button class="chip trmode" id="sw">${mode === 'tile' ? '⌨️ Tự gõ' : '🧩 Ghép từ'}</button></div>
      ${hints.length ? `<div class="hints">${hints.map(k => `<span class="hint"><b>${esc(k.w)}</b> ${esc(k.info.py)} · ${esc(k.info.vi)}</span>`).join('')}</div>` : ''}
      ${mode === 'tile' ? `<div class="tokens ans" id="an"></div><div class="tokens" id="bk"></div>`
        : `<textarea id="ty" class="trin" rows="2" lang="${toZh ? 'zh-CN' : 'vi'}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${toZh ? 'Gõ chữ Hán, hoặc pinyin không dấu' : 'Gõ câu tiếng Việt'}"></textarea>`}
      <div class="row trbtn" id="bt"><button class="btn ghost" id="sk">Xem đáp án</button><button class="btn" id="ck" disabled>Kiểm tra</button></div>
      <div id="fb"></div></div>`;
    count();
    const pg = $('#pg'), on = pg.querySelector('.on'); pg.scrollTop = on.offsetTop - Math.max(0, (pg.clientHeight - on.offsetHeight) / 2); // đưa câu đang dịch vào giữa khung
    if (!toZh) { $('#say').onclick = () => speak(s.zh); $('#all').onclick = () => speak(whole); }
    $('#sw').onclick = () => { store.set('trmode', mode === 'tile' ? 'type' : 'tile'); draw(); };
    let answer = () => '', parts = () => [];
    if (mode === 'tile') {
      const tiles = tilesOf(s), got = [], an = $('#an'), bk = $('#bk'), cls = toZh ? 'tok' : 'tok vi';
      bk.innerHTML = tiles.map((t, k) => `<button class="${cls}" data-k="${k}">${t.h}</button>`).join('');
      const paint = () => {
        an.innerHTML = got.length ? got.map(k => `<button class="${cls}" data-k="${k}">${tiles[k].h}</button>`).join('') : '<span class="muted">Chạm các từ bên dưới theo thứ tự</span>';
        bk.querySelectorAll('.tok').forEach((b, k) => b.classList.toggle('used', got.includes(k)));
        $('#ck').disabled = !got.length;
      };
      bk.onclick = e => { const b = e.target.closest('.tok'); if (b && !got.includes(+b.dataset.k)) { got.push(+b.dataset.k); paint(); } };
      an.onclick = e => { const b = e.target.closest('.tok'); if (b) { got.splice(got.indexOf(+b.dataset.k), 1); paint(); } };
      parts = () => got.map(k => tiles[k].t); answer = () => parts().join(toZh ? '' : ' '); paint();
    } else {
      const ty = $('#ty'); if (i) ty.focus(); // câu đầu chưa mở bàn phím để còn đọc cả đoạn
      ty.oninput = () => { $('#ck').disabled = !ty.value.trim(); };
      ty.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); if (ty.value.trim()) $('#ck').click(); } };
      answer = () => ty.value.trim(); parts = () => toZh ? [...answer()].filter(c => !/\s/.test(c)) : answer().split(/\s+/);
    }
    $('#ck').onclick = () => show(s, answer(), parts(), mode);
    $('#sk').onclick = () => show(s, '', [], mode);
  };
  const count = () => { $('#cnt').textContent = `Câu ${i + 1}/${todo.length} · Đúng ${right()}`; };

  // Hiện kết quả: đáp án, chỗ khác nhau, từng từ trong câu
  const show = (s, text, parts, mode) => {
    const r = text ? trJudge(s, dir, text, mode === 'tile') : { ok: false };
    const ref = toZh ? (mode === 'tile' ? s.toks.map(k => k.w) : [...trHan(s.zh)]) : (mode === 'tile' ? s.viToks : s.vi.split(' '));
    const nz = t => toZh ? t : trViNorm(t).join(' ');
    const same = trDiff(parts.map(nz), ref.map(nz)), keep = parts.map((t, k) => same[k] || (toZh ? !isHan(t[0]) : !nz(t))), exact = r.ok && !r.near; // dấu câu không tính là khác
    const pyOnly = toZh && text && !trHan(text);
    mark(r.ok);
    app.querySelectorAll('#an .tok, #bk .tok').forEach(b => { b.disabled = true; }); if ($('#ty')) $('#ty').readOnly = true;
    ['#bt', '#bk', '#sw'].forEach(q => { const el = $(q); if (el) el.hidden = true; });
    const words = [...new Map(s.toks.flatMap(k => k.need || []).map(x => [x.id, x])).values()];
    const title = ok => !text ? 'Đáp án' : exact ? '✓ Chính xác' + (pyOnly ? ' (viết bằng pinyin)' : '') : r.near && ok ? '✓ Gần giống đáp án, tạm tính là đúng' : ok ? '✓ Đã tính là đúng' : '✗ Khác đáp án mẫu';
    const flip = ok => ok ? 'Thật ra tôi dịch sai' : 'Câu của tôi cũng đúng nghĩa';
    $('#fb').innerHTML = `<div class="explain trfb">
      <div class="fb" id="vd"></div>
      ${text && !exact && !pyOnly ? `<div class="trme"><span class="muted">Bạn viết:</span> ${parts.map((t, k) => keep[k] ? esc(t) : `<mark>${esc(t)}</mark>`).join(toZh ? '' : ' ')}</div>` : ''}
      <div class="trans"><div style="flex:1"><div class="ex">${trZh(s)}</div><div>${esc(s.vi)}</div></div><button class="ibtn" id="say2" aria-label="Nghe">🔊</button></div>
      ${text && !exact ? `<button class="chip trflip" id="fl"></button>` : ''}
      <details class="trw"><summary>Từ trong câu (${words.length})</summary><div id="tw">${words.map(x => wordRow(x, { lesson: true })).join('')}</div><div class="muted">Từ nào chưa nhớ, bạn bấm ✓ để bỏ đánh dấu và ôn lại.</div></details></div>
      <button class="btn block" id="nx" style="margin-top:12px">${i + 1 < todo.length ? 'Câu tiếp ›' : 'Xem cả đoạn ›'}</button>`;
    const paint = () => { const ok = res[todo[i]], v = $('#vd'); count(); v.textContent = title(ok); v.className = 'fb ' + (!text ? '' : ok ? 'ok' : 'bad'); if ($('#fl')) $('#fl').textContent = flip(ok); };
    paint(); bindWords($('#tw'));
    if ($('#fl')) $('#fl').onclick = () => { mark(!res[todo[i]]); paint(); };
    $('#say2').onclick = () => speak(s.zh); speak(s.zh);
    $('#nx').onclick = () => { i++; draw(); if (i < todo.length) window.scrollTo(0, $('.pgc').offsetTop - 60); }; // chừa thanh trên cùng (khoảng 53px)
    $('#nx').focus({ preventScroll: true });
    $('#nx').scrollIntoView({ block: 'nearest' });
  };

  const finish = () => {
    ttsStop();
    const n = right(), bad = res.map((_, k) => k).filter(k => !res[k]), nx = passNext(sc, dir, p), other = toZh ? 'vi' : 'zh';
    app.innerHTML = `${back(`#/dich/${sc}`, 'Dịch đoạn văn')}<div class="card" style="text-align:center"><div class="muted">${trDir(dir)}</div><div class="score">${n}/${N}</div><p>${n === N ? 'Xuất sắc! 🎉' : n >= N * .7 ? 'Tốt lắm! 👍' : 'Cố gắng thêm nhé! 💪'}</p>
    <div class="row" style="justify-content:center">${bad.length ? '<button class="btn pink" id="redo">Làm lại câu sai</button>' : ''}${nx ? `<a class="btn" href="#/dich/${sc}/${dir}/${nx.p.n}">Đoạn tiếp ›</a>` : ''}</div></div>
    <h2>Cả đoạn</h2>
    <div class="card"><div class="row" style="flex-wrap:nowrap"><b class="pgh">${trZh(p.zt)}</b><span class="spacer"></span><button class="ibtn" id="all" aria-label="Nghe cả đoạn">🔊</button></div>
      <div class="pg full">${para('zh')}</div>
      <div class="pgv"><b>${esc(p.vi)}</b><div class="pg full">${para('vi')}</div></div>
      ${bad.length ? '<div class="muted" style="margin-top:8px">Câu tô hồng là câu cần xem lại.</div>' : ''}</div>
    <a class="btn ghost block" href="#/dich/${sc}/${other}/${p.n}">Dịch đoạn này ${trDir(other)}</a>`;
    window.scrollTo(0, 0);
    $('#all').onclick = () => speak(whole);
    if ($('#redo')) $('#redo').onclick = () => { todo = bad; i = 0; draw(); window.scrollTo(0, 0); };
  };
  draw();
}
