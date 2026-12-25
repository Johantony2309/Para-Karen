/* ============================================================
   letter.js · "Una carta para ti"
   ------------------------------------------------------------
   - Sobre interactivo: sello de corazón, solapa y carta que
     emerge suavemente del sobre (con cierre y reapertura)
   - Carta romántica con desplazamiento interior: es el cierre
     definitivo de la experiencia
   ============================================================ */
(function () {
  'use strict';

  const CFG = window.CONFIG || {};
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = function (id) { return document.getElementById(id); };
  const step = function (fn, ms) { window.setTimeout(fn, reduceMotion ? 0 : ms); };

  /* ============================================================
     1. Sobre + carta
     ============================================================ */
  const Envelope = (function () {
    let cfg = {};
    let els = {};
    let opened = false;
    let busy = false;
    let cardShown = false;

    function hint(text) {
      if (els.hint && text) els.hint.textContent = text;
    }

    function scrollStageTop() {
      if (!els.stage) return;
      try {
        const rect = els.stage.getBoundingClientRect();
        const top = (window.scrollY || window.pageYOffset || 0) + rect.top - 16;
        window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
      } catch (e) { /* soporte limitado */ }
    }

    function showCard() {
      if (cardShown || !els.card) return;
      cardShown = true;
      els.card.hidden = false;
      if (els.scroll) els.scroll.scrollTop = 0;
      void els.card.offsetHeight; // reflow
      els.card.classList.add('is-open');
      if (els.stage) els.stage.classList.add('is-open');
      step(function () {
        // Todo el contenido de la carta queda visible al abrirla:
        // cada párrafo conserva su aparición escalonada (--rd).
        const reveals = els.card.querySelectorAll('.reveal');
        for (let i = 0; i < reveals.length; i++) reveals[i].classList.add('is-inview');
        const target = els.close || $('letter-card-title');
        if (target && typeof target.focus === 'function') {
          try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
        }
      }, 560);
    }

    function open() {
      if (opened || busy || !els.envelope) return;
      opened = true;
      busy = true;
      els.envelope.setAttribute('aria-expanded', 'true');
      els.envelope.setAttribute('aria-label', cfg.closeLabel || 'Cerrar la carta');
      els.envelope.classList.add('is-open');
      hint(cfg.hintClose);
      scrollStageTop();
      step(function () { els.envelope.classList.add('is-peek'); }, 430);
      step(function () {
        showCard();
        els.envelope.classList.add('is-behind');
        busy = false;
      }, 800);
    }

    function close() {
      if (!opened || busy || !els.card) return;
      opened = false;
      busy = true;
      els.envelope.setAttribute('aria-expanded', 'false');
      els.envelope.setAttribute('aria-label', cfg.openLabel || 'Abrir la carta');
      els.card.classList.remove('is-open');
      els.envelope.classList.remove('is-behind');
      if (els.stage) els.stage.classList.remove('is-open');
      step(function () {
        els.card.hidden = true;
        cardShown = false;
        els.envelope.classList.remove('is-open');
        els.envelope.classList.remove('is-peek');
        hint(cfg.hintOpen);
        try { els.envelope.focus({ preventScroll: true }); } catch (e) { /* opcional */ }
        busy = false;
      }, 470);
    }

    function toggle() {
      if (opened) close(); else open();
    }

    function init(letterCfg) {
      cfg = letterCfg || {};
      els.stage = $('letter-stage');
      els.envelope = $('envelope');
      els.card = $('letter-card');
      els.hint = $('envelope-hint');
      els.scroll = $('letter-scroll');
      els.close = $('letter-close');
      if (!els.envelope || !els.card) return false;

      if (cfg.openLabel) els.envelope.setAttribute('aria-label', cfg.openLabel);
      if (cfg.closeLabel && els.close) els.close.setAttribute('aria-label', cfg.closeLabel);
      if (cfg.hintOpen) hint(cfg.hintOpen);

      els.envelope.addEventListener('click', function () { toggle(); });
      els.envelope.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') {
          ev.preventDefault();
          toggle();
        }
      });
      if (els.close) {
        els.close.addEventListener('click', function (ev) { ev.stopPropagation(); close(); });
      }

      return true;
    }

    return { init: init, open: open, close: close, toggle: toggle };
  })();

  /* ============================================================
     2. Arranque (lo invoca main.js)
     ============================================================ */
  function init(config) {
    const cfg = config || CFG;
    return Envelope.init(cfg.letter || {});
  }

  window.LetterExperience = {
    init: init,
    envelope: Envelope
  };
})();
