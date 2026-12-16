'use strict';

(function () {
  const cfg = window.INVITACION_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);
  const rnd = (a, b) => Math.random() * (b - a) + a;
  const cloneTpl = (id) => $(id).content.cloneNode(true);

  /* =========================================================
   * 1. APLICAR CONFIGURACIÓN AL DOCUMENTO
   * ========================================================= */
  document.title = `${cfg.tituloHero} · ${cfg.nombre} 🤠`;

  $('introBanner').textContent = cfg.bannerPuertas;
  $('introNombre').textContent = cfg.nombre;
  $('introSubtitulo').textContent = cfg.subtituloPortada;
  $('openBtn').textContent = cfg.textoBotonAbrir;
  $('introHint').textContent = cfg.textoVolumen;

  $('heroExpresion').textContent = cfg.expresionHero;
  $('heroTitulo').textContent = cfg.tituloHero;
  $('heroNombre').textContent = cfg.nombre;
  $('heroDiaSemana').textContent = cfg.diaSemana;
  $('heroDiaNumero').textContent = cfg.diaNumero;
  $('heroMes').textContent = cfg.mesTexto;
  $('heroAnio').textContent = cfg.anioTexto;
  $('heroHora').textContent = cfg.horaTexto;

  // Foto principal del Hero (protegida contra descarga / clic derecho / arrastre)
  const heroWrap = $('heroPhotoWrap');
  const heroPhoto = $('heroPhoto');
  const heroHat = $('heroHat');
  heroPhoto.src = cfg.fotoHero.src;
  heroPhoto.alt = cfg.fotoHero.alt || `Foto de ${cfg.nombre}`;
  heroWrap.classList.remove('mode-marco', 'mode-sin-fondo');
  heroWrap.classList.add(cfg.fotoHero.modo === 'sin-fondo' ? 'mode-sin-fondo' : 'mode-marco');
  heroWrap.style.setProperty('--hero-focus', cfg.fotoHero.enfoque || 'center 25%');
  heroHat.hidden = !cfg.fotoHero.sombreroDecorativo || cfg.fotoHero.modo === 'sin-fondo';

  const heroStage = document.querySelector('.hero-stage');
  if (heroStage) {
    heroStage.addEventListener('contextmenu', (e) => e.preventDefault());
    heroStage.addEventListener('dragstart', (e) => e.preventDefault());
  }

  // Bienvenida
  $('msgEyebrow').textContent = cfg.bienvenida.etiqueta;
  $('msgTitulo').textContent = cfg.bienvenida.titulo;
  const msgBody = $('msgBody');
  msgBody.innerHTML = '';
  cfg.bienvenida.parrafos.forEach((texto) => {
    const p = document.createElement('p');
    p.textContent = texto;
    msgBody.appendChild(p);
  });
  if (cfg.bienvenida.remate) {
    const remate = document.createElement('p');
    remate.style.marginTop = '10px';
    remate.style.fontWeight = '800';
    remate.textContent = cfg.bienvenida.remate;
    msgBody.appendChild(remate);
  }

  // Papás
  $('secPapas').hidden = !cfg.papas.mostrar;
  if (cfg.papas.mostrar) {
    $('papasEyebrow').textContent = cfg.papas.etiqueta;
    $('papasTitulo').textContent = cfg.papas.titulo;
    $('papaNombre').textContent = cfg.papas.papa;
    $('mamaNombre').textContent = cfg.papas.mama;
  }

  // Programa
  $('secPrograma').hidden = !cfg.programa.mostrar;
  if (cfg.programa.mostrar) {
    $('progEyebrow').textContent = cfg.programa.etiqueta;
    $('progTitulo').textContent = cfg.programa.titulo;
    const tl = $('progTimeline');
    tl.innerHTML = '';
    cfg.programa.eventos.forEach((ev) => {
      const row = document.createElement('div');
      row.className = 'ev reveal';
      row.innerHTML = `
        <div class="ic">${ev.icono}</div>
        <div>
          <div class="tm"></div>
          <div class="tx"><span class="ev-t"></span><small></small></div>
        </div>
      `;
      row.querySelector('.tm').textContent = ev.hora;
      row.querySelector('.ev-t').textContent = ev.titulo;
      row.querySelector('small').textContent = ev.detalle;
      tl.appendChild(row);
    });
  }

  // Vestimenta
  $('secVestimenta').hidden = !cfg.vestimenta.mostrar;
  if (cfg.vestimenta.mostrar) {
    $('vestEyebrow').textContent = cfg.vestimenta.etiqueta;
    $('vestTitulo').textContent = cfg.vestimenta.titulo;
    $('vestDesc').textContent = cfg.vestimenta.descripcion;
  }

  // Ubicación
  $('ubicEyebrow').textContent = cfg.ubicacion.etiqueta;
  $('ubicLugar').textContent = cfg.ubicacion.lugar;
  $('ubicDetalle').textContent = cfg.ubicacion.detalle;
  $('ubicBtn').href = cfg.ubicacion.linkMaps;

  // RSVP y Google Calendar
  $('rsvpEyebrow').textContent = cfg.rsvp.etiqueta;
  $('rsvpTitulo').textContent = cfg.rsvp.titulo;
  $('rsName').placeholder = cfg.rsvp.placeholderNombre;
  $('rsGuestsWrap').hidden = !cfg.rsvp.mostrarSelectorPersonas;
  $('calLinkWrap').hidden = !cfg.rsvp.mostrarGoogleCalendar;

  // Despedida y Footer (botón para cotizar por WhatsApp)
  $('despTitulo').textContent = cfg.despedida.titulo;
  $('despMensaje').textContent = cfg.despedida.mensaje;
  $('despNombre').textContent = cfg.nombre;

  const footerDedicatoria = $('footerDedicatoria');
  const footerLink = $('footerLink');
  if (cfg.footer) {
    if (footerDedicatoria) {
      footerDedicatoria.textContent = cfg.footer.dedicatoria || '';
      footerDedicatoria.hidden = !cfg.footer.dedicatoria;
    }
    footerLink.textContent = cfg.footer.texto;
    const pageUrl = /^https?:$/i.test(window.location.protocol)
      ? `${window.location.origin}${window.location.pathname}`
      : (cfg.footer.urlReferencia || '');
    const footerMsg = (cfg.footer.mensaje || '').replace(/\{URL\}/g, pageUrl).trim();
    footerLink.href = `https://wa.me/${cfg.footer.whatsappNumero}?text=${encodeURIComponent(footerMsg)}`;
  }

  /* =========================================================
   * 2. PERSONAJES SVG, NUBES Y RANCHO ANIMADO
   * ========================================================= */
  $('introHorseSlot').appendChild(cloneTpl('tHorse1'));
  $('heroCowSlot').appendChild(cloneTpl('tCow'));
  $('papasCowSlot').appendChild(cloneTpl('tCow'));
  $('rsvpHorseSlot').appendChild(cloneTpl('tHorse2'));

  // Nubes en el cielo
  for (let i = 0; i < 5; i++) {
    const c = document.createElement('div');
    c.className = 'cloud';
    c.appendChild(cloneTpl('cloudTpl'));
    c.style.cssText = `top:${rnd(2, 40)}%;width:${rnd(90, 170)}px;animation-duration:${rnd(40, 70)}s;animation-delay:${-rnd(0, 70)}s`;
    $('sky').appendChild(c);
  }

  // Rancho inferior fijo
  const ranch = $('ranch');
  function addRunner(container, tplId, width, bottom, duration, delay, goLeft) {
    const d = document.createElement('div');
    d.className = 'runner' + (goLeft ? ' l' : '');
    d.style.cssText = `width:${width}px;bottom:${bottom}px;animation-duration:${duration}s;animation-delay:${-delay}s`;
    d.appendChild(cloneTpl(tplId));
    container.appendChild(d);
    return d;
  }

  addRunner(ranch, 'tHorse1', 96, 18, 9, 0, false);
  addRunner(ranch, 'tHorse2', 84, 30, 11, 5, false);
  addRunner(ranch, 'tCow', 90, 12, 26, 8, false);
  addRunner(ranch, 'tCow', 70, 34, 32, 20, true);
  const tw = addRunner(ranch, 'tTw', 34, 10, 7, 3, false);
  const twWrap = document.createElement('div');
  twWrap.className = 'twrap';
  while (tw.firstChild) twWrap.appendChild(tw.firstChild);
  tw.appendChild(twWrap);

  // Escenario animado dentro de la tarjeta de despedida
  const finalStage = $('finalStage');
  addRunner(finalStage, 'tHorse1', 110, 12, 7, 0, false);
  addRunner(finalStage, 'tCow', 96, 12, 12, 3.5, false);

  /* =========================================================
   * 4. CALENDARIO DINÁMICO Y CUENTA REGRESIVA
   * ========================================================= */
  const eventDate = new Date(cfg.fechaISO);
  const mesesNombres = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
  ];

  function buildCalendar(dateObj) {
    const year = dateObj.getFullYear();
    const month = dateObj.getMonth();
    const highlightDay = dateObj.getDate();

    $('calMesAnio').textContent = `${mesesNombres[month]} · ${year}`;
    const calGrid = $('calGrid');
    calGrid.innerHTML = '';

    ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].forEach((d) => {
      const h = document.createElement('div');
      h.className = 'cal-h';
      h.textContent = d;
      calGrid.appendChild(h);
    });

    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Lunes = 0
    for (let i = 0; i < firstWeekday; i++) {
      calGrid.appendChild(document.createElement('div'));
    }

    const totalDays = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= totalDays; day++) {
      const wd = new Date(year, month, day).getDay();
      const cell = document.createElement('div');
      cell.className = 'cal-d';
      if (day === highlightDay) {
        cell.classList.add('big');
        cell.appendChild(cloneTpl('calHatTpl'));
        const span = document.createElement('span');
        span.textContent = String(day);
        cell.appendChild(span);
      } else {
        if (wd === 0 || wd === 6) cell.classList.add('we');
        cell.textContent = String(day);
      }
      calGrid.appendChild(cell);
    }
  }

  buildCalendar(eventDate);
  $('countMsg').textContent = `${cfg.diaSemana} ${cfg.diaNumero} de ${cfg.mesTexto.toLowerCase()} · ${cfg.horaTexto}`;

  // Enlace dinámico a Google Calendar
  if (cfg.rsvp.mostrarGoogleCalendar) {
    const toGcalUtc = (d) =>
      d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const endDate = new Date(eventDate.getTime() + (cfg.duracionHoras || 5) * 3600000);
    const detalles = cfg.programa.mostrar
      ? cfg.programa.eventos.map((e) => `${e.hora} ${e.titulo}`).join('\n')
      : cfg.bienvenida.titulo;
    const gcalUrl =
      'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      `&text=${encodeURIComponent(`${cfg.tituloHero} de ${cfg.nombre} 🤠`)}` +
      `&dates=${toGcalUtc(eventDate)}/${toGcalUtc(endDate)}` +
      `&details=${encodeURIComponent(detalles)}` +
      `&location=${encodeURIComponent(cfg.ubicacion.direccionTexto || cfg.ubicacion.lugar)}`;
    $('gcalBtn').href = gcalUrl;
  }

  // Cuenta regresiva con animación pop
  const targetMs = eventDate.getTime();
  const cEl = { d: $('cd'), h: $('ch'), m: $('cm'), s: $('cs') };
  const setNum = (k, val) => {
    const txt = String(val).padStart(2, '0');
    if (cEl[k].textContent !== txt) {
      cEl[k].textContent = txt;
      cEl[k].classList.remove('tick');
      void cEl[k].offsetWidth;
      cEl[k].classList.add('tick');
    }
  };

  (function tick() {
    let diff = targetMs - Date.now();
    if (diff <= 0) {
      $('count').style.display = 'none';
      $('countMsg').textContent = cfg.textoCuentaCero;
      return;
    }
    setNum('d', Math.floor(diff / 86400000));
    diff %= 86400000;
    setNum('h', Math.floor(diff / 3600000));
    diff %= 3600000;
    setNum('m', Math.floor(diff / 60000));
    setNum('s', Math.floor((diff % 60000) / 1000));
    setTimeout(tick, 1000);
  })();

  /* =========================================================
   * 5. MÚSICA, PUERTAS 3D, CHISPAS Y SCROLL REVEAL
   * ========================================================= */
  const music = $('music');
  const bM = $('bMusic');
  const toast = $('toast');
  let toastTimer = null;
  let audioMissing = false;

  if (cfg.musica && cfg.musica.src) {
    music.src = cfg.musica.src;
    music.volume = typeof cfg.musica.volumen === 'number' ? cfg.musica.volumen : 0.85;
  }

  music.addEventListener('error', () => {
    audioMissing = true;
    bM.classList.remove('playing');
    bM.textContent = '🔇';
  });

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    bM.classList.add('need');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4500);
  }

  function playMusic() {
    if (!cfg.musica || !cfg.musica.src || audioMissing) {
      showToast('Agrega tu canción en audio/musica.mp3 🎵');
      return;
    }
    const p = music.play();
    if (p) {
      p.then(() => {
        bM.classList.add('playing');
        bM.classList.remove('need');
        bM.textContent = '🎵';
      }).catch(() => {
        showToast('Toca aquí para la música 🎵');
      });
    }
  }

  bM.addEventListener('click', () => {
    if (music.paused) {
      playMusic();
    } else {
      music.pause();
      bM.classList.remove('playing');
      bM.textContent = '🔇';
    }
  });

  $('bAnim').addEventListener('click', () => {
    const paused = document.body.classList.toggle('paused');
    $('bAnim').textContent = paused ? '▶' : '⏸';
    if (paused) {
      document.querySelectorAll('.spark').forEach((el) => el.remove());
    }
    showToast(paused ? 'Animaciones pausadas ⏸' : 'Animaciones activas ▶');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !music.paused) {
      music.pause();
      music.dataset.resume = '1';
    } else if (!document.hidden && music.dataset.resume === '1') {
      music.dataset.resume = '';
      playMusic();
    }
  });

  function sparks(x, y, count) {
    if (document.body.classList.contains('paused')) return;
    const icons = ['⭐', '🤠', '💖', '🐴', '🐄', '✨'];
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'spark';
      s.textContent = icons[i % icons.length];
      const angle = rnd(0, Math.PI * 2);
      const dist = rnd(60, 190);
      s.style.cssText = `left:${x}px;top:${y}px`;
      s.style.setProperty('--x', `${Math.cos(angle) * dist}px`);
      s.style.setProperty('--y', `${Math.sin(angle) * dist}px`);
      s.addEventListener('animationend', () => s.remove(), { once: true });
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1250);
    }
  }

  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  }

  let opened = false;
  function openInvitation() {
    if (opened) return;
    opened = true;
    playMusic();
    $('intro').classList.add('open');
    setTimeout(() => sparks(window.innerWidth / 2, window.innerHeight / 2, 28), 450);
    setTimeout(() => {
      document.body.classList.remove('locked');
      observeReveals();
    }, 1450);
    setTimeout(() => $('intro').classList.add('gone'), 2050);
  }

  $('openBtn').addEventListener('click', openInvitation);
  $('introSign').addEventListener('click', openInvitation);
  $('introSign').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openInvitation();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      !document.body.classList.contains('locked') &&
      !e.target.closest('a,button,input,select')
    ) {
      sparks(e.clientX, e.clientY, 6);
    }
  });

  const downArrow = $('downArrow');
  window.addEventListener(
    'scroll',
    () => downArrow.classList.toggle('hide', window.scrollY > 140),
    { passive: true }
  );

  /* =========================================================
   * 6. CONFIRMACIÓN POR WHATSAPP (RSVP)
   * ========================================================= */
  function sendRsvp(attending) {
    const name = $('rsName').value.trim();
    if (!name) {
      $('rsErr').textContent = 'Escribe tu nombre, vaquero 🤠';
      $('rsName').focus();
      return;
    }
    $('rsErr').textContent = '';

    const guests = cfg.rsvp.mostrarSelectorPersonas ? ` (${$('rsGuests').value})` : '';
    const msg = attending
      ? `¡Hola! 🤠 Soy ${name}${guests}. Confirmo mi asistencia a "${cfg.tituloHero}" de ${cfg.nombre} el ${cfg.diaSemana.toLowerCase()} ${cfg.diaNumero} de ${cfg.mesTexto.toLowerCase()} a las ${cfg.horaTexto} en ${cfg.ubicacion.lugar}. ¡Ahí estaré!`
      : `¡Hola! Soy ${name}. Muchas gracias por la invitación a "${cfg.tituloHero}" de ${cfg.nombre} 🤠, lamentablemente no podré asistir. ¡Que sea una fiesta muy bonita!`;

    window.open(
      `https://wa.me/${cfg.rsvp.whatsappNumero}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  $('rsYes').addEventListener('click', () => sendRsvp(true));
  $('rsNo').addEventListener('click', () => sendRsvp(false));
})();
