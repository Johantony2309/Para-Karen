/* ============================================================
   main.js · Orquesta la experiencia "Tú y yo"
   ------------------------------------------------------------
   - Interpola los textos de config.js ({pareja}, {fecha}…)
   - Contador en vivo desde la fecha/hora de inicio
   - Pétalos de rosa y polvo dorado en canvas
   - Transición rosa → noche según el scroll
   - Música: un solo <audio> en bucle, fundido de entrada
   ============================================================ */
(function () {
  'use strict';

  const CFG = window.CONFIG || {};
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = function (id) { return document.getElementById(id); };
  const clamp = function (v, a, b) { return v < a ? a : (v > b ? b : v); };
  const pad2 = function (n) { return String(n).padStart(2, '0'); };
  const TAU = Math.PI * 2;

  const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  /* ============================================================
     1. Fecha de inicio y textos con tokens
     ============================================================ */
  function parseRelationship(rel) {
    const r = rel || {};
    const dmy = String(r.date || '17/04/2026').split('/').map(Number);
    const hm = String(r.time || '02:30').split(':').map(Number);
    const off = Number.isFinite(Number(r.utcOffset)) ? Number(r.utcOffset) : -5;
    const y = dmy[2] < 100 ? 2000 + dmy[2] : dmy[2];
    const localEpoch = Date.UTC(y, (dmy[1] || 1) - 1, dmy[0] || 1, hm[0] || 0, hm[1] || 0, 0, 0);
    return {
      y: y, mo: (dmy[1] || 1) - 1, d: dmy[0] || 1, h: hm[0] || 0, mi: hm[1] || 0,
      localEpoch: localEpoch,
      utc: localEpoch - off * 3600000,
      offsetMs: off * 3600000
    };
  }

  const REL = parseRelationship(CFG.relationship);
  const h12 = REL.h % 12 === 0 ? 12 : REL.h % 12;
  const TOKENS = {
    pareja: (CFG.couple && CFG.couple.partnerName) || '',
    yo: (CFG.couple && CFG.couple.myName) || '',
    ciudad: (CFG.relationship && CFG.relationship.city) || '',
    pais: (CFG.relationship && CFG.relationship.country) || '',
    fecha: REL.d + ' de ' + MONTHS[REL.mo] + ' de ' + REL.y,
    hora: pad2(h12) + ':' + pad2(REL.mi) + (REL.h < 12 ? ' a. m.' : ' p. m.')
  };

  function interpolate(str) {
    return String(str == null ? '' : str).replace(/\{(\w+)\}/g, function (m, key) {
      return Object.prototype.hasOwnProperty.call(TOKENS, key) ? TOKENS[key] : m;
    });
  }

  function getPath(obj, path) {
    return String(path).split('.').reduce(function (acc, key) {
      return acc == null ? undefined : acc[key];
    }, obj);
  }

  /* Renderiza un arreglo de textos como bloques con aparición suave.
     Cada bloque recibe la clase "reveal" (visibilidad al hacer scroll)
     y un retardo progresivo mediante --rd.
     Un elemento puede ser un objeto { text, cls } para añadirle
     una clase extra (usado en la carta: saludo, cita, frase final). */
  function bindList(node, items) {
    if (!Array.isArray(items)) return;
    node.textContent = '';
    const frag = document.createDocumentFragment();
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const isObj = item !== null && typeof item === 'object';
      const p = document.createElement('p');
      p.className = 'reveal' + (isObj && item.cls ? ' ' + String(item.cls).trim() : '');
      // Retardo suave pero acotado: con cartas largas no se espera en exceso
      p.style.setProperty('--rd', (Math.min(i, 6) * 130) + 'ms');
      p.textContent = interpolate(isObj ? item.text : item);
      frag.appendChild(p);
    }
    node.appendChild(frag);
  }

  function bindTexts() {
    const nodes = document.querySelectorAll('[data-bind]');
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const val = getPath(CFG, node.getAttribute('data-bind'));
      if (val !== undefined && val !== null) node.textContent = interpolate(val);
    }
    const lists = document.querySelectorAll('[data-bind-list]');
    for (let i = 0; i < lists.length; i++) {
      bindList(lists[i], getPath(CFG, lists[i].getAttribute('data-bind-list')));
    }
    const title = getPath(CFG, 'couple.title');
    if (title) document.title = interpolate(title);
  }

  /* ============================================================
     2. Contador en vivo (días · horas · minutos · segundos)
     ============================================================ */
  function initCounter() {
    const els = {
      d: $('count-days'), h: $('count-hours'), m: $('count-minutes'), s: $('count-seconds'),
      sr: $('counter-sr')
    };
    if (!els.d) return;
    let lastSec = -1;

    function render() {
      const diff = Math.max(0, Date.now() - REL.utc);
      const totalSec = Math.floor(diff / 1000);
      if (totalSec === lastSec) return;
      lastSec = totalSec;
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;
      els.d.textContent = String(days).padStart(2, '0');
      els.h.textContent = pad2(hours);
      els.m.textContent = pad2(minutes);
      els.s.textContent = pad2(seconds);
      if (els.sr) els.sr.textContent = days + ' días, ' + hours + ' horas, ' + minutes + ' minutos, ' + seconds + ' segundos';
    }

    render();
    // Alinear el primer tick con el cambio de segundo del reloj
    let intervalId = 0;
    const align = function () {
      render();
      intervalId = window.setInterval(render, 1000);
    };
    window.setTimeout(align, 1000 - (Date.now() % 1000) + 15);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
    window.addEventListener('focus', render);
    return { destroy: function () { window.clearInterval(intervalId); } };
  }

  /* ============================================================
     3. Reproductor de música (una sola canción, en bucle)
     ============================================================ */
  const Music = (function () {
    let audio = null;
    let hasFile = false;
    let failed = false;
    let armed = false;
    let wantPlaying = false;
    let loading = false;
    let buffering = false;
    let unlockedOnce = false;
    let targetVol = 0.55;
    let fadeInMs = 2800;
    let raf = 0;
    let pauseTimer = 0;
    let pauseGuard = 0;

    const el = {};

    function badgeText() {
      if (!hasFile || failed) return 'Pendiente';
      if (wantPlaying) return loading ? 'Cargando' : 'Sonando';
      return unlockedOnce ? 'En pausa' : 'Lista';
    }

    function render() {
      if (!el.player) return;
      const missing = !hasFile || failed;
      el.player.classList.toggle('is-missing', missing);
      el.player.classList.toggle('is-playing', !missing && wantPlaying);
      el.player.classList.toggle('is-loading', !missing && wantPlaying && loading);
      if (el.toggle) {
        el.toggle.setAttribute('aria-pressed', wantPlaying && !missing ? 'true' : 'false');
        el.toggle.setAttribute('aria-label', wantPlaying && !missing ? 'Pausar la canción' : 'Reproducir la canción');
        el.toggle.setAttribute('aria-disabled', missing ? 'true' : 'false');
      }
      if (el.badge) el.badge.textContent = badgeText();
    }

    function clearFade() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (pauseTimer) { window.clearTimeout(pauseTimer); pauseTimer = 0; }
      if (pauseGuard) { window.clearTimeout(pauseGuard); pauseGuard = 0; }
    }

    function applyVolume(v) {
      if (!audio) return;
      try { audio.volume = clamp(v, 0, 1); } catch (e) { /* volumen no disponible */ }
    }

    function fadeTo(target, ms, done) {
      if (!audio) return;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      const from = audio.volume;
      target = clamp(target, 0, 1);
      if (ms <= 30 || reduceMotion) {
        applyVolume(target);
        raf = 0;
        if (typeof done === 'function') done();
        return;
      }
      const t0 = performance.now();
      function step(now) {
        const k = clamp((now - t0) / ms, 0, 1);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        applyVolume(from + (target - from) * e);
        if (k >= 1) {
          raf = 0;
          applyVolume(target);
          if (typeof done === 'function') done();
          return;
        }
        raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
    }

    function safePlay() {
      if (!audio) return Promise.reject(new Error('sin audio'));
      try {
        const p = audio.play();
        return p && typeof p.then === 'function' ? p : Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }

    function markFailed() {
      failed = true;
      loading = false;
      wantPlaying = false;
      armed = false;
      clearFade();
      render();
    }

    /* Descarga perezosa del MP3: la canción (≈9 MB) no se descarga al
       abrir la página, para que la pantalla de desbloqueo aparezca sin
       competencia de ancho de banda. Se inicia con el primer gesto del
       usuario (toque de la huella o botón del reproductor). */
    function ensureBuffering() {
      if (!audio || failed || !hasFile || buffering) return;
      buffering = true;
      try {
        audio.preload = 'auto';
        audio.load();
      } catch (e) { /* opcional */ }
    }

    /* Se llama en el primer pointerdown del lector de huella:
       solo adelanta la descarga del MP3 durante la pulsación.
       No reproduce nada hasta que la huella se reconozca. */
    function arm() {
      if (!audio || failed || armed) return;
      armed = true;
      ensureBuffering();
      render();
    }

    /* Si se suelta la huella antes de completar, detenemos el audio silencioso. */
    function cancelArm() {
      if (unlockedOnce || !armed) return;
      armed = false;
      wantPlaying = false;
      loading = false;
      clearFade();
      if (audio) {
        try { audio.pause(); } catch (e) { /* sin audio */ }
        applyVolume(0);
      }
      render();
    }

    /* Se llama SÍNCRONAMENTE desde el pointerup/touchend/keyup real
       que suelta la huella ya reconocida: audio.play() se ejecuta
       dentro del gesto del usuario, sin awaits ni timers previos. */
    function start() {
      if (unlockedOnce) return;
      unlockedOnce = true;
      if (!audio || failed) { render(); return; }
      wantPlaying = true;
      loading = true;
      clearFade();
      applyVolume(0);
      render();
      safePlay().then(function () {
        loading = false;
        armed = true;
        fadeTo(targetVol, fadeInMs);
        render();
      }).catch(function (err) {
        loading = false;
        wantPlaying = false;
        armed = false;
        applyVolume(0);
        console.error('[Música] audio.play() rechazado al desbloquear:', err && err.name ? err.name + ': ' + err.message : err);
        render();
      });
    }

    function playFromClick() {
      if (!audio || failed) return;
      ensureBuffering();
      wantPlaying = true;
      loading = true;
      if (pauseTimer) { window.clearTimeout(pauseTimer); pauseTimer = 0; }
      if (pauseGuard) { window.clearTimeout(pauseGuard); pauseGuard = 0; }
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      render();
      safePlay().then(function () {
        loading = false;
        fadeTo(targetVol, 700);
        render();
      }).catch(function (err) {
        loading = false;
        wantPlaying = false;
        console.error('[Música] audio.play() rechazado al pulsar reproducir:', err && err.name ? err.name + ': ' + err.message : err);
        render();
      });
    }

    function pauseFromClick() {
      wantPlaying = false;
      loading = false;
      render();
      fadeTo(0, 220, function () {
        pauseTimer = window.setTimeout(function () {
          pauseTimer = 0;
          if (!wantPlaying && audio) {
            try { audio.pause(); } catch (e) { /* sin audio */ }
          }
        }, 20);
      });
      // Red de seguridad: si el navegador reduce los cuadros de
      // animación (pestaña oculta), la pausa nunca queda a medias.
      if (pauseGuard) { window.clearTimeout(pauseGuard); pauseGuard = 0; }
      pauseGuard = window.setTimeout(function () {
        pauseGuard = 0;
        if (!wantPlaying && audio && !audio.paused) {
          try { audio.pause(); } catch (e) { /* sin audio */ }
          applyVolume(0);
        }
      }, 700);
    }

    function toggle() {
      if (!hasFile || failed) return false;
      if (wantPlaying) pauseFromClick(); else playFromClick();
      return true;
    }

    function init(musicCfg) {
      const m = musicCfg || CFG.music || {};
      el.player = $('player');
      el.toggle = $('player-toggle');
      el.title = $('player-title');
      el.artist = $('player-artist');
      el.badge = $('player-badge');

      if (el.title) el.title.textContent = interpolate(m.title || '[CANCIÓN]');
      if (el.artist) el.artist.textContent = interpolate(m.artist || '[ARTISTA]');

      if (el.toggle) {
        el.toggle.addEventListener('click', function () { toggle(); });
      }

      targetVol = clamp(Number(m.volume), 0, 1);
      if (!Number.isFinite(targetVol)) targetVol = 0.55;
      if (targetVol === 0 && m.volume !== 0) targetVol = 0.55;
      fadeInMs = Math.max(300, Number(m.fadeInMs) || 2800);
      const file = typeof m.file === 'string' ? m.file.trim() : '';

      if (file) {
        hasFile = true;
        audio = new Audio();
        // La canción NO se descarga al cargar la página (preload="none"):
        // se carga bajo demanda en ensureBuffering(), con el primer gesto.
        audio.preload = 'none';
        audio.loop = true;
        audio.volume = 0;
        audio.addEventListener('error', function () {
          if (audio && audio.getAttribute('src')) markFailed();
        });
        audio.src = file;
      }
      render();
    }

    function state() {
      return {
        hasFile: hasFile,
        failed: failed,
        armed: armed,
        playing: wantPlaying && !failed && hasFile,
        loading: loading,
        volume: audio ? Number(audio.volume.toFixed(3)) : 0,
        targetVolume: targetVol,
        paused: audio ? audio.paused : true,
        currentTime: audio ? Number(audio.currentTime.toFixed(2)) : 0,
        loop: audio ? audio.loop : false,
        file: audio ? audio.getAttribute('src') : ''
      };
    }

    return { init: init, arm: arm, cancelArm: cancelArm, start: start, toggle: toggle, state: state };
  })();

  /* ============================================================
     4. Pétalos de rosa + polvo dorado (canvas fijo)
     ============================================================ */
  function initFx() {
    const canvas = $('fx-canvas');
    if (!canvas || reduceMotion) {
      return { setEnabled: function () {}, setNight: function () {} };
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return { setEnabled: function () {}, setNight: function () {} };

    let W = 0, H = 0, DPR = 1;
    let petals = [], dust = [], sprites = [];
    let raf = 0, last = 0;
    let enabled = false, nightFull = false;

    function makePetal(c0, c1, c2) {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const g = c.getContext('2d');
      g.translate(32, 32);
      const grad = g.createLinearGradient(-20, -20, 20, 24);
      grad.addColorStop(0, c0);
      grad.addColorStop(.45, c1);
      grad.addColorStop(1, c2);
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(0, 26);
      g.bezierCurveTo(-10, 18, -25, 7, -22, -9);
      g.bezierCurveTo(-20, -22, -6, -27, 2, -18);
      g.bezierCurveTo(8, -25, 22, -18, 22, -5);
      g.bezierCurveTo(22, 10, 9, 20, 0, 26);
      g.closePath();
      g.fill();
      const hl = g.createRadialGradient(-6, -10, 0, -6, -10, 20);
      hl.addColorStop(0, 'rgba(255,228,228,.46)');
      hl.addColorStop(1, 'rgba(255,200,200,0)');
      g.fillStyle = hl;
      g.fill();
      g.strokeStyle = 'rgba(64,0,18,.24)';
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(0, 24);
      g.quadraticCurveTo(6, 2, -2, -16);
      g.stroke();
      return c;
    }

    sprites = [
      makePetal('#ffb6bd', '#ee3f62', '#8d0c2b'),
      makePetal('#ffcab6', '#ef5c5a', '#9e1229'),
      makePetal('#ffd2da', '#d8204c', '#6c0a24')
    ];

    function build() {
      const small = W < 720;
      const pCount = small ? 16 : 30;
      const dCount = small ? 30 : 58;
      petals = [];
      dust = [];
      for (let i = 0; i < pCount; i++) {
        const size = (small ? 9 : 11) + Math.random() * (small ? 15 : 19);
        petals.push({
          x: Math.random() * W, y: Math.random() * H,
          size: size, vy: 22 + Math.random() * 46, vx: -14 + Math.random() * 28,
          swayAmp: 14 + Math.random() * 34, swayFreq: 0.0005 + Math.random() * 0.0009,
          phase: Math.random() * TAU, rot: Math.random() * TAU,
          rotSpeed: (Math.random() - 0.5) * 0.0019,
          alpha: 0.4 + Math.random() * 0.48,
          sprite: Math.floor(Math.random() * sprites.length),
          flip: Math.random() < 0.5 ? -1 : 1
        });
      }
      for (let i = 0; i < dCount; i++) {
        dust.push({
          x: Math.random() * W, y: Math.random() * H,
          r: 0.6 + Math.random() * 1.5,
          vx: -5 + Math.random() * 10, vy: -3 - Math.random() * 11,
          phase: Math.random() * TAU, speed: 0.0008 + Math.random() * 0.0018,
          alpha: 0.22 + Math.random() * 0.55
        });
      }
    }

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      build();
    }

    function frame(now) {
      if (!enabled || nightFull) { raf = 0; last = 0; return; }
      if (!last) last = now;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, W, H);

      // Polvo dorado
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.x += d.vx * dt; d.y += d.vy * dt;
        if (d.y < -8) { d.y = H + 8; d.x = Math.random() * W; }
        if (d.x < -8) d.x = W + 8; else if (d.x > W + 8) d.x = -8;
        const a = d.alpha * (0.5 + 0.5 * Math.sin(now * d.speed + d.phase));
        ctx.fillStyle = 'rgba(255,216,160,' + a.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, TAU);
        ctx.fill();
        if (d.r > 1.5) {
          ctx.strokeStyle = 'rgba(255,228,184,' + (a * 0.55).toFixed(3) + ')';
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(d.x - d.r * 3.2, d.y); ctx.lineTo(d.x + d.r * 3.2, d.y);
          ctx.moveTo(d.x, d.y - d.r * 3.2); ctx.lineTo(d.x, d.y + d.r * 3.2);
          ctx.stroke();
        }
      }
      ctx.globalCompositeOperation = 'source-over';

      // Pétalos
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(now * p.swayFreq + p.phase) * p.swayAmp) * dt;
        p.rot += p.rotSpeed * dt;
        if (p.y > H + 44) { p.y = -44; p.x = Math.random() * W; }
        if (p.x < -56) p.x = W + 44; else if (p.x > W + 56) p.x = -44;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(p.flip, 1);
        ctx.globalAlpha = p.alpha;
        ctx.drawImage(sprites[p.sprite], -p.size * 0.5, -p.size * 0.66, p.size, p.size * 1.32);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }

    function sync() {
      const shouldRun = enabled && !nightFull && !document.hidden;
      if (shouldRun && !raf) { last = 0; raf = requestAnimationFrame(frame); }
      if (!shouldRun && raf) { cancelAnimationFrame(raf); raf = 0; last = 0; }
    }

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', sync);

    return {
      setEnabled: function (v) { enabled = !!v; sync(); },
      setNight: function (v) { nightFull = v >= 0.985; sync(); }
    };
  }

  /* ============================================================
     5. Scroll: noche progresiva, pétalos y paralaje
     ============================================================ */
  let unlocked = false;
  let fx = null;
  let scrollQueued = false;

  function updateScroll() {
    scrollQueued = false;
    const vh = window.innerHeight || 800;
    const sky = $('cielo');
    const ambientNight = $('ambient-night');
    const fxCanvas = $('fx-canvas');
    const heroRoses = document.querySelector('.hero__roses');
    const memoriesDecor = document.querySelector('.memories__decor');
    const player = $('player');

    let night = 0;
    let inSky = false;
    if (sky) {
      const rect = sky.getBoundingClientRect();
      night = clamp((vh * 0.88 - rect.top) / (vh * 0.78), 0, 1);
      night = night * night * (3 - 2 * night);
      inSky = rect.top < vh * 0.52 && rect.bottom > vh * 0.48;
    }

    if (ambientNight) ambientNight.style.opacity = night.toFixed(3);
    if (fxCanvas) fxCanvas.style.opacity = unlocked ? ((1 - night) * 0.9).toFixed(3) : '0';
    if (heroRoses) {
      heroRoses.style.opacity = (1 - night).toFixed(3);
      if (!reduceMotion && unlocked) {
        const y = Math.min(window.scrollY || window.pageYOffset || 0, vh * 1.3) * 0.14;
        heroRoses.style.setProperty('--py', (-y).toFixed(1) + 'px');
      }
    }
    if (memoriesDecor) memoriesDecor.style.opacity = (1 - night * 0.9).toFixed(3);
    document.body.classList.toggle('theme-night', night > 0.55);
    document.body.classList.toggle('is-sky', inSky);
    if (player) player.classList.toggle('is-collapsed', inSky);
    if (fx) fx.setNight(night);
  }

  function queueScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateScroll);
  }

  /* ============================================================
     6. Aparición de secciones al hacer scroll
     ============================================================ */
  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || reduceMotion) {
      for (let i = 0; i < els.length; i++) els[i].classList.add('is-inview');
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    for (let i = 0; i < els.length; i++) io.observe(els[i]);
  }

  /* ============================================================
     7. Arranque
     ============================================================ */

  /* Monta una sección solo cuando la página ya está desbloqueada y la
     sección se acerca al viewport (o cuando se le pide por adelantado).
     Así, durante la carga inicial y la pantalla de la huella, no se
     descargan fotografías ni se calcula el catálogo estelar. */
  function initNear(id, factory, margin) {
    let instance = null;
    let started = false;
    let io = null;
    const el = $(id);

    function start() {
      if (started) return instance;
      started = true;
      if (io) { io.disconnect(); io = null; }
      try { instance = factory(); } catch (e) { instance = null; }
      return instance;
    }

    function check() {
      if (started || !el) return null;
      if (!unlocked) return null;              // aún bloqueado: nada que montar
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (r.top > vh + margin || r.bottom < -margin) return null;  // aún lejos
      return start();
    }

    if (el && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(function (entries) {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) { check(); return; }
        }
      }, { rootMargin: margin + 'px 0px ' + margin + 'px 0px' });
      io.observe(el);
    }
    return { start: start, check: check, get started() { return started; } };
  }

  function boot() {
    bindTexts();
    initCounter();
    fx = initFx();
    Music.init(CFG.music);

    const gallery = initNear('recuerdos', function () {
      return window.Gallery ? window.Gallery.init(CFG) : null;
    }, 0);
    const sky = initNear('cielo', function () {
      return window.SkyExperience ? window.SkyExperience.init(CFG) : null;
    }, 300);
    const letter = window.LetterExperience ? window.LetterExperience.init(CFG) : null;

    initReveals();

    window.addEventListener('scroll', queueScroll, { passive: true });
    window.addEventListener('resize', queueScroll);
    window.addEventListener('orientationchange', queueScroll);

    // Desbloqueo (simulado) desde unlock.js
    const unlockEl = $('unlock');
    let fp = null;

    function onUnlocked() {
      if (unlocked) return;
      unlocked = true;
      window.setTimeout(function () {
        if (window.scrollY > 0) {
          try { window.scrollTo(0, 0); } catch (e) { /* opcional */ }
        }
        document.body.classList.remove('is-locked');
        if (unlockEl) {
          unlockEl.classList.add('is-leaving');
          unlockEl.setAttribute('aria-hidden', 'true');
        }
        if (fx) fx.setEnabled(true);
        updateScroll();
        // Tras la transición del desbloqueo se montan las secciones
        // cercanas (galería y, si está a la vista, el cielo): quedan
        // fuera de la ruta crítica de la carga inicial.
        window.setTimeout(function () { gallery.check(); sky.check(); }, 900);
        window.setTimeout(function () {
          if (unlockEl) unlockEl.hidden = true;
          if (fp && typeof fp.destroy === 'function') fp.destroy();
        }, 1500);
      }, 520);
    }

    if (window.FingerprintLock) {
      fp = window.FingerprintLock.init({
        onArm: function () { Music.arm(); },
        onRelease: function () { Music.cancelArm(); },
        onUnlock: onUnlocked,
        onUnlockGesture: function () { if (unlocked) Music.start(); }
      });
    }

    updateScroll();

    // API de solo lectura para pruebas y depuración
    // (sky y gallery arrancan de forma perezosa al acceder a ellas)
    window.TuYyo = {
      relationship: REL,
      music: Music,
      get sky() { return sky.start(); },
      get gallery() { return gallery.start(); },
      letter: letter && window.LetterExperience ? window.LetterExperience : null,
      isUnlocked: function () { return unlocked; },
      scroll: updateScroll
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
