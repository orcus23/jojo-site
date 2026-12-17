/* =========================================================
   彩蛋：收成者搬運金幣、ザ・ワールド、ORA 連打、やれやれだぜ、髮型、經典祕技
   ========================================================= */
(function () {
  'use strict';
  const J = window.JOJO;
  const { $, $$, esc, toast, reduce, unlockEgg } = J.ui;
  const STAR_COLORS = J.STANDS.map((s) => s.color);

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- 圖鑑 ---------- */
  const list = $('#eggList');
  function renderBook() {
    const got = J.ui.eggState();
    list.innerHTML = J.EGGS.map((e) => {
      const ok = got.indexOf(e.id) !== -1;
      return '<li class="egg-item' + (ok ? ' is-found' : '') + '">' +
        '<span class="egg-mark" aria-hidden="true">' + (ok ? '★' : '？') + '</span>' +
        '<div><strong>' + (ok ? esc(e.name) : '？？？') + '</strong>' +
        '<p>' + esc(ok ? e.found : e.hint) + '</p></div></li>';
    }).join('');
    $('#eggCount').textContent = got.length + '/' + J.EGGS.length;
    $('#eggBookCount').textContent = got.length + ' / ' + J.EGGS.length;
  }
  J.ui.onEggChange(renderBook);
  renderBook();
  $('#eggReset').addEventListener('click', () => { J.ui.resetEggs(); toast('圖鑑已重設', 'info', 1800); });

  /* ---------- 共用特效 ---------- */
  const barrageEl = $('#barrage');
  function popWord(x, y, text, big) {
    const s = document.createElement('span');
    s.className = 'ora-word' + (big ? ' is-big' : '');
    s.textContent = text;
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    s.style.setProperty('--r', rand(-18, 18).toFixed(1) + 'deg');
    barrageEl.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
  function barrage(words, n) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      setTimeout(() => popWord(rand(20, innerWidth - 120), rand(80, innerHeight - 80), pick(words), Math.random() > 0.7), i * 35);
    }
  }
  function shout(text) {
    const s = document.createElement('div');
    s.className = 'shout';
    s.textContent = text;
    barrageEl.appendChild(s);
    setTimeout(() => s.remove(), reduce ? 1600 : 1500);
  }
  function confetti() {
    if (reduce) return;
    for (let i = 0; i < 40; i++) {
      const c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = rand(0, 100) + 'vw';
      c.style.background = pick(STAR_COLORS);
      c.style.animationDelay = rand(0, 0.8).toFixed(2) + 's';
      c.style.setProperty('--dx', rand(-60, 60).toFixed(0) + 'px');
      barrageEl.appendChild(c);
      setTimeout(() => c.remove(), 3200);
    }
  }

  /* ---------- 鍵盤輸入 D、I、O：貴様、見ているなッ！ ---------- */
  let typed = '';
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
    const t = e.target;
    if (t && (t.closest && t.closest('input, textarea, select, [contenteditable]'))) return;
    typed = (typed + e.key.toLowerCase()).slice(-3);
    if (typed === 'dio') {
      typed = '';
      shout('貴様、見ているなッ！');
      barrage(['WRYYYY', '無駄', 'ドドド'], 18);
      unlockEgg('dio');
    }
  });

  /* ---------- 大星星連打：ORA ---------- */
  const star = $('#starBtn');
  let starHits = [];
  star.addEventListener('click', (e) => {
    const now = Date.now();
    starHits = starHits.filter((t) => now - t < 3000);
    starHits.push(now);
    star.classList.remove('hit'); void star.offsetWidth; star.classList.add('hit');
    const r = star.getBoundingClientRect();
    const x = e.clientX || (r.left + r.width / 2), y = e.clientY || (r.top + r.height / 2);
    popWord(x + rand(-50, 50), y + rand(-50, 30), pick(['ORA', 'オラ', 'ORA!']), false);
    if (starHits.length === 8) toast('再快一點！', 'info', 1200);
    if (starHits.length >= 15) {
      starHits = [];
      barrage(['ORA', 'オラ', 'ORA!!', 'オラオラ'], 26);
      shout('オラオラオラオラ！！');
      unlockEgg('ora');
    }
  });

  /* ---------- 髮型：點下「髮型是逆鱗」 ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-egg="hair"]');
    if (!b) return;
    const card = b.closest('.char-card');
    if (card) { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); }
    barrage(['ドラァ', 'DORA', 'ドララ'], 14);
    shout('你剛剛說我的髮型怎麼了？！');
    unlockEgg('hair');
  });

  /* ---------- 替身之箭：碰到箭矢，覺醒替身 ---------- */
  const arrow = $('#eggArrow');
  arrow.addEventListener('click', () => {
    if (!reduce) {
      const f = document.createElement('div'); f.className = 'awaken-flash'; barrageEl.appendChild(f);
      setTimeout(() => f.remove(), 900);
    }
    arrow.classList.remove('hit'); void arrow.offsetWidth; arrow.classList.add('hit');
    confetti();
    shout('替身覺醒…！');
    toast('箭矢刺中了你的指尖……', 'ok', 3200);
    unlockEgg('arrow');
  });

  /* ---------- 伊奇：傲嬌的狗，被摸就放屁 ---------- */
  const iggy = $('#eggIggy');
  if (iggy) iggy.addEventListener('click', () => {
    iggy.classList.remove('shake'); void iggy.offsetWidth; iggy.classList.add('shake');
    shout('哼。');
    toast('伊奇：哼。', 'info', 2600);
    unlockEgg('iggy');
  });

  /* ---------- 拉鍊：頁尾拉開，布加拉提探出來 ---------- */
  const zip = $('#zip'), zipPull = $('#zipPull');
  const zpL = $('#zpL'), zpR = $('#zpR'), zeL = $('#zeL'), zeR = $('#zeR'), stage = $('#zipStage');
  let zipBusy = false;
  // t = 拉鍊拉到的進度 0~1；拉頭以上的部分往左右兩邊打開
  let zS = 0;
  function drawZip(t, sp) {
    sp = sp === undefined ? zS : sp; zS = sp;
    const pY = t * 100, w = 14 * Math.min(1, t * 1.3), bot = 50 - w * sp;
    const L = '0,0 ' + (50 - w) + ',0 ' + bot + ',' + pY + ' ' + (sp ? bot : 50) + ',100 0,100';
    const R = '100,0 ' + (50 + w) + ',0 ' + (100 - bot) + ',' + pY + ' ' + (sp ? 100 - bot : 50) + ',100 100,100';
    zpL.setAttribute('points', L); zpR.setAttribute('points', R);
    zeL.setAttribute('points', (50 - w) + ',0 ' + bot + ',' + pY + ' ' + (sp ? bot : 50) + ',100');
    zeR.setAttribute('points', (50 + w) + ',0 ' + (100 - bot) + ',' + pY + ' ' + (sp ? 100 - bot : 50) + ',100');
    zipPull.style.top = 'calc(' + pY + '% - ' + (t * 54) + 'px)';
    zipPull.style.marginLeft = '-22px';
  }
  drawZip(0, 0);
  function animateZip(from, to, ms, done, spread) {
    const draw = (v) => spread ? drawZip(1, v) : drawZip(v, 0);
    if (reduce) { draw(to); if (done) done(); return; }
    const t0 = performance.now();
    (function step(now) {
      const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      draw(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step); else if (done) done();
    })(t0);
  }
  zipPull.addEventListener('click', () => {
    if (zipBusy) return;
    zipBusy = true; zipPull.disabled = true;
    zip.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    unlockEgg('zipper');
    animateZip(0, 1, 1500, () => {
      zip.classList.add('open'); shout('アリーヴェデルチ！');
      setTimeout(() => {
        zip.classList.remove('open');
        animateZip(1, 0, 1200, () => { zipBusy = false; zipPull.disabled = false; });
      }, 3500);
    });
  });

  /* ---------- To Be Continued：捲到最底 ---------- */
  const tbc = $('#tbc');
  let tbcShown = false;
  function checkEnd() {
    if (tbcShown) return;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 6;
    if (!atEnd) return;
    tbcShown = true;
    tbc.classList.add('on');
    unlockEgg('tbc');
    setTimeout(() => { tbc.classList.remove('on'); setTimeout(() => { tbcShown = false; }, 1500); }, 3800);
  }
  addEventListener('scroll', checkEnd, { passive: true });

  /* ---------- ザ・ワールド（時間暫停） ---------- */
  const root = document.documentElement;
  const ts = $('#timestop');
  const tsCount = $('#tsCount');
  const tsJp = $('.ts-jp', ts), tsSub = $('.ts-sub', ts);
  let stopped = false;
  const SECONDS = 5;
  function timeStop() {
    if (stopped) return;
    stopped = true;
    root.classList.add('is-timestop');
    ts.classList.add('on');
    ts.classList.remove('resume');
    tsJp.textContent = 'ザ・ワールド！';
    tsSub.textContent = '時よ止まれ';
    let n = SECONDS;
    tsCount.textContent = n;
    unlockEgg('world');
    const tick = setInterval(() => {
      n--;
      if (n > 0) { tsCount.textContent = n; return; }
      clearInterval(tick);
      root.classList.remove('is-timestop');
      ts.classList.add('resume');
      tsJp.textContent = 'そして時は動き出す';
      tsSub.textContent = '（時間重新流動）';
      tsCount.textContent = '';
      setTimeout(() => { ts.classList.remove('on', 'resume'); stopped = false; }, 1400);
    }, 1000);
  }
  $('#timeBtn').addEventListener('click', timeStop);
  document.addEventListener('keydown', (e) => {
    if ((e.key || '').toLowerCase() !== 't' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    timeStop();
  });

  /* ---------- 收成者：偶爾跑出來搬走右下角的金幣 ---------- */
  const layer = $('#harvestLayer');
  const coin = $('#coin');
  let swarm = null;
  const HARV = [46, 71, 75, 46, 71];   // 5 隻收成者排成一列（寬度 px）

  function spawnHarvest() {
    if (swarm || stopped) return false;
    const W = innerWidth;
    const sw = document.createElement('div');
    sw.className = 'swarm';
    sw.setAttribute('role', 'button');
    sw.setAttribute('tabindex', '0');
    sw.setAttribute('aria-label', '一群小傢伙正在搬運金幣，按下可以攔住他們');
    let html = '', width = 0;
    HARV.forEach((h, i) => { html += '<img class="harv" src="assets/img/harvest' + (i + 1) + '.png" alt="" draggable="false" style="left:' + width + 'px;width:' + h + 'px;--i:' + i + '">'; width += h + 10; });
    width -= 10;
    sw.style.width = width + 'px';
    sw.innerHTML = html + '<span class="loot" aria-hidden="true">★</span>';
    const targetX = Math.max(20, W - 16 - 34 - width - 6);
    const dur = Math.max(4, W / 200);
    sw.style.setProperty('--x', targetX + 'px');
    sw.style.setProperty('--t', dur.toFixed(2) + 's');
    sw.classList.add('walk-in');
    layer.appendChild(sw);
    swarm = sw;

    sw.addEventListener('animationend', (ev) => {
      if (ev.target !== sw) return;
      if (sw.classList.contains('walk-in')) {          // 到達：搶走金幣
        coin.classList.add('gone');
        sw.classList.remove('walk-in');
        sw.classList.add('walk-out', 'has-loot');
      } else if (sw.classList.contains('walk-out')) {   // 帶著戰利品離開
        sw.remove(); swarm = null;
        setTimeout(() => coin.classList.remove('gone'), 5000);
      }
    });
    const catchIt = () => {
      if (!sw.isConnected || sw.classList.contains('caught')) return;
      const hadLoot = sw.classList.contains('has-loot');
      sw.classList.add('caught');
      sw.style.animationPlayState = 'paused';
      sw.style.setProperty('--dy', rand(-80, -30).toFixed(0) + 'px');
      coin.classList.remove('gone');
      toast(hadLoot ? '把金幣搶回來了！' : '在他們得手之前攔下來了！', 'ok', 2600);
      unlockEgg('harvest');
      setTimeout(() => { sw.remove(); if (swarm === sw) swarm = null; }, 900);
    };
    sw.addEventListener('click', catchIt);
    sw.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); catchIt(); } });
    return true;
  }
  J.ui.spawnHarvest = spawnHarvest;

  function schedule(first) {
    setTimeout(() => {
      if (!document.hidden && !stopped) spawnHarvest();
      schedule(false);
    }, first ? 25000 : 60000);
  }
  if (!reduce) schedule(true);
  else coin.classList.add('static');
})();
