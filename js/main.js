/* =========================================================================
   main.js — leagă totul: fotografii, hărți, grafice, cronologii, narațiune
   ========================================================================= */

(function () {
  'use strict';

  const D = window.TQ;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* =====================================================================
     1. FOTOGRAFII + ATRIBUIRI
     ===================================================================== */
  function loadPhotos() {
    $$('img[data-photo]').forEach(img => {
      const p = D.photos[img.dataset.photo];
      if (!p) return;
      img.alt = p.caption;
      img.decoding = 'async';
      if (!img.closest('.slide--intro')) img.loading = 'lazy';
      img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
      img.addEventListener('error', () => {
        // fallback: dacă imaginea locală lipsește, încercăm sursa Wikimedia
        if (img.src.indexOf(p.remote) === -1 && p.remote) { img.src = p.remote; return; }
        img.classList.add('is-broken');
      });
      img.src = p.src;
    });
    $$('[data-credit]').forEach(el => {
      const p = D.photos[el.dataset.credit];
      if (!p) return;
      el.innerHTML = `${esc(p.caption)} Foto: ${esc(p.author)} · <a href="${p.page}" target="_blank" rel="noopener">${esc(p.license)}, Wikimedia Commons</a>`;
    });
  }

  /* =====================================================================
     2. HĂRȚI (Leaflet)
     ===================================================================== */
  const hasLeaflet = typeof window.L !== 'undefined';
  // Hărți de bază Esri (gratuite, fără cheie API, cu atribuire obligatorie)
  const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
  const TILE = ESRI + 'Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}';
  const TILE_RELIEF = ESRI + 'Elevation/World_Hillshade_Dark/MapServer/tile/{z}/{y}/{x}';
  const TILE_LABELS = ESRI + 'Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}';
  const ATTR = 'Tiles &copy; <a href="https://www.esri.com/">Esri</a> — Esri, HERE, Garmin, USGS, NGA, EPA, NPS';

  function baseLayers(map, labels) {
    L.tileLayer(TILE, { attribution: ATTR, maxZoom: 16 }).addTo(map);
    L.tileLayer(TILE_RELIEF, { maxZoom: 16, opacity: .55 }).addTo(map);
    if (labels) L.tileLayer(TILE_LABELS, { maxZoom: 16, opacity: .6 }).addTo(map);
  }

  function mapFallback(id) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '<div class="map-fallback">Harta interactivă nu a putut fi încărcată (este nevoie de conexiune la internet).<br>Epicentre: 37,23°N 37,01°E (M 7,8) · 38,02°N 37,20°E (M 7,5).</div>';
  }

  function quakeIcon(size, current) {
    return L.divIcon({ className: 'quake-marker' + (current ? ' is-current' : ''), html: '<span></span>', iconSize: [size, size], iconAnchor: [size / 2, size / 2] });
  }

  function eventPopup(e) {
    return `<h4>M ${e.mag} — ${esc(e.place)}</h4>
      <p class="pop-meta">6 FEB 2023 · ${e.time} ORA LOCALĂ · ${e.utc}</p>
      <p><b>Adâncime:</b> ${esc(e.depth)}<br><b>AFAD:</b> M ${e.magAfad}</p>
      <p>${esc(e.text)}</p>
      ${e.usgs ? `<a href="${e.usgs}" target="_blank" rel="noopener">Pagina USGS a evenimentului ↗</a>` : ''}`;
  }

  /* ---- harta tectonică (pagina 4) ---- */
  let mapT = null;
  const tLayers = {};

  function initTectonicMap() {
    if (mapT) { mapT.invalidateSize(); return; }
    if (!hasLeaflet) return mapFallback('mapTectonic');

    mapT = L.map('mapTectonic', { zoomControl: false, scrollWheelZoom: false, attributionControl: true, minZoom: 4, maxZoom: 9 });
    L.control.zoom({ position: 'bottomright' }).addTo(mapT);
    if (window.innerWidth < 700) mapT.setView([37.8, 36.5], 5);
    else mapT.fitBounds([[32.5, 27], [42.5, 44]]);
    baseLayers(mapT, true);

    const F = D.faults;
    const line = (f, w, dash) => L.polyline(f.coords, { color: f.color, weight: w, opacity: .95, dashArray: dash, lineCap: 'round' })
      .bindPopup(`<h4>${f.name}</h4><p>${f.desc}</p>`);

    tLayers.eaf = L.layerGroup([line(F.eaf, 4)]).addTo(mapT);
    tLayers.naf = L.layerGroup([line(F.naf, 3)]).addTo(mapT);
    tLayers.others = L.layerGroup([line(F.dsf, 2, '6 6'), line(F.bz, 2, '6 6'), line(F.cyprus, 2, '2 7')]).addTo(mapT);

    // etichetele plăcilor
    D.plates.forEach(p => {
      L.marker([p.lat, p.lng], {
        interactive: false,
        icon: L.divIcon({ className: 'plate-label', html: `${p.name}${p.arrow ? `<small>${p.arrow}</small>` : ''}`, iconSize: null })
      }).addTo(mapT);
    });

    // rupturile și epicentrele din 2023
    const q = [];
    q.push(L.polyline(D.ruptures.eq1, { color: '#9e2a2b', weight: 9, opacity: .45 }));
    q.push(L.polyline(D.ruptures.eq3, { color: '#9e2a2b', weight: 7, opacity: .4 }));
    D.events.forEach((e, i) => {
      q.push(L.marker([e.lat, e.lng], { icon: quakeIcon(i === 1 ? 12 : 16), title: `M ${e.mag}` }).bindPopup(eventPopup(e), { maxWidth: 300 }));
    });
    tLayers.quakes = L.layerGroup(q).addTo(mapT);

    // legenda: apăsare = zoom pe element
    $$('.map__legend button').forEach(b => b.addEventListener('click', () => {
      $$('.map__legend button').forEach(x => x.classList.toggle('is-active', x === b));
      const key = b.dataset.fault;
      if (key === 'quakes') { mapT.flyTo([37.6, 37.1], 7, { duration: 1.2 }); }
      else if (key === 'eaf') { mapT.flyToBounds(L.latLngBounds(F.eaf.coords), { padding: [40, 40], duration: 1.2 }); }
      else if (key === 'naf') { mapT.flyToBounds(L.latLngBounds(F.naf.coords), { padding: [40, 40], duration: 1.2 }); }
      else { mapT.flyTo([36.5, 36], 5, { duration: 1.2 }); }
    }));
  }

  /* ---- harta zilei de 6 februarie (pagina 5) ---- */
  let mapD = null;
  const dMarkers = [];

  function initDayMap() {
    if (mapD) { mapD.invalidateSize(); return; }
    if (!hasLeaflet) return mapFallback('mapDay');

    mapD = L.map('mapDay', { scrollWheelZoom: false, minZoom: 5, maxZoom: 11 }).setView([37.35, 37.0], 7);
    baseLayers(mapD, false);

    // zona afectată (schematică): buffer în jurul rupturilor
    L.polyline(D.ruptures.eq1, { color: '#9e2a2b', weight: 46, opacity: .16, lineCap: 'round' }).addTo(mapD);
    L.polyline(D.ruptures.eq3, { color: '#9e2a2b', weight: 40, opacity: .14, lineCap: 'round' }).addTo(mapD);
    L.polyline(D.ruptures.eq1, { color: '#9e2a2b', weight: 3, opacity: .9 }).bindTooltip('Ruptura cutremurului de 7,8 (≈ 350 km)').addTo(mapD);
    L.polyline(D.ruptures.eq3, { color: '#c0504d', weight: 3, opacity: .9, dashArray: '8 6' }).bindTooltip('Ruptura cutremurului de 7,5 (≈ 150 km)').addTo(mapD);

    D.cities.forEach(c => {
      L.circleMarker([c.lat, c.lng], { radius: 4, color: '#F2F0E9', weight: 1.5, fillColor: '#101923', fillOpacity: 1 })
        .bindPopup(`<h4>${esc(c.name)}</h4><p>${esc(c.note)}</p>`).addTo(mapD);
      L.marker([c.lat, c.lng], { interactive: false, icon: L.divIcon({ className: 'city-label', html: esc(c.name), iconSize: null, iconAnchor: [-2, 7] }) }).addTo(mapD);
    });

    D.events.forEach((e, i) => {
      const m = L.marker([e.lat, e.lng], { icon: quakeIcon(i === 1 ? 12 : 18), zIndexOffset: 1000 })
        .bindPopup(eventPopup(e), { maxWidth: 300 })
        .on('click', () => selectEvent(i, true))
        .addTo(mapD);
      dMarkers.push(m);
    });
  }

  /* =====================================================================
     3. CRONOLOGIA DIN 6 FEBRUARIE (pagina 5)
     ===================================================================== */
  let currentEvent = -1;
  let tlTimer = [];

  function selectEvent(i, fromMap) {
    const e = D.events[i];
    const card = $('#eventCard');
    const prevTime = currentEvent >= 0 ? D.events[currentEvent].time : '00:00';
    currentEvent = i;

    $$('.tl-item').forEach((li, k) => {
      li.classList.toggle('is-current', k === i);
      li.classList.toggle('is-reached', k < i);
    });
    const fill = $('.timeline__fill');
    const pct = [12, 42, 100][i];
    if (window.matchMedia('(max-width: 900px)').matches) { fill.style.height = pct + '%'; fill.style.width = ''; }
    else { fill.style.width = pct + '%'; fill.style.height = ''; }

    Anim.animateClock(e.time, prevTime);

    card.innerHTML = `
      <p class="event-card__time">${e.time} · ${e.utc}</p>
      <h3 class="event-card__title">${esc(e.title)}</h3>
      <dl class="event-card__meta">
        <dt>Magnitudine</dt><dd>M ${e.mag} (USGS) · M ${e.magAfad} (AFAD)</dd>
        <dt>Epicentru</dt><dd>${esc(e.place)}</dd>
        <dt>Adâncime</dt><dd>${esc(e.depth)}</dd>
      </dl>
      <p class="event-card__text">${esc(e.text)}</p>
      ${e.usgs ? `<a class="event-card__link" href="${e.usgs}" target="_blank" rel="noopener">Date oficiale USGS ↗</a>` : ''}`;
    card.classList.remove('is-swap'); void card.offsetWidth; card.classList.add('is-swap');

    if (mapD) {
      dMarkers.forEach((m, k) => m.setIcon(quakeIcon(k === 1 ? 12 : 18, k === i)));
      if (!fromMap) mapD.flyTo([e.lat, e.lng], 7.5, { duration: 1.1 });
    }
  }

  function playTimeline() {
    tlTimer.forEach(clearTimeout); tlTimer = [];
    currentEvent = -1;
    const clock = $('#clockTime'); if (clock) clock.textContent = '00:00';
    $$('.tl-item').forEach(li => li.classList.remove('is-current', 'is-reached'));
    const fill = $('.timeline__fill'); if (fill) { fill.style.width = '0'; fill.style.height = '0'; }
    tlTimer.push(setTimeout(() => selectEvent(0), 700));
    tlTimer.push(setTimeout(() => selectEvent(1), 3200));
    tlTimer.push(setTimeout(() => selectEvent(2), 5700));
  }

  $$('.tl-item').forEach(li => li.querySelector('button').addEventListener('click', () => {
    tlTimer.forEach(clearTimeout); tlTimer = [];
    selectEvent(+li.dataset.event);
  }));

  /* =====================================================================
     4. CRONOLOGIA ISTORICĂ (pagina 7)
     ===================================================================== */
  function buildHistory() {
    const htl = $('#htl');
    htl.innerHTML = D.history.map((h, i) => `
      <button role="tab" aria-selected="${i === 3}" data-h="${i}">
        <span class="htl__year">${h.year}</span>
        <span class="htl__name">${esc(h.name)}</span>
        <span class="htl__mag">M ${h.mag}</span>
      </button>`).join('');
    $$('button', htl).forEach(b => b.addEventListener('click', () => showHistory(+b.dataset.h)));
    showHistory(3);
  }

  function showHistory(i) {
    const h = D.history[i];
    $$('#htl button').forEach((b, k) => b.setAttribute('aria-selected', k === i));
    const det = $('#hdetail');
    const p = h.photo ? D.photos[h.photo] : null;
    $('.hdetail__media', det).innerHTML = p
      ? `<img src="${p.src}" alt="${esc(p.caption)}" class="is-loaded"><p class="credit">${esc(p.caption)} Foto: ${esc(p.author)} · <a href="${p.page}" target="_blank" rel="noopener">${esc(p.license)}</a></p>`
      : `<div class="hdetail__type"><div><b>${h.year}</b><span>NU EXISTĂ FOTOGRAFII LIBERE DE DREPTURI VERIFICATE<br>PENTRU ACEST EVENIMENT</span></div></div>`;
    $('.hdetail__text', det).innerHTML = `
      <h3>${esc(h.name)}</h3>
      <p class="hdetail__date">${esc(h.date).toUpperCase()}</p>
      <div class="hdetail__facts">
        <div><b>M ${h.mag}</b>magnitudine</div>
        <div><b>${h.deathsLabel}</b>victime</div>
        <div><b style="font-size:17px">${esc(h.fault)}</b>falie</div>
      </div>
      <p>${esc(h.text)}</p>`;
    det.classList.remove('is-swap'); void det.offsetWidth; det.classList.add('is-swap');
  }

  /* =====================================================================
     5. GRAFICE (Chart.js)
     ===================================================================== */
  const charts = {};
  const hasChart = typeof window.Chart !== 'undefined';

  function chartDefaults() {
    if (!hasChart) return;
    Chart.defaults.color = 'rgba(242,240,233,.72)';
    Chart.defaults.font.family = "'IBM Plex Mono', monospace";
    Chart.defaults.font.size = 11;
    Chart.defaults.borderColor = 'rgba(242,240,233,.08)';
  }

  function chartFallback(id, text) {
    const c = document.getElementById(id);
    if (c) c.outerHTML = `<p class="map-fallback" style="height:auto">${text}</p>`;
  }

  function damageChart() {
    $('#chartDamageSrc').textContent = 'Sursa: ' + D.stats.damage.source;
    if (!hasChart) return chartFallback('chartDamage', 'Clădiri rezidențiale: 18,0 mld. $ (53%) · Nerezidențiale: 9,7 mld. $ (28%) · Infrastructură: 6,4 mld. $ (19%)');
    if (charts.damage) { charts.damage.destroy(); }
    const d = D.stats.damage;
    charts.damage = new Chart(document.getElementById('chartDamage'), {
      type: 'bar',
      data: {
        labels: d.labels,
        datasets: [{ data: d.values, backgroundColor: ['#D68A54', 'rgba(214,138,84,.6)', 'rgba(242,240,233,.45)'], borderRadius: 2, barThickness: 26 }]
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        animation: { duration: 1600, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: c => ` ${c.raw.toLocaleString('ro-RO')} miliarde $ (${Math.round(c.raw / 34.1 * 100)}%)` } }
        },
        scales: {
          x: { grid: { color: 'rgba(242,240,233,.06)' }, ticks: { callback: v => v + ' mld. $' } },
          y: { grid: { display: false }, ticks: { color: '#F2F0E9', font: { family: "'Inter', sans-serif", size: 12 } } }
        }
      }
    });
  }

  function historyChart() {
    if (!hasChart) return chartFallback('chartHistory', 'Erzincan 1939: ≈ 33.000 · İzmit 1999: ≈ 17.500 · Elazığ 2020: 41 · Kahramanmaraș 2023: > 50.000 (doar în Turcia)');
    if (charts.history) { charts.history.destroy(); }
    charts.history = new Chart(document.getElementById('chartHistory'), {
      type: 'bar',
      data: {
        labels: D.history.map(h => `${h.year} · ${h.name}`),
        datasets: [{
          data: D.history.map(h => h.deaths),
          backgroundColor: D.history.map((h, i) => i === 3 ? '#9e2a2b' : 'rgba(214,138,84,.7)'),
          borderRadius: 2, barThickness: 22
        }]
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        animation: { duration: 1600, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: c => ' ' + D.history[c.dataIndex].deathsLabel + ' victime' } }
        },
        scales: {
          x: { grid: { color: 'rgba(242,240,233,.06)' }, ticks: { callback: v => v.toLocaleString('ro-RO') } },
          y: { grid: { display: false }, ticks: { color: '#F2F0E9', font: { family: "'Inter', sans-serif", size: 12 } } }
        }
      }
    });
  }

  /* =====================================================================
     6. BIBLIOGRAFIE
     ===================================================================== */
  function buildSources() {
    $('#sourcesList').innerHTML = D.sources.map(s =>
      `<li><b>${esc(s.org)}</b> — ${esc(s.title)}. <a href="${s.url}" target="_blank" rel="noopener">${esc(s.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a></li>`).join('');
    // doar fotografiile folosite efectiv în prezentare
    const used = new Set($$('img[data-photo]').map(i => i.dataset.photo));
    D.history.forEach(h => h.photo && used.add(h.photo));
    $('#photosList').innerHTML = Object.keys(D.photos).filter(k => used.has(k)).map(k => D.photos[k]).map(p =>
      `<li>${esc(p.caption)} — <b>${esc(p.author)}</b>, <a href="${p.page}" target="_blank" rel="noopener">${esc(p.license)}</a></li>`).join('');
  }

  /* =====================================================================
     7. NARAȚIUNE — interfață
     ===================================================================== */
  const btnSound = $('#btnSound');
  const vPlay = $('#vPlay'), vPause = $('#vPause'), vStop = $('#vStop');
  const vRate = $('#vRate'), vRateOut = $('#vRateOut'), vStatus = $('#vStatus'), vCaptions = $('#vCaptions');
  let narrationOn = false;

  function setNarration(on, { speak = true } = {}) {
    if (on && !Voice.supported) {
      showUnsupported();
      return;
    }
    narrationOn = on;
    btnSound.setAttribute('aria-pressed', on);
    document.body.classList.toggle('voice-on', on);
    $('#introVoice').checked = on;
    if (on && speak) Voice.play(D.narration[Nav.index]);
    if (!on) Voice.stop();
  }

  function showUnsupported() {
    document.body.classList.add('voice-on');
    vStatus.textContent = 'Browserul tău nu suportă sinteza vocală (Web Speech API). Toate celelalte funcții ale prezentării rămân disponibile. Încearcă Chrome, Edge sau Safari.';
    [vPlay, vPause, vStop, vRate].forEach(el => el.disabled = true);
    const c = $('#caption');
    c.textContent = 'Narațiunea audio nu este disponibilă în acest browser. Prezentarea funcționează în continuare normal.';
    c.classList.add('is-visible');
    setTimeout(() => c.classList.remove('is-visible'), 6000);
  }

  Voice.on((evt, info) => {
    vPlay.classList.toggle('is-on', info.state === 'playing');
    vPause.classList.toggle('is-on', info.state === 'paused');
    if (!info.supported) return;
    const voiceTxt = info.hasRomanian ? `Voce: ${info.voiceName}` : 'Nu a fost găsită o voce românească instalată — se folosește vocea implicită a browserului.';
    const st = { playing: 'Se redă narațiunea paginii ' + String(Nav.index + 1).padStart(2, '0') + '.', paused: 'Narațiune în pauză.', idle: 'Narațiunea este oprită.' }[info.state];
    vStatus.textContent = `${st} ${voiceTxt}`;
  });

  btnSound.addEventListener('click', () => setNarration(!narrationOn));
  $('#introVoice').addEventListener('change', e => {
    // pe pagina de start doar memorăm preferința; vocea pornește la „Explore”
    if (e.target.checked && !Voice.supported) { e.target.checked = false; showUnsupported(); return; }
    narrationOn = e.target.checked;
    btnSound.setAttribute('aria-pressed', narrationOn);
    if (!narrationOn) setNarration(false);
  });
  vPlay.addEventListener('click', () => {
    const st = Voice.getInfo().state;
    if (st === 'paused') Voice.resume();
    else if (st === 'idle') Voice.play(D.narration[Nav.index]);
  });
  vPause.addEventListener('click', () => {
    const st = Voice.getInfo().state;
    st === 'paused' ? Voice.resume() : Voice.pause();
  });
  vStop.addEventListener('click', () => Voice.stop());
  vRate.addEventListener('input', () => {
    const r = parseFloat(vRate.value);
    vRateOut.textContent = r.toFixed(2).replace(/0$/, '') + '×';
    Voice.setRate(r);
  });
  vCaptions.addEventListener('click', () => {
    const on = vCaptions.getAttribute('aria-pressed') !== 'true';
    vCaptions.setAttribute('aria-pressed', on);
    Voice.setCaptions(on);
  });
  document.addEventListener('keydown', e => {
    if ((e.key === 'n' || e.key === 'N') && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') setNarration(!narrationOn);
  });

  /* =====================================================================
     8. EVENIMENTE LA SCHIMBAREA PAGINII
     ===================================================================== */
  Nav.onChange((i, prev) => {
    // oprește narațiunea precedentă
    Voice.stop();
    if (narrationOn && prev !== -1) setTimeout(() => { if (Nav.index === i && narrationOn) Voice.play(D.narration[i]); }, 900);

    switch (i) {
      case 3: setTimeout(initTectonicMap, 120); break;
      case 4: setTimeout(() => { initDayMap(); playTimeline(); }, 200); break;
      case 5: setTimeout(() => { Anim.runCounters($('.slide--impact')); damageChart(); }, 450); break;
      case 6: setTimeout(historyChart, 450); break;
    }
    if (i !== 4) { tlTimer.forEach(clearTimeout); tlTimer = []; }
  });

  /* butoane principale */
  $('#btnExplore').addEventListener('click', () => {
    if ($('#introVoice').checked) setNarration(true, { speak: false });
    Nav.go(1);
  });
  $('#btnReplay').addEventListener('click', () => {
    Voice.stop();
    Nav.go(0);
    document.body.classList.remove('is-ready');
    setTimeout(() => document.body.classList.add('is-ready'), 600);
  });

  /* redimensionare: hărțile și graficele se reajustează */
  let rz;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => { if (mapT) mapT.invalidateSize(); if (mapD) mapD.invalidateSize(); }, 200);
  });

  /* =====================================================================
     9. PORNIRE
     ===================================================================== */
  loadPhotos();
  chartDefaults();
  Anim.renderStats($('#statsHuman'), D.stats.human);
  Anim.renderStats($('#statsEnv'), D.stats.env);
  buildHistory();
  buildSources();
  Anim.tagReveals();
  Anim.seismograph();
  Anim.diagram();
  Anim.parallax();
  Nav.init();
  setTimeout(() => document.body.classList.add('is-ready'), 200);
})();
