/* CAUMERT — V-belt section on two pulleys, real 3D (three.js, local bundle).
   Drag to turn, releases back to a slow idle spin. Soft floor shadow,
   red shoulder stripe, no textures and no runtime network calls. */
(function () {
  var cv = document.getElementById('cmBelt');
  if (!cv || !window.THREE) return;

  var THREE = window.THREE;
  var host = cv.parentNode;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if (THREE.SRGBColorSpace && 'outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.62;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0xbfe6ee, 0x0a2228, 1.62));

  var key = new THREE.DirectionalLight(0xffffff, 3.1);
  key.position.set(3.2, 5.2, 3.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 22;
  key.shadow.camera.left = -4; key.shadow.camera.right = 4;
  key.shadow.camera.top = 4; key.shadow.camera.bottom = -4;
  scene.add(key);

  var rim = new THREE.DirectionalLight(0xcfeff7, 2.2);
  rim.position.set(-4.2, 2.4, -3.8);
  scene.add(rim);

  var fill = new THREE.PointLight(0x2b7f8f, 6, 12, 2);
  fill.position.set(0, -1.6, 2.2);
  scene.add(fill);

  /* ---------- belt geometry ---------- */
  var R = 0.62;
  var D = 1.08;
  var BW = 0.27;
  var BH = 0.30;
  var TAPER = 0.70;
  var GAP = 0.055;

  function beltCurve(rad) {
    var pts = [], i, a, t;
    var n = 150;
    var nArc = Math.round(n * 0.30), nStr = Math.round(n * 0.20);
    var rr = rad;
    for (i = 0; i < nStr; i++) {
      t = i / nStr;
      pts.push(new THREE.Vector3(-D + t * 2 * D, rr, 0));
    }
    for (i = 0; i <= nArc; i++) {
      a = -Math.PI / 2 + (i / nArc) * Math.PI;
      pts.push(new THREE.Vector3(D + rr * Math.cos(a), rr * Math.sin(a), 0));
    }
    for (i = 0; i < nStr; i++) {
      t = i / nStr;
      pts.push(new THREE.Vector3(D - t * 2 * D, -rr, 0));
    }
    for (i = 0; i <= nArc; i++) {
      a = Math.PI / 2 + (i / nArc) * Math.PI;
      pts.push(new THREE.Vector3(-D + rr * Math.cos(a), rr * Math.sin(a), 0));
    }
    return new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
  }

  function vShape(w, h, taper) {
    var s = new THREE.Shape();
    var half = w / 2, halfB = (w * taper) / 2, hh = h / 2;
    s.moveTo(-half, hh);
    s.lineTo(half, hh);
    s.lineTo(halfB, -hh);
    s.lineTo(-halfB, -hh);
    s.closePath();
    return s;
  }

  var curve = beltCurve(R + GAP + BH / 2);
  var beltGeo = new THREE.ExtrudeGeometry(vShape(BW, BH, TAPER), {
    steps: 260, extrudePath: curve, bevelEnabled: false, curveSegments: 1
  });
  beltGeo.computeVertexNormals();

  var belt = new THREE.Mesh(beltGeo, new THREE.MeshStandardMaterial({
    color: 0x2c6473, roughness: 0.56, metalness: 0.08, side: THREE.DoubleSide
  }));
  belt.castShadow = true;
  belt.receiveShadow = true;
  scene.add(belt);

  /* red shoulder stripe, riding the outer edge */
  var stripe = new THREE.Mesh(
    new THREE.TubeGeometry(beltCurve(R + GAP + BH + 0.004), 320, 0.017, 8, true),
    new THREE.MeshStandardMaterial({ color: 0xe61532, emissive: 0xb00a1f, emissiveIntensity: 0.92, roughness: 0.46 })
  );
  scene.add(stripe);

  /* ---------- pulleys ---------- */
  var steel = new THREE.MeshStandardMaterial({ color: 0x9cb2b8, roughness: 0.44, metalness: 0.40, emissive: 0x0d2228, emissiveIntensity: 0.68 });
  var dark = new THREE.MeshStandardMaterial({ color: 0x142e35, roughness: 0.6, metalness: 0.25, emissive: 0x071418, emissiveIntensity: 0.7 });

  function pulley(x) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.CylinderGeometry(R - GAP * 0.35, R - GAP * 0.35, BW * 1.02, 64), steel);
    body.rotation.x = Math.PI / 2;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    [-1, 1].forEach(function (s) {
      var fl = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.02, R * 1.02, 0.03, 64), dark);
      fl.rotation.x = Math.PI / 2;
      fl.position.z = s * (BW * 0.51);
      g.add(fl);
    });

    var hub = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.2, R * 0.2, BW * 1.25, 32), dark);
    hub.rotation.x = Math.PI / 2;
    g.add(hub);

    g.position.x = x;
    return g;
  }
  scene.add(pulley(-D));
  scene.add(pulley(D));

  /* ---------- floor shadow ---------- */
  var floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.32 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -(R + GAP + BH + 0.12);
  floor.receiveShadow = true;
  scene.add(floor);

  /* ---------- camera + drag ---------- */
  var yaw = -0.50, pitch = 0.26, dist = 7.0;
  var dragging = false, lastX = 0, lastY = 0, vel = 0, idleSpin = reduce ? 0 : 0.0021;

  /* spec: pointer push 0.35 rad, lerp 0.06, spin weakly coupled to page scroll */
  var PUSH = 0.35, LERP = 0.06;
  var mxT = 0, myT = 0, mx = 0, my = 0, spinT = 0, spin = 0;
  function scrollSync(){
    var vh = window.innerHeight || 800;
    spinT = Math.min(1.2, Math.max(0, (window.pageYOffset || 0) / vh)) * 0.85;
  }
  if (!reduce) window.addEventListener('scroll', scrollSync, { passive: true });
  scrollSync();

  function place() {
    var cp = Math.cos(pitch), sp = Math.sin(pitch);
    var yy = yaw + mx + spin;
    var pp = pitch + my;
    cp = Math.cos(pp); sp = Math.sin(pp);
    camera.position.set(Math.sin(yy) * dist * cp, sp * dist + 0.15, Math.cos(yy) * dist * cp);
    camera.lookAt(0, 0.02, 0);
  }

  function resize() {
    var r = host.getBoundingClientRect();
    var w = Math.max(80, Math.round(r.width)), h = Math.max(80, Math.round(r.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 420 ? 38 : 30;
    camera.updateProjectionMatrix();
  }

  var raf = 0, running = false;
  function frame() {
    if (!running) return;
    if (!dragging) { yaw += idleSpin + vel; vel *= 0.93; }
    mx += (mxT - mx) * LERP;
    my += (myT - my) * LERP;
    spin += (spinT - spin) * LERP;
    place();
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  function start() { if (running) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  host.addEventListener('pointerdown', function (e) {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    host.setPointerCapture && host.setPointerCapture(e.pointerId);
    host.classList.add('is-grabbing');
  });
  host.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    yaw += dx * 0.010; vel = dx * 0.0015;
    pitch = Math.max(-0.5, Math.min(0.7, pitch + dy * 0.005));
  });
  function endDrag(e) {
    dragging = false; host.classList.remove('is-grabbing');
    if (e) { try { host.releasePointerCapture(e.pointerId); } catch (err) { } }
  }
  host.addEventListener('pointerup', endDrag);
  host.addEventListener('pointercancel', endDrag);
  host.addEventListener('pointerleave', function () { if (dragging) endDrag(); });

  /* pointer pushes the section, it eases back — 0.35 rad, lerp handled per frame */
  host.addEventListener('pointermove', function (e) {
    if (dragging) return;
    var r = host.getBoundingClientRect();
    if (!r.width) return;
    mxT = ((e.clientX - r.left) / r.width - 0.5) * 2 * PUSH;
    myT = ((e.clientY - r.top) / r.height - 0.5) * 2 * 0.13;
  }, { passive: true });
  host.addEventListener('pointerleave', function () { mxT = 0; myT = 0; });
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
    }, { threshold: 0.04 }).observe(cv);
  } else { start(); }

  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { resize(); place(); renderer.render(scene, camera); }, 120);
  });

  resize(); place();
  renderer.render(scene, camera);
})();
