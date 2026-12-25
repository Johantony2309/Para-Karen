/* ============================================================
   unlock.js · Pantalla de desbloqueo
   Simulación lúdica: no se lee, procesa ni almacena ninguna
   información biométrica. Solo se mide cuánto tiempo se
   mantiene presionado un botón.
   ============================================================ */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const TAU = Math.PI * 2;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Vibración opcional: solo tras una interacción real del usuario
  function buzz(pattern) {
    try {
      if (!navigator.vibrate) return;
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      navigator.vibrate(pattern);
    } catch (e) { /* sin vibración */ }
  }

  /* ---------- Crestas de la huella (elipses con aberturas) ---------- */
  // [rx, ry, % de trazo, ángulo central de la abertura]
  const RIDGES = [
    [97, 121, 86, 90], [89, 111, 78, 92], [81, 102, 88, 96], [73, 92, 72, 88],
    [65, 82, 86, 92], [57, 72, 76, 94], [49, 62, 84, 90], [42, 52, 70, 88],
    [35, 43, 82, 92], [28, 34, 74, 90], [21, 26, 86, 92], [14, 18, 76, 90],
    [8, 10, 90, 90]
  ];

  function buildFingerprint(attempt) {
    const ridges = document.getElementById('fp-ridges');
    const core = document.getElementById('fp-core');
    if (!ridges) {
      // Reintenta si el marcado aún no está disponible (evita el círculo vacío)
      const n = attempt || 0;
      if (n < 20) window.setTimeout(function () { buildFingerprint(n + 1); }, 50);
      return;
    }

    RIDGES.forEach(function (r, i) {
      const rx = r[0], ry = r[1], dash = r[2], gapAngle = r[3];
      const gap = 100 - dash;
      // La elipse SVG comienza en 0° (3 en punto) y avanza en sentido horario.
      // Rotamos para centrar la abertura en "gapAngle" (90° = abajo).
      const rot = gapAngle - (dash + gap / 2) * 3.6 + (i % 2 ? 2.5 : -2);
      const el = document.createElementNS(SVG_NS, 'ellipse');
      el.setAttribute('cx', '110');
      el.setAttribute('cy', '128');
      el.setAttribute('rx', rx);
      el.setAttribute('ry', ry);
      el.setAttribute('pathLength', '100');
      el.setAttribute('stroke-dasharray', dash + ' ' + gap);
      el.setAttribute('transform', 'rotate(' + rot.toFixed(2) + ' 110 128)');
      el.style.setProperty('--i', i);
      ridges.appendChild(el);
    });

    if (core) {
      // Pequeños trazos del núcleo para dar carácter de huella real
      const paths = [
        'M100 214 C 94 200 96 184 104 170',
        'M120 214 C 126 200 124 184 116 170',
        'M110 186 C 104 176 105 162 110 152 C 115 162 116 176 110 186',
        'M84 196 C 78 184 80 172 86 160',
        'M136 196 C 142 184 140 172 134 160'
      ];
      paths.forEach(function (d) {
        const p = document.createElementNS(SVG_NS, 'path');
        p.setAttribute('d', d);
        core.appendChild(p);
      });
    }
  }

  /* ---------- Corazones flotantes del fondo ---------- */
  function createHearts(canvas) {
    if (!canvas) return { burst: function () {} };
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    let hearts = [];
    let raf = 0;
    let running = true;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const COLORS = [
      [255, 60, 92], [255, 110, 130], [214, 24, 58],
      [255, 160, 170], [232, 190, 120]
    ];

    function makeHeart(initial) {
      const depth = 0.35 + Math.random() * 0.65; // profundidad (tamaño y desenfoque)
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 30 + Math.random() * 60,
        size: (7 + Math.random() * 13) * depth + 4,
        speed: (14 + Math.random() * 26) * (0.6 + depth * 0.6),
        drift: 16 + Math.random() * 34,
        freq: 0.25 + Math.random() * 0.55,
        phase: Math.random() * TAU,
        rot: (Math.random() - 0.5) * 0.7,
        rotSpeed: (Math.random() - 0.5) * 0.5,
        alpha: 0.18 + Math.random() * 0.42 * depth + 0.12,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        twinkle: Math.random() * TAU
      };
    }

    function spawn() {
      const count = reduceMotion ? 9 : Math.max(14, Math.min(26, Math.round(w / 42)));
      hearts = [];
      for (let i = 0; i < count; i++) hearts.push(makeHeart(true));
    }

    function heartPath(c, x, y, s, rot) {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.scale(s / 32, s / 32);
      c.beginPath();
      c.moveTo(0, 10);
      c.bezierCurveTo(-2, 6, -16, -3, -16, -11);
      c.bezierCurveTo(-16, -19, -6, -21, 0, -12);
      c.bezierCurveTo(6, -21, 16, -19, 16, -11);
      c.bezierCurveTo(16, -3, 2, 6, 0, 10);
      c.closePath();
      c.restore();
    }

    function drawHeart(hh, t) {
      const glow = 0.75 + 0.25 * Math.sin(t * 0.002 + hh.twinkle);
      const a = hh.alpha * glow;
      const x = hh.x + Math.sin(t * 0.001 * hh.freq + hh.phase) * hh.drift;
      const y = hh.y;
      // halo
      const g = ctx.createRadialGradient(x, y, 0, x, y, hh.size * 2.6);
      g.addColorStop(0, 'rgba(' + hh.color[0] + ',' + hh.color[1] + ',' + hh.color[2] + ',' + (a * 0.35) + ')');
      g.addColorStop(1, 'rgba(' + hh.color[0] + ',' + hh.color[1] + ',' + hh.color[2] + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, hh.size * 2.6, 0, TAU);
      ctx.fill();
      // corazón
      heartPath(ctx, x, y, hh.size * 1.35, hh.rot + Math.sin(t * 0.0007 + hh.phase) * 0.25);
      const lg = ctx.createLinearGradient(x - hh.size, y - hh.size, x + hh.size, y + hh.size);
      lg.addColorStop(0, 'rgba(' + Math.min(255, hh.color[0] + 40) + ',' + Math.min(255, hh.color[1] + 30) + ',' + Math.min(255, hh.color[2] + 30) + ',' + a + ')');
      lg.addColorStop(1, 'rgba(' + Math.max(0, hh.color[0] - 60) + ',' + Math.max(0, hh.color[1] - 20) + ',' + Math.max(0, hh.color[2] - 20) + ',' + (a * 0.85) + ')');
      ctx.fillStyle = lg;
      ctx.fill();
    }

    let last = 0;
    function frame(t) {
      if (!running) return;
      if (!last) last = t;
      const dt = Math.min(48, t - last) / 1000;
      last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < hearts.length; i++) {
        const hh = hearts[i];
        hh.y -= hh.speed * dt * (reduceMotion ? 0.35 : 1);
        hh.rot += hh.rotSpeed * dt;
        if (hh.y < -40) {
          const fresh = makeHeart(false);
          fresh.x = Math.random() * w;
          hearts[i] = fresh;
        } else {
          drawHeart(hh, t);
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(frame);
    }

    resize();
    spawn();
    window.addEventListener('resize', function () { resize(); spawn(); });
    raf = requestAnimationFrame(frame);

    return {
      burst: function () {
        // Ráfaga de corazones luminosos al reconocer la huella
        if (reduceMotion) return;
        const cx = w / 2, cy = h / 2;
        for (let i = 0; i < 14; i++) {
          const a = Math.random() * TAU;
          const d = 80 + Math.random() * Math.min(w, h) * 0.35;
          const col = COLORS[Math.floor(Math.random() * COLORS.length)];
          const x = cx + Math.cos(a) * d;
          const y = cy + Math.sin(a) * d * 0.9;
          ctx.globalCompositeOperation = 'lighter';
          const g = ctx.createRadialGradient(x, y, 0, x, y, 46);
          g.addColorStop(0, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',.55)');
          g.addColorStop(1, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, 46, 0, TAU); ctx.fill();
          ctx.fillStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',.8)';
          heartPath(ctx, x, y, 9 + Math.random() * 12, Math.random() * 0.8 - 0.4);
          ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
      },
      stop: function () { running = false; cancelAnimationFrame(raf); }
    };
  }

  /* ---------- Control del lector ---------- */
  function init(options) {
    const opts = options || {};
    const cfg = (window.CONFIG && window.CONFIG.unlock) || {};
    const scanner = document.getElementById('scanner');
    const statusEl = document.getElementById('unlock-status');
    const ring = document.getElementById('scan-progress');
    const fill = document.getElementById('unlock-fill');
    const percentEl = document.getElementById('unlock-percent');
    const unlockEl = document.getElementById('unlock');

    // Si el marcado del lector aún no está disponible, se reintenta:
    // así nunca queda el círculo vacío ni el lector sin eventos.
    if (!scanner || !ring) {
      init.retry = (init.retry || 0) + 1;
      if (init.retry < 20) window.setTimeout(function () { init(options); }, 50);
      return;
    }

    const hearts = createHearts(document.getElementById('unlock-hearts'));

    buildFingerprint();

    const holdMs = Math.max(800, Number(cfg.holdMs) || 2600);
    const TEXTS = {
      hint: cfg.hint || 'Mantén presionada la huella',
      scanning: cfg.scanning || 'Leyendo tu corazón…',
      almost: cfg.almost || 'No sueltes… ya casi está',
      success: cfg.success || 'Huella reconocida'
    };

    let progress = 0;
    let holding = false;
    let decaying = false;
    let finished = false;
    let holdStart = 0;
    let startProgress = 0;
    let lastTs = 0;
    let raf = 0;
    let lastStatus = '';
    let armedThisPress = false;
    let pointerDown = false;
    let gestureFired = false;

    // Un fallo ajeno al lector (p. ej. la música) nunca debe impedir
    // que el escáner avance ni que se complete el desbloqueo.
    function call(name) {
      try { if (typeof opts[name] === 'function') opts[name](); } catch (e) { /* opcional */ }
    }

    function setStatus(text) {
      if (text === lastStatus) return;
      lastStatus = text;
      if (statusEl) statusEl.textContent = text;
    }

    function render() {
      const p = Math.max(0, Math.min(1, progress));
      ring.style.strokeDashoffset = String(100 - p * 100);
      if (fill) fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (percentEl) percentEl.textContent = Math.round(p * 100) + '%';
      scanner.style.setProperty('--p', p.toFixed(4));
      scanner.classList.toggle('is-scanning', holding && p > 0.015 && p < 1);
      scanner.classList.toggle('is-almost', holding && p >= 0.8 && p < 1);

      if (holding) {
        if (p >= 0.8) setStatus(TEXTS.almost);
        else setStatus(TEXTS.scanning);
      }
    }

    function loop(ts) {
      raf = 0;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(600, ts - lastTs);
      lastTs = ts;

      if (holding) {
        progress = Math.min(1, startProgress + (ts - holdStart) / holdMs);
        render();
        if (progress >= 1) { complete(); return; }
        raf = requestAnimationFrame(loop);
      } else if (decaying) {
        progress = Math.max(0, progress - dt / 380);
        render();
        if (progress <= 0) {
          progress = 0; decaying = false; render();
          scanner.classList.remove('is-scanning', 'is-almost', 'is-holding');
          return;
        }
        raf = requestAnimationFrame(loop);
      }
    }

    function kick() {
      lastTs = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    }

    function press() {
      if (finished || holding) return;
      holding = true;
      decaying = false;
      startProgress = progress;
      holdStart = performance.now();
      scanner.classList.add('is-holding');
      if (!armedThisPress) {
        armedThisPress = true;
        call('onArm');
      }
      buzz(12);
      render();
      kick();
    }

    function release(cancelled) {
      if (!holding || finished) return;
      holding = false;
      scanner.classList.remove('is-holding', 'is-scanning', 'is-almost');
      if (progress < 1) {
        decaying = true;
        setStatus(TEXTS.hint);
        armedThisPress = false;
        call('onRelease');
        kick();
      }
    }

    function complete() {
      if (finished) return;
      finished = true;
      holding = false;
      decaying = false;
      progress = 1;
      render();
      scanner.classList.remove('is-scanning', 'is-almost', 'is-holding');
      scanner.classList.add('is-success');
      if (unlockEl) unlockEl.classList.add('is-success');
      ring.style.strokeDashoffset = '0';
      if (fill) fill.style.transform = 'scaleX(1)';
      if (percentEl) percentEl.textContent = '100%';
      setStatus(TEXTS.success);
      buzz([28, 40, 70]);
      hearts.burst();
      call('onUnlock');
    }

    /* La música solo puede arrancar tras reconocer la huella y dentro
       del gesto real que la suelta (pointerup/touchend/keyup). */
    function fireUnlockGesture() {
      if (!finished || gestureFired) return;
      gestureFired = true;
      call('onUnlockGesture');
    }

    /* ---- Eventos de puntero ---- */
    scanner.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      pointerDown = true;
      try { scanner.setPointerCapture(e.pointerId); } catch (err) { /* opcional */ }
      press();
    });
    scanner.addEventListener('pointerup', function (e) { e.preventDefault(); pointerDown = false; release(false); fireUnlockGesture(); });
    scanner.addEventListener('pointercancel', function () { pointerDown = false; release(true); });
    scanner.addEventListener('lostpointercapture', function () {
      if (pointerDown) { pointerDown = false; release(true); }
    });
    scanner.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    // Red de seguridad: soltar el puntero en cualquier punto de la
    // ventana reinicia el progreso (ratón, lápiz y táctil).
    window.addEventListener('pointerup', function () {
      if (pointerDown) { pointerDown = false; release(false); }
      fireUnlockGesture();
    });
    window.addEventListener('pointercancel', function () {
      if (pointerDown) { pointerDown = false; release(true); }
    });
    // Respaldo táctil para navegadores móviles sin Pointer Events.
    window.addEventListener('touchend', function () { fireUnlockGesture(); }, { passive: true });

    /* ---- Teclado (accesibilidad) ---- */
    scanner.addEventListener('keydown', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter' && e.key !== 'Spacebar') return;
      e.preventDefault();
      if (e.repeat) return;
      press();
    });
    scanner.addEventListener('keyup', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter' && e.key !== 'Spacebar') return;
      e.preventDefault();
      release(false);
      fireUnlockGesture();
    });
    scanner.addEventListener('blur', function () { release(true); });

    /* ---- Pausa cortés si la pestaña pierde el foco ---- */
    window.addEventListener('blur', function () { release(true); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) release(true);
    });

    // Estado inicial
    render();
    setStatus(TEXTS.hint);
    scanner.classList.add('is-ready');

    return {
      destroy: function () { hearts.stop(); cancelAnimationFrame(raf); }
    };
  }

  window.FingerprintLock = { init: init };
})();
