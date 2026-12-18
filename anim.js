/* CURO Automate · animaciones de la portada (estilo Soluciones IA).
   - Fondo de red en la portada (.heroNet)
   - Simulador «Cómo funciona» (#autoSim) con perfiles y cuatro pasos
   - Escena «Tu agente y tus automatizaciones» (#agentLink)
   Solo se anima lo que está a la vista; con «reducir movimiento» se dibuja quieto. */
(function () {
  var TQ = [60, 205, 235], LV = [165, 139, 212], WH = [225, 248, 252], AZ = [37, 136, 239];
  function c(a, o) { return 'rgba(' + a[0] + ',' + a[1] + ',' + a[2] + ',' + Math.max(0, Math.min(1, o)) + ')'; }
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = cl(x); return 1 - Math.pow(1 - x, 3); }
  function rnd(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function glow(ctx, x, y, r, col, a) { if (a <= 0) return; var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c(col, a)); g.addColorStop(1, c(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  function fondo(ctx, W, H) {
    ctx.fillStyle = '#03090c'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .65); g.addColorStop(0, 'rgba(17,132,154,.42)'); g.addColorStop(.6, 'rgba(6,40,52,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var p = Math.max(12, W / 40); for (var y = p / 2; y < H; y += p) for (var x = p / 2; x < W; x += p) { var d = Math.hypot(x - W / 2, y - H / 2) / (W * .6), a = Math.max(0, .15 - d * .13); if (a > 0) { ctx.fillStyle = c(WH, a); ctx.fillRect(x, y, 1.1, 1.1); } }
  }
  function icono(ctx, t, s, a) {
    var h = s / 2; ctx.strokeStyle = c(WH, a); ctx.fillStyle = c(WH, a); ctx.lineWidth = Math.max(1.2, s * .09); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    switch (t) {
      case 'chat': ctx.moveTo(-h, -h * .6); ctx.lineTo(h, -h * .6); ctx.lineTo(h, h * .35); ctx.lineTo(-h * .2, h * .35); ctx.lineTo(-h * .6, h * .8); ctx.lineTo(-h * .6, h * .35); ctx.lineTo(-h, h * .35); ctx.closePath(); ctx.moveTo(-h * .45, -h * .12); ctx.lineTo(h * .45, -h * .12); break;
      case 'megafono': ctx.moveTo(-h * .9, -h * .3); ctx.lineTo(-h * .3, -h * .3); ctx.lineTo(h * .6, -h * .85); ctx.lineTo(h * .6, h * .85); ctx.lineTo(-h * .3, h * .3); ctx.lineTo(-h * .9, h * .3); ctx.closePath(); ctx.moveTo(-h * .5, h * .3); ctx.lineTo(-h * .35, h * .9); break;
      case 'rayo': ctx.moveTo(h * .2, -h); ctx.lineTo(-h * .55, h * .1); ctx.lineTo(-h * .02, h * .1); ctx.lineTo(-h * .2, h); ctx.lineTo(h * .55, -h * .1); ctx.lineTo(h * .02, -h * .1); ctx.closePath(); break;
      case 'escudo': ctx.moveTo(0, -h); ctx.lineTo(h * .8, -h * .6); ctx.lineTo(h * .7, h * .2); ctx.quadraticCurveTo(h * .4, h * .75, 0, h); ctx.quadraticCurveTo(-h * .4, h * .75, -h * .7, h * .2); ctx.lineTo(-h * .8, -h * .6); ctx.closePath(); ctx.moveTo(-h * .3, 0); ctx.lineTo(-h * .05, h * .28); ctx.lineTo(h * .35, -h * .22); break;
      case 'correo': ctx.rect(-h, -h * .65, 2 * h, h * 1.3); ctx.moveTo(-h, -h * .65); ctx.lineTo(0, h * .1); ctx.lineTo(h, -h * .65); break;
      case 'persona': ctx.arc(0, -h * .35, h * .38, 0, 7); ctx.moveTo(-h * .8, h); ctx.quadraticCurveTo(0, -h * .05, h * .8, h); break;
      case 'reloj': ctx.arc(0, 0, h * .85, 0, 7); ctx.moveTo(0, -h * .5); ctx.lineTo(0, 0); ctx.lineTo(h * .4, h * .25); break;
      case 'tilde': ctx.moveTo(-h * .6, 0); ctx.lineTo(-h * .15, h * .45); ctx.lineTo(h * .7, -h * .5); break;
      case 'calendario': ctx.rect(-h, -h * .7, 2 * h, h * 1.6); ctx.moveTo(-h, -h * .2); ctx.lineTo(h, -h * .2); ctx.moveTo(-h * .45, -h); ctx.lineTo(-h * .45, -h * .5); ctx.moveTo(h * .45, -h); ctx.lineTo(h * .45, -h * .5); break;
      case 'imagen': ctx.rect(-h, -h * .7, 2 * h, h * 1.4); ctx.moveTo(-h, h * .5); ctx.lineTo(-h * .3, -h * .1); ctx.lineTo(h * .2, h * .35); ctx.lineTo(h * .5, h * .05); ctx.lineTo(h, h * .5); ctx.moveTo(h * .62, -h * .3); ctx.arc(h * .45, -h * .3, h * .17, 0, 7); break;
      case 'corazon': ctx.moveTo(0, h * .8); ctx.bezierCurveTo(-h * 1.3, -h * .1, -h * .5, -h * 1.1, 0, -h * .35); ctx.bezierCurveTo(h * .5, -h * 1.1, h * 1.3, -h * .1, 0, h * .8); break;
      case 'tabla': ctx.rect(-h, -h * .75, 2 * h, h * 1.5); ctx.moveTo(-h, -h * .25); ctx.lineTo(h, -h * .25); ctx.moveTo(-h, h * .25); ctx.lineTo(h, h * .25); ctx.moveTo(-h * .3, -h * .75); ctx.lineTo(-h * .3, h * .75); break;
      case 'tendencia': ctx.moveTo(-h, h * .6); ctx.lineTo(-h * .3, -h * .05); ctx.lineTo(h * .1, h * .3); ctx.lineTo(h * .9, -h * .6); ctx.moveTo(h * .4, -h * .6); ctx.lineTo(h * .9, -h * .6); ctx.lineTo(h * .9, -h * .1); break;
      case 'documento': ctx.moveTo(-h * .7, -h); ctx.lineTo(h * .3, -h); ctx.lineTo(h * .7, -h * .6); ctx.lineTo(h * .7, h); ctx.lineTo(-h * .7, h); ctx.closePath(); ctx.moveTo(-h * .35, -h * .2); ctx.lineTo(h * .35, -h * .2); ctx.moveTo(-h * .35, h * .25); ctx.lineTo(h * .35, h * .25); break;
      case 'engranaje': for (var g = 0; g < 8; g++) { var an = g * Math.PI / 4; ctx.moveTo(Math.cos(an) * h * .6, Math.sin(an) * h * .6); ctx.lineTo(Math.cos(an) * h * .95, Math.sin(an) * h * .95); } ctx.moveTo(h * .6, 0); ctx.arc(0, 0, h * .6, 0, 7); ctx.moveTo(h * .25, 0); ctx.arc(0, 0, h * .25, 0, 7); break;
      case 'estrella': for (var k = 0; k < 10; k++) { var r = k % 2 ? h * .42 : h, a2 = -Math.PI / 2 + k * Math.PI / 5; k ? ctx.lineTo(Math.cos(a2) * r, Math.sin(a2) * r) : ctx.moveTo(Math.cos(a2) * r, Math.sin(a2) * r); } ctx.closePath(); break;
    }
    ctx.stroke();
  }
  function hexa(ctx, x, y, r, act, t, ph, ic, rev) {
    var a = rev; glow(ctx, x, y, r * 2.6, TQ, (.12 + .45 * act) * a); ctx.lineCap = 'round';
    for (var k = 0; k < 3; k++) { var st = t * .7 * (k % 2 ? -1 : 1) + k * 2.1 + ph; ctx.beginPath(); ctx.arc(x, y, r * 1.32, st, st + .9); ctx.strokeStyle = c(k === 1 ? LV : TQ, (.35 + .5 * act) * a); ctx.lineWidth = 1.3; ctx.stroke(); }
    ctx.beginPath(); for (var i = 0; i < 6; i++) { var an = Math.PI / 6 + i * Math.PI / 3, px = x + Math.cos(an) * r, py = y + Math.sin(an) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath();
    var g = ctx.createRadialGradient(x - r * .3, y - r * .4, r * .1, x, y, r * 1.1); g.addColorStop(0, c([28, 120, 140], (.55 + .35 * act) * a)); g.addColorStop(1, c([4, 20, 28], .95 * a)); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = c(TQ, (.55 + .45 * act) * a); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.save(); ctx.setLineDash([1.5, 3.5]); ctx.lineDashOffset = -t * 8; ctx.beginPath(); ctx.arc(x, y, r * .8, 0, 7); ctx.strokeStyle = c(WH, .22 * a); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    var oa = t * 1.3 + ph; glow(ctx, x + Math.cos(oa) * r * 1.32, y + Math.sin(oa) * r * 1.32, 4.5, WH, .9 * a);
    ctx.save(); ctx.translate(x, y); icono(ctx, ic, r * .85, (.75 + .25 * act) * a); ctx.restore();
  }
  function rombo(ctx, x, y, s, a) { ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s, y); ctx.closePath(); ctx.fillStyle = c(TQ, a); ctx.fill(); }

  var lienzos = [];
  function lienzo(cv) { var o = { cv: cv, ctx: cv.getContext('2d'), W: 0, H: 0, dpr: 1 }; o.medir = function () { o.dpr = Math.min(2, window.devicePixelRatio || 1); o.W = cv.clientWidth; o.H = cv.clientHeight; cv.width = Math.max(1, o.W * o.dpr); cv.height = Math.max(1, o.H * o.dpr); }; o.medir(); lienzos.push(o); return o; }
  window.addEventListener('resize', function () { lienzos.forEach(function (o) { if (o.cv.isConnected) o.medir(); }); });

  /* Bucle común: cada escena se dibuja solo mientras se ve. */
  function animar(raiz, dibujar, alVer) {
    var reduce = false; /* igual que Soluciones IA: siempre en movimiento */
    var visible = false, corriendo = false;
    function frame(now) { if (!raiz.isConnected) { corriendo = false; return; } dibujar(now / 1000, reduce); if (!reduce && visible) requestAnimationFrame(frame); else corriendo = false; }
    function arrancar() { if (!corriendo) { corriendo = true; requestAnimationFrame(frame); } }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { var v = e[0].isIntersecting; if (v && !visible && alVer) alVer(); visible = v; if (v) arrancar(); }).observe(raiz);
    else { visible = true; arrancar(); }
    return arrancar;
  }

  /* ---------- 1) Fondo de red de la portada (claro, suave) ---------- */
  function fondoPortada(hero) {
    var cv = hero.querySelector('canvas.heroNet'); if (!cv) return;
    var L = lienzo(cv), R = rnd(11), nodos = [], pulsos = [], mx = -1e4, my = -1e4, luz = 0;
    function poblar() {
      nodos = []; var n = Math.round(Math.min(120, Math.max(36, L.W * L.H / 11000)));
      for (var i = 0; i < n; i++) nodos.push({ x: R(), y: R(), vx: (R() - .5) * .02, vy: (R() - .5) * .02, ph: R() * 6, s: .8 + R() * 1.4 });
    }
    poblar(); var areaPrev = L.W * L.H;
    hero.addEventListener('pointermove', function (e) { var b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; luz = 1; }, { passive: true });
    hero.addEventListener('pointerleave', function () { luz = 0; }, { passive: true });
    var tPrev = 0;
    animar(hero, function (t, reduce) {
      var ctx = L.ctx, W = L.W, H = L.H; if (!W) return;
      if (Math.abs(W * H - areaPrev) > areaPrev * .3) { poblar(); areaPrev = W * H; }
      var dt = tPrev ? Math.min(.05, t - tPrev) : 0; tPrev = t;
      ctx.setTransform(L.dpr, 0, 0, L.dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var P = nodos.map(function (n) {
        if (!reduce) { n.x += n.vx * dt; n.y += n.vy * dt; if (n.x < -.05) n.x = 1.05; if (n.x > 1.05) n.x = -.05; if (n.y < -.05) n.y = 1.05; if (n.y > 1.05) n.y = -.05; }
        var x = n.x * W + Math.sin(t * .4 + n.ph) * 6, y = n.y * H + Math.cos(t * .35 + n.ph) * 6;
        /* más visibles en los bordes, discretos detrás del texto */
        var dx = (x - W / 2) / (W / 2), dy = (y - H * .45) / (H / 2), borde = cl(Math.hypot(dx * 1.1, dy * .9) - .25);
        return [x, y, .55 + .45 * borde];
      });
      var lim = Math.min(170, Math.max(110, W / 9));
      ctx.lineWidth = 1;
      for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) {
        var d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]); if (d > lim) continue;
        ctx.strokeStyle = c([170, 235, 245], .32 * (1 - d / lim) * Math.min(P[i][2], P[j][2])); ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke();
        if (!reduce && pulsos.length < 10 && R() < .002) pulsos.push({ a: i, b: j, u: 0, col: R() < .3 ? LV : TQ });
      }
      pulsos = pulsos.filter(function (p) { p.u += dt * .55; if (p.u >= 1) return false; var A = P[p.a], B = P[p.b]; var x = A[0] + (B[0] - A[0]) * p.u, y = A[1] + (B[1] - A[1]) * p.u; glow(ctx, x, y, 11, p.col, .8 * Math.min(A[2], B[2])); ctx.fillStyle = c([255, 255, 255], .95); ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 7); ctx.fill(); return true; });
      P.forEach(function (p, k) { var n = nodos[k], tw = .6 + .4 * Math.sin(t * 1.6 + n.ph * 3), cerca = luz ? cl(1 - Math.hypot(p[0] - mx, p[1] - my) / 160) : 0; if (cerca > 0) glow(ctx, p[0], p[1], 10 + 8 * cerca, TQ, .35 * cerca); ctx.fillStyle = c(k % 4 ? [200, 245, 252] : [150, 220, 255], (.55 + .35 * tw + .3 * cerca) * p[2]); ctx.beginPath(); ctx.arc(p[0], p[1], n.s * 1.3 * (1 + .6 * cerca), 0, 7); ctx.fill(); });
      if (luz && mx > -1e3) glow(ctx, mx, my, 150, TQ, .1);
    });
  }

  /* ---------- 2) Simulador «Cómo funciona» ---------- */
  var PERFILES = {
    docente: { nombre: 'Docente', ic: 'documento', sub: ['correo', 'persona', 'chat', 'tilde'], idea: 0,
      pasos: [['Consultas de familias', 'Escribes: «cuando llegue una consulta de una familia, prepárame la respuesta».'], ['Lee, ordena y redacta', 'CURO arma los pasos: leer el correo, entender la duda y preparar una respuesta clara.'], ['Revisas antes de enviar', 'La respuesta te espera. La corriges o la apruebas con un clic.'], ['Cada consulta, bien atendida', 'Desde entonces se repite sola y queda registrado lo que hizo.']] },
    emprendedor: { nombre: 'Emprendedor', ic: 'tendencia', sub: ['persona', 'correo', 'calendario', 'tilde'], idea: 1,
      pasos: [['Nuevos clientes', 'Escribes: «cuando alguien pregunte por mis servicios, guarda sus datos y prepara una respuesta».'], ['Guarda, entiende y responde', 'CURO guarda el contacto, detecta qué necesita y prepara una respuesta con tu información.'], ['Tú das el visto bueno', 'Nada sale sin que lo veas. Ajustas el tono si hace falta.'], ['Seguimiento sin olvidos', 'Programa el seguimiento y te avisa si alguien queda sin respuesta.']] },
    community: { nombre: 'Community manager', ic: 'megafono', sub: ['calendario', 'imagen', 'corazon', 'tendencia'], idea: 2,
      pasos: [['Pedidos de contenido', 'Escribes: «organiza las solicitudes y prepara borradores para cada red social».'], ['Ordena y redacta', 'CURO agrupa las solicitudes y prepara un borrador para cada red.'], ['Apruebas antes de publicar', 'Ves cada borrador y decides qué sale y cuándo.'], ['Tu semana, organizada', 'Las solicitudes nuevas entran solas en el mismo circuito.']] },
    creador: { nombre: 'Creador de contenido', ic: 'imagen', sub: ['correo', 'estrella', 'documento', 'tilde'], idea: 3,
      pasos: [['Propuestas de marcas', 'Escribes: «cuando una marca me proponga colaborar, resúmela y prepara una respuesta».'], ['Registra y resume', 'CURO anota la marca, resume qué ofrece y prepara una respuesta.'], ['La última palabra es tuya', 'Aceptas, negocias o dices que no. Tú decides.'], ['Ninguna propuesta se pierde', 'Cada propuesta queda guardada, con su respuesta lista.']] }
  };
  var ETQ = ['LO PIDES', 'CURO ARMA EL PLAN', 'TÚ APRUEBAS', 'SE HACE SOLO'], ETQ_CORTA = ['PIDES', 'PLAN', 'APRUEBAS', 'SE HACE'];
  var ICP = ['chat', 'engranaje', 'escudo', 'rayo'], POS = [[.13, .55], [.38, .36], [.62, .64], [.87, .45]];

  function simulador(root) {
    var tarjetas = [].map.call(root.querySelectorAll('.tk'), function (b, i) {
      var P = PERFILES[b.dataset.k], L = lienzo(b.querySelector('canvas')), R = rnd(7 + i * 13), sats = [];
      for (var k = 0; k < 10; k++) { var esIc = k % 2 === 0 && k / 2 < P.sub.length, an = k / 10 * Math.PI * 2 + R() * .35 + .3, d = esIc ? .3 : .17 + R() * .2; sats.push({ an: an, d: d, ph: R() * 6, s: 1.1 + R(), ic: esIc ? P.sub[k / 2] : null }); }
      return { b: b, L: L, ic: P.ic, sats: sats, ph: i * 1.7 };
    });
    function dibujarTarjeta(o, t) {
      var L = o.L, ctx = L.ctx, W = L.W, H = L.H; if (!W) return; ctx.setTransform(L.dpr, 0, 0, L.dpr, 0, 0); fondo(ctx, W, H);
      var sel = o.b.getAttribute('aria-pressed') === 'true', hov = o.b.matches(':hover'), vel = sel || hov ? 1.6 : 1, cx = W / 2, cy = H / 2, r = Math.min(W, H) * .125;
      var P = o.sats.map(function (s) { var an = s.an + Math.sin(t * .3 + s.ph) * .08; return [cx + Math.cos(an) * s.d * W * 1.05, cy + Math.sin(an) * s.d * H * 1.25]; });
      ctx.lineCap = 'round';
      P.forEach(function (p, k) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p[0], p[1]); ctx.strokeStyle = c(WH, .13); ctx.lineWidth = .9; ctx.stroke(); var q = P[(k + 1) % P.length]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.strokeStyle = c(TQ, .12); ctx.stroke(); });
      P.forEach(function (p, k) { var u = ((t * .5 * vel + k * .37) % 1), ida = u < .5, v = ida ? u * 2 : 2 - u * 2, x = p[0] + (cx - p[0]) * v, y = p[1] + (cy - p[1]) * v; if (o.sats[k].ic) { glow(ctx, x, y, 7, ida ? TQ : LV, .85); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 1.4, 0, 7); ctx.fill(); }
        if (!o.sats[k].ic) { glow(ctx, p[0], p[1], o.sats[k].s * 3.2, TQ, .18); rombo(ctx, p[0], p[1], o.sats[k].s, .5 + .35 * Math.sin(t * 2 + o.sats[k].ph)); } });
      hexa(ctx, cx, cy, r, sel ? .85 + .15 * Math.sin(t * 3) : (hov ? .6 : .3), t, o.ph, o.ic, 1);
      P.forEach(function (p, k) { var s2 = o.sats[k]; if (!s2.ic) return; var u = ((t * .5 * vel + k * .37) % 1), llega = u < .08 || u > .92 ? 1 : 0; hexa(ctx, p[0], p[1], r * .42, .25 + .6 * llega + .15 * Math.sin(t * 2 + s2.ph), t * 1.2, s2.ph, s2.ic, 1); });
    }

    var G = lienzo(root.querySelector('.pasoScene canvas')), grid = root.querySelector('.pasoGrid'), tit = root.querySelector('.pasoTit'), usar = root.querySelector('.simUsar');
    var red = null, tB = 0, pasoActivo = -1, actual = null;
    function armarRed(k) {
      var R = rnd(k.length * 97 + 3), nodos = [], aristas = [];
      POS.forEach(function (p, i) { nodos.push({ x: p[0], y: p[1], hub: true, i: i, ap: i * .45, sx: R(), sy: R(), ph: R() * 6 }); });
      var sub = PERFILES[k].sub, SUBP = [[sub[0], 'persona'], ['engranaje', sub[1]], ['persona', 'tilde'], [sub[2], 'reloj']];
      POS.forEach(function (p, i) { for (var s = 0; s < 6; s++) { var an = s < 2 ? (s ? -.9 : 2.3) + R() * .4 : R() * Math.PI * 2, d = s < 2 ? .115 : .06 + R() * .07, n = { ic: s < 2 ? SUBP[i][s] : null, x: Math.min(.97, Math.max(.03, p[0] + Math.cos(an) * d * .7)), y: Math.min(.92, Math.max(.08, p[1] + Math.sin(an) * d * 1.9)), hub: false, par: i, ap: i * .45 + .25 + R() * .3, sx: R(), sy: R(), ph: R() * 6, s: 1.1 + R() }; nodos.push(n); aristas.push({ a: nodos[i], b: n, main: 0, bend: (R() - .5) * .3 }); } });
      for (var i = 0; i < 3; i++) aristas.push({ a: nodos[i], b: nodos[i + 1], main: 1, bend: (i % 2 ? .18 : -.18) });
      aristas.push({ a: nodos[3], b: nodos[0], main: 2, bend: .42 });
      var sat = nodos.filter(function (n) { return !n.hub; });
      for (var x = 0; x < sat.length; x++) for (var y = x + 1; y < sat.length; y++) { var A = sat[x], B = sat[y]; if (A.par !== B.par && Math.hypot(A.x - B.x, (A.y - B.y) * .35) < .12) aristas.push({ a: A, b: B, main: 0, bend: (R() - .5) * .3 }); }
      aristas.forEach(function (e) { e.st = Math.max(e.a.ap, e.b.ap) + .3; });
      red = { k: k, nodos: nodos, aristas: aristas }; tB = performance.now() / 1000;
    }
    function pintarPasos(k) {
      grid.innerHTML = ''; PERFILES[k].pasos.forEach(function (n, i) { var d = document.createElement('div'); d.className = 'paso'; d.style.animationDelay = (i * .15) + 's';
        d.innerHTML = '<div class="pn"><i>' + (i + 1) + '</i><small>' + ETQ[i] + '</small></div><b></b><span></span>'; d.querySelector('b').textContent = n[0]; d.querySelector('span').textContent = n[1]; grid.appendChild(d); });
      tit.textContent = PERFILES[k].nombre; pasoActivo = -1;
    }
    function pos(n, t, rv, W, H) { var e = ease(rv), fx = Math.sin(t * .45 + n.ph) * .005, fy = Math.cos(t * .38 + n.ph) * .012; return [W * (n.sx + (n.x + fx - n.sx) * e), H * (n.sy + (n.y + fy - n.sy) * e)]; }
    function curva(e, P, u) { var a = P.get(e.a), b = P.get(e.b), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], qx = mx - dy * e.bend, qy = my + dx * e.bend, v = 1 - u; return [v * v * a[0] + 2 * v * u * qx + u * u * b[0], v * v * a[1] + 2 * v * u * qy + u * u * b[1]]; }
    function dibujarRed(t, reduce) {
      var ctx = G.ctx, W = G.W, H = G.H; if (!W || !red) return; ctx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0); fondo(ctx, W, H);
      var bt = reduce ? 99 : t - tB, P = new Map(), REV = new Map(), ACT = new Map();
      red.nodos.forEach(function (n) { var rv = cl((bt - n.ap) / .7); REV.set(n, rv); P.set(n, pos(n, t, rv, W, H)); ACT.set(n, 0); });
      var listo = bt > 2.4, ciclo = 5.2, f = listo ? ((bt - 2.4) % ciclo) / ciclo : 0, tramo = Math.min(3, Math.floor(f * 4)), u = (f * 4) % 1, activo = -1;
      if (listo) activo = tramo;
      ctx.lineCap = 'round';
      red.aristas.forEach(function (e) { var pr = ease((bt - e.st) / .6); if (pr <= 0) return; ctx.beginPath(); for (var i = 0; i <= 20; i++) { var q = curva(e, P, pr * i / 20); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
        ctx.strokeStyle = e.main === 1 ? c(TQ, .5) : e.main === 2 ? c(LV, .28) : c(WH, .15); ctx.lineWidth = e.main ? 1.6 : .8; if (e.main === 2) ctx.setLineDash([3, 6]); ctx.stroke(); ctx.setLineDash([]);
        if (pr < 1) { var q2 = curva(e, P, pr); glow(ctx, q2[0], q2[1], 7, WH, .9); } });
      if (listo) {
        var e = tramo < 3 ? red.aristas.filter(function (x) { return x.main === 1; })[tramo] : red.aristas.filter(function (x) { return x.main === 2; })[0];
        for (var k = 0; k < 8; k++) { var uu = u - k * .025; if (uu < 0) continue; var q = curva(e, P, uu); ctx.fillStyle = c(tramo < 3 ? TQ : LV, (1 - k / 8) * .8); ctx.beginPath(); ctx.arc(q[0], q[1], 2.6 - k * .25, 0, 7); ctx.fill(); }
        var q3 = curva(e, P, u); glow(ctx, q3[0], q3[1], 14, tramo < 3 ? TQ : LV, .95); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(q3[0], q3[1], 2.2, 0, 7); ctx.fill();
        ACT.set(red.nodos[tramo < 3 ? tramo : 3], Math.max(0, 1 - u * 1.6)); if (tramo < 3 && u > .8) ACT.set(red.nodos[tramo + 1], (u - .8) * 5);
        activo = u > .8 && tramo < 3 ? tramo + 1 : tramo;
        red.aristas.forEach(function (e2, j) { if (e2.main || e2.a.hub !== true || e2.a.i !== activo) return; var w = ((t * .9 + j * .21) % 1); var q4 = curva(e2, P, w); glow(ctx, q4[0], q4[1], 6, TQ, .8); });
      }
      red.nodos.forEach(function (n) { if (n.hub) return; var p = P.get(n), rv = REV.get(n), act = n.par === activo ? .6 : 0; if (rv <= 0) { ctx.fillStyle = c(WH, .35); ctx.fillRect(p[0], p[1], 1.5, 1.5); return; }
        if (n.ic) { hexa(ctx, p[0], p[1], Math.min(W * .034, H * .095) * .46 * (.4 + .6 * ease(rv)), .25 + act, t * 1.1, n.ph, n.ic, rv); return; }
        var tw = .6 + .4 * Math.sin(t * 2.3 + n.ph * 3); glow(ctx, p[0], p[1], n.s * 4, TQ, (.16 * tw + .4 * act) * rv); rombo(ctx, p[0], p[1], n.s * (.6 + .4 * rv), (.5 + .45 * act) * rv); });
      var r = Math.min(W * .034, H * .095), corta = W < 560;
      red.nodos.forEach(function (n) { if (!n.hub) return; var p = P.get(n), rv = REV.get(n); if (rv <= 0) { glow(ctx, p[0], p[1], 6, TQ, .6); return; }
        var act = Math.max(ACT.get(n), n.i === activo ? .75 : 0); hexa(ctx, p[0], p[1], r * (.4 + .6 * ease(rv)), act, t, n.ph, ICP[n.i], rv);
        ctx.font = '700 ' + Math.max(10, Math.min(13, W / 70)) + 'px Inter,system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = c(WH, (.45 + .5 * act) * rv); ctx.fillText((corta ? ETQ_CORTA : ETQ)[n.i], p[0], p[1] + (n.y < .5 ? -r * 1.9 : r * 2.4)); });
      if (activo !== pasoActivo) { pasoActivo = activo; [].forEach.call(grid.children, function (d, i) { d.classList.toggle('on', i === activo); }); }
    }
    var arrancar;
    function elegir(b) { tarjetas.forEach(function (o) { o.b.setAttribute('aria-pressed', o.b === b ? 'true' : 'false'); }); actual = b.dataset.k; armarRed(actual); pintarPasos(actual); if (usar) usar.textContent = 'Usar el ejemplo de ' + PERFILES[actual].nombre.toLowerCase() + ' →'; if (arrancar) arrancar(); }
    tarjetas.forEach(function (o) { o.b.addEventListener('click', function () { elegir(o.b); }); });
    if (usar) usar.addEventListener('click', function () { var i = PERFILES[actual].idea; if (typeof window.pickPublicIdea === 'function') window.pickPublicIdea(i); });
    elegir(tarjetas[0].b);
    arrancar = animar(root, function (t, reduce) { tarjetas.forEach(function (o) { dibujarTarjeta(o, t); }); dibujarRed(t, reduce); }, function () { tB = performance.now() / 1000; });
  }

  /* ---------- 3) Agente + automatizaciones ---------- */
  function escenaAgente(root) {
    var cv = root.querySelector('canvas'); if (!cv) return;
    var L = lienzo(cv), R = rnd(29), satA = [], satB = [];
    ['chat', 'calendario', 'persona', 'documento'].forEach(function (ic, i) { satA.push({ ic: ic, an: Math.PI * (.7 + i * .2), ph: R() * 6 }); });
    ['correo', 'reloj', 'tabla', 'tilde'].forEach(function (ic, i) { satB.push({ ic: ic, an: Math.PI * (-.3 + i * .2), ph: R() * 6 }); });
    animar(root, function (t) {
      var ctx = L.ctx, W = L.W, H = L.H; if (!W) return; ctx.setTransform(L.dpr, 0, 0, L.dpr, 0, 0); fondo(ctx, W, H);
      var r = Math.min(W * .075, H * .16), ax = W * .27, bx = W * .73, cy = H * .52, dist = Math.min(W * .17, H * .36);
      function puente(dir, desfase, col) { var pts = []; for (var i = 0; i <= 30; i++) { var u = i / 30, x = ax + (bx - ax) * u, y = cy + dir * Math.sin(u * Math.PI) * H * .2; pts.push([x, y]); }
        ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.strokeStyle = c(col, .35); ctx.lineWidth = 1.5; ctx.stroke();
        for (var k = 0; k < 3; k++) { var u = ((t * .28 + k / 3 + desfase) % 1); if (dir > 0) u = 1 - u; var x = ax + (bx - ax) * u, y = cy + dir * Math.sin(u * Math.PI) * H * .2; glow(ctx, x, y, 12, col, .9); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); } }
      puente(-1, 0, TQ); puente(1, .15, LV);
      function satelites(cx, lista) { lista.forEach(function (s) { var an = s.an + Math.sin(t * .4 + s.ph) * .06, x = cx + Math.cos(an) * dist, y = cy + Math.sin(an) * dist * .85; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.strokeStyle = c(WH, .14); ctx.lineWidth = .9; ctx.stroke(); var u = ((t * .5 + s.ph) % 1); glow(ctx, x + (cx - x) * u, y + (cy - y) * u, 6, TQ, .7); hexa(ctx, x, y, r * .42, .3 + .2 * Math.sin(t * 2 + s.ph), t * 1.1, s.ph, s.ic, 1); }); }
      satelites(ax, satA); satelites(bx, satB);
      hexa(ctx, ax, cy, r, .7 + .2 * Math.sin(t * 2.2), t, 0, 'chat', 1); hexa(ctx, bx, cy, r, .7 + .2 * Math.sin(t * 2.2 + 1.5), t, 1.7, 'engranaje', 1);
      ctx.font = '800 ' + Math.max(9, Math.min(13, W / 55)) + 'px Inter,system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = c(WH, .85);
      var ly = Math.min(H - 10, cy + r * 1.75 + 14); ctx.fillText('TU AGENTE', ax, ly); ctx.fillText(W < 520 ? 'AUTOMATIZACIONES' : 'TUS AUTOMATIZACIONES', bx, ly);
    });
  }

  window.curoAutomateAnim = function () {
    lienzos = lienzos.filter(function (o) { return o.cv.isConnected; });
    try { var h = document.querySelector('.hero'); if (h) fondoPortada(h); } catch (e) { console.warn('Animación portada', e); }
    try { var s = document.getElementById('autoSim'); if (s) simulador(s); } catch (e) { console.warn('Animación simulador', e); }
    try { var a = document.getElementById('agentLink'); if (a) escenaAgente(a); } catch (e) { console.warn('Animación agente', e); }
  };
})();
