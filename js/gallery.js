/* ============================================================
   gallery.js · Galería de recuerdos estilo polaroid
   - Carrusel circular con botones, teclado y gesto táctil
   - Dedicatorias individuales
   - Visor ampliado (lightbox) con navegación
   ============================================================ */
(function () {
  'use strict';

  function init(config) {
    const photos = Array.isArray(config.photos) ? config.photos.filter(function (p) { return p && p.src; }) : [];
    const viewport = document.getElementById('carousel-viewport');
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsWrap = document.getElementById('carousel-dots');
    const lightbox = document.getElementById('lightbox');
    if (!viewport || !track) return;

    if (!photos.length) {
      track.innerHTML = '<p class="carousel__empty">Añade tus fotografías en <code>js/config.js</code>.</p>';
      return;
    }

    const n = photos.length;
    let current = 0;
    let cards = [];
    let dots = [];
    let dragging = false;
    let dragX = 0;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragAxis = null;
    let activePointer = null;
    let suppressClick = false;
    let lbIndex = 0;
    let lbOpen = false;
    let lastFocus = null;

    /* ================= Construcción del carrusel ================= */
    track.setAttribute('role', 'list');

    photos.forEach(function (photo, i) {
      const card = document.createElement('figure');
      card.className = 'polaroid';
      card.dataset.index = String(i);
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Recuerdo ' + (i + 1) + ' de ' + n + ': ' + (photo.caption || 'Fotografía') + '. Toca para ampliar.');
      card.style.setProperty('--tilt', ((i % 2 ? 1 : -1) * (1.2 + (i % 3) * 0.5)).toFixed(2) + 'deg');

      const photoWrap = document.createElement('div');
      photoWrap.className = 'polaroid__photo';

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.caption || 'Recuerdo ' + (i + 1);
      img.draggable = false;
      img.decoding = 'async';
      // Carga diferida: ninguna fotografía se descarga hasta que la
      // galería se acerca a la pantalla.
      img.loading = 'lazy';
      photoWrap.appendChild(img);

      if (photo.provisional) {
        const flag = document.createElement('span');
        flag.className = 'polaroid__flag';
        flag.textContent = 'Provisional';
        flag.setAttribute('aria-hidden', 'true');
        photoWrap.appendChild(flag);
      }

      const caption = document.createElement('figcaption');
      caption.className = 'polaroid__caption';
      const text = document.createElement('span');
      text.className = 'polaroid__text';
      text.textContent = photo.caption || '';
      const num = document.createElement('span');
      num.className = 'polaroid__num';
      num.setAttribute('aria-hidden', 'true');
      num.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
      caption.appendChild(text);
      caption.appendChild(num);

      card.appendChild(photoWrap);
      card.appendChild(caption);
      track.appendChild(card);
      cards.push(card);

      card.addEventListener('click', function () {
        if (suppressClick || dragging) return;
        if (i === current) openLightbox(i);
        else goTo(i);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          // El viewport gestiona las flechas; Enter/Espacio actúa sobre la tarjeta enfocada
          if (document.activeElement !== card) return;
          e.preventDefault();
          if (i === current) openLightbox(i);
          else goTo(i);
        }
      });
    });

    /* ================= Puntos indicadores ================= */
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      photos.forEach(function (photo, i) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel__dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Ver recuerdo ' + (i + 1) + (photo.caption ? ': ' + photo.caption : ''));
        dot.addEventListener('click', function () { goTo(i); });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    /* ================= Posicionamiento ================= */
    function layout() {
      const first = cards[0];
      if (!first) return;
      const cardW = first.offsetWidth;
      const cardH = first.offsetHeight;
      const vw = window.innerWidth;
      const isMobile = vw < 720;
      const stageH = Math.round(cardH * 1.12 + (isMobile ? 22 : 34));
      viewport.style.height = stageH + 'px';
      viewport.style.setProperty('--step', (cardW * (isMobile ? 0.7 : 0.76)).toFixed(1) + 'px');
      update(false);
    }

    function update(animate) {
      if (animate === false) track.classList.add('is-static');
      cards.forEach(function (card, i) {
        let d = i - current;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        const abs = Math.abs(d);
        const sign = d === 0 ? 0 : (d > 0 ? 1 : -1);
        const step = 1; // el desplazamiento real se calcula con la variable CSS --step
        card.style.transform =
          'translate(-50%, -50%) translate3d(calc(var(--step) * ' + (d * step) + ' + var(--drag, 0px)), ' + (abs === 0 ? 0 : 10 + Math.min(abs, 3) * 11) + 'px, 0) ' +
          'rotate(' + (sign * (abs === 0 ? 0 : Math.min(abs, 3) * 4.6)) + 'deg) ' +
          'scale(' + (abs === 0 ? 1 : (abs === 1 ? 0.86 : (abs === 2 ? 0.72 : 0.6))) + ')';
        card.style.zIndex = String(20 - Math.min(abs, 10));
        card.style.opacity = abs === 0 ? '1' : (abs === 1 ? '1' : (abs === 2 ? '0.6' : '0'));
        card.style.pointerEvents = abs > 2 ? 'none' : 'auto';
        card.classList.toggle('is-active', abs === 0);
        card.setAttribute('aria-current', abs === 0 ? 'true' : 'false');
        card.setAttribute('aria-hidden', abs > 2 ? 'true' : 'false');
        card.tabIndex = abs === 0 ? 0 : -1;
      });
      dots.forEach(function (dot, i) {
        const active = i === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
        dot.tabIndex = active ? 0 : -1;
      });
      if (animate === false) {
        // Fuerza un reflow y reactiva las transiciones
        void track.offsetWidth;
        requestAnimationFrame(function () { track.classList.remove('is-static'); });
      }
    }

    function goTo(index) {
      current = ((index % n) + n) % n;
      update(true);
    }

    /* ================= Botones y teclado ================= */
    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); });

    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
      else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      else if (e.key === 'End') { e.preventDefault(); goTo(n - 1); }
    });

    /* ================= Gesto táctil / arrastre ================= */
    viewport.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (activePointer !== null) return;
      activePointer = e.pointerId;
      dragging = true;
      dragAxis = null;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragX = 0;
      try { viewport.setPointerCapture(e.pointerId); } catch (err) { /* opcional */ }
    });

    viewport.addEventListener('pointermove', function (e) {
      if (!dragging || e.pointerId !== activePointer) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (dragAxis === null) {
        if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
        dragAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        if (dragAxis === 'x') track.classList.add('is-dragging');
      }
      if (dragAxis !== 'x') return;
      dragX = dx;
      track.style.setProperty('--drag', (dx * 0.32).toFixed(1) + 'px');
      if (e.cancelable) e.preventDefault();
    }, { passive: false });

    function endDrag(e) {
      if (!dragging || (e && e.pointerId !== activePointer)) return;
      const wasX = dragAxis === 'x';
      const dx = dragX;
      dragging = false;
      dragAxis = null;
      activePointer = null;
      track.classList.remove('is-dragging');
      track.style.removeProperty('--drag');
      if (wasX && Math.abs(dx) > 42) {
        suppressClick = true;
        goTo(current + (dx < 0 ? 1 : -1));
        setTimeout(function () { suppressClick = false; }, 60);
      } else if (wasX && Math.abs(dx) > 6) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 60);
      }
      dragX = 0;
    }
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
    viewport.addEventListener('lostpointercapture', endDrag);
    // Evita que el navegador inicie su propio arrastre de imágenes
    viewport.addEventListener('dragstart', function (e) { e.preventDefault(); });

    /* ================= Visor ampliado (lightbox) ================= */
    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    const lbCount = document.getElementById('lightbox-count');
    const lbClose = document.getElementById('lightbox-close');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');
    const lbPhoto = lightbox ? lightbox.querySelector('.lightbox__photo') : null;
    let lbTimer = 0;

    function fillLightbox(i) {
      const photo = photos[i];
      if (!photo) return;
      lbIndex = i;
      if (lbPhoto) lbPhoto.classList.add('is-changing');
      window.setTimeout(function () {
        if (lbImg) {
          lbImg.src = photo.src;
          lbImg.alt = photo.caption || 'Recuerdo ' + (i + 1);
        }
        if (lbCaption) lbCaption.textContent = photo.caption || '';
        if (lbCount) {
          lbCount.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
          if (photo.provisional) lbCount.textContent += ' · Provisional';
        }
        if (lbPhoto) lbPhoto.classList.remove('is-changing');
      }, 140);
    }

    function openLightbox(i) {
      if (!lightbox) return;
      window.clearTimeout(lbTimer);
      lastFocus = document.activeElement;
      lbIndex = i;
      // Rellenado inmediato para evitar parpadeos
      const photo = photos[i];
      if (lbImg) { lbImg.src = photo.src; lbImg.alt = photo.caption || 'Recuerdo ' + (i + 1); }
      if (lbCaption) lbCaption.textContent = photo.caption || '';
      if (lbCount) {
        lbCount.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0') + (photo.provisional ? ' · Provisional' : '');
      }
      lbOpen = true;
      lightbox.hidden = false;
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-lightbox-open');
      requestAnimationFrame(function () { lightbox.classList.add('is-open'); });
      if (lbClose) lbClose.focus({ preventScroll: true });
    }

    function closeLightbox() {
      if (!lightbox || !lbOpen) return;
      lbOpen = false;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-lightbox-open');
      lbTimer = window.setTimeout(function () { lightbox.hidden = true; }, 340);
      if (lastFocus && typeof lastFocus.focus === 'function') {
        try { lastFocus.focus({ preventScroll: true }); } catch (err) { /* sin foco */ }
      }
    }

    function stepLightbox(dir) {
      const next = ((lbIndex + dir) % n + n) % n;
      fillLightbox(next);
    }

    if (lightbox) {
      if (lbClose) lbClose.addEventListener('click', closeLightbox);
      if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
      if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
      lightbox.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
        else if (e.key === 'Tab') {
          // Trampa de foco sencilla dentro del visor
          const focusables = [lbClose, lbPrev, lbNext].filter(Boolean);
          const idx = focusables.indexOf(document.activeElement);
          e.preventDefault();
          const next = e.shiftKey ? (idx - 1 + focusables.length) % focusables.length : (idx + 1) % focusables.length;
          focusables[next].focus();
        }
      });
      if (lbPhoto) {
        // Doble toque para volver a cerrar desde la propia foto
        lbPhoto.addEventListener('dblclick', closeLightbox);
      }
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lbOpen) closeLightbox();
    });

    /* ================= Tamaño y ciclo de vida ================= */
    let resizeRaf = 0;
    window.addEventListener('resize', function () {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(layout);
    });
    if (document.readyState === 'complete') window.setTimeout(layout, 0);
    else window.addEventListener('load', layout);

    layout();

    // Pequeño retardo por si las fuentes cambian la altura de las tarjetas
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { requestAnimationFrame(layout); });
    }

    return { goTo: goTo, get current() { return current; } };
  }

  window.Gallery = { init: init };
})();
