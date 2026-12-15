(() => {
  if (window.__ytTrackerLoaded) return;
  window.__ytTrackerLoaded = true;

  const EMOJI = ['😴', '🙂', '😎', '😃', '🤩', '🔥'];
  const QUOTES = [
    'Tuyệt vời, thêm một bài nữa!', 'Từng bước nhỏ, tiến xa lắm!', 'Giữ nhịp này nhé!',
    'Bạn đang làm rất tốt!', 'Kiên trì là chìa khóa!', 'Một bài xong, một bước gần mục tiêu!',
    'Quá đỉnh, tiếp tục nào!', 'Não bạn vừa mạnh thêm một chút!'
  ];
  const GOAL_QUOTES = ['🎉 Đạt mục tiêu hôm nay rồi!', '🏆 Hoàn thành mục tiêu, quá xuất sắc!'];
  const OVER_QUOTES = ['🔥 Vượt mục tiêu rồi, bùng nổ!', '🚀 Bonus thêm bài, đỉnh thật!'];

  const host = document.createElement('div');
  host.id = 'yt-tracker-host';
  host.style.cssText = 'all:initial;position:fixed;z-index:2147483647;display:none;';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
    <style>
      :host { font-family: system-ui, sans-serif; }
      .wrap { font-family: 'Be Vietnam Pro', system-ui, sans-serif; position: relative; width: 84px; user-select: none; touch-action: none; }
      .btn { width: 84px; height: 84px; border-radius: 50%; border: 3px solid #6c5ce7; background: #fff;
             box-shadow: 0 4px 14px rgba(0,0,0,.28); cursor: pointer; display: flex; align-items: center;
             justify-content: center; padding: 0; overflow: hidden; transition: transform .12s; }
      .btn:active { transform: scale(.92); }
      .btn img { width: 100%; height: 100%; object-fit: contain; }
      .btn .emoji { font-size: 44px; line-height: 1; }
      .badge { position: absolute; left: 50%; bottom: -10px; transform: translateX(-50%); background: #6c5ce7; color: #fff;
               font-size: 13px; font-weight: 700; border-radius: 12px; padding: 2px 10px; cursor: pointer; white-space: nowrap; }
      .badge.done { background: #00b894; }
      .mini { position: absolute; top: -6px; width: 22px; height: 22px; border-radius: 50%; border: none; cursor: pointer;
              background: #2d3436; color: #fff; font-size: 13px; line-height: 22px; padding: 0;
              opacity: 0; pointer-events: none; transform: scale(.6); transition: opacity .15s, transform .15s; }
      .wrap:hover .mini { opacity: .9; pointer-events: auto; transform: scale(1); }
      .wrap:hover .mini:hover { opacity: 1; }
      .minus { left: -6px; } .stats { right: -6px; }
      .toast { position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, -8px); background: #2d3436; color: #fff;
               padding: 6px 12px; border-radius: 10px; font-size: 13px; white-space: nowrap; opacity: 0; pointer-events: none;
               transition: opacity .2s; }
      .toast.show { opacity: 1; }
      .btn.bounce { animation: bounce .45s cubic-bezier(.3,1.6,.4,1); }
      .btn.glow { animation: glow 1.4s ease-out; }
      @keyframes bounce { 0% { transform: scale(.85); } 50% { transform: scale(1.14) rotate(-3deg); } 100% { transform: scale(1); } }
      @keyframes glow { 0% { box-shadow: 0 0 0 0 rgba(242,184,75,.9); } 100% { box-shadow: 0 0 0 34px rgba(242,184,75,0); } }
      .plus { position: absolute; left: 50%; top: 0; transform: translateX(-50%); pointer-events: none; font: 800 24px 'Baloo 2', system-ui, sans-serif;
        color: #F2B84B; -webkit-text-stroke: 5px #4a0d16; paint-order: stroke fill; animation: rise 1s ease-out forwards; }
      @keyframes rise { 0% { transform: translate(-50%, 10px) scale(.6); opacity: 0; } 20% { opacity: 1; transform: translate(-50%, -10px) scale(1.15); }
        100% { transform: translate(-50%, -64px) scale(1); opacity: 0; } }
      .p { position: absolute; left: 42px; top: 42px; width: 8px; height: 8px; border-radius: 2px; pointer-events: none;
           animation: fly 0.9s ease-out forwards; }
      @keyframes fly { to { transform: translate(var(--dx), var(--dy)) rotate(var(--r)); opacity: 0; } }
    </style>
    <div class="wrap">
      <div class="toast"></div>
      <button class="mini minus" title="Trừ 1 bài (nhấn nhầm)">−</button>
      <button class="mini stats" title="Mở thống kê">📊</button>
      <button class="btn" title="Bấm khi xong 1 bài, kéo để di chuyển"></button>
      <div class="badge" title="Bấm để đổi mục tiêu ngày">0/5</div>
    </div>`;
  document.documentElement.appendChild(host);

  // Font Baloo 2: @font-face không chạy trong Shadow DOM nên nạp ở cấp document
  if (!document.getElementById('yt-fonts')) {
    const l = document.createElement('link');
    l.id = 'yt-fonts'; l.rel = 'stylesheet'; l.href = chrome.runtime.getURL('fonts.css');
    document.head.appendChild(l);
  }

  // Lớp phủ toàn màn hình cho chữ lớn + pháo hoa (không chặn chuột)
  const ovHost = document.createElement('div');
  ovHost.id = 'yt-tracker-fx';
  ovHost.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;';
  const ov = ovHost.attachShadow({ mode: 'open' });
  ov.innerHTML = `
    <style>
      .stage { position: fixed; inset: 0; display: grid; place-items: center; pointer-events: none; }
      .rays { position: absolute; width: 90vmin; height: 90vmin; border-radius: 50%; opacity: 0;
        background: repeating-conic-gradient(from 0deg, rgba(242,184,75,.55) 0 7deg, transparent 7deg 20deg);
        -webkit-mask: radial-gradient(circle, #000 0, transparent 68%); mask: radial-gradient(circle, #000 0, transparent 68%);
        animation: spin 6s linear infinite, rayin 2.6s ease-out forwards; }
      .big { position: relative; text-align: center; font-family: 'Baloo 2', system-ui, sans-serif; font-weight: 800; line-height: 1.02;
        font-size: clamp(34px, 9vmin, 96px); color: #F2B84B; -webkit-text-stroke: 10px #4a0d16; paint-order: stroke fill;
        text-shadow: 0 8px 0 #4a0d16, 0 0 40px rgba(215,38,61,.8); letter-spacing: .5px; padding: 0 16px;
        animation: pop 2.6s cubic-bezier(.2,1.4,.3,1) forwards; }
      .big small { display: block; font-size: .42em; color: #F4ECE6; -webkit-text-stroke: 7px #4a0d16; margin-top: 4px; }
      .big.red { color: #ff6b81; }
      .big.mid { font-size: clamp(28px, 6.5vmin, 64px); }
      @keyframes pop { 0% { transform: scale(.2) rotate(-6deg); opacity: 0; } 14% { transform: scale(1.18) rotate(2deg); opacity: 1; }
        24% { transform: scale(1) rotate(0); } 80% { transform: scale(1.02); opacity: 1; } 100% { transform: scale(1.08) translateY(-30px); opacity: 0; } }
      @keyframes rayin { 0% { opacity: 0; transform: scale(.4); } 20% { opacity: 1; } 100% { opacity: 0; transform: scale(1.1); } }
      @keyframes spin { to { rotate: 360deg; } }
      canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; }
    </style><div class="stage"></div>`;
  document.documentElement.appendChild(ovHost);
  const stage = ov.querySelector('.stage');

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  // Khi tiện ích được tải lại, content script cũ trên tab vẫn còn nhưng mất kết nối với extension
  const alive = () => { try { return !!chrome.runtime.id; } catch (e) { return false; } };
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function banner(html, { cls = '', rays = false, ms = 2600 } = {}) {
    const wrapEl = document.createElement('div');
    wrapEl.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;';
    wrapEl.innerHTML = (rays ? '<div class="rays"></div>' : '') + '<div class="big ' + cls + '">' + html + '</div>';
    stage.appendChild(wrapEl);
    setTimeout(() => wrapEl.remove(), ms);
    return sleep(ms - 500);
  }

  function fireworks(bursts = 7, ms = 3200) {
    const cv = document.createElement('canvas');
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    stage.appendChild(cv);
    const g = cv.getContext('2d'); g.scale(dpr, dpr);
    const COL = ['#ff4d6d', '#F2B84B', '#ffffff', '#ff8fa3', '#ffd166', '#D7263D'];
    let parts = [], t0 = performance.now(), launched = 0;
    function burst() {
      const x = innerWidth * (0.15 + Math.random() * 0.7), y = innerHeight * (0.15 + Math.random() * 0.4), col = COL[(Math.random() * COL.length) | 0];
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * Math.PI * 2, s = 1.5 + Math.random() * 5.5;
        parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, c: Math.random() < .25 ? '#fff' : col });
      }
    }
    (function frame(now) {
      const t = now - t0;
      while (launched < bursts && t > launched * (ms - 1200) / bursts) { burst(); launched++; }
      g.clearRect(0, 0, innerWidth, innerHeight);
      parts = parts.filter(p => p.life > 0);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.012;
        g.globalAlpha = Math.max(0, p.life); g.fillStyle = p.c;
        g.beginPath(); g.arc(p.x, p.y, 2.4 * p.life + .6, 0, 6.283); g.fill();
      }
      if (t < ms || parts.length) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }

  const $ = s => root.querySelector(s);
  const wrap = $('.wrap'), btn = $('.btn'), badge = $('.badge'), toast = $('.toast');

  let state = null, lastLevel = -1, toastTimer = null, imgFailed = {};

  const count = () => (state.days[YT.todayKey()] || 0);

  function render() {
    if (!state) return;
    const c = count(), g = state.goal, lv = YT.level(c, g);
    if (lv !== lastLevel || btn.dataset.lv === undefined) {
      lastLevel = lv; btn.dataset.lv = lv;
      btn.innerHTML = '';
      if (imgFailed[lv]) {
        btn.innerHTML = '<span class="emoji">' + EMOJI[lv] + '</span>';
      } else {
        const img = new Image();
        img.src = chrome.runtime.getURL('assets/icons/lv' + lv + '.png');
        img.draggable = false;
        img.onerror = () => { imgFailed[lv] = true; btn.innerHTML = '<span class="emoji">' + EMOJI[lv] + '</span>'; };
        btn.appendChild(img);
      }
    }
    badge.textContent = c + '/' + g;
    badge.classList.toggle('done', c >= g);
    host.style.display = state.widget.visible ? 'block' : 'none';
    if (state.widget.x != null) {
      host.style.left = Math.min(Math.max(0, state.widget.x), innerWidth - 90) + 'px';
      host.style.top = Math.min(Math.max(0, state.widget.y), innerHeight - 100) + 'px';
      host.style.right = host.style.bottom = 'auto';
    } else {
      host.style.right = '24px'; host.style.bottom = '48px';
    }
  }

  let tick;
  function orphaned() {
    if (alive()) return false;
    clearInterval(tick);
    say('Tiện ích vừa được cập nhật. Hãy tải lại trang (F5).');
    return true;
  }
  async function refresh() { if (orphaned()) return; state = await YT.load(); render(); }

  function say(text) {
    toast.textContent = text; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function confetti(n) {
    const colors = ['#ff7675', '#fdcb6e', '#55efc4', '#74b9ff', '#a29bfe', '#fd79a8'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('div');
      p.className = 'p';
      const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * (n > 20 ? 110 : 60);
      p.style.setProperty('--dx', Math.cos(a) * d + 'px');
      p.style.setProperty('--dy', Math.sin(a) * d - 20 + 'px');
      p.style.setProperty('--r', Math.random() * 720 + 'deg');
      p.style.background = colors[i % colors.length];
      wrap.appendChild(p);
      setTimeout(() => p.remove(), 1000);
    }
  }

  let actx;
  function play(notes, step = 0.11, type = 'sine') {
    try {
      actx = actx || new AudioContext();
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * step;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.45);
      });
    } catch (e) {}
  }
  const SND = { one: [880], half: [660, 880], goal: [523, 659, 784, 1047, 1319], bonus: [988, 1175, 1568], streak: [784, 988, 1175, 1568] };

  const pick = a => a[Math.floor(Math.random() * a.length)];

  const STREAK_MARKS = [3, 7, 14, 30];

  // Các mốc 25%, 50%, 75% (trừ mốc trùng nhau hoặc trùng mục tiêu khi mục tiêu nhỏ) và 100%
  const STEPS = [
    { id: 'q25', pct: 0.25, title: 'Khởi động tốt!', sub: 'Đã xong một phần tư', cls: 'mid red', conf: 16, snd: [660] },
    { id: 'q50', pct: 0.5, title: 'Nửa chặng đường!', sub: 'Đã đi được một nửa', cls: 'mid red', conf: 24, snd: [660, 880] },
    { id: 'q75', pct: 0.75, title: 'Sắp tới đích rồi!', sub: 'Chỉ còn một phần tư nữa', cls: 'mid', conf: 32, snd: [660, 880, 1100] }
  ];
  function milestones(g) {
    const out = [];
    for (const s of STEPS) {
      const t = Math.ceil(g * s.pct);
      if (t >= g) continue;                       // trùng mốc 100%
      const i = out.findIndex(o => o.t === t);   // trùng mốc thấp hơn: giữ mốc cao hơn
      if (i >= 0) out.splice(i, 1);
      out.push({ ...s, t });
    }
    return out;
  }
  // Mốc nào số bài hiện tại chưa chạm tới thì coi là chưa chúc mừng
  function prune(done, count, g) {
    for (const k of Object.keys(done)) {
      if (k === 'half') delete done[k];            // khóa cũ của phiên bản trước
      if (k.startsWith('streak') && count < g) delete done[k];
    }
    if (count < g) delete done.goal;
    for (const s of STEPS) if (count < Math.ceil(g * s.pct)) delete done[s.id];
  }

  function floatPlus(text) {
    const p = document.createElement('div');
    p.className = 'plus'; p.textContent = text; wrap.appendChild(p);
    setTimeout(() => p.remove(), 1050);
  }
  function kick(cls) { btn.classList.remove('bounce', 'glow'); void btn.offsetWidth; btn.classList.add(cls); }

  async function add() {
    if (orphaned()) return;
    const r = await YT.change(+1);
    state = await YT.load(); render();
    const fx = REDUCE && state.fx === 'full' ? 'lite' : (state.fx || 'full');
    const snd = state.sound !== false;
    const g = r.goal, tk = YT.todayKey();
    const done = { ...((state.celebrated && state.celebrated[tk]) || {}) };
    prune(done, r.prev, g); // nếu trước lần bấm này số bài đang dưới mốc thì mốc đó được chúc mừng lại
    const mark = async k => { // mỗi mốc chỉ chúc mừng một lần trong ngày
      done[k] = true;
      state.celebrated = { [tk]: { ...done } };
      await chrome.storage.local.set({ celebrated: state.celebrated });
    };

    const reachedGoal = r.prev < g && r.count >= g && !done.goal;
    const step = reachedGoal ? null : milestones(g).find(m => r.prev < m.t && r.count >= m.t && !done[m.id]);
    const over = r.count > g;

    if (fx === 'off') { if (snd) play(SND.one); return; }

    if (!REDUCE) { kick('bounce'); floatPlus(over ? '+' + (r.count - g) + ' bonus' : '+1'); }
    if (!(reachedGoal || step)) {
      if (!REDUCE) confetti(over ? 22 : 12);
      if (snd) play(over ? SND.bonus : SND.one);
      say(over ? pick(OVER_QUOTES) : pick(QUOTES));
    }
    if (fx === 'lite') {
      if (reachedGoal) { await mark('goal'); say(pick(GOAL_QUOTES)); if (snd) play(SND.goal); }
      else if (step) { await mark(step.id); say(step.title); if (snd) play(step.snd); }
      return;
    }

    if (step) {
      await mark(step.id);
      if (snd) play(step.snd);
      kick('glow'); if (!REDUCE) confetti(step.conf);
      banner(step.title + '<small>' + r.count + '/' + g + ' bài (' + Math.round(step.pct * 100) + '%)</small>', { cls: step.cls, ms: 2300 });
    }
    if (reachedGoal) {
      await mark('goal');
      if (snd) play(SND.goal, 0.12);
      kick('glow'); confetti(46); fireworks(7);
      const b = banner('MỤC TIÊU<br>HOÀN THÀNH!<small>' + r.count + '/' + g + ' bài hôm nay</small>', { rays: true, ms: 3000 });
      const st = YT.streaks(state.days, g).cur;
      if (STREAK_MARKS.includes(st) && !done['streak' + st]) {
        await mark('streak' + st);
        await b; await sleep(300);
        if (snd) play(SND.streak, 0.1);
        banner('🔥 ' + st + ' ngày liên tiếp!<small>Giữ lửa nhé!</small>', { cls: 'mid', rays: true, ms: 2600 });
      }
    } else if (over && !REDUCE && (r.count - g) % 3 === 1) {
      banner('BONUS +' + (r.count - g) + '<small>Vượt mục tiêu rồi!</small>', { cls: 'mid', rays: true, ms: 2000 });
    }
  }

  // Click vs kéo thả
  let drag = null;
  btn.addEventListener('pointerdown', e => {
    const r = host.getBoundingClientRect();
    drag = { sx: e.clientX, sy: e.clientY, ox: r.left, oy: r.top, moved: false };
    try { btn.setPointerCapture(e.pointerId); } catch (err) {}
  });
  btn.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.hypot(dx, dy) > 5) drag.moved = true;
    if (drag.moved) {
      host.style.left = Math.min(Math.max(0, drag.ox + dx), innerWidth - 90) + 'px';
      host.style.top = Math.min(Math.max(0, drag.oy + dy), innerHeight - 100) + 'px';
      host.style.right = host.style.bottom = 'auto';
    }
  });
  btn.addEventListener('pointerup', async e => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.moved) {
      const r = host.getBoundingClientRect();
      state.widget = { ...state.widget, x: r.left, y: r.top };
      if (!orphaned()) chrome.storage.local.set({ widget: state.widget });
    } else add();
  });
  btn.addEventListener('contextmenu', e => { e.preventDefault(); sub(); });

  async function sub() {
    if (orphaned() || count() === 0) return;
    const r = await YT.change(-1);
    // Rút lại các mốc đã chúc mừng nếu số bài tụt xuống dưới mốc, để lần đạt lại được chúc mừng lại
    const tk = YT.todayKey();
    const done = { ...((await YT.load()).celebrated || {})[tk] };
    prune(done, r.count, r.goal);
    await chrome.storage.local.set({ celebrated: { [tk]: done } });
    state = await YT.load(); render(); say('Đã trừ 1 bài');
  }
  $('.minus').addEventListener('click', sub);
  $('.stats').addEventListener('click', () => chrome.runtime.sendMessage({ type: 'open-stats' }));
  badge.addEventListener('click', async () => {
    if (orphaned()) return;
    const v = parseInt(prompt('Mục tiêu số bài mỗi ngày:', state.goal), 10);
    if (v >= 1 && v <= 999) { await chrome.storage.local.set({ goal: v }); }
  });

  chrome.runtime.onMessage.addListener(async msg => {
    if (msg && msg.type === 'toggle') {
      state = await YT.load();
      state.widget.visible = !state.widget.visible;
      await chrome.storage.local.set({ widget: state.widget });
      render();
    }
  });
  chrome.storage.onChanged.addListener(refresh);
  tick = setInterval(() => { if (!orphaned()) render(); }, 30000); // đổi ngày lúc nửa đêm
  addEventListener('resize', render);
  refresh();
})();
