/* =========================================================
   共用工具：選取器、localStorage、提示（toast）、彩蛋解鎖
   ========================================================= */
(function () {
  'use strict';
  const J = window.JOJO;

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // localStorage 在無痕或被封鎖時會丟錯，所有讀寫都包 try/catch
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  // 簡單 HTML 跳脫，避免把資料直接塞進 innerHTML
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- 提示 ---------- */
  function toast(msg, type, ms) {
    const stack = $('#toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'jj-toast is-' + (type || 'info');
    el.setAttribute('role', 'status');
    el.innerHTML = '<span class="jj-toast-ic" aria-hidden="true"></span><span class="jj-toast-msg"></span>';
    el.querySelector('.jj-toast-msg').textContent = msg;
    stack.appendChild(el);
    while (stack.children.length > 3) stack.firstElementChild.remove();
    requestAnimationFrame(() => el.classList.add('in'));
    setTimeout(() => {
      el.classList.remove('in');
      setTimeout(() => el.remove(), 300);
    }, ms || 3200);
  }

  /* ---------- 彩蛋 ---------- */
  const EGG_KEY = 'jojo_eggs_v1';
  let found = store.get(EGG_KEY, []);
  if (!Array.isArray(found)) found = [];
  const listeners = [];

  function eggState() { return found.slice(); }
  function hasEgg(id) { return found.indexOf(id) !== -1; }
  function unlockEgg(id) {
    const egg = J.EGGS.find((e) => e.id === id);
    if (!egg) return false;
    const first = !hasEgg(id);
    if (first) {
      found.push(id);
      store.set(EGG_KEY, found);
      listeners.forEach((fn) => fn());
    }
    toast((first ? '彩蛋解鎖：' + egg.name + '｜' : '') + egg.found, first ? 'ok' : 'info', first ? 4200 : 2600);
    return first;
  }
  function resetEggs() { found = []; store.set(EGG_KEY, found); listeners.forEach((fn) => fn()); }
  function onEggChange(fn) { listeners.push(fn); }

  J.ui = { $, $$, reduce, store, esc, toast, eggState, hasEgg, unlockEgg, resetEggs, onEggChange };
})();
