/* =========================================================================
   voice.js — narațiune în limba română cu Web Speech API (speechSynthesis)
   - nu pornește niciodată înainte de o interacțiune a utilizatorului
   - textul este împărțit pe propoziții (evită oprirea bruscă din Chrome
     la frazele lungi și permite afișarea subtitrării sincronizate)
   ========================================================================= */

window.Voice = (function () {
  'use strict';

  const synth = window.speechSynthesis || null;
  const supported = !!(synth && window.SpeechSynthesisUtterance);

  let voice = null;
  let rate = 1;
  let queue = [];
  let index = 0;
  let state = 'idle';          // idle | playing | paused
  let token = 0;               // invalidează callback-urile vechi la Stop
  let captionsOn = true;
  let keepAlive = null;
  const listeners = [];

  const $caption = () => document.getElementById('caption');

  /* ---------- alegerea vocii românești ---------- */
  function pickVoice() {
    if (!supported) return;
    const voices = synth.getVoices();
    if (!voices.length) return;
    const ro = voices.filter(v => /^ro(-|_|$)/i.test(v.lang));
    // preferăm vocile „naturale” / online (Edge, Chrome), apoi orice voce ro
    voice = ro.find(v => /natural|online|neural/i.test(v.name)) ||
            ro.find(v => /google/i.test(v.name)) ||
            ro[0] || null;
    emit();
  }

  if (supported) {
    pickVoice();
    if (typeof synth.onvoiceschanged !== 'undefined') synth.onvoiceschanged = pickVoice;
    // unele browsere încarcă vocile cu întârziere
    setTimeout(pickVoice, 400);
    setTimeout(pickVoice, 1500);
  }

  /* ---------- împărțire în propoziții ---------- */
  function split(text) {
    const parts = text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g) || [text];
    const out = [];
    parts.forEach(p => {
      p = p.trim();
      if (!p) return;
      // propozițiile foarte lungi sunt împărțite la virgulă
      if (p.length > 220) {
        let buf = '';
        p.split(/(?<=[,;:])\s+/).forEach(chunk => {
          if ((buf + ' ' + chunk).length > 200 && buf) { out.push(buf.trim()); buf = chunk; }
          else buf += ' ' + chunk;
        });
        if (buf.trim()) out.push(buf.trim());
      } else out.push(p);
    });
    return out;
  }

  /* ---------- subtitrare ---------- */
  function showCaption(text) {
    const el = $caption();
    if (!el) return;
    if (!captionsOn || !text) { el.classList.remove('is-visible'); return; }
    el.textContent = text;
    el.classList.add('is-visible');
  }

  /* ---------- redare ---------- */
  function speakNext(myToken) {
    if (myToken !== token) return;
    if (index >= queue.length) { finish(); return; }
    const text = queue[index];
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ro-RO';
    if (voice) u.voice = voice;
    u.rate = rate;
    u.pitch = 1;
    u.onstart = () => { if (myToken === token) showCaption(text); };
    u.onend = () => {
      if (myToken !== token) return;
      index++;
      speakNext(myToken);
    };
    u.onerror = (e) => {
      if (myToken !== token) return;
      if (e.error === 'interrupted' || e.error === 'canceled') return;
      index++;
      speakNext(myToken);
    };
    synth.speak(u);
  }

  function startKeepAlive() {
    stopKeepAlive();
    // Chrome oprește uneori sinteza după ~15 s fără activitate; un resume periodic previne asta
    keepAlive = setInterval(() => { if (state === 'playing' && synth.speaking && !synth.paused) synth.resume(); }, 10000);
  }
  function stopKeepAlive() { if (keepAlive) clearInterval(keepAlive); keepAlive = null; }

  function play(text) {
    if (!supported) return false;
    token++;
    synth.cancel();
    queue = split(text);
    index = 0;
    state = 'playing';
    const my = token;
    // mic decalaj după cancel() — necesar în Safari/Chrome
    setTimeout(() => speakNext(my), 120);
    startKeepAlive();
    emit();
    return true;
  }

  function pause() {
    if (!supported || state !== 'playing') return;
    synth.pause();
    state = 'paused';
    emit();
  }

  function resume() {
    if (!supported || state !== 'paused') return;
    synth.resume();
    state = 'playing';
    // dacă browserul a pierdut coada în timpul pauzei, reluăm propoziția curentă
    setTimeout(() => {
      if (state === 'playing' && !synth.speaking) { const my = ++token; speakNext(my); }
    }, 300);
    emit();
  }

  function stop() {
    if (!supported) return;
    token++;
    synth.cancel();
    queue = []; index = 0;
    state = 'idle';
    stopKeepAlive();
    showCaption('');
    emit();
  }

  function finish() {
    state = 'idle';
    stopKeepAlive();
    setTimeout(() => { if (state === 'idle') showCaption(''); }, 900);
    emit('ended');
  }

  function setRate(r) {
    rate = Math.max(0.5, Math.min(2, r));
    // aplicăm imediat noua viteză, reluând propoziția curentă
    if (state === 'playing') {
      const my = ++token;
      synth.cancel();
      setTimeout(() => speakNext(my), 80);
    }
  }

  function setCaptions(on) {
    captionsOn = on;
    if (!on) showCaption('');
    else if (state !== 'idle' && queue[index]) showCaption(queue[index]);
  }

  /* ---------- evenimente ---------- */
  function on(fn) { listeners.push(fn); }
  function emit(evt) { listeners.forEach(fn => fn(evt || 'state', getInfo())); }
  function getInfo() {
    return {
      supported,
      state,
      voiceName: voice ? voice.name : null,
      hasRomanian: !!voice,
      progress: queue.length ? index / queue.length : 0
    };
  }

  window.addEventListener('beforeunload', () => { if (supported) synth.cancel(); });

  return { supported, play, pause, resume, stop, setRate, setCaptions, on, getInfo };
})();
