/* ==========================================================
   Artesanías Rosalía · «La Vitrina de la Pluma»
   JS puro (anime.js 3.2.1 opcional solo para los contadores).
   Todo el contenido es visible por defecto: cada efecto es una mejora.
   ========================================================== */

/* Número de WhatsApp del negocio: 10 dígitos, el script antepone 52.
   Si queda vacío, los botones y el envío de WhatsApp se ocultan. */
const WHATSAPP_NUMBER = "8124138437";

(function () {
  'use strict';

  const html = document.documentElement;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const tieneIO = 'IntersectionObserver' in window;
  const NS = 'http://www.w3.org/2000/svg';

  html.classList.remove('no-js');
  html.classList.add('js');
  if (rm) html.classList.add('rm-on');

  /* ---------- WhatsApp: una sola fuente de verdad ---------- */
  const numero = String(WHATSAPP_NUMBER || '').replace(/\D/g, '');
  const hayWA = numero.length >= 10;
  const waURL = (msg) => 'https://wa.me/52' + numero.slice(-10) + '?text=' + encodeURIComponent(msg);
  $$('[data-wa]').forEach((a) => {
    if (!hayWA) { a.hidden = true; return; }
    a.href = waURL(a.getAttribute('data-wa'));
    a.target = '_blank';
    a.rel = 'noopener';
  });
  if (!hayWA) {
    const fb = $('#fEnviar'); if (fb) fb.hidden = true;
    const fe = $('#fEstado');
    if (fe) { fe.hidden = false; fe.textContent = 'Por ahora escríbenos al teléfono 81 3423 8182 o en nuestras redes.'; }
  }

  /* ---------- Cargador ---------- */
  const cargador = $('#cargador');
  const cargPct = $('#cargPct');
  const t0 = performance.now();
  let cargaListo = document.readyState === 'complete';
  let salio = false;
  window.addEventListener('load', () => { cargaListo = true; });

  function salir() {
    if (salio) return;
    salio = true;
    if (cargPct) cargPct.textContent = '100%';
    if (cargador) {
      cargador.classList.add('fuera');
      setTimeout(() => { cargador.style.display = 'none'; }, 700);
    }
    html.classList.remove('cargando');
    html.classList.add('listo', 'hero-in');
    setTimeout(revealVisible, 100);
    setTimeout(() => { const w = $('#waFlot'); if (w) { w.classList.add('et-on'); setTimeout(() => w.classList.remove('et-on'), 5000); } }, 4000);
  }
  (function cargaLoop() {
    if (salio) return;
    const t = performance.now() - t0;
    if (cargPct) cargPct.textContent = Math.min(100, Math.round((t / 1700) * 100)) + '%';
    if ((cargaListo && t > 1400) || t > 1900 || (rm && t > 300)) { salir(); return; }
    requestAnimationFrame(cargaLoop);
  })();

  /* ---------- Revelado con respaldo por geometría ---------- */
  const revEls = $$('[data-rev]');
  $$('.tile').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 110 + 'ms'; });
  $$('.paso').forEach((el, i) => { el.style.transitionDelay = i * 160 + 'ms'; });
  $$('.bl').forEach((el, i) => { el.style.transitionDelay = i * 150 + 'ms'; });
  let ioRev = null;
  function mostrar(el) {
    if (el.classList.contains('vis')) return;
    el.classList.add('vis');
    if (ioRev) ioRev.unobserve(el);
    if (el.id === 'cifras') contar();
  }
  function revealVisible() {
    const vh = window.innerHeight;
    revEls.forEach((el) => {
      if (el.classList.contains('vis')) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) mostrar(el);
    });
  }
  if (tieneIO) {
    ioRev = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) mostrar(e.target); }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revEls.forEach((el) => ioRev.observe(el));
  } else {
    revEls.forEach(mostrar);
  }
  setTimeout(revealVisible, 2000);
  setTimeout(revealVisible, 4500);
  window.addEventListener('load', () => setTimeout(revealVisible, 300));

  /* ---------- Pluma generativa del hero ---------- */
  (function plumaHero() {
    const svg = $('#plumaGen');
    if (!svg) return;
    const P0 = [300, 780], P1 = [250, 420], P2 = [360, 30];
    const bez = (t) => [
      (1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0],
      (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]
    ];
    const tan = (t) => [
      2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]),
      2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1])
    ];
    const rq = document.createElementNS(NS, 'path');
    rq.setAttribute('class', 'raq');
    rq.setAttribute('d', 'M' + P0 + ' Q' + P1 + ' ' + P2);
    svg.appendChild(rq);
    const colores = ['#F6D064', '#F3A95E', '#EF7C66', '#5FB8A5', '#5D4556'];
    const coloreadas = [3, 8, 13, 18, 23];
    const N = 26;
    for (let i = 0; i < N; i++) {
      const t = (i + 1) / (N + 1);
      const [x, y] = bez(t);
      const [tx, ty] = tan(t);
      const ang = Math.atan2(ty, tx);
      const len = 24 + 230 * Math.pow(1 - t, 0.8);
      [-1, 1].forEach((lado) => {
        const a = ang + lado * (38 * Math.PI / 180);
        const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
        const l = document.createElementNS(NS, 'line');
        l.setAttribute('x1', x.toFixed(1)); l.setAttribute('y1', y.toFixed(1));
        l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1));
        const ci = coloreadas.indexOf(i);
        l.setAttribute('class', 'b' + (ci > -1 ? ' c' : ''));
        if (ci > -1) l.setAttribute('stroke', colores[ci]);
        l.style.setProperty('--i', i);
        l.style.transformOrigin = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
        svg.appendChild(l);
      });
    }
  })();

  /* ---------- Destellos (canvas) ---------- */
  function destellos(canvas, cantidad, colores, hostSel) {
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const host = hostSel ? canvas.closest(hostSel) : canvas.parentElement;
    let w = 0, h = 0, dpr = 1, visible = true, raf = 0, last = 0;
    const ps = [];
    function medir() {
      const r = host.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = Math.max(1, host.clientWidth); h = Math.max(1, host.clientHeight);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      void r;
    }
    function nueva(inicial) {
      return {
        bx: Math.random() * w, y: inicial ? Math.random() * h : h + 12,
        s: 2 + Math.random() * 6, estrella: Math.random() < 0.55,
        v: 8 + Math.random() * 20, amp: 6 + Math.random() * 18, f: 0.3 + Math.random() * 0.8,
        ph: Math.random() * 6.28, tw: 0.8 + Math.random() * 1.8,
        c: colores[(Math.random() * colores.length) | 0], rot: Math.random() * 0.8
      };
    }
    function estrella(s) {
      ctx.beginPath();
      ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s); ctx.fill();
    }
    function dibujar(t) {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        const x = p.bx + Math.sin(t * p.f + p.ph) * p.amp;
        const a = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * p.tw + p.ph));
        ctx.globalAlpha = a; ctx.fillStyle = p.c;
        ctx.save(); ctx.translate(x, p.y);
        if (p.estrella) { ctx.rotate(p.rot + t * 0.1); estrella(p.s * 1.7); }
        else { ctx.beginPath(); ctx.arc(0, 0, p.s * 0.45, 0, 6.283); ctx.fill(); }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }
    function frame(now) {
      if (!visible) { raf = 0; return; }
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      for (const p of ps) { p.y -= p.v * dt; if (p.y < -14) Object.assign(p, nueva(false), { y: h + 12 }); }
      dibujar(now / 1000);
      raf = requestAnimationFrame(frame);
    }
    function iniciar() {
      medir();
      ps.length = 0;
      const n = window.innerWidth < 700 ? Math.round(cantidad * 0.45) : cantidad;
      for (let i = 0; i < n; i++) ps.push(nueva(true));
      dibujar(0);
    }
    iniciar();
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(iniciar, 200); });
    if (rm) return;
    if (tieneIO) {
      new IntersectionObserver((es) => {
        visible = es[0].isIntersecting;
        if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      }).observe(host);
    }
    last = performance.now(); raf = requestAnimationFrame(frame);
  }
  destellos($('#destellos'), 55, ['#D9B15C', '#F6D064', '#5FB8A5', '#EF7C66'], '.hero');
  destellos($('#destellosLuz'), 30, ['#D9B15C', '#F6D064', '#FFE3A0'], '.luz');

  /* ---------- Marquesinas y galería en cinta ---------- */
  const marqs = [];
  let sdir = 1, sv = 0;
  $$('.marq').forEach((m) => {
    if (rm) return;
    const pista = $('.marq-pista', m);
    if (!pista) return;
    const orig = Array.from(pista.children);
    const unitStart = orig[0];
    // clonar hasta cubrir al menos 2 anchos de ventana + una unidad
    const unit0 = pista.scrollWidth;
    const copias = Math.max(1, Math.ceil((window.innerWidth * 2) / Math.max(1, unit0)));
    for (let c = 0; c < copias; c++) {
      orig.forEach((el) => {
        const cl = el.cloneNode(true);
        cl.setAttribute('aria-hidden', 'true');
        $$('button,a', cl).forEach((b) => b.setAttribute('tabindex', '-1'));
        if (cl.matches && cl.matches('button,a')) cl.setAttribute('tabindex', '-1');
        pista.appendChild(cl);
      });
    }
    const unitW = pista.children[orig.length].offsetLeft - unitStart.offsetLeft;
    const o = { pista, unitW, speed: parseFloat(m.dataset.marq) || 40, dir: parseFloat(m.dataset.dir) || -1, x: 0, slow: 1, target: 1, vis: true };
    o.x = o.dir > 0 ? -unitW : 0;
    m.addEventListener('pointerenter', () => { o.target = 0; });
    m.addEventListener('pointerleave', () => { o.target = 1; });
    m.addEventListener('focusin', () => { o.target = 0; });
    m.addEventListener('focusout', () => { o.target = 1; });
    if (tieneIO) new IntersectionObserver((es) => { o.vis = es[0].isIntersecting; }).observe(m);
    marqs.push(o);
  });
  if (marqs.length) {
    let lastT = performance.now();
    (function loopMarq(now) {
      const dt = Math.min(0.05, (now - lastT) / 1000 || 0.016); lastT = now;
      sv *= 0.94;
      const mult = 1 + Math.min(sv * 0.12, 4);
      for (const o of marqs) {
        if (!o.vis) continue;
        o.slow = lerp(o.slow, o.target, 0.08);
        o.x += o.dir * sdir * o.speed * mult * o.slow * dt;
        if (o.x <= -o.unitW) o.x += o.unitW;
        if (o.x > 0) o.x -= o.unitW;
        o.pista.style.transform = 'translate3d(' + o.x.toFixed(1) + 'px,0,0)';
      }
      requestAnimationFrame(loopMarq);
    })(performance.now());
  }

  /* ---------- Manifiesto: palabras que se encienden ---------- */
  const manifTexto = $('#manifTexto');
  const palabras = [];
  if (manifTexto) {
    (function dividir(nodo) {
      Array.from(nodo.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const partes = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          partes.forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            const s = document.createElement('span');
            s.className = 'w'; s.textContent = t;
            frag.appendChild(s); palabras.push(s);
          });
          nodo.replaceChild(frag, n);
        } else if (n.nodeType === 1) dividir(n);
      });
    })(manifTexto);
    palabras.forEach((w) => { w.style.setProperty('--o', '0.16'); w._o = -1; });
  }
  // barbas de la pluma del manifiesto
  (function () {
    const g = $('#manifBarbas');
    if (!g) return;
    for (let i = 0; i < 13; i++) {
      const t = (i + 1) / 14;
      const y = 400 - t * 370;
      const ancho = 76 * Math.sin(Math.PI * (0.06 + 0.9 * t)) * 0.9;
      [-1, 1].forEach((lado) => {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', 'M100 ' + y.toFixed(1) + ' L' + (100 + lado * ancho).toFixed(1) + ' ' + (y - 38 + t * 10).toFixed(1));
        p.setAttribute('pathLength', '1');
        g.appendChild(p);
      });
    }
  })();
  const manifSec = $('#manifiesto');
  const manifPluma = $('#manifPluma');
  function updManif(vh) {
    if (!manifTexto || !palabras.length) return;
    const r = manifTexto.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) {
      // fuera de pantalla: conservar estado coherente (apagado arriba / encendido abajo)
    }
    const p = clamp((vh * 0.82 - r.top) / (vh * 0.45 + r.height * 0.9));
    const n = palabras.length;
    for (let i = 0; i < n; i++) {
      const w = palabras[i];
      const o = clamp((p - (i / n) * 0.75) / 0.25);
      const v = Math.round((0.16 + 0.84 * o) * 100) / 100;
      if (v !== w._o) {
        w._o = v; w.style.setProperty('--o', v);
        w.classList.toggle('on', o > 0.95);
      }
    }
    if (manifSec && manifPluma) {
      const sr = manifSec.getBoundingClientRect();
      const pp = clamp((vh * 0.9 - sr.top) / (sr.height * 0.85));
      manifPluma.style.setProperty('--dp', pp.toFixed(3));
      manifPluma.style.setProperty('--fill', clamp((pp - 0.85) / 0.15).toFixed(3));
    }
  }

  /* ---------- Colecciones: carril horizontal fijado ---------- */
  const colec = $('#colecciones');
  const track = $('#track');
  const colecBarra = $('#colecBarra');
  const tarjIn = $$('.tarj-in');
  let pinOn = false, maxX = 0;
  function medirPin() {
    if (!colec || !track) return;
    const quiere = window.innerWidth >= 900 && !rm;
    if (quiere) {
      html.classList.add('js-pin');
      pinOn = true;
      maxX = Math.max(0, track.scrollWidth - window.innerWidth);
      colec.style.height = (maxX + window.innerHeight) + 'px';
    } else {
      html.classList.remove('js-pin');
      pinOn = false;
      colec.style.height = '';
      track.style.transform = '';
      tarjIn.forEach((t) => { t.style.transform = ''; });
    }
  }
  function updColec(vh, vw) {
    if (!colec || !track) return;
    if (!pinOn) return;
    const r = colec.getBoundingClientRect();
    const total = Math.max(1, colec.offsetHeight - vh);
    const p = clamp(-r.top / total);
    track.style.transform = 'translate3d(' + (-p * maxX).toFixed(1) + 'px,0,0)';
    if (colecBarra) colecBarra.style.transform = 'scaleX(' + (0.08 + 0.92 * p).toFixed(3) + ')';
    if (r.bottom < -100 || r.top > vh + 100) return;
    tarjIn.forEach((t) => {
      const cr = t.parentElement.getBoundingClientRect();
      const d = clamp(((cr.left + cr.width / 2) - vw / 2) / (vw / 2), -1.3, 1.3);
      const e = Math.min(Math.abs(d), 1);
      t.style.transform = 'rotateY(' + (-d * 14).toFixed(2) + 'deg) scale(' + (1 - 0.08 * e).toFixed(3) + ')';
    });
  }
  if (track && colecBarra) {
    track.addEventListener('scroll', () => {
      if (pinOn) return;
      const m = track.scrollWidth - track.clientWidth;
      colecBarra.style.transform = 'scaleX(' + (0.08 + 0.92 * (m > 0 ? track.scrollLeft / m : 0)).toFixed(3) + ')';
    }, { passive: true });
  }

  /* ---------- Espejos: imagen fija + pasos ---------- */
  const espPasos = $$('.paso-esp');
  const espImgs = $$('.esp-img');
  const espNum = $('#espNum');
  let espActivo = -1;
  function activarEsp(i) {
    if (i === espActivo || i < 0) return;
    espActivo = i;
    espImgs.forEach((im, k) => im.classList.toggle('activo', k <= i));
    espPasos.forEach((p, k) => p.classList.toggle('act-p', k === i));
    if (espNum) espNum.textContent = '0' + (i + 1);
  }
  if (tieneIO && espPasos.length) {
    const ioEsp = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting && window.innerWidth >= 900) activarEsp(+e.target.dataset.i); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    espPasos.forEach((p) => ioEsp.observe(p));
  }
  function updEsp(vh) {
    if (window.innerWidth < 900 || !espPasos.length) return;
    let mejor = -1, md = 1e9;
    espPasos.forEach((p, i) => {
      const r = p.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const d = Math.abs((r.top + r.height / 2) - vh / 2);
      if (d < md) { md = d; mejor = i; }
    });
    if (mejor > -1) activarEsp(mejor);
  }

  /* ---------- Vitrina: la imagen crece a pantalla completa ---------- */
  const vit = $('#vitrina');
  const vitFrame = $('#vitFrame');
  const vitReveal = $('#vitReveal');
  if (vit && !rm) html.classList.add('js-expand');
  function updVit(vh, vw) {
    if (!vit || !vitFrame || rm) return;
    const r = vit.getBoundingClientRect();
    if (r.bottom < -50 || r.top > vh + 50) { if (r.top > 0) aplicarVit(0); return; }
    const total = Math.max(1, vit.offsetHeight - vh);
    aplicarVit(clamp(-r.top / total), vw);
  }
  let vitUltimo = -1;
  function aplicarVit(p, vw) {
    vw = vw || window.innerWidth;
    if (Math.abs(p - vitUltimo) < 0.001) return;
    vitUltimo = p;
    const e = p * p * (3 - 2 * p);
    const ixIni = vw >= 900 ? 32 : 12;
    vitFrame.style.setProperty('--iy', (20 * (1 - e)).toFixed(2) + '%');
    vitFrame.style.setProperty('--ix', (ixIni * (1 - e)).toFixed(2) + '%');
    vitFrame.style.setProperty('--r', (220 * (1 - e)).toFixed(1) + 'px');
    vitFrame.style.setProperty('--sc', (1.25 - 0.25 * e).toFixed(3));
    if (vitReveal) {
      vitReveal.classList.toggle('on', p > 0.55);
      vitReveal.classList.toggle('cta-on', p > 0.8);
    }
    vit.classList.toggle('pasado', p > 0.3);
  }

  /* ---------- Luz: glow, inclinación 3D, parpadeos ---------- */
  const luz = $('#luz');
  if (luz && finePointer && !rm) {
    luz.addEventListener('pointermove', (e) => {
      const r = luz.getBoundingClientRect();
      luz.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      luz.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    $$('[data-tilt]').forEach((el) => {
      const card = $('.bl-card', el);
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--try', ((x - 0.5) * 16).toFixed(2) + 'deg');
        card.style.setProperty('--trx', (-(y - 0.5) * 16).toFixed(2) + 'deg');
        card.style.setProperty('--sx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--sy2', (y * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => {
        card.style.setProperty('--try', '0deg'); card.style.setProperty('--trx', '0deg');
      });
    });
  } else if (luz && !rm && tieneIO) {
    // en táctil el resplandor flota solo
    let vis = false;
    new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(luz);
    (function flota(t) {
      if (vis) {
        luz.style.setProperty('--mx', (50 + Math.sin(t / 2600) * 32).toFixed(1) + '%');
        luz.style.setProperty('--my', (30 + Math.cos(t / 3100) * 22).toFixed(1) + '%');
      }
      requestAnimationFrame(flota);
    })(0);
  }

  /* ---------- Lightbox de la galería ---------- */
  const dlg = $('#lightbox');
  const gCards = [...$$('#galF1 .gcard[data-g]'), ...$$('#galF2 .gcard[data-g]')]
    .filter((c) => !c.hasAttribute('aria-hidden'))
    .sort((a, b) => +a.dataset.g - +b.dataset.g);
  const gData = gCards.map((c) => { const im = $('img', c); return { src: im.getAttribute('src'), alt: im.getAttribute('alt') }; });
  let gi = 0;
  function abrirLB(i) {
    if (!dlg || typeof dlg.showModal !== 'function') return;
    gi = (i + gData.length) % gData.length;
    const d = gData[gi];
    const img = $('#lbImg');
    img.src = d.src; img.alt = d.alt;
    $('#lbCap').textContent = d.alt;
    if (!dlg.open) dlg.showModal();
  }
  $$('.gal-filas').forEach((f) => f.addEventListener('click', (e) => {
    const c = e.target.closest('.gcard');
    if (c) abrirLB(+c.dataset.g);
  }));
  if (dlg) {
    $('#lbX').addEventListener('click', () => dlg.close());
    $('#lbP').addEventListener('click', () => abrirLB(gi - 1));
    $('#lbN').addEventListener('click', () => abrirLB(gi + 1));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') abrirLB(gi - 1);
      if (e.key === 'ArrowRight') abrirLB(gi + 1);
    });
  }

  /* ---------- Contadores ---------- */
  let contado = false;
  function contar() {
    if (contado) return;
    contado = true;
    $$('[data-count]').forEach((el) => {
      const fin = parseFloat(el.dataset.count);
      const pre = el.dataset.pre || '', suf = el.dataset.fin || '';
      const pintar = (v) => { el.textContent = pre + Math.round(v).toLocaleString('en-US') + (v >= fin ? suf : ''); };
      if (rm) { pintar(fin); return; }
      if (typeof anime !== 'undefined') {
        const o = { v: 0 };
        anime({ targets: o, v: fin, duration: 2000, easing: 'easeOutExpo', update: () => pintar(o.v), complete: () => pintar(fin) });
      } else {
        const ini = performance.now();
        (function paso(now) {
          const t = clamp((now - ini) / 2000);
          pintar(fin * (1 - Math.pow(1 - t, 3)));
          if (t < 1) requestAnimationFrame(paso); else pintar(fin);
        })(ini);
      }
    });
  }

  /* ---------- Horario en vivo ---------- */
  (function horario() {
    const badge = $('#abierto'), txt = $('#abiertoTxt');
    let h = 12, dia = new Date().getDay();
    try {
      const partes = new Intl.DateTimeFormat('es-MX', { timeZone: 'America/Monterrey', hour: 'numeric', hour12: false }).formatToParts(new Date());
      const hp = partes.find((p) => p.type === 'hour');
      if (hp) h = parseInt(hp.value, 10) % 24;
      const wd = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Monterrey', weekday: 'short' }).format(new Date());
      const idx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd);
      if (idx > -1) dia = idx;
    } catch (e) { /* respaldo con hora local */ h = new Date().getHours(); }
    if (badge && txt) {
      if (h >= 10 && h < 19) { badge.dataset.estado = 'abierto'; txt.textContent = 'Abierto ahora · cierra a las 7:00 pm'; }
      else { badge.dataset.estado = 'cerrado'; txt.textContent = h < 10 ? 'Cerrado · abrimos hoy a las 10:00 am' : 'Cerrado · abrimos mañana a las 10:00 am'; }
    }
    const fila = $('#horario tr[data-d="' + dia + '"]');
    if (fila) fila.classList.add('hoy');
  })();

  /* ---------- Formulario → WhatsApp ---------- */
  (function formulario() {
    const f = $('#form');
    if (!f) return;
    const nombre = $('#fNombre'), err = $('#eNombre'), estado = $('#fEstado');
    function valida() {
      const v = nombre.value.trim();
      const ok = v.length >= 2;
      nombre.parentElement.classList.toggle('invalido', !ok && nombre.dataset.tocado === '1');
      err.textContent = (!ok && nombre.dataset.tocado === '1') ? (v.length === 0 ? 'Dinos tu nombre para poder atenderte.' : 'Escribe al menos 2 letras.') : '';
      return ok;
    }
    nombre.addEventListener('input', valida);
    nombre.addEventListener('blur', () => { nombre.dataset.tocado = '1'; valida(); });
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      nombre.dataset.tocado = '1';
      if (!valida()) { nombre.focus(); return; }
      if (!hayWA) return;
      const cat = (f.querySelector('input[name="interes"]:checked') || {}).value || 'Otro';
      const extra = $('#fMsg').value.trim();
      const msg = 'Hola, soy ' + nombre.value.trim() + '. Me interesa: ' + cat + '. ' + (extra ? extra + '. ' : '') + 'Vi su página web.';
      estado.hidden = false;
      estado.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>Abriendo WhatsApp… ¡gracias!';
      const w = window.open(waURL(msg), '_blank', 'noopener');
      if (!w) window.location.href = waURL(msg);
    });
  })();

  /* ---------- Menú móvil ---------- */
  const burger = $('#burger'), menu = $('#menuMovil');
  function menuToggle(abrir) {
    html.classList.toggle('menu-abierto', abrir);
    burger.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    burger.setAttribute('aria-label', abrir ? 'Cerrar el menú' : 'Abrir el menú');
    menu.setAttribute('aria-hidden', abrir ? 'false' : 'true');
  }
  if (burger && menu) {
    burger.addEventListener('click', () => menuToggle(!html.classList.contains('menu-abierto')));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => menuToggle(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menuToggle(false); });
    window.addEventListener('resize', () => { if (window.innerWidth >= 960) menuToggle(false); });
  }

  /* ---------- Cursor propio ---------- */
  if (finePointer && !rm) {
    const dot = document.createElement('div'), ring = document.createElement('div');
    dot.className = 'cur-punto'; ring.className = 'cur-anillo';
    dot.setAttribute('aria-hidden', 'true'); ring.setAttribute('aria-hidden', 'true');
    document.body.append(dot, ring);
    let mx = -100, my = -100, rx = -100, ry = -100, activo = false;
    document.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      if (!activo) { activo = true; html.classList.add('cur-on'); rx = mx; ry = my; }
      const sobre = e.target.closest && e.target.closest('[data-cursor]');
      if (sobre) { ring.classList.add('grande'); ring.textContent = sobre.dataset.cursor; }
      else { ring.classList.remove('grande'); ring.textContent = ''; }
      dot.classList.toggle('sobre-osc', !!(e.target.closest && e.target.closest('.luz,.vit,.pie')));
    }, { passive: true });
    document.addEventListener('pointerleave', () => { html.classList.remove('cur-on'); activo = false; });
    (function anillo() {
      rx = lerp(rx, mx, 0.16); ry = lerp(ry, my, 0.16);
      ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
      requestAnimationFrame(anillo);
    })();
  }

  /* ---------- Hero: paralaje con el ratón ---------- */
  (function heroRaton() {
    const hero = $('#inicio');
    if (!hero || !finePointer || rm || window.innerWidth < 960) return;
    const arcos = $$('.arco', hero);
    let tx = 0, ty = 0, cx = 0, cy = 0, corre = false;
    function paso() {
      cx = lerp(cx, tx, 0.07); cy = lerp(cy, ty, 0.07);
      arcos.forEach((a) => {
        const k = parseFloat(a.dataset.prx) || 10;
        a.style.setProperty('--ry', (cx * 6).toFixed(2) + 'deg');
        a.style.setProperty('--rx', (-cy * 6).toFixed(2) + 'deg');
        a.style.setProperty('--px', (cx * k * 2).toFixed(1) + 'px');
      });
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) requestAnimationFrame(paso); else corre = false;
    }
    hero.addEventListener('pointermove', (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!corre) { corre = true; requestAnimationFrame(paso); }
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!corre) { corre = true; requestAnimationFrame(paso); } });
  })();

  /* ---------- Concentrador de scroll ---------- */
  const cab = $('#cab');
  const progreso = $('#progreso');
  const arcosHero = $$('.hero .arco');
  const plumaGen = $('#plumaGen');
  const heroSec = $('#inicio');
  const pasosEl = $('.pasos');
  const procSec = $('#proceso');
  const tempSec = $('#temporada');
  const tempG = $('#tempG');
  const pieGig = $('#pieGig');
  const enlacesNav = $$('.cab-nav a');
  const seccNav = enlacesNav.map((a) => $(a.getAttribute('href')));
  let lastY = window.scrollY;
  const factores = [-0.05, 0.07, -0.13];

  function actualizar() {
    const y = window.scrollY;
    const vh = window.innerHeight, vw = window.innerWidth;
    const dy = y - lastY;
    if (Math.abs(dy) > 0.5) { sdir = dy > 0 ? 1 : -1; sv = Math.min(60, Math.abs(dy)); }
    lastY = y;

    const max = document.documentElement.scrollHeight - vh;
    if (progreso) progreso.style.transform = 'scaleX(' + (max > 0 ? clamp(y / max) : 0).toFixed(4) + ')';
    if (cab) cab.classList.toggle('peque', y > 40);

    if (heroSec && y < vh * 1.4 && !rm) {
      arcosHero.forEach((a, i) => a.style.setProperty('--sy', (y * factores[i % 3]).toFixed(1) + 'px'));
      if (plumaGen) plumaGen.style.setProperty('--rot', Math.min(12, y * 0.02).toFixed(2) + 'deg');
    }

    updManif(vh);
    updColec(vh, vw);
    updEsp(vh);
    updVit(vh, vw);

    if (pasosEl && procSec) {
      const r = procSec.getBoundingClientRect();
      pasosEl.style.setProperty('--lp', clamp((vh * 0.75 - r.top) / (r.height * 0.7)).toFixed(3));
    }
    if (tempSec && tempG && !rm) {
      const r = tempSec.getBoundingClientRect();
      const q = clamp((vh - r.top) / (vh + r.height));
      tempG.style.setProperty('--tx', (-q * 34).toFixed(1) + '%');
    }
    if (pieGig) {
      const r = pieGig.getBoundingClientRect();
      pieGig.style.setProperty('--fp', (clamp((vh * 0.98 - r.top) / (vh * 0.55)) * 100).toFixed(1) + '%');
    }

    // enlace activo
    let act = -1;
    seccNav.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= vh * 0.4) act = i; });
    if (y < vh * 0.3) act = -1;
    enlacesNav.forEach((a, i) => a.classList.toggle('act', i === act));

    revealVisible();
  }
  let ocupado = false;
  function pedir() {
    if (ocupado) return;
    ocupado = true;
    requestAnimationFrame(() => { ocupado = false; actualizar(); });
  }
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', () => { medirPin(); vitUltimo = -1; pedir(); });
  window.addEventListener('load', () => { medirPin(); vitUltimo = -1; pedir(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { medirPin(); pedir(); });

  medirPin();
  actualizar();
  setTimeout(() => { medirPin(); actualizar(); }, 2000);
})();
