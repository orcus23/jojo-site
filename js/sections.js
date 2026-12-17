/* =========================================================
   頁面區塊：導覽、六部曲、角色、血脈、問卷
   ========================================================= */
(function () {
  'use strict';
  const J = window.JOJO;
  const { $, $$, esc, store, toast, reduce } = J.ui;
  const partById = (id) => J.PARTS.find((p) => p.id === id);
  const charById = (id) => J.CHARACTERS.find((c) => c.id === id);
  const shortName = (c) => c.name.split('·')[0];

  /* ---------- 導覽：進度條、回頂端、目前區塊 ---------- */
  const bar = $('#scrollProgress');
  const toTop = $('#toTop');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')';
      toTop.hidden = h.scrollTop < 700;
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  const links = $$('#navLinks .nav-link');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => {
        const on = a.getAttribute('href') === '#' + en.target.id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['parts', 'characters', 'quiz', 'map', 'faq'].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  // 手機選單：點連結後自動收起
  $$('#navMenu a').forEach((a) => a.addEventListener('click', () => {
    const el = document.getElementById('navMenu');
    const inst = window.bootstrap && window.bootstrap.Offcanvas.getInstance(el);
    if (inst && el.classList.contains('show')) inst.hide();
  }));

  // 進場動畫
  const rv = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add('is-in'));

  /* ---------- 六部曲 ---------- */
  const tabsEl = $('#partTabs');
  const panelEl = $('#partPanel');
  const spoilerSwitch = $('#spoilerSwitch');
  let cur = 0;
  const revealed = new Set();

  tabsEl.innerHTML = J.PARTS.map((p, i) =>
    '<button type="button" class="part-tab" role="tab" id="tab-' + p.id + '" aria-controls="partPanel" data-i="' + i + '" style="--accent:' + p.color + '">' +
    '<span class="n">' + p.roman + '</span><span class="t">' + esc(p.title) + '</span><span class="y">' + esc(p.year) + '</span></button>'
  ).join('');

  function renderPart(dir) {
    const p = J.PARTS[cur];
    const hero = charById(p.heroId);
    const hide = spoilerSwitch.checked && !revealed.has(p.id);
    panelEl.setAttribute('aria-labelledby', 'tab-' + p.id);
    panelEl.style.setProperty('--accent', p.color);
    panelEl.innerHTML =
      '<div class="part-poster">' +
        '<img class="poster-img" data-p="' + p.id + '" src="assets/img/parts/part' + p.id + '.jpg" alt="第 ' + p.id + ' 部單行本封面" loading="lazy" onerror="this.remove()">' +
        '<span class="numeral" aria-hidden="true">' + p.roman + '</span>' +
        '<span class="part-badge">PART ' + p.id + '</span>' +
        '<p class="part-tag">' + esc(p.tagline) + '</p>' +
      '</div>' +
      '<div class="part-body">' +
        '<h3 class="part-title">' + esc(p.title) + '</h3>' +
        '<p class="part-sub">' + esc(p.jp) + ' ・ ' + esc(p.en) + '</p>' +
        '<dl class="part-meta">' +
          '<div><dt>年代</dt><dd>' + esc(p.year) + '</dd></div>' +
          '<div><dt>舞台</dt><dd>' + esc(p.place) + '</dd></div>' +
          '<div><dt>主角</dt><dd><a href="#char-' + hero.id + '" class="link-jojo">' + esc(hero.name) + '</a></dd></div>' +
          '<div><dt>能力</dt><dd>' + esc(p.power) + '</dd></div>' +
        '</dl>' +
        '<p class="part-summary">' + esc(p.summary) + '</p>' +
        '<ul class="kw" aria-label="關鍵字">' + p.keywords.map((k) => '<li>' + esc(k) + '</li>').join('') + '</ul>' +
        '<div class="villain"><span class="villain-label">主要反派</span>' +
          (hide
            ? '<button type="button" class="spoiler-btn" id="spoilerBtn" aria-label="顯示第 ' + p.id + ' 部的反派（可能含雷）">？？？ <small>點一下顯示</small></button>'
            : '<strong class="villain-name">' + esc(p.villain) + '</strong>') +
        '</div>' +
      '</div>';
    panelEl.classList.remove('swap-l', 'swap-r');
    if (dir && !reduce) { void panelEl.offsetWidth; panelEl.classList.add(dir > 0 ? 'swap-r' : 'swap-l'); }
    $$('.part-tab', tabsEl).forEach((b, i) => {
      const on = i === cur;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      b.classList.toggle('is-on', on);
    });
    $('#partPrev').disabled = cur === 0;
    $('#partNext').disabled = cur === J.PARTS.length - 1;
    $('#partHint').textContent = '第 ' + (cur + 1) + ' / ' + J.PARTS.length + ' 部　可使用鍵盤 ← → 切換';
    const sb = $('#spoilerBtn');
    if (sb) sb.addEventListener('click', () => { revealed.add(p.id); renderPart(0); toast('已顯示第 ' + p.id + ' 部的反派', 'info', 2000); });
  }
  function goPart(i, focus) {
    const next = Math.max(0, Math.min(J.PARTS.length - 1, i));
    if (next === cur) return;
    const dir = next > cur ? 1 : -1;
    cur = next;
    renderPart(dir);
    const tab = $('#tab-' + J.PARTS[cur].id);
    if (focus) tab.focus();
    if (tab.scrollIntoView) tab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  }
  tabsEl.addEventListener('click', (e) => { const b = e.target.closest('.part-tab'); if (b) goPart(+b.dataset.i, false); });
  tabsEl.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'ArrowRight') { e.preventDefault(); goPart(cur + 1, true); }
    else if (k === 'ArrowLeft') { e.preventDefault(); goPart(cur - 1, true); }
    else if (k === 'Home') { e.preventDefault(); goPart(0, true); }
    else if (k === 'End') { e.preventDefault(); goPart(J.PARTS.length - 1, true); }
  });
  $('#partPrev').addEventListener('click', () => goPart(cur - 1, false));
  $('#partNext').addEventListener('click', () => goPart(cur + 1, false));
  spoilerSwitch.addEventListener('change', () => {
    revealed.clear();
    renderPart(0);
    toast(spoilerSwitch.checked ? '防雷模式：開（反派資訊已隱藏）' : '防雷模式：關（會顯示反派）', 'info', 2200);
  });
  renderPart(0);

  // 從角色卡跳到對應部別
  J.ui.showPart = function (partId) {
    const i = J.PARTS.findIndex((p) => p.id === partId);
    if (i >= 0) { cur = i; renderPart(0); document.getElementById('parts').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  };

  /* ---------- 角色卡 ---------- */
  const grid = $('#charGrid');
  grid.innerHTML = J.CHARACTERS.map((c) => {
    const p = partById(c.partId);
    const traits = c.traits.map((t) => (c.egg === 'hair' && t.indexOf('髮型') > -1)
      ? '<li><button type="button" class="trait trait-egg" data-egg="hair" title="這個話題要小心">' + esc(t) + '</button></li>'
      : '<li class="trait">' + esc(t) + '</li>').join('');
    return '<div class="col-md-6 col-xl-4 char-col reveal" data-ability="' + esc(c.ability) + '">' +
      '<article class="char-card panel" id="char-' + c.id + '" style="--accent:' + p.color + '">' +
        '<div class="portrait">' +
          '<img data-c="' + c.id + '" src="assets/img/characters/' + c.id + '.png" alt="' + esc(c.name) + '" loading="lazy" onerror="this.remove()">' +
          '<span class="pt-roman" aria-hidden="true">' + p.roman + '</span>' +
          '<span class="pt-sfx" aria-hidden="true">ゴ</span>' +
          '<span class="part-pill">PART ' + p.id + '</span>' +
        '</div>' +
        '<div class="char-body">' +
          '<h3 class="char-name">' + esc(c.name) + '</h3>' +
          '<p class="char-jp">' + esc(c.jp) + ' ・ ' + esc(c.en) + '</p>' +
          '<p class="char-power"><span class="pill">' + esc(c.ability) + '</span> <span class="power-detail">' + esc(c.abilityDetail) + '</span></p>' +
          '<ul class="traits">' + traits + '</ul>' +
          '<div class="bubble"><span class="bubble-label">' + esc(c.quoteLabel) + '</span><q>' + esc(c.quote) + '</q><small>' + esc(c.quoteSub) + '</small></div>' +
          '<button type="button" class="btn btn-ghost btn-sm mt-auto align-self-start" data-open="' + c.id + '">看詳細資料 <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></button>' +
        '</div>' +
      '</article></div>';
  }).join('');
  // 重新觀察新加入的 reveal 元素
  (function () {
    const els = $$('.char-col');
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.08 });
      els.forEach((el) => io.observe(el));
    } else els.forEach((el) => el.classList.add('is-in'));
  })();

  // 篩選
  const filterEl = $('#charFilter');
  filterEl.addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', filterEl).forEach((x) => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
    const f = b.dataset.filter;
    let n = 0;
    $$('.char-col').forEach((col) => {
      const show = f === 'all' || col.dataset.ability.indexOf(f) > -1;
      col.hidden = !show;
      if (show) n++;
    });
    $('#charCount').textContent = '目前顯示 ' + n + ' 位角色';
    toast(f === 'all' ? '顯示全部 6 位 JOJO' : '「' + f + '」：' + n + ' 位', 'info', 1800);
  });

  // 詳細資料 modal
  const modalEl = $('#charModal');
  const modalBody = $('#charModalContent');
  let modalIdx = 0;
  function fillModal(i) {
    modalIdx = (i + J.CHARACTERS.length) % J.CHARACTERS.length;
    const c = J.CHARACTERS[modalIdx];
    const p = partById(c.partId);
    modalBody.style.setProperty('--accent', p.color);
    modalBody.innerHTML =
      '<div class="modal-header">' +
        '<div><span class="part-pill">PART ' + p.id + '・' + esc(p.title) + '</span>' +
        '<h2 class="modal-title" id="charModalTitle">' + esc(c.name) + '</h2>' +
        '<p class="char-jp mb-0">' + esc(c.jp) + ' ・ ' + esc(c.en) + '</p></div>' +
        '<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="關閉"></button>' +
      '</div>' +
      '<div class="modal-body">' +
        '<div class="modal-fig"><img src="assets/img/characters/' + c.id + '.png" alt="' + esc(c.name) + '" onerror="this.parentNode.remove()"></div>' +
        '<p>' + esc(c.profile) + '</p>' +
        '<dl class="part-meta">' +
          '<div><dt>力量</dt><dd>' + esc(c.abilityDetail) + '</dd></div>' +
          '<div><dt>性格</dt><dd>' + esc(c.traits.join('、')) + '</dd></div>' +
          '<div><dt>' + esc(c.quoteLabel) + '</dt><dd>' + esc(c.quote) + '</dd></div>' +
        '</dl>' +
        '<p class="fun"><strong>小知識</strong>　' + esc(c.fun) + '</p>' +
      '</div>' +
      '<div class="modal-footer">' +
        '<button type="button" class="btn btn-ghost btn-sm" id="mPrev"><svg class="ic" aria-hidden="true"><use href="#i-left"/></svg> ' + esc(shortName(J.CHARACTERS[(modalIdx + J.CHARACTERS.length - 1) % J.CHARACTERS.length])) + '</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="mPart">看第 ' + p.id + ' 部介紹</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="mNext">' + esc(shortName(J.CHARACTERS[(modalIdx + 1) % J.CHARACTERS.length])) + ' <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></button>' +
      '</div>';
    $('#mPrev').addEventListener('click', () => fillModal(modalIdx - 1));
    $('#mNext').addEventListener('click', () => fillModal(modalIdx + 1));
    $('#mPart').addEventListener('click', () => {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();
      setTimeout(() => J.ui.showPart(p.id), 250);
    });
  }
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]'); if (!b) return;
    fillModal(J.CHARACTERS.findIndex((c) => c.id === b.dataset.open));
    window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
  });

  /* ---------- 血脈關係 ---------- */
  const fam = [];
  J.FAMILY.forEach((f) => fam.push({ a: { id: f.from }, rel: f.rel, b: { id: f.to } }));
  fam.unshift({ a: { id: 'jonathan' }, rel: '宿敵', b: { text: 'DIO' }, foe: true });
  fam.push({ a: { text: 'DIO' }, rel: '兒子', b: { id: 'giorno' } });
  const chip = (n) => n.id
    ? '<button type="button" class="fam-chip" data-char="' + n.id + '">' + esc(shortName(charById(n.id))) + '</button>'
    : '<span class="fam-chip is-text">' + esc(n.text) + '</span>';
  $('#familyList').innerHTML = fam.map((r) =>
    '<li class="' + (r.foe ? 'is-foe' : '') + '">' + chip(r.a) + '<span class="fam-rel">' + (r.foe ? '⚔ ' : '→ ') + esc(r.rel) + '</span>' + chip(r.b) + '</li>').join('');
  // 血脈關係含劇透：防雷模式開啟時先遮住，點一下才顯示
  const famGate = $('#famGate'), famCover = $('#famCover'), famList = $('#familyList');
  let famRevealed = false;
  function syncFam() {
    const locked = spoilerSwitch.checked && !famRevealed;
    famGate.classList.toggle('is-locked', locked);
    famList.setAttribute('aria-hidden', locked ? 'true' : 'false');
    if (locked) famList.setAttribute('inert', ''); else famList.removeAttribute('inert');
    famCover.hidden = !locked;
  }
  famCover.addEventListener('click', () => { famRevealed = true; syncFam(); toast('已顯示血脈關係（含劇透）', 'info', 1800); });
  spoilerSwitch.addEventListener('change', () => { if (spoilerSwitch.checked) famRevealed = false; syncFam(); });
  syncFam();
  $('#familyList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-char]'); if (!b) return;
    const card = document.getElementById('char-' + b.dataset.char);
    if (!card) return;
    const col = card.closest('.char-col');
    if (col && col.hidden) { $('#charFilter [data-filter="all"]').click(); }
    card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash');
  });

  /* ---------- 粉絲問卷 ---------- */
  const form = $('#surveyForm');
  const partSel = $('#fPart');
  J.PARTS.forEach((p) => { const o = document.createElement('option'); o.value = p.id; o.textContent = '第 ' + p.id + ' 部　' + p.title; partSel.appendChild(o); });
  $('#standList').innerHTML = J.STANDS.map((s) => '<option value="' + esc(s.name) + '"></option>').join('');
  const fanTypes = ['新手入坑', '動畫派', '漫畫派', '動畫漫畫都看'];
  const fanEl = $('#fanType');
  fanEl.innerHTML = fanTypes.map((t) => '<button type="button" class="chip" role="radio" aria-checked="false" data-v="' + t + '">' + t + '</button>').join('');
  let fanVal = '';
  fanEl.addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    fanVal = b.dataset.v;
    $$('.chip', fanEl).forEach((x) => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
  });
  fanEl.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const items = $$('.chip', fanEl); const i = items.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const n = items[(i + (e.key === 'ArrowRight' ? 1 : items.length - 1)) % items.length];
    n.focus(); n.click();
  });

  const msgEl = $('#fMsg'), countEl = $('#fCount');
  msgEl.addEventListener('input', () => {
    countEl.textContent = msgEl.value.length + ' / 200';
    countEl.classList.toggle('is-near', msgEl.value.length >= 180);
  });

  function setMsg(el, msg, ok) {
    const m = document.getElementById(el.id + 'Msg') || (el.id === 'fAgree' ? $('#fAgreeMsg') : null);
    el.classList.toggle('is-invalid', !!msg);
    el.classList.toggle('is-valid', !msg && !!ok);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (m) { m.textContent = msg || (ok ? '✓ 看起來沒問題' : ''); m.className = 'field-msg' + (msg ? ' is-err' : ok ? ' is-ok' : ''); }
  }
  function validate(el) {
    let msg = '';
    if (el.id === 'fName') { if (!el.value.trim()) msg = '請告訴我們怎麼稱呼你'; }
    else if (el.id === 'fEmail') {
      if (!el.value.trim()) msg = '請輸入 Email';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())) msg = 'Email 格式好像不太對，例如 name@example.com';
    } else if (el.id === 'fAgree') { if (!el.checked) msg = '請勾選這個項目才能送出'; }
    setMsg(el, msg, el.id !== 'fAgree');
    return !msg;
  }
  const required = ['fName', 'fEmail', 'fAgree'].map((id) => document.getElementById(id));
  required.forEach((el) => {
    el.addEventListener('blur', () => { if (el.type === 'checkbox' || el.value) validate(el); });
    el.addEventListener('input', () => { if (el.classList.contains('is-invalid')) validate(el); });
    el.addEventListener('change', () => { if (el.type === 'checkbox') validate(el); });
  });

  const submit = $('#fSubmit');
  const status = $('#formStatus');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = required.filter((el) => !validate(el));
    if (bad.length) {
      status.textContent = '還有 ' + bad.length + ' 個欄位需要修正';
      status.className = 'form-status is-err';
      bad[0].focus();
      toast('請先修正標紅的欄位', 'err', 2600);
      return;
    }
    status.textContent = '';
    submit.disabled = true;
    submit.classList.add('is-loading');
    submit.querySelector('.label').textContent = '送出中…';
         const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdQcD3mGk9IUw8xBC9yf11rFd78sBa-fLe1Lb4Mu2rbIITCsw/formResponse';
    const body = new URLSearchParams();
    body.append('entry.662293589', $('#fName').value.trim());
    body.append('entry.1235500641', partSel.value ? '第 ' + partSel.value + ' 部' : '');
    body.append('entry.599444048', $('#fStand').value.trim());
    if (fanVal) body.append('entry.1713865977', fanVal);
    body.append('entry.248480334', msgEl.value.trim());
    try { fetch(FORM_URL, { method: 'POST', mode: 'no-cors', body }).catch(() => {}); } catch (err) {}
    setTimeout(() => {
      const name = $('#fName').value.trim();
      const part = partSel.value ? '第 ' + partSel.value + ' 部' : '尚未選擇';
      const stand = $('#fStand').value.trim() || '尚未填寫';
      $('#formPanel').innerHTML =
        '<div class="form-done" role="status">' +
          '<span class="done-ic" aria-hidden="true"><svg class="ic"><use href="#i-check"/></svg></span>' +
          '<h3>謝謝你，' + esc(name) + '！</h3>' +
          '<p class="prophecy">你的下一句話是「<strong>不客氣</strong>」！</p>' +
          '<ul class="done-sum"><li>最喜歡的部別：' + esc(part) + '</li><li>最喜歡的替身：' + esc(stand) + '</li><li>粉絲類型：' + esc(fanVal || '尚未選擇') + '</li></ul>' +
          '<button type="button" class="btn btn-ghost" id="formAgain">再填一份</button>' +
        '</div>';
      $('#formAgain').addEventListener('click', () => { location.hash = '#contact'; location.reload(); });
      J.ui.unlockEgg('prophecy');
    }, 900);
  });
})();
