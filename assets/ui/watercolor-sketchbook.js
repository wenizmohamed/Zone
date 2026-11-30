/* ==========================================================================
 * ZONE v137 - HAND-DRAWN INK & WATERCOLOR SKETCHBOOK RUNTIME (LIGHT + DARK)
 * Keeps 100% identical Hand-Drawn Sketchbook UI/UX in BOTH Light & Dark modes:
 *   1) Hand-inked + offset watercolor/gouache wash SVG icons (Areas, Quick, Legend)
 *      with automatic CSS-variable stroke adaptation (dark ink <-> warm chalk ink)
 *   2) Crosshatched "Current Mission:" strip & "City Tutorial" / District Guide box
 *   3) Interactive Hand-Painted Watercolor Zone City Panorama + Decluttered
 *      6 Primary / 12 Hover Teardrop Pins + Persistent 1-click 3D Block Map Bar
 *   4) Exact 6 Hand-Painted Watercolor Teardrop Pins in "Key of Symbols"
 *   5) Swaps Arcade cards to cohesive pen-and-ink watercolor illustrations
 *   6) Syncs Light/Dark Sketchbook theme across /, /account, and /admin
 * Fiber-safe: never mutates <x-dc> before hydration or removes React nodes.
 * ========================================================================== */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__zoneWatercolorSketchbookLoaded) return;
  window.__zoneWatercolorSketchbookLoaded = true;

  var THEME_STORAGE_KEY = 'zone.sketch.theme';
  var THEME_V189_RESTORED_KEY = 'zone.theme.v189.sketchbook_restored';
  var _webglSupportCached = null;

  function hasWebglSupport() {
    if (_webglSupportCached !== null) return _webglSupportCached;
    try {
      var cv = document.createElement('canvas');
      var gl = cv && (cv.getContext('webgl2') || cv.getContext('webgl') || cv.getContext('experimental-webgl'));
      _webglSupportCached = Boolean(gl);
      if (gl && typeof gl.getExtension === 'function') {
        var lose = gl.getExtension('WEBGL_lose_context');
        if (lose && typeof lose.loseContext === 'function') lose.loseContext();
      }
    } catch (_) {
      _webglSupportCached = false;
    }
    return _webglSupportCached;
  }

  function restoreSketchbookThemeOnce() {
    try {
      if (window.localStorage.getItem(THEME_V189_RESTORED_KEY) === '1') return;
      if (window.localStorage.getItem('zone.theme.v187.migrated') === '1') {
        window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
        var rawSave = window.localStorage.getItem('zone.v2.save');
        if (rawSave) {
          var parsed = JSON.parse(rawSave);
          if (parsed && typeof parsed === 'object') {
            parsed.theme = 'light';
            window.localStorage.setItem('zone.v2.save', JSON.stringify(parsed));
          }
        }
        if (document.documentElement) {
          document.documentElement.setAttribute('data-theme', 'light');
        }
      }
      window.localStorage.setItem(THEME_V189_RESTORED_KEY, '1');
    } catch (_) {}
  }

  restoreSketchbookThemeOnce();

  function isAr() {
    var d = document.documentElement;
    return (d && (d.lang === 'ar' || d.dir === 'rtl')) || false;
  }

  function safeGetStoredTheme() {
    restoreSketchbookThemeOnce();
    try {
      var explicit = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (explicit === 'light' || explicit === 'dark') return explicit;
      var rawSave = window.localStorage.getItem('zone.v2.save');
      if (rawSave) {
        var parsed = JSON.parse(rawSave);
        if (parsed && (parsed.theme === 'light' || parsed.theme === 'dark')) {
          return parsed.theme;
        }
      }
    } catch (_) {}
    return '';
  }

  function safeStoreTheme(theme) {
    if (theme !== 'light' && theme !== 'dark') return;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_) {}
  }

  function currentTheme() {
    var attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    var stored = safeGetStoredTheme();
    return stored === 'dark' ? 'dark' : 'light';
  }

  /* Strip any legacy noir mode attribute so Sketchbook UI stays active in BOTH modes */
  if (document.documentElement && document.documentElement.hasAttribute('data-sketch-mode')) {
    document.documentElement.removeAttribute('data-sketch-mode');
  }

  /* Pre-seed data-theme on auxiliary pages (/account, /admin) before first paint */
  if (document.documentElement && !document.documentElement.getAttribute('data-theme')) {
    document.documentElement.setAttribute('data-theme', safeGetStoredTheme() || 'light');
  }

  /* Hand-Drawn Fountain-Pen Teardrop Pin SVG (matches Key of Symbols & Map Pins) */
  function teardropPinSvg(washHex, glyphPath) {
    return (
      '<svg class="zwc-pin-svg" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        /* Offset organic watercolor bleed */
        '<path class="zwc-pin-wash" d="M15.2 3.2C20.8 3.2 24.8 7.6 24.6 13.4C24.4 19.8 16.4 29.4 14.8 32.8C13.1 29.5 5.4 19.9 5.3 13.4C5.2 7.6 9.5 3.2 15.2 3.2Z" fill="' + washHex + '" fill-opacity="0.9"/>' +
        '<ellipse cx="12.2" cy="11.2" rx="4.2" ry="5.2" fill="#ffffff" fill-opacity="0.28" transform="rotate(-18 12.2 11.2)"/>' +
        /* Hand-inked fountain-pen / chalk outline */
        '<path class="zwc-pin-outline" d="M14 2.4C19.7 2.2 24.1 6.8 23.9 12.8C23.7 19.4 15.7 29.1 14 33.2C12.3 29.1 4.3 19.4 4.1 12.8C3.9 6.8 8.3 2.6 14 2.4Z" stroke="var(--zwc-pin-stroke, #1e1b18)" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>' +
        (glyphPath
          ? '<path d="' + glyphPath + '" stroke="#fcf9f2" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'
          : '<circle cx="14" cy="12.5" r="3.1" fill="#fcf9f2" fill-opacity="0.88" stroke="#1e1b18" stroke-width="1.3"/>') +
      '</svg>'
    );
  }

  /* Sovereign Architectural Metallic Vector Emblems (v169 - Global Defs + Zero Cartoon Crayon Blobs) */
  var ZWC_METALLIC_DEFS =
    '<defs>' +
      '<linearGradient id="zwm-gold" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#fef3c7"/><stop offset="48%" stop-color="#d4a656"/><stop offset="100%" stop-color="#784808"/>' +
      '</linearGradient>' +
      '<linearGradient id="zwm-emerald" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#a7f3d0"/><stop offset="50%" stop-color="#2f855a"/><stop offset="100%" stop-color="#143826"/>' +
      '</linearGradient>' +
      '<linearGradient id="zwm-ruby" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#fecdd3"/><stop offset="50%" stop-color="#be123c"/><stop offset="100%" stop-color="#4c0519"/>' +
      '</linearGradient>' +
      '<linearGradient id="zwm-cyan" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#e2e8f0"/><stop offset="50%" stop-color="#648ca3"/><stop offset="100%" stop-color="#1e3a4c"/>' +
      '</linearGradient>' +
      '<linearGradient id="zwm-steel" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#f1f5f9"/><stop offset="52%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#334155"/>' +
      '</linearGradient>' +
      '<linearGradient id="zwm-plate" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#2a2520"/><stop offset="100%" stop-color="#110f0d"/>' +
      '</linearGradient>' +
    '</defs>';

  function ensureGlobalMetallicDefs() {
    if (!document.body || document.getElementById('zwc-global-metallic-defs')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<svg id="zwc-global-metallic-defs" width="0" height="0" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="position:fixed;left:-9999px;top:-9999px;width:0;height:0;overflow:hidden;pointer-events:none">' +
        ZWC_METALLIC_DEFS +
      '</svg>';
    if (wrap.firstElementChild) {
      document.body.appendChild(wrap.firstElementChild);
    }
  }

  function sovereignCrestSvg(gradUrl, fillOverlay, strokeMarkup) {
    return (
      '<svg class="zwc-sketch-ico" data-zwc-color="v169" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="12,1.6 21,6.4 21,17.6 12,22.4 3,17.6 3,6.4" fill="url(#zwm-plate)" stroke="' + gradUrl + '" stroke-width="1.35" stroke-opacity="0.92"/>' +
        fillOverlay +
        strokeMarkup +
      '</svg>'
    );
  }

  var SKETCH_AREA_ICONS = {
    home: sovereignCrestSvg('url(#zwm-gold)', '<path d="M6.4 11.2L12 6.2L17.6 11.2V17.4H6.4V11.2Z" fill="url(#zwm-gold)" fill-opacity="0.22"/>', '<path d="M5.4 11.4L12 5.6L18.6 11.4M6.8 10.6V17.4H17.2V10.6M10.4 17.4V13.4H13.6V17.4" stroke="url(#zwm-gold)" stroke-width="1.5"/>'),
    items: sovereignCrestSvg('url(#zwm-gold)', '<polygon points="12,5.6 17.8,8.6 17.8,15.4 12,18.4 6.2,15.4 6.2,8.6" fill="url(#zwm-gold)" fill-opacity="0.22"/>', '<polygon points="12,5.6 17.8,8.6 17.8,15.4 12,18.4 6.2,15.4 6.2,8.6" stroke="url(#zwm-gold)" stroke-width="1.45"/><path d="M6.2,8.6L12,11.8L17.8,8.6M12,11.8V18.4" stroke="url(#zwm-steel)" stroke-width="1.35"/>'),
    city: sovereignCrestSvg('url(#zwm-cyan)', '<path d="M6.4 17.2V9.6L10 7.8V17.2H6.4ZM10 17.2V6L14.4 7.6V17.2H10ZM14.4 17.2V10.8L17.6 12V17.2H14.4Z" fill="url(#zwm-cyan)" fill-opacity="0.25"/>', '<path d="M5.6 17.2H18.4M6.6 17.2V9.6L10 7.8V17.2M10 6L14.4 7.6V17.2M14.4 10.8L17.6 12V17.2" stroke="url(#zwm-cyan)" stroke-width="1.45"/>'),
    jobs: sovereignCrestSvg('url(#zwm-gold)', '<rect x="6.2" y="8.4" width="11.6" height="8.6" rx="1.4" fill="url(#zwm-gold)" fill-opacity="0.22"/>', '<rect x="6.2" y="8.4" width="11.6" height="8.6" rx="1.4" stroke="url(#zwm-gold)" stroke-width="1.45"/><path d="M9.5 8.4V6.8C9.5 6.1 10 5.6 10.7 5.6H13.3C14 5.6 14.5 6.1 14.5 6.8V8.4M6.2 12.4H17.8" stroke="url(#zwm-steel)" stroke-width="1.35"/>'),
    bank: sovereignCrestSvg('url(#zwm-emerald)', '<path d="M5.8 9.8L12 5.8L18.2 9.8H5.8Z" fill="url(#zwm-gold)" fill-opacity="0.32"/>', '<path d="M5.8 9.8L12 5.8L18.2 9.8H5.8ZM7.6 9.8V16.2M10.6 9.8V16.2M13.4 9.8V16.2M16.4 9.8V16.2M5.8 16.4H18.2" stroke="url(#zwm-emerald)" stroke-width="1.45"/>'),
    gym: sovereignCrestSvg('url(#zwm-emerald)', '<rect x="6.2" y="8.2" width="2.5" height="7.6" rx="0.8" fill="url(#zwm-emerald)"/><rect x="15.3" y="8.2" width="2.5" height="7.6" rx="0.8" fill="url(#zwm-emerald)"/>', '<path d="M4.8 12H19.2M6.2 8.2H8.7V15.8H6.2V8.2ZM15.3 8.2H17.8V15.8H15.3V8.2Z" stroke="url(#zwm-emerald)" stroke-width="1.45"/>'),
    properties: sovereignCrestSvg('url(#zwm-gold)', '<path d="M6.8 17.2V6.6L13.2 5V17.2H6.8ZM13.2 10.4L17.2 11.6V17.2H13.2V10.4Z" fill="url(#zwm-emerald)" fill-opacity="0.24"/>', '<path d="M5.8 17.2H18.2M6.8 17.2V6.6L13.2 5V17.2M13.2 10.4L17.2 11.6V17.2" stroke="url(#zwm-gold)" stroke-width="1.45"/>'),
    education: sovereignCrestSvg('url(#zwm-cyan)', '<circle cx="12" cy="11.6" r="4.8" fill="url(#zwm-cyan)" fill-opacity="0.22"/>', '<circle cx="12" cy="11.6" r="4.8" stroke="url(#zwm-gold)" stroke-width="1.4"/><ellipse cx="12" cy="11.6" rx="2.1" ry="4.8" stroke="url(#zwm-cyan)" stroke-width="1.25"/><path d="M7.2 11.6H16.8M9.4 17.4H14.6" stroke="url(#zwm-gold)" stroke-width="1.4"/>'),
    crimes: sovereignCrestSvg('url(#zwm-ruby)', '<circle cx="12" cy="12" r="5.2" fill="url(#zwm-ruby)" fill-opacity="0.24"/>', '<circle cx="12" cy="12" r="5.2" stroke="url(#zwm-ruby)" stroke-width="1.45"/><circle cx="12" cy="12" r="1.7" fill="url(#zwm-gold)"/><path d="M12 5V7.4M12 16.6V19M5 12H7.4M16.6 12H19" stroke="url(#zwm-gold)" stroke-width="1.4"/>'),
    missions: sovereignCrestSvg('url(#zwm-gold)', '<rect x="7" y="6" width="10" height="12" rx="1.4" fill="url(#zwm-gold)" fill-opacity="0.22"/>', '<rect x="7" y="6" width="10" height="12" rx="1.4" stroke="url(#zwm-gold)" stroke-width="1.45"/><path d="M9.4 11.8L11.2 13.6L14.8 9.8M9.4 15.2H14.6" stroke="url(#zwm-emerald)" stroke-width="1.5"/>'),
    newspaper: sovereignCrestSvg('url(#zwm-steel)', '<rect x="6.4" y="6.4" width="11.2" height="11.2" rx="1.3" fill="url(#zwm-steel)" fill-opacity="0.18"/>', '<rect x="6.4" y="6.4" width="11.2" height="11.2" rx="1.3" stroke="url(#zwm-gold)" stroke-width="1.4"/><path d="M8.8 9.4H15.2M8.8 12.2H15.2M8.8 14.8H12.4" stroke="url(#zwm-steel)" stroke-width="1.4"/>'),
    jail: sovereignCrestSvg('url(#zwm-steel)', '<rect x="6.6" y="6.4" width="10.8" height="11.2" rx="1.2" fill="url(#zwm-steel)" fill-opacity="0.18"/>', '<rect x="6.6" y="6.4" width="10.8" height="11.2" rx="1.2" stroke="url(#zwm-steel)" stroke-width="1.4"/><path d="M9.6 6.4V17.6M12 6.4V17.6M14.4 6.4V17.6M6.6 11.8H17.4" stroke="url(#zwm-gold)" stroke-width="1.35"/>'),
    hospital: sovereignCrestSvg('url(#zwm-ruby)', '<polygon points="12,5.6 17.4,8.2 17.4,13.6 12,18.2 6.6,13.6 6.6,8.2" fill="url(#zwm-ruby)" fill-opacity="0.24"/>', '<polygon points="12,5.6 17.4,8.2 17.4,13.6 12,18.2 6.6,13.6 6.6,8.2" stroke="url(#zwm-emerald)" stroke-width="1.4"/><path d="M12 9V14.8M9.1 11.9H14.9" stroke="url(#zwm-ruby)" stroke-width="1.85"/>'),
    casino: sovereignCrestSvg('url(#zwm-gold)', '<circle cx="12" cy="12" r="5.4" fill="url(#zwm-ruby)" fill-opacity="0.28"/>', '<circle cx="12" cy="12" r="5.4" stroke="url(#zwm-gold)" stroke-width="1.45"/><polygon points="12,8.4 15,12 12,15.6 9,12" fill="url(#zwm-gold)"/>'),
    hof: sovereignCrestSvg('url(#zwm-gold)', '<path d="M8.2 6.4H15.8V10.2C15.8 12.5 14.1 14.2 12 14.2C9.9 14.2 8.2 12.5 8.2 10.2V6.4Z" fill="url(#zwm-gold)" fill-opacity="0.32"/>', '<path d="M8.2 6.4H15.8V10.2C15.8 12.5 14.1 14.2 12 14.2C9.9 14.2 8.2 12.5 8.2 10.2V6.4ZM12 14.2V17.4M9.4 17.6H14.6" stroke="url(#zwm-gold)" stroke-width="1.5"/>'),
    faction: sovereignCrestSvg('url(#zwm-gold)', '<path d="M12 5.4L17.4 7.8V12.2C17.4 15.5 15.1 17.8 12 19C8.9 17.8 6.6 15.5 6.6 12.2V7.8L12 5.4Z" fill="url(#zwm-gold)" fill-opacity="0.24"/>', '<path d="M12 5.4L17.4 7.8V12.2C17.4 15.5 15.1 17.8 12 19C8.9 17.8 6.6 15.5 6.6 12.2V7.8L12 5.4ZM9.4 13.4L10.2 10L12 11.8L13.8 10L14.6 13.4H9.4Z" stroke="url(#zwm-gold)" stroke-width="1.45"/>'),
    elimination: sovereignCrestSvg('url(#zwm-ruby)', '<circle cx="12" cy="12" r="5.2" fill="url(#zwm-ruby)" fill-opacity="0.26"/>', '<circle cx="12" cy="12" r="5.2" stroke="url(#zwm-ruby)" stroke-width="1.45"/><path d="M9.4 9.4L14.6 14.6M14.6 9.4L9.4 14.6" stroke="url(#zwm-gold)" stroke-width="1.5"/>'),
    attack: sovereignCrestSvg('url(#zwm-ruby)', '<polygon points="12,5.4 18.6,12 12,18.6 5.4,12" fill="url(#zwm-ruby)" fill-opacity="0.26"/>', '<path d="M7.4 16.6L16.6 7.4M13.6 7.4H16.6V10.4M16.6 16.6L7.4 7.4M10.4 7.4H7.4V10.4" stroke="url(#zwm-gold)" stroke-width="1.5"/>'),
    market: sovereignCrestSvg('url(#zwm-gold)', '<path d="M6.6 9.6L8 6.4H16L17.4 9.6V17H6.6V9.6Z" fill="url(#zwm-gold)" fill-opacity="0.22"/>', '<path d="M6.6 9.6L8 6.4H16L17.4 9.6M7 9.6V17H17V9.6M10.4 17V13.4H13.6V17" stroke="url(#zwm-gold)" stroke-width="1.45"/>'),
    account: sovereignCrestSvg('url(#zwm-gold)', '<circle cx="12" cy="9.2" r="2.8" fill="url(#zwm-gold)"/><path d="M7 17.2C8 14.4 9.7 13.2 12 13.2C14.3 13.2 16 14.4 17 17.2H7Z" fill="url(#zwm-steel)" fill-opacity="0.4"/>', '<circle cx="12" cy="9.2" r="2.8" stroke="url(#zwm-gold)" stroke-width="1.2"/><path d="M7 17.2C8 14.4 9.7 13.2 12 13.2C14.3 13.2 16 14.4 17 17.2" stroke="url(#zwm-gold)" stroke-width="1.35"/>')
  };

  /* 18 Precision Sovereign Faculty, Item & Career Medallions (Every Single Course Unique!) */
  var SKETCH_ITEM_ICONS = {
    rifle: sovereignCrestSvg('url(#zwm-gold)', '<path d="M5.4 11H16.2L17.6 13H13.4L12.6 16H10.4L11 13H7.4L5.8 15.4H4.6L5.4 11Z" fill="url(#zwm-gold)" fill-opacity="0.32"/>', '<path d="M4.8 11H19.2M15.4 11L17 13.2H13.4L12.6 16.4H10.4L11 13.2H7.2L5.6 15.6M9.2 9H13.4V11" stroke="url(#zwm-steel)" stroke-width="1.4"/>'),
    shotgun: sovereignCrestSvg('url(#zwm-ruby)', '<rect x="5" y="10.8" width="13.6" height="2.4" rx="0.8" fill="url(#zwm-ruby)" fill-opacity="0.32"/>', '<path d="M4.6 11H19.4M14.8 10H19.2V12.2H14.8M5 11V13.4H8.2L6.6 16H9.8L11.4 13.4H15.6" stroke="url(#zwm-gold)" stroke-width="1.4"/>'),
    pistol: sovereignCrestSvg('url(#zwm-steel)', '<path d="M6.2 9.2H17.8V12.2H12.2L11 16.8H8L9.4 12.2H6.2V9.2Z" fill="url(#zwm-steel)" fill-opacity="0.3"/>', '<path d="M6.2 9.2H17.8V12.2H12.2L11 16.8H8L9.4 12.2H6.2V9.2Z" stroke="url(#zwm-gold)" stroke-width="1.45"/>'),
    melee: sovereignCrestSvg('url(#zwm-ruby)', '<polygon points="17.6,6.4 18.4,7.2 10.6,15 9.2,13.6" fill="url(#zwm-steel)"/>', '<path d="M18 6L10.2 13.8M8.6 12.2L12.8 16.4M9.6 14.4L6.6 17.4" stroke="url(#zwm-gold)" stroke-width="1.5"/>'),
    medical: sovereignCrestSvg('url(#zwm-emerald)', '<rect x="6.4" y="7.6" width="11.2" height="9.6" rx="1.6" fill="url(#zwm-emerald)" fill-opacity="0.22"/>', '<rect x="6.4" y="7.6" width="11.2" height="9.6" rx="1.6" stroke="url(#zwm-emerald)" stroke-width="1.4"/><path d="M12 9.8V15M9.4 12.4H14.6" stroke="url(#zwm-ruby)" stroke-width="1.8"/>'),
    armor: sovereignCrestSvg('url(#zwm-steel)', '<path d="M12 5.4L17.6 7.8V12.2C17.6 15.6 15.2 18 12 19.2C8.8 18 6.4 15.6 6.4 12.2V7.8L12 5.4Z" fill="url(#zwm-steel)" fill-opacity="0.28"/>', '<path d="M12 5.4L17.6 7.8V12.2C17.6 15.6 15.2 18 12 19.2C8.8 18 6.4 15.6 6.4 12.2V7.8L12 5.4ZM12 8.2V16.2" stroke="url(#zwm-gold)" stroke-width="1.45"/>'),
    booster: sovereignCrestSvg('url(#zwm-emerald)', '<path d="M10 6.2H14V9.4L16.8 15.2C17.2 16.2 16.5 17.6 15.2 17.6H8.8C7.5 17.6 6.8 16.2 7.2 15.2L10 9.4V6.2Z" fill="url(#zwm-emerald)" fill-opacity="0.28"/>', '<path d="M9.4 6.2H14.6M10.2 6.2V9.4L7.2 15.2C6.8 16.2 7.5 17.6 8.8 17.6H15.2C16.5 17.6 17.2 16.2 16.8 15.2L13.8 9.4V6.2M8.4 14H15.6" stroke="url(#zwm-gold)" stroke-width="1.4"/>'),
    biology: sovereignCrestSvg('url(#zwm-emerald)', '<path d="M9 6.2C9 9.8 15 9.8 15 13.4C15 15.8 12 17.6 9 17.6" fill="none"/>', '<path d="M8.8 6C8.8 10 15.2 10 15.2 14C15.2 16.4 13.2 18 10.6 18M15.2 6C15.2 10 8.8 10 8.8 14C8.8 16.4 10.8 18 13.4 18" stroke="url(#zwm-cyan)" stroke-width="1.5"/><path d="M9.4 8.2H14.6M9.6 12H14.4M9.4 15.8H14.6" stroke="url(#zwm-gold)" stroke-width="1.25"/>'),
    sports: sovereignCrestSvg('url(#zwm-emerald)', '<circle cx="12" cy="12" r="5.2" fill="url(#zwm-emerald)" fill-opacity="0.18"/>', '<path d="M5.4 12H18.6M7.2 8.4V15.6M9.4 9.6V14.4M14.6 9.6V14.4M16.8 8.4V15.6" stroke="url(#zwm-emerald)" stroke-width="1.55"/><circle cx="12" cy="12" r="2.2" stroke="url(#zwm-gold)" stroke-width="1.25"/>'),
    law: sovereignCrestSvg('url(#zwm-gold)', '<polygon points="12,5.6 17,8.4 7,8.4" fill="url(#zwm-gold)" fill-opacity="0.28"/>', '<path d="M12 5.8V17.4M7.2 8.6H16.8M9.2 17.4H14.8M7.4 8.6L5.8 12.6H9L7.4 8.6ZM16.6 8.6L15 12.6H18.2L16.6 8.6Z" stroke="url(#zwm-gold)" stroke-width="1.35"/>'),
    business: sovereignCrestSvg('url(#zwm-gold)', '<rect x="6.8" y="12.6" width="2.6" height="4.8" fill="url(#zwm-emerald)"/><rect x="10.7" y="9.8" width="2.6" height="7.6" fill="url(#zwm-cyan)"/><rect x="14.6" y="6.8" width="2.6" height="10.6" fill="url(#zwm-gold)"/>', '<path d="M6 17.4H18M6.8 9.8L11.6 6.8L16.4 5.2M14.2 5.2H16.6V7.6" stroke="url(#zwm-gold)" stroke-width="1.35"/>'),
    combat: sovereignCrestSvg('url(#zwm-ruby)', '<path d="M12 5.4L17.2 7.8V12.2C17.2 15.4 15 17.8 12 19C9 17.8 6.8 15.4 6.8 12.2V7.8L12 5.4Z" fill="url(#zwm-ruby)" fill-opacity="0.25"/>', '<path d="M12 5.4L17.2 7.8V12.2C17.2 15.4 15 17.8 12 19C9 17.8 6.8 15.4 6.8 12.2V7.8L12 5.4ZM8.6 15.2L15.4 8.4M15.4 15.2L8.6 8.4" stroke="url(#zwm-gold)" stroke-width="1.45"/>'),
    history: sovereignCrestSvg('url(#zwm-gold)', '<path d="M8.8 10C8.8 8 10.2 6.8 12 6.8C13.8 6.8 15.2 8 15.2 10C15.2 12.6 14 15.2 12 16.4C10 15.2 8.8 12.6 8.8 10Z" fill="url(#zwm-gold)" fill-opacity="0.32"/>', '<path d="M9.8 6.2H14.2M8.8 10C8.8 8 10.2 6.8 12 6.8C13.8 6.8 15.2 8 15.2 10C15.2 12.6 14 15.2 12 16.4C10 15.2 8.8 12.6 8.8 10ZM8.4 17.4H15.6" stroke="url(#zwm-gold)" stroke-width="1.4"/>'),
    tech: sovereignCrestSvg('url(#zwm-cyan)', '<rect x="7.4" y="7.4" width="9.2" height="9.2" rx="1.4" fill="url(#zwm-cyan)" fill-opacity="0.24"/>', '<rect x="7.4" y="7.4" width="9.2" height="9.2" rx="1.4" stroke="url(#zwm-cyan)" stroke-width="1.45"/><rect x="10" y="10" width="4" height="4" fill="url(#zwm-gold)"/><path d="M10 5.4V7.4M14 5.4V7.4M10 16.6V18.6M14 16.6V18.6M5.4 10H7.4M5.4 14H7.4M16.6 10H18.6M16.6 14H18.6" stroke="url(#zwm-gold)" stroke-width="1.3"/>'),
    emergency: sovereignCrestSvg('url(#zwm-ruby)', '<circle cx="12" cy="12" r="5.4" fill="url(#zwm-ruby)" fill-opacity="0.24"/>', '<path d="M6.4 12.2H9.4L10.8 8.4L13 15.8L14.4 12.2H17.6" stroke="url(#zwm-emerald)" stroke-width="1.65"/><circle cx="12" cy="12" r="5.4" stroke="url(#zwm-ruby)" stroke-width="1.3"/>'),
    psychology: sovereignCrestSvg('url(#zwm-cyan)', '<circle cx="12" cy="11.4" r="4.6" fill="url(#zwm-cyan)" fill-opacity="0.22"/>', '<circle cx="12" cy="11.4" r="4.6" stroke="url(#zwm-gold)" stroke-width="1.35"/><circle cx="12" cy="11.4" r="1.7" fill="url(#zwm-cyan)"/><path d="M12 6.8V9.7M12 13.1V16M7.4 11.4H10.3M13.7 11.4H16.6M9.5 17.6H14.5" stroke="url(#zwm-steel)" stroke-width="1.3"/>'),
    math: sovereignCrestSvg('url(#zwm-gold)', '<path d="M7.2 16.4A6.8 6.8 0 0 1 16.8 9.2L7.2 16.4Z" fill="url(#zwm-gold)" fill-opacity="0.24"/>', '<path d="M6.8 16.8H17.2M6.8 16.8L15.8 7.2M14.8 16.8A6.4 6.4 0 0 0 11.4 10.6" stroke="url(#zwm-cyan)" stroke-width="1.5"/><circle cx="15.8" cy="7.2" r="1.4" fill="url(#zwm-gold)"/>'),
    pharma: sovereignCrestSvg('url(#zwm-emerald)', '<path d="M9.6 6.4H14.4V9.6L16.8 15.4C17.2 16.4 16.4 17.6 15.2 17.6H8.8C7.6 17.6 6.8 16.4 7.2 15.4L9.6 9.6V6.4Z" fill="url(#zwm-emerald)" fill-opacity="0.28"/>', '<path d="M9.2 6.4H14.8M10 6.4V9.6L7.2 15.4C6.8 16.4 7.6 17.6 8.8 17.6H15.2C16.4 17.6 17.2 16.4 16.8 15.4L14 9.6V6.4M8.4 13.8H15.6" stroke="url(#zwm-cyan)" stroke-width="1.4"/><circle cx="11" cy="15.6" r="0.9" fill="url(#zwm-gold)"/><circle cx="13.4" cy="15" r="0.8" fill="url(#zwm-gold)"/>'),
    motorsport: sovereignCrestSvg('url(#zwm-ruby)', '<circle cx="12" cy="12" r="5.4" fill="url(#zwm-ruby)" fill-opacity="0.22"/>', '<circle cx="12" cy="12" r="5.4" stroke="url(#zwm-steel)" stroke-width="1.45"/><circle cx="12" cy="12" r="1.8" fill="url(#zwm-gold)"/><path d="M12 12L15.6 8.8M8.2 15.4H15.8" stroke="url(#zwm-ruby)" stroke-width="1.55"/>'),
    command: sovereignCrestSvg('url(#zwm-gold)', '<path d="M7.2 15.8L8.6 9.4L12 12.2L15.4 9.4L16.8 15.8H7.2Z" fill="url(#zwm-gold)" fill-opacity="0.34"/>', '<path d="M7.2 15.8L8.6 9.4L12 12.2L15.4 9.4L16.8 15.8H7.2ZM12 6.2V8.4M10.8 7.2H13.2M7.6 17.6H16.4" stroke="url(#zwm-gold)" stroke-width="1.45"/>'),
    grocer: sovereignCrestSvg('url(#zwm-emerald)', '<path d="M6.8 10H17.2V17H6.8V10Z" fill="url(#zwm-emerald)" fill-opacity="0.22"/>', '<path d="M6.2 10L7.6 6.6H16.4L17.8 10H6.2ZM7 10V17.2H17V10M10.4 17.2V13.4H13.6V17.2" stroke="url(#zwm-gold)" stroke-width="1.4"/>'),
    army: sovereignCrestSvg('url(#zwm-gold)', '<polygon points="12,5.6 14,9.8 18.4,10.4 15.2,13.6 16,18 12,15.8 8,18 8.8,13.6 5.6,10.4 10,9.8" fill="url(#zwm-gold)" fill-opacity="0.32"/>', '<polygon points="12,5.6 14,9.8 18.4,10.4 15.2,13.6 16,18 12,15.8 8,18 8.8,13.6 5.6,10.4 10,9.8" stroke="url(#zwm-gold)" stroke-width="1.35"/>')
  };

  function resolveItemIconKey(nameText, typeText) {
    var s = String((nameText || '') + ' ' + (typeText || '')).toLowerCase();
    if (/pharma|xanax|vicodin|ecstasy|ketamine|lsd|cannabis|opium|shroom|زاناكس|إكستاسي|فيكودين|قنب/.test(s)) return 'pharma';
    if (/defib|trauma|revive|blood|دم|إنعاش|طوارئ/.test(s)) return 'emergency';
    if (/painkiller|first aid|med|morphine|bandage|clinic|إسعاف|دواء|طبي|مسكن|مورفين|ضماد/.test(s)) return 'medical';
    if (/armor|vest|kevlar|helmet|shield|plate|boots|gloves|درع|سترة|خوذة|حذاء/.test(s)) return 'armor';
    if (/booster|energy|candy|drink|serum|fhc|feathery|edvd|alcohol|whisky|منشط|طاقة|مشروب|حلوى|فيذري/.test(s)) return 'booster';
    if (/shotgun|pump|sawed|بندقية رش|شوزن|مقصوص/.test(s)) return 'shotgun';
    if (/pistol|magnum|glock|revolver|handgun|مسدس|ماغنوم|دوار/.test(s)) return 'pistol';
    if (/knife|blade|bat|crowbar|katana|razor|hammer|knuckle|baton|melee|سكين|سيف|عصا|مضرب|عتلة|شفرة|مطرقة|قبضة/.test(s)) return 'melee';
    if (/ak|rifle|m4|g3|l85|sniper|smg|bullpup|weapon|gun|سلاح|رشاش|بندقية|قناص|كلاشنكوف/.test(s)) return 'rifle';
    if (/cyber|hack|skimmer|drive|nvme|keyboard|circuit|اختراق|ناسخ|لوحة مفاتيح|محرك|دائرة/.test(s)) return 'tech';
    if (/bike|car|sedan|van|motor|دراجة|سيارة|شاحنة/.test(s)) return 'motorsport';
    if (/gold|bullion|cash|bond|ذهب|سبيكة/.test(s)) return 'business';
    if (/orchid|flower|plush|relic|زهرة|دمية|أثر/.test(s)) return 'history';
    if (/lockpick|drill|cutter|wire|copper|tape|lighter|flashlight|mask|loupe|magnifying|أقفال|مثقاب|قاطع|نحاس|سلك|شريط|قداحة|كشاف|قناع|عدسة/.test(s)) return 'combat';
    return 'command';
  }

  function resolveCatalog3DSpec(nameText, typeText) {
    var s = String((nameText || '') + ' ' + (typeText || '')).toLowerCase();
    if (/cut.?throat|straight.?razor|شفرة/.test(s)) return { id: 'cut_throat_razor', cat: 'melee' };
    if (/crowbar|pry|عتلة/.test(s)) return { id: 'crowbar', cat: 'enhancer' };
    if (/paint.?mask|respirator|spray|قناع طلاء/.test(s)) return { id: 'paint_mask', cat: 'enhancer' };
    if (/latex|nitrile|قفازات لاتكس/.test(s)) return { id: 'latex_gloves', cat: 'enhancer' };
    if (/mountain.?bike|bicycle|\bbike\b|دراجة/.test(s)) return { id: 'mountain_bike', cat: 'vehicle' };
    if (/high.?speed.?drive|nvme|duplicator|ssd|محرك نسخ/.test(s)) return { id: 'high_speed_drive', cat: 'enhancer' };
    if (/skimmer|magstripe|ناسخ بطاقات/.test(s)) return { id: 'skimmer', cat: 'enhancer' };
    if (/duct.?tape|\btape\b|شريط لاصق/.test(s)) return { id: 'duct_tape', cat: 'enhancer' };
    if (/flashlight|torch|كشاف/.test(s)) return { id: 'flashlight', cat: 'enhancer' };
    if (/megaphone|bullhorn|مكبر صوت/.test(s)) return { id: 'megaphone', cat: 'enhancer' };
    if (/office.?chair|\bchair\b|كرسي/.test(s)) return { id: 'office_chair', cat: 'enhancer' };
    if (/magnifying|loupe|عدسة/.test(s)) return { id: 'magnifying_glass', cat: 'enhancer' };
    if (/keyboard|لوحة مفاتيح/.test(s)) return { id: 'ergonomic_keyboard', cat: 'enhancer' };
    if (/cyberdeck|hacking|laptop|اختراق/.test(s)) return { id: 'hacking_rig', cat: 'enhancer' };
    if (/lighter|zippo|blowtorch|قداحة/.test(s)) return { id: 'windproof_lighter', cat: 'enhancer' };
    if (/lockpick|أقفال/.test(s)) return { id: 'lockpick', cat: 'enhancer' };
    if (/drill|مثقاب/.test(s)) return { id: 'drill', cat: 'enhancer' };
    if (/keycard|passcard|rfid|بطاقة دخول/.test(s)) return { id: 'keycard', cat: 'enhancer' };
    if (/glasses|goggles|nvg|نظارات/.test(s)) return { id: 'glasses', cat: 'enhancer' };
    if (/bolt.?cutter|cutter|plier|wrench|قاطع/.test(s)) return { id: 'mat_cutters', cat: 'material' };
    if (/copper|wire|cable|coil|نحاس|سلك/.test(s)) return { id: 'mat_copper', cat: 'material' };
    if (/chem|acid|solvent|reagent|powder|كيميائ|حمض|مذيب/.test(s)) return { id: 'mat_chem', cat: 'material' };
    if (/plate|titanium|steel|scrap|صفيحة|تيتانيوم|فولاذ/.test(s)) return { id: 'mat_plate', cat: 'material' };
    if (/helmet|خوذة/.test(s)) return { id: 'helmet', cat: 'armor' };
    if (/boots|حذاء/.test(s)) return { id: 'boots', cat: 'armor' };
    if (/gloves|قفازات تكتيكية/.test(s)) return { id: 'gloves', cat: 'armor' };
    if (/kevlar|vest|armor|body|درع|سترة/.test(s)) return { id: 'kevlar', cat: 'armor' };
    if (/xanax|زاناكس/.test(s)) return { id: 'xanax', cat: 'drug' };
    if (/ecstasy|إكستاسي/.test(s)) return { id: 'ecstasy', cat: 'drug' };
    if (/vicodin|painkiller|فيكودين|مسكن/.test(s)) return { id: 'vicodin', cat: 'drug' };
    if (/cannabis|قنب/.test(s)) return { id: 'cannabis', cat: 'drug' };
    if (/blood|دم/.test(s)) return { id: 'bloodbag', cat: 'medical' };
    if (/morphine|syringe|مورفين|حقنة/.test(s)) return { id: 'morphine', cat: 'medical' };
    if (/small|wrap|bandage|first.?aid|ضماد|صغيرة/.test(s)) return { id: 'small_medkit', cat: 'medical' };
    if (/medkit|trauma|medical|heal|إسعاف|طب/.test(s)) return { id: 'medkit', cat: 'medical' };
    if (/fhc|feathery|hotel|coupon|فيذري/.test(s)) return { id: 'fhc', cat: 'booster' };
    if (/edvd|dvd|disc|قرص/.test(s)) return { id: 'edvd', cat: 'booster' };
    if (/alcohol|whisky|beer|bourbon|كحول|ويسكي/.test(s)) return { id: 'alcohol', cat: 'booster' };
    if (/candy|choc|حلوى/.test(s)) return { id: 'candy', cat: 'booster' };
    if (/energy|drink|taurine|booster|طاقة|معزز|مشروب/.test(s)) return { id: 'edrink', cat: 'booster' };
    if (/gold|bullion|ذهب|سبيكة/.test(s)) return { id: 'gold_bullion', cat: 'contraband' };
    if (/orchid|flower|lotus|زهرة|أوركيد/.test(s)) return { id: 'orchid', cat: 'contraband' };
    if (/plush|دمية/.test(s)) return { id: 'plushie', cat: 'contraband' };
    if (/katana|sword|كاتانا|سيف/.test(s)) return { id: 'katana', cat: 'melee' };
    if (/knuckle|قبضة|براجم/.test(s)) return { id: 'knuckles', cat: 'melee' };
    if (/stun|baton|taser|صاعق/.test(s)) return { id: 'stun_baton', cat: 'melee' };
    if (/hammer|مطرقة/.test(s)) return { id: 'hammer', cat: 'melee' };
    if (/\bbat\b|club|مضرب/.test(s)) return { id: 'bat', cat: 'melee' };
    if (/knife|blade|dagger|سكين/.test(s)) return { id: 'knife', cat: 'melee' };
    if (/sniper|dragunov|mosin|قناص/.test(s)) return { id: 'sniper', cat: 'weapon' };
    if (/shotgun|sawed|شوزن|خرطوش/.test(s)) return { id: 'shotgun', cat: 'weapon' };
    if (/revolver|magnum|دوار|ماغنوم/.test(s)) return { id: 'revolver', cat: 'weapon' };
    if (/pistol|glock|مسدس/.test(s)) return { id: 'pistol', cat: 'weapon' };
    if (/smg|رشاش/.test(s)) return { id: 'smg', cat: 'weapon' };
    if (/\bak\b|rifle|m4|g3|l85|بندقية|كلاشنكوف/.test(s)) return { id: 'ak', cat: 'weapon' };
    return { id: 'mat_circuit', cat: 'material' };
  }

  function resolveProperty3DSpec(titleText, idxFallback) {
    var s = String(titleText || '').toLowerCase();
    if (/island|citadel|atoll|جزير/.test(s)) return 'prop_island';
    if (/compound|fortress|bastion|cartel\s*estate|مجمع|قلع/.test(s)) return 'prop_compound';
    if (/island|جزير/.test(s)) return 'prop_island';
    if (/penthouse|skyline|high-rise|tower\s*suite|بنتهاوس|ناطحة|علوي/.test(s)) return 'prop_penthouse';
    if (/villa|palazzo|coastal|beach|فيلا|ساحلي/.test(s)) return 'prop_villa';
    if (/safehouse|safe[\s_-]*house|hideout|bunker|stronghold|مخبأ|وكر|ملجأ/.test(s)) return 'prop_safehouse';
    if (/semi|duplex|نصف|مزدوج|شبه|متلاصق/.test(s)) return 'prop_semi';
    if (/detached|\bhouse\b|prop_house|manor|townhouse|منزل مستقل|بيت/.test(s)) return 'prop_house';
    if (/apart|\bapt\b|loft|flat|condo|شقة/.test(s)) return 'prop_apt';
    if (/trailer|caravan|mobile|مقطور|كرفان/.test(s)) return 'prop_trailer';
    if (/shack|hut|shanty|كوخ/.test(s)) return 'prop_shack';
    var order = [
      'prop_shack',
      'prop_trailer',
      'prop_apt',
      'prop_semi',
      'prop_house',
      'prop_villa',
      'prop_island'
    ];
    if (typeof idxFallback === 'number' && idxFallback >= 0) {
      return order[idxFallback % order.length] || 'prop_shack';
    }
    return 'prop_shack';
  }

  function mapPropSpecToSafehouseRoomTier(propSpec) {
    var map = {
      prop_shack: 'shack',
      prop_trailer: 'trailer',
      prop_apt: 'apt',
      prop_semi: 'semi',
      prop_safehouse: 'house',
      prop_house: 'house',
      prop_penthouse: 'villa',
      prop_villa: 'villa',
      prop_compound: 'island',
      prop_island: 'island'
    };
    return map[propSpec] || 'shack';
  }

  var PROPERTY_PAINTED_ART_MAP = {
    prop_shack: '/art/p_shack.jpg',
    prop_trailer: '/art/p_trailer.jpg',
    prop_apt: '/art/p_apt.jpg',
    prop_semi: '/art/p_semi.jpg',
    prop_safehouse: '/assets/ui/watercolor-art/city-panorama.webp',
    prop_house: '/art/p_house.jpg',
    prop_penthouse: '/assets/ui/watercolor-art/arcade-casino.webp',
    prop_villa: '/art/p_villa.jpg',
    prop_compound: '/assets/ui/motion-art/hero-syndicate-turf.webp',
    prop_island: '/art/p_island.jpg'
  };

  function resolvePropertyPaintedArtUrl(propSpec) {
    var key = String(propSpec || 'prop_shack');
    return PROPERTY_PAINTED_ART_MAP[key] || PROPERTY_PAINTED_ART_MAP.prop_shack;
  }

  function buildPropertySketchArtDataUri(propSpec) {
    return resolvePropertyPaintedArtUrl(propSpec);
  }

  function resolveRecordSpec(titleText) {
    var s = String(titleText || '').toLowerCase();
    if (/pharma|drug|compound|صيدل|كيمي|دوائ/.test(s)) return { icon: 'pharma', item3d: 'edu_pharma' };
    if (/emerg|trauma|revive|طوارئ|إسعاف|إنعاش/.test(s)) return { icon: 'emergency', item3d: 'edu_med' };
    if (/bio|med|health|doctor|nurse|أحياء|طب|صح/.test(s)) return { icon: 'biology', item3d: 'edu_bio' };
    if (/motor|race|engine|drive|محرك|سباق|سيار/.test(s)) return { icon: 'motorsport', item3d: 'edu_motorsport' };
    if (/sport|gym|fitness|biomech|رياض|لياق/.test(s)) return { icon: 'sports', item3d: 'edu_sports' };
    if (/psych|forensic|mental|نفس|جنائ.*نفس|سلوك/.test(s)) return { icon: 'psychology', item3d: 'edu_psych' };
    if (/law|legal|crim|judge|قانون|جنائ|محام/.test(s)) return { icon: 'law', item3d: 'edu_law' };
    if (/hist|museum|ancient|تاريخ|متحف|آثار/.test(s)) return { icon: 'history', item3d: 'edu_history' };
    if (/defense|tactical|combat|fight|دفاع|تكتيك|قتال/.test(s)) return { icon: 'combat', item3d: 'edu_combat' };
    if (/comp|tech|cyber|hack|code|حاسوب|تقني|برمج/.test(s)) return { icon: 'tech', item3d: 'edu_cs' };
    if (/math|ballistic|general stud|رياضيات|دراسات|باليست/.test(s)) return { icon: 'math', item3d: 'edu_math' };
    if (/command|syndicate|leader|قياد|نقاب|زعيم/.test(s)) return { icon: 'command', item3d: 'edu_command' };
    if (/busi|econ|finan|bank|market|تجار|أعمال|اقتصاد|مال/.test(s)) return { icon: 'business', item3d: 'edu_biz' };
    if (/grocer|shop|store|clerk|بقال|متجر/.test(s)) return { icon: 'grocer', item3d: 'edu_biz' };
    if (/casino|dealer|card|كازينو|موزع/.test(s)) return { icon: 'casino', item3d: 'roulette_wheel' };
    if (/army|military|guard|secur|جيش|عسكر|أمن/.test(s)) return { icon: 'army', item3d: 'edu_combat' };
    if (/edu|teach|univ|school|تعليم|أكاديم/.test(s)) return { icon: 'education', item3d: 'edu_math' };
    return { icon: 'command', item3d: 'edu_command' };
  }

  function resolveRecordIconKey(titleText) {
    return resolveRecordSpec(titleText).icon;
  }

  function resolveScreenKey(raw) {
    var k = String(raw || '').trim().toLowerCase();
    if (SKETCH_AREA_ICONS[k]) return k;
    if (k.indexOf('job') === 0 || /وظيف|عمل/.test(k)) return 'jobs';
    if (k.indexOf('crime') === 0 || /جرائم|جريم/.test(k)) return 'crimes';
    if (k.indexOf('item') === 0 || /عتاد|ترسان/.test(k)) return 'items';
    if (k.indexOf('prop') === 0 || /عقار|مسكن/.test(k)) return 'properties';
    if (k.indexOf('edu') === 0 || /تعليم|جامع/.test(k)) return 'education';
    if (k.indexOf('hosp') === 0 || /مستشف/.test(k)) return 'hospital';
    if (k.indexOf('fact') === 0 || /عائل|نقاب/.test(k)) return 'faction';
    if (k.indexOf('news') === 0 || /صحيف/.test(k)) return 'newspaper';
    if (k.indexOf('elim') === 0 || /تصفي/.test(k)) return 'elimination';
    if (k.indexOf('miss') === 0 || /مهام|عقود/.test(k)) return 'missions';
    if (k.indexOf('mark') === 0 || k.indexOf('bazaar') >= 0 || /سوق|بازار/.test(k)) return 'market';
    if (/بنك/.test(k)) return 'bank';
    if (/نادي|تمرين/.test(k)) return 'gym';
    if (/سجن/.test(k)) return 'jail';
    if (/كازينو/.test(k)) return 'casino';
    if (/هجوم|قتال/.test(k)) return 'attack';
    if (/مشاهير/.test(k)) return 'hof';
    if (/مدين/.test(k)) return 'city';
    return 'home';
  }

  function goToScreen(screenId) {
    var g = window.__zoneGame;
    if (g && typeof g.go === 'function') {
      g.go(screenId);
      return;
    }
    var navBtn = document.querySelector('#zone-area-navigation button[data-zone-screen="' + screenId + '"]');
    if (navBtn) navBtn.click();
  }

  /* 0. Keep watercolor-sketchbook.css (hand-drawn fountain-pen ink & watercolor master layer) last in <head> */
  var headOrderRaf = false;
  function ensureStylesheetLast() {
    var head = document.head;
    if (!head) return;
    var link = head.querySelector('link[href*="watercolor-sketchbook.css"]');
    if (!link) return;
    var sibling = link.nextElementSibling;
    while (sibling) {
      if (sibling.tagName === 'STYLE' || (sibling.tagName === 'LINK' && sibling.rel === 'stylesheet')) {
        head.appendChild(link);
        break;
      }
      sibling = sibling.nextElementSibling;
    }
  }
  function scheduleHeadOrder() {
    if (headOrderRaf) return;
    headOrderRaf = true;
    var flush = function () {
      headOrderRaf = false;
      ensureStylesheetLast();
    };
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(flush);
    } else {
      setTimeout(flush, 16);
    }
  }

  /* 0B. Cross-Page Sketchbook Theme Persistence + Auxiliary Toggle (/account & /admin) */
  var restoredGameThemeOnce = false;

  function syncThemePersistenceAndAuxToggle() {
    if (document.documentElement.hasAttribute('data-sketch-mode')) {
      document.documentElement.removeAttribute('data-sketch-mode');
    }

    var isMainGame = Boolean(document.getElementById('dc-root') || document.querySelector('.zone-app'));
    if (isMainGame) {
      var stored = safeGetStoredTheme();
      if (!restoredGameThemeOnce) {
        var g = window.__zoneGame;
        if (g && g.state && typeof g.setState === 'function') {
          restoredGameThemeOnce = true;
          if (stored && g.state.theme !== stored) {
            document.documentElement.setAttribute('data-theme', stored);
            g.setState({ theme: stored });
            return;
          }
        }
      }
      var activeAttr = document.documentElement.getAttribute('data-theme');
      if (activeAttr === 'light' || activeAttr === 'dark') {
        safeStoreTheme(activeAttr);
      }
      return;
    }

    /* Auxiliary pages: /account and /admin */
    var th = currentTheme();
    if (document.documentElement.getAttribute('data-theme') !== th) {
      document.documentElement.setAttribute('data-theme', th);
    }

    var accountLangBtn = document.querySelector('body.zone-account > header > #languageToggle');
    var adminActions = document.querySelector('header.topbar[data-admin-shell] > .top-actions');
    var host = accountLangBtn ? accountLangBtn.parentElement : adminActions;
    if (!host) return;

    var btn = document.getElementById('zwc-aux-theme-toggle');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'zwc-aux-theme-toggle';
      btn.type = 'button';
      btn.className = adminActions ? 'button ghost zwc-aux-theme-btn' : 'zwc-aux-theme-btn';
      btn.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        safeStoreTheme(next);
        syncThemePersistenceAndAuxToggle();
        /* Force atomic style flush so 0ms paints/snapshots never see stale dark-mode transitions */
        void document.documentElement.offsetHeight;
      });
      if (accountLangBtn) {
        host.insertBefore(btn, accountLangBtn);
      } else if (adminActions) {
        adminActions.insertBefore(btn, adminActions.firstElementChild);
      }
    }

    var ar = isAr();
    var dotColor = th === 'dark' ? '#171411' : '#faf5e8';
    var labelText = th === 'dark' ? (ar ? 'داكن' : 'Dark') : (ar ? 'فاتح' : 'Light');
    var titleText = ar ? 'تبديل المظهر' : 'Toggle theme';
    var sig = th + '|' + (ar ? 'ar' : 'en');
    if (btn.getAttribute('data-sig') !== sig) {
      btn.setAttribute('data-sig', sig);
      btn.setAttribute('title', titleText);
      btn.innerHTML =
        '<span class="zwc-aux-theme-dot" style="background:' + dotColor + '"></span>' +
        '<span>' + labelText + '</span>';
    }
  }

  /* 1. Sync Bulletin -> "Current Mission:" & Sidebar "Information" Labels (Fiber-safe) */
  function syncMissionBulletin() {
    var badge = document.querySelector('.zone-topbar .zone-bulletin > span:first-child');
    var infoHead = document.querySelector('aside.zone-sidebar [data-zplayercard="1"] > .zone-panel-heading');
    var ar = isAr();
    if (badge) {
      var targetMission = ar ? 'المهمة الحالية:' : 'Current Mission:';
      if (badge.getAttribute('data-zwc-mission-label') !== targetMission) {
        badge.setAttribute('data-zwc-mission-label', targetMission);
      }
    }
    if (infoHead) {
      var targetInfo = ar ? 'المعلومات' : 'Information';
      if (infoHead.getAttribute('data-zwc-info-label') !== targetInfo) {
        infoHead.setAttribute('data-zwc-info-label', targetInfo);
      }
    }
  }

  /* 2. Sync Charcoal-Header "City Tutorial" / District Guide Card (All 19 Screens Bilingual) */
  var TUTORIAL_COPY = {
    home: {
      titleEn: 'Operative Sketchbook',
      titleAr: 'دفتر العميل',
      bodyEn: 'Your safehouse ledger, live Syndicate Arcade tables, and daily street contracts. Keep your Energy and Nerve bars active and claim your daily objective.',
      bodyAr: 'سجل مخبئك، وطاولات الأركيد المباشرة، وعقود الشارع اليومية. استثمر الطاقة والجرأة وأنجز هدفك اليومي.'
    },
    items: {
      titleEn: 'Items & Armory Guide',
      titleAr: 'دليل العتاد والترسانة',
      bodyEn: 'Inspect your weapons, body armor, medical kits, and boosters. Equip combat gear to raise battle multipliers or inspect 3D models.',
      bodyAr: 'افحص أسلحتك ودروعك وحقائب الإسعاف والمنشطات. جهّز عتاد القتال لرفع قوة الضرر أو استعرض النماذج ثلاثية الأبعاد.'
    },
    city: {
      titleEn: 'City Tutorial',
      titleAr: 'دليل المدينة',
      bodyEn: 'Here you can view all of the locations available to you in Zone City. Tap or pan across the illustrated city map below or open the 3D Tactical Grid to inspect block control.',
      bodyAr: 'هنا يمكنك استعراض جميع مواقع مدينة زون. اسحب أو اضغط على أي دبوس مرسوم على خريطة المدينة المائية أدناه للانتقال فوراً، أو افتح الشبكة ثلاثية الأبعاد لفحص سيطرة العائلات.'
    },
    jobs: {
      titleEn: 'Employment Guide',
      titleAr: 'دليل الوظائف',
      bodyEn: 'Work shifts to earn steady cash and job points. Higher levels unlock better-paying city careers and company specials.',
      bodyAr: 'اشتغل ورديات لكسب راتب ثابت ونقاط وظيفة. المستويات الأعلى تفتح وظائف أفضل ومزايا الشركات الخاصة.'
    },
    bank: {
      titleEn: 'Central Bank Guide',
      titleAr: 'دليل البنك المركزي',
      bodyEn: 'Protect your street cash from muggers by depositing into your vault, locking term CDs, or collecting stock block dividends.',
      bodyAr: 'احمِ أموالك من النشل عبر إيداعها في خزنة البنك، أو استثمارها في شهادات الإيداع وعوائد الأسهم.'
    },
    gym: {
      titleEn: 'Gym Training Guide',
      titleAr: 'دليل النادي الرياضي',
      bodyEn: 'Spend Energy to train Strength, Defense, Speed, and Dexterity. Higher Happiness boosts every rep and unlocks elite gyms.',
      bodyAr: 'اصرف الطاقة لتدريب القوة والدفاع والسرعة والرشاقة. المعنويات المرتفعة تضاعف مكاسب كل تمرين وتفتح أندية النخبة.'
    },
    properties: {
      titleEn: 'Properties & Estates Guide',
      titleAr: 'دليل العقارات والمساكن',
      bodyEn: 'Upgrade your residence to raise maximum Happiness, boost gym training efficiency, and hire estate staff.',
      bodyAr: 'طوّر مسكنك لرفع الحد الأقصى للمعنويات، وزيادة كفاءة التدريب في النادي، وتوظيف طاقم العقار.'
    },
    education: {
      titleEn: 'Education & Courses Guide',
      titleAr: 'دليل التعليم والدورات',
      bodyEn: 'Enroll in academic courses to unlock permanent passive bonuses across combat, medical care, crime, and income.',
      bodyAr: 'سجّل في الدورات الأكاديمية لفتح مزايا دائمة في القتال والإسعاف والجرائم ومضاعفة الدخل.'
    },
    crimes: {
      titleEn: 'Street Crimes Guide',
      titleAr: 'دليل جرائم الشوارع',
      bodyEn: 'Spend Nerve to run street operations. Successful hits build cash and Crime XP to unlock higher-stakes syndicate rackets.',
      bodyAr: 'اصرف الجرأة لتنفيذ عمليات الشارع. النجاح يمنحك النقود وخبرة الجريمة لفتح فئات أعلى خطورة وعائداً.'
    },
    missions: {
      titleEn: 'Missions & Contracts Guide',
      titleAr: 'دليل المهام والعقود',
      bodyEn: 'Complete street milestones across crimes, gym sessions, shifts, and combat to claim cash and points.',
      bodyAr: 'أنجز العقود الميدانية في الجرائم والتدريب والورديات والقتال لاستلام مكافآت النقد والنقاط.'
    },
    newspaper: {
      titleEn: 'City Newspaper Guide',
      titleAr: 'دليل صحيفة المدينة',
      bodyEn: 'Track live syndicate headlines, market movers, active bounties, encrypted mail, and street channels.',
      bodyAr: 'تابع عناوين المدينة المباشرة، وتحركات الأسعار، والمكافآت المرصودة، والرسائل، وقنوات المحادثة.'
    },
    jail: {
      titleEn: 'City Jail Guide',
      titleAr: 'دليل سجن المدينة',
      bodyEn: 'Spend Nerve to bust fellow operatives out of custody for XP, or pay cash bail for immediate release.',
      bodyAr: 'اصرف الجرأة لتهريب السجناء وكسب الخبرة، أو ادفع الكفالة النقدية للإفراج الفوري.'
    },
    hospital: {
      titleEn: 'Hospital Ward Guide',
      titleAr: 'دليل المستشفى',
      bodyEn: 'Recover Life after heavy firefights or failed heists using medical kits, blood bags, or ward care.',
      bodyAr: 'استعد صحتك بعد المعارك أو العمليات الفاشلة باستخدام حقائب الإسعاف أو أكياس الدم أو الرعاية الطبية.'
    },
    casino: {
      titleEn: 'Grand Casino Guide',
      titleAr: 'دليل الكازينو الكبير',
      bodyEn: 'Wager cash at High-Low, Blackjack 21, European Roulette, and progressive Jackpot Slots.',
      bodyAr: 'راهن بنقودك على طاولات أعلى-أدنى، وبلاك جاك 21، والروليت الأوروبي، وماكينات الجائزة الكبرى.'
    },
    hof: {
      titleEn: 'Hall of Fame Guide',
      titleAr: 'دليل قاعة المشاهير',
      bodyEn: 'Compare top Zone City operatives ranked by level, total battle stats, networth, and syndicate honors.',
      bodyAr: 'استعرض نخبة عملاء مدينة زون مرتّبين حسب المستوى ومجموع الصفات القتالية والثروة والأوسمة.'
    },
    faction: {
      titleEn: 'My Faction Guide',
      titleAr: 'دليل العائلة',
      bodyEn: 'Coordinate organized crimes, extend attack chains, claim territory rackets, and unlock shared family perks.',
      bodyAr: 'نسّق الجرائم المنظمة، ومدّد سلاسل الهجوم، وسيطر على عوائد الأراضي لفتح ترقيات العائلة المشتركة.'
    },
    elimination: {
      titleEn: 'Elimination Turf War Guide',
      titleAr: 'دليل حرب التصفيات',
      bodyEn: 'Hospitalize rival syndicate operatives to score points for your crew before the elimination round closes.',
      bodyAr: 'أدخل خصوم العائلات المنافسة إلى المستشفى لتسجيل النقاط لصالح فريقك قبل انتهاء الجولة.'
    },
    attack: {
      titleEn: 'Combat & Attack Guide',
      titleAr: 'دليل القتال والهجوم',
      bodyEn: 'Spend 25 Energy per fight. Tune ammo, weapon mods, and anatomical hitboxes to defeat rivals, mug cash, or build chain hits.',
      bodyAr: 'يستهلك كل هجوم 25 طاقة. اضبط الذخيرة وتعديلات السلاح ومناطق التصويب لهزيمة الخصوم أو النشل أو بناء السلسلة.'
    },
    market: {
      titleEn: 'Item Market Guide',
      titleAr: 'دليل سوق العتاد',
      bodyEn: 'Trade weapons, armor, medical supplies, and boosters across live street listings and player bazaars.',
      bodyAr: 'تاجر بالأسلحة والدروع والإمدادات الطبية والمنشطات عبر عروض السوق المباشرة وبازارات اللاعبين.'
    }
  };

  var SCREEN_TITLE_FALLBACK_EN = {
    hof: 'Hall of Fame Guide',
    items: 'Items & Armory Guide',
    jobs: 'Employment Guide',
    properties: 'Properties Guide',
    crimes: 'Crimes Guide',
    missions: 'Missions Guide',
    newspaper: 'Newspaper Guide',
    elimination: 'Elimination Guide',
    market: 'Item Market Guide'
  };

  function syncTutorialBanner() {
    var staleCard = document.getElementById('zwc-tutorial-card');
    if (staleCard) staleCard.remove();
    return;
    var main = document.getElementById('zone-main');
    if (!main) return;
    var heading = main.querySelector('.zone-page-heading');
    if (!heading) return;

    var screen = main.getAttribute('data-zone-screen') || 'home';
    var ar = isAr();
    var subP = heading.querySelector(':scope > p, :scope > span');
    var fallbackBody = subP ? subP.textContent.trim() : '';
    var spec = TUTORIAL_COPY[screen];
    var fallbackTitleEn =
      SCREEN_TITLE_FALLBACK_EN[screen] ||
      (screen.charAt(0).toUpperCase() + screen.slice(1).replace(/[-_]+/g, ' ') + ' Guide');
    var title = spec
      ? (ar ? spec.titleAr : spec.titleEn)
      : (ar ? 'دليل المنطقة' : fallbackTitleEn);
    var body = spec ? (ar ? spec.bodyAr : spec.bodyEn) : fallbackBody;
    if (!body) return;

    heading.setAttribute('data-zwc-enhanced', '1');
    var card = document.getElementById('zwc-tutorial-card');
    var sig = screen + '|' + (ar ? 'ar' : 'en') + '|' + body;
    if (card && card.getAttribute('data-sig') === sig && card.previousElementSibling === heading) {
      return;
    }
    if (card) card.remove();

    card = document.createElement('section');
    card.id = 'zwc-tutorial-card';
    card.className = 'zwc-tutorial-card';
    card.setAttribute('data-sig', sig);
    card.innerHTML =
      '<div class="zwc-tutorial-head">' +
        '<span class="zwc-tutorial-title">' +
          '<svg width="16" height="18" viewBox="0 0 18 20" fill="none" aria-hidden="true">' +
            '<path d="M9 2C5.7 2 3.2 4.5 3.2 7.6C3.2 9.7 4.4 11.4 6.1 12.4V14.8H11.9V12.4C13.6 11.4 14.8 9.7 14.8 7.6C14.8 4.5 12.3 2 9 2Z" fill="#f3cf7a" fill-opacity="0.38" stroke="#f7f1e3" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<path d="M6.8 17.4H11.2" stroke="#f7f1e3" stroke-width="1.6" stroke-linecap="round"/>' +
          '</svg>' +
          '<span>' + title + '</span>' +
        '</span>' +
      '</div>' +
      '<div class="zwc-tutorial-body">' + body + '</div>';

    heading.insertAdjacentElement('afterend', card);
  }

  /* 3. Sync Sidebar & Quick-Action Sovereign Metallic Crests + Education/Jobs 3D Turntables */
  function syncSketchIconsAndArt() {
    ensureGlobalMetallicDefs();
    var mainElForCleanup = document.getElementById('zone-main');
    var activeScrForCleanup = mainElForCleanup ? (mainElForCleanup.getAttribute('data-zone-screen') || '') : '';
    if (activeScrForCleanup !== 'hof') {
      var staleHof = document.getElementById('zwc-hof-3d-hero');
      if (staleHof) staleHof.remove();
    }
    if (activeScrForCleanup !== 'newspaper') {
      var stalePress = document.getElementById('zwc-press-3d-hero');
      if (stalePress) stalePress.remove();
    }
    /* Sidebar Areas (matches both zaaa-vivid-svg and zaaa-duotone-svg) */
    var navBtns = document.querySelectorAll('aside.zone-sidebar #zone-area-navigation button[data-zone-screen]');
    for (var i = 0; i < navBtns.length; i++) {
      var iconBox = navBtns[i].querySelector('.zone-nav-icon');
      if (!iconBox) continue;
      iconBox.setAttribute('data-zwc-icon', '1');
      var key = resolveScreenKey(navBtns[i].getAttribute('data-zone-screen'));
      var existing = iconBox.querySelector('svg.zaaa-vivid-svg, svg.zaaa-duotone-svg, svg.zwc-sketch-ico');
      if (existing && existing.getAttribute('data-zwc-ink') !== key) {
        var tmp = document.createElement('div');
        tmp.innerHTML = SKETCH_AREA_ICONS[key] || SKETCH_AREA_ICONS.home;
        var nextSvg = tmp.firstElementChild;
        if (nextSvg) {
          existing.setAttribute('data-zwc-ink', key);
          existing.setAttribute('data-zwc-icon', '1');
          existing.setAttribute('viewBox', '0 0 24 24');
          existing.innerHTML = nextSvg.innerHTML;
        }
      }
    }

    /* Home Quick Actions & City Directory Hand-Inked Watercolor Icons */
    var surfaceIcons = document.querySelectorAll(
      '#zone-main .zone-quick-actions > button .zone-nav-icon, #zone-main .zone-city-destinations button .zone-city-place-icon, #zone-main .zone-city-destinations button .zone-nav-icon'
    );
    for (var si = 0; si < surfaceIcons.length; si++) {
      var sBox = surfaceIcons[si];
      sBox.setAttribute('data-zwc-icon', '1');
      var hostBtn = sBox.closest('button');
      var rawKey =
        sBox.getAttribute('data-zfx-duotone') ||
        sBox.getAttribute('data-zfx-city-icon') ||
        (hostBtn && (hostBtn.getAttribute('data-zone-destination') || hostBtn.getAttribute('data-zone-location'))) ||
        (hostBtn && hostBtn.querySelector('strong') && hostBtn.querySelector('strong').textContent) ||
        'home';
      var sKey = resolveScreenKey(rawKey);
      var sSvg = sBox.querySelector('svg.zfx-duotone-svg, svg.zfx-city-svg, svg.zwc-sketch-ico');
      if (sSvg && sSvg.getAttribute('data-zwc-ink') !== sKey) {
        var sTmp = document.createElement('div');
        sTmp.innerHTML = SKETCH_AREA_ICONS[sKey] || SKETCH_AREA_ICONS.city;
        if (sTmp.firstElementChild) {
          sSvg.classList.add('zwc-sketch-ico');
          sSvg.setAttribute('data-zwc-ink', sKey);
          sSvg.setAttribute('data-zwc-icon', '1');
          sSvg.setAttribute('viewBox', '0 0 24 24');
          sSvg.innerHTML = sTmp.firstElementChild.innerHTML;
        }
      }
    }

    /* Item Market Hand-Inked Gouache Item Icons + 3D Orbit Studio Buttons */
    var marketRows = document.querySelectorAll('#zone-main[data-zone-screen="market"] .zone-table-row');
    for (var mi = 0; mi < marketRows.length; mi++) {
      var mRow = marketRows[mi];
      var mIconSpan = mRow.querySelector(':scope > div:first-child > span:first-child');
      if (!mIconSpan) continue;
      var mTextWrap = mIconSpan.nextElementSibling;
      var mName = mTextWrap && mTextWrap.children[0] ? mTextWrap.children[0].textContent : '';
      var mType = mTextWrap && mTextWrap.children[1] ? mTextWrap.children[1].textContent : '';
      var mKey = resolveItemIconKey(mName, mType);
      var mSpec3d = resolveCatalog3DSpec(mName, mType);
      var mExisting = mIconSpan.querySelector('svg.zwc-sketch-ico');
      if (!mExisting || mExisting.getAttribute('data-zwc-market-ico') !== mKey) {
        if (mExisting) mExisting.remove();
        var mTmp = document.createElement('div');
        mTmp.innerHTML = SKETCH_ITEM_ICONS[mKey] || SKETCH_ITEM_ICONS.rifle;
        var mSvg = mTmp.firstElementChild;
        if (mSvg) {
          mSvg.setAttribute('data-zwc-market-ico', mKey);
          mSvg.setAttribute('data-zwc-ink', mKey);
          mIconSpan.setAttribute('data-zwc-enhanced', '1');
          mIconSpan.appendChild(mSvg);
        }
      }
      var mActCol = mRow.querySelector(':scope > div:last-child');
      if (mActCol && !mActCol.querySelector('.zwc-market-3d-btn')) {
        var mBtn3d = document.createElement('button');
        mBtn3d.type = 'button';
        mBtn3d.className = 'zwc-edu-3d-btn zwc-market-3d-btn';
        mBtn3d.setAttribute('data-zwc-inspect-3d', mSpec3d.id);
        mBtn3d.setAttribute('data-zwc-cat', mSpec3d.cat);
        mBtn3d.setAttribute('data-zwc-label', mName.replace(/"/g, ''));
        mBtn3d.textContent = isAr() ? 'فحص 3D' : '360° 3D';
        mActCol.insertBefore(mBtn3d, mActCol.firstChild);
      }
    }

    /* Items Catalog Rows (Non-Thumbnail Items Get Distinct Sovereign Metallic Medallions) */
    var invRows = document.querySelectorAll('#zone-main[data-zone-screen="items"] .zone-inventory-row');
    for (var ir = 0; ir < invRows.length; ir++) {
      var invThumb = invRows[ir].querySelector('.zone-item-thumbnail');
      if (!invThumb || invThumb.querySelector('img')) continue;
      var invTextBox = invThumb.nextElementSibling;
      var invName = invTextBox && invTextBox.children[0] ? invTextBox.children[0].textContent : '';
      var invMeta = invTextBox && invTextBox.children[1] ? invTextBox.children[1].textContent : '';
      var invIconKey = resolveItemIconKey(invName, invMeta);
      var invCrest = invThumb.querySelector('svg.zwc-sketch-ico');
      if (!invCrest || invCrest.getAttribute('data-zwc-inv-ico') !== invIconKey) {
        if (invCrest) invCrest.remove();
        var invTmp = document.createElement('div');
        invTmp.innerHTML = SKETCH_ITEM_ICONS[invIconKey] || SKETCH_ITEM_ICONS.command;
        var nextInvSvg = invTmp.firstElementChild;
        if (nextInvSvg) {
          nextInvSvg.setAttribute('data-zwc-inv-ico', invIconKey);
          nextInvSvg.setAttribute('data-zwc-ink', invIconKey);
          invThumb.setAttribute('data-zwc-enhanced', '1');
          invThumb.appendChild(nextInvSvg);
        }
      }
    }

    /* Items Inspector: Keep native 3D / artwork visible when WebGL is available; only show 2D plate if WebGL unavailable */
    var itemInspector = document.querySelector('#zone-main[data-zone-screen="items"] .zone-item-inspector');
    var mountedInspector3d = false;
    var webglOk = hasWebglSupport();
    if (itemInspector) {
      var itemStage = itemInspector.querySelector('.zone-item-stage');
      var hasWeaponIframe = Boolean(itemStage && itemStage.querySelector('iframe#zone-item-3d'));
      var headingSpans = itemInspector.querySelectorAll('.zone-panel-heading span');
      var selNameTxt = headingSpans[0] ? headingSpans[0].textContent : '';
      var selTypeTxt = headingSpans[headingSpans.length - 1] ? headingSpans[headingSpans.length - 1].textContent : '';
      var existingStage3d = itemStage ? itemStage.querySelector('.zwc-item-stage-3d') : null;

      if (itemStage && !hasWeaponIframe && !webglOk) {
        var cSpec = resolveCatalog3DSpec(selNameTxt, selTypeTxt);
        itemInspector.setAttribute('data-zwc-has-3d-stage', '1');
        var nativeFallbackDiv = itemStage.querySelector(':scope > div:not(.zwc-item-stage-3d)');
        if (nativeFallbackDiv) nativeFallbackDiv.style.display = 'none';

        var stageSig = cSpec.id + '|' + (isAr() ? 'ar' : 'en');
        if (!existingStage3d || existingStage3d.getAttribute('data-sig') !== stageSig) {
          if (existingStage3d) existingStage3d.remove();
          existingStage3d = document.createElement('div');
          existingStage3d.className = 'zwc-item-stage-3d';
          existingStage3d.setAttribute('data-sig', stageSig);
          var itemIcoKey = resolveItemIconKey(selNameTxt, selTypeTxt);
          var itemIcoSvg = SKETCH_ITEM_ICONS[itemIcoKey] || SKETCH_ITEM_ICONS.medkit || SKETCH_ITEM_ICONS.command;
          existingStage3d.innerHTML =
            '<div class="zwc-item-2d-plate">' +
              '<div class="zwc-item-2d-emblem" aria-hidden="true">' + itemIcoSvg + '</div>' +
            '</div>';
          itemStage.appendChild(existingStage3d);
          mountedInspector3d = true;
        }
      } else if (itemInspector) {
        itemInspector.removeAttribute('data-zwc-has-3d-stage');
        var restoredNative = itemStage ? itemStage.querySelector(':scope > div:not(.zwc-item-stage-3d)') : null;
        if (restoredNative && restoredNative.style.display === 'none') restoredNative.style.display = '';
        if (existingStage3d) existingStage3d.remove();
      }
    }

    /* Clean stale inline hero overlays and any legacy .zwc-edu-3d-btn triggers on Education & Jobs */
    var staleInlineHeroes = document.querySelectorAll('#zwc-edu-3d-hero, #zwc-hof-3d-hero, #zwc-press-3d-hero, .zwc-edu-3d-wrap, .zwc-prop-3d-overlay, .zwc-crime-3d-showcase, .zwc-elim-3d-stage, .zwc-inspect-3d-trigger');
    for (var shIdx = 0; shIdx < staleInlineHeroes.length; shIdx++) {
      staleInlineHeroes[shIdx].remove();
    }

    if (mountedInspector3d && window.ZoneEcs3D && typeof window.ZoneEcs3D.scan === 'function') {
      window.ZoneEcs3D.scan(document.getElementById('zone-main') || document);
    }

    /* Properties Screen: Preserve native 1:1 4x2 atlas slicing (no brittle /p_shack.jpg/ overwrite) & delegate safehouse sync to g.pushSafehouse() */
    var propScreenActive = Boolean(document.querySelector('#zone-main[data-zone-screen="properties"]'));
    if (!propScreenActive && window.__zwcPreviewedProperty) {
      window.__zwcPreviewedProperty = null;
    }

    var currentPropPanel = document.querySelector('#zone-main .zone-current-property');
    if (currentPropPanel) {
      var curH2 = currentPropPanel.querySelector('h2');
      var curTitle = curH2 ? curH2.textContent.trim() : '';
      var curSpec = (window.__zwcPreviewedProperty && window.__zwcPreviewedProperty.spec)
        ? window.__zwcPreviewedProperty.spec
        : resolveProperty3DSpec(curTitle, -1);
      currentPropPanel.setAttribute('data-zwc-prop-spec', curSpec);
    }

    var propCards = document.querySelectorAll('#zone-main article.zone-property-dossier');
    for (var pci = 0; pci < propCards.length; pci++) {
      var pCard = propCards[pci];
      var pH3 = pCard.querySelector('h3');
      var pTitle = pH3 ? pH3.textContent.trim() : '';
      var pSpec = resolveProperty3DSpec(pTitle, pci);
      pCard.setAttribute('data-zwc-prop-spec', pSpec);
      pCard.setAttribute('data-zwc-prop-title', pTitle);
      if (window.__zwcPreviewedProperty && window.__zwcPreviewedProperty.spec === pSpec) {
        pCard.setAttribute('data-zwc-previewing', '1');
      } else {
        pCard.removeAttribute('data-zwc-previewing');
      }
    }

    var pushDirectSafehouseFrame = function (shFrameEl) {
      if (!shFrameEl || !shFrameEl.contentWindow) return;
      var g = window.__zoneGame;
      var targetSpec = (window.__zwcPreviewedProperty && window.__zwcPreviewedProperty.spec) || '';
      var targetTitle = (window.__zwcPreviewedProperty && window.__zwcPreviewedProperty.title) || '';
      if (!targetSpec && g && g.state && g.state.safehouseId) {
        targetSpec = resolveProperty3DSpec(g.state.safehouseId, -1);
        targetTitle = String(g.state.safehouseId);
      }
      if (g && typeof g.pushSafehouse === 'function') {
        g._safehouseSig = '';
        try { g.pushSafehouse(); } catch (_) {}
      }
      if (targetSpec) {
        shFrameEl.setAttribute('data-zwc-synced-spec', targetSpec);
        var shToolbarStrong = document.querySelector('.zone-safehouse-toolbar strong');
        if (shToolbarStrong && targetTitle) {
          shToolbarStrong.textContent = (isAr() ? 'داخل المخبأ · ' : 'Inside the safehouse · ') + targetTitle;
        }
      }
    };

    var shFrame = document.getElementById('zone-safehouse-frame');
    if (shFrame) {
      var desiredSpec = (window.__zwcPreviewedProperty && window.__zwcPreviewedProperty.spec)
        || (window.__zoneGame && window.__zoneGame.state && window.__zoneGame.state.safehouseId
          ? resolveProperty3DSpec(window.__zoneGame.state.safehouseId, -1)
          : '');
      if (!shFrame.__zwcSafehouseBound) {
        shFrame.__zwcSafehouseBound = true;
        shFrame.addEventListener('load', function () {
          pushDirectSafehouseFrame(shFrame);
          setTimeout(function () { pushDirectSafehouseFrame(shFrame); }, 160);
          setTimeout(function () { pushDirectSafehouseFrame(shFrame); }, 420);
        });
      }
      if (desiredSpec && shFrame.getAttribute('data-zwc-synced-spec') !== desiredSpec) {
        pushDirectSafehouseFrame(shFrame);
        setTimeout(function () { pushDirectSafehouseFrame(shFrame); }, 140);
        setTimeout(function () { pushDirectSafehouseFrame(shFrame); }, 360);
      }
    }
    if (!window.__zwcSafehouseMsgBound) {
      window.__zwcSafehouseMsgBound = true;
      window.addEventListener('message', function (ev) {
        if (ev && ev.data && ev.data.type === 'zone:safehouse-ready') {
          var liveFrame = document.getElementById('zone-safehouse-frame');
          if (liveFrame) pushDirectSafehouseFrame(liveFrame);
        }
      });
    }

    /* Hand-Drawn Ink & Watercolor Scene Cover Over Inline .z3d-action-stage Banners -> Click Opens 3D! */
    var syncStageLockClasses = function (stageNode, unlocked) {
      if (!stageNode || !stageNode.classList) return;
      if (unlocked) {
        stageNode.classList.remove('zwc-3d-locked');
        stageNode.classList.add('zwc-3d-unlocked');
        if (stageNode.parentElement && stageNode.parentElement.classList) {
          stageNode.parentElement.classList.remove('zwc-stage-host-locked');
          stageNode.parentElement.classList.add('zwc-stage-host-unlocked');
        }
      } else {
        stageNode.classList.add('zwc-3d-locked');
        stageNode.classList.remove('zwc-3d-unlocked');
        if (stageNode.parentElement && stageNode.parentElement.classList) {
          stageNode.parentElement.classList.add('zwc-stage-host-locked');
          stageNode.parentElement.classList.remove('zwc-stage-host-unlocked');
        }
      }
    };

    var resolveStageActivePropertySpec = function (stageNode) {
      if (propScreenActive && window.__zwcPreviewedProperty && window.__zwcPreviewedProperty.spec) {
        return window.__zwcPreviewedProperty.spec;
      }
      var g = window.__zoneGame;
      if (propScreenActive && g && g.state && g.state.safehouseId) {
        return resolveProperty3DSpec(g.state.safehouseId, -1);
      }
      var pillEl = stageNode.parentElement ? stageNode.parentElement.querySelector('.zab-stage-pill') : null;
      if (pillEl && pillEl.textContent) {
        var fromPill = resolveProperty3DSpec(pillEl.textContent, -1);
        if (fromPill !== 'prop_shack' || /shack|كوخ/i.test(pillEl.textContent)) return fromPill;
      }
      if (g && g.p && g.p.prop) {
        var fromPlayerProp = resolveProperty3DSpec(g.p.prop, -1);
        if (fromPlayerProp !== 'prop_shack' || /shack|كوخ/i.test(String(g.p.prop))) return fromPlayerProp;
      }
      var eraAttr = Number(stageNode.getAttribute('data-z3d-era') || 0);
      if (eraAttr >= 1) {
        var eraSpecs = ['prop_shack', 'prop_apt', 'prop_safehouse', 'prop_villa', 'prop_penthouse', 'prop_compound'];
        return eraSpecs[Math.min(6, eraAttr) - 1] || 'prop_shack';
      }
      return 'prop_shack';
    };

    var STAGE_COVERS = {
      'safehouse-empire': { art: '/assets/ui/watercolor-art/city-panorama.webp', en: 'Enter 3D Safehouse', ar: 'ادخل المخبأ 3D' },
      'heist-breach': { art: '/assets/ui/watercolor-art/arcade-heist.webp', en: 'Inspect in 3D', ar: 'معاينة الخزنة 3D' },
      'gym-ironpit': { art: '/assets/ui/watercolor-art/arcade-heavybag.webp', en: 'Open 3D Gym', ar: 'افتح الصالة 3D' },
      'combat-arena': { art: '/assets/ui/motion-art/hero-syndicate-turf.webp', en: 'Open 3D Arena', ar: 'افتح الحلبة 3D' },
      'city-wheels-race': { art: '/assets/ui/watercolor-art/arcade-getaway.webp', en: 'Open 3D Track', ar: 'افتح المسار 3D' },
      'casino-royale': { art: '/assets/ui/watercolor-art/arcade-casino.webp', en: 'Open 3D Table', ar: 'افتح الطاولة 3D' },
      'paperdoll-armory': { art: '/assets/ui/watercolor-art/arcade-heist.webp', en: 'Inspect in 3D', ar: 'معاينة العتاد 3D' }
    };
    var inlineStages = document.querySelectorAll('#zone-main .z3d-action-stage:not(.z3d-char-turntable-stage)');
    var coverLang = isAr() ? 'ar' : 'en';
    var autoUnlockStages = false;
    for (var isi = 0; isi < inlineStages.length; isi++) {
      var stEl = inlineStages[isi];
      var stKind = stEl.getAttribute('data-z3d-stage') || 'safehouse-empire';
      var stSub = stEl.getAttribute('data-z3d-submode') || '';
      var stagePropSpec = '';
      if (stKind === 'safehouse-empire' && stSub !== 'academy' && stSub !== 'medbay') {
        stagePropSpec = resolveStageActivePropertySpec(stEl);
        if (stEl.getAttribute('data-z3d-property') !== stagePropSpec) {
          stEl.setAttribute('data-z3d-property', stagePropSpec);
          if (stEl.getAttribute('data-zwc-3d-unlocked') === '1' && window.ZoneEcs3D && typeof window.ZoneEcs3D.updateStageState === 'function') {
            window.ZoneEcs3D.updateStageState('safehouse-empire', { propertyId: stagePropSpec });
          }
        }
      }
      if (webglOk || stEl.getAttribute('data-zwc-3d-unlocked') === '1') {
        if (stEl.getAttribute('data-zwc-3d-unlocked') !== '1') {
          stEl.setAttribute('data-zwc-3d-unlocked', '1');
          autoUnlockStages = true;
        }
        syncStageLockClasses(stEl, true);
        var staleGate = stEl.querySelector('.zwc-handdrawn-3d-gate');
        if (staleGate) staleGate.remove();
        continue;
      }
      syncStageLockClasses(stEl, false);
      var covSpec = STAGE_COVERS[stKind] || STAGE_COVERS['safehouse-empire'];
      var coverArtSrc = stagePropSpec ? buildPropertySketchArtDataUri(stagePropSpec) : covSpec.art;
      var coverBtnText = (stSub === 'academy' || stSub === 'medbay')
        ? (coverLang === 'ar' ? 'معاينة 3D' : 'Inspect in 3D')
        : (coverLang === 'ar' ? covSpec.ar : covSpec.en);
      var existingCov = stEl.querySelector('.zwc-handdrawn-3d-gate');
      if (!existingCov || existingCov.getAttribute('data-lang') !== coverLang || existingCov.getAttribute('data-prop-spec') !== stagePropSpec) {
        if (existingCov) existingCov.remove();
        existingCov = document.createElement('div');
        existingCov.className = 'zwc-handdrawn-3d-gate';
        existingCov.setAttribute('data-lang', coverLang);
        existingCov.setAttribute('data-prop-spec', stagePropSpec);
        existingCov.innerHTML =
          '<img class="zwc-gate-art" src="' + coverArtSrc + '" alt="" loading="lazy" decoding="async">' +
          '<div class="zwc-gate-scrim">' +
            '<button type="button" class="zwc-gate-open-btn" data-zwc-unlock-stage="1">' +
              '<span>' + coverBtnText + '</span>' +
            '</button>' +
          '</div>';
        stEl.appendChild(existingCov);
      }
    }
    if (autoUnlockStages && window.ZoneEcs3D && typeof window.ZoneEcs3D.scan === 'function') {
      window.ZoneEcs3D.scan(document.getElementById('zone-main') || document);
    }

    /* Hall of Fame & Elimination Offline Showcase Rows (Pure Clean Table Rows, Zero Cartoon 3D Banners) */
    var hofTablePanel = document.querySelector('#zone-main[data-zone-screen="hof"] .zone-panel[data-zscroll="1"]');
    if (hofTablePanel) {
      var realHofRows = hofTablePanel.querySelectorAll(':scope > .zone-table-row');
      var fallbackRoster = hofTablePanel.querySelector('.zwc-hof-showcase-roster');
      if (realHofRows.length > 0 && fallbackRoster) fallbackRoster.style.display = 'none';
    }

    var flatNewsImg = document.querySelector('#zone-main[data-zone-screen="newspaper"] .zone-empty-state img[src*="newspaper.svg"]');
    if (flatNewsImg) {
      flatNewsImg.style.display = 'none';
      if (!flatNewsImg.parentElement.querySelector('.zwc-press-empty-crest')) {
        var pCrest = document.createElement('span');
        pCrest.className = 'zwc-press-empty-crest';
        pCrest.innerHTML = SKETCH_AREA_ICONS.newspaper;
        flatNewsImg.parentElement.insertBefore(pCrest, flatNewsImg);
      }
    }

    if (!document.__zwcEdu3dClickBound) {
      document.__zwcEdu3dClickBound = true;
      document.addEventListener('click', function (ev) {
        var gateBtn = ev.target && ev.target.closest ? ev.target.closest('[data-zwc-unlock-stage]') : null;
        if (gateBtn) {
          ev.preventDefault();
          ev.stopPropagation();
          var hostStage = gateBtn.closest('.z3d-action-stage');
          if (hostStage) {
            hostStage.setAttribute('data-zwc-3d-unlocked', '1');
            hostStage.classList.remove('zwc-3d-locked');
            hostStage.classList.add('zwc-3d-unlocked');
            if (hostStage.parentElement && hostStage.parentElement.classList) {
              hostStage.parentElement.classList.remove('zwc-stage-host-locked');
              hostStage.parentElement.classList.add('zwc-stage-host-unlocked');
            }
            var gate = hostStage.querySelector('.zwc-handdrawn-3d-gate');
            if (gate) gate.remove();
            if (window.ZoneEcs3D && typeof window.ZoneEcs3D.scan === 'function') {
              window.ZoneEcs3D.scan(hostStage.parentElement || document);
            }
          }
          return;
        }
        /* Properties Screen: Clicking "Preview 3D house" / "Enter safehouse" OR clicking property artwork updates 2D & 3D preview distinctly! */
        var propPreviewClick = ev.target && ev.target.closest
          ? ev.target.closest('article.zone-property-dossier .zone-enter-house, article.zone-property-dossier .zone-property-art')
          : null;
        if (propPreviewClick) {
          var dossierCard = propPreviewClick.closest('article.zone-property-dossier');
          if (dossierCard) {
            var pSpecAttr = dossierCard.getAttribute('data-zwc-prop-spec') || resolveProperty3DSpec((dossierCard.querySelector('h3') || {}).textContent || '', -1);
            var pTitleAttr = dossierCard.getAttribute('data-zwc-prop-title') || ((dossierCard.querySelector('h3') || {}).textContent || pSpecAttr).trim();
            window.__zwcPreviewedProperty = { spec: pSpecAttr, title: pTitleAttr };
            var allPropStages = document.querySelectorAll('#zone-main [data-z3d-stage="safehouse-empire"]');
            for (var psi = 0; psi < allPropStages.length; psi++) {
              allPropStages[psi].setAttribute('data-z3d-property', pSpecAttr);
            }
            if (window.ZoneEcs3D && typeof window.ZoneEcs3D.updateStageState === 'function') {
              window.ZoneEcs3D.updateStageState('safehouse-empire', { propertyId: pSpecAttr });
            }
            if (propPreviewClick.classList && propPreviewClick.classList.contains('zone-property-art') && window.ZoneEcs3D && typeof window.ZoneEcs3D.inspectItem === 'function') {
              window.ZoneEcs3D.inspectItem(pSpecAttr, { category: 'property', rarity: 'legendary', title: pTitleAttr });
            }
            setTimeout(syncSketchIconsAndArt, 30);
            setTimeout(syncSketchIconsAndArt, 220);
          }
        }
        /* Auto-unlock only the clicked Casino card's 3D stage (not all 3 simultaneously!) */
        var casinoAct = ev.target && ev.target.closest ? ev.target.closest('[data-roulette-bet], [data-slots-spin], [data-casino-table] button, [data-zct-act]') : null;
        if (casinoAct) {
          var cardHost = casinoAct.closest('.zct-table-card, .zct-roulette-salon, [data-casino-table], section, article') || document.getElementById('zone-main');
          var casStages = cardHost ? cardHost.querySelectorAll('.z3d-action-stage') : [];
          for (var cs = 0; cs < casStages.length; cs++) {
            casStages[cs].setAttribute('data-zwc-3d-unlocked', '1');
            casStages[cs].classList.remove('zwc-3d-locked');
            casStages[cs].classList.add('zwc-3d-unlocked');
            if (casStages[cs].parentElement && casStages[cs].parentElement.classList) {
              casStages[cs].parentElement.classList.remove('zwc-stage-host-locked');
              casStages[cs].parentElement.classList.add('zwc-stage-host-unlocked');
            }
            var cg = casStages[cs].querySelector('.zwc-handdrawn-3d-gate');
            if (cg) cg.remove();
          }
          if (casStages.length > 0 && window.ZoneEcs3D && typeof window.ZoneEcs3D.scan === 'function') {
            window.ZoneEcs3D.scan(cardHost);
          }
        }
        var btn = ev.target && ev.target.closest ? ev.target.closest('[data-zwc-inspect-3d]') : null;
        if (!btn) return;
        ev.preventDefault();
        ev.stopPropagation();
        var itemId = btn.getAttribute('data-zwc-inspect-3d') || 'edu_command';
        var itemCat = btn.getAttribute('data-zwc-cat') || (/^prop_/.test(itemId) ? 'property' : /^mat_/.test(itemId) ? 'material' : 'enhancer');
        var label = btn.getAttribute('data-zwc-label') || itemId;
        if (window.ZoneEcs3D && typeof window.ZoneEcs3D.inspectItem === 'function') {
          window.ZoneEcs3D.inspectItem(itemId, { category: itemCat, rarity: 'legendary', title: label });
        }
      });
    }

    /* Swap Arcade Key-Art Images to Hand-Drawn Ink & Watercolor Illustrations */
    var artMap = {
      'arcade-getaway.webp': '/assets/ui/watercolor-art/arcade-getaway.webp',
      'arcade-heist.webp': '/assets/ui/watercolor-art/arcade-heist.webp',
      'arcade-casino.webp': '/assets/ui/watercolor-art/arcade-casino.webp',
      'arcade-heavybag.webp': '/assets/ui/watercolor-art/arcade-heavybag.webp'
    };
    var imgs = document.querySelectorAll('#zone-main img.zig-card-art');
    for (var j = 0; j < imgs.length; j++) {
      var src = imgs[j].getAttribute('src') || '';
      for (var file in artMap) {
        if (src.indexOf(file) >= 0 && src !== artMap[file]) {
          imgs[j].setAttribute('src', artMap[file]);
        }
      }
    }

    /* Key of Symbols 6 Hand-Painted Watercolor Teardrop Pins (exact mockup palette) */
    var legendColors = [
      '#3e6fb0', /* Financial - Cobalt Blue */
      '#b85233', /* Administrative - Burnt Terracotta */
      '#dba83b', /* Shopping - Warm Ochre Gold */
      '#6c8c3c', /* Leisure - Olive Moss Green */
      '#2f8b7b', /* Real Estate - Verdigris Teal */
      '#7b4ca0'  /* Miscellaneous - Royal Plum */
    ];
    var legendItems = document.querySelectorAll('#zone-main .zone-city-legend > div');
    for (var li = 0; li < legendItems.length; li++) {
      var item = legendItems[li];
      var pinWrap = item.querySelector('.zwc-legend-teardrop');
      var color = legendColors[li % legendColors.length];
      if (!pinWrap) {
        /* Hide any existing icon span via inline display none without removing React child */
        var firstChild = item.firstElementChild;
        if (firstChild && !firstChild.classList.contains('zwc-legend-teardrop')) {
          firstChild.style.display = 'none';
        }
        var zfxWell = item.querySelector('.zfx-legend-icon-well');
        if (zfxWell) zfxWell.style.display = 'none';
        pinWrap = document.createElement('span');
        pinWrap.className = 'zwc-legend-teardrop';
        pinWrap.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:24px;height:30px;flex:0 0 24px;order:-1;';
        pinWrap.innerHTML = teardropPinSvg(color, '');
        item.appendChild(pinWrap);
      }
    }
  }

  /* 4. Mount Interactive Hand-Painted Watercolor Panorama Stage on City Screen (ALL 18 Districts) */
  var PRIMARY_CITY_PINS = {
    bank: true,
    gym: true,
    crimes: true,
    hospital: true,
    market: true,
    properties: true
  };

  var CITY_PINS = [
    { id: 'bank', screen: 'bank', x: 45, y: 34, color: '#3e6fb0', en: 'Central Bank', ar: 'البنك المركزي', minLv: 1 },
    { id: 'gym', screen: 'gym', x: 28, y: 50, color: '#6c8c3c', en: 'Ironworks Gym', ar: 'النادي الرياضي', minLv: 1 },
    { id: 'crimes', screen: 'crimes', x: 17, y: 70, color: '#b85233', en: 'Harbor Docks', ar: 'مرافئ العمليات', minLv: 1 },
    { id: 'hospital', screen: 'hospital', x: 64, y: 43, color: '#b85233', en: 'City Hospital', ar: 'المستشفى', minLv: 1 },
    { id: 'market', screen: 'market', x: 71, y: 67, color: '#dba83b', en: 'Old Town Market', ar: 'سوق البلدة القديمة', minLv: 1 },
    { id: 'properties', screen: 'properties', x: 86, y: 35, color: '#2f8b7b', en: 'Citadel Estates', ar: 'عقارات القلعة', minLv: 1 },
    { id: 'casino', screen: 'casino', x: 42, y: 27, color: '#7b4ca0', en: 'Grand Casino', ar: 'الكازينو الكبير', minLv: 1 },
    { id: 'education', screen: 'education', x: 64, y: 17, color: '#3e6fb0', en: 'University Hill', ar: 'تلة الجامعة', minLv: 1 },
    { id: 'jail', screen: 'jail', x: 26, y: 18, color: '#b85233', en: 'Fortress Bastion', ar: 'سجن الحصن', minLv: 1 },
    { id: 'jobs', screen: 'jobs', x: 52, y: 61, color: '#dba83b', en: 'River Exchange', ar: 'بورصة الأعمال', minLv: 1 },
    { id: 'home', screen: 'home', x: 76, y: 50, color: '#2f8b7b', en: 'Safehouse', ar: 'المخبأ الآمن', minLv: 1 },
    { id: 'items', screen: 'items', x: 16, y: 47, color: '#dba83b', en: 'Armory Depot', ar: 'مخزن الترسانة', minLv: 1 },
    { id: 'missions', screen: 'missions', x: 33, y: 36, color: '#7b4ca0', en: 'Fixer Contracts', ar: 'عقود العمدة', minLv: 1 },
    { id: 'newspaper', screen: 'newspaper', x: 62, y: 34, color: '#7b4ca0', en: 'City Gazette', ar: 'صحيفة المدينة', minLv: 1 },
    { id: 'faction', screen: 'faction', x: 82, y: 66, color: '#3e6fb0', en: 'Syndicate Hall', ar: 'مقر العائلة', minLv: 1 },
    { id: 'attack', screen: 'attack', x: 31, y: 74, color: '#b85233', en: 'Combat Wharf', ar: 'رصيف القتال', minLv: 1 },
    { id: 'hof', screen: 'hof', x: 54, y: 12, color: '#dba83b', en: 'Hall of Fame', ar: 'قاعة المشاهير', minLv: 1 },
    { id: 'elimination', screen: 'elimination', x: 13, y: 32, color: '#6c8c3c', en: 'Turf Arena', ar: 'ساحة التصفيات', minLv: 1 }
  ];

  var preferredCityView = 'illustrated';

  function upsertThemeParam(rawUrl, theme) {
    if (!rawUrl) return rawUrl;
    var clean = String(rawUrl);
    if (/([?&])theme=[^&#]*/i.test(clean)) {
      return clean.replace(/([?&])theme=[^&#]*/i, '$1theme=' + encodeURIComponent(theme));
    }
    var hashIdx = clean.indexOf('#');
    var base = hashIdx >= 0 ? clean.slice(0, hashIdx) : clean;
    var hash = hashIdx >= 0 ? clean.slice(hashIdx) : '';
    var sep = base.indexOf('?') >= 0 ? '&' : '?';
    return base + sep + 'theme=' + encodeURIComponent(theme) + hash;
  }

  function postThemeToMapIframe(mapFrame, theme) {
    if (!mapFrame || !mapFrame.contentWindow) return;
    try {
      mapFrame.contentWindow.postMessage({ type: 'ZONE_THEME_SYNC', theme: theme }, '*');
    } catch (_) {}
  }

  function syncMapIframeTheme(forceTheme) {
    var theme = (forceTheme === 'light' || forceTheme === 'dark') ? forceTheme : currentTheme();
    var mapFrame = document.getElementById('zone-city-map');
    if (!mapFrame) return;

    var dataSrc = mapFrame.getAttribute('data-map-src');
    if (dataSrc) {
      var nextDataSrc = upsertThemeParam(dataSrc, theme);
      if (nextDataSrc !== dataSrc) {
        mapFrame.setAttribute('data-map-src', nextDataSrc);
      }
    }

    var curSrc = mapFrame.getAttribute('src') || '';
    if (curSrc && curSrc !== 'about:blank' && !/([?&])theme=/i.test(curSrc) && mapFrame.getAttribute('data-zwc-loaded') !== '1') {
      mapFrame.setAttribute('src', upsertThemeParam(curSrc, theme));
    }

    if (!mapFrame.__zwcThemeLoadBound) {
      mapFrame.__zwcThemeLoadBound = true;
      mapFrame.addEventListener('load', function () {
        mapFrame.setAttribute('data-zwc-loaded', '1');
        var liveTheme = currentTheme();
        postThemeToMapIframe(mapFrame, liveTheme);
        setTimeout(function () { postThemeToMapIframe(mapFrame, currentTheme()); }, 140);
        setTimeout(function () { postThemeToMapIframe(mapFrame, currentTheme()); }, 480);
      });
    }

    postThemeToMapIframe(mapFrame, theme);
  }

  function syncModeBarState(stage, view) {
    if (!stage) return;
    var active = view === '3d' ? '3d' : 'illustrated';
    var btns = stage.querySelectorAll('[data-zwc-mode]');
    for (var b = 0; b < btns.length; b++) {
      var mode = btns[b].getAttribute('data-zwc-mode');
      btns[b].setAttribute('aria-pressed', mode === active ? 'true' : 'false');
    }
  }

  function syncCityPanoramaStage() {
    var shell = document.querySelector('#zone-main .zone-city-map-shell');
    if (!shell) return;
    syncMapIframeTheme();

    var ar = isAr();
    var activeView = shell.getAttribute('data-zwc-view');
    if (activeView !== 'illustrated' && activeView !== '3d') {
      activeView = preferredCityView;
      shell.setAttribute('data-zwc-view', activeView);
    }

    var existing = document.getElementById('zwc-city-panorama-stage');
    var langKey = ar ? 'ar' : 'en';
    if (existing && existing.getAttribute('data-lang') === langKey && existing.parentElement === shell) {
      syncModeBarState(existing, activeView);
      return;
    }
    if (existing) existing.remove();

    var stage = document.createElement('div');
    stage.id = 'zwc-city-panorama-stage';
    stage.setAttribute('data-lang', langKey);

    var pinsHtml = '';
    for (var i = 0; i < CITY_PINS.length; i++) {
      var p = CITY_PINS[i];
      var label = ar ? p.ar : p.en;
      var primaryAttr = PRIMARY_CITY_PINS[p.id] ? ' data-zwc-primary="1"' : '';
      pinsHtml +=
        '<button type="button" class="zwc-map-pin" data-zwc-go="' + p.screen + '"' + primaryAttr + ' style="left:' + p.x + '%;top:' + p.y + '%" title="' + label + '" aria-label="' + label + '">' +
          teardropPinSvg(p.color, '') +
          '<span class="zwc-map-pin-tag">' + label + '</span>' +
        '</button>';
    }

    var isIll = activeView !== '3d';
    stage.innerHTML =
      '<div class="zwc-map-mode-bar" role="group" aria-label="' + (ar ? 'وضع الخريطة' : 'Map view mode') + '">' +
        '<button type="button" class="zwc-mode-btn" data-zwc-mode="illustrated" aria-pressed="' + (isIll ? 'true' : 'false') + '">' +
          (ar ? 'خريطة مرسومة' : 'Illustrated Atlas') +
        '</button>' +
        '<button type="button" class="zwc-mode-btn" data-zwc-mode="3d" aria-pressed="' + (!isIll ? 'true' : 'false') + '">' +
          (ar ? 'خريطة 3D' : '3D Block Map') +
        '</button>' +
      '</div>' +
      '<div class="zwc-panorama-viewport" dir="ltr">' +
        '<div class="zwc-panorama-art-wrap">' +
          '<img class="zwc-panorama-img" src="/assets/ui/watercolor-art/city-panorama.webp" alt="' + (ar ? 'خريطة مدينة زون المرسومة' : 'Hand-drawn watercolor map of Zone City') + '" loading="eager" decoding="async">' +
          pinsHtml +
        '</div>' +
      '</div>';

    stage.addEventListener('click', function (ev) {
      var modeBtn = ev.target.closest('[data-zwc-mode]');
      if (modeBtn) {
        ev.preventDefault();
        preferredCityView = modeBtn.getAttribute('data-zwc-mode') === '3d' ? '3d' : 'illustrated';
        shell.setAttribute('data-zwc-view', preferredCityView);
        syncModeBarState(stage, preferredCityView);
        if (preferredCityView === '3d') {
          syncMapIframeTheme();
          if (window.ZoneGameFX && typeof window.ZoneGameFX.syncWebglIframeThrottle === 'function') {
            window.ZoneGameFX.syncWebglIframeThrottle();
          }
          window.dispatchEvent(new Event('resize'));
          setTimeout(function () {
            try {
              syncMapIframeTheme();
              window.dispatchEvent(new Event('resize'));
              var mapFrame = shell.querySelector('iframe#zone-city-map');
              if (mapFrame && mapFrame.contentWindow) {
                mapFrame.contentWindow.dispatchEvent(new Event('resize'));
              }
            } catch (_) {}
          }, 90);
          setTimeout(function () { syncMapIframeTheme(); }, 350);
        }
        return;
      }
      var pinBtn = ev.target.closest('[data-zwc-go]');
      if (pinBtn) {
        ev.preventDefault();
        goToScreen(pinBtn.getAttribute('data-zwc-go'));
      }
    });

    shell.appendChild(stage);

    /* Center panorama scroll smoothly on mobile portrait viewports */
    if (window.innerWidth <= 640) {
      var vp = stage.querySelector('.zwc-panorama-viewport');
      if (vp && vp.scrollWidth > vp.clientWidth) {
        vp.scrollLeft = Math.round((vp.scrollWidth - vp.clientWidth) * 0.42);
      }
    }
  }

  /* Prevent programmatic focus on #zone-main from scrolling H1/sidebar under sticky .zone-topbar */
  if (typeof HTMLElement !== 'undefined' && HTMLElement.prototype && typeof HTMLElement.prototype.focus === 'function' && !HTMLElement.prototype.__zwcFocusGuarded) {
    var origFocus = HTMLElement.prototype.focus;
    HTMLElement.prototype.__zwcFocusGuarded = true;
    HTMLElement.prototype.focus = function (opts) {
      if (this && (this.id === 'zone-main' || (this.tagName === 'H1' && typeof this.closest === 'function' && this.closest('#zone-main')))) {
        try {
          return origFocus.call(this, Object.assign({}, opts || {}, { preventScroll: true }));
        } catch (_) {
          return origFocus.call(this);
        }
      }
      return arguments.length > 0 ? origFocus.call(this, opts) : origFocus.call(this);
    };
  }

  /* Neutralize route-navigation.js:43 top = mainRect.top - 12 (87px desktop / 50px mobile) scroll jump
     that tucks #zone-main H1 behind sticky .zone-topbar on route changes, async re-renders & theme toggles */
  var origWindowScrollTo = typeof window.scrollTo === 'function' ? window.scrollTo.bind(window) : null;
  if (origWindowScrollTo && !window.__zwcScrollToGuarded) {
    window.__zwcScrollToGuarded = true;
    var guardedScrollTo = function () {
      var main = document.getElementById('zone-main');
      if (main && arguments.length > 0) {
        var first = arguments[0];
        var routeTop = Math.max(0, (window.scrollY || 0) + main.getBoundingClientRect().top - 12);
        if (first && typeof first === 'object' && typeof first.top === 'number') {
          if (first.top > 0 && first.top <= 150 && Math.abs(first.top - routeTop) <= 32) {
            return origWindowScrollTo(Object.assign({}, first, { top: 0 }));
          }
        } else if (typeof first === 'number' && typeof arguments[1] === 'number') {
          var targetY = arguments[1];
          if (targetY > 0 && targetY <= 150 && Math.abs(targetY - routeTop) <= 32) {
            return origWindowScrollTo(first, 0);
          }
        }
      }
      return origWindowScrollTo.apply(window, arguments);
    };
    window.scrollTo = guardedScrollTo;
    if (typeof window.scroll === 'function') {
      window.scroll = guardedScrollTo;
    }
  }

  /* Guard Element.prototype.scrollIntoView on #zone-main / .zone-page-heading so H1 never slips behind .zone-topbar */
  if (typeof Element !== 'undefined' && Element.prototype && typeof Element.prototype.scrollIntoView === 'function' && !Element.prototype.__zwcScrollIntoViewGuarded) {
    var origScrollIntoView = Element.prototype.scrollIntoView;
    Element.prototype.__zwcScrollIntoViewGuarded = true;
    Element.prototype.scrollIntoView = function () {
      if (this && (this.id === 'zone-main' || (typeof this.closest === 'function' && (this.closest('.zone-page-heading') || (this.tagName === 'H1' && this.closest('#zone-main')))))) {
        if (origWindowScrollTo) {
          try {
            origWindowScrollTo({ top: 0, left: 0, behavior: 'instant' });
          } catch (_) {
            origWindowScrollTo(0, 0);
          }
        }
        return;
      }
      return origScrollIntoView.apply(this, arguments);
    };
  }

  var lastObservedScreen = '';
  var rafScheduled = false;
  var zwcSyncing = false;
  var userScrolledSinceRoute = false;

  function instantScrollTop() {
    if (userScrolledSinceRoute) return;
    if (window.scrollY > 0 && window.scrollY <= 180) {
      try {
        (origWindowScrollTo || window.scrollTo)({ top: 0, left: 0, behavior: 'instant' });
      } catch (_) {
        (origWindowScrollTo || window.scrollTo)(0, 0);
      }
    }
  }

  function scheduleRouteTopSnap() {
    userScrolledSinceRoute = false;
    instantScrollTop();
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(instantScrollTop);
    }
    setTimeout(instantScrollTop, 50);
    setTimeout(instantScrollTop, 160);
    setTimeout(instantScrollTop, 380);
  }

  function syncAll() {
    rafScheduled = false;
    if (zwcSyncing) return;
    ensureStylesheetLast();
    if (document.querySelector('x-dc')) return;
    zwcSyncing = true;
    try {
      syncThemePersistenceAndAuxToggle();
      var main = document.getElementById('zone-main');
      var curScreen = main ? (main.getAttribute('data-zone-screen') || '') : '';
      if (curScreen && curScreen !== lastObservedScreen) {
        lastObservedScreen = curScreen;
        scheduleRouteTopSnap();
      }
      syncMissionBulletin();
      syncTutorialBanner();
      syncSketchIconsAndArt();
      syncCityPanoramaStage();
    } catch (_) {
    } finally {
      zwcSyncing = false;
    }
  }

  var lastSyncDoneAt = 0;
  var trailingSyncTimer = null;

  function scheduleSync() {
    if (rafScheduled) return;
    var main = document.getElementById('zone-main');
    var curScreen = main ? (main.getAttribute('data-zone-screen') || '') : '';
    var isMobile = typeof window.innerWidth === 'number' && window.innerWidth <= 900;
    if (isMobile && curScreen && curScreen === lastObservedScreen && lastSyncDoneAt > 0) {
      var elapsed = Date.now() - lastSyncDoneAt;
      if (elapsed < 110) {
        if (!trailingSyncTimer) {
          trailingSyncTimer = setTimeout(function () {
            trailingSyncTimer = null;
            scheduleSync();
          }, 110 - elapsed);
        }
        return;
      }
    }
    rafScheduled = true;
    var runSync = function () {
      lastSyncDoneAt = Date.now();
      syncAll();
    };
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(runSync);
    } else {
      setTimeout(runSync, 16);
    }
  }

  function boot() {
    ensureStylesheetLast();
    window.addEventListener('wheel', function () { userScrolledSinceRoute = true; }, { passive: true });
    window.addEventListener('touchmove', function () { userScrolledSinceRoute = true; }, { passive: true });
    scheduleRouteTopSnap();
    syncAll();
    setTimeout(syncAll, 180);
    setTimeout(syncAll, 520);

    window.addEventListener('zone:render', scheduleSync);
    window.addEventListener('storage', function (ev) {
      if (!ev || ev.key === THEME_STORAGE_KEY) {
        var next = safeGetStoredTheme();
        if (next === 'light' || next === 'dark') {
          document.documentElement.setAttribute('data-theme', next);
          if (window.__zoneGame && window.__zoneGame.state && window.__zoneGame.state.theme !== next) {
            window.__zoneGame.setState({ theme: next });
          }
          syncAll();
        }
      }
    });

    if (typeof MutationObserver === 'function') {
      if (document.head) {
        var headObs = new MutationObserver(function () {
          scheduleHeadOrder();
        });
        headObs.observe(document.head, { childList: true });
      }
      var obs = new MutationObserver(function () {
        if (!userScrolledSinceRoute) {
          instantScrollTop();
          if (typeof window.requestAnimationFrame === 'function') {
            window.requestAnimationFrame(instantScrollTop);
          }
          setTimeout(instantScrollTop, 60);
          setTimeout(instantScrollTop, 180);
        }
        syncMapIframeTheme();
        syncAll();
      });
      obs.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang', 'dir', 'data-theme']
      });
      var isSelfOrOverlayNode = function (node) {
        if (!node || node.nodeType !== 1) return false;
        var id = node.id || '';
        if (id === 'zwc-city-panorama-stage' || id === 'zone-torn-route-section' || id === 'zone-rpg-route-section' || id === 'zone-ascension-hub' || id === 'zone-casino-tables-pit') return true;
        var cls = typeof node.className === 'string' ? node.className : '';
        if (/\b(?:zwc-|zaaa-|zfx-|ztl-|zre-|zab-|zct-|z3d-)/.test(cls)) return true;
        if (typeof node.closest === 'function' && node.closest('#zwc-city-panorama-stage, #zone-torn-route-section, #zone-rpg-route-section, #zone-ascension-hub, #zone-casino-tables-pit, .zwc-handdrawn-3d-gate')) return true;
        return false;
      };
      var attachMain = function () {
        var main = document.getElementById('zone-main');
        if (main && !main.__zwcObserved) {
          main.__zwcObserved = true;
          var mObs = new MutationObserver(function (records) {
            if (zwcSyncing) return;
            for (var i = 0; i < records.length; i++) {
              var rec = records[i];
              if (rec.type === 'attributes') {
                if (rec.target === main || !isSelfOrOverlayNode(rec.target)) {
                  scheduleSync();
                  return;
                }
                continue;
              }
              if (rec.target && rec.target !== main && isSelfOrOverlayNode(rec.target)) continue;
              var hasNativeChange = false;
              for (var a = 0; a < rec.addedNodes.length; a++) {
                if (rec.addedNodes[a].nodeType === 1 && !isSelfOrOverlayNode(rec.addedNodes[a])) {
                  hasNativeChange = true;
                  break;
                }
              }
              if (!hasNativeChange && rec.target === main && rec.removedNodes && rec.removedNodes.length > 0) {
                hasNativeChange = true;
              }
              if (hasNativeChange) {
                scheduleSync();
                return;
              }
            }
          });
          mObs.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-zone-screen', 'aria-pressed'] });
        }
      };
      attachMain();
      setTimeout(attachMain, 450);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
