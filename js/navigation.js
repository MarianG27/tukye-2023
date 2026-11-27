/* =========================================================================
   navigation.js — slide-uri, săgeți, tastatură, swipe, progres, fullscreen
   ========================================================================= */

window.Nav = (function () {
  'use strict';

  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  const dotsEl = document.querySelector('.dots');
  const bar = document.querySelector('.progress__bar');
  const cur = document.querySelector('.counter__cur');
  const tot = document.querySelector('.counter__tot');
  const prevBtn = document.querySelector('.arrow--prev');
  const nextBtn = document.querySelector('.arrow--next');
  const listeners = [];

  let current = 0;
  let locked = false;
  const pad = n => String(n).padStart(2, '0');

  /* ---------- puncte de navigare ---------- */
  slides.forEach((s, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `${pad(i + 1)} — ${s.dataset.title}`);
    b.innerHTML = `<span>${pad(i + 1)} · ${s.dataset.title}</span>`;
    b.addEventListener('click', () => go(i));
    dotsEl.appendChild(b);
  });
  const dots = Array.from(dotsEl.children);
  tot.textContent = pad(total);

  /* ---------- bara de sus devine opacă când pagina e derulată ---------- */
  const topbar = document.querySelector('.topbar');
  const syncTopbar = () => topbar.classList.toggle('is-solid', slides[current].scrollTop > 24);
  slides.forEach(s => s.addEventListener('scroll', syncTopbar, { passive: true }));

  /* ---------- schimbarea slide-ului ---------- */
  function go(i, opts = {}) {
    i = Math.max(0, Math.min(total - 1, i));
    if (i === current && !opts.force) return;
    if (locked && !opts.force) return;
    locked = true;

    const from = slides[current];
    const to = slides[i];
    const dir = i > current ? 1 : -1;

    if (from !== to) {
      from.classList.remove('is-active', 'is-in');
      from.classList.add('is-leaving');
      // tranziție cinematografică: noul slide se „deschide” ca o cortină
      to.style.clipPath = dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
      to.scrollTop = 0;
      // forțăm reflow pentru ca tranziția să pornească
      void to.offsetWidth;
      to.classList.add('is-active');
      to.style.clipPath = 'inset(0 0 0 0)';
      setTimeout(() => from.classList.remove('is-leaving'), 1100);
    } else {
      to.classList.add('is-active');
    }

    const prev = current;
    current = i;
    setTimeout(() => to.classList.add('is-in'), 250);
    setTimeout(() => { locked = false; }, 750);

    updateUI();
    if (history.replaceState) history.replaceState(null, '', '#' + (i + 1));
    listeners.forEach(fn => fn(i, prev));
  }

  function updateUI() {
    document.body.classList.toggle('is-intro', current === 0);
    bar.style.width = ((current + 1) / total * 100) + '%';
    cur.textContent = pad(current + 1);
    dots.forEach((d, k) => d.classList.toggle('is-active', k === current));
    topbar.classList.toggle('is-solid', slides[current].scrollTop > 24);
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;
  }

  const next = () => go(current + 1);
  const prev = () => go(current - 1);

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  document.querySelectorAll('[data-goto]').forEach(el =>
    el.addEventListener('click', () => go(+el.dataset.goto)));

  /* ---------- tastatură ---------- */
  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); go(0); break;
      case 'End': e.preventDefault(); go(total - 1); break;
      case 'f': case 'F': toggleFullscreen(); break;
      default:
        if (/^[1-8]$/.test(e.key)) go(+e.key - 1);
    }
  });

  /* ---------- swipe pe mobil ---------- */
  let sx = 0, sy = 0, st = 0, swipeOk = true;
  document.addEventListener('touchstart', e => {
    const t = e.touches[0];
    sx = t.clientX; sy = t.clientY; st = Date.now();
    // nu interpretăm ca swipe gesturile făcute pe hărți
    swipeOk = !e.target.closest('.map, .htl, input');
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (!swipeOk) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Date.now() - st < 700 && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      dx < 0 ? next() : prev();
    }
  }, { passive: true });

  /* ---------- fullscreen ---------- */
  function toggleFullscreen() {
    const d = document;
    const el = d.documentElement;
    if (!d.fullscreenElement && !d.webkitFullscreenElement) {
      (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el);
    } else {
      (d.exitFullscreen || d.webkitExitFullscreen || function () {}).call(d);
    }
  }
  document.getElementById('btnFullscreen').addEventListener('click', toggleFullscreen);

  /* ---------- pornire ---------- */
  function init() {
    const h = parseInt((location.hash || '').slice(1), 10);
    const start = h >= 1 && h <= total ? h - 1 : 0;
    current = start;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === start));
    updateUI();
    setTimeout(() => slides[start].classList.add('is-in'), 300);
    listeners.forEach(fn => fn(start, -1));
  }

  return {
    go, next, prev, init,
    onChange: fn => listeners.push(fn),
    get index() { return current; },
    total, slides
  };
})();
