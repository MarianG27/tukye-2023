/* =========================================================================
   animations.js — seismograf, diagrama educativă, contoare, ceas, parallax
   ========================================================================= */

window.Anim = (function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------------
     1. Seismograf animat (pagina 1)
     --------------------------------------------------------------------- */
  function seismograph() {
    const path = document.getElementById('seismoPath');
    if (!path) return;
    const W = 1200, H = 80, N = 240;
    let t = 0;
    let burst = 0; // intensitatea unui „cutremur” trecător

    function frame() {
      t += 1;
      if (Math.random() < 0.004) burst = 1;
      burst *= 0.985;
      let d = '';
      for (let i = 0; i <= N; i++) {
        const x = (i / N) * W;
        const phase = (i + t) * 0.18;
        // zgomot de fond + undă de cutremur care se deplasează
        const quiet = Math.sin(phase) * 1.2 + Math.sin(phase * 2.7) * 0.8 + (Math.random() - .5) * 1.4;
        const center = (t * 3) % (N * 1.6);
        const env = Math.exp(-Math.pow((i - center) / 18, 2));
        const quake = Math.sin(i * 1.7 + t * 0.6) * 26 * env * (0.35 + burst);
        const y = H / 2 + quiet + quake;
        d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      path.setAttribute('d', d);
      if (!reduced) requestAnimationFrame(frame);
    }
    frame();
  }

  /* ---------------------------------------------------------------------
     2. Diagrama „Ce este un cutremur?” (pagina 3)
     --------------------------------------------------------------------- */
  const INFO = {
    plate: {
      tag: 'Plăci tectonice',
      title: 'Bucăți uriașe din scoarță',
      text: 'Litosfera — scoarța împreună cu partea superioară a mantalei — este împărțită în aproximativ 15 plăci mari. Ele „plutesc” pe un strat mai plastic al mantalei și se mișcă cu 1–10 cm pe an. Acolo unde plăcile se ciocnesc, se depărtează sau alunecă una pe lângă alta, se produc cele mai multe cutremure.'
    },
    fault: {
      tag: 'Falie',
      title: 'O fractură în rocă',
      text: 'Falia este o ruptură în scoarță de-a lungul căreia blocurile de rocă s-au deplasat. Frecarea le ține blocate, iar tensiunea se acumulează ani sau secole. Când rezistența rocii este depășită, blocurile alunecă brusc — uneori cu câțiva metri în câteva secunde.'
    },
    hypo: {
      tag: 'Hipocentru (focar)',
      title: 'Locul unde începe ruptura',
      text: 'Hipocentrul este punctul din adâncime unde roca începe să se rupă. Cutremurele din 6 februarie 2023 au avut focarul la aproximativ 10 km adâncime — foarte aproape de suprafață, de aceea zguduirea a fost atât de puternică.'
    },
    epi: {
      tag: 'Epicentru',
      title: 'Punctul de la suprafață',
      text: 'Epicentrul este punctul de pe suprafața Pământului aflat exact deasupra hipocentrului. Pe hărți, cutremurele sunt marcate prin epicentru. De obicei, aici zguduirea este cea mai puternică — dar la cutremurele foarte mari, distrugerile se întind de-a lungul întregii falii rupte.'
    },
    waves: {
      tag: 'Unde seismice',
      title: 'Energia care călătorește prin rocă',
      text: 'Energia eliberată se propagă în toate direcțiile sub formă de unde. Undele P (primare) sunt cele mai rapide, de circa 6 km/s în scoarță. Urmează undele S (secundare), mai lente, care mișcă solul lateral. Undele de suprafață ajung ultimele, dar au amplitudinea cea mai mare și produc cele mai multe pagube.'
    }
  };

  function diagram() {
    const wrap = document.getElementById('diagram');
    if (!wrap) return;
    const panel = document.getElementById('infoPanel');
    const hotspots = wrap.querySelectorAll('.hotspot');
    const wavesG = document.getElementById('waves');
    const btn = document.getElementById('btnQuake');
    const NS = 'http://www.w3.org/2000/svg';
    let running = false;

    function show(key) {
      const d = INFO[key];
      if (!d) return;
      hotspots.forEach(h => h.classList.toggle('is-active', h.dataset.info === key));
      wrap.dataset.focus = key;
      panel.innerHTML = `<p class="info__tag">${d.tag}</p><h3 class="info__title">${d.title}</h3><p class="info__text">${d.text}</p>`;
      panel.classList.remove('is-swap'); void panel.offsetWidth; panel.classList.add('is-swap');
      if (key === 'waves') emitWaves(1);
    }
    hotspots.forEach(h => h.addEventListener('click', () => show(h.dataset.info)));

    function ring(cls, delay, dur, maxR) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', 378); c.setAttribute('cy', 300); c.setAttribute('r', 4);
      c.setAttribute('class', 'wave-ring ' + cls);
      wavesG.appendChild(c);
      const start = performance.now() + delay;
      function step(now) {
        const p = (now - start) / dur;
        if (p < 0) { c.setAttribute('opacity', 0); return requestAnimationFrame(step); }
        if (p >= 1) { c.remove(); return; }
        c.setAttribute('r', 4 + p * maxR);
        c.setAttribute('opacity', (1 - p) * 0.9);
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function emitWaves(sets) {
      for (let s = 0; s < sets; s++) {
        const o = s * 700;
        ring('wave-ring--p', o, 1600, 520);
        ring('wave-ring--s', o + 350, 2300, 480);
        ring('wave-ring--surf', o + 800, 3000, 430);
      }
    }

    btn.addEventListener('click', () => {
      if (running) return;
      running = true;
      btn.classList.add('is-running');
      btn.lastChild.textContent = ' Tensiunea se acumulează…';
      delete wrap.dataset.focus;
      hotspots.forEach(h => h.classList.remove('is-active'));
      wrap.classList.add('is-stress');
      setTimeout(() => {
        btn.lastChild.textContent = ' Ruptură! Undele se propagă';
        wrap.classList.remove('is-stress');
        wrap.classList.add('is-slip');
        emitWaves(3);
      }, 2200);
      setTimeout(() => {
        wrap.classList.remove('is-slip');
        btn.classList.remove('is-running');
        btn.lastChild.textContent = ' Declanșează din nou';
        running = false;
      }, 5200);
    });
  }

  /* ---------------------------------------------------------------------
     3. Contoare animate
     --------------------------------------------------------------------- */
  const fmt = (v, dec) => v.toLocaleString('ro-RO', { minimumFractionDigits: dec, maximumFractionDigits: dec });

  function countUp(el, to, dec = 0, dur = 1800) {
    if (reduced) { el.textContent = fmt(to, dec); return; }
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e, dec);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    // garantează valoarea finală exactă (chiar dacă tab-ul a fost în fundal)
    setTimeout(() => { el.textContent = fmt(to, dec); }, dur + 80);
  }

  function renderStats(container, list) {
    container.innerHTML = list.map(s => `
      <div class="stat">
        <span class="stat__num">${s.prefix || ''}<span class="js-count" data-to="${s.value}" data-dec="${s.decimals || 0}">0</span>${s.suffix || ''}</span>
        <span class="stat__label">${s.label}</span>
        <span class="stat__src">Sursa: ${s.source}</span>
      </div>`).join('');
  }

  function runCounters(scope) {
    scope.querySelectorAll('.js-count').forEach((el, i) => {
      el.textContent = '0';
      setTimeout(() => countUp(el, parseFloat(el.dataset.to), +el.dataset.dec), 200 + i * 120);
    });
  }

  /* ---------------------------------------------------------------------
     4. Ceasul din pagina 5
     --------------------------------------------------------------------- */
  let clockRaf = null, clockFinal = null;
  function animateClock(toHHMM, fromHHMM) {
    clearTimeout(clockFinal);
    clockFinal = setTimeout(() => {
      cancelAnimationFrame(clockRaf);
      const c = document.getElementById('clockTime');
      if (c) c.textContent = toHHMM;
    }, 1400);
    const el = document.getElementById('clockTime');
    if (!el) return;
    const toMin = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
    const a = toMin(fromHHMM || el.textContent || '00:00');
    const b = toMin(toHHMM);
    cancelAnimationFrame(clockRaf);
    if (reduced) { el.textContent = toHHMM; return; }
    const t0 = performance.now(), dur = 1300;
    function step(now) {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      const m = Math.round(a + (b - a) * e);
      el.textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
      if (p < 1) clockRaf = requestAnimationFrame(step);
    }
    clockRaf = requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------------------
     5. Parallax foarte discret (mouse)
     --------------------------------------------------------------------- */
  function parallax() {
    if (reduced || window.matchMedia('(hover: none)').matches) return;
    let tx = 0, ty = 0, x = 0, y = 0;
    window.addEventListener('mousemove', e => {
      tx = (e.clientX / window.innerWidth - .5);
      ty = (e.clientY / window.innerHeight - .5);
    });
    function loop() {
      x += (tx - x) * 0.05; y += (ty - y) * 0.05;
      document.querySelectorAll('.slide.is-active .parallax').forEach(el => {
        const d = parseFloat(el.dataset.depth || .3);
        el.style.transform = `translate3d(${(-x * 18 * d).toFixed(2)}px, ${(-y * 14 * d).toFixed(2)}px, 0)`;
      });
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* ---------------------------------------------------------------------
     6. Elemente care apar în cascadă la intrarea în slide
     --------------------------------------------------------------------- */
  function tagReveals() {
    const sel = [
      '.slide:not(.slide--intro) .kicker', '.slide:not(.slide--intro) .h2', '.day__title',
      '.slide:not(.slide--intro) .lead', '.reasons li', '.why__media', '.diagram', '.science__side',
      '.tectonic__text > *:not(.kicker):not(.h2):not(.lead)', '.timeline', '.clock',
      '.impact__col', '.history__timeline', '.learn', '.end__text', '.quote', '#btnReplay', '.biblio'
    ].join(',');
    document.querySelectorAll('.slide').forEach(slide => {
      let k = 0;
      slide.querySelectorAll(sel).forEach(el => {
        el.setAttribute('data-anim', '');
        el.style.setProperty('--d', Math.min(k * 0.09, 0.9) + 's');
        k++;
      });
    });
  }

  return { seismograph, diagram, renderStats, runCounters, animateClock, parallax, tagReveals, reduced };
})();
