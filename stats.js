(() => {
  const $ = id => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a = {}, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; return e; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DOW = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const MONTHS = ['Th1', 'Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'Th8', 'Th9', 'Th10', 'Th11', 'Th12'];
  const COLORS = { miss: '#E5586B', hit: '#CF8A12', gold: '#F2B84B' };
  let state, range = 7, asTable = false, firstRender = true;
  const tip = $('tip');
  const showTip = (e, t) => { tip.textContent = t; tip.style.display = 'block'; tip.style.left = Math.min(e.clientX + 14, innerWidth - 180) + 'px'; tip.style.top = e.clientY + 14 + 'px'; };
  const hideTip = () => tip.style.display = 'none';
  const fmt = k => { const d = YT.parse(k); return d.getDate() + '/' + (d.getMonth() + 1); };
  const plural = n => n + ' bài';

  const MSG = [
    ['Bắt đầu thôi', () => 'Hôm nay chưa có bài nào. Làm bài đầu tiên nhé!'],
    ['Khởi động nhẹ', (c, g) => 'Còn ' + (g - c) + ' bài nữa là đạt mục tiêu.'],
    ['Vào guồng rồi', (c, g) => 'Đã xong một phần tư, còn ' + (g - c) + ' bài nữa.'],
    ['Qua nửa chặng rồi', (c, g) => 'Chỉ còn ' + (g - c) + ' bài nữa thôi.'],
    ['Đạt mục tiêu hôm nay!', () => 'Bài làm thêm nào cũng là bonus.'],
    ['Vượt mục tiêu!', (c, g) => 'Bạn đã làm nhiều hơn mục tiêu ' + (c - g) + ' bài.']
  ];

  function countUp(node, to) {
    if (reduce || !firstRender || to === 0) { node.textContent = to; return; }
    const t0 = performance.now(), D = 900;
    const step = now => { const p = Math.min(1, (now - t0) / D); node.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  function hero() {
    const { days, goal } = state, c = days[YT.todayKey()] || 0, lv = YT.level(c, goal);
    const st = YT.streaks(days, goal), wk = YT.weekTotal(days, YT.weekStart(new Date())), tot = YT.totals(days).total;
    $('hero-img').src = 'assets/icons/lv' + lv + '.png';
    const d = new Date();
    $('date').textContent = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][d.getDay()] + ', ' + d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
    $('headline').textContent = MSG[lv][0];
    $('sub').textContent = MSG[lv][1](c, goal);
    $('of').textContent = '/ ' + goal;
    countUp($('today'), c);
    const arc = $('arc'), pct = Math.min(1, c / goal);
    arc.classList.toggle('done', c >= goal);
    requestAnimationFrame(() => arc.style.strokeDashoffset = 326.7 * (1 - pct));
    $('chips').innerHTML =
      '<div class="chip' + (st.cur ? ' gold' : '') + '"><b>' + st.cur + ' ngày</b><span>Streak hiện tại</span></div>' +
      '<div class="chip"><b>' + wk + '</b><span>Bài tuần này</span></div>' +
      '<div class="chip"><b>' + tot + '</b><span>Tổng số bài</span></div>';
  }

  function week() {
    const { days, goal } = state, start = YT.weekStart(new Date()), tk = YT.todayKey();
    $('week').innerHTML = DOW.map((n, i) => {
      const k = YT.key(YT.addDays(start, i)), v = days[k] || 0, future = k > tk;
      const cls = 'day' + (k === tk ? ' today' : '') + (v >= goal ? ' hit' : '') + (future ? ' future' : '');
      return '<div class="' + cls + '" title="' + fmt(k) + ': ' + plural(v) + '"><div class="fill" style="height:' + Math.min(100, v / goal * 100) + '%"></div><span class="dn">' + n + '</span><b>' + (future ? '·' : v) + '</b></div>';
    }).join('');
  }

  const topRound = (x, y, w, h, r) => {
    r = Math.min(r, w / 2, h);
    return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z';
  };

  function chart() {
    const { days, goal } = state, today = new Date(), data = [];
    for (let i = range - 1; i >= 0; i--) { const d = YT.addDays(today, -i); data.push([YT.key(d), days[YT.key(d)] || 0]); }
    $('tbl').textContent = asTable ? 'Xem dạng biểu đồ' : 'Xem dạng bảng';
    if (asTable) {
      $('chart').innerHTML = '<table><thead><tr><th>Ngày</th><th class="num">Số bài</th><th class="num">So với mục tiêu</th></tr></thead><tbody>' +
        data.slice().reverse().map(([k, v]) => '<tr><td>' + fmt(k) + '</td><td class="num">' + v + '</td><td class="num">' + (v >= goal ? 'Đạt' : 'Thiếu ' + (goal - v)) + '</td></tr>').join('') + '</tbody></table>';
      return;
    }
    const W = 720, H = 300, L = 34, B = 30, T = 18;
    const max = Math.max(goal, ...data.map(x => x[1]), 1), top = Math.ceil(max * 1.1);
    const bw = (W - L) / data.length, y = v => T + (H - T - B) * (1 - v / top);
    const svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Biểu đồ số bài theo ngày' });
    [0, Math.round(top / 2), top].forEach(v => {
      svg.appendChild(el('line', { x1: L, x2: W, y1: y(v), y2: y(v), stroke: '#3A2428', 'stroke-width': 1, 'stroke-opacity': v === 0 ? 1 : .5 }));
      svg.appendChild(el('text', { x: L - 8, y: y(v) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#A9969A' }, v));
    });
    data.forEach(([k, v], i) => {
      const w = Math.min(34, bw * 0.55), x = L + i * bw + (bw - w) / 2;
      const hit = v >= goal;
      if (v > 0) svg.appendChild(el('path', { d: topRound(x, y(v), w, y(0) - y(v), 5), fill: hit ? COLORS.hit : COLORS.miss }));
      const lab = (range === 7 || i % 3 === (range - 1) % 3);
      if (lab) svg.appendChild(el('text', { x: x + w / 2, y: H - 9, 'text-anchor': 'middle', 'font-size': 11, fill: '#A9969A' }, fmt(k)));
      if (v > 0 && (range === 7 || hit)) svg.appendChild(el('text', { x: x + w / 2, y: y(v) - 6, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: '#F4ECE6' }, v));
      const hot = el('rect', { x: L + i * bw, y: T, width: bw, height: H - T - B, fill: 'transparent' });
      hot.addEventListener('mousemove', e => showTip(e, fmt(k) + ': ' + plural(v) + (hit ? ' (đạt mục tiêu)' : '')));
      hot.addEventListener('mouseleave', hideTip);
      svg.appendChild(hot);
    });
    svg.appendChild(el('line', { x1: L, x2: W, y1: y(goal), y2: y(goal), stroke: COLORS.gold, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', 'pointer-events': 'none' }));
    $('chart').replaceChildren(svg);
  }

  function badges() {
    const list = YT.badges(state.days, state.goal), got = list.filter(b => b.got).length;
    $('bcount').textContent = got + '/' + list.length;
    $('badges').innerHTML = list.map(b => '<li class="badge ' + (b.got ? 'got' : 'lock') + '" title="' + b.desc + (b.got ? ' (đã mở)' : ' (chưa mở)') + '"><div class="ic">' + b.icon + '</div><b>' + b.name + '</b></li>').join('');
  }

  function heat() {
    const { days } = state, start = YT.addDays(YT.weekStart(new Date()), -52 * 7);
    const cell = 13, gap = 3, step = cell + gap, LX = 26, TY = 18;
    const svg = el('svg', { viewBox: '0 0 ' + (LX + 53 * step) + ' ' + (TY + 7 * step), role: 'img', 'aria-label': 'Lịch nhiệt số bài theo ngày' });
    const vals = Object.values(days).filter(v => v > 0).sort((a, b) => a - b);
    const q = p => vals.length ? vals[Math.min(vals.length - 1, Math.floor(p * vals.length))] : 1;
    const th = [q(0.25), q(0.5), q(0.75)];
    const level = v => v === 0 ? 0 : v <= th[0] ? 1 : v <= th[1] ? 2 : v <= th[2] ? 3 : 4;
    ['T2', 'T4', 'T6'].forEach((n, i) => svg.appendChild(el('text', { x: 0, y: TY + i * 2 * step + 11, class: 'dlabel' }, n)));
    const tk = YT.todayKey();
    let lastM = -1;
    for (let w = 0; w < 53; w++) {
      const first = YT.addDays(start, w * 7);
      if (first.getMonth() !== lastM && first.getDate() <= 7) { svg.appendChild(el('text', { x: LX + w * step, y: 11, class: 'mlabel' }, MONTHS[first.getMonth()])); lastM = first.getMonth(); }
      for (let d = 0; d < 7; d++) {
        const dt = YT.addDays(start, w * 7 + d), k = YT.key(dt);
        if (k > tk) continue;
        const v = days[k] || 0;
        const r = el('rect', { x: LX + w * step, y: TY + d * step, width: cell, height: cell, rx: 3, class: 'c' + level(v) });
        r.addEventListener('mousemove', e => showTip(e, k.split('-').reverse().join('/') + ': ' + plural(v)));
        r.addEventListener('mouseleave', hideTip);
        svg.appendChild(r);
      }
    }
    $('heat').replaceChildren(svg);
  }

  function weeks() {
    const { days, goal } = state, start = YT.weekStart(new Date()), rows = [];
    for (let i = 0; i < 8; i++) { const s = YT.addDays(start, -7 * i); rows.push([s, YT.weekTotal(days, s)]); }
    const max = Math.max(1, goal * 7, ...rows.map(r => r[1]));
    $('weeks').innerHTML = rows.map(([s, t], i) => '<div class="wrow' + (i === 0 ? ' cur' : '') + '"><span>' + fmt(YT.key(s)) + ' – ' + fmt(YT.key(YT.addDays(s, 6))) + (i === 0 ? ' (nay)' : '') +
      '</span><span class="bar"><i style="width:' + (t / max * 100) + '%"></i></span><b>' + t + '</b></div>').join('');
  }

  function settings() {
    if (document.activeElement !== $('goal')) $('goal').value = state.goal;
    $('sound').checked = state.sound !== false;
    $('fx').value = state.fx || 'full';
  }

  async function refresh() {
    state = await YT.load();
    hero(); week(); chart(); badges(); heat(); weeks(); settings();
    firstRender = false;
  }

  document.querySelectorAll('#range button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#range button').forEach(x => x.classList.remove('on'));
    b.classList.add('on'); range = +b.dataset.n; chart();
  }));
  $('tbl').addEventListener('click', () => { asTable = !asTable; chart(); });
  const setGoal = v => { v = Math.max(1, Math.min(999, v | 0)); chrome.storage.local.set({ goal: v }); };
  $('goal').addEventListener('change', () => setGoal(parseInt($('goal').value, 10) || state.goal));
  $('gm').addEventListener('click', () => setGoal(state.goal - 1));
  $('gp').addEventListener('click', () => setGoal(state.goal + 1));
  $('sound').addEventListener('change', () => chrome.storage.local.set({ sound: $('sound').checked }));
  $('fx').addEventListener('change', () => chrome.storage.local.set({ fx: $('fx').value }));
  $('export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ goal: state.goal, days: state.days }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'youpass-tracker-' + YT.todayKey() + '.json'; a.click();
  });
  $('import').addEventListener('click', () => $('file').click());
  $('file').addEventListener('change', async () => {
    try {
      const j = JSON.parse(await $('file').files[0].text());
      if (!j.days || typeof j.days !== 'object') throw 0;
      const days = {};
      for (const [k, v] of Object.entries(j.days)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Number.isFinite(+v) && +v > 0) days[k] = Math.floor(+v);
      await chrome.storage.local.set({ days, ...(j.goal >= 1 ? { goal: Math.floor(j.goal) } : {}) });
      $('msg').textContent = 'Đã nhập ' + Object.keys(days).length + ' ngày.';
    } catch (e) { $('msg').textContent = 'File JSON không hợp lệ. Hãy chọn file đã xuất từ tiện ích này.'; }
    $('file').value = '';
  });
  chrome.storage.onChanged.addListener(refresh);
  refresh();
})();
