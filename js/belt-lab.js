/* CAUMERT — belt lab: interactive 3D V-belt on two pulleys.
   Drag = rotate with inertia (damping 0.95) · wheel/pinch = zoom ·
   idle 3 s -> auto spin at one turn / 15 s · 4 sections ·
   4-layer exploded view with live HTML labels.
   Geometry is a swept ribbon rebuilt on the CPU each frame, so the layers
   can separate radially without a second model or baked animation. */
(function () {
  var cv = document.getElementById('cmBeltLab');
  if (!cv || !window.THREE) return;
  var THREE = window.THREE;
  var host = cv.parentNode;
  var root = document.getElementById('cmLab');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.matchMedia && window.matchMedia('(max-width: 720px)').matches;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: !small, alpha: true, powerPreference: 'low-power' });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(small ? 1.75 : 2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = !small;
  if (THREE.PCFSoftShadowMap) renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if (THREE.SRGBColorSpace && 'outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.55;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);

  scene.add(new THREE.HemisphereLight(0xbfe6ee, 0x08191d, 1.55));

  var key = new THREE.DirectionalLight(0xffffff, 3.0);
  key.position.set(3.2, 5.2, 3.6);
  key.castShadow = !small;
  if (!small) {
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 0.5; key.shadow.camera.far = 24;
    key.shadow.camera.left = -4.2; key.shadow.camera.right = 4.2;
    key.shadow.camera.top = 4.2; key.shadow.camera.bottom = -4.2;
  }
  scene.add(key);

  var rim = new THREE.DirectionalLight(0xcfeff7, 2.0);
  rim.position.set(-4.2, 2.4, -3.8);
  scene.add(rim);

  var fill = new THREE.PointLight(0x2b7f8f, 5.5, 13, 2);
  fill.position.set(0, -1.7, 2.2);
  scene.add(fill);

  /* ---------------- sections ---------------- */
  var SEC = {
    spb:  { code: 'SPB',  w: 16.3, h: 13, taper: .72, pitch: null, ribs: 1, layers: ['Top fabric', 'Cushion', 'Cord', 'Base'] },
    '3vx': { code: '3VX', w: 9.5,  h: 8,  taper: .74, pitch: null, ribs: 1, layers: ['Top fabric', 'Cushion', 'Cord', 'Base'] },
    ph:   { code: 'PH',   w: 14.0, h: 6,  taper: .80, pitch: null, ribs: 4, layers: ['Back', 'Cord', 'Ribs'] },
    at10: { code: 'AT10', w: 16.0, h: 8,  taper: .92, pitch: 10, ribs: 1, layers: ['Back', 'Cord', 'Teeth'] }
  };
  var cur = SEC.spb;

  var MM = 0.011;                 /* mm -> scene units */
  var R = 0.60;                   /* pulley radius */
  var D = 1.10;                   /* pulley half spacing */
  var GAP = 0.018;
  var N = small ? 170 : 260;      /* sweep samples */

  /* ---------------- loop path: straights + two semicircles ---------------- */
  var P = [], NR = [];
  (function buildPath() {
    var half = D, rr = R + GAP;
    var per = Math.max(8, Math.round(N * 0.18)), arc = Math.max(12, Math.round(N * 0.32));
    var i, t, a;
    for (i = 0; i < per; i++) { t = i / per; P.push(new THREE.Vector3(-half + t * 2 * half, rr, 0)); NR.push(new THREE.Vector3(0, 1, 0)); }
    for (i = 0; i <= arc; i++) {
      a = Math.PI / 2 - (i / arc) * Math.PI;
      P.push(new THREE.Vector3(half + rr * Math.cos(a), rr * Math.sin(a), 0));
      NR.push(new THREE.Vector3(Math.cos(a), Math.sin(a), 0));
    }
    for (i = 1; i <= per; i++) { t = i / per; P.push(new THREE.Vector3(half - t * 2 * half, -rr, 0)); NR.push(new THREE.Vector3(0, -1, 0)); }
    for (i = 0; i <= arc; i++) {
      a = -Math.PI / 2 - (i / arc) * Math.PI;
      P.push(new THREE.Vector3(-half + rr * Math.cos(a), rr * Math.sin(a), 0));
      NR.push(new THREE.Vector3(Math.cos(a), Math.sin(a), 0));
    }
  })();

  /* ---------------- one swept band (closed ribbon) ---------------- */
  function Band() {
    var n = P.length;
    var pos = new Float32Array(n * 4 * 3);
    var idx = [];
    for (var i = 0; i < n; i++) {
      var j = (i + 1) % n;
      var a = i * 4, b = j * 4;
      /* 0 outer-left 1 outer-right 2 inner-right 3 inner-left */
      idx.push(a + 0, b + 0, b + 1, a + 0, b + 1, a + 1);
      idx.push(a + 1, b + 1, b + 2, a + 1, b + 2, a + 2);
      idx.push(a + 2, b + 2, b + 3, a + 2, b + 3, a + 3);
      idx.push(a + 3, b + 3, b + 0, a + 3, b + 0, a + 0);
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setIndex(idx);
    this.geo = g;
    this.n = n;
  }
  /* r0/r1 radial range, hw0/hw1 half widths, ax0/ax1 axial offset */
  Band.prototype.update = function (r0, r1, hw0, hw1, ax0, ax1) {
    var arr = this.geo.attributes.position.array;
    for (var i = 0; i < this.n; i++) {
      var p = P[i], nr = NR[i], o = i * 12;
      var ox0 = p.x + nr.x * r0, oy0 = p.y + nr.y * r0;
      var ox1 = p.x + nr.x * r1, oy1 = p.y + nr.y * r1;
      arr[o]     = ox1; arr[o + 1]  = oy1; arr[o + 2]  =  (hw1 + ax1);
      arr[o + 3] = ox1; arr[o + 4]  = oy1; arr[o + 5]  = -(hw1 - ax1);
      arr[o + 6] = ox0; arr[o + 7]  = oy0; arr[o + 8]  = -(hw0 - ax0);
      arr[o + 9] = ox0; arr[o + 10] = oy0; arr[o + 11] =  (hw0 + ax0);
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.computeVertexNormals();
    this.geo.computeBoundingSphere();
  };

  var beltGroup = new THREE.Group();
  scene.add(beltGroup);

  var layers = [];   /* {mesh, color, target offset} */
  var MAT = {
    fabric: { color: 0x25525c, roughness: .72, metalness: .04 },
    cushion: { color: 0x2f6b76, roughness: .62, metalness: .05 },
    cord: { color: 0x7ea3aa, roughness: .46, metalness: .22 },
    base: { color: 0x1d454e, roughness: .78, metalness: .03 },
    rib: { color: 0x265a64, roughness: .70, metalness: .04 },
    tooth: { color: 0x244f58, roughness: .74, metalness: .04 }
  };

  function clearLayers() {
    layers.forEach(function (l) {
      beltGroup.remove(l.mesh);
      l.mesh.geometry.dispose();
      l.mesh.material.dispose();
    });
    layers = [];
    while (labelBox.firstChild) labelBox.removeChild(labelBox.firstChild);
  }

  /* ---------------- profile builder ---------------- */
  function buildBelt() {
    clearLayers();
    var w = cur.w * MM, h = cur.h * MM, tp = cur.taper;
    var rIn = R + GAP, rOut = rIn + h;
    var i, band;

    if (cur.pitch) {
      /* timing: back band + teeth boxes along the inner surface */
      var back = new Band();
      back.update(rIn + h * .42, rOut, w / 2, w / 2 * .98, 0, 0);
      addLayer(back.geo, MAT.back || MAT.fabric, 'Back');
      var cord = new Band();
      cord.update(rIn + h * .30, rIn + h * .42, w / 2 * .98, w / 2 * .96, 0, 0);
      addLayer(cord.geo, MAT.cord, 'Cord');
      var teeth = buildTeeth(w, h, rIn);
      addLayer(teeth, MAT.tooth, 'Teeth');
      return;
    }

    if (cur.ribs > 1) {
      /* poly-V: back slab + ribs that hang inward */
      var slabH = h * .45;
      var slab = new Band();
      slab.update(rIn + h - slabH, rOut, w / 2, w / 2 * .98, 0, 0);
      addLayer(slab.geo, MAT.fabric, 'Back');
      var cr = new Band();
      cr.update(rIn + h - slabH * .82, rIn + h - slabH * .40, w / 2 * .95, w / 2 * .93, 0, 0);
      addLayer(cr.geo, MAT.cord, 'Cord');
      var ribW = w / cur.ribs;
      for (i = 0; i < cur.ribs; i++) {
        var ax = -w / 2 + ribW * (i + .5);
        var rb = new Band();
        rb.update(rIn, rIn + h - slabH * .70, ribW * .30, ribW * .44, ax, ax);
        addLayer(rb.geo, MAT.rib, 'Rib ' + (i + 1), true);
      }
      return;
    }

    /* V band: four radial layers, widths follow the taper */
    var mins = [0, .26, .52, .80, 1];
    var names = cur.layers;
    var mats = [MAT.base, MAT.cord, MAT.cushion, MAT.fabric];
    var order = [3, 2, 1, 0];
    for (i = 0; i < 4; i++) {
      var f0 = mins[i], f1 = mins[i + 1];
      var y0 = rIn + h * f0, y1 = rIn + h * f1;
      var k0 = 1 - f0 * (1 - tp), k1 = 1 - f1 * (1 - tp);
      band = new Band();
      band.update(y0, y1, w / 2 * k0, w / 2 * k1, 0, 0);
      addLayer(band.geo, mats[i], names[order[i]]);
    }
  }

  function buildTeeth(w, h, rIn) {
    /* teeth as a merged strip of small boxes along the inner face */
    var n = P.length, step = 6;
    var boxes = [];
    for (var i = 0; i < n; i += step) {
      var p = P[i], nr = NR[i];
      var g = new THREE.BoxGeometry(h * .44, w * .58, w * .60);
      g.translate(0, 0, 0);
      boxes.push(g);
    }
    /* merge by hand: concat attributes into one BufferGeometry */
    var total = 0, j;
    boxes.forEach(function (b) { total += b.attributes.position.count; });
    var pos = new Float32Array(total * 3), nor = new Float32Array(total * 3);
    var idx = [], off = 0, vbase = 0;
    boxes.forEach(function (b, bi) {
      var pi = P[bi * step], ni = NR[bi * step];
      var m = new THREE.Matrix4();
      var ang = Math.atan2(ni.y, ni.x);
      var q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), ang);
      m.compose(new THREE.Vector3(pi.x + ni.x * (rIn + h * .12), pi.y + ni.y * (rIn + h * .12), 0), q, new THREE.Vector3(1, 1, 1));
      m.applyToBufferAttribute(b.attributes.position);
      var pa = b.attributes.position.array, na = b.attributes.normal.array;
      pos.set(pa, vbase * 3); nor.set(na, vbase * 3);
      var ind = b.index.array;
      for (j = 0; j < ind.length; j++) idx.push(ind[j] + vbase);
      vbase += b.attributes.position.count;
      b.dispose();
    });
    var g2 = new THREE.BufferGeometry();
    g2.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g2.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g2.setIndex(idx);
    return g2;
  }

  var labelBox = null;

  function addLayer(geo, mat, name, isRib) {
    var m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      color: mat.color, roughness: mat.roughness, metalness: mat.metalness, side: THREE.DoubleSide
    }));
    m.castShadow = !small; m.receiveShadow = !small;
    beltGroup.add(m);
    var l = { mesh: m, name: name, isRib: !!isRib, shift: 0 };
    layers.push(l);
    addLabel(l);
    return l;
  }

  /* ---------------- pulleys ---------------- */
  var steel = new THREE.MeshStandardMaterial({ color: 0x6d8b93, roughness: .40, metalness: .52, emissive: 0x08181c, emissiveIntensity: .5 });
  var dark = new THREE.MeshStandardMaterial({ color: 0x102830, roughness: .58, metalness: .30, emissive: 0x051114, emissiveIntensity: .7 });

  function pulley(x) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.CylinderGeometry(R - GAP * .30, R - GAP * .30, cur.w * MM * 1.4, small ? 40 : 64), steel);
    body.rotation.x = Math.PI / 2; body.castShadow = !small; body.receiveShadow = !small;
    g.add(body);
    [-1, 1].forEach(function (s) {
      var fl = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.06, R * 1.06, 0.025, small ? 40 : 64), dark);
      fl.rotation.x = Math.PI / 2; fl.position.z = s * (cur.w * MM * .62);
      g.add(fl);
    });
    var hub = new THREE.Mesh(new THREE.CylinderGeometry(R * .18, R * .18, cur.w * MM * 1.9, 28), dark);
    hub.rotation.x = Math.PI / 2;
    g.add(hub);
    g.position.x = x;
    return g;
  }
  var pulleys = [pulley(-D), pulley(D)];
  pulleys.forEach(function (p) { scene.add(p); });

  /* floor shadow */
  var floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.ShadowMaterial({ color: 0x000000, opacity: .34 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.0;
  floor.receiveShadow = !small;
  scene.add(floor);

  /* ---------------- camera / input ---------------- */
  var yaw = -.62, pitch = .38, dist = 9.4, distT = 9.4, userZoom = false;
  var dragging = false, lastX = 0, lastY = 0, vel = 0, lastAct = 0;
  var PUSH = .35, LERP = .06;
  var mxT = 0, myT = 0, mx = 0, my = 0;

  function place() {
    mx += (mxT - mx) * LERP;
    my += (myT - my) * LERP;
    dist += (distT - dist) * .12;
    var yy = yaw + mx;
    var pp = Math.max(-.55, Math.min(.75, pitch + my));
    var cp = Math.cos(pp), sp = Math.sin(pp);
    camera.position.set(Math.sin(yy) * dist * cp, sp * dist + .12, Math.cos(yy) * dist * cp);
    camera.lookAt(0, 0.02, 0);
  }

  function resize() {
    var r = host.getBoundingClientRect();
    var w = Math.max(80, Math.round(r.width)), h = Math.max(80, Math.round(r.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 560 ? 36 : 31;
    camera.updateProjectionMatrix();
    if (!userZoom) { distT = Math.max(7.2, Math.min(13, 9.6 / Math.min(1.35, Math.max(.55, w / h)))); }
  }

  /* pointer: drag rotate, wheel zoom, two-finger pinch zoom */
  var pointers = {};
  function pCount() { return Object.keys(pointers).length; }

  host.addEventListener('pointerdown', function (e) {
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    dragging = true; lastX = e.clientX; lastY = e.clientY; lastAct = Date.now();
    if (host.setPointerCapture) { try { host.setPointerCapture(e.pointerId); } catch (er) {} }
    host.classList.add('is-grabbing');
  });
  host.addEventListener('pointermove', function (e) {
    var r = host.getBoundingClientRect();
    if (pointers[e.pointerId]) {
      var prev = pointers[e.pointerId];
      if (pCount() === 2) {
        pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
        var ids = Object.keys(pointers);
        var a = pointers[ids[0]], b = pointers[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (host._pd) { distT = Math.max(4.8, Math.min(14, distT * (host._pd / d))); userZoom = true; }
        host._pd = d;
        return;
      }
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (!dragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY; lastAct = Date.now();
      yaw += dx * .010; vel = dx * .0016;
      pitch = Math.max(-.5, Math.min(.7, pitch + dy * .005));
      return;
    }
    if (dragging) return;
    if (!r.width) return;
    mxT = ((e.clientX - r.left) / r.width - .5) * 2 * PUSH;
    myT = ((e.clientY - r.top) / r.height - .5) * 2 * .13;
    lastAct = Date.now();
  }, { passive: true });
  function endDrag(e) {
    if (e && pointers[e.pointerId] !== undefined) delete pointers[e.pointerId];
    if (pCount() === 0) { dragging = false; host._pd = 0; host.classList.remove('is-grabbing'); }
    lastAct = Date.now();
  }
  host.addEventListener('pointerup', endDrag);
  host.addEventListener('pointercancel', endDrag);
  host.addEventListener('pointerleave', function (e) { if (dragging) endDrag(e); mxT = 0; myT = 0; });
  host.addEventListener('wheel', function (e) {
    e.preventDefault();
    distT = Math.max(4.8, Math.min(14, distT + e.deltaY * .0012)); userZoom = true;
    lastAct = Date.now();
  }, { passive: false });

  /* ---------------- labels ---------------- */
  function addLabel(layer) {
    var el = document.createElement('span');
    el.className = 'cm-lab-tag';
    el.textContent = layer.name;
    labelBox.appendChild(el);
    layer.el = el;
  }
  var _v = new THREE.Vector3();
  function updateLabels() {
    if (!labelBox) return;
    var w = host.clientWidth, h = host.clientHeight;
    var exploded = explode > .02;
    var hh = cur.h * 0.016, n = layers.length || 1;
    layers.forEach(function (l, i) {
      if (!l.el) return;
      if (!exploded) { l.el.style.opacity = '0'; return; }
      /* anchor: a sample on the right straight, on this layer's own surface */
      var idx = Math.round(P.length * (0.06 + 0.055 * i));
      var p = P[idx], nr = NR[idx];
      var rMid = R + GAP + hh * ((i + .5) / n);
      _v.set(p.x + nr.x * rMid, p.y + nr.y * rMid, 0).project(camera);
      l.el.style.opacity = String(Math.min(1, explode * 1.2));
      l.el.style.transform = 'translate(' + ((_v.x * .5 + .5) * w).toFixed(1) + 'px,' + ((-_v.y * .5 + .5) * h).toFixed(1) + 'px)';
      l.el.style.marginTop = (-11 + (i - (n - 1) / 2) * 19).toFixed(0) + 'px';
    });
  }

  /* ---------------- explode ---------------- */
  var explode = 0, explodeT = 0;
  var pristine = [];

  function snapPristine() {
    pristine = layers.map(function (l) { return l.mesh.geometry.attributes.position.array.slice(); });
  }
  /* radial separation: each layer slides outward from the belt mid-thickness */
  function applyExplodeClean() {
    var n = layers.length;
    layers.forEach(function (l, i) {
      var src = pristine[i];
      if (!src) return;
      var arr = l.mesh.geometry.attributes.position.array;
      arr.set(src);
      var d = explode * (i - (n - 1) / 2) * 0.085;
      if (d) {
        var cnt = l.mesh.geometry.attributes.position.count;
        for (var k = 0; k < cnt; k++) {
          var vx = arr[k * 3], vy = arr[k * 3 + 1];
          var len = Math.hypot(vx, vy) || 1;
          arr[k * 3] = vx + (vx / len) * d;
          arr[k * 3 + 1] = vy + (vy / len) * d;
        }
      }
      l.mesh.geometry.attributes.position.needsUpdate = true;
    });
    layers.forEach(function (l) { l.mesh.geometry.computeVertexNormals(); });
  }
  /* ---------------- panel wiring ---------------- */
  function boot() {
    labelBox = document.getElementById('cmLabLabels');
    buildBelt();
    snapPristine();

    var tabs = root ? root.querySelectorAll('.cm-lab-tabs button') : [];
    Array.prototype.forEach.call(tabs, function (b) {
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(tabs, function (o) { o.classList.remove('is-on'); o.setAttribute('aria-selected', 'false'); });
        b.classList.add('is-on'); b.setAttribute('aria-selected', 'true');
        cur = SEC[b.getAttribute('data-sec')] || SEC.spb;
        buildBelt();
        snapPristine();
        applyExplodeClean();
        updateSpec();
        updateLegend();
        lastAct = Date.now();
      });
    });

    var ex = root ? root.querySelector('.cm-lab-explode') : null;
    if (ex) {
      ex.addEventListener('click', function () {
        explodeT = explodeT > .5 ? 0 : 1;
        ex.classList.toggle('is-on', explodeT > .5);
        ex.setAttribute('aria-pressed', explodeT > .5 ? 'true' : 'false');
        lastAct = Date.now();
      });
    }
    var lg = root ? root.querySelectorAll('.cm-lab-legend li') : [];
    Array.prototype.forEach.call(lg, function (li, i) {
      li.addEventListener('mouseenter', function () { hi = i; });
      li.addEventListener('mouseleave', function () { hi = -1; });
    });
    updateSpec(); updateLegend();
  }

  var hi = -1;
  function updateSpec() {
    if (!root) return;
    var q = function (k) { return root.querySelector('[data-val="' + k + '"]'); };
    var t = q('w'); if (t) t.textContent = cur.w.toFixed(1) + ' mm';
    t = q('h'); if (t) t.textContent = cur.h.toFixed(1) + ' mm';
    t = q('a'); if (t) t.textContent = '40°';
    t = q('layers'); if (t) t.textContent = String(cur.layers.length);
  }
  function updateLegend() {
    if (!root) return;
    var ul = root.querySelector('.cm-lab-legend');
    if (!ul) return;
    ul.innerHTML = '';
    cur.layers.forEach(function (name, i) {
      var li = document.createElement('li');
      li.innerHTML = '<b>' + String(i + 1).padStart(2, '0') + '</b><span>' + name + '</span>';
      ul.appendChild(li);
    });
  }

  /* ---------------- loop ---------------- */
  var running = false, raf = 0, last = 0;
  function frame(t) {
    if (!running) return;
    var dt = last ? Math.min(.05, (t - last) / 1000) : .016;
    last = t;

    if (!dragging) {
      var idle = Date.now() - lastAct > 3000;
      if (!reduce && idle) yaw += (Math.PI * 2 / 15) * dt;  /* one turn / 15 s */
      yaw += vel; vel *= 0.95;
    }

    if (Math.abs(explodeT - explode) > 0.001) {
      explode += (explodeT - explode) * Math.min(1, dt * 9);
      applyExplodeClean();
    }

    place();
    /* legend hover lights the matching layer */
    for (var li = 0; li < layers.length; li++) {
      var mm = layers[li].mesh.material;
      var on = hi === li;
      if (mm.userData.lit !== on) {
        mm.userData.lit = on;
        mm.emissive.setHex(on ? 0x0E4E58 : 0x000000);
        mm.emissiveIntensity = on ? 0.9 : 0;
      }
    }
    renderer.render(scene, camera);
    updateLabels();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (running) return;
    running = true; last = 0; raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
    }, { threshold: .04 }).observe(cv);
  } else { start(); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { resize(); place(); renderer.render(scene, camera); }, 120);
  });

  if (THREE.ColorManagement && 'enabled' in THREE.ColorManagement) THREE.ColorManagement.enabled = true;
  boot();
  resize(); place();
  renderer.render(scene, camera);
})();
