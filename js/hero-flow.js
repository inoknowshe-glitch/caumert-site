/* CAUMERT hero — WebGL toothed-section flow.
   A stack of belt cross-sections (trapezoid teeth) drifting sideways; the
   pointer pushes the field at 0.35 of the frame, easing at 0.06 per frame,
   and the drift speed is weakly coupled to scroll (0.85). */
(function () {
  var cv = document.getElementById('cm-hero-flow');
  if (!cv) return;
  var gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false });
  if (!gl) return;

  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    'precision highp float;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_mouse;',
    'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'void main(){',
    '  vec2 uv = gl_FragCoord.xy / u_res.xy;',
    '  float ar = u_res.x / max(1.0, u_res.y);',
    '  vec2 st = uv;',
    '  st += u_mouse * 0.35 * vec2(0.05, 0.04);',
    '  float t = u_time;',
    '  vec3 col = vec3(0.0);',
    '  float mask = 0.0;',
    '  float teeth = 6.0;',
    '  for (int i = 0; i < 7; i++) {',
    '    float fi = float(i);',
    '    float rowY = 0.80 - fi * 0.105;',
    '    float depth = fi / 6.0;',
    '    float x = (st.x * ar) * teeth - t * (0.55 - depth * 0.18) + fi * 0.42;',
    '    float f = fract(x);',
    '    float ty = (st.y - rowY) / 0.088 + 0.5;',
    '    float inside = step(0.0, ty) * step(ty, 1.0);',
    '    float halfW = mix(0.30, 0.42, clamp(1.0 - ty, 0.0, 1.0));',
    '    float body = smoothstep(halfW, halfW - 0.03, abs(f - 0.5)) * inside;',
    '    float root = step(0.0, ty) * step(ty, 0.18) * step(0.10, abs(f - 0.5));',
    '    float edge = smoothstep(0.035, 0.0, abs(ty - 1.0)) * inside * 0.9;',
    '    float flank = smoothstep(0.06, 0.0, abs(abs(f - 0.5) - halfW)) * inside * 0.55;',
    '    float lum = body * (0.45 + 0.55 * ty) + root * 0.22 + edge * 0.8 + flank * 0.5;',
    '    lum *= (1.0 - depth * 0.55);',
    '    vec3 c = mix(vec3(0.055, 0.34, 0.39), vec3(0.09, 0.55, 0.60), ty);',
    '    c = mix(c, vec3(0.86, 0.95, 0.96), edge * 0.5);',
    '    col += c * lum;',
    '    mask += lum;',
    '  }',
    '  vec2 mp = 0.5 + u_mouse * 0.35;',
    '  float wake = smoothstep(0.62, 0.05, distance(uv, mp));',
    '  col *= 0.94 + wake * 0.16;',
    '  float vig = 1.0 - 0.55 * length((uv - vec2(0.5, 0.55)) * vec2(0.85, 1.15));',
    '  col *= vig;',
    '  col += (hash(gl_FragCoord.xy + t) - 0.5) * 0.010;',
    '  gl_FragColor = vec4(col, clamp(mask * 1.25, 0.0, 0.96));',
    '}'
  ].join('\n');

  function sh(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }
  var prog = gl.createProgram();
  var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  var uRes = gl.getUniformLocation(prog, 'u_res');
  var uTime = gl.getUniformLocation(prog, 'u_time');
  var uMouse = gl.getUniformLocation(prog, 'u_mouse');

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  var scrollT = 0, t0 = performance.now();
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    var r = cv.getBoundingClientRect();
    cv.width = Math.max(1, Math.round(r.width * dpr));
    cv.height = Math.max(1, Math.round(r.height * dpr));
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(uRes, cv.width, cv.height);
  }
  window.addEventListener('resize', resize);
  resize();

  var host = cv.closest('.cm-hero-3d') || cv;
  host.addEventListener('pointermove', function (e) {
    var r = host.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    target.y = -((e.clientY - r.top) / r.height - 0.5) * 2;
  }, { passive: true });
  host.addEventListener('pointerleave', function () { target.x = target.y = 0; }, { passive: true });

  window.addEventListener('scroll', function () {
    scrollT = (window.scrollY || 0) / Math.max(1, window.innerHeight);
  }, { passive: true });

  var visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(cv);
  }

  function frame(now) {
    if (visible) {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      var t = reduced ? 0 : (now - t0) / 1000 + scrollT * 0.85;
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, cur.x, cur.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
