/* =========================================================
   替身測驗：8 題 → 5 個面向（熱血／冷靜／機智／羈絆／自由）→ 比對 13 個替身
   比對方式：把每個人的分數「減掉自己的平均」再算餘弦相似度，
   這樣不會讓「什麼都普通」的替身一直被選到。
   ========================================================= */
(function () {
  'use strict';
  const J = window.JOJO;
  const { $, $$, esc, store, toast, reduce } = J.ui;

  const card = $('#quizCard');
  const N = J.QUIZ.length;
  const keys = J.AXES.map((a) => a.key);
  const SAVE = 'jojo_quiz_last_v1';
  const maxAxis = keys.map((k) => J.QUIZ.reduce((s, q) => s + Math.max.apply(null, q.opts.map((o) => o.w[k] || 0)), 0));

  let idx = 0;
  let answers = [];

  const vec = (ans) => {
    const u = [0, 0, 0, 0, 0];
    ans.forEach((oi, qi) => { const w = J.QUIZ[qi].opts[oi].w; keys.forEach((k, i) => { u[i] += (w[k] || 0); }); });
    return u;
  };
  const center = (a) => { const m = a.reduce((x, y) => x + y, 0) / a.length; return a.map((x) => x - m); };
  const sim = (a0, b0) => {
    const a = center(a0), b = center(b0);
    let d = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) { d += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
    return d / (Math.sqrt(na * nb) || 1);
  };
  const rank = (ans) => {
    const u = vec(ans);
    return J.STANDS.map((s) => ({ s: s, score: sim(u, s.v) })).sort((x, y) => y.score - x.score);
  };
  J.ui.quizRank = rank; // 方便測試

  const partName = (id) => { const p = J.PARTS.find((x) => x.id === id); return p ? '第 ' + p.id + ' 部《' + p.title + '》' : ''; };
  const focusHead = () => { const h = $('.q-focus', card); if (h) h.focus({ preventScroll: true }); };

  /* ---------- 開始畫面 ---------- */
  function renderStart() {
    idx = 0; answers = [];
    const last = store.get(SAVE, null);
    const lastStand = last && J.STANDS.find((s) => s.id === last.id);
    card.innerHTML =
      '<div class="quiz-start">' +
        '<div class="qs-copy">' +
          '<p class="qs-eyebrow">在開始之前</p>' +
          '<h3 class="q-focus" tabindex="-1">回答 ' + N + ' 個問題，找出屬於你的替身</h3>' +
          '<ul class="qs-points">' +
            '<li>每題選一個「最像你」的答案，沒有對錯</li>' +
            '<li>結果收錄第 3–6 部主角團與主要反派的 13 個替身</li>' +
            '<li>可以隨時按「上一題」修改答案</li>' +
          '</ul>' +
          '<div class="qs-actions">' +
            '<button type="button" class="btn btn-jojo btn-lg" id="qStart">開始測驗 <svg class="ic" aria-hidden="true"><use href="#i-star"/></svg></button>' +
            (lastStand ? '<button type="button" class="btn btn-ghost" id="qLast">上次的結果：' + esc(lastStand.name) + '</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="qs-art" aria-hidden="true"><span class="qs-q">?</span><span class="qs-sfx">ゴゴゴ</span></div>' +
      '</div>';
    $('#qStart').addEventListener('click', () => { idx = 0; answers = []; renderQ(); });
    const lb = $('#qLast');
    if (lb) lb.addEventListener('click', () => { answers = last.a && last.a.length === N ? last.a : []; renderResult(lastStand, answers.length ? rank(answers) : null, true); });
  }

  /* ---------- 題目畫面 ---------- */
  function renderQ() {
    const q = J.QUIZ[idx];
    const sel = answers[idx];
    const steps = J.QUIZ.map((_, i) => '<i class="' + (i < idx ? 'done' : i === idx ? 'now' : '') + '"></i>').join('');
    card.innerHTML =
      '<div class="q-view">' +
        '<div class="q-head">' +
          '<div class="q-steps" aria-hidden="true">' + steps + '</div>' +
          '<p class="q-count">第 <strong>' + (idx + 1) + '</strong> / ' + N + ' 題</p>' +
        '</div>' +
        '<h3 class="q-title q-focus" id="qTitle" tabindex="-1">' + esc(q.q) + '</h3>' +
        '<div class="q-opts" role="radiogroup" aria-labelledby="qTitle">' +
          q.opts.map((o, i) =>
            '<button type="button" class="q-opt' + (sel === i ? ' is-on' : '') + '" role="radio" aria-checked="' + (sel === i) + '" tabindex="' + ((sel === i || (sel == null && i === 0)) ? 0 : -1) + '" data-i="' + i + '">' +
              '<span class="k" aria-hidden="true">' + (i + 1) + '</span><span class="t">' + esc(o.t) + '</span>' +
              '<svg class="ic ck" aria-hidden="true"><use href="#i-check"/></svg></button>').join('') +
        '</div>' +
        '<div class="q-actions">' +
          '<button type="button" class="btn btn-ghost" id="qBack"><svg class="ic" aria-hidden="true"><use href="#i-left"/></svg> ' + (idx === 0 ? '回開始畫面' : '上一題') + '</button>' +
          '<p class="q-help" id="qHelp" aria-live="polite">' + (sel == null ? '請選一個答案（也可以按鍵盤 1–4）' : '已選擇第 ' + (sel + 1) + ' 個答案，可以繼續') + '</p>' +
          '<button type="button" class="btn btn-jojo" id="qNext"' + (sel == null ? ' disabled' : '') + '>' + (idx === N - 1 ? '揭曉我的替身' : '下一題') + ' <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></button>' +
        '</div>' +
      '</div>';
    focusHead();
    bindQ();
  }

  function choose(i) {
    answers[idx] = i;
    $$('.q-opt', card).forEach((b, j) => {
      const on = j === i;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    $('#qNext').disabled = false;
    $('#qHelp').textContent = '已選擇第 ' + (i + 1) + ' 個答案，可以繼續';
  }
  function next() {
    if (answers[idx] == null) return;
    if (idx < N - 1) { idx++; renderQ(); } else reveal();
  }
  function back() { if (idx === 0) renderStart(); else { idx--; renderQ(); } }

  function bindQ() {
    const opts = $$('.q-opt', card);
    opts.forEach((b) => {
      b.addEventListener('click', () => choose(+b.dataset.i));
      b.addEventListener('keydown', (e) => {
        const i = +b.dataset.i;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); const n = (i + 1) % opts.length; opts[n].focus(); choose(n); }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (i + opts.length - 1) % opts.length; opts[n].focus(); choose(n); }
      });
    });
    $('#qNext').addEventListener('click', next);
    $('#qBack').addEventListener('click', back);
  }
  // 數字鍵 1–4 選答案、Enter 下一題（只在測驗卡片內有焦點時）
  card.addEventListener('keydown', (e) => {
    if (!$('.q-view', card)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key >= '1' && e.key <= '4') {
      const i = +e.key - 1;
      if (i < J.QUIZ[idx].opts.length) { e.preventDefault(); choose(i); }
    } else if (e.key === 'Enter' && answers[idx] != null && e.target.closest && !e.target.closest('button')) { e.preventDefault(); next(); }
  });

  /* ---------- 揭曉 ---------- */
  function reveal() {
    card.innerHTML =
      '<div class="q-loading" role="status">' +
        '<p class="ql-sfx" aria-hidden="true">ゴゴゴゴゴゴゴ</p>' +
        '<p class="ql-text q-focus" tabindex="-1">替身覺醒中…</p>' +
        '<div class="ql-bar" aria-hidden="true"><i></i></div>' +
      '</div>';
    focusHead();
    const r = rank(answers);
    setTimeout(() => {
      store.set(SAVE, { id: r[0].s.id, a: answers.slice(), t: Date.now() });
      renderResult(r[0].s, r, false);
    }, reduce ? 300 : 1600);
  }

  /* ---------- 雷達圖 ---------- */
  function radar(userVals, stand) {
    const cx = 130, cy = 122, R = 78, n = keys.length;
    const pt = (i, v) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [cx + Math.cos(a) * R * (v / 5), cy + Math.sin(a) * R * (v / 5)];
    };
    const poly = (vals) => vals.map((v, i) => pt(i, v).join(',')).join(' ');
    let rings = '';
    for (let l = 1; l <= 5; l++) rings += '<polygon points="' + poly(keys.map(() => l)) + '" class="rd-ring"/>';
    let axes = '', labels = '';
    for (let i = 0; i < n; i++) {
      const p = pt(i, 5), lp = pt(i, 6.35);
      axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0] + '" y2="' + p[1] + '" class="rd-axis"/>';
      labels += '<text x="' + lp[0] + '" y="' + (lp[1] + 5) + '" text-anchor="middle" class="rd-label">' + esc(J.AXES[i].label) + '</text>';
    }
    const desc = J.AXES.map((a, i) => a.label + ' ' + userVals[i].toFixed(1)).join('、');
    return '<svg class="radar" viewBox="0 0 260 248" role="img" aria-label="你的五個面向（滿分 5）：' + desc + '">' +
      rings + axes +
      '<polygon points="' + poly(stand.v) + '" class="rd-stand" style="stroke:' + stand.color + ';fill:' + stand.color + '"/>' +
      '<polygon points="' + poly(userVals) + '" class="rd-user"/>' +
      userVals.map((v, i) => '<circle cx="' + pt(i, v)[0] + '" cy="' + pt(i, v)[1] + '" r="3.4" class="rd-dot"/>').join('') +
      labels + '</svg>';
  }

  /* ---------- 原作能力數值（A–E） ---------- */
  const GRADE = { A: 5, B: 4, C: 3, D: 2, E: 1 };
  function statBlock(stand) {
    if (!stand.g) return '';
    const rows = J.STAT_LABELS.map((lb, i) => {
      const g = stand.g[i], n = GRADE[g] || 0;
      let seg = '';
      for (let k = 1; k <= 5; k++) seg += '<i class="' + (k <= n ? 'on' : '') + '"></i>';
      return '<li><span class="st-name">' + esc(lb) + '</span><span class="st-bar" aria-hidden="true">' + seg + '</span><b class="st-g" aria-label="評價 ' + g + '">' + g + '</b></li>';
    }).join('');
    return '<div class="res-stats"><h4>替身屬性 <small>原作評價 A–E</small></h4><ul>' + rows + '</ul></div>';
  }

  /* ---------- 結果 ---------- */
  function renderResult(stand, r, fromSaved) {
    if (!r) r = rank(answers.length ? answers : [0, 0, 0, 0, 0, 0, 0, 0]);
    const u = vec(answers.length ? answers : [0, 0, 0, 0, 0, 0, 0, 0]);
    const uv = u.map((v, i) => Math.max(0, Math.min(5, (v / maxAxis[i]) * 5)));
    const top3 = r.slice(0, 3);
    const pct = (x) => Math.max(1, Math.round(x * 100));
    card.innerHTML =
      '<div class="result' + (reduce ? '' : ' flash-in') + '" style="--accent:' + stand.color + '">' +
        '<div class="res-poster">' +
          '<img src="assets/img/stands/' + stand.id + '.png" alt="' + esc(stand.name) + '" loading="lazy" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.src.replace(\'.png\',\'.jpg\')}else{this.remove()}">' +
          '<div class="res-name-wrap">' +
            '<p class="res-eyebrow">' + (fromSaved ? '上次的結果' : '你的替身是') + '</p>' +
            '<h3 class="res-name q-focus" tabindex="-1">' + esc(stand.name) + '</h3>' +
            '<p class="res-jp">' + esc(stand.jp) + ' ・ ' + esc(stand.en) + '</p>' +
            '<p class="res-user">本體：' + esc(stand.user) + '　' + esc(partName(stand.partId)) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="res-body">' +
          '<p class="res-match">' + esc(stand.match) + '</p>' +
          '<dl class="res-ability"><dt>替身能力</dt><dd>' + esc(stand.ability) + '</dd></dl>' +
          statBlock(stand) +
          '<div class="res-grid">' +
            '<figure class="res-radar">' + radar(uv, stand) +
              '<figcaption><span class="lg lg-user"></span>你　<span class="lg lg-stand" style="background:' + stand.color + '"></span>' + esc(stand.name) + '</figcaption></figure>' +
            '<div class="res-rank-wrap"><h4>最接近的 3 個替身</h4>' +
              '<ol class="res-rank">' + top3.map((t, i) =>
                '<li><span class="rk-name">' + esc(t.s.name) + (i === 0 ? ' <em>最符合</em>' : '') + '</span>' +
                '<span class="rk-bar" aria-hidden="true"><i style="width:' + pct(t.score) + '%;background:' + t.s.color + '"></i></span>' +
                '<span class="rk-pct">' + pct(t.score) + '%</span></li>').join('') + '</ol>' +
            '</div>' +
          '</div>' +
          '<div class="res-actions">' +
            '<button type="button" class="btn btn-jojo" id="rShare"><svg class="ic" aria-hidden="true"><use href="#i-copy"/></svg> <span class="label">複製結果</span></button>' +
            '<button type="button" class="btn btn-ghost" id="rPart">看第 ' + stand.partId + ' 部介紹</button>' +
            '<button type="button" class="btn btn-ghost" id="rAgain">再測一次</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    focusHead();
    $('#rAgain').addEventListener('click', () => { renderStart(); document.getElementById('quiz').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });
    $('#rPart').addEventListener('click', () => J.ui.showPart(stand.partId));
    $('#rShare').addEventListener('click', () => share(stand));
  }

  function shareText(stand) {
    const url = /^https?:/.test(location.href) ? '\n' + location.href.split('#')[0] + '#quiz' : '';
    return '我的 JOJO 替身是「' + stand.name + '」（' + stand.en + '）！' + stand.match + url;
  }
  function share(stand) {
    const text = shareText(stand);
    const btn = $('#rShare .label');
    const done = () => {
      btn.textContent = '已複製 ✓';
      toast('已複製結果，貼給朋友看看', 'ok', 2400);
      setTimeout(() => { if (btn) btn.textContent = '複製結果'; }, 2000);
    };
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      if (ok) done(); else toast('無法自動複製，請手動選取結果文字', 'err', 3200);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  renderStart();
})();
