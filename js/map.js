/* =========================================================
   地圖：東京與大阪的 THE★JOJO WORLD（Leaflet + OpenStreetMap）
   - 點一下地圖才啟用拖曳／滾輪，避免手機與滑鼠捲動頁面時被地圖卡住
   - 地圖圖磚載入失敗時，右側的資訊卡與連結仍可使用
   ========================================================= */
(function () {
  'use strict';
  const J = window.JOJO;
  const { $, $$, esc, toast, reduce } = J.ui;

  const tabs = $('#cityTabs');
  const card = $('#placeCard');
  const wrap = $('#mapWrap');
  const lock = $('#mapLock');
  const fallback = $('#mapFallback');
  const gmap = (p) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.name + ' ' + p.address);

  let map = null;
  const markers = {};
  let current = J.PLACES[0].id;

  /* ---------- 城市切換鈕 ---------- */
  tabs.innerHTML =
    J.PLACES.map((p, i) => '<button type="button" class="chip' + (i === 0 ? ' is-on' : '') + '" data-id="' + p.id + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + esc(p.city) + '</button>').join('');
  tabs.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) select(b.dataset.id, true); });

  /* ---------- 資訊卡 ---------- */
  function renderCard() {
    if (current === 'all') {
      card.innerHTML =
        '<div class="place-head"><h3>兩座常設體驗店，一正一邪</h3></div>' +
        '<p class="theme">東京以「黃金精神」為主題，大阪則反過來，以歷代反派為主題。可以從上方選一個城市，看地址、交通與亮點。</p>' +
        '<ul class="place-pick">' + J.PLACES.map((p) =>
          '<li><button type="button" class="pick" data-id="' + p.id + '"><strong>' + esc(p.city) + '</strong><span>' + esc(p.name) + '</span><small>' + esc(p.opened) + '</small></button></li>').join('') + '</ul>' +
        '<p class="place-tip"><svg class="ic" aria-hidden="true"><use href="#i-pin"/></svg> 東京與大阪之間搭新幹線，約 2.5 小時。</p>';
      return;
    }
    const p = J.PLACES.find((x) => x.id === current);
    card.innerHTML =
      '<div class="place-head"><span class="pill">' + esc(p.city) + '</span><h3>' + esc(p.name) + '</h3><p class="opened">' + esc(p.opened) + '</p></div>' +
      '<p class="theme">' + esc(p.theme) + '</p>' +
      '<dl class="place-meta">' +
        '<div><dt>地址</dt><dd>' + esc(p.address) + '</dd></div>' +
        '<div><dt>營業時間</dt><dd>' + esc(p.hours) + '</dd></div>' +
        '<div><dt>交通</dt><dd>' + esc(p.access) + '</dd></div>' +
      '</dl>' +
      '<ul class="place-hl">' + p.highlights.map((h) => '<li>' + esc(h) + '</li>').join('') + '</ul>' +
      '<div class="place-actions">' +
        '<a class="btn btn-jojo btn-sm" href="' + esc(p.official) + '" target="_blank" rel="noopener noreferrer">官方網站 <svg class="ic" aria-hidden="true"><use href="#i-link"/></svg></a>' +
        '<a class="btn btn-ghost btn-sm" href="' + esc(gmap(p)) + '" target="_blank" rel="noopener noreferrer">Google 地圖 <svg class="ic" aria-hidden="true"><use href="#i-pin"/></svg></a>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="copyAddr"><svg class="ic" aria-hidden="true"><use href="#i-copy"/></svg> <span class="label">複製地址</span></button>' +
      '</div>';
    $('#copyAddr').addEventListener('click', () => copy(p.address.replace(/^〒\S+\s/, ''), $('#copyAddr .label')));
  }
  card.addEventListener('click', (e) => { const b = e.target.closest('.pick'); if (b) select(b.dataset.id, true); });

  function copy(text, labelEl) {
    const ok = () => {
      if (labelEl) { labelEl.textContent = '已複製 ✓'; setTimeout(() => { labelEl.textContent = '複製地址'; }, 1800); }
      toast('已複製地址', 'ok', 2000);
    };
    const old = () => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      let good = false; try { good = document.execCommand('copy'); } catch (e) { good = false; }
      ta.remove();
      if (good) ok(); else toast('無法自動複製，請手動選取地址', 'err', 3000);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, old); else old();
  }

  /* ---------- 選擇城市：直接換 Google 地圖 ---------- */
  const frame = document.createElement('iframe');
  frame.className = 'map-embed'; frame.title = 'Google 地圖：THE★JOJO WORLD'; frame.loading = 'lazy'; frame.referrerPolicy = 'no-referrer-when-downgrade';
  frame.setAttribute('allowfullscreen', '');
  wrap.appendChild(frame);
  function select(id) {
    current = id;
    $$('.chip', tabs).forEach((b) => { const on = b.dataset.id === id; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    renderCard();
    const p = J.PLACES.find((x) => x.id === id);
    frame.src = 'https://www.google.com/maps?q=' + encodeURIComponent(p.name + ' ' + p.address) + '&z=16&hl=zh-TW&output=embed';
  }
  select(current);
})();
