/* CAUMERT — 3D V-belt loop on two pulleys.
   Canvas 2D, no dependencies. Drag to turn, releases back to a slow idle spin. */
(function () {
  var cv = document.getElementById('cmBelt');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d');
  var host = cv.parentNode;

  var DPR = Math.min(2, window.devicePixelRatio || 1);
  var W = 0, H = 0;

  function resize() {
    var r = cv.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  /* ---------- geometry ---------- */
  var PULLEY_R = 0.62;      // pulley radius
  var CENTER_D = 1.05;      // half distance between pulley centres
  var BELT_W = 0.34;        // belt top width
  var BELT_H = 0.30;        // belt height
  var TAPER = 0.72;         // bottom width / top width

  function beltPath(n) {
    var pts = [], i, t, x, y;
    var straight = CENTER_D / (CENTER_D + PULLEY_R * Math.PI); // share of samples on straights
    var nArc = Math.round(n * (1 - straight) / 2);
    var nStr = Math.round(n * straight / 2);
    var z0 = -0.16, z1 = 0.16; // slight depth so it is not a flat ribbon

    // top straight (left -> right)
    for (i = 0; i < nStr; i++) {
      t = i / nStr;
      pts.push({ x: -CENTER_D + t * 2 * CENTER_D, y: -PULLEY_R, nx: 0, ny: -1, z: z0 + t * (z1 - z0) });
    }
    // right arc
    for (i = 0; i <= nArc; i++) {
      t = i / nArc;
      var a = -Math.PI / 2 + t * Math.PI;
      pts.push({
        x: CENTER_D + PULLEY_R * Math.cos(a),
        y: PULLEY_R * Math.sin(a),
        nx: Math.cos(a), ny: Math.sin(a), z: z1 - t * (z1 - z0)
      });
    }
    // bottom straight (right -> left)
    for (i = 0; i < nStr; i++) {
      t = i / nStr;
      pts.push({ x: CENTER_D - t * 2 * CENTER_D, y: PULLEY_R, nx: 0, ny: 1, z: z0 + t * (z1 - z0) });
    }
    // left arc
    for (i = 0; i <= nArc; i++) {
      t = i / nArc;
      var b = Math.PI / 2 + t * Math.PI;
      pts.push({
        x: -CENTER_D + PULLEY_R * Math.cos(b),
        y: PULLEY_R * Math.sin(b),
        nx: Math.cos(b), ny: Math.sin(b), z: z1 - t * (z1 - z0)
      });
    }
    return pts;
  }

  var PATH = beltPath(180);

  /* ---------- camera ---------- */
  var yaw = -0.26, pitch = -0.26, idle = 0.0026;
  var dragging = false, lastX = 0, lastY = 0, vel = 0;

  function project(p) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw);
    var cp = Math.cos(pitch), sp = Math.sin(pitch);
    // rotate around Y
    var x = p.x * cy + p.z * sy;
    var z = -p.x * sy + p.z * cy;
    var y = p.y;
    // rotate around X
    var y2 = y * cp - z * sp;
    var z2 = y * sp + z * cp;
    // perspective
    var f = 6.8;
    var s = f / (f + z2 + 0.9);
    return { X: W / 2 + x * s * (H * 0.305), Y: H * 0.44 + y2 * s * (H * 0.305), Z: z2, S: s };
  }

  function shade(nx, ny) {
    var lx = -0.35, ly = -0.92;
    var d = nx * lx + ny * ly;
    return Math.max(0.42, Math.min(1, 0.74 + d * 0.26));
  }

  function mix(c, k) {
    return 'rgb(' + Math.round(c[0] * k) + ',' + Math.round(c[1] * k) + ',' + Math.round(c[2] * k) + ')';
  }

  var RUBBER = [26, 58, 66];
  var RUBBER_DEEP = [13, 34, 39];

  function quad(a, b, c, d, fill) {
    ctx.beginPath();
    ctx.moveTo(a.X, a.Y);
    ctx.lineTo(b.X, b.Y);
    ctx.lineTo(c.X, c.Y);
    ctx.lineTo(d.X, d.Y);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawPulley(cx) {
    var c = project({ x: cx, y: 0, z: 0 });
    var r = (PULLEY_R - BELT_H * 0.52) * (H * 0.305) * c.S;
    var g = ctx.createLinearGradient(c.X - r, c.Y - r, c.X + r, c.Y + r);
    g.addColorStop(0, '#1b3a41');
    g.addColorStop(0.45, '#0e262c');
    g.addColorStop(1, '#08191e');
    ctx.beginPath();
    ctx.arc(c.X, c.Y, r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(c.X, c.Y, r * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = '#071417';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(c.X, c.Y, r * 0.96, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.10)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  function strip(pts, fill) {
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (i === 0) ctx.moveTo(p.X, p.Y); else ctx.lineTo(p.X, p.Y);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    var rg = ctx.createRadialGradient(W / 2, H * 0.46, 0, W / 2, H * 0.5, H * 0.78);
    rg.addColorStop(0, 'rgba(206,238,242,.13)');
    rg.addColorStop(1, 'rgba(6,24,29,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);

    var half = BELT_H / 2, wA = BELT_W / 2, wB = (BELT_W * TAPER) / 2;
    var n = PATH.length, i, p;

    var outerF = [], innerF = [], outerB = [], innerB = [], shoulderF = [];
    var innerOfs = 0.055; // belt inner edge sits just off the pulley surface

    for (i = 0; i <= n; i++) {
      p = PATH[i % n];
      var ox = p.x + p.nx * half, oy = p.y + p.ny * half;
      var ix = p.x - p.nx * (half - innerOfs), iy = p.y - p.ny * (half - innerOfs);
      outerF.push(project({ x: ox, y: oy, z: p.z + wA }));
      shoulderF.push(project({ x: p.x + p.nx * (half * 0.62), y: p.y + p.ny * (half * 0.62), z: p.z + wA * 0.72 }));
      innerF.push(project({ x: ix, y: iy, z: p.z + wB }));
      outerB.push(project({ x: ox, y: oy, z: p.z - wA }));
      innerB.push(project({ x: ix, y: iy, z: p.z - wB }));
    }

    /* pulleys first — they sit inside the loop */
    drawPulley(-CENTER_D);
    drawPulley(CENTER_D);

    /* shadow under the loop */
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = 'rgba(0,0,0,.55)';
    ctx.beginPath();
    ctx.ellipse(W / 2, H * 0.78, W * 0.30, H * 0.045, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    /* back ribbon (behind) */
    var backPoly = outerB.concat(innerB.slice().reverse());
    strip(backPoly, '#0b242a');

    /* front ribbon: outer edge -> inner edge, filled with a vertical sheen */
    var frontPoly = outerF.concat(innerF.slice().reverse());
    var ys = frontPoly.map(function (q) { return q.Y; });
    var top = Math.min.apply(null, ys), bot = Math.max.apply(null, ys);
    var g = ctx.createLinearGradient(0, top, 0, bot);
    g.addColorStop(0, '#35737f');
    g.addColorStop(0.42, '#1c4b55');
    g.addColorStop(1, '#0a242b');
    strip(frontPoly, g);

    /* top face band: outer front edge to outer back edge */
    var topPoly = outerF.concat(outerB.slice().reverse());
    var g2 = ctx.createLinearGradient(0, top, 0, bot);
    g2.addColorStop(0, 'rgba(96,160,170,.55)');
    g2.addColorStop(1, 'rgba(20,58,66,.45)');
    strip(topPoly, g2);

    /* red shoulder pinstripe */
    ctx.save();
    ctx.strokeStyle = 'rgba(224,16,47,.7)';
    ctx.lineWidth = Math.max(1.2, H * 0.0045);
    ctx.beginPath();
    for (i = 0; i < shoulderF.length; i++) {
      if (i === 0) ctx.moveTo(shoulderF[i].X, shoulderF[i].Y); else ctx.lineTo(shoulderF[i].X, shoulderF[i].Y);
    }
    ctx.stroke();
    ctx.restore();
  }
  var raf = 0, running = false;
  function loop() {
    if (!running) return;
    if (!dragging) { yaw += idle + vel; vel *= 0.94; }
    draw();
    raf = requestAnimationFrame(loop);
  }

  function start() { if (running) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  /* drag */
  host.addEventListener('pointerdown', function (e) {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    host.setPointerCapture && host.setPointerCapture(e.pointerId);
    host.classList.add('is-grabbing');
  });
  host.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    yaw += dx * 0.011; vel = dx * 0.0016;
    pitch = Math.max(-0.85, Math.min(0.35, pitch + dy * 0.004));
  });
  function endDrag(e) {
    dragging = false;
    host.classList.remove('is-grabbing');
    if (e) { try { host.releasePointerCapture(e.pointerId); } catch (err) {} }
  }
  host.addEventListener('pointerup', endDrag);
  host.addEventListener('pointercancel', endDrag);
  host.addEventListener('pointerleave', function () { if (dragging) endDrag(); });

  /* only run while visible */
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
    }, { threshold: 0.05 }).observe(cv);
  } else { start(); }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { resize(); draw(); }, 120);
  });

  resize();
  draw();
})();
