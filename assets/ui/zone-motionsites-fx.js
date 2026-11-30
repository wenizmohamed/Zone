/* ZONE Syndicate v188 - MotionSites WebGL Ambient Silk Shader & Kinetic Motion Runtime
 * Zero external dependencies | WebGL2 -> WebGL1 -> Pure CSS fallback | <0.5ms GPU budget
 * Harvested MotionSites patterns: Liquid Form, Globe, Dark Matter, Ember Glow, Aurora Silk,
 * Smooth Pointer Follow, Staggered List Entrance, Number Count-Up, Ripple Spread.
 */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined' || window.__zoneUnitTest) {
    return;
  }
  if (window.__zoneMotionSitesFxLoaded) {
    return;
  }
  window.__zoneMotionSitesFxLoaded = true;

  var VERSION = '188.0';
  var CANVAS_ID = 'zone-ms-ambient-bg';

  var CARD_SELECTOR = [
    '.zone-panel:not(.zone-city-map-shell)',
    '.zone-property-dossier',
    '.zone-crime-card',
    '.zone-crime-choice',
    '.zone-gym-station',
    '.zre-card',
    '.ztl-card',
    '.zone-quick-actions > button',
    '.zone-mission-row',
    '.zone-employment-row',
    '.zone-course-row',
    '.zone-inventory-row',
    '.zig-game-card'
  ].join(', ');

  var EXCLUDED_FX_SELECTOR = [
    '.zone-playing-card',
    '.zone-playing-card-stage',
    '.zone-property-art-panel',
    '#zone-city-map',
    '#zone-char-3d',
    'iframe'
  ].join(', ');

  var REVEAL_SELECTOR = [
    '.zone-page-heading',
    '#zone-main > section',
    '#zone-main > div > .zone-panel',
    '.zone-quick-actions > button',
    '.zone-crime-card',
    '.zone-crime-choice',
    '.zone-mission-row',
    '.zone-gym-station',
    '.zig-game-card',
    '.zone-property-dossier',
    '.zre-card',
    '.ztl-card'
  ].join(', ');

  var RIPPLE_SELECTOR = [
    '.zone-action-primary',
    '.wakr-cta',
    '.zone-quick-actions > button',
    '.zone-crime-choice',
    'nav.zone-mobile-tabbar > button',
    'button:not(:disabled)'
  ].join(', ');

  var NUMERIC_RE = /^([+-]?\$?)([\d,]+)(\s*)$/;

  /* =========================================================================
   * 1. Environment, Theme & Reduced-Motion Predicates
   * ========================================================================= */
  var reducedMotionMq = null;
  var finePointerMq = null;
  try {
    if (typeof window.matchMedia === 'function') {
      reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
      finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    }
  } catch (_) {}

  function isReducedMotion() {
    if (reducedMotionMq && reducedMotionMq.matches) return true;
    var root = document.documentElement;
    if (root) {
      var attr = root.getAttribute('data-zone-reduced-motion');
      if (attr === '1' || attr === 'true') return true;
    }
    return false;
  }

  function isLightTheme() {
    var root = document.documentElement;
    return Boolean(root && root.getAttribute('data-theme') === 'light');
  }

  function isLowMemoryDevice() {
    try {
      return typeof navigator !== 'undefined' && typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
    } catch (_) {
      return false;
    }
  }

  function isFinePointerDesktop() {
    return Boolean(finePointerMq && finePointerMq.matches && window.innerWidth > 768);
  }

  function getFpsCap() {
    return window.innerWidth <= 768 ? 24 : 45;
  }

  /* =========================================================================
   * 2. WebGL2 / WebGL1 Obsidian Silk & Molten Brass/Crimson Shader Backdrop
   * ========================================================================= */
  var canvas = null;
  var gl = null;
  var program = null;
  var vertexBuffer = null;
  var uniforms = null;
  var webglMode = 'css-fallback';
  var running = false;
  var manualPaused = false;
  var rafId = 0;
  var lastFrameTs = 0;
  var startTs = 0;
  var currentFpsCap = getFpsCap();
  var lastScreen = '';
  var counterAnimations = 0;

  var mouseTargetX = 0.5;
  var mouseTargetY = 0.5;
  var mouseSmoothX = 0.5;
  var mouseSmoothY = 0.5;
  var themeSmooth = isLightTheme() ? 1.0 : 0.0;

  var VERT_SRC = [
    'attribute vec2 a_pos;',
    'varying vec2 v_uv;',
    'void main() {',
    '  v_uv = a_pos * 0.5 + 0.5;',
    '  gl_Position = vec4(a_pos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAG_SRC = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'varying vec2 v_uv;',
    'uniform float u_time;',
    'uniform vec2 u_res;',
    'uniform vec2 u_mouse;',
    'uniform float u_theme;',
    '',
    'float hash21(vec2 p) {',
    '  p = fract(p * vec2(123.34, 456.21));',
    '  p += dot(p, p + 45.32);',
    '  return fract(p.x * p.y);',
    '}',
    '',
    'float vnoise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  float a = hash21(i);',
    '  float b = hash21(i + vec2(1.0, 0.0));',
    '  float c = hash21(i + vec2(0.0, 1.0));',
    '  float d = hash21(i + vec2(1.0, 1.0));',
    '  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);',
    '}',
    '',
    'float fbm(vec2 p) {',
    '  float v = 0.0;',
    '  float a = 0.52;',
    '  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);',
    '  for (int i = 0; i < 3; i++) {',
    '    v += a * vnoise(p);',
    '    p = rot * p * 2.04 + vec2(1.7, 3.1);',
    '    a *= 0.50;',
    '  }',
    '  return v;',
    '}',
    '',
    'void main() {',
    '  vec2 uv = v_uv;',
    '  float aspect = u_res.x / max(u_res.y, 1.0);',
    '  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.95;',
    '  p += (u_mouse - 0.5) * 0.16;',
    '',
    '  float t = u_time * 0.14;',
    '  vec2 q = vec2(',
    '    fbm(p + vec2(t * 1.25, -t * 0.65)),',
    '    fbm(p + vec2(5.2, 1.3) + vec2(-t * 0.95, t * 0.80))',
    '  );',
    '  vec2 r = vec2(',
    '    fbm(p + 2.35 * q + vec2(1.7, 9.2) + vec2(t * 0.78, t * 0.42)),',
    '    fbm(p + 2.35 * q + vec2(8.3, 2.8) + vec2(-t * 0.64, t * 0.55))',
    '  );',
    '  float f = fbm(p + 2.10 * r);',
    '  float silkWave = smoothstep(0.18, 0.88, f);',
    '  float ridge = smoothstep(0.54, 0.92, f) * (0.65 + 0.35 * sin(r.x * 5.2 + t * 1.6));',
    '  float emberField = smoothstep(0.46, 0.90, length(q)) * smoothstep(0.10, 0.95, uv.x * 0.65 + (1.0 - uv.y) * 0.55);',
    '',
    '  /* Dark Obsidian Luxury Noir Palette (MotionSites Aurora Silk + Ember Glow) */',
    '  vec3 cVoid = vec3(0.028, 0.032, 0.052);',
    '  vec3 cSilk = vec3(0.105, 0.128, 0.205);',
    '  vec3 cIndigo = vec3(0.165, 0.140, 0.265);',
    '  vec3 cBrass = vec3(0.925, 0.725, 0.365);',
    '  vec3 cCrimson = vec3(0.845, 0.205, 0.275);',
    '',
    '  vec3 darkCol = mix(cVoid, cSilk, silkWave * 0.92);',
    '  darkCol = mix(darkCol, cIndigo, smoothstep(0.30, 0.85, r.y) * 0.38);',
    '  darkCol += cBrass * (0.34 * ridge);',
    '  darkCol += cCrimson * (0.26 * emberField);',
    '  /* Diagonal cinema caustic sweep (top-right brass -> bottom-left crimson) */',
    '  float caustic = smoothstep(0.42, 0.92, sin(p.x * 1.45 - p.y * 1.15 + f * 3.8 + t * 1.1) * 0.5 + 0.5);',
    '  darkCol += mix(cCrimson, cBrass, uv.x) * (0.14 * caustic * silkWave);',
    '',
    '  /* Soft damped pointer ambient lantern */',
    '  vec2 mDiff = (uv - u_mouse) * vec2(aspect, 1.0);',
    '  float lantern = exp(-dot(mDiff, mDiff) * 4.8);',
    '  darkCol += cBrass * (0.135 * lantern);',
    '',
    '  /* Architectural edge vignette */',
    '  float vig = smoothstep(1.42, 0.22, length(uv - 0.5));',
    '  darkCol *= (0.76 + 0.24 * vig);',
    '',
    '  /* Light Mode: Warm Architectural Silk Mist */',
    '  vec3 lBase = vec3(0.953, 0.957, 0.969);',
    '  vec3 lSilk = vec3(0.915, 0.920, 0.938);',
    '  vec3 lWarm = vec3(0.918, 0.865, 0.775);',
    '  vec3 lightCol = mix(lBase, lSilk, silkWave * 0.55);',
    '  lightCol = mix(lightCol, lWarm, ridge * 0.18 + lantern * 0.06);',
    '',
    '  vec3 col = mix(darkCol, lightCol, clamp(u_theme, 0.0, 1.0));',
    '',
    '  /* Subtle analog film dither to eliminate 8-bit gradient banding */',
    '  float grain = (hash21(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.013;',
    '  col += grain;',
    '',
    '  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);',
    '}'
  ].join('\n');

  function applyCssFallbackStyle(el) {
    if (!el) return;
    el.setAttribute('data-ms-fallback', 'css');
    if (document.documentElement) {
      document.documentElement.setAttribute('data-ms-shader-fallback', 'css');
    }
    if (isLightTheme()) {
      el.style.background =
        'radial-gradient(ellipse 80% 55% at 25% 15%, rgba(212,175,105,0.12) 0%, transparent 62%), ' +
        'radial-gradient(ellipse 65% 50% at 82% 85%, rgba(160,170,195,0.14) 0%, transparent 60%), ' +
        '#f3f4f7';
    } else {
      el.style.background =
        'radial-gradient(ellipse 85% 55% at 22% 14%, rgba(224,179,94,0.14) 0%, transparent 60%), ' +
        'radial-gradient(ellipse 65% 55% at 84% 86%, rgba(196,46,58,0.12) 0%, transparent 62%), ' +
        'linear-gradient(155deg, #07080c 0%, #0d1019 52%, #07080c 100%)';
    }
  }

  function ensureCanvasMounted() {
    var existing = document.getElementById(CANVAS_ID);
    if (existing && existing.tagName && existing.tagName.toLowerCase() === 'canvas') {
      canvas = existing;
    } else {
      canvas = document.createElement('canvas');
      canvas.id = CANVAS_ID;
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.position = 'fixed';
      canvas.style.top = '0';
      canvas.style.left = '0';
      canvas.style.right = '0';
      canvas.style.bottom = '0';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.zIndex = '0';
      canvas.style.pointerEvents = 'none';
      canvas.style.display = 'block';
      if (document.body) {
        if (typeof document.body.prepend === 'function') {
          document.body.prepend(canvas);
        } else if (document.body.firstChild) {
          document.body.insertBefore(canvas, document.body.firstChild);
        } else {
          document.body.appendChild(canvas);
        }
      }
    }
    return canvas;
  }

  function compileShader(ctx, type, source) {
    var shader = ctx.createShader(type);
    if (!shader) return null;
    ctx.shaderSource(shader, source);
    ctx.compileShader(shader);
    if (!ctx.getShaderParameter(shader, ctx.COMPILE_STATUS)) {
      try { ctx.deleteShader(shader); } catch (_) {}
      return null;
    }
    return shader;
  }

  function sizeCanvas() {
    if (!canvas) return;
    var vw = Math.max(1, window.innerWidth || 1280);
    var vh = Math.max(1, window.innerHeight || 720);
    var dpr = Math.min(window.devicePixelRatio || 1, 1.0);
    var scale = vw <= 768 ? 0.35 : 0.5;
    var targetW = Math.round(vw * dpr * scale);
    var targetH = Math.round(vh * dpr * scale);
    targetW = Math.max(160, Math.min(640, targetW));
    targetH = Math.max(90, Math.min(360, targetH));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    if (gl) {
      try {
        gl.viewport(0, 0, canvas.width, canvas.height);
      } catch (_) {}
    }
    currentFpsCap = getFpsCap();
  }

  function initWebGL() {
    if (!canvas) return false;
    gl = null;
    program = null;
    vertexBuffer = null;
    uniforms = null;
    webglMode = 'css-fallback';

    var opts = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
      failIfMajorPerformanceCaveat: false
    };

    try {
      var ctx2 = canvas.getContext('webgl2', opts);
      if (ctx2) {
        gl = ctx2;
        webglMode = 'webgl2';
      }
    } catch (_) {}

    if (!gl) {
      try {
        var ctx1 = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
        if (ctx1) {
          gl = ctx1;
          webglMode = 'webgl1';
        }
      } catch (_) {}
    }

    if (!gl) {
      applyCssFallbackStyle(canvas);
      return false;
    }

    try {
      var vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      var fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) {
        if (vs) gl.deleteShader(vs);
        if (fs) gl.deleteShader(fs);
        gl = null;
        webglMode = 'css-fallback';
        applyCssFallbackStyle(canvas);
        return false;
      }

      var prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        gl = null;
        webglMode = 'css-fallback';
        applyCssFallbackStyle(canvas);
        return false;
      }

      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

      var posLoc = gl.getAttribLocation(prog, 'a_pos');
      if (posLoc < 0) {
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
        gl = null;
        webglMode = 'css-fallback';
        applyCssFallbackStyle(canvas);
        return false;
      }

      gl.useProgram(prog);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      program = prog;
      vertexBuffer = buf;
      uniforms = {
        time: gl.getUniformLocation(prog, 'u_time'),
        res: gl.getUniformLocation(prog, 'u_res'),
        mouse: gl.getUniformLocation(prog, 'u_mouse'),
        theme: gl.getUniformLocation(prog, 'u_theme')
      };

      canvas.removeAttribute('data-ms-fallback');
      canvas.style.background = 'transparent';
      if (document.documentElement) {
        document.documentElement.removeAttribute('data-ms-shader-fallback');
      }
      sizeCanvas();
      return true;
    } catch (_) {
      gl = null;
      program = null;
      webglMode = 'css-fallback';
      applyCssFallbackStyle(canvas);
      return false;
    }
  }

  function renderOneFrame(nowTs) {
    if (!gl || !program || !uniforms || !canvas) return;
    try {
      if (typeof gl.isContextLost === 'function' && gl.isContextLost()) {
        stopLoop();
        return;
      }
      if (!startTs) startTs = nowTs;
      var elapsed = (nowTs - startTs) * 0.001;

      mouseSmoothX += (mouseTargetX - mouseSmoothX) * 0.06;
      mouseSmoothY += (mouseTargetY - mouseSmoothY) * 0.06;
      var targetTheme = isLightTheme() ? 1.0 : 0.0;
      themeSmooth += (targetTheme - themeSmooth) * 0.15;
      if (Math.abs(targetTheme - themeSmooth) < 0.01) themeSmooth = targetTheme;

      gl.useProgram(program);
      gl.uniform1f(uniforms.time, elapsed);
      gl.uniform2f(uniforms.res, canvas.width, canvas.height);
      gl.uniform2f(uniforms.mouse, mouseSmoothX, mouseSmoothY);
      gl.uniform1f(uniforms.theme, themeSmooth);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } catch (_) {
      stopLoop();
      webglMode = 'css-fallback';
      applyCssFallbackStyle(canvas);
    }
  }

  function shouldAnimate() {
    if (manualPaused) return false;
    if (!gl || !program) return false;
    if (document.hidden || document.visibilityState === 'hidden') return false;
    if (isReducedMotion()) return false;
    if (isLightTheme()) return false;
    if (isLowMemoryDevice()) return false;
    return true;
  }

  function loopTick(nowTs) {
    rafId = 0;
    if (!shouldAnimate()) {
      running = false;
      return;
    }
    var minInterval = 1000 / Math.max(12, currentFpsCap);
    if (!lastFrameTs || nowTs - lastFrameTs >= minInterval) {
      lastFrameTs = nowTs;
      renderOneFrame(nowTs);
    }
    rafId = window.requestAnimationFrame(loopTick);
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    running = false;
  }

  function syncShaderPlayback(forceStaticRender) {
    if (!canvas) return;
    if (webglMode === 'css-fallback' || !gl) {
      applyCssFallbackStyle(canvas);
      stopLoop();
      return;
    }
    if (shouldAnimate()) {
      if (!running) {
        running = true;
        lastFrameTs = 0;
        rafId = window.requestAnimationFrame(loopTick);
      }
    } else {
      stopLoop();
      if (forceStaticRender || isReducedMotion() || isLightTheme() || isLowMemoryDevice()) {
        themeSmooth = isLightTheme() ? 1.0 : 0.0;
        renderOneFrame(startTs || (typeof performance !== 'undefined' ? performance.now() : Date.now()));
      }
    }
  }

  function pauseEngine() {
    manualPaused = true;
    stopLoop();
  }

  function resumeEngine() {
    manualPaused = false;
    syncShaderPlayback(true);
  }

  /* =========================================================================
   * 3. Delegated Pointer Spotlight & Subtle Desktop 3D Micro-Tilt
   * ========================================================================= */
  var activeCard = null;
  var activeTouchResetTimer = 0;
  var ptrPending = false;
  var ptrX = 0;
  var ptrY = 0;
  var ptrType = 'mouse';
  var ptrTarget = null;

  function isExcludedElement(el) {
    if (!el || typeof el.closest !== 'function') return true;
    return Boolean(el.closest(EXCLUDED_FX_SELECTOR));
  }

  function clearCardSpotlight(card) {
    if (!card || !card.style) return;
    card.style.setProperty('--ms-spot-a', '0');
    card.style.setProperty('--ms-rx', '0deg');
    card.style.setProperty('--ms-ry', '0deg');
  }

  function updateSpotlightFrame() {
    ptrPending = false;

    var vw = Math.max(1, window.innerWidth || 1280);
    var vh = Math.max(1, window.innerHeight || 720);
    mouseTargetX = Math.max(0, Math.min(1, ptrX / vw));
    mouseTargetY = Math.max(0, Math.min(1, 1.0 - ptrY / vh));

    if (isReducedMotion()) {
      if (activeCard) {
        clearCardSpotlight(activeCard);
        activeCard = null;
      }
      return;
    }

    var targetEl = ptrTarget && ptrTarget.nodeType === 1 ? ptrTarget : null;
    var card = null;
    if (targetEl && !isExcludedElement(targetEl) && typeof targetEl.closest === 'function') {
      card = targetEl.closest(CARD_SELECTOR);
      if (card && isExcludedElement(card)) card = null;
    }

    if (activeCard && activeCard !== card) {
      clearCardSpotlight(activeCard);
      activeCard = null;
    }

    if (!card) return;

    var rect = card.getBoundingClientRect();
    if (!rect || rect.width < 8 || rect.height < 8) return;

    var localX = ptrX - rect.left;
    var localY = ptrY - rect.top;
    if (card.getAttribute('data-ms-card') !== '1') {
      card.setAttribute('data-ms-card', '1');
    }
    card.style.setProperty('--ms-mx', localX.toFixed(1) + 'px');
    card.style.setProperty('--ms-my', localY.toFixed(1) + 'px');
    card.style.setProperty('--ms-spot-a', '1');

    if (
      ptrType === 'mouse' &&
      isFinePointerDesktop() &&
      rect.width < 520 &&
      rect.height < 480
    ) {
      var nx = localX / rect.width;
      var ny = localY / rect.height;
      var rx = ((0.5 - ny) * 5.0).toFixed(2);
      var ry = ((nx - 0.5) * 5.0).toFixed(2);
      card.style.setProperty('--ms-rx', rx + 'deg');
      card.style.setProperty('--ms-ry', ry + 'deg');
    } else {
      card.style.setProperty('--ms-rx', '0deg');
      card.style.setProperty('--ms-ry', '0deg');
    }

    activeCard = card;
  }

  function handlePointerMove(e) {
    if (!e) return;
    ptrX = e.clientX;
    ptrY = e.clientY;
    ptrType = e.pointerType || 'mouse';
    ptrTarget = e.target;
    if (!ptrPending) {
      ptrPending = true;
      window.requestAnimationFrame(updateSpotlightFrame);
    }
  }

  function handlePointerLeaveWindow() {
    if (activeCard) {
      clearCardSpotlight(activeCard);
      activeCard = null;
    }
    mouseTargetX = 0.5;
    mouseTargetY = 0.5;
  }

  /* =========================================================================
   * 4. Tactile Magnetic Sheen Press Ripples (CTAs & Touch Feedback)
   * ========================================================================= */
  var activeRipples = 0;
  var MAX_RIPPLES = 4;

  function spawnRipple(btn, clientX, clientY) {
    if (isReducedMotion() || activeRipples >= MAX_RIPPLES) return;
    if (!btn || isExcludedElement(btn)) return;
    if (btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;
    if (btn.classList && (btn.classList.contains('zone-gym-station-icon') || btn.classList.contains('zone-playing-card'))) {
      return;
    }

    var rect = btn.getBoundingClientRect();
    if (!rect || rect.width < 12 || rect.height < 12) return;

    var cs = null;
    try { cs = window.getComputedStyle(btn); } catch (_) {}

    var changedPosition = false;
    var changedOverflow = false;
    var prevPosition = btn.style.position;
    var prevOverflow = btn.style.overflow;

    if (cs && cs.position === 'static') {
      btn.style.position = 'relative';
      changedPosition = true;
    }
    if (cs && cs.overflow !== 'hidden' && !btn.querySelector('.zone-badge, [data-badge]')) {
      btn.style.overflow = 'hidden';
      changedOverflow = true;
    }

    var wave = document.createElement('span');
    wave.className = 'ms-ripple-wave';
    wave.setAttribute('aria-hidden', 'true');

    var size = Math.max(rect.width, rect.height) * 0.46;
    size = Math.max(24, Math.min(180, size));
    var x = clientX - rect.left;
    var y = clientY - rect.top;

    wave.style.left = x.toFixed(1) + 'px';
    wave.style.top = y.toFixed(1) + 'px';
    wave.style.width = size.toFixed(1) + 'px';
    wave.style.height = size.toFixed(1) + 'px';

    activeRipples++;
    btn.appendChild(wave);

    window.setTimeout(function () {
      try {
        if (wave.parentNode) wave.parentNode.removeChild(wave);
      } catch (_) {}
      if (changedPosition && btn.style.position === 'relative') {
        btn.style.position = prevPosition;
      }
      if (changedOverflow && btn.style.overflow === 'hidden') {
        btn.style.overflow = prevOverflow;
      }
      activeRipples = Math.max(0, activeRipples - 1);
    }, 550);
  }

  function handlePointerDown(e) {
    if (!e || !e.target || typeof e.target.closest !== 'function') return;

    /* Touch spotlight flash */
    if (e.pointerType === 'touch') {
      ptrX = e.clientX;
      ptrY = e.clientY;
      ptrType = 'touch';
      ptrTarget = e.target;
      updateSpotlightFrame();
      if (activeTouchResetTimer) window.clearTimeout(activeTouchResetTimer);
      var touchedCard = activeCard;
      activeTouchResetTimer = window.setTimeout(function () {
        if (touchedCard) clearCardSpotlight(touchedCard);
        if (activeCard === touchedCard) activeCard = null;
      }, 380);
    }

    /* Magnetic sheen ripple on CTA / interactive buttons inside #dc-root */
    var root = document.getElementById('dc-root');
    if (root && !root.contains(e.target)) return;
    var btn = e.target.closest(RIPPLE_SELECTOR);
    if (btn) {
      spawnRipple(btn, e.clientX, e.clientY);
    }
  }

  /* =========================================================================
   * 5. Live #dc-root DOM Resolution & Staggered Screen-Switch Reveal
   * ========================================================================= */
  var screenObserver = null;
  var observedMain = null;
  var dcRootObserver = null;
  var revealRaf = 0;

  function isTemplateNode(el) {
    if (!el) return true;
    if (typeof el.closest === 'function' && el.closest('x-dc')) return true;
    return false;
  }

  function getLiveById(id) {
    if (typeof document.querySelector === 'function') {
      var scoped = document.querySelector('#dc-root #' + id);
      if (scoped && !isTemplateNode(scoped)) return scoped;
    }
    if (typeof document.querySelectorAll === 'function') {
      var all = document.querySelectorAll('#' + id);
      for (var i = 0; i < all.length; i++) {
        if (!isTemplateNode(all[i])) return all[i];
      }
    }
    var fallback = typeof document.getElementById === 'function' ? document.getElementById(id) : null;
    if (fallback && !isTemplateNode(fallback)) return fallback;
    return null;
  }

  function getLiveMain() {
    var main = getLiveById('zone-main');
    if (!main) return null;
    var scr = main.getAttribute('data-zone-screen') || '';
    if (scr.indexOf('{{') >= 0) return null;
    return main;
  }

  function triggerScreenReveal() {
    attachScreenObserver();
    var main = getLiveMain();
    if (!main) return;
    var current = main.getAttribute('data-zone-screen') || '';
    if (current && current.indexOf('{{') < 0) {
      lastScreen = current;
    }
    if (isReducedMotion() || document.hidden) return;

    var candidates = main.querySelectorAll(REVEAL_SELECTOR);
    if (!candidates || !candidates.length) return;

    var targets = [];
    for (var i = 0; i < candidates.length && targets.length < 10; i++) {
      var el = candidates[i];
      if (!el || isExcludedElement(el)) continue;
      if (el.offsetParent === null) continue;
      targets.push(el);
    }
    if (!targets.length) return;

    for (var j = 0; j < targets.length; j++) {
      targets[j].classList.remove('ms-reveal-in');
      targets[j].style.setProperty('--ms-stagger', (j * 42) + 'ms');
    }

    if (revealRaf) window.cancelAnimationFrame(revealRaf);
    revealRaf = window.requestAnimationFrame(function () {
      revealRaf = 0;
      for (var k = 0; k < targets.length; k++) {
        (function (node, delayMs) {
          node.classList.add('ms-reveal-in');
          window.setTimeout(function () {
            node.classList.remove('ms-reveal-in');
            node.style.removeProperty('--ms-stagger');
          }, 680 + delayMs);
        })(targets[k], k * 42);
      }
    });
  }

  function attachScreenObserver() {
    var main = getLiveMain();
    if (!main) return false;

    if (observedMain === main && main.isConnected && main.__msScreenObserved) {
      var liveScr = main.getAttribute('data-zone-screen') || '';
      if (liveScr && liveScr.indexOf('{{') < 0 && liveScr !== lastScreen) {
        lastScreen = liveScr;
      }
      return true;
    }

    if (screenObserver) {
      try { screenObserver.disconnect(); } catch (_) {}
      screenObserver = null;
    }

    observedMain = main;
    main.__msScreenObserved = true;
    var initialScreen = main.getAttribute('data-zone-screen') || '';
    if (initialScreen && initialScreen.indexOf('{{') < 0) {
      lastScreen = initialScreen;
    }

    if (typeof MutationObserver === 'function') {
      screenObserver = new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          if (records[i].attributeName === 'data-zone-screen') {
            var next = main.getAttribute('data-zone-screen') || '';
            if (next && next.indexOf('{{') < 0 && next !== lastScreen) {
              triggerScreenReveal();
              scheduleCounterScan();
            }
            break;
          }
        }
      });
      screenObserver.observe(main, { attributes: true, attributeFilter: ['data-zone-screen'] });
    }
    return true;
  }

  function attachDcRootObserver() {
    if (dcRootObserver || typeof MutationObserver !== 'function') return;
    var dcRoot = document.getElementById('dc-root');
    if (!dcRoot || isTemplateNode(dcRoot)) return;
    dcRootObserver = new MutationObserver(function () {
      if (!observedMain || !observedMain.isConnected) {
        if (attachScreenObserver()) {
          attachCounterObservers();
        }
      }
    });
    dcRootObserver.observe(dcRoot, { childList: true });
  }

  /* =========================================================================
   * 6. Rolling Numeric Counter Micro-Animation (#zone-cash & Resource HUD)
   * ========================================================================= */
  var counterScanTimer = 0;
  var observedHudRoots = new WeakSet();

  function parseNumericText(raw) {
    if (!raw || typeof raw !== 'string') return null;
    var trimmed = raw.trim();
    if (!trimmed || trimmed.indexOf('/') >= 0 || trimmed.indexOf(':') >= 0) return null;
    var m = NUMERIC_RE.exec(trimmed);
    if (!m) return null;
    var num = Number(m[2].replace(/,/g, ''));
    if (!isFinite(num)) return null;
    return {
      raw: raw,
      prefix: m[1] || '',
      value: num,
      suffix: m[3] || ''
    };
  }

  function animateCounterElement(el, fromVal, parsed) {
    if (el.__msCounterRaf) {
      window.cancelAnimationFrame(el.__msCounterRaf);
      el.__msCounterRaf = 0;
    }
    if (isReducedMotion() || document.hidden || fromVal === parsed.value) {
      el.__msPrevNum = parsed.value;
      el.__msExpectedText = parsed.raw;
      return;
    }

    var duration = 460;
    var t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    var targetText = parsed.raw;
    var delta = parsed.value - fromVal;
    counterAnimations++;

    function step(now) {
      if (!el.isConnected) {
        el.__msCounterRaf = 0;
        return;
      }
      /* Abort gracefully if React re-rendered fresh content mid-tween */
      if (el.__msExpectedText && el.textContent !== el.__msExpectedText) {
        el.__msCounterRaf = 0;
        var fresh = parseNumericText(el.textContent);
        if (fresh) {
          el.__msPrevNum = fresh.value;
          el.__msExpectedText = fresh.raw;
        }
        return;
      }

      var p = Math.min(1, (now - t0) / duration);
      if (p >= 1) {
        el.__msCounterRaf = 0;
        el.__msPrevNum = parsed.value;
        el.__msExpectedText = targetText;
        el.textContent = targetText;
        return;
      }
      var eased = 1 - Math.pow(2, -10 * p);
      var current = Math.round(fromVal + delta * eased);
      var formatted = parsed.prefix + current.toLocaleString('en-US') + parsed.suffix;
      el.__msExpectedText = formatted;
      el.textContent = formatted;
      el.__msCounterRaf = window.requestAnimationFrame(step);
    }

    el.__msExpectedText = el.textContent;
    el.__msCounterRaf = window.requestAnimationFrame(step);
  }

  function inspectCounterNode(el) {
    if (!el || !el.isConnected || isTemplateNode(el)) return;
    /* Only animate leaf text elements so child <bdi>/<span> structure is never clobbered */
    if (el.children && el.children.length > 0) {
      var bdi = el.querySelector('bdi');
      if (bdi && bdi.children.length === 0) {
        el = bdi;
      } else {
        return;
      }
    }
    var txt = el.textContent || '';
    if (el.__msExpectedText && txt === el.__msExpectedText) return;

    var parsed = parseNumericText(txt);
    if (!parsed) return;

    if (typeof el.__msPrevNum !== 'number') {
      el.__msPrevNum = parsed.value;
      el.__msExpectedText = parsed.raw;
      return;
    }

    if (el.__msPrevNum !== parsed.value) {
      var prev = el.__msPrevNum;
      el.__msPrevNum = parsed.value;
      animateCounterElement(el, prev, parsed);
    }
  }

  function scanCounters() {
    counterScanTimer = 0;
    if (!observedMain || !observedMain.isConnected) {
      attachScreenObserver();
    }
    var cash = getLiveById('zone-cash');
    if (cash) inspectCounterNode(cash);

    var hudNodes = document.querySelectorAll(
      '#dc-root #zone-topbar-hud .zaaa-hud-pill bdi, #dc-root #zone-topbar-hud [data-zfig="1"], #dc-root #zone-torn-hud-strip [data-zfig="1"]'
    );
    for (var i = 0; i < hudNodes.length; i++) {
      inspectCounterNode(hudNodes[i]);
    }
  }

  function scheduleCounterScan() {
    if (counterScanTimer) return;
    counterScanTimer = window.setTimeout(scanCounters, 180);
  }

  function attachCounterObservers() {
    if (typeof MutationObserver !== 'function') return false;
    var roots = [
      getLiveById('zone-cash'),
      getLiveById('zone-topbar-hud'),
      getLiveById('zone-torn-hud-strip')
    ];
    var attachedAny = false;
    for (var i = 0; i < roots.length; i++) {
      var node = roots[i];
      if (!node) continue;
      attachedAny = true;
      if (observedHudRoots.has(node)) continue;
      observedHudRoots.add(node);
      var mo = new MutationObserver(scheduleCounterScan);
      mo.observe(node, { characterData: true, childList: true, subtree: true });
    }
    if (attachedAny) scanCounters();
    return Boolean(roots[0]);
  }

  /* =========================================================================
   * 7. Global Theme / Reduced-Motion / Lifecycle Wiring
   * ========================================================================= */
  var resizeTimer = 0;
  function handleResize() {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      resizeTimer = 0;
      sizeCanvas();
      syncShaderPlayback(true);
    }, 120);
  }

  function wireGlobalObservers() {
    document.addEventListener('visibilitychange', function () {
      syncShaderPlayback(false);
    });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', function () {
      if (!observedMain || !observedMain.isConnected) {
        attachScreenObserver();
        attachCounterObservers();
      }
      scheduleCounterScan();
    }, { passive: true });
    window.addEventListener('blur', handlePointerLeaveWindow, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeaveWindow, { passive: true });
    window.addEventListener('zone:screen-change', function () {
      triggerScreenReveal();
      scheduleCounterScan();
    }, { passive: true });

    if (reducedMotionMq) {
      var onMotionChange = function () {
        if (isReducedMotion() && activeCard) {
          clearCardSpotlight(activeCard);
          activeCard = null;
        }
        syncShaderPlayback(true);
      };
      if (typeof reducedMotionMq.addEventListener === 'function') {
        reducedMotionMq.addEventListener('change', onMotionChange);
      } else if (typeof reducedMotionMq.addListener === 'function') {
        reducedMotionMq.addListener(onMotionChange);
      }
    }

    if (typeof MutationObserver === 'function' && document.documentElement) {
      var htmlObserver = new MutationObserver(function () {
        syncShaderPlayback(true);
      });
      htmlObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme', 'data-zone-reduced-motion']
      });
    }

    if (canvas) {
      canvas.addEventListener('webglcontextlost', function (e) {
        if (e && typeof e.preventDefault === 'function') e.preventDefault();
        stopLoop();
        webglMode = 'css-fallback';
        applyCssFallbackStyle(canvas);
      }, false);
      canvas.addEventListener('webglcontextrestored', function () {
        if (initWebGL()) {
          syncShaderPlayback(true);
        }
      }, false);
    }
  }

  /* =========================================================================
   * 8. Public Diagnostics & Control API
   * ========================================================================= */
  var api = {
    version: VERSION,
    pause: pauseEngine,
    resume: resumeEngine,
    triggerReveal: triggerScreenReveal,
    getDiagnostics: function () {
      if (!observedMain || !observedMain.isConnected) {
        attachScreenObserver();
      }
      return {
        version: VERSION,
        webglMode: webglMode,
        isWebGL: webglMode !== 'css-fallback',
        running: running,
        fpsCap: currentFpsCap,
        reducedMotion: isReducedMotion(),
        lightTheme: isLightTheme(),
        canvasMounted: Boolean(document.getElementById(CANVAS_ID)),
        lastScreen: lastScreen,
        counterAnimations: counterAnimations
      };
    }
  };
  Object.defineProperty(api, 'isWebGL', {
    enumerable: true,
    configurable: true,
    get: function () {
      return webglMode !== 'css-fallback';
    }
  });
  window.ZoneMotionSites = api;

  /* =========================================================================
   * 9. Bootstrap (Sketchbook-Safe Kinetic Mode: Zero Dark-Navy Backdrop Hijack)
   * ========================================================================= */
  function boot() {
    var staleBg = document.getElementById(CANVAS_ID);
    if (staleBg && staleBg.parentNode) staleBg.parentNode.removeChild(staleBg);
    webglMode = 'sketchbook-kinetic';
    wireGlobalObservers();
    attachDcRootObserver();

    var attempts = 0;
    function attachDomHooks() {
      attempts++;
      attachDcRootObserver();
      var hasMain = attachScreenObserver();
      var hasCash = attachCounterObservers();
      if ((!hasMain || !hasCash) && attempts < 60) {
        window.setTimeout(attachDomHooks, 200);
      }
    }
    attachDomHooks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
