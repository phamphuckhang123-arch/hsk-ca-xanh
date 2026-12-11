'use strict';
/* ========== Dịch câu Việt ↔ Trung từ những từ đã thuộc ==========
   Câu nằm trong js/sentences.js, đã tách sẵn thành từ nên biết câu nào chỉ gồm từ đã thuộc.
   Câu còn từ lạ xếp sau và kèm gợi ý. File này chỉ khai báo hàm; app.js gọi transView() khi vào #/dich. */
const TR_N = 10; // số câu mỗi lượt
let TR = null;   // câu đã phân tích, tạo ở lần dùng đầu

const trHan = t => [...t].filter(isHan).join('');
// pinyin không dấu để chấm khi người học gõ pinyin thay cho chữ Hán (ü, v coi như u)
const trPlain = t => t.toLowerCase().normalize('NFD').replace(/v/g, 'u').replace(/[^a-z]/g, '');
// Tiếng Việt: bỏ hoa thường, dấu câu và khác biệt đặt dấu (hoà/hòa) trước khi so
const trViNorm = t => t.toLowerCase().normalize('NFD').replace(/[^\p{L}\p{M}\d\s]/gu, ' ').trim().split(/\s+/).filter(Boolean)
  .map(w => w.replace(/[̣̀́̃̉]/g, '') + (w.match(/[̣̀́̃̉]/) || [''])[0]);

// (các bảng dưới đây được chuẩn hóa cùng cách với câu người học gõ)
const trN = t => trViNorm(t).join(' ');

function trData() {
  if (TR) return TR;
  const by = {}, ext = {};
  WORDS.forEach(x => (by[x.w] = by[x.w] || []).push(x));
  [3, 2, 1].forEach(b => LESSONS[b].forEach(l => l.ext.forEach(x => { ext[x.w] = x; })));
  // need = các từ phải thuộc để hiểu từ này; null = từ ngoài đề cương, luôn cần gợi ý
  const tok = raw => {
    const m = raw.match(/^([㐀-鿿]+)(?:\{(\d)\})?(.*)$/), w = m[1], end = m[3], nm = SENT_NAMES[w];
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
  SENT.forEach(s => s[2].split(' ').forEach((t, i, a) => { if (!starts(a, i) && cap(t)) proper.add(bare(t)); }));
  TR = SENT.map(r => {
    const toks = r[1].split(' ').map(tok), orders = [toks].concat((r[3] || []).map(v => v.split(' ').map(tok)));
    const t = trTimeMove(toks); if (t) orders.push(t);
    const syl = o => o.map(k => k.syl || '').join('');
    return {
      key: trHan(r[1]), toks, zh: toks.map(k => k.w + k.end).join(''), vi: r[2].replace(/_/g, ' '),
      viToks: r[2].split(' ').map((x, i, a) => { const w = bare(x); return (starts(a, i) && !proper.has(w) && !/_\p{Lu}/u.test(w) ? w[0].toLowerCase() + w.slice(1) : w).replace(/_/g, ' '); }),
      accept: new Set(orders.map(o => o.map(k => k.w).join(''))), acceptPy: new Set(orders.map(o => trPlain(syl(o)))),
      lv: Math.max(r[0] / 100 | 0, ...toks.map(k => k.need ? Math.max(0, ...k.need.map(x => x.lv)) : 0)),
    };
  });
  return TR;
}
// Từ chỉ thời gian đứng trước hay sau chủ ngữ đều đúng: 明天我去 = 我明天去
function trTimeMove(a) {
  const T = /^(今天|明天|昨天|后天|前天|现在|早上|上午|中午|下午|晚上|今年|明年|去年|后年|前年|周末|平时|最近|以前|以后|后来|刚才)$/, S = /^(我|你|您|他|她|我们|你们|他们|她们|大家)$/;
  const sub = k => k && (S.test(k.w) || k.name) && !k.end, time = k => k && T.test(k.w) && !k.end;
  const run = i => { let n = i; while (time(a[n])) n++; return n; };
  if (sub(a[0])) { const n = run(1); if (n > 1 && n < a.length) return [...a.slice(1, n), a[0], ...a.slice(n)]; }
  const n = run(0); if (n > 0 && sub(a[n]) && n + 1 < a.length) return [a[n], ...a.slice(0, n), ...a.slice(n + 1)];
  return null;
}

/* ----- Chọn câu ----- */
const trKnown = k => !!k.need && k.need.every(x => known.has(wkey(x)));
// Các câu có ít nhất một từ đã thuộc (của cấp đang chọn), kèm danh sách từ chưa thuộc
function trPool(sc) {
  const out = [];
  trData().forEach(s => {
    if (sc && s.lv !== sc) return;
    const unk = [], seen = new Set(), at = k => !sc || (k.need || []).some(x => x.lv === sc); let hit = false;
    const low = !s.toks.some(at); // câu ngữ pháp của cấp này nhưng chỉ dùng từ cấp dưới
    s.toks.forEach(k => {
      if (k.name || seen.has(k.w)) return; seen.add(k.w);
      if (!trKnown(k)) unk.push(k); else if (low || at(k)) hit = true;
    });
    if (hit) out.push({ s, unk });
  });
  return out;
}
// Ưu tiên: câu từng sai → câu toàn từ đã thuộc chưa làm → câu đúng đã lâu → câu có thêm từ lạ
function trPick(sc, dir) {
  const st = store.get('tr', {}), today = Date.now() / 864e5;
  const c = trPool(sc).map(r => {
    const h = st[dir + r.s.key];
    let cost = r.unk.length * 10 + Math.random() * 3 + (r.s.toks.length < 2 ? 5 : 0);
    if (h) cost += h[0] ? 6 + Math.max(0, 8 - (today - h[1])) : -5;
    return { r, cost };
  }).sort((a, b) => a.cost - b.cost).slice(0, 120);
  const out = [], used = {};
  while (out.length < TR_N && c.length) { // bớt các câu cùng luyện một từ trong một lượt
    let bi = 0, bc = Infinity;
    c.forEach((x, i) => { const v = x.cost + Math.min(6, x.r.s.toks.reduce((n, k) => n + (used[k.w] || 0), 0) * 0.8); if (v < bc) { bc = v; bi = i; } });
    const r = c.splice(bi, 1)[0].r; out.push(r); r.s.toks.forEach(k => { used[k.w] = (used[k.w] || 0) + 1; });
  }
  return out.sort((a, b) => a.s.toks.length - b.s.toks.length);
}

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

function transView(p) {
  const sc = [1, 2, 3].includes(+p[1]) ? +p[1] : 0;
  return p[2] === 'zh' || p[2] === 'vi' ? transRun(sc, p[2]) : transMenu(sc);
}
const trSeg = (cur, list) => `<div class="seg">${list.map(([v, t]) => `<button data-v="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${t}</button>`).join('')}</div>`;

function transMenu(sc, undo) {
  const ws = sc ? LV_WORDS[sc] : WORDS, k = knownCount(ws), pool = trPool(sc), ready = pool.filter(r => !r.unk.length), st = store.get('tr', {});
  const done = d => ready.filter(r => (st[d + r.s.key] || [])[0]).length;
  const tile = (d, ic, sub) => `<a class="tile" href="#/dich/${sc}/${d}"><span class="ic">${ic}</span><b>${trDir(d)}</b><span class="muted">${sub}</span>${ready.length ? `<div class="bar"><i style="width:${done(d) / ready.length * 100}%"></i></div><span class="muted">Đã dịch đúng ${done(d)}/${ready.length}</span>` : ''}</a>`;
  // Người học HSK 2–3 hay bỏ qua ✓ của cấp dưới, khiến câu nào cũng còn từ lạ (我, 的, 是…): mời đánh dấu cả cấp
  const low = [1, 2].find(l => l < (sc || 3) && knownCount(LV_WORDS[l]) < LV_WORDS[l].length * 0.6 && [2, 3].some(h => h > l && knownCount(LV_WORDS[h]) >= 5));
  const how = 'Học xong bài nào, bạn vào bài đó bấm ✓ cạnh từng từ hoặc nút “Thuộc cả bài”; bấm “Đã thuộc” khi ôn thẻ ghi nhớ cũng được tính.';
  app.innerHTML = `${sc ? back(`#/l/${sc}`, 'HSK ' + sc) : back('#/', 'Trang chủ')}<h1>Dịch câu Việt ↔ Trung</h1>
  <div class="fld" style="margin-top:0">Từ đã thuộc của<div id="sc">${trSeg(sc, [[0, 'Tất cả'], [1, 'HSK 1'], [2, 'HSK 2'], [3, 'HSK 3']])}</div></div>
  ${undo ? `<div class="card row" style="margin-top:14px"><span style="flex:1">Đã đánh dấu thuộc cả HSK ${undo.l} (thêm ${undo.add.length} từ).</span><button class="chip lt" data-undo>↩ Hoàn tác</button></div>` : ''}
  ${low ? `<div class="card" style="margin-top:14px;border:2px solid var(--pink-s)"><b>Bạn đã thuộc HSK ${low} rồi phải không?</b><div class="muted" style="margin:4px 0 10px">Câu nào cũng có từ HSK ${low}${low === 1 ? ' (我, 的, 是…)' : ''}, mà bạn mới đánh dấu thuộc ${knownCount(LV_WORDS[low])}/${LV_WORDS[low].length} từ, nên phần lớn câu bị tính là còn từ mới.</div><button class="btn block" data-low="${low}">✓ Đánh dấu thuộc cả HSK ${low}</button></div>` : ''}
  ${!pool.length ? `<div class="card" style="margin-top:14px;text-align:center"><div style="font-size:44px">🐟</div><b>Chưa có từ nào được đánh dấu đã thuộc${sc ? ' ở HSK ' + sc : ''}</b>
    <p class="muted">Bài dịch lấy câu theo những từ bạn đã thuộc. ${how}</p>
    <a class="btn block" href="#/l/${sc || 1}/vocab">Đến danh sách bài HSK ${sc || 1}</a></div>`
    : `<div class="card" style="margin-top:14px"><b>${ready.length} câu</b> chỉ gồm những từ bạn đã thuộc <span class="muted">(${k} từ${sc ? " HSK " + sc : ""})</span>.
    ${ready.length < 30 ? `<div class="muted" style="margin-top:6px">${ready.length < TR_N ? 'Chưa đủ 10 câu nên sẽ có thêm câu chứa từ mới, kèm gợi ý nghĩa. ' : ''}${how} Thuộc càng nhiều từ thì càng nhiều câu.</div>` : ''}</div>
  <div class="grid">${tile('zh', '✍️', 'Đọc câu tiếng Việt, viết câu tiếng Trung')}${tile('vi', '📖', 'Đọc câu tiếng Trung, viết câu tiếng Việt')}</div>
  <div class="fld">Cách trả lời<div id="md">${trSeg(store.get('trmode', 'tile'), [['tile', '🧩 Ghép từ'], ['type', '⌨️ Tự gõ']])}</div></div>`}`;
  app.onclick = e => {
    const m = e.target.closest('[data-low]');
    if (m) { const l = +m.dataset.low, add = LV_WORDS[l].map(wkey).filter(x => !known.has(x)); add.forEach(x => known.add(x)); saveKnown(); return transMenu(sc, { l, add }); }
    if (undo && e.target.closest('[data-undo]')) { undo.add.forEach(x => known.delete(x)); saveKnown(); return transMenu(sc); }
    const b = e.target.closest('[data-v]'); if (!b) return;
    if (b.closest('#sc')) return location.replace('#/dich/' + b.dataset.v);
    store.set('trmode', b.dataset.v); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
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
const trNumVi = t => t.replace(/\d+/g, d => {
  const C = 'không một hai ba bốn năm sáu bảy tám chín'.split(' '), n = +d; if (n > 99) return d;
  const a = n / 10 | 0, b = n % 10; if (!a) return C[b];
  return (a === 1 ? 'mười' : C[a] + ' mươi') + (!b ? '' : ' ' + (b === 5 ? 'lăm' : b === 1 && a > 1 ? 'mốt' : C[b]));
});
// Những cách viết khác nhau nhưng cùng nghĩa
const trZhNorm = t => trHan(trNumZh(t)).replace(/没有/g, '没').replace(/([这那哪])儿/g, '$1里').replace(/星期日/g, '星期天');
const TR_SAME = { cuốn: 'quyển', chiếc: 'cái', trái: 'quả', mình: 'tôi', tớ: 'tôi', cậu: 'bạn', má: 'mẹ', trễ: 'muộn', nha: 'nhé', vậy: 'thế', đó: 'đấy', hoặc: 'hay' };
const TR_TIME = /(^| )((?:buổi )?(?:sáng|trưa|chiều|tối|đêm) (?:nay|mai|qua|kia)|(?:hôm|ngày) (?:nay|mai|qua|kia|kìa)|bây giờ|buổi (?:sáng|trưa|chiều|tối)|(?:năm|tháng|tuần) (?:nay|này|sau|trước|ngoái)|cuối tuần(?: này| sau| trước)?|chủ nhật)(?= |$)/;
// Từ đệm, thiếu hoặc thừa cũng không đổi nghĩa
const TR_MINOR = new Set('của là thì mà đã rồi à ạ nhé thế đấy cái con quyển quả những các rất lắm quá ở vào nó hả'.split(' '));
const TR_SAME_N = Object.fromEntries(Object.entries(TR_SAME).map(e => e.map(trN))), TR_MINOR_N = new Set([...TR_MINOR].map(trN));
const TR_TIME_N = new RegExp(TR_TIME.source.replace(/[\p{L}\p{M}]+/gu, w => trN(w)), '');
// Cụm chỉ thời gian đứng đầu hay cuối câu đều được, nên dời hết về cuối trước khi so
function trViCanon(t) {
  const a = trViNorm(trNumVi(t)).map(w => TR_SAME_N[w] || w).join(' '), m = a.match(TR_TIME_N);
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
function transRun(sc, dir, redo) {
  const qs = redo || trPick(sc, dir); if (!qs.length) return location.replace('#/dich/' + sc);
  const toZh = dir === 'zh', st = store.get('tr', {}), res = []; let i = 0;
  const right = () => res.filter(Boolean).length;
  const mark = ok => { res[i] = ok; st[dir + qs[i].s.key] = [ok ? 1 : 0, Math.round(Date.now() / 864e5 * 100) / 100]; store.set('tr', st); };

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
    for (const r of shuffle(trData().filter(x => x.lv <= s.lv))) { const t = pick(r.viToks, 1)[0]; if (!inS.has(t.toLowerCase()) && !TR_MINOR.has(t.toLowerCase())) { inS.add(t.toLowerCase()); bag.push(t); } if (bag.length >= n) break; }
    return shuffle(s.viToks.concat(bag).map(t => ({ t, h: esc(t) })));
  };

  const draw = () => {
    if (i >= qs.length) return finish();
    const { s, unk } = qs[i], mode = store.get('trmode', 'tile');
    const hints = unk.concat(s.toks.filter((k, a) => k.name && s.toks.findIndex(y => y.w === k.w) === a));
    app.innerHTML = `${back(`#/dich/${sc}`, 'Dịch câu')}
    <div class="row"><b>${trDir(dir)}</b><span class="spacer"></span><span class="muted" id="cnt">${i + 1}/${qs.length} · Đúng ${right()}</span></div>
    <div class="bar"><i style="width:${i / qs.length * 100}%"></i></div>
    <div class="card" style="margin-top:12px">
      <div class="row" style="flex-wrap:nowrap"><span class="muted">Dịch sang tiếng ${toZh ? 'Trung' : 'Việt'}</span><span class="spacer"></span><button class="chip trmode" id="sw">${mode === 'tile' ? '⌨️ Tự gõ' : '🧩 Ghép từ'}</button></div>
      <div class="trp">${toZh ? esc(s.vi) : `<div style="flex:1">${trZh(s)}</div><button class="ibtn" id="say" aria-label="Nghe">🔊</button>`}</div>
      ${hints.length ? `<div class="hints">${hints.map(k => `<span class="hint"><b>${esc(k.w)}</b> ${esc(k.info.py)} · ${esc(k.info.vi)}</span>`).join('')}</div>` : ''}
      ${mode === 'tile' ? `<div class="tokens ans" id="an"></div><div class="tokens" id="bk"></div>`
        : `<textarea id="ty" class="trin" rows="2" lang="${toZh ? 'zh-CN' : 'vi'}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${toZh ? 'Gõ chữ Hán, hoặc pinyin không dấu' : 'Gõ câu tiếng Việt'}"></textarea>`}
      <div class="row trbtn" id="bt"><button class="btn ghost" id="sk">Xem đáp án</button><button class="btn" id="ck" disabled>Kiểm tra</button></div>
      <div id="fb"></div></div>`;
    if ($('#say')) $('#say').onclick = () => speak(s.zh);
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
      const ty = $('#ty'); ty.focus();
      ty.oninput = () => { $('#ck').disabled = !ty.value.trim(); };
      ty.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); if (ty.value.trim()) $('#ck').click(); } };
      answer = () => ty.value.trim(); parts = () => toZh ? [...answer()].filter(c => !/\s/.test(c)) : answer().split(/\s+/);
    }
    $('#ck').onclick = () => show(s, answer(), parts(), mode);
    $('#sk').onclick = () => show(s, '', [], mode);
  };

  // Hiện kết quả: đáp án, chỗ khác nhau, từng từ trong câu
  const show = (s, text, parts, mode) => {
    const r = text ? trJudge(s, dir, text, mode === 'tile') : { ok: false };
    const ref = toZh ? (mode === 'tile' ? s.toks.map(k => k.w) : [...trHan(s.zh)]) : (mode === 'tile' ? s.viToks : s.vi.split(' '));
    const nz = t => toZh ? t : trViNorm(t).join(' ');
    const keep = trDiff(parts.map(nz), ref.map(nz)), exact = r.ok && !r.near;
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
      <button class="btn block" id="nx" style="margin-top:12px">${i + 1 < qs.length ? 'Câu tiếp ›' : 'Xem kết quả'}</button>`;
    const paint = () => { $('#cnt').textContent = `${i + 1}/${qs.length} · Đúng ${right()}`; const v = $('#vd'); v.textContent = title(res[i]); v.className = 'fb ' + (!text ? '' : res[i] ? 'ok' : 'bad'); if ($('#fl')) $('#fl').textContent = flip(res[i]); };
    paint(); bindWords($('#tw'));
    if ($('#fl')) $('#fl').onclick = () => { mark(!res[i]); paint(); };
    $('#say2').onclick = () => speak(s.zh); speak(s.zh);
    $('#nx').onclick = () => { i++; draw(); window.scrollTo(0, 0); };
    $('#nx').focus({ preventScroll: true });
    $('#nx').scrollIntoView({ block: 'nearest' });
  };

  const finish = () => {
    ttsStop();
    const n = right(), bad = qs.filter((_, k) => !res[k]);
    app.innerHTML = `${back(`#/dich/${sc}`, 'Dịch câu')}<div class="card" style="text-align:center"><div class="muted">${trDir(dir)}</div><div class="score">${n}/${qs.length}</div><p>${n === qs.length ? 'Xuất sắc! 🎉' : n >= qs.length * .7 ? 'Tốt lắm! 👍' : 'Cố gắng thêm nhé! 💪'}</p>
    <div class="row" style="justify-content:center"><button class="btn" id="more">Dịch câu khác</button>${bad.length ? '<button class="btn pink" id="redo">Làm lại câu sai</button>' : ''}</div></div>
    ${bad.length ? `<h2>Câu cần xem lại</h2><div class="card gp" id="rv">${bad.map(({ s }) => `<div class="ex"><div class="row" style="flex-wrap:nowrap"><div style="flex:1">${trZh(s)}</div><button class="ibtn" data-say="${esc(s.zh)}" aria-label="Nghe">🔊</button></div><div class="vi">${esc(s.vi)}</div></div>`).join('')}</div>` : ''}`;
    window.scrollTo(0, 0);
    $('#more').onclick = () => transRun(sc, dir);
    if ($('#redo')) { $('#redo').onclick = () => transRun(sc, dir, bad); $('#rv').onclick = e => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); }; }
  };
  draw();
}
