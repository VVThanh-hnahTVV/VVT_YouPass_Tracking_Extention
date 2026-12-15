// Logic dùng chung cho widget và trang thống kê
const YT = (() => {
  const DEFAULTS = { goal: 5, days: {}, widget: { visible: false, x: null, y: null }, sound: true, fx: 'full', celebrated: {} };
  const pad = n => String(n).padStart(2, '0');
  const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const todayKey = () => key(new Date());
  const parse = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  // Tuần bắt đầu thứ Hai
  const weekStart = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };

  async function load() {
    const s = await chrome.storage.local.get(null);
    return { ...DEFAULTS, ...s, widget: { ...DEFAULTS.widget, ...(s.widget || {}) }, days: s.days || {} };
  }
  async function change(delta) {
    const s = await load();
    const k = todayKey();
    const prev = s.days[k] || 0;
    const next = Math.max(0, prev + delta);
    if (next === 0) delete s.days[k]; else s.days[k] = next;
    await chrome.storage.local.set({ days: s.days });
    return { prev, count: next, goal: s.goal, sound: s.sound };
  }

  // 0: chưa làm, 1: dưới 25%, 2: 25-49%, 3: 50% đến dưới mục tiêu, 4: đạt mục tiêu, 5: vượt mục tiêu
  function level(count, goal) {
    if (count <= 0) return 0;
    const g = Math.max(1, goal);
    if (count > g) return 5;
    if (count === g) return 4;
    const p = count / g;
    return p >= 0.5 ? 3 : p >= 0.25 ? 2 : 1;
  }

  function streaks(days, goal) {
    const g = Math.max(1, goal);
    const hit = k => (days[k] || 0) >= g;
    // streak hiện tại: tính từ hôm nay (nếu hôm nay chưa đạt thì tính từ hôm qua)
    let cur = 0, d = new Date();
    if (!hit(key(d))) d = addDays(d, -1);
    while (hit(key(d))) { cur++; d = addDays(d, -1); }
    // streak dài nhất
    const ks = Object.keys(days).filter(hit).sort();
    let best = 0, run = 0, prev = null;
    for (const k of ks) {
      run = prev && key(addDays(parse(prev), 1)) === k ? run + 1 : 1;
      best = Math.max(best, run); prev = k;
    }
    return { cur, best: Math.max(best, cur) };
  }

  function weekTotal(days, startDate) {
    let t = 0;
    for (let i = 0; i < 7; i++) t += days[key(addDays(startDate, i))] || 0;
    return t;
  }

  function totals(days) {
    const vals = Object.values(days);
    return { total: vals.reduce((a, b) => a + b, 0), activeDays: vals.filter(v => v > 0).length };
  }
  function bestWeek(days) {
    const byWeek = {};
    for (const k of Object.keys(days)) { const w = key(weekStart(parse(k))); byWeek[w] = (byWeek[w] || 0) + days[k]; }
    return Math.max(0, ...Object.values(byWeek));
  }
  // Huy hiệu tính từ days, không lưu thêm
  function badges(days, goal) {
    const t = totals(days), st = streaks(days, goal), bw = bestWeek(days);
    return [
      { id: 'first', icon: '🌱', name: 'Bài đầu tiên', desc: 'Hoàn thành 1 bài', got: t.total >= 1 },
      { id: 's3', icon: '🔥', name: 'Bắt lửa', desc: 'Đạt mục tiêu 3 ngày liên tiếp', got: st.best >= 3 },
      { id: 's7', icon: '⚡', name: 'Tuần hoàn hảo', desc: 'Đạt mục tiêu 7 ngày liên tiếp', got: st.best >= 7 },
      { id: 's14', icon: '🚀', name: 'Hai tuần bứt phá', desc: 'Đạt mục tiêu 14 ngày liên tiếp', got: st.best >= 14 },
      { id: 's30', icon: '👑', name: 'Vua kiên trì', desc: 'Đạt mục tiêu 30 ngày liên tiếp', got: st.best >= 30 },
      { id: 't50', icon: '📘', name: '50 bài', desc: 'Tổng 50 bài', got: t.total >= 50 },
      { id: 't100', icon: '📚', name: '100 bài', desc: 'Tổng 100 bài', got: t.total >= 100 },
      { id: 't500', icon: '🏆', name: '500 bài', desc: 'Tổng 500 bài', got: t.total >= 500 },
      { id: 'w', icon: '⭐', name: 'Tuần kỷ lục', desc: 'Một tuần từ ' + Math.max(goal * 7, 1) + ' bài (đạt mục tiêu cả tuần)', got: bw >= goal * 7 }
    ];
  }

  return { totals, bestWeek, badges, DEFAULTS, key, todayKey, parse, addDays, weekStart, load, change, level, streaks, weekTotal };
})();
