/* ZONE v144 - AAA 3.2km Coastal Archipelago Metropolis: Band-Limited Anti-Aliased
   Three.js GLSL Architecture (Smooth 48-Seg Coliseum, Sleek Glass/Steel Crowns),
   Locked 4-Phase Day/Afternoon/Dusk/Night Engine + Central Core Phase Broadcast */
(function (root) {
  "use strict";
  if (root && root.__zoneMapExpansionVersion && root.__zoneMapExpansionVersion >= 144) return;

  var EXTRA_ICONS = {
    airport: "M12 2l2.2 6.8L22 11v2l-7.8-1.2L13.5 18l2.5 1.8V21l-4-1-4 1v-1.2L10.5 18l-.7-6.2L2 13v-2l7.8-2.2L12 2z",
    heliport: "M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0M9 8v8M15 8v8M9 12h6M6 5h12",
    nightclub: "M5 4h14l-7 8v7M8 19h8M9.5 7.5h5",
    velvet: "M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8zM5 21h14",
    chopshop: "M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2 2.6-2.6z",
    smuggler: "M12 3v15M8 7h8M5 14c0 4 3.2 7 7 7s7-3 7-7M4 14h3M17 14h3",
    fightclub: "M7 6a4 4 0 0 1 4 4v5H6a3 3 0 0 1-3-3v-2a4 4 0 0 1 4-4zm10 0a4 4 0 0 1 4 4v2a3 3 0 0 1-3 3h-5v-5a4 4 0 0 1 4-4zM6 18h5M13 18h5",
    crypto: "M12 2l8 4.6v9.8L12 21l-8-4.6V6.6L12 2zm0 5v10M8.5 9.5L12 7l3.5 2.5v5L12 17l-3.5-2.5v-5z",
    exchange: "M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4",
    jeweler: "M6 4h12l4 5-10 12L2 9l4-5zM2 9h20M9 4L7 9l5 12 5-12-2-5",
    auction: "M14 4l6 6-2.5 2.5-6-6L14 4zM5 19l7.5-7.5M3 21h9M10 8l6 6",
    stadium: "M3 10c0-3.3 4-6 9-6s9 2.7 9 6v5c0 3.3-4 6-9 6s-9-2.7-9-6v-5zm0 0c0 2.8 4 5 9 5s9-2.2 9-5M12 4v3M7 5v2.5M17 5v2.5",
    racetrack: "M5 3v18M5 4h11l-2 3.5L16 11H5M9 4v7M13 4v7",
    arcade: "M6 8h12a4 4 0 0 1 4 4v4a3 3 0 0 1-3 3c-1.5 0-2.4-.8-3.4-2H8.4c-1 1.2-1.9 2-3.4 2a3 3 0 0 1-3-3v-4a4 4 0 0 1 4-4zm2 3v4M6 13h4M15.5 12h.01M17.5 14h.01",
    cinema: "M4 7h16v13H4V7zm0 0l2-4h12l2 4M8 3l2 4M14 3l2 4M10 11l5 2.5-5 2.5v-5z",
    marina: "M12 3v13M12 4l7 9h-7M12 6L7 13h5M3 18c2.5 2 5.5 2.5 9 2.5s6.5-.5 9-2.5L19 16H5l-2 2z",
    docks: "M3 16l2-6h14l2 6M6 10V6h12v4M2 19c2.5 1.5 5 1.5 7.5 0 2.5 1.5 5 1.5 7.5 0 1.8 1 3.5 1.2 5 .5M12 6V3",
    pharmacy: "M7 3h10v4H7V3zm-2 4h14v14H5V7zm7 3v8M8 14h8",
    clinic: "M3 5h18v14H3V5zm3 7h3l2-4 3 8 2-4h2",
    boxinggym: "M12 2v3M8 5h8v11a4 4 0 0 1-8 0V5zm0 4h8M8 13h8",
    courthouse: "M12 3l9 5H3l9-5zM5 8v9M9 8v9M15 8v9M19 8v9M3 17h18M2 20h20",
    police: "M12 2l7 3v6c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V5l7-3zm0 5l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4L12 7z",
    pawnshop: "M12 4v3M7.5 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm9 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm0 5l-4.5 2m4.5-2l4.5 2",
    university: "M12 3L2 8l10 5 10-5-10-5zm-6 7.5V16c0 1.8 2.7 3.5 6 3.5s6-1.7 6-3.5v-5.5M22 8v6",
    penthouse: "M4 21V9l8-6 8 6v12H4zm5-12v12m6-12v12M8 9h8M8 13h8",
    corptower: "M4 21V5l6-2v18M10 9h10v12M7 8h.01M7 12h.01M7 16h.01M14 13h2M14 17h2",
    subway: "M6 3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm-3 8h18M8 15h.01M16 15h.01M8 18l-2 3M16 18l2 3",
    radio: "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 4l-4 7m4-7l4 7M9.5 18h5M7.5 7.5a6.5 6.5 0 0 1 9 0M5 5a10 10 0 0 1 14 0"
  };

  var WORLD_CITIES = [
    {
      id: "zone",
      code: "ZCT",
      minLevel: 1,
      fare: 0,
      tzOffset: null,
      mapX: 255,
      mapY: 108,
      accent: "#39e7a3",
      name: { en: "Zone City", ar: "مدينة زون" },
      region: { en: "Atlantic Syndicate Hub", ar: "المركز الرئيسي للعصابات" },
      perk: { en: "Home Turf · All 5 Sectors & Territory Wars", ar: "أرضك الأساسية · 5 قطاعات وحروب العائلات" },
      contract: { en: "Collect Downtown Protection Cut", ar: "تحصيل حصة الحماية المحلية", cash: 1850, xp: 30 }
    },
    {
      id: "riyadh",
      code: "RUH",
      minLevel: 1,
      fare: 1200,
      tzOffset: 3,
      mapX: 505,
      mapY: 128,
      accent: "#ebb858",
      name: { en: "Riyadh", ar: "الرياض" },
      region: { en: "Sovereign Capital Exchange", ar: "بورصة العاصمة السيادية" },
      perk: { en: "Bullion Arbitrage & Luxury Convoy Contracts", ar: "تجارة السبائك وعقود القوافل الفاخرة" },
      contract: { en: "Olaya Gold Bullion Arbitrage", ar: "صفقة سبائك ذهب العليا", cash: 4600, xp: 55 }
    },
    {
      id: "cairo",
      code: "CAI",
      minLevel: 1,
      fare: 950,
      tzOffset: 2,
      mapX: 468,
      mapY: 124,
      accent: "#f59e0b",
      name: { en: "Cairo", ar: "القاهرة" },
      region: { en: "Nile Shadow Bazaar", ar: "بازار النيل السري" },
      perk: { en: "Antiquities Relay & Encrypted Courier Runs", ar: "تهريب الآثار ورسائل التشفير السريعة" },
      contract: { en: "Zamalek Encrypted Courier Drop", ar: "تسليم مشفر في الزمالك", cash: 3900, xp: 48 }
    },
    {
      id: "dubai",
      code: "DXB",
      minLevel: 3,
      fare: 2400,
      tzOffset: 4,
      mapX: 534,
      mapY: 130,
      accent: "#64748b",
      name: { en: "Dubai", ar: "دبي" },
      region: { en: "Marina Sky-Vaults & Supercars", ar: "خزائن المارينا والسيارات الخارقة" },
      perk: { en: "Offshore Diamond Clearing & Exotic Exports", ar: "تصفية الألماس وتصدير السيارات النادرة" },
      contract: { en: "Marina Supercar Container Flip", ar: "شحنة سيارات خارقة من المارينا", cash: 8200, xp: 85 }
    },
    {
      id: "istanbul",
      code: "IST",
      minLevel: 6,
      fare: 3500,
      tzOffset: 3,
      mapX: 462,
      mapY: 102,
      accent: "#9f3b3b",
      name: { en: "Istanbul", ar: "إسطنبول" },
      region: { en: "Bosphorus Strait Transit", ar: "معبر مضيق البسفور" },
      perk: { en: "Two-Continent Arms & Contraband Broker", ar: "وساطة السلاح والبضائع عبر القارتين" },
      contract: { en: "Bosphorus Midnight Freight Relay", ar: "عبور شحنة منتصف الليل بالبسفور", cash: 12800, xp: 120 }
    },
    {
      id: "tokyo",
      code: "TYO",
      minLevel: 10,
      fare: 6800,
      tzOffset: 9,
      mapX: 702,
      mapY: 110,
      accent: "#a855f7",
      name: { en: "Neo-Tokyo", ar: "نيو طوكيو" },
      region: { en: "Shibuya Zero-Day Syndicate", ar: "نقابة شيبويا السيبرانية" },
      perk: { en: "Prototype Cyber-Deck & Yakuza High Stakes", ar: "رقائق إلكترونية وطاولات الياكوزا العليا" },
      contract: { en: "Shinjuku Dark-Fiber Ledger Heist", ar: "اختراق خزنة الألياف في شينجوكو", cash: 22500, xp: 190 }
    },
    {
      id: "montecarlo",
      code: "MCO",
      minLevel: 15,
      fare: 12500,
      tzOffset: 1,
      mapX: 412,
      mapY: 98,
      accent: "#facc15",
      name: { en: "Monte Carlo", ar: "مونت كارلو" },
      region: { en: "Grand Prix Sovereign Salon", ar: "صالون الجائزة الكبرى السيادي" },
      perk: { en: "Private Yacht Baccarat & Sovereign Bonds", ar: "طاولات اليخوت الخاصة والسندات السيادية" },
      contract: { en: "Harbor Yacht High-Table Sweep", ar: "تصفية طاولة اليخت الملكي", cash: 38000, xp: 310 }
    }
  ];

  var ZMX_SVGS = {
    dawn:
      '<svg class="zmx-svg-ico zmx-ico-sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-dawn" x1="6" y1="7" x2="18" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fda4af"/><stop offset="55%" stop-color="#fb923c"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs>' +
        '<path class="zmx-sun-rays" d="M12 4.8V8M5.8 8.8L8 11M18.2 8.8L16 11" stroke="#d4a359" stroke-width="1.9" stroke-linecap="round"/>' +
        '<path d="M6.2 17A5.8 5.8 0 0 1 17.8 17H6.2Z" fill="url(#zmx-g-dawn)"/>' +
        '<path d="M3.5 17.5H20.5" stroke="#ffffff" stroke-opacity="0.85" stroke-width="1.8" stroke-linecap="round"/>' +
      '</svg>',
    day:
      '<svg class="zmx-svg-ico zmx-ico-sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-day" x1="6" y1="6" x2="18" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs>' +
        '<g class="zmx-sun-rays" stroke="#f59e0b" stroke-width="1.9" stroke-linecap="round">' +
          '<path d="M12 2.5V5.2M12 18.8V21.5M2.5 12H5.2M18.8 12H21.5M5.3 5.3L7.2 7.2M16.8 16.8L18.7 18.7M18.7 5.3L16.8 7.2M7.2 16.8L5.3 18.7"/>' +
        '</g>' +
        '<circle cx="12" cy="12" r="5.1" fill="url(#zmx-g-day)"/>' +
        '<circle cx="10.6" cy="10.6" r="1.4" fill="#ffffff" fill-opacity="0.72"/>' +
      '</svg>',
    afternoon:
      '<svg class="zmx-svg-ico zmx-ico-sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="zmx-g-aft-sun" x1="5" y1="5" x2="15" y2="15" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#d4a359"/><stop offset="100%" stop-color="#f97316"/></linearGradient>' +
          '<linearGradient id="zmx-g-aft-cld" x1="8" y1="10" x2="20" y2="19" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#bae6fd"/></linearGradient>' +
        '</defs>' +
        '<circle cx="9.6" cy="9.6" r="4.4" fill="url(#zmx-g-aft-sun)"/>' +
        '<path d="M8.8 18.4H18.4A3.4 3.4 0 0 0 18.4 11.6C18.1 11.6 17.8 11.65 17.5 11.72A4.4 4.4 0 0 0 9.1 13A2.8 2.8 0 0 0 8.8 18.4Z" fill="url(#zmx-g-aft-cld)" fill-opacity="0.95"/>' +
      '</svg>',
    dusk:
      '<svg class="zmx-svg-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-dusk" x1="5" y1="6" x2="19" y2="19" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fb923c"/><stop offset="100%" stop-color="#a855f7"/></linearGradient></defs>' +
        '<circle cx="17.2" cy="6.8" r="2.8" fill="#d4a359"/>' +
        '<path d="M5.5 18.5V9.2L11.2 6V18.5H5.5ZM11.2 11.2H17.8V18.5H11.2V11.2Z" fill="url(#zmx-g-dusk)"/>' +
        '<path d="M3 18.5H21" stroke="#ffffff" stroke-opacity="0.82" stroke-width="1.8" stroke-linecap="round"/>' +
      '</svg>',
    night:
      '<svg class="zmx-svg-ico zmx-ico-moon" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-night" x1="5" y1="4" x2="19" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#64748b"/><stop offset="55%" stop-color="#818cf8"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient></defs>' +
        '<path d="M19.6 14.6A7.6 7.6 0 0 1 9.4 4.4A7.6 7.6 0 1 0 19.6 14.6Z" fill="url(#zmx-g-night)"/>' +
        '<circle cx="16.8" cy="6.4" r="1.25" fill="#ffffff"/>' +
        '<circle cx="19.4" cy="9.4" r="0.85" fill="#bae6fd"/>' +
      '</svg>',
    plane:
      '<svg class="zmx-svg-ico zmx-ico-jet" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-jet" x1="3" y1="2.5" x2="21" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#2563eb"/></linearGradient></defs>' +
        '<path d="M12 2.2L14.4 8.8L21.6 11.2V13.2L14.4 12.1L13.6 18.1L16.4 19.9V21.6L12 20.4L7.6 21.6V19.9L10.4 18.1L9.6 12.1L2.4 13.2V11.2L9.6 8.8L12 2.2Z" fill="url(#zmx-g-jet)"/>' +
        '<path d="M12 3.8L13.1 9.6L12 18.6L10.9 9.6L12 3.8Z" fill="#ffffff" fill-opacity="0.9"/>' +
      '</svg>',
    lock:
      '<svg class="zmx-svg-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-lock" x1="5" y1="10" x2="19" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#d4a359"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>' +
        '<path d="M8.2 11V7.7C8.2 5.6 9.9 3.9 12 3.9C14.1 3.9 15.8 5.6 15.8 7.7V11" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="5" y="10.6" width="14" height="10.4" rx="2.8" fill="url(#zmx-g-lock)"/>' +
        '<circle cx="12" cy="15.4" r="1.45" fill="#ffffff"/>' +
      '</svg>',
    unlock:
      '<svg class="zmx-svg-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-unlock" x1="5" y1="10" x2="19" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#059669"/></linearGradient></defs>' +
        '<path d="M8.2 11V7.5C8.2 5.4 9.9 3.7 12 3.7C13.8 3.7 15.2 4.8 15.7 6.4" stroke="#059669" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="5" y="10.6" width="14" height="10.4" rx="2.8" fill="url(#zmx-g-unlock)"/>' +
        '<circle cx="12" cy="15.4" r="1.45" fill="#ffffff"/>' +
      '</svg>',
    recon:
      '<svg class="zmx-svg-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-recon" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>' +
        '<circle cx="12" cy="12" r="8.8" fill="url(#zmx-g-recon)"/>' +
        '<circle cx="12" cy="12" r="4.4" stroke="#ffffff" stroke-width="1.5"/>' +
        '<circle cx="12" cy="12" r="1.8" fill="#ffffff"/>' +
      '</svg>',
    bolt:
      '<svg class="zmx-svg-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-bolt" x1="5" y1="2.5" x2="19" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>' +
        '<path d="M13.2 2.2L5.2 13.2H11.4L10.4 21.8L18.8 10.8H12.6L13.2 2.2Z" fill="url(#zmx-g-bolt)"/>' +
      '</svg>',
    check:
      '<svg class="zmx-svg-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-check" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#059669"/></linearGradient></defs>' +
        '<circle cx="12" cy="12" r="9.2" fill="url(#zmx-g-check)"/>' +
        '<path d="M8 12.3L10.8 15.1L16.3 9.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>',
    alert:
      '<svg class="zmx-svg-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="zmx-g-alert" x1="3" y1="3.5" x2="21" y2="19.5" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#9f3b3b"/></linearGradient></defs>' +
        '<path d="M12 3.2L21.2 19.6H2.8L12 3.2Z" fill="url(#zmx-g-alert)"/>' +
        '<path d="M12 9.4V13.8M12 16.8H12.01" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round"/>' +
      '</svg>'
  };

  var TIME_PHASES = {
    dawn: {
      id: "dawn",
      icon: ZMX_SVGS.dawn,
      label: { en: "Dawn", ar: "الفجر" },
      fog: { color: "#e5bfd1", "high-color": "#5876a8", "space-color": "#263659", "horizon-blend": 0.12, range: [1.8, 16], "star-intensity": 0.05 },
      ambient: { color: "#eeddf6", intensity: 0.72 },
      sun: { color: "#ffb88c", intensity: 0.85, direction: [96, 28] },
      land: "#e0d6df",
      landInd: "#d1c6d2",
      water: "#2d6082",
      shelfMid: "#3d7a9c",
      shallows: "#63aebc",
      horizonLand: "#c9bfd0",
      beach: "#e2cdb8",
      park: "#6a9d74",
      pitch: "#49a861",
      tree: ["#437352", "#588d64", "#6ea675"],
      roadMain: "#f5edf7",
      road: "#b5a9ba",
      roadCase: "#7d7284",
      roadCenter: "#e2b870",
      pier: "#cfc4ce",
      asphalt: "#363b47",
      bldg: ["#b9b2c4", "#cbc4d6", "#e4dce9"],
      lockFill: "#0f172a",
      lockOpacity: 0.09,
      isLightUi: true,
      shader: { phaseId: 0, daylight: 0.78, nightGlow: 0.14, sunTint: [1.0, 0.78, 0.62], skyTop: [0.42, 0.56, 0.78], skyHorizon: [0.95, 0.76, 0.76], ambient: [0.58, 0.56, 0.66] }
    },
    day: {
      id: "day",
      icon: ZMX_SVGS.day,
      label: { en: "Day", ar: "النهار" },
      fog: { color: "#e6f2fc", "high-color": "#7ec0f6", "space-color": "#4ea1e8", "horizon-blend": 0.1, range: [2.0, 17], "star-intensity": 0 },
      ambient: { color: "#f2f7fc", intensity: 0.66 },
      sun: { color: "#fff8e8", intensity: 0.94, direction: [148, 52] },
      land: "#f2ead9",
      landInd: "#e4d9c3",
      water: "#1b6791",
      shelfMid: "#297da8",
      shallows: "#52c9d2",
      horizonLand: "#93bcc7",
      beach: "#eedbb0",
      park: "#6ea856",
      pitch: "#43ba59",
      pitchStripe: "#38a34d",
      tree: ["#3e7340", "#558f4e", "#6ea85c"],
      roadMain: "#fcf8ee",
      road: "#d8ccb5",
      roadCase: "#9d9079",
      roadCenter: "#e0b354",
      pier: "#ded4c0",
      asphalt: "#343b45",
      bldg: ["#cfc4af", "#e0d6c3", "#f1e8d9"],
      lockFill: "#0f172a",
      lockOpacity: 0.08,
      isLightUi: true,
      shader: { phaseId: 1, daylight: 1.0, nightGlow: 0.0, sunTint: [1.0, 0.98, 0.92], skyTop: [0.36, 0.66, 0.92], skyHorizon: [0.82, 0.92, 0.99], ambient: [0.64, 0.70, 0.78] }
    },
    afternoon: {
      id: "afternoon",
      icon: ZMX_SVGS.afternoon,
      label: { en: "Afternoon", ar: "العصر" },
      fog: { color: "#f6d4a4", "high-color": "#6898c8", "space-color": "#376599", "horizon-blend": 0.14, range: [1.8, 16.5], "star-intensity": 0 },
      ambient: { color: "#fae0b8", intensity: 0.62 },
      sun: { color: "#ffb252", intensity: 0.96, direction: [248, 28] },
      land: "#e8d2b0",
      landInd: "#d9bf9b",
      water: "#17527a",
      shelfMid: "#24678f",
      shallows: "#44abb3",
      horizonLand: "#b5a694",
      beach: "#e8c486",
      park: "#679950",
      pitch: "#42a44c",
      pitchStripe: "#368d40",
      tree: ["#3b6836", "#508242", "#67984e"],
      roadMain: "#fcedd3",
      road: "#c7b293",
      roadCase: "#8d7b63",
      roadCenter: "#e09d38",
      pier: "#d4c0a0",
      asphalt: "#353840",
      bldg: ["#c2aa8c", "#d6be9e", "#ebd3b3"],
      lockFill: "#0f172a",
      lockOpacity: 0.09,
      isLightUi: true,
      shader: { phaseId: 2, daylight: 0.86, nightGlow: 0.08, sunTint: [1.0, 0.76, 0.44], skyTop: [0.34, 0.56, 0.82], skyHorizon: [0.98, 0.80, 0.54], ambient: [0.70, 0.58, 0.48] }
    },
    dusk: {
      id: "dusk",
      icon: ZMX_SVGS.dusk,
      label: { en: "Dusk", ar: "الغسق" },
      fog: { color: "#783f62", "high-color": "#263360", "space-color": "#101730", "horizon-blend": 0.14, range: [1.6, 15.5], "star-intensity": 0.28 },
      ambient: { color: "#9da8dc", intensity: 0.58 },
      sun: { color: "#ff7a48", intensity: 0.90, direction: [272, 18] },
      land: "#2a2b42",
      landInd: "#222438",
      water: "#112345",
      shelfMid: "#1b345c",
      shallows: "#28587a",
      horizonLand: "#252640",
      beach: "#5e4852",
      park: "#26423a",
      pitch: "#246644",
      pitchStripe: "#1c5437",
      tree: ["#1b3a30", "#264e3e", "#32624c"],
      roadMain: "#6d7094",
      road: "#444868",
      roadCase: "#22253b",
      roadCenter: "#e5924c",
      pier: "#383d57",
      asphalt: "#1f2334",
      bldg: ["#404868", "#555f85", "#707ba6"],
      lockFill: "#090d16",
      lockOpacity: 0.11,
      isLightUi: false,
      shader: { phaseId: 3, daylight: 0.34, nightGlow: 0.52, sunTint: [1.0, 0.52, 0.36], skyTop: [0.16, 0.22, 0.42], skyHorizon: [0.76, 0.42, 0.52], ambient: [0.36, 0.34, 0.50] }
    },
    night: {
      id: "night",
      icon: ZMX_SVGS.night,
      label: { en: "Night", ar: "الليل" },
      fog: { color: "#0d182d", "high-color": "#070d1c", "space-color": "#03060f", "horizon-blend": 0.08, range: [1.6, 15.5], "star-intensity": 0.58 },
      ambient: { color: "#9ebce5", intensity: 0.58 },
      sun: { color: "#d8e7ff", intensity: 0.68, direction: [210, 38] },
      land: "#0f1522",
      landInd: "#0c111c",
      water: "#051426",
      shelfMid: "#091f38",
      shallows: "#103a56",
      horizonLand: "#0c1422",
      beach: "#242c3b",
      park: "#122a22",
      pitch: "#184f34",
      pitchStripe: "#13402a",
      tree: ["#0e251e", "#16382b", "#1f4b38"],
      roadMain: "#435775",
      road: "#2b3952",
      roadCase: "#111724",
      roadCenter: "#eab308",
      pier: "#1d2738",
      asphalt: "#121824",
      bldg: ["#1c283d", "#283956", "#364d73"],
      lockFill: "#060a12",
      lockOpacity: 0.11,
      isLightUi: false,
      shader: { phaseId: 4, daylight: 0.0, nightGlow: 1.0, sunTint: [0.68, 0.80, 1.0], skyTop: [0.05, 0.09, 0.18], skyHorizon: [0.12, 0.22, 0.36], ambient: [0.22, 0.28, 0.40] }
    }
  };

  function createExpansionController(ctx) {
    var map = ctx.map;
    var CENTER = ctx.CENTER || [-73.9865, 40.698];
    var ICON_PATHS = ctx.ICON_PATHS || {};
    var ensurePoiImage = ctx.ensurePoiImage;

    Object.keys(EXTRA_ICONS).forEach(function (k) {
      ICON_PATHS[k] = EXTRA_ICONS[k];
    });

    var prefersReducedMotion = false;
    try {
      prefersReducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_) {}

    function detectInitialDark() {
      try {
        var sp = new URLSearchParams(window.location.search || "");
        var qTheme = (sp.get("theme") || "").toLowerCase();
        if (qTheme === "light") return false;
        if (qTheme === "dark") return true;
      } catch (_) {}
      try {
        if (window.parent && window.parent !== window && window.parent.document && window.parent.document.documentElement) {
          var pTheme = (window.parent.document.documentElement.getAttribute("data-theme") || "").toLowerCase();
          if (pTheme === "light") return false;
          if (pTheme === "dark") return true;
        }
      } catch (_) {}
      try {
        if (document.body && document.body.dataset && document.body.dataset.zmxLight === "1") return false;
        if (document.body && document.body.dataset && document.body.dataset.zmxLight === "0") return true;
      } catch (_) {}
      return true;
    }

    var initialDark = detectInitialDark();
    try {
      if (document.body && document.body.dataset) {
        document.body.dataset.zmxLight = initialDark ? "0" : "1";
      }
    } catch (_) {}

    var state = {
      lang: document.documentElement.lang === "ar" ? "ar" : "en",
      dark: initialDark,
      timeMode: "auto",
      manualPhase: null,
      lastThemeDark: initialDark,
      activePhase: "",
      playerLevel: 1,
      playerXp: 0,
      playerCash: 2500,
      activeCityId: "zone",
      transitBusy: false,
      lastData: null,
      gateMarkers: [],
      clockTimer: null,
      livingTimer: null,
      livingTick: 0,
      metroInstalled: false,
      didMetroFrame: false,
      userTouchedCamera: false,
      startupGuardUntil: 0,
      styleReadyLatch: false,
      hostPaused: false,
      reducedMotion: prefersReducedMotion,
      outerArchReady: false,
      outerFeatureCount: 0,
      outerArchSource: null,
      waterLayer: null,
      waterLayerReady: false,
      kaykitReady: false,
      kaykitModelsCount: 0,
      threeMod: null,
      threePromise: null
    };

    try {
      var savedCity = localStorage.getItem("zone_world_city");
      if (savedCity && WORLD_CITIES.some(function (c) { return c.id === savedCity; })) {
        state.activeCityId = savedCity;
      }
      var savedTimeMode = sessionStorage.getItem("zone_map_time_mode");
      if (savedTimeMode && savedTimeMode !== "auto" && TIME_PHASES[savedTimeMode]) {
        state.timeMode = savedTimeMode;
        state.manualPhase = savedTimeMode;
      }
    } catch (_) {}

    function isMapStyleReady() {
      if (!map) return false;
      if (state.styleReadyLatch) return true;
      try {
        if (map.isStyleLoaded && map.isStyleLoaded()) {
          state.styleReadyLatch = true;
          return true;
        }
        var st = map.getStyle && map.getStyle();
        if (st && Array.isArray(st.layers) && st.layers.length > 0 && map.getLayer && map.getLayer("background")) {
          state.styleReadyLatch = true;
          return true;
        }
      } catch (_) {}
      return false;
    }

    function pt(dx, dy) {
      return [+(CENTER[0] + dx).toFixed(6), +(CENTER[1] + dy).toFixed(6)];
    }

    function rectPoly(dx0, dy0, dx1, dy1) {
      return [[
        pt(dx0, dy0),
        pt(dx1, dy0),
        pt(dx1, dy1),
        pt(dx0, dy1),
        pt(dx0, dy0)
      ]];
    }

    function closedRing(pairs) {
      var ring = pairs.map(function (p) { return pt(p[0], p[1]); });
      if (ring.length > 0) {
        var first = ring[0];
        var last = ring[ring.length - 1];
        if (first[0] !== last[0] || first[1] !== last[1]) {
          ring.push([first[0], first[1]]);
        }
      }
      return [ring];
    }

    function smoothClosedPoly(pairs, iterations) {
      var pts = pairs.slice();
      var iters = iterations || 1;
      for (var k = 0; k < iters; k++) {
        var next = [];
        for (var i = 0; i < pts.length; i++) {
          var a = pts[i];
          var b = pts[(i + 1) % pts.length];
          next.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
          next.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
        }
        pts = next;
      }
      return closedRing(pts);
    }

    function ellipseRing(dx, dy, rx, ry, sides, rotRad, reverse) {
      var n = sides || 16;
      var rot = rotRad || 0;
      var cosR = Math.cos(rot);
      var sinR = Math.sin(rot);
      var ring = [];
      for (var i = 0; i < n; i++) {
        var idx = reverse ? (n - i) % n : i;
        var a = (idx / n) * Math.PI * 2 + Math.PI / n;
        var lx = Math.cos(a) * rx;
        var ly = Math.sin(a) * ry;
        ring.push(pt(dx + lx * cosR - ly * sinR, dy + lx * sinR + ly * cosR));
      }
      ring.push([ring[0][0], ring[0][1]]);
      return ring;
    }

    function ellipsePoly(dx, dy, rx, ry, sides, rotRad) {
      return [ellipseRing(dx, dy, rx, ry, sides, rotRad, false)];
    }

    function hollowEllipsePoly(dx, dy, rxOut, ryOut, rxIn, ryIn, sides) {
      return [
        ellipseRing(dx, dy, rxOut, ryOut, sides || 16, 0, false),
        ellipseRing(dx, dy, rxIn, ryIn, sides || 16, 0, true)
      ];
    }

    function arcBandPoly(dx, dy, rxIn, ryIn, rxOut, ryOut, a0, a1, steps) {
      var n = steps || 14;
      var outer = [];
      var inner = [];
      for (var i = 0; i <= n; i++) {
        var t = i / n;
        var a = a0 + (a1 - a0) * t;
        outer.push(pt(dx + Math.cos(a) * rxOut, dy + Math.sin(a) * ryOut));
        inner.push(pt(dx + Math.cos(a) * rxIn, dy + Math.sin(a) * ryIn));
      }
      inner.reverse();
      var ring = outer.concat(inner);
      ring.push([ring[0][0], ring[0][1]]);
      return [ring];
    }

    function lineCoords(pairs) {
      return pairs.map(function (p) { return pt(p[0], p[1]); });
    }

    /* =========================================================================
       EXPANSIVE 3.2KM ZONE CITY SECTORS (~2.1x WIDER BREATHING ARCHIPELAGO)
       ========================================================================= */
    var SECTORS = [
      {
        id: "sector-core",
        minLevel: 1,
        color: "#39e7a3",
        anchor: pt(0.0000, 0.0000),
        gatePos: pt(0.0000, 0.0033),
        bounds: [-0.0048, -0.0034, 0.0048, 0.0034],
        name: { en: "Central Starter Turf", ar: "القطاع المركزي الأساسي" },
        desc: { en: "Downtown heritage core, Safehouse, Ironworks Gym, Hospital, Missions & Charter Heliport.", ar: "قلب المدينة، المخبأ، النادي، المستشفى، المهمات، ومهبط الطيران." },
        unlocks: { en: ["Safehouse & Armory", "Ironworks Gym & Back Alley", "Charter Flight Terminal (World Cities)"], ar: ["المخبأ ومخزن السلاح", "النادي الرياضي والأزقة", "محطة رحلات مدن العالم"] }
      },
      {
        id: "sector-neon",
        minLevel: 3,
        color: "#94a3b8",
        anchor: pt(-0.0122, 0.0018),
        gatePos: pt(-0.0086, 0.0032),
        bounds: [-0.0175, -0.0038, -0.0068, 0.0072],
        name: { en: "West Neon & Riviera Peninsula", ar: "شبه جزيرة النيون والريفييرا" },
        desc: { en: "Across Riviera Arch Bridge: Grand Velvet Palace Casino, Mirage Lounge, Fight Pit & Biotech University.", ar: "عبر جسر الريفييرا: قصر كازينو المخمل، نادي السراب، حلبة القتال والجامعة." },
        unlocks: { en: ["Grand Velvet Palace Casino & Mirage Lounge", "Bloodsport Fight Pit & Pro Boxing", "Biotech University Quad & Riviera Cove"], ar: ["قصر كازينو المخمل ونادي السراب", "حلبة القتال السرية والملاكمة", "حرم جامعة التقنية الحيوية وكورنيش الريفييرا"] }
      },
      {
        id: "sector-harbor",
        minLevel: 5,
        color: "#f97316",
        anchor: pt(-0.0086, -0.0080),
        gatePos: pt(-0.0088, -0.0062),
        bounds: [-0.0175, -0.0122, 0.0018, -0.0048],
        northBounds: [-0.0065, 0.0052, 0.0068, 0.0128],
        name: { en: "Deepwater Port & Coliseum Park", ar: "الميناء العميق وحديقة الكولوسيوم" },
        desc: { en: "Jutting container piers, Harbor Lighthouse, Chop Shop, North Coliseum Arena & Nitro Motor Speedway.", ar: "أرصفة الحاويات العميقة، منارة الميناء، ورشة التعديل، استاد الكولوسيوم وحلبة السباق." },
        unlocks: { en: ["Deepwater Shipping Piers & Smuggler Cove", "Zone Coliseum Stadium & Nitro Speedway", "Redline Chop Shop & Harbor Lighthouse"], ar: ["أرصفة الشحن العميقة ومرسى المهربين", "استاد الكولوسيوم وحلبة نيترو", "ورشة التعديل ومنارة الميناء"] }
      },
      {
        id: "sector-citadel",
        minLevel: 10,
        color: "#eab308",
        anchor: pt(0.0128, 0.0028),
        gatePos: pt(0.0094, 0.0038),
        bounds: [0.0072, -0.0028, 0.0185, 0.0085],
        name: { en: "East Sovereign Financial Island", ar: "جزيرة القلعة المالية السيادية" },
        desc: { en: "Island skyscraper hub across Al-Noor Suspension Bridge: 310m Pinnacle, Crescent Spires & Federal Court.", ar: "جزيرة الأبراج عبر جسر النور المعلق: برج السيادة، البرجان التوأم والمحكمة الفيدرالية." },
        unlocks: { en: ["310m Sovereign Pinnacle & Crescent Spires", "Zero-Knowledge Crypto Vault & Diamond Bourse", "Federal High Courthouse & Waterfront Corniche"], ar: ["برج السيادة 310م والبرجان الهلاليان", "خزنة الكريبتو وبورصة الألماس", "المحكمة الفيدرالية وكورنيش الجزيرة"] }
      },
      {
        id: "sector-airport",
        minLevel: 15,
        color: "#64748b",
        anchor: pt(0.0124, -0.0084),
        gatePos: pt(0.0114, -0.0064),
        bounds: [0.0045, -0.0128, 0.0195, -0.0042],
        name: { en: "Airport Peninsula & Emerald Marina", ar: "شبه جزيرة المطار ومرسى اليخوت" },
        desc: { en: "Dual-runway International Airport, Flared ATC Tower, Crescent Superyacht Marina & Waterfront Villas.", ar: "مطار دولي بمدرجين، برج مراقبة، مرسى اليخوت الزمردي وفيلات الواجهة البحرية." },
        unlocks: { en: ["Dual-Runway Zone Int'l Terminal", "Crescent Superyacht Marina & Yacht Club", "Waterfront Luxury Villas & Diplomatic Hangar"], ar: ["صالة مطار الزون الدولي والمدرجان", "مرسى اليخوت الزمردي ونادي اليخوت", "فيلات الواجهة البحرية وحظيرة الطائرات"] }
      }
    ];

    var METRO_POIS = [
      /* Core Sector Lv.1 - Spaciously framing Central Starter Turf */
      { id: "charter_heli", sector: "sector-core", minLevel: 1, icon: "heliport", color: "#64748b", dx: 0.0034, dy: 0.0024, screen: "__world_travel__", name: { en: "World Charter Heliport", ar: "مهبط رحلات العالم" }, cat: { en: "Global Transit", ar: "السفر العالمي" } },
      { id: "metro_central", sector: "sector-core", minLevel: 1, icon: "subway", color: "#64748b", dx: -0.0031, dy: -0.0004, screen: "city", name: { en: "Central Metro Hub", ar: "محطة المترو المركزية" }, cat: { en: "Transit", ar: "المواصلات" } },
      { id: "pawn_central", sector: "sector-core", minLevel: 1, icon: "pawnshop", color: "#ebb858", dx: 0.0021, dy: -0.0021, screen: "market", name: { en: "Gold & Pawn Brokers", ar: "متجر الرهن والذهب" }, cat: { en: "Trade", ar: "التجارة" } },
      { id: "street_pharmacy", sector: "sector-core", minLevel: 1, icon: "pharmacy", color: "#fb7185", dx: -0.0014, dy: 0.0020, screen: "items", name: { en: "Night Owl Med-Supply", ar: "صيدلية الإمداد الليلي" }, cat: { en: "Medical", ar: "إمدادات طبية" } },
      { id: "precinct_one", sector: "sector-core", minLevel: 1, icon: "police", color: "#f87171", dx: 0.0037, dy: -0.0010, screen: "jail", name: { en: "Central Police Precinct", ar: "مديرية الشرطة المركزية" }, cat: { en: "Law & Custody", ar: "الأمن والاحتجاز" } },
      { id: "gun_armory", sector: "sector-core", minLevel: 1, icon: "chopshop", color: "#f59e0b", dx: -0.0036, dy: -0.0022, screen: "items", name: { en: "Big Al's Tactical Armory", ar: "ترسانة السلاح التكتيكي" }, cat: { en: "Armory", ar: "التسليح" } },

      /* Sector 2: West Neon & Riviera Peninsula (Lv.3) */
      { id: "velvet_vip", sector: "sector-neon", minLevel: 3, icon: "velvet", color: "#ebb858", dx: -0.0102, dy: 0.0008, screen: "casino", name: { en: "Grand Velvet Palace Casino", ar: "قصر كازينو المخمل" }, cat: { en: "High Stakes", ar: "رهانات كبرى" } },
      { id: "neon_mirage", sector: "sector-neon", minLevel: 3, icon: "nightclub", color: "#c99a45", dx: -0.0132, dy: 0.0024, screen: "casino", name: { en: "Club Mirage Lounge", ar: "نادي السراب الليلي" }, cat: { en: "Nightlife", ar: "الحياة الليلية" } },
      { id: "pit_fightclub", sector: "sector-neon", minLevel: 3, icon: "fightclub", color: "#ef4444", dx: -0.0150, dy: -0.0014, screen: "attack", name: { en: "Bloodsport Fight Pit", ar: "حلبة القتال السرية" }, cat: { en: "Combat Pit", ar: "قتال الشوارع" } },
      { id: "cyber_arcade", sector: "sector-neon", minLevel: 3, icon: "arcade", color: "#39e7a3", dx: -0.0092, dy: 0.0052, screen: "home", name: { en: "Neon Pulse Arcade", ar: "صالة أركيد النيون" }, cat: { en: "Instant Games", ar: "ألعاب فورية" } },
      { id: "noir_cinema", sector: "sector-neon", minLevel: 3, icon: "cinema", color: "#94a3b8", dx: -0.0114, dy: -0.0024, screen: "newspaper", name: { en: "Grand Noir Theater", ar: "مسرح وسينما نوار" }, cat: { en: "Entertainment", ar: "ترفيه" } },
      { id: "pro_boxing", sector: "sector-neon", minLevel: 3, icon: "boxinggym", color: "#64748b", dx: -0.0158, dy: 0.0016, screen: "gym", name: { en: "Kronk Championship Gym", ar: "نادي أبطال الملاكمة" }, cat: { en: "Training", ar: "تدريب القوة" } },
      { id: "biotech_uni", sector: "sector-neon", minLevel: 3, icon: "university", color: "#60a5fa", dx: -0.0144, dy: 0.0052, screen: "education", name: { en: "Zone Biotech University", ar: "جامعة الزون للتقنية الحيوية" }, cat: { en: "Academy", ar: "التعليم الأكاديمي" } },

      /* Sector 3: North Coliseum Park & SW Deepwater Port (Lv.5) */
      { id: "nitro_speedway", sector: "sector-harbor", minLevel: 5, icon: "racetrack", color: "#f97316", dx: -0.0026, dy: 0.0092, screen: "home", name: { en: "Nitro Motor Speedway", ar: "حلبة نيترو لسباقات السرعة" }, cat: { en: "Street Racing", ar: "سباقات الشوارع" } },
      { id: "grand_stadium", sector: "sector-harbor", minLevel: 5, icon: "stadium", color: "#eab308", dx: 0.0032, dy: 0.0088, screen: "hof", name: { en: "Zone Coliseum Arena", ar: "استاد الكولوسيوم الكبير" }, cat: { en: "Championships", ar: "البطولات" } },
      { id: "pirate_radio", sector: "sector-harbor", minLevel: 5, icon: "radio", color: "#64748b", dx: -0.0056, dy: 0.0072, screen: "newspaper", name: { en: "Signal Syndicate Tower", ar: "برج إذاعة النقابة" }, cat: { en: "Intel", ar: "استخبارات" } },
      { id: "custom_chopshop", sector: "sector-harbor", minLevel: 5, icon: "chopshop", color: "#fb923c", dx: -0.0146, dy: -0.0064, screen: "crimes", name: { en: "Redline Chop Shop", ar: "ورشة تفكيك وتعديل السيارات" }, cat: { en: "Black Market", ar: "سوق سوداء" } },
      { id: "container_docks", sector: "sector-harbor", minLevel: 5, icon: "docks", color: "#64748b", dx: -0.0102, dy: -0.0092, screen: "crimes", name: { en: "Deepwater Container Port", ar: "ميناء الحاويات العميقة" }, cat: { en: "Cargo Heists", ar: "عمليات الميناء" } },
      { id: "smuggler_berth", sector: "sector-harbor", minLevel: 5, icon: "smuggler", color: "#9f3b3b", dx: -0.0046, dy: -0.0096, screen: "market", name: { en: "Smuggler's Cove Pier 9", ar: "رصيف المهربين رقم 9" }, cat: { en: "Contraband", ar: "تهريب البضائع" } },
      { id: "harbor_trauma", sector: "sector-harbor", minLevel: 5, icon: "clinic", color: "#ef4444", dx: -0.0010, dy: -0.0064, screen: "hospital", name: { en: "Back-Alley Trauma Dock", ar: "عيادة جراحة الميناء" }, cat: { en: "Underground Med", ar: "طب سري" } },

      /* Sector 4: East Sovereign Financial Island (Lv.10) */
      { id: "sovereign_exchange", sector: "sector-citadel", minLevel: 10, icon: "exchange", color: "#eab308", dx: 0.0104, dy: 0.0018, screen: "bank", name: { en: "Sovereign Crescent Bourse", ar: "بورصة الهلال السيادية" }, cat: { en: "High Finance", ar: "المال والأعمال" } },
      { id: "crypto_vault", sector: "sector-citadel", minLevel: 10, icon: "crypto", color: "#39e7a3", dx: 0.0156, dy: 0.0046, screen: "bank", name: { en: "Zero-Knowledge Crypto Vault", ar: "خزنة العملات المشفرة" }, cat: { en: "Dark Pool", ar: "خزائن رقمية" } },
      { id: "diamond_bourse", sector: "sector-citadel", minLevel: 10, icon: "jeweler", color: "#67e8f9", dx: 0.0106, dy: -0.0012, screen: "market", name: { en: "Imperial Diamond Exchange", ar: "بورصة الألماس الإمبراطورية" }, cat: { en: "Luxury Jewels", ar: "مجوهرات فاخرة" } },
      { id: "syndicate_auction", sector: "sector-citadel", minLevel: 10, icon: "auction", color: "#f59e0b", dx: 0.0158, dy: 0.0006, screen: "market", name: { en: "Black-Tie Auction House", ar: "دار مزادات النخبة" }, cat: { en: "Rare Assets", ar: "مقتنيات نادرة" } },
      { id: "supreme_court", sector: "sector-citadel", minLevel: 10, icon: "courthouse", color: "#cbd5e1", dx: 0.0100, dy: 0.0066, screen: "jail", name: { en: "Federal High Courthouse", ar: "المحكمة العليا الفيدرالية" }, cat: { en: "Tribunal", ar: "القضاء" } },
      { id: "corp_citadel", sector: "sector-citadel", minLevel: 10, icon: "corptower", color: "#818cf8", dx: 0.0134, dy: 0.0032, screen: "jobs", name: { en: "Sovereign Pinnacle Tower", ar: "برج السيادة الأعلى" }, cat: { en: "Executive Ops", ar: "إدارة الشركات" } },

      /* Sector 5: Airport Peninsula & Emerald Marina (Lv.15) */
      { id: "intl_airport", sector: "sector-airport", minLevel: 15, icon: "airport", color: "#64748b", dx: 0.0138, dy: -0.0076, screen: "__world_travel__", name: { en: "Zone International Airport", ar: "مطار الزون الدولي" }, cat: { en: "Global Flights", ar: "الرحلات الدولية" } },
      { id: "vip_marina", sector: "sector-airport", minLevel: 15, icon: "marina", color: "#39e7a3", dx: 0.0072, dy: -0.0098, screen: "properties", name: { en: "Emerald Superyacht Marina", ar: "مرسى اليخوت الزمردي" }, cat: { en: "VIP Fleet", ar: "أسطول اليخوت" } },
      { id: "island_penthouse", sector: "sector-airport", minLevel: 15, icon: "penthouse", color: "#facc15", dx: 0.0082, dy: -0.0058, screen: "properties", name: { en: "Sovereign Waterfront Villas", ar: "فيلات وبنتهاوس الواجهة" }, cat: { en: "Estates", ar: "عقارات فاخرة" } },
      { id: "exec_jet_pad", sector: "sector-airport", minLevel: 15, icon: "heliport", color: "#f472b6", dx: 0.0172, dy: -0.0062, screen: "__world_travel__", name: { en: "Diplomatic Jet Hangar", ar: "حظيرة الطائرات الدبلوماسية" }, cat: { en: "Private Charter", ar: "طيران خاص" } }
    ];

    function getActiveCity() {
      return WORLD_CITIES.find(function (c) { return c.id === state.activeCityId; }) || WORLD_CITIES[0];
    }

    function getCityDate(city) {
      var now = new Date();
      if (!city || city.tzOffset === null || city.tzOffset === undefined) return now;
      var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      return new Date(utcMs + city.tzOffset * 3600000);
    }

    function phaseFromHour(h) {
      if (h >= 5 && h < 8) return "dawn";
      if (h >= 8 && h < 13) return "day";
      if (h >= 13 && h < 17) return "afternoon";
      if (h >= 17 && h < 20) return "dusk";
      return "night";
    }

    function formatClock(d) {
      var hh = String(d.getHours()).padStart(2, "0");
      var mm = String(d.getMinutes()).padStart(2, "0");
      var ss = String(d.getSeconds()).padStart(2, "0");
      return hh + ":" + mm + ":" + ss;
    }

    function computeDesiredPhase() {
      if (state.manualPhase && TIME_PHASES[state.manualPhase]) {
        return state.manualPhase;
      }
      if (state.timeMode !== "auto" && TIME_PHASES[state.timeMode]) {
        return state.timeMode;
      }
      /* In Auto mode, strictly synchronize 3D skyline lighting with active parent app theme:
         Dark mode -> glowing Night metropolis + dark Sketchbook HUD; Light mode -> sunlit Day metropolis. */
      return state.dark ? "night" : "day";
    }

    function injectStyles() {
      if (document.getElementById("zone-map-expansion-css")) return;
      var style = document.createElement("style");
      style.id = "zone-map-expansion-css";
      style.textContent = [
        /* Compact floating Chrono HUD: Dark Sketchbook charcoal (#181512/#221e1a + #f3ecdc) + Light Sketchbook cream */
        ".zmx-chrono-bar{position:absolute;top:8px;right:64px;left:auto;width:fit-content;transform:none;z-index:24;display:inline-flex;align-items:center;gap:4px;padding:3px 7px;border-radius:999px;background:rgba(24,21,18,0.94);border:1px solid rgba(243,236,220,0.18);box-shadow:0 8px 22px rgba(0,0,0,0.52),inset 0 1px 0 rgba(255,255,255,0.06);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#f3ecdc;font:600 9.5px/1.15 Rubik,system-ui,sans-serif;max-width:calc(100% - 384px);flex-wrap:nowrap;white-space:nowrap;justify-content:flex-end;overflow-x:auto;scrollbar-width:none}",
        "[dir='rtl'] .zmx-chrono-bar{right:auto;left:64px;justify-content:flex-start}",
        "body.detailsOpen .zmx-chrono-bar{z-index:34}",
        ".zmx-sector-badge,.zmx-lock-pill,.zmx-sector-pill{display:none!important}",
        "body[data-zmx-light='1'] .zmx-chrono-bar{background:rgba(250,244,230,0.94);border:1.5px solid #1e1b18;color:#1e1b18;box-shadow:0 4px 14px rgba(30,27,24,0.14),2px 2px 0 rgba(30,27,24,0.18)}",
        "body[data-zmx-light='1'] .mgrade{background:radial-gradient(ellipse 75% 60% at 50% 35%,rgba(255,248,220,0.14) 0%,rgba(255,248,220,0) 68%)!important}",
        ".zmx-clock-box{display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:999px;background:rgba(255,255,255,0.07);border:0;font-variant-numeric:tabular-nums}",
        "body[data-zmx-light='1'] .zmx-clock-box{background:rgba(30,27,24,0.07)}",
        ".zmx-city-tag{font-weight:800;color:#38bdf8;letter-spacing:0.04em;font-size:9.5px}",
        "body[data-zmx-light='1'] .zmx-city-tag{color:#1d4ed8}",
        ".zmx-clock-digits{font-weight:800;font-size:10.5px;color:#49f0a1;letter-spacing:0.02em}",
        "body[data-zmx-light='1'] .zmx-clock-digits{color:#0f766e}",
        ".zmx-phase-badge{display:inline-flex;align-items:center;gap:3px;font-weight:700;font-size:9.5px;padding:2px 6px;border-radius:999px;background:rgba(255,255,255,0.07);color:#f5efe2;border:0}",
        "body[data-zmx-light='1'] .zmx-phase-badge{background:rgba(30,27,24,0.07);color:#1e1b18}",
        ".zmx-sun-rays{transform-origin:12px 12px;transition:transform .24s cubic-bezier(.22,1,.36,1)}",
        ".zmx-phase-badge:hover .zmx-sun-rays{transform:rotate(24deg)}",
        ".zmx-ico-jet{transition:transform .2s cubic-bezier(.22,1,.36,1)}",
        ".zmx-pills{display:inline-flex;align-items:center;gap:1px;padding:1.5px;border-radius:999px;background:rgba(255,255,255,0.05)}",
        "body[data-zmx-light='1'] .zmx-pills{background:rgba(30,27,24,0.07)}",
        ".zmx-pill{background:transparent;border:0;color:#cbd5e1;border-radius:999px;padding:2.5px 6px;font:700 9.5px/1.1 inherit;cursor:pointer;transition:background-color .16s ease,color .16s ease,transform .16s ease}",
        ".zmx-pill:hover{background:rgba(255,255,255,0.10);color:#fff}",
        ".zmx-pill.active{background:linear-gradient(180deg,#38bdf8,#0284c7);color:#04131d;font-weight:800}",
        "body[data-zmx-light='1'] .zmx-pill{color:#3f3a34}",
        "body[data-zmx-light='1'] .zmx-pill:hover{background:rgba(30,27,24,0.10);color:#1e1b18}",
        "body[data-zmx-light='1'] .zmx-pill.active{background:#1e1b18;color:#faf4e6}",
        ".zmx-world-btn{display:inline-flex;align-items:center;gap:4px;background:linear-gradient(180deg,#10b981,#059669);color:#04131d;border:0;border-radius:999px;padding:3px 8px;font:800 9.5px/1.1 inherit;letter-spacing:0.01em;cursor:pointer;box-shadow:0 3px 10px rgba(16,185,129,0.26);transition:transform .16s ease,opacity .16s ease}",
        "body[data-zmx-light='1'] .zmx-world-btn{background:#0f766e;color:#faf4e6;border:1px solid #1e1b18;box-shadow:1px 1px 0 rgba(30,27,24,0.22)}",
        ".zmx-world-btn:hover{transform:translateY(-1px)}",
        ".zmx-world-btn:hover .zmx-ico-jet{transform:translate(1.5px,-1.5px) scale(1.08)}",
        ".zmx-lv-pill{display:inline-flex;align-items:center;gap:2px;padding:2px 6px;border-radius:999px;background:rgba(57,231,163,0.15);border:0;color:#6ef7c0;font-weight:800;font-size:9.5px}",
        "body[data-zmx-light='1'] .zmx-lv-pill{background:rgba(15,118,110,0.12);color:#0f766e}",
        /* Compact Sector Gate Markers */
        ".zmx-gate-marker{display:inline-flex;align-items:center;gap:3.5px;padding:2.5px 7px;border-radius:999px;font:700 9px/1.1 Rubik,system-ui,sans-serif;letter-spacing:0.01em;cursor:pointer;box-shadow:0 5px 14px rgba(0,0,0,0.52);border:1px solid rgba(244,236,220,0.20);background:rgba(20,22,28,0.90);backdrop-filter:blur(6px);color:#f5efe2;white-space:nowrap;transition:transform .16s ease,background-color .16s ease}",
        ".zmx-gate-marker:hover{transform:scale(1.05);background:rgba(28,32,42,0.96)}",
        ".zmx-gate-marker.unlocked{border-color:rgba(56,189,248,0.46);color:#bae6fd;background:rgba(12,24,36,0.90)}",
        "body[data-zmx-light='1'] .zmx-gate-marker{background:rgba(250,244,230,0.94);border:1.5px solid #1e1b18;color:#1e1b18;box-shadow:0 3px 10px rgba(30,27,24,0.16),1.5px 1.5px 0 rgba(30,27,24,0.18)}",
        "body[data-zmx-light='1'] .zmx-gate-marker:hover{background:#fffaf0}",
        "body[data-zmx-light='1'] .zmx-gate-marker.unlocked{border-color:#0f766e;color:#0f766e;background:rgba(242,252,248,0.95)}",
        ".zmx-poi-hover{position:absolute;z-index:22;pointer-events:none;padding:4px 9px;border-radius:8px;background:rgba(18,20,26,0.94);border:1px solid rgba(244,236,220,0.18);box-shadow:0 8px 20px rgba(0,0,0,0.56);color:#f5efe2;font:700 10.5px/1.2 Rubik,system-ui,sans-serif;white-space:nowrap;transform:translate(-50%,13px);transition:opacity .12s ease}",
        "body[data-zmx-light='1'] .zmx-poi-hover{background:rgba(250,244,230,0.96);border:1.5px solid #1e1b18;color:#1e1b18;box-shadow:0 4px 12px rgba(30,27,24,0.18)}",
        ".zmx-poi-hover[hidden]{display:none!important}",
        ".zmx-modal-backdrop{position:fixed;inset:0;z-index:60;background:rgba(4,7,14,0.74);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:14px}",
        ".zmx-modal-backdrop[hidden]{display:none!important}",
        ".zmx-modal{width:min(760px,100%);max-height:90vh;overflow:auto;border-radius:16px;background:linear-gradient(180deg,#171a22 0%,#101218 100%);border:1px solid rgba(244,236,220,0.14);box-shadow:0 28px 64px rgba(0,0,0,0.78);color:#f5efe2;padding:18px;font:500 12.5px/1.45 Rubik,system-ui,sans-serif}",
        "body[data-zmx-light='1'] .zmx-modal{background:linear-gradient(180deg,#fbf6ea 0%,#f2e8d4 100%);border:1.5px solid #1e1b18;color:#1e1b18;box-shadow:0 20px 50px rgba(30,27,24,0.28)}",
        ".zmx-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid rgba(148,163,184,0.20)}",
        "body[data-zmx-light='1'] .zmx-modal-head{border-bottom-color:rgba(30,27,24,0.16)}",
        ".zmx-modal-title{margin:2px 0 0;font-size:17px;font-weight:800;letter-spacing:-0.01em}",
        ".zmx-close{background:rgba(255,255,255,0.08);border:0;color:inherit;border-radius:8px;padding:6px 11px;font:700 11px/1 inherit;cursor:pointer}",
        "body[data-zmx-light='1'] .zmx-close{background:rgba(30,27,24,0.08);border:1px solid rgba(30,27,24,0.22)}",
        ".zmx-world-svg{width:100%;height:168px;border-radius:12px;background:radial-gradient(circle at 50% 45%,#13253e 0%,#08111e 85%);border:1px solid rgba(56,189,248,0.22);margin-bottom:12px;display:block}",
        ".zmx-city-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:9px}",
        ".zmx-city-card{border-radius:12px;border:1px solid rgba(255,255,255,0.07);background:rgba(22,26,36,0.82);padding:11px;display:flex;flex-direction:column;gap:6px}",
        "body[data-zmx-light='1'] .zmx-city-card{background:#fffbf2;border:1.5px solid rgba(30,27,24,0.22)}",
        ".zmx-city-card.active{border-color:rgba(57,231,163,0.55);box-shadow:0 0 0 1px rgba(57,231,163,0.25)}",
        "body[data-zmx-light='1'] .zmx-city-card.active{border-color:#0f766e;box-shadow:0 0 0 1px rgba(15,118,110,0.25)}",
        ".zmx-city-card.locked{opacity:0.78}",
        ".zmx-cta{background:linear-gradient(180deg,#10b981,#059669);color:#04131d;border:0;border-radius:8px;padding:7px 11px;font:800 11px/1.1 inherit;cursor:pointer;letter-spacing:0.01em}",
        ".zmx-cta:disabled{opacity:0.45;cursor:not-allowed}",
        ".zmx-cta-sec{background:rgba(56,189,248,0.14);color:#7dd3fc;border:0;border-radius:8px;padding:7px 11px;font:700 11px/1.1 inherit;cursor:pointer}",
        "body[data-zmx-light='1'] .zmx-cta-sec{background:#e0f2fe;color:#075985;border:1px solid rgba(7,89,133,0.24)}",
        ".zmx-svg-ico{display:inline-block;width:12px;height:12px;flex:none;vertical-align:-1.5px}",
        ".zmx-cta,.zmx-cta-sec{display:inline-flex;align-items:center;justify-content:center;gap:5px}",
        ".zmx-chrono-bar>*{flex:none}",
        ".zmx-chrono-bar::-webkit-scrollbar{display:none}",
        /* Harmonize Family Rail & Floating Controls cleanly across Dark Sketchbook charcoal & Light Sketchbook */
        "body:not([data-zmx-light='1']) .familyRail{overflow:hidden!important;border-bottom:1px solid rgba(243,236,220,0.12)!important;background:#181512!important;color:#f3ecdc!important}",
        "body[data-zmx-light='1'] .familyRail{overflow:hidden!important;border-bottom:1.5px solid #1e1b18!important;background:rgba(250,244,230,0.96)!important;color:#1e1b18!important}",
        "body[data-zmx-light='1'] .familyRail h1,body[data-zmx-light='1'] .familyRail .familyStat span{color:#1e1b18}",
        ".familyRail button.familyStat{height:26px!important;min-height:26px!important;padding:2px 9px!important;border-radius:9px!important;border:1px solid rgba(234,179,8,0.42)!important;background:rgba(234,179,8,0.16)!important;display:inline-flex!important;flex-direction:row!important;align-items:baseline!important;justify-content:center!important;gap:5px!important;white-space:nowrap!important;transition:background-color .16s ease,transform .16s ease}",
        ".familyRail button.familyStat:disabled{opacity:0.92!important;border-color:rgba(243,236,220,0.22)!important;background:#221e1a!important}",
        ".familyRail button.familyStat:disabled b{color:#f3d285!important;font-size:13px!important}",
        ".familyRail button.familyStat:disabled span{color:#f3ecdc!important;font-size:10px!important;margin-top:0!important}",
        "body[data-zmx-light='1'] .familyRail button.familyStat{background:#efe5ce!important;border:1.4px solid rgba(46,37,26,0.38)!important;color:#1e1b18!important}",
        "body[data-zmx-light='1'] .familyRail button.familyStat:disabled{opacity:0.94!important;background:#e6dbc2!important;border-color:rgba(46,37,26,0.34)!important}",
        "body[data-zmx-light='1'] .familyRail button.familyStat:disabled b{color:#7c4d12!important}",
        "body[data-zmx-light='1'] .familyRail button.familyStat:disabled span{color:#2e261d!important;font-weight:700!important}",
        ".familyRail button.familyStat:not(:disabled):hover{background:rgba(234,179,8,0.20)!important;border-color:rgba(234,179,8,0.42)!important;transform:translateY(-1px)}",
        "body:not([data-zmx-light='1']) .familyRail .factionSelectLabel select{min-height:28px!important;padding:3px 8px!important;border-radius:8px!important;border:1px solid rgba(243,236,220,0.18)!important;background:#221e1a!important;color:#f3ecdc!important}",
        "body[data-zmx-light='1'] .familyRail .factionSelectLabel select{min-height:28px!important;padding:3px 8px!important;border-radius:8px!important;border:1.5px solid #1e1b18!important;background:#fffbf2!important;color:#1e1b18!important}",
        "body:not([data-zmx-light='1']) .sideToggle,body:not([data-zmx-light='1']) .cityReset,body:not([data-zmx-light='1']) .mapExpand,body:not([data-zmx-light='1']) .streetView,body:not([data-zmx-light='1']) .familyHome,body:not([data-zmx-light='1']) .mapLegend{border-radius:9px!important;border:1px solid rgba(243,236,220,0.18)!important;background:rgba(24,21,18,0.92)!important;color:#f3ecdc!important}",
        "@media (prefers-reduced-motion:reduce){.zmx-sun-rays,.zmx-ico-jet,.zmx-pill,.zmx-world-btn,.zmx-gate-marker,.familyRail button.familyStat{transition:none!important}}",
        "[dir='rtl'] .zmx-chrono-bar,[dir='rtl'] .zmx-chrono-bar *,[dir='rtl'] .zmx-gate-marker,.zmx-modal[dir='rtl'],.zmx-modal[dir='rtl'] *{letter-spacing:0!important}",
        "@media (max-width:1120px){.zmx-pills .zmx-pill{padding:2.5px 5px;font-size:9px}}",
        "@media (max-width:1020px){.zmx-chrono-bar{top:60px;left:10px;right:60px;width:auto;max-width:calc(100% - 70px);justify-content:flex-start;overflow-x:auto;scrollbar-width:none}[dir='rtl'] .zmx-chrono-bar{left:60px;right:10px;justify-content:flex-start}}",
        "@media (max-width:760px){.zmx-chrono-bar{top:44px;left:8px;right:48px;width:auto;max-width:calc(100% - 56px);justify-content:flex-start;overflow-x:auto;scrollbar-width:none}[dir='rtl'] .zmx-chrono-bar{left:48px;right:8px;justify-content:flex-start}}",
        "@media (max-width:680px){",
        "  #sideToggle,#cityReset,#mapExpand,#streetView{top:6px!important;height:27px!important;min-height:27px!important;padding:0 7px!important;font-size:10px!important;border-radius:8px!important}",
        "  #sideToggle{left:8px!important;width:28px!important;padding:0!important}",
        "  #sideToggle b{display:none!important}",
        "  #cityReset{left:40px!important;width:auto!important;min-width:64px!important;max-width:80px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
        "  #mapExpand{left:124px!important;width:27px!important;padding:0!important;font-size:13px!important}",
        "  #streetView{left:155px!important;width:auto!important}",
        "  [dir='rtl'] #sideToggle{left:auto!important;right:8px!important}",
        "  [dir='rtl'] #cityReset{left:auto!important;right:40px!important}",
        "  [dir='rtl'] #mapExpand{left:auto!important;right:124px!important}",
        "  [dir='rtl'] #streetView{left:auto!important;right:155px!important}",
        "  .mapboxgl-ctrl-top-right .mapboxgl-ctrl{margin:6px 6px 0 0!important}",
        "  [dir='rtl'] .mapboxgl-ctrl-top-right .mapboxgl-ctrl{margin:6px 0 0 6px!important}",
        "  .mapboxgl-ctrl-group button,.mapboxgl-ctrl-group button:disabled{width:29px!important;height:29px!important}",
        "  .zmx-chrono-bar{top:38px!important;left:8px!important;right:auto!important;transform:none!important;width:fit-content!important;max-width:calc(100% - 48px)!important;overflow-x:auto!important;scrollbar-width:none!important;flex-wrap:nowrap!important;white-space:nowrap!important;border-radius:999px!important;padding:3px 8px!important;gap:6px!important;font-size:10px!important;justify-content:flex-start!important;backdrop-filter:blur(8px)!important;-webkit-backdrop-filter:blur(8px)!important}",
        "  [dir='rtl'] .zmx-chrono-bar{right:8px!important;left:auto!important;justify-content:flex-start!important}",
        "  .zmx-chrono-bar .zmx-pills,.zmx-chrono-bar .zmx-lv{display:none!important}",
        "  .zmx-chrono-bar .zmx-world-btn{padding:2px 9px!important;font-size:10px!important;border-radius:999px!important}",
        "  .zmx-chrono-bar .zmx-pill{padding:2px 5px!important;font-size:9px!important}",
        "  #panel,[dir='rtl'] #panel{top:auto!important;bottom:0!important;left:0!important;right:0!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:48%!important;overflow-y:auto!important;border-radius:14px 14px 0 0!important;border-left:0!important;border-right:0!important;border-top:1px solid rgba(255,255,255,0.14)!important;z-index:30!important;padding:10px 12px 12px!important;box-shadow:0 -12px 32px rgba(0,0,0,0.72)!important;transform:translate3d(0,105%,0)!important;pointer-events:none!important}",
        "  #panel.on,[dir='rtl'] #panel.on{transform:translate3d(0,0,0)!important;pointer-events:auto!important}",
        "  #panel .x{height:30px!important;min-height:30px!important;min-width:56px!important;top:8px!important;font-size:11px!important;padding:0 8px!important}",
        "  #panel h2{font-size:14.5px!important;margin-bottom:2px!important;padding-inline-end:64px!important}",
        "  #panel .pcat{font-size:9.5px!important;margin-bottom:4px!important}",
        "  #panel .pmeta{flex:none!important;overflow:visible!important;margin-bottom:6px!important;font-size:11px!important}",
        "  #panel .pActions button{min-height:34px!important;padding:6px 10px!important;font-size:11px!important}",
        "  .mapLegend,.legend{bottom:36px!important;inset-inline-start:6px!important;inset-inline-end:auto!important;font-size:9.5px!important;padding:3px 7px!important;gap:6px!important;border-radius:8px!important;max-width:calc(100% - 116px)!important}",
        "  .familyHome,#familyHome{bottom:6px!important;inset-inline-start:6px!important;min-height:26px!important;height:26px!important;padding:0 8px!important;font-size:9.5px!important;border-radius:8px!important}",
        "  .detailsOpen .mapLegend,.detailsOpen .legend,.detailsOpen #familyHome{visibility:hidden!important}",
        "  .zmx-modal{padding:12px!important;border-radius:14px!important;max-height:86vh!important}",
        "  .zmx-world-svg{height:112px!important}",
        "  .zmx-city-grid{grid-template-columns:1fr!important}",
        "}"
      ].join("\n");
      document.head.appendChild(style);
    }

    var chronoEl = null;
    var modalBackdrop = null;
    var hoverTipEl = null;

    function buildChronoHud() {
      if (chronoEl) return;
      var host = document.querySelector(".mapcol") || document.body;
      chronoEl = document.createElement("div");
      chronoEl.className = "zmx-chrono-bar";
      chronoEl.id = "zoneMapChronoHud";
      /* Single delegated click handler so Mapbox pointer capture or re-renders can never drop a phase click */
      chronoEl.addEventListener("pointerdown", function (ev) {
        ev.stopPropagation();
      });
      chronoEl.addEventListener("click", function (ev) {
        var pill = ev.target && ev.target.closest ? ev.target.closest(".zmx-pill") : null;
        if (pill) {
          ev.stopPropagation();
          var chosen = pill.getAttribute("data-phase") || "auto";
          if (chosen === "auto") {
            state.manualPhase = null;
            state.timeMode = "auto";
          } else if (TIME_PHASES[chosen]) {
            state.manualPhase = chosen;
            state.timeMode = chosen;
          }
          try { sessionStorage.setItem("zone_map_time_mode", state.timeMode); } catch (_) {}
          applyAtmosphere(true);
          renderChronoHud();
          return;
        }
        var wBtn = ev.target && ev.target.closest ? ev.target.closest("#zmxWorldBtn") : null;
        if (wBtn) {
          ev.stopPropagation();
          openWorldCitiesModal();
        }
      });
      host.appendChild(chronoEl);

      hoverTipEl = document.createElement("div");
      hoverTipEl.className = "zmx-poi-hover";
      hoverTipEl.hidden = true;
      host.appendChild(hoverTipEl);

      modalBackdrop = document.createElement("div");
      modalBackdrop.className = "zmx-modal-backdrop";
      modalBackdrop.hidden = true;
      modalBackdrop.addEventListener("click", function (ev) {
        if (ev.target === modalBackdrop && !state.transitBusy) {
          modalBackdrop.hidden = true;
        }
      });
      document.body.appendChild(modalBackdrop);

      var resetBtn = document.getElementById("cityReset");
      if (resetBtn && !resetBtn.dataset.zmxBound) {
        resetBtn.dataset.zmxBound = "1";
        resetBtn.addEventListener("click", function () {
          setTimeout(function () {
            frameArchipelago(true);
          }, 40);
        });
      }

      renderChronoHud();
    }

    function renderChronoHud() {
      if (!chronoEl) return;
      var ar = state.lang === "ar";
      var city = getActiveCity();
      var cityDate = getCityDate(city);
      var phaseKey = computeDesiredPhase();
      var phaseObj = TIME_PHASES[phaseKey] || TIME_PHASES.day;
      var activePillKey = state.manualPhase || "auto";

      chronoEl.innerHTML =
        '<span class="zmx-clock-box" title="' + (ar ? "توقيت المدينة المباشر" : "Live City Clock") + '">' +
          '<span class="zmx-city-tag">' + city.code + '</span>' +
          '<bdi class="zmx-clock-digits" id="zmxClockText">' + formatClock(cityDate) + '</bdi>' +
        '</span>' +
        '<span class="zmx-phase-badge" id="zmxPhaseBadge">' +
          '<span>' + phaseObj.icon + '</span>' +
          '<span id="zmxPhaseLabel">' + phaseObj.label[ar ? "ar" : "en"] + '</span>' +
        '</span>' +
        '<span class="zmx-lv-pill" title="' + (ar ? "مستواك الحالي لفتح قطاعات الخريطة" : "Your level for unlocking map sectors") + '">' +
          (ar ? "م." : "LV.") + state.playerLevel +
        '</span>' +
        '<div class="zmx-pills" role="group" aria-label="' + (ar ? "الوقت والإضاءة" : "Map time of day") + '">' +
          [
            ["auto", ar ? "تلقائي" : "Auto"],
            ["day", ar ? "نهار" : "Day"],
            ["afternoon", ar ? "عصر" : "Afternoon"],
            ["dusk", ar ? "غسق" : "Dusk"],
            ["night", ar ? "ليل" : "Night"]
          ].map(function (pair) {
            var active = activePillKey === pair[0] ? " active" : "";
            return '<button type="button" class="zmx-pill' + active + '" data-phase="' + pair[0] + '" aria-pressed="' + (active ? "true" : "false") + '">' + pair[1] + '</button>';
          }).join("") +
        '</div>' +
        '<button type="button" class="zmx-world-btn" id="zmxWorldBtn">' +
          ZMX_SVGS.plane + '<span>' + (ar ? "مدن العالم" : "World Cities") + '</span>' +
        '</button>';
    }

    function tickClock() {
      if (document.hidden || state.hostPaused) return;
      var city = getActiveCity();
      var d = getCityDate(city);
      var nextClock = formatClock(d);
      var clockNode = document.getElementById("zmxClockText");
      if (clockNode) {
        if (clockNode.firstChild && clockNode.firstChild.nodeType === 3) {
          if (clockNode.firstChild.nodeValue !== nextClock) {
            clockNode.firstChild.nodeValue = nextClock;
          }
        } else {
          clockNode.textContent = nextClock;
        }
      }
      var desired = computeDesiredPhase();
      if (desired !== state.activePhase) {
        applyAtmosphere(true);
        renderChronoHud();
      }
    }

    function parseHexRgb(hex) {
      var raw = String(hex || "#64748b").replace("#", "").trim();
      if (raw.length === 3) raw = raw[0] + raw[0] + raw[1] + raw[1] + raw[2] + raw[2];
      var num = parseInt(raw, 16);
      if (!Number.isFinite(num)) return [56, 189, 248];
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    }

    function mixRgbCss(rgbA, rgbB, weightB) {
      var wA = 1 - weightB;
      return "rgb(" +
        Math.round(rgbA[0] * wA + rgbB[0] * weightB) + "," +
        Math.round(rgbA[1] * wA + rgbB[1] * weightB) + "," +
        Math.round(rgbA[2] * wA + rgbB[2] * weightB) + ")";
    }

    var SKETCHBOOK_CAT_COLORS = {
      fin: "#2c5d8a",
      admin: "#b04c34",
      shop: "#c68a2c",
      leisure: "#5d7b46",
      estate: "#2c7d78",
      misc: "#6d4578"
    };

    function sketchbookColorForPoi(poi) {
      var ic = String((poi && poi.icon) || "").toLowerCase();
      if (/^(exchange|crypto|bank|stocks)$/.test(ic)) return SKETCHBOOK_CAT_COLORS.fin;
      if (/^(police|courthouse|clinic|pharmacy|hospital|jail|radio)$/.test(ic)) return SKETCHBOOK_CAT_COLORS.admin;
      if (/^(pawnshop|jeweler|auction|chopshop|smuggler|docks|market|shop)$/.test(ic)) return SKETCHBOOK_CAT_COLORS.shop;
      if (/^(velvet|nightclub|fightclub|arcade|cinema|boxinggym|racetrack|stadium|casino|gym)$/.test(ic)) return SKETCHBOOK_CAT_COLORS.leisure;
      if (/^(marina|penthouse|corptower|properties|home|airport|heliport|subway)$/.test(ic)) return SKETCHBOOK_CAT_COLORS.estate;
      return SKETCHBOOK_CAT_COLORS.misc;
    }

    function ensureMetroCoinImage(poi, locked) {
      var imgId = "zmx-coin-" + poi.id + (locked ? "-lock" : "-open");
      if (!map || !map.hasImage || map.hasImage(imgId)) return imgId;
      try {
        var canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        var c = canvas.getContext("2d");
        c.clearRect(0, 0, 64, 64);

        c.save();
        c.scale(64 / 24, 64 / 24);

        var catHex = sketchbookColorForPoi(poi);
        var baseRgb = parseHexRgb(catHex);
        var topStop = locked ? mixRgbCss(baseRgb, [215, 206, 190], 0.28) : mixRgbCss(baseRgb, [255, 250, 240], 0.24);
        var midStop = locked ? mixRgbCss(baseRgb, [48, 42, 36], 0.22) : catHex;
        var deepStop = locked ? mixRgbCss(baseRgb, [24, 21, 18], 0.50) : mixRgbCss(baseRgb, [24, 21, 18], 0.34);

        var grad = c.createRadialGradient(10.0, 8.0, 1.0, 12, 12, 11.2);
        grad.addColorStop(0, topStop);
        grad.addColorStop(0.62, midStop);
        grad.addColorStop(1, deepStop);
        c.beginPath();
        c.arc(12, 12, 10.4, 0, Math.PI * 2);
        c.fillStyle = grad;
        c.fill();

        /* Crisp Sketchbook cream + charcoal double rim (no solid-black blobs) */
        c.beginPath();
        c.arc(12, 12, 10.8, 0, Math.PI * 2);
        c.strokeStyle = "#1e1b18";
        c.lineWidth = 1.15;
        c.stroke();

        c.beginPath();
        c.arc(12, 12, 9.8, 0, Math.PI * 2);
        c.strokeStyle = locked ? "rgba(247, 241, 227, 0.78)" : "#faf4e6";
        c.lineWidth = 1.45;
        c.stroke();

        c.save();
        c.shadowColor = "rgba(18, 15, 12, 0.45)";
        c.shadowBlur = 1.6;
        c.strokeStyle = "#faf4e6";
        c.lineWidth = 2.15;
        c.lineCap = "round";
        c.lineJoin = "round";
        var pathStr = ICON_PATHS[poi.icon] || EXTRA_ICONS[poi.icon] || ICON_PATHS.missions || "";
        if (pathStr) c.stroke(new Path2D(pathStr));
        c.restore();

        if (locked) {
          c.beginPath();
          c.arc(18.6, 5.4, 3.8, 0, Math.PI * 2);
          c.fillStyle = "#221e1a";
          c.fill();
          c.strokeStyle = "#f3ecdc";
          c.lineWidth = 1.1;
          c.stroke();

          c.beginPath();
          c.rect(17.1, 5.3, 3.0, 2.2);
          c.fillStyle = "#f3d285";
          c.fill();
          c.beginPath();
          c.arc(18.6, 5.2, 1.0, Math.PI, 0);
          c.strokeStyle = "#f3d285";
          c.lineWidth = 0.9;
          c.stroke();
        }

        c.restore();
        map.addImage(imgId, c.getImageData(0, 0, 64, 64), { pixelRatio: 2, sdf: false });
      } catch (_) {}
      return imgId;
    }

    /* =========================================================================
       AAA DENSE SCULPTED OUTER METROPOLIS ARCHITECTURE + 3 ILLUMINATED BRIDGES
       (Feeds both Mapbox 2D fallback & Custom Three.js GLSL WebGL Architecture)
       ========================================================================= */
    function buildOuterSkylineGeo() {
      var features = [];
      var archItems = [];
      var lightPoints = [];
      var idSeq = 1;

      function polyRing(dx, dy, w, h) {
        return rectPoly(dx - w / 2, dy - h / 2, dx + w / 2, dy + h / 2);
      }

      function inferArchType(districtTag, accentColor, withFacade) {
        if (withFacade === false) return "accent";
        if (districtTag === "citadel") return "glass";
        if (districtTag === "neon") return "deco";
        if (districtTag === "harbor") return "industrial";
        if (districtTag === "airport") return "terminal";
        return "stone";
      }

      function pushPoly(coords, minZ, maxZ, tone, districtTag, accentColor, withFacade, extra) {
        var fid = 9000 + (idSeq++);
        var pid = "outer-" + (districtTag || "metro") + "-" + fid;
        var opts = extra || {};
        var aType = opts.archType || inferArchType(districtTag, accentColor, withFacade);
        var feat = {
          type: "Feature",
          id: fid,
          properties: {
            providerId: pid,
            providerTile: "outer/" + (districtTag || "metro"),
            district: districtTag || "metro",
            archType: aType,
            roofKind: opts.roofKind || "convex",
            stripSteps: opts.stripSteps || 0,
            crownColor: opts.crownColor || "",
            emissive: !!opts.emissive,
            extrude: "true",
            height: maxZ,
            min_height: minZ || 0,
            tone: tone !== undefined ? tone : 1,
            accent: accentColor || ""
          },
          geometry: { type: "Polygon", coordinates: coords }
        };
        features.push(feat);
        archItems.push(feat);
      }

      function pushBox(dx, dy, w, h, minZ, maxZ, tone, districtTag, accentColor, withFacade, extra) {
        pushPoly(polyRing(dx, dy, w, h), minZ, maxZ, tone, districtTag, accentColor, withFacade, extra);
      }

      function pushOct(dx, dy, rx, ry, minZ, maxZ, tone, districtTag, accentColor, sides, withFacade, extra) {
        pushPoly(ellipsePoly(dx, dy, rx, ry, sides || 8, 0), minZ, maxZ, tone, districtTag, accentColor, withFacade, extra);
      }

      function pushLight(dx, dy, z, sizeM, colorHex, pulsePhase, dayVisible) {
        lightPoints.push({
          coord: pt(dx, dy),
          z: z,
          size: sizeM,
          color: colorHex,
          pulsePhase: pulsePhase !== undefined ? pulsePhase : -1,
          dayVisible: !!dayVisible
        });
      }

      /* Sculpted multi-tier architectural building generator with automatic rooftop penthouses & crown trim */
      function pushSculptedBlock(dx, dy, w, h, totalH, seed, districtTag, customArchType) {
        var style = Math.abs(seed) % 6;
        var podH = Math.max(10, Math.round(totalH * 0.25));
        var aType = customArchType || (districtTag === "citadel" ? ((seed % 5 === 4) ? "stone" : "glass") : districtTag === "neon" ? ((seed % 4 === 2) ? "glass" : "deco") : districtTag === "airport" ? "villa" : "industrial");
        var crownCol = districtTag === "citadel" ? ((seed % 2 === 0) ? "#f4ca5c" : "#64748b") : districtTag === "neon" ? ((seed % 2 === 0) ? "#c99a45" : "#f59e0b") : districtTag === "airport" ? "#7c93ab" : "#f59e0b";
        var topExtra = totalH >= 64 ? { archType: aType, crownColor: crownCol } : { archType: aType };
        var bodyExtra = { archType: aType };
        if (style === 0) {
          /* Art-Deco / Sovereign 3-tier setback skyscraper + sleek glass & titanium crown spire */
          pushBox(dx, dy, w, h, 0, podH, 0, districtTag, "", true, bodyExtra);
          pushBox(dx, dy, w * 0.78, h * 0.78, podH, Math.round(totalH * 0.82), 1, districtTag, "", true, bodyExtra);
          pushBox(dx, dy, w * 0.50, h * 0.50, Math.round(totalH * 0.82), totalH, 2, districtTag, "", true, topExtra);
          if (totalH >= 75) {
            pushBox(dx, dy, w * 0.24, h * 0.24, totalH, totalH + 9, 2, districtTag, "", true, { archType: "glass", crownColor: crownCol });
            pushOct(dx, dy, w * 0.045, h * 0.045, totalH + 9, totalH + 22, 2, districtTag, "#cbd5e1", 12, false);
          }
        } else if (style === 1) {
          /* L-shaped courtyard podium + offset slender glass high-rise */
          pushBox(dx, dy - h * 0.18, w, h * 0.58, 0, podH, 0, districtTag, "", true, bodyExtra);
          pushBox(dx - w * 0.22, dy + h * 0.18, w * 0.54, h * 0.54, 0, Math.round(totalH * 0.62), 1, districtTag, "", true, bodyExtra);
          pushBox(dx + w * 0.18, dy - h * 0.10, w * 0.50, h * 0.52, podH, totalH, 2, districtTag, "", true, topExtra);
        } else if (style === 2) {
          /* Twin courtyard wings + glazed sky-gallery bridge */
          pushBox(dx - w * 0.28, dy, w * 0.40, h * 0.90, 0, Math.round(totalH * 0.84), 1, districtTag, "", true, bodyExtra);
          pushBox(dx + w * 0.28, dy, w * 0.40, h * 0.90, 0, totalH, 2, districtTag, "", true, topExtra);
          pushBox(dx, dy, w * 0.36, h * 0.28, Math.round(totalH * 0.50), Math.round(totalH * 0.62), 2, districtTag, "", true, { archType: "glass", crownColor: crownCol });
        } else if (style === 3) {
          /* Tapered smooth 16-sided glass tower on colonnade plinth */
          pushBox(dx, dy, w * 0.94, h * 0.94, 0, podH, 0, districtTag, "", true, bodyExtra);
          pushOct(dx, dy, w * 0.42, h * 0.42, podH, Math.round(totalH * 0.86), 1, districtTag, "", 16, true, bodyExtra);
          pushOct(dx, dy, w * 0.28, h * 0.28, Math.round(totalH * 0.86), totalH + 8, 2, districtTag, "", 16, true, topExtra);
        } else if (style === 4) {
          /* Terraced Mediterranean / Coastal slab with recessed sky-garden penthouse */
          pushBox(dx, dy, w, h * 0.90, 0, Math.round(totalH * 0.54), 0, districtTag, "", true, bodyExtra);
          pushBox(dx, dy + h * 0.08, w * 0.72, h * 0.64, Math.round(totalH * 0.54), Math.round(totalH * 0.88), 1, districtTag, "", true, bodyExtra);
          pushBox(dx - w * 0.08, dy + h * 0.08, w * 0.38, h * 0.38, Math.round(totalH * 0.88), totalH, 2, districtTag, "", true, topExtra);
        } else {
          /* Stepped U-shaped avenue palazzo with corner landmark tower */
          pushBox(dx, dy - h * 0.28, w, h * 0.38, 0, Math.round(totalH * 0.46), 0, districtTag, "", true, bodyExtra);
          pushBox(dx - w * 0.32, dy + h * 0.08, w * 0.34, h * 0.72, 0, Math.round(totalH * 0.58), 1, districtTag, "", true, bodyExtra);
          pushBox(dx + w * 0.26, dy + h * 0.06, w * 0.44, h * 0.50, 0, totalH, 2, districtTag, "", true, topExtra);
        }
      }

      /* =====================================================================
         1. THREE REAL ILLUMINATED 3D BRIDGES + CENTRAL MONUMENT OBELISK
         ===================================================================== */

      /* Bridge A: Al-Noor Suspension Bridge (Core 0.0046 -> Financial Island 0.0074 at dy=0.0004) */
      pushBox(0.0060, 0.0004, 0.0031, 0.00044, 11, 14, 0, "citadel", "#4b5563", false, { archType: "bridge" });
      pushBox(0.0060, 0.00064, 0.0031, 0.00005, 13.5, 15.8, 2, "citadel", "#f2c96b", false, { emissive: true });
      pushBox(0.0060, 0.00016, 0.0031, 0.00005, 13.5, 15.8, 2, "citadel", "#f2c96b", false, { emissive: true });
      [0.00535, 0.00665].forEach(function (px) {
        pushBox(px, 0.00068, 0.00013, 0.00012, 0, 66, 2, "citadel", "#e5dcc8", false, { archType: "bridge" });
        pushBox(px, 0.00012, 0.00013, 0.00012, 0, 66, 2, "citadel", "#e5dcc8", false, { archType: "bridge" });
        pushBox(px, 0.00040, 0.00011, 0.00064, 34, 38, 2, "citadel", "#dba83b", false, { emissive: true });
        pushBox(px, 0.00040, 0.00011, 0.00064, 58, 62, 2, "citadel", "#f4ca5c", false, { emissive: true });
        pushLight(px, 0.00068, 68, 3.2, "#ff4d6d", 0.4, false);
        pushLight(px, 0.00012, 68, 3.2, "#ff4d6d", 0.4, false);
      });
      [
        [0.00495, 22], [0.00515, 38], [0.00560, 44], [0.00580, 28],
        [0.00600, 22], [0.00620, 28], [0.00640, 44], [0.00685, 38], [0.00705, 22]
      ].forEach(function (seg) {
        pushBox(seg[0], 0.00065, 0.00022, 0.00004, seg[1], seg[1] + 2.4, 2, "citadel", "#fde68a", false, { emissive: true });
        pushBox(seg[0], 0.00015, 0.00022, 0.00004, seg[1], seg[1] + 2.4, 2, "citadel", "#fde68a", false, { emissive: true });
        pushLight(seg[0], 0.00064, 17, 2.2, "#fde68a", -1, false);
        pushLight(seg[0], 0.00016, 17, 2.2, "#fde68a", -1, false);
      });

      /* Bridge B: Riviera Arch Bridge (Core -0.0046 -> West Neon -0.0070 at dy=0.0004) */
      pushBox(-0.0058, 0.0004, 0.0027, 0.00042, 11, 14, 0, "neon", "#4b5563", false, { archType: "bridge" });
      pushBox(-0.0058, 0.00062, 0.0027, 0.00005, 13.5, 15.6, 2, "neon", "#c99a45", false, { emissive: true });
      pushBox(-0.0058, 0.00018, 0.0027, 0.00005, 13.5, 15.6, 2, "neon", "#c99a45", false, { emissive: true });
      [-0.00475, -0.00685].forEach(function (ax) {
        pushBox(ax, 0.0004, 0.00024, 0.00058, 0, 24, 1, "neon", "#d9cdb8", false, { archType: "bridge" });
      });
      [
        [-0.00655, 22], [-0.00630, 34], [-0.00605, 43], [-0.00580, 47],
        [-0.00555, 43], [-0.00530, 34], [-0.00505, 22]
      ].forEach(function (arch) {
        pushBox(arch[0], 0.00062, 0.00027, 0.00006, arch[1], arch[1] + 3.5, 2, "neon", "#b89352", false, { emissive: true });
        pushBox(arch[0], 0.00018, 0.00027, 0.00006, arch[1], arch[1] + 3.5, 2, "neon", "#b89352", false, { emissive: true });
        pushLight(arch[0], 0.00062, 17, 2.2, "#b89352", -1, false);
        pushLight(arch[0], 0.00018, 17, 2.2, "#b89352", -1, false);
      });
      pushBox(-0.00580, 0.00040, 0.00012, 0.00048, 45, 48, 2, "neon", "#f4ca5c", false, { emissive: true });

      /* Bridge C: Airport Causeway Bridge (Citadel dy=-0.0026 -> Airport Island dy=-0.0045 at dx=0.0126) */
      pushBox(0.0126, -0.00355, 0.00048, 0.0023, 11, 14, 0, "airport", "#4b5563", false, { archType: "bridge" });
      pushBox(0.01234, -0.00355, 0.00005, 0.0023, 13.5, 15.6, 2, "airport", "#7c93ab", false, { emissive: true });
      pushBox(0.01286, -0.00355, 0.00005, 0.0023, 13.5, 15.6, 2, "airport", "#7c93ab", false, { emissive: true });
      [-0.00315, -0.00395].forEach(function (py) {
        pushBox(0.01233, py, 0.00011, 0.00012, 0, 58, 2, "airport", "#f1f5f9", false, { archType: "bridge" });
        pushBox(0.01287, py, 0.00011, 0.00012, 0, 58, 2, "airport", "#f1f5f9", false, { archType: "bridge" });
        pushBox(0.01260, py, 0.00060, 0.00010, 48, 52, 2, "airport", "#64748b", false, { emissive: true });
      });
      [
        [-0.00285, 26], [-0.00300, 40], [-0.00335, 36], [-0.00355, 24],
        [-0.00375, 36], [-0.00410, 40], [-0.00425, 26]
      ].forEach(function (cSeg) {
        pushBox(0.01234, cSeg[0], 0.00004, 0.00018, cSeg[1], cSeg[1] + 2.2, 2, "airport", "#bae6fd", false, { emissive: true });
        pushBox(0.01286, cSeg[0], 0.00004, 0.00018, cSeg[1], cSeg[1] + 2.2, 2, "airport", "#bae6fd", false, { emissive: true });
        pushLight(0.01234, cSeg[0], 17, 2.2, "#bae6fd", -1, false);
        pushLight(0.01286, cSeg[0], 17, 2.2, "#bae6fd", -1, false);
      });

      /* Central Monument Roundabout: Reflecting Plinth & Syndicate Obelisk at (0.0000, 0.0043) */
      pushOct(0.0000, 0.0043, 0.00034, 0.00028, 0, 5, 0, "harbor", "#e4dac6", 12, false);
      pushOct(0.0000, 0.0043, 0.00020, 0.00016, 5, 12, 1, "harbor", "#cfc3ab", 8, false);
      pushOct(0.0000, 0.0043, 0.00010, 0.00009, 12, 48, 2, "harbor", "#f2ead8", 4, false);
      pushOct(0.0000, 0.0043, 0.00007, 0.00006, 48, 56, 2, "harbor", "#f4ca5c", 4, false, { emissive: true });
      pushLight(0.0000, 0.0043, 58, 3.6, "#d4a359", 1.2, false);

      /* =====================================================================
         2. SECTOR 2: WEST NEON & RIVIERA PENINSULA (3x Denser Riviera Strip & Campus)
         ===================================================================== */
      /* Hero: Grand Velvet Palace Casino (-0.0102, 0.0008) — Arrival Plaza + Fountain + Stepped Golden Dome */
      pushOct(-0.0102, 0.0008, 0.00125, 0.00096, 0, 12, 0, "neon", "#e0d4be", 12, false);
      pushBox(-0.0102, 0.0008, 0.00168, 0.00128, 12, 36, 0, "neon", "", true, { archType: "deco" });
      pushBox(-0.0102, 0.0008, 0.00126, 0.00096, 36, 96, 1, "neon", "", true, { archType: "deco", crownColor: "#f4ca5c" });
      pushOct(-0.0102, 0.0008, 0.00056, 0.00046, 96, 138, 2, "neon", "", 12, true, { archType: "deco", crownColor: "#c99a45" });
      pushOct(-0.0102, 0.0008, 0.00042, 0.00034, 138, 156, 2, "neon", "#dba83b", 12, false, { emissive: true });
      pushOct(-0.0102, 0.0008, 0.00022, 0.00018, 156, 174, 2, "neon", "#f4ca5c", 12, false, { emissive: true });
      pushBox(-0.01105, 0.0008, 0.00022, 0.00022, 36, 160, 2, "neon", "#c99a45", false, { emissive: true });
      pushBox(-0.00935, 0.0008, 0.00022, 0.00022, 36, 160, 2, "neon", "#c99a45", false, { emissive: true });
      pushOct(-0.0087, 0.0008, 0.00028, 0.00024, 0, 4, 2, "neon", "#7c93ab", 12, false, { emissive: true });
      pushLight(-0.0102, 0.0008, 177, 4.4, "#f4ca5c", 0.5, false);

      /* Hero: Zone Biotech University Quad (-0.0144, 0.0052) inside green campus lawns */
      pushBox(-0.0144, 0.0059, 0.00190, 0.00038, 0, 38, 1, "neon", "", true, { archType: "stone" });
      pushBox(-0.0144, 0.0045, 0.00190, 0.00038, 0, 38, 1, "neon", "", true, { archType: "stone" });
      pushBox(-0.0154, 0.0052, 0.00040, 0.00110, 0, 34, 0, "neon", "", true, { archType: "stone" });
      pushBox(-0.0134, 0.0052, 0.00040, 0.00110, 0, 34, 0, "neon", "", true, { archType: "stone" });
      pushOct(-0.0144, 0.0052, 0.00032, 0.00027, 0, 66, 2, "neon", "", 12, true, { archType: "glass", crownColor: "#60a5fa" });
      pushOct(-0.0144, 0.0052, 0.00018, 0.00015, 66, 78, 2, "neon", "#93c5fd", 12, false, { emissive: true });

      /* Hero: Bloodsport Fight Pit (-0.0150, -0.0014) — Stepped 12-sided Arena */
      pushOct(-0.0150, -0.0014, 0.00082, 0.00066, 0, 28, 0, "neon", "", 12, true, { archType: "stadium", crownColor: "#9f3b3b" });
      pushOct(-0.0150, -0.0014, 0.00062, 0.00050, 28, 46, 2, "neon", "#c24132", 12, false, { emissive: true });

      /* Dense Riviera Strip, Art-Deco Hotels, Nightlife Towers, Waterfront Residences & Campus Annexes (32 sculpted blocks!) */
      var neonBlocks = [
        /* East Riviera Waterfront Promenade Strip */
        [-0.0080, 0.0028, 0.00105, 0.00086, 94, 0],
        [-0.0080, -0.0014, 0.00105, 0.00084, 82, 4],
        [-0.0081, -0.0028, 0.00095, 0.00072, 58, 1],
        [-0.0082, 0.0054, 0.00110, 0.00082, 76, 2],
        [-0.0080, 0.0040, 0.00092, 0.00074, 88, 3],
        /* Club Mirage & Central Entertainment Avenue */
        [-0.0132, 0.0024, 0.00125, 0.00095, 126, 3],
        [-0.0114, 0.0034, 0.00108, 0.00084, 92, 1],
        [-0.0094, 0.0052, 0.00115, 0.00088, 102, 5],
        [-0.0102, 0.0026, 0.00100, 0.00078, 78, 0],
        [-0.0116, 0.0018, 0.00096, 0.00078, 108, 2],
        [-0.0108, 0.0048, 0.00098, 0.00080, 74, 4],
        [-0.0118, 0.0062, 0.00105, 0.00078, 68, 5],
        [-0.0096, 0.0064, 0.00096, 0.00072, 62, 1],
        /* Grand Noir Theater & South Riviera Boulevard */
        [-0.0114, -0.0024, 0.00125, 0.00090, 72, 4],
        [-0.0132, -0.0022, 0.00102, 0.00080, 64, 0],
        [-0.0096, -0.0024, 0.00102, 0.00082, 68, 2],
        [-0.0124, -0.0006, 0.00104, 0.00082, 104, 3],
        [-0.0136, -0.0004, 0.00096, 0.00076, 84, 5],
        [-0.0148, -0.0028, 0.00096, 0.00074, 52, 1],
        [-0.0164, -0.0022, 0.00090, 0.00076, 48, 4],
        /* Kronk Championship Gym & Western Riviera Mid/High-Rises */
        [-0.0158, 0.0016, 0.00118, 0.00092, 82, 2],
        [-0.0162, 0.0034, 0.00100, 0.00080, 66, 1],
        [-0.0146, 0.0014, 0.00102, 0.00082, 92, 0],
        [-0.0144, 0.0028, 0.00096, 0.00078, 76, 4],
        [-0.0164, 0.0000, 0.00096, 0.00078, 58, 5],
        [-0.0166, 0.0048, 0.00088, 0.00074, 52, 3],
        [-0.0160, 0.0064, 0.00094, 0.00072, 48, 0],
        [-0.0134, 0.0066, 0.00098, 0.00072, 56, 2],
        [-0.0124, 0.0036, 0.00092, 0.00074, 86, 1],
        [-0.0094, -0.0008, 0.00092, 0.00074, 78, 3]
      ];
      neonBlocks.forEach(function (b) {
        pushSculptedBlock(b[0], b[1], b[2], b[3], b[4], b[5], "neon");
      });

      /* =====================================================================
         3. SECTOR 4: EAST SOVEREIGN FINANCIAL ISLAND (Dense Manhattan-Class Island Skyline)
         ===================================================================== */
      /* Hero: 310m Sovereign Pinnacle (0.0134, 0.0032) — Sleek 16-Sided Glass & Brushed-Steel Super-Tall + Needle Spire */
      pushBox(0.0134, 0.0032, 0.00182, 0.00150, 0, 38, 0, "citadel", "", true, { archType: "glass" });
      pushOct(0.0134, 0.0032, 0.00076, 0.00064, 38, 138, 1, "citadel", "", 16, true, { archType: "glass", crownColor: "#f4ca5c" });
      pushOct(0.0134, 0.0032, 0.00058, 0.00049, 138, 212, 2, "citadel", "", 16, true, { archType: "glass", crownColor: "#64748b" });
      pushOct(0.0134, 0.0032, 0.00040, 0.00034, 212, 256, 2, "citadel", "", 16, true, { archType: "glass", crownColor: "#f4ca5c" });
      /* Stepped brushed-titanium crown + slender architectural needle spire (zero flat yellow octagon!) */
      pushOct(0.0134, 0.0032, 0.00024, 0.00020, 256, 276, 2, "citadel", "#9fb1c4", 16, false, { crownColor: "#f4ca5c" });
      pushBox(0.0134, 0.0032, 0.00044, 0.00005, 256, 282, 2, "citadel", "#cbd5e1", false);
      pushBox(0.0134, 0.0032, 0.00005, 0.00038, 256, 282, 2, "citadel", "#cbd5e1", false);
      pushOct(0.0134, 0.0032, 0.00010, 0.00009, 276, 294, 2, "citadel", "#cbd5e1", 12, false);
      pushOct(0.0134, 0.0032, 0.000042, 0.000038, 294, 322, 2, "citadel", "#e2e8f0", 10, false);
      pushLight(0.0134, 0.0032, 324, 4.4, "#ff3b5c", 0.0, true);

      /* Hero: Sovereign Crescent Twin Spires (0.0104, 0.0018) — Sleek Stepped Glass/Steel Crowns + Glazed Sky-Gallery */
      pushBox(0.0104, 0.0018, 0.00188, 0.00112, 0, 26, 0, "citadel", "", true, { archType: "glass" });
      pushOct(0.0098, 0.0018, 0.00046, 0.00042, 26, 184, 1, "citadel", "", 16, true, { archType: "glass", crownColor: "#f4ca5c" });
      pushOct(0.0098, 0.0018, 0.00030, 0.00027, 184, 204, 2, "citadel", "", 16, true, { archType: "glass", crownColor: "#f4ca5c" });
      pushOct(0.0098, 0.0018, 0.00016, 0.00014, 204, 214, 2, "citadel", "#9fb1c4", 12, false);
      pushOct(0.0098, 0.0018, 0.000038, 0.000035, 214, 232, 2, "citadel", "#cbd5e1", 10, false);
      pushOct(0.0110, 0.0018, 0.00046, 0.00042, 26, 170, 1, "citadel", "", 16, true, { archType: "glass", crownColor: "#64748b" });
      pushOct(0.0110, 0.0018, 0.00030, 0.00027, 170, 190, 2, "citadel", "", 16, true, { archType: "glass", crownColor: "#64748b" });
      pushOct(0.0110, 0.0018, 0.00016, 0.00014, 190, 199, 2, "citadel", "#9fb1c4", 12, false);
      pushOct(0.0110, 0.0018, 0.000038, 0.000035, 199, 216, 2, "citadel", "#cbd5e1", 10, false);
      /* Glazed architectural sky-gallery connecting Twin Spires (zero flat yellow block!) */
      pushBox(0.0104, 0.0018, 0.00108, 0.00032, 114, 128, 2, "citadel", "", true, { archType: "glass", crownColor: "#f4ca5c" });
      pushBox(0.0104, 0.0018, 0.00108, 0.00034, 112.5, 114.2, 2, "citadel", "#9fb1c4", false);
      pushLight(0.0098, 0.0018, 234, 3.8, "#ff3b5c", 1.1, false);
      pushLight(0.0110, 0.0018, 218, 3.8, "#ff3b5c", 2.2, false);

      /* Hero: Federal High Courthouse (0.0100, 0.0066) — Neoclassical Limestone Colonnade + Smooth 24-Seg Stepped Bronze Dome */
      pushBox(0.0100, 0.0066, 0.00192, 0.00118, 0, 18, 0, "citadel", "", true, { archType: "stone" });
      pushBox(0.0100, 0.0066, 0.00156, 0.00088, 18, 56, 1, "citadel", "", true, { archType: "stone", crownColor: "#f4ca5c" });
      pushOct(0.0100, 0.0066, 0.00046, 0.00038, 56, 74, 2, "citadel", "#e5dcc8", 24, false);
      pushOct(0.0100, 0.0066, 0.00034, 0.00028, 74, 84, 2, "citadel", "#c4a35a", 24, false);
      pushOct(0.0100, 0.0066, 0.00018, 0.00015, 84, 91, 2, "citadel", "#d8be7c", 16, false);
      pushOct(0.0100, 0.0066, 0.00005, 0.000045, 91, 99, 2, "citadel", "#e2e8f0", 10, false);

      /* Dense Financial Island Skyscraper District & Waterfront Mid-Rises (34 sculpted towers!) */
      var citadelBlocks = [
        /* West Canal Waterfront & Exchange Row */
        [0.0085, -0.0016, 0.00105, 0.00086, 118, 0],
        [0.0086, -0.0002, 0.00108, 0.00088, 138, 3],
        [0.0085, 0.0028, 0.00102, 0.00082, 124, 2],
        [0.0086, 0.0044, 0.00110, 0.00086, 132, 1],
        [0.0084, 0.0058, 0.00096, 0.00078, 96, 4],
        [0.0086, 0.0074, 0.00098, 0.00074, 84, 5],
        /* South Financial Avenue & Diamond Bourse */
        [0.0106, -0.0014, 0.00118, 0.00092, 154, 3],
        [0.0106, 0.0000, 0.00106, 0.00084, 134, 0],
        [0.0120, -0.0018, 0.00106, 0.00084, 112, 2],
        [0.0134, -0.0014, 0.00116, 0.00090, 128, 1],
        [0.0148, -0.0018, 0.00104, 0.00082, 108, 5],
        [0.0162, -0.0014, 0.00108, 0.00084, 116, 4],
        [0.0174, -0.0004, 0.00096, 0.00078, 86, 0],
        /* Central Pinnacle & Vault Core */
        [0.0120, 0.0002, 0.00104, 0.00084, 146, 1],
        [0.0136, 0.0006, 0.00110, 0.00086, 162, 0],
        [0.0158, 0.0006, 0.00124, 0.00096, 174, 2],
        [0.0172, 0.0012, 0.00102, 0.00084, 112, 3],
        [0.0112, 0.0038, 0.00106, 0.00086, 152, 2],
        [0.0114, 0.0052, 0.00104, 0.00082, 138, 4],
        [0.0156, 0.0026, 0.00112, 0.00088, 168, 1],
        [0.0170, 0.0028, 0.00104, 0.00086, 128, 4],
        [0.0156, 0.0046, 0.00128, 0.00098, 198, 0],
        [0.0172, 0.0046, 0.00102, 0.00084, 118, 5],
        /* North Financial & Sunrise Corniche Skyline */
        [0.0134, 0.0054, 0.00110, 0.00086, 164, 3],
        [0.0132, 0.0068, 0.00118, 0.00092, 158, 5],
        [0.0116, 0.0072, 0.00104, 0.00082, 122, 1],
        [0.0148, 0.0064, 0.00108, 0.00084, 144, 0],
        [0.0164, 0.0066, 0.00112, 0.00088, 142, 3],
        [0.0174, 0.0062, 0.00094, 0.00078, 94, 2],
        [0.0146, 0.0078, 0.00104, 0.00074, 98, 4],
        [0.0124, 0.0079, 0.00100, 0.00072, 92, 0],
        [0.0102, 0.0046, 0.00098, 0.00080, 126, 3],
        [0.0146, 0.0018, 0.00098, 0.00080, 142, 5],
        [0.0176, 0.0036, 0.00092, 0.00078, 88, 1]
      ];
      citadelBlocks.forEach(function (b) {
        pushSculptedBlock(b[0], b[1], b[2], b[3], b[4], b[5], "citadel");
      });

      /* =====================================================================
         4. SECTOR 3 NORTH: CLASSICAL ARCHED COLISEUM, NITRO SPEEDWAY & CIVIC DISTRICT
         ===================================================================== */
      /* Hero: Zone Coliseum Stadium (0.0032, 0.0088) — Smooth 48-Segment Classical Travertine Arched Bowl + Open Mowed Pitch + Sleek Tapered Floodlight Masts */
      pushPoly(hollowEllipsePoly(0.0032, 0.0088, 0.00215, 0.00168, 0.00106, 0.00078, 48), 0, 4, 0, "harbor", "#e6ddc9", false, { roofKind: "ring" });
      pushPoly(hollowEllipsePoly(0.0032, 0.0088, 0.00190, 0.00146, 0.00108, 0.00080, 48), 4, 28, 0, "harbor", "", true, { archType: "stadium", roofKind: "ring" });
      pushPoly(hollowEllipsePoly(0.0032, 0.0088, 0.00172, 0.00132, 0.00116, 0.00086, 48), 28, 52, 1, "harbor", "", true, { archType: "stadium", roofKind: "ring", crownColor: "#fde68a" });
      pushPoly(hollowEllipsePoly(0.0032, 0.0088, 0.00162, 0.00124, 0.00124, 0.00094, 48), 52, 57, 2, "harbor", "#e8ddc6", false, { roofKind: "ring", crownColor: "#f4ca5c" });
      pushPoly(hollowEllipsePoly(0.0032, 0.0088, 0.00158, 0.00120, 0.00146, 0.00110, 48), 57, 59.2, 2, "harbor", "#f4ca5c", false, { roofKind: "ring", emissive: true });
      /* 4 Sleek Tapered Architectural Floodlight Masts (slender cylindrical pylons + slim LED arrays, no chunky grey T-blocks!) */
      [
        [0.00145, 0.00755], [0.00495, 0.00755],
        [0.00145, 0.01005], [0.00495, 0.01005]
      ].forEach(function (fl, fIdx) {
        pushOct(fl[0], fl[1], 0.00010, 0.00009, 0, 12, 0, "harbor", "#d6cfc0", 12, false);
        pushOct(fl[0], fl[1], 0.000058, 0.000054, 12, 52, 1, "harbor", "#cbd5e1", 12, false);
        pushOct(fl[0], fl[1], 0.000038, 0.000035, 52, 78, 2, "harbor", "#e2e8f0", 10, false);
        pushOct(fl[0], fl[1], 0.00011, 0.00007, 76, 80.5, 2, "harbor", "#fffbeb", 12, false, { emissive: true });
        pushLight(fl[0], fl[1], 82, 5.4, "#fffbeb", -1, false);
        pushLight(fl[0], fl[1], 74, 3.2, "#fde68a", fIdx * 0.5, false);
      });

      /* Hero: Nitro Motor Speedway (-0.0026, 0.0092) — Twin Glazed Grandstands + Start Gantry + Pit Garages */
      pushBox(-0.0026, 0.01095, 0.0031, 0.00048, 0, 20, 0, "harbor", "", true, { archType: "stadium" });
      pushBox(-0.0026, 0.01105, 0.0029, 0.00032, 20, 36, 2, "harbor", "#c25232", false, { crownColor: "#fde68a" });
      pushBox(-0.0026, 0.00745, 0.0029, 0.00044, 0, 16, 1, "harbor", "", true, { archType: "stadium" });
      pushBox(-0.0026, 0.00735, 0.0026, 0.00028, 16, 28, 2, "harbor", "", true, { archType: "glass" });
      /* Pit Lane Garages along south paddock */
      [-0.0036, -0.0026, -0.0016].forEach(function (gx) {
        pushBox(gx, 0.00685, 0.00072, 0.00038, 0, 14, 0, "harbor", "", true, { archType: "industrial" });
      });
      /* Illuminated Start/Finish Bridge Gantry spanning the South Straight */
      pushBox(-0.0026, 0.00805, 0.00028, 0.00088, 14, 23, 2, "harbor", "#f4ca5c", false, { emissive: true });
      pushBox(-0.0026, 0.00844, 0.00014, 0.00014, 0, 23, 1, "harbor", "#334155", false);
      pushBox(-0.0026, 0.00766, 0.00014, 0.00014, 0, 23, 1, "harbor", "#334155", false);
      /* Infield Race Control Glass Pavilion */
      pushOct(-0.0026, 0.0092, 0.00040, 0.00028, 0, 20, 2, "harbor", "", 10, true, { archType: "glass", crownColor: "#64748b" });
      /* Speedway Perimeter Track Floodlights */
      [[-0.0046, 0.0092], [-0.0006, 0.0092], [-0.0026, 0.0112], [-0.0026, 0.0072]].forEach(function (sl) {
        pushLight(sl[0], sl[1], 32, 4.6, "#fef08a", -1, false);
      });

      /* Hero: Signal Syndicate Broadcast Tower (-0.0056, 0.0072) — Sleek 176m Glass Observation Pod & Steel Needle Spire */
      pushBox(-0.0056, 0.0072, 0.00076, 0.00066, 0, 32, 0, "harbor", "", true, { archType: "glass" });
      pushOct(-0.0056, 0.0072, 0.00026, 0.00023, 32, 104, 1, "harbor", "", 16, true, { archType: "glass" });
      pushOct(-0.0056, 0.0072, 0.00042, 0.00036, 104, 118, 2, "harbor", "", 24, true, { archType: "glass", crownColor: "#64748b" });
      pushOct(-0.0056, 0.0072, 0.00024, 0.00020, 118, 126, 2, "harbor", "#9fb1c4", 16, false);
      pushOct(-0.0056, 0.0072, 0.000048, 0.000044, 126, 178, 2, "harbor", "#cbd5e1", 10, false);
      pushLight(-0.0056, 0.0072, 180, 4.0, "#ff3b5c", 2.8, true);

      /* North Coliseum Civic Strip, Media Complex, Sports Hotels & Park Pavilions (14 sculpted blocks!) */
      var northBlocks = [
        [-0.0054, 0.0110, 0.00108, 0.00080, 56, 4],
        [-0.0056, 0.0092, 0.00098, 0.00076, 48, 1],
        [-0.0046, 0.0058, 0.00102, 0.00074, 52, 0],
        [-0.0026, 0.0058, 0.00106, 0.00072, 44, 2],
        [-0.0006, 0.0062, 0.00102, 0.00076, 58, 3],
        [0.0006, 0.0064, 0.00104, 0.00076, 64, 1],
        [0.0004, 0.0090, 0.00088, 0.00074, 46, 5],
        [0.0004, 0.0112, 0.00106, 0.00078, 54, 0],
        [0.0022, 0.0114, 0.00102, 0.00074, 48, 2],
        [0.0046, 0.0114, 0.00104, 0.00076, 58, 4],
        [0.0058, 0.0094, 0.00098, 0.00078, 66, 3],
        [0.0056, 0.0064, 0.00104, 0.00076, 72, 5],
        [0.0032, 0.0062, 0.00106, 0.00074, 52, 1],
        [-0.0034, 0.0120, 0.00102, 0.00068, 42, 0]
      ];
      northBlocks.forEach(function (b) {
        pushSculptedBlock(b[0], b[1], b[2], b[3], b[4], b[5], "harbor", (b[5] % 2 === 0) ? "stone" : "glass");
      });

      /* =====================================================================
         5. SECTOR 3 SOUTH-WEST: DENSE DEEPWATER PORT (18 Warehouses, 3 Piers, 6 Cranes, 3 Ships, Lighthouse)
         ===================================================================== */
      var containerColors = ["#c25232", "#3e6fb0", "#dba83b", "#5d8c42"];

      /* Double-Row Back-Quay Industrial Warehouses, Customs HQ & Redline Chop Shop */
      [-0.0160, -0.0134, -0.0108, -0.0082, -0.0056, -0.0030, -0.0006, 0.0010].forEach(function (wx, wIdx) {
        pushBox(wx, -0.0056, 0.00145, 0.00066, 0, 22 + (wIdx % 3) * 6, 0, "harbor", "", true, { archType: "industrial" });
        pushBox(wx, -0.0056, 0.00112, 0.00038, 22 + (wIdx % 3) * 6, 30 + (wIdx % 3) * 6, 1, "harbor", "", true, { archType: "industrial" });
        if (wIdx < 7) {
          pushBox(wx + 0.0002, -0.0069, 0.00140, 0.00062, 0, 18 + ((wIdx + 1) % 3) * 4, 0, "harbor", "", true, { archType: "industrial" });
          pushBox(wx - 0.0003, -0.0076, 0.00054, 0.00024, 0, 12, 2, "harbor", containerColors[wIdx % 4], false);
          pushBox(wx + 0.00035, -0.0076, 0.00048, 0.00024, 0, 16, 2, "harbor", containerColors[(wIdx + 1) % 4], false);
        }
      });
      /* Port Authority Glass Control Building & Harbor Trauma Clinic */
      pushSculptedBlock(-0.0010, -0.0062, 0.00110, 0.00084, 62, 2, "harbor", "glass");
      pushSculptedBlock(-0.0146, -0.0060, 0.00108, 0.00082, 54, 5, "harbor", "industrial");

      /* Cylindrical Industrial Fuel Silos on West Industrial Quay */
      [-0.0168, -0.0159, -0.0150, -0.0164, -0.0155].forEach(function (sx, sI) {
        pushOct(sx, sI < 3 ? -0.0075 : -0.0082, 0.00030, 0.00025, 0, 30, 1, "harbor", "#e4dac6", 12, false);
      });

      /* Container Yards + 6 Illuminated Terracotta Gantry Cranes on the 3 Jutting Shipping Piers */
      [-0.0146, -0.0102, -0.0058].forEach(function (pierX, pIdx) {
        pushBox(pierX - 0.00026, -0.0085, 0.00038, 0.00088, 0, 14, 2, "harbor", containerColors[pIdx % 4], false);
        pushBox(pierX + 0.00024, -0.0096, 0.00036, 0.00082, 0, 18, 2, "harbor", containerColors[(pIdx + 2) % 4], false);
        pushBox(pierX - 0.00020, -0.0103, 0.00034, 0.00056, 0, 12, 2, "harbor", containerColors[(pIdx + 1) % 4], false);
        [-0.0086, -0.0101].forEach(function (cy) {
          pushBox(pierX + 0.00042, cy - 0.00018, 0.00011, 0.00010, 0, 46, 2, "harbor", "#c25232", false);
          pushBox(pierX + 0.00042, cy + 0.00018, 0.00011, 0.00010, 0, 46, 2, "harbor", "#c25232", false);
          pushBox(pierX + 0.00072, cy, 0.00096, 0.00044, 41, 46, 2, "harbor", "#d95b38", false, { crownColor: "#fde68a" });
          pushLight(pierX + 0.00042, cy, 48, 3.2, "#fbbf24", -1, false);
        });
      });

      /* 3 Deepwater Cargo Ships moored IN the water slips */
      [-0.0124, -0.0080, -0.0036].forEach(function (slipX, sIdx) {
        pushBox(slipX, -0.0095, 0.00054, 0.0022, 0, 9, 0, "harbor", "#2c3e50", false);
        pushBox(slipX, -0.00875, 0.00044, 0.00044, 9, 28, 2, "harbor", "", true, { archType: "glass" });
        pushBox(slipX, -0.00975, 0.00040, 0.00115, 9, 17, 2, "harbor", containerColors[sIdx % 4], false);
        pushBox(slipX, -0.00985, 0.00032, 0.00074, 17, 23, 2, "harbor", containerColors[(sIdx + 1) % 4], false);
        pushLight(slipX, -0.00875, 30, 2.8, "#fde68a", -1, false);
      });

      /* Hero: Harbor Lighthouse on stone breakwater jetty (-0.0018, -0.0112) */
      pushOct(-0.0018, -0.0112, 0.00036, 0.00030, 0, 10, 0, "harbor", "#cfc3ab", 10, false);
      pushOct(-0.0018, -0.0112, 0.00021, 0.00018, 10, 28, 2, "harbor", "#faf4e6", 10, false);
      pushOct(-0.0018, -0.0112, 0.00019, 0.00016, 28, 37, 2, "harbor", "#c25232", 10, false);
      pushOct(-0.0018, -0.0112, 0.00017, 0.00015, 37, 46, 2, "harbor", "#faf4e6", 10, false);
      pushOct(-0.0018, -0.0112, 0.00024, 0.00021, 46, 55, 2, "harbor", "#fef08a", 10, false, { emissive: true });
      pushOct(-0.0018, -0.0112, 0.00013, 0.00011, 55, 62, 2, "harbor", "#c25232", 8, false);
      pushLight(-0.0018, -0.0112, 52, 6.2, "#d4a359", 4.1, true);

      /* =====================================================================
         6. SECTOR 5 SOUTH-EAST: AIRPORT PENINSULA & EMERALD SUPERYACHT MARINA
         ===================================================================== */
      /* Hero: Curved Winged Glass & Steel International Airport Terminal (0.0138, -0.0076) */
      pushPoly(arcBandPoly(0.0138, -0.0064, 0.0016, 0.00085, 0.0024, 0.00140, Math.PI * 1.15, Math.PI * 1.85, 14), 0, 26, 1, "airport", "", true, { archType: "terminal", roofKind: "strip", stripSteps: 14, crownColor: "#7c93ab" });
      pushPoly(arcBandPoly(0.0138, -0.0064, 0.00175, 0.00095, 0.00225, 0.00130, Math.PI * 1.18, Math.PI * 1.82, 14), 26, 34, 2, "airport", "#e8eff5", false, { roofKind: "strip", stripSteps: 14 });
      /* 3 Glass Boarding Concourse Piers extending toward Apron */
      [0.0120, 0.0138, 0.0156].forEach(function (px) {
        pushBox(px, -0.0080, 0.00030, 0.00090, 0, 16, 0, "airport", "", true, { archType: "terminal", crownColor: "#64748b" });
      });

      /* Hero: Flared Air Traffic Control Tower (0.0168, -0.0068) */
      pushOct(0.0168, -0.0068, 0.00024, 0.00020, 0, 94, 1, "airport", "", 8, true, { archType: "terminal" });
      pushOct(0.0168, -0.0068, 0.00044, 0.00038, 94, 112, 2, "airport", "#64748b", 12, false, { emissive: true });
      pushOct(0.0168, -0.0068, 0.00024, 0.00020, 112, 126, 2, "airport", "#f5efe2", 10, false);
      pushLight(0.0168, -0.0068, 129, 4.8, "#fbbf24", 1.7, true);

      /* Diplomatic Jet Hangars, Air Cargo Terminal & Airport Hotel Cluster */
      pushBox(0.0176, -0.0056, 0.00150, 0.00088, 0, 24, 1, "airport", "", true, { archType: "terminal" });
      pushBox(0.0176, -0.0056, 0.00122, 0.00060, 24, 32, 2, "airport", "#e4dac6", false);
      pushBox(0.0184, -0.0072, 0.00130, 0.00080, 0, 22, 1, "airport", "", true, { archType: "industrial" });
      pushBox(0.0184, -0.0084, 0.00124, 0.00072, 0, 20, 0, "airport", "", true, { archType: "industrial" });
      pushSculptedBlock(0.0156, -0.0050, 0.00112, 0.00080, 68, 2, "airport", "glass");
      pushSculptedBlock(0.0138, -0.0049, 0.00116, 0.00078, 76, 0, "airport", "glass");
      pushSculptedBlock(0.0118, -0.0052, 0.00108, 0.00076, 62, 3, "airport", "glass");

      /* 6 Parked Jets on Terminal Apron */
      [0.0110, 0.0122, 0.0134, 0.0146, 0.0158, 0.0170].forEach(function (jx) {
        pushBox(jx, -0.00865, 0.00012, 0.00052, 2, 8, 2, "airport", "#f8fafc", false);
        pushBox(jx, -0.00860, 0.00052, 0.00012, 2, 7, 2, "airport", "#f8fafc", false);
        pushBox(jx, -0.00885, 0.00022, 0.00008, 2, 11, 2, "airport", "#64748b", false);
      });

      /* Illuminated Runway Edge Lights & Approach Lights along BOTH Runways 09L/27R & 09R/27L */
      for (var rl = 0; rl <= 9; rl++) {
        var rxPos = 0.0100 + (0.0188 - 0.0100) * (rl / 9);
        var edgeCol = (rl === 0) ? "#34d399" : (rl === 9 ? "#fb7185" : "#fef08a");
        pushLight(rxPos, -0.00922, 3, 2.6, edgeCol, -1, false);
        pushLight(rxPos, -0.01008, 3, 2.6, edgeCol, -1, false);
        if (rl >= 1 && rl <= 8) {
          var rx2 = 0.0106 + (0.0184 - 0.0106) * ((rl - 1) / 7);
          pushLight(rx2, -0.01092, 3, 2.6, "#fef08a", -1, false);
          pushLight(rx2, -0.01168, 3, 2.6, "#fef08a", -1, false);
        }
      }
      /* Runway Approach Flashers */
      [0.0092, 0.0095, 0.0193, 0.0196].forEach(function (ax, aIdx) {
        pushLight(ax, -0.00965, 3, 3.2, "#64748b", aIdx * 0.8, false);
      });

      /* Hero: Emerald Superyacht Marina Yacht Club + 8 Moored Superyachts */
      pushOct(0.0072, -0.0081, 0.00062, 0.00046, 0, 26, 1, "airport", "", 12, true, { archType: "villa", crownColor: "#64748b" });
      pushOct(0.0072, -0.0081, 0.00036, 0.00028, 26, 36, 2, "airport", "#64748b", 12, false, { emissive: true });
      [
        [0.0056, -0.0095], [0.0062, -0.0098], [0.0068, -0.0100], [0.0074, -0.0101],
        [0.0080, -0.0099], [0.0086, -0.0096], [0.0091, -0.0092], [0.0066, -0.0090]
      ].forEach(function (y) {
        pushBox(y[0], y[1], 0.00018, 0.00066, 0, 6, 2, "airport", "#faf4e6", false);
        pushBox(y[0], y[1] + 0.00005, 0.00012, 0.00032, 6, 13, 2, "airport", "#3e6fb0", false);
      });

      /* Dense Waterfront Luxury Villas, Marina Residences & Sovereign Sky Penthouses (16 structures!) */
      pushSculptedBlock(0.0082, -0.0056, 0.00108, 0.00086, 134, 4, "airport", "glass");
      pushSculptedBlock(0.0102, -0.0054, 0.00104, 0.00082, 114, 3, "airport", "glass");
      pushSculptedBlock(0.0066, -0.0054, 0.00096, 0.00078, 86, 1, "airport", "villa");
      pushSculptedBlock(0.0092, -0.0066, 0.00094, 0.00076, 72, 0, "airport", "villa");
      [
        [0.0056, -0.0062], [0.0066, -0.0066], [0.0055, -0.0072], [0.0064, -0.0074],
        [0.0078, -0.0068], [0.0086, -0.0074], [0.0098, -0.0076], [0.0106, -0.0068],
        [0.0052, -0.0082], [0.0096, -0.0114], [0.0110, -0.0121], [0.0132, -0.0122]
      ].forEach(function (v, vIdx) {
        pushBox(v[0], v[1], 0.00062, 0.00048, 0, 16 + (vIdx % 3) * 5, 0, "airport", "", true, { archType: "villa" });
        pushBox(v[0] + 0.00005, v[1], 0.00038, 0.00030, 16 + (vIdx % 3) * 5, 25 + (vIdx % 3) * 5, 2, "airport", "", true, { archType: "villa" });
      });

      /* Central Syndicate Plaza Infill (eliminates the empty Cadman Park / Harbor Apts / Morgue dark-green void on both desktop & mobile!) */
      pushBox(-0.00018, -0.00055, 0.00074, 0.00056, 0, 14, 0, "stone", "", true, { archType: "stone" });
      pushBox(-0.00018, -0.00055, 0.00050, 0.00038, 14, 42, 1, "stone", "", true, { archType: "deco", crownColor: "#f4ca5c" });
      pushOct(-0.00018, -0.00055, 0.00018, 0.00015, 42, 64, 2, "stone", "", 12, true, { archType: "glass", crownColor: "#f4ca5c" });
      pushOct(-0.00018, -0.00055, 0.00009, 0.00008, 64, 76, 2, "stone", "#f4ca5c", 8, false, { emissive: true });
      pushLight(-0.00018, -0.00055, 78, 3.4, "#d4a359", 0.6, false);
      /* Flanking Heritage Courtyard Wings & Syndicate Exchange (fills entire central void across all camera angles) */
      pushSculptedBlock(-0.00082, -0.00088, 0.00058, 0.00048, 38, 1, "stone");
      pushSculptedBlock(0.00048, -0.00096, 0.00056, 0.00046, 44, 4, "stone");
      pushSculptedBlock(-0.00068, -0.00012, 0.00052, 0.00044, 34, 2, "stone");
      pushSculptedBlock(0.00044, -0.00018, 0.00054, 0.00044, 40, 0, "stone");
      pushSculptedBlock(-0.00128, -0.00048, 0.00052, 0.00046, 36, 3, "stone");
      pushSculptedBlock(-0.00015, -0.00155, 0.00062, 0.00048, 42, 5, "stone");
      pushSculptedBlock(-0.00092, -0.00158, 0.00054, 0.00046, 32, 2, "stone");
      pushSculptedBlock(0.00056, -0.00162, 0.00054, 0.00046, 38, 1, "stone");
      /* Illuminated Central Promenade Plinth & Fountain */
      pushOct(-0.00015, -0.00105, 0.00024, 0.00020, 0, 4, 2, "stone", "#e4dac6", 12, false);
      pushOct(-0.00015, -0.00105, 0.00014, 0.00011, 4, 8, 2, "stone", "#7c93ab", 12, false, { emissive: true });
      pushLight(-0.00015, -0.00105, 11, 2.8, "#7c93ab", 0.9, false);

      /* Keep Central Core 100% dedicated inside district-surfaces111.mjs; our dedicated
         Three.js WebGL layer (zone-outer-architecture) renders ALL outer facades, roofs & lights! */
      state.outerFeatureCount = archItems.length;
      state.outerArchSource = { items: archItems, lights: lightPoints };
      if (typeof window !== "undefined") {
        window.__zoneOuterArchitecturalFeatures = [];
        window.__zoneOuterArchitectureCount = archItems.length;
      }

      return { type: "FeatureCollection", features: features };
    }

    /* =========================================================================
       3D LAYERED TREE-CANOPY GENERATOR (Corniche, Parks, Campus & Villas)
       ========================================================================= */
    function buildMetroTreesGeo() {
      var features = [];
      var tid = 8400;

      function addTree(dx, dy, r, h, tone) {
        features.push({
          type: "Feature",
          id: tid++,
          properties: {
            height: h,
            min_height: 3,
            tone: tone % 3
          },
          geometry: {
            type: "Polygon",
            coordinates: ellipsePoly(dx, dy, r, r * 0.82, 7, (tid % 5) * 0.4)
          }
        });
      }

      function addTreeCluster(cx, cy, count, spreadX, spreadY, seed) {
        for (var i = 0; i < count; i++) {
          var a = (i / Math.max(1, count)) * Math.PI * 2 + seed * 0.7;
          var rad = 0.45 + ((seed * 13 + i * 7) % 10) * 0.065;
          var tx = cx + Math.cos(a) * spreadX * rad;
          var ty = cy + Math.sin(a) * spreadY * rad;
          var r = 0.00018 + ((seed + i * 3) % 4) * 0.00004;
          var h = 9 + ((seed * 5 + i * 3) % 8);
          addTree(tx, ty, r, h, seed + i);
        }
      }

      /* 1. Central Civic Park Belt & Monument Roundabout (between Core & North Park) */
      [-0.0044, -0.0032, -0.0018, 0.0018, 0.0032, 0.0044].forEach(function (x, i) {
        addTreeCluster(x, 0.0043, 4, 0.00055, 0.00038, i + 1);
      });

      /* 2. Coliseum Civic Park (framing Stadium & Nitro Speedway) */
      [
        [-0.0058, 0.0092], [-0.0048, 0.0118], [-0.0004, 0.0114],
        [0.0004, 0.0088], [0.0012, 0.0112], [0.0052, 0.0110],
        [0.0056, 0.0088], [-0.0026, 0.0062], [0.0030, 0.0062]
      ].forEach(function (p, i) {
        addTreeCluster(p[0], p[1], 5, 0.00062, 0.00048, i + 11);
      });

      /* 3. West Riviera Corniche Promenade & Biotech University Green Campus */
      [-0.0030, -0.0012, 0.0016, 0.0034, 0.0052].forEach(function (y, i) {
        addTreeCluster(-0.0072, y, 3, 0.00028, 0.00042, i + 25);
      });
      addTreeCluster(-0.0144, 0.0066, 5, 0.00085, 0.00035, 33);
      addTreeCluster(-0.0166, 0.0052, 4, 0.00042, 0.00068, 37);
      addTreeCluster(-0.0124, 0.0044, 4, 0.00052, 0.00040, 41);

      /* 4. Financial Island Waterfront Corniche & Pinnacle Sculpture Park */
      [-0.0016, 0.0018, 0.0042, 0.0066].forEach(function (y, i) {
        addTreeCluster(0.0076, y, 3, 0.00026, 0.00044, i + 45);
      });
      [0.0002, 0.0028, 0.0054].forEach(function (y, i) {
        addTreeCluster(0.0178, y, 3, 0.00030, 0.00048, i + 52);
      });
      addTreeCluster(0.0124, 0.0012, 4, 0.00052, 0.00036, 59);
      addTreeCluster(0.0142, 0.0054, 4, 0.00054, 0.00038, 63);

      /* 5. Emerald Marina Promenade & Waterfront Villa Gardens */
      addTreeCluster(0.0062, -0.0050, 4, 0.00055, 0.00034, 71);
      addTreeCluster(0.0086, -0.0048, 4, 0.00055, 0.00032, 75);
      addTreeCluster(0.0074, -0.0070, 4, 0.00058, 0.00034, 79);
      addTreeCluster(0.0108, -0.0074, 3, 0.00042, 0.00032, 83);

      return { type: "FeatureCollection", features: features };
    }

    /* =========================================================================
       NATURAL COASTAL GEOGRAPHY: ORGANIC BAY, WINDING CANALS, SHALLOWS,
       SANDY COVE BEACHES, LUSH PARKS, DUAL RUNWAYS, SPEEDWAY & GRAND BOULEVARDS
       ========================================================================= */
    function buildMetroLandAndRoadsGeo() {
      /* Organic sculpted sector land silhouettes (matching island/peninsula geography) */
      var landFeatures = [
        {
          type: "Feature",
          id: 7101,
          properties: { id: "sector-neon", color: "#94a3b8" },
          geometry: {
            type: "Polygon",
            coordinates: smoothClosedPoly([
              [-0.0174, -0.0026], [-0.0150, -0.0038], [-0.0110, -0.0037],
              [-0.0072, -0.0034], [-0.0067, -0.0008], [-0.0069, 0.0024],
              [-0.0067, 0.0062], [-0.0092, 0.0073], [-0.0148, 0.0073],
              [-0.0175, 0.0054], [-0.0176, 0.0012]
            ], 2)
          }
        },
        {
          type: "Feature",
          id: 7102,
          properties: { id: "sector-citadel", color: "#eab308" },
          geometry: {
            type: "Polygon",
            coordinates: smoothClosedPoly([
              [0.0074, -0.0024], [0.0114, -0.0028], [0.0164, -0.0026],
              [0.0185, -0.0006], [0.0186, 0.0044], [0.0178, 0.0080],
              [0.0132, 0.0086], [0.0082, 0.0081], [0.0071, 0.0048],
              [0.0073, 0.0012]
            ], 2)
          }
        },
        {
          type: "Feature",
          id: 7103,
          properties: { id: "sector-harbor-north", color: "#f97316" },
          geometry: {
            type: "Polygon",
            coordinates: smoothClosedPoly([
              [-0.0064, 0.0052], [0.0062, 0.0052], [0.0068, 0.0084],
              [0.0058, 0.0125], [0.0002, 0.0129], [-0.0058, 0.0124],
              [-0.0066, 0.0086]
            ], 2)
          }
        },
        {
          type: "Feature",
          id: 7104,
          properties: { id: "sector-harbor", color: "#f97316" },
          geometry: {
            type: "Polygon",
            coordinates: smoothClosedPoly([
              [-0.0174, -0.0048], [0.0016, -0.0048], [0.0014, -0.0076],
              [-0.0022, -0.0082], [-0.0168, -0.0082], [-0.0176, -0.0066]
            ], 1)
          }
        },
        {
          type: "Feature",
          id: 7105,
          properties: { id: "sector-airport", color: "#64748b" },
          geometry: {
            type: "Polygon",
            coordinates: smoothClosedPoly([
              [0.0048, -0.0058], [0.0086, -0.0042], [0.0164, -0.0043],
              [0.0196, -0.0060], [0.0197, -0.0112], [0.0176, -0.0127],
              [0.0102, -0.0126], [0.0064, -0.0114], [0.0045, -0.0084]
            ], 2)
          }
        },
        /* Mainland North Civic Connector (seamlessly links Central Core to North Coliseum Parkland) */
        {
          type: "Feature",
          id: 7106,
          properties: { id: "sector-core-north", color: "#94a3b8" },
          geometry: {
            type: "Polygon",
            coordinates: closedRing([
              [-0.0048, 0.0033], [0.0048, 0.0033], [0.0052, 0.0056], [-0.0052, 0.0056]
            ])
          }
        },
        /* Mainland South Waterfront Connector (links Central Core seamlessly to South Port Promenade) */
        {
          type: "Feature",
          id: 7107,
          properties: { id: "sector-core-south", color: "#94a3b8" },
          geometry: {
            type: "Polygon",
            coordinates: closedRing([
              [-0.0048, -0.0052], [0.0018, -0.0052], [0.0028, -0.0033], [-0.0048, -0.0033]
            ])
          }
        }
      ];

      /* Opaque Full-World Ocean Mask with Exact Central Core Cutout Hole:
         Completely hides outer Brooklyn/NYC vector streets, East River water & bridges
         while keeping Central Core's real Streets v8 grid & 120 territory blocks 100% live! */
      var oceanMask = {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            id: 7200,
            properties: { kind: "ocean-mask" },
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  pt(-0.14, -0.10), pt(0.14, -0.10), pt(0.14, 0.10),
                  pt(-0.14, 0.10), pt(-0.14, -0.10)
                ],
                [
                  pt(-0.00475, -0.00345), pt(-0.00475, 0.00345),
                  pt(0.00475, 0.00345), pt(0.00475, -0.00345),
                  pt(-0.00475, -0.00345)
                ]
              ]
            }
          }
        ]
      };

      /* Internal Sheltered Water Basins carved cleanly inside our sculpted islands */
      var bayWater = {
        type: "FeatureCollection",
        features: [
          /* Emerald Superyacht Marina Sheltered Basin */
          {
            type: "Feature",
            id: 7205,
            properties: { kind: "marina" },
            geometry: {
              type: "Polygon",
              coordinates: ellipsePoly(0.0073, -0.0097, 0.0022, 0.00125, 18, 0)
            }
          },
          /* Central Monument Roundabout Reflecting Pool */
          {
            type: "Feature",
            id: 7206,
            properties: { kind: "pool" },
            geometry: {
              type: "Polygon",
              coordinates: ellipsePoly(0.0000, 0.0043, 0.00056, 0.00044, 16, 0)
            }
          }
        ]
      };

      /* Turquoise Shallow Coastal Shelf hugging shorelines & lagoons */
      var shallows = {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            id: 7231,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [0.0036, -0.0080], [0.0046, -0.0052], [0.0074, -0.0044],
                [0.0110, -0.0032], [0.0196, -0.0032], [0.0218, -0.0058],
                [0.0218, -0.0126], [0.0180, -0.0146], [0.0086, -0.0144],
                [0.0042, -0.0120]
              ], 2)
            }
          },
          {
            type: "Feature",
            id: 7232,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [0.0180, -0.0022], [0.0208, -0.0016], [0.0212, 0.0054],
                [0.0196, 0.0092], [0.0172, 0.0084], [0.0182, 0.0038]
              ], 2)
            }
          },
          {
            type: "Feature",
            id: 7233,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.0188, -0.0076], [-0.0010, -0.0076], [0.0026, -0.0086],
                [0.0012, -0.0128], [-0.0064, -0.0132], [-0.0168, -0.0128],
                [-0.0196, -0.0102]
              ], 2)
            }
          },
          {
            type: "Feature",
            id: 7234,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: ellipsePoly(0.0073, -0.0097, 0.0020, 0.0011, 16, 0)
            }
          }
        ]
      };

      /* Warm Sandy Corniche Cove Beaches */
      var beaches = {
        type: "FeatureCollection",
        features: [
          /* West Riviera South Cove Beach */
          {
            type: "Feature",
            id: 7251,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.0164, -0.0032], [-0.0128, -0.0036], [-0.0114, -0.0042],
                [-0.0148, -0.0044], [-0.0170, -0.0038]
              ], 2)
            }
          },
          /* East Financial Island Sunrise Corniche Beach */
          {
            type: "Feature",
            id: 7252,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [0.0181, 0.0004], [0.0191, 0.0012], [0.0192, 0.0056],
                [0.0184, 0.0074], [0.0177, 0.0068], [0.0182, 0.0032]
              ], 2)
            }
          },
          /* Emerald Marina Crescent Sand Beach */
          {
            type: "Feature",
            id: 7253,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: arcBandPoly(0.0073, -0.0092, 0.0016, 0.00075, 0.0022, 0.00118, Math.PI * 0.15, Math.PI * 0.85, 12)
            }
          },
          /* Airport Peninsula South Lagoon Beach */
          {
            type: "Feature",
            id: 7254,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [0.0092, -0.0122], [0.0144, -0.0123], [0.0150, -0.0129],
                [0.0102, -0.0130], [0.0086, -0.0125]
              ], 2)
            }
          }
        ]
      };

      /* Lush Green Urban Parks, Waterfront Corniche Promenades & Coliseum Pitch */
      var parks = {
        type: "FeatureCollection",
        features: [
          /* North Coliseum Civic Park (wide verdant civic belt) */
          {
            type: "Feature",
            id: 7261,
            properties: { kind: "park" },
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.0062, 0.0054], [0.0060, 0.0054], [0.0065, 0.0088],
                [0.0054, 0.0122], [-0.0054, 0.0122], [-0.0064, 0.0086]
              ], 2)
            }
          },
          /* Central Civic Parkway & Monument Roundabout Green Belt */
          {
            type: "Feature",
            id: 7262,
            properties: { kind: "park" },
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.0046, 0.0036], [0.0046, 0.0036], [0.0046, 0.0050],
                [-0.0046, 0.0050]
              ], 1)
            }
          },
          /* West Riviera Waterfront Corniche Promenade */
          {
            type: "Feature",
            id: 7263,
            properties: { kind: "park" },
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.0076, -0.0032], [-0.0068, -0.0032], [-0.0067, 0.0064],
                [-0.0077, 0.0064]
              ], 1)
            }
          },
          /* Biotech University Green Campus Grounds */
          {
            type: "Feature",
            id: 7264,
            properties: { kind: "park" },
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.0168, 0.0038], [-0.0122, 0.0038], [-0.0122, 0.0070],
                [-0.0168, 0.0070]
              ], 2)
            }
          },
          /* Financial Island West & East Waterfront Corniche Parks + Pinnacle Garden */
          {
            type: "Feature",
            id: 7265,
            properties: { kind: "park" },
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [0.0072, -0.0022], [0.0080, -0.0022], [0.0080, 0.0076],
                [0.0072, 0.0076]
              ], 1)
            }
          },
          {
            type: "Feature",
            id: 7266,
            properties: { kind: "park" },
            geometry: {
              type: "Polygon",
              coordinates: ellipsePoly(0.0134, 0.0032, 0.00175, 0.00145, 14, 0)
            }
          },
          /* Waterfront Villa Gardens overlooking Emerald Marina */
          {
            type: "Feature",
            id: 7267,
            properties: { kind: "park" },
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [0.0050, -0.0048], [0.0108, -0.0046], [0.0108, -0.0076],
                [0.0052, -0.0076]
              ], 2)
            }
          },
          /* Zone Coliseum Stadium Bright Emerald Inner Playing Field (48-seg smooth oval + mowed turf stripes) */
          {
            type: "Feature",
            id: 7268,
            properties: { kind: "pitch" },
            geometry: {
              type: "Polygon",
              coordinates: ellipsePoly(0.0032, 0.0088, 0.00112, 0.00084, 48, 0)
            }
          },
          {
            type: "Feature",
            id: 7270,
            properties: { kind: "pitch-stripe" },
            geometry: {
              type: "Polygon",
              coordinates: rectPoly(0.00240, 0.00826, 0.00264, 0.00934)
            }
          },
          {
            type: "Feature",
            id: 7271,
            properties: { kind: "pitch-stripe" },
            geometry: {
              type: "Polygon",
              coordinates: rectPoly(0.00296, 0.00814, 0.00320, 0.00946)
            }
          },
          {
            type: "Feature",
            id: 7272,
            properties: { kind: "pitch-stripe" },
            geometry: {
              type: "Polygon",
              coordinates: rectPoly(0.00352, 0.00822, 0.00376, 0.00938)
            }
          },
          /* Nitro Speedway Infield Lawn */
          {
            type: "Feature",
            id: 7269,
            properties: { kind: "pitch" },
            geometry: {
              type: "Polygon",
              coordinates: ellipsePoly(-0.0026, 0.0092, 0.00172, 0.00085, 36, 0)
            }
          }
        ]
      };

      /* Paved Infrastructure: Dual Runways, Taxiways, Apron, Speedway Oval Track, 3 Concrete Piers & Breakwaters */
      var pavedFeatures = [
        /* Main Runway 09L/27R */
        { type: "Feature", id: 7401, properties: { kind: "asphalt" }, geometry: { type: "Polygon", coordinates: rectPoly(0.0098, -0.0101, 0.0190, -0.0092) } },
        /* Parallel Runway 09R/27L */
        { type: "Feature", id: 7402, properties: { kind: "asphalt" }, geometry: { type: "Polygon", coordinates: rectPoly(0.0104, -0.0117, 0.0186, -0.0109) } },
        /* Terminal Apron & Parallel Taxiway */
        { type: "Feature", id: 7403, properties: { kind: "asphalt" }, geometry: { type: "Polygon", coordinates: rectPoly(0.0108, -0.0089, 0.0174, -0.0076) } },
        { type: "Feature", id: 7404, properties: { kind: "asphalt" }, geometry: { type: "Polygon", coordinates: rectPoly(0.0112, -0.0112, 0.0118, -0.0087) } },
        { type: "Feature", id: 7405, properties: { kind: "asphalt" }, geometry: { type: "Polygon", coordinates: rectPoly(0.0168, -0.0112, 0.0174, -0.0087) } },
        /* Nitro Motor Speedway Curved Oval Paved Asphalt Track */
        {
          type: "Feature",
          id: 7406,
          properties: { kind: "asphalt" },
          geometry: {
            type: "Polygon",
            coordinates: hollowEllipsePoly(-0.0026, 0.0092, 0.00255, 0.00148, 0.00176, 0.00088, 32)
          }
        },
        /* 3 Concrete Deepwater Shipping Piers jutting into the Bay (separated by real water slips!) */
        { type: "Feature", id: 7407, properties: { kind: "pier" }, geometry: { type: "Polygon", coordinates: rectPoly(-0.0154, -0.0110, -0.0138, -0.0078) } },
        { type: "Feature", id: 7408, properties: { kind: "pier" }, geometry: { type: "Polygon", coordinates: rectPoly(-0.0110, -0.0110, -0.0094, -0.0078) } },
        { type: "Feature", id: 7409, properties: { kind: "pier" }, geometry: { type: "Polygon", coordinates: rectPoly(-0.0066, -0.0110, -0.0050, -0.0078) } },
        /* Stone Breakwater Jetty curving out to Harbor Lighthouse (-0.0018, -0.0112) */
        {
          type: "Feature",
          id: 7410,
          properties: { kind: "pier" },
          geometry: {
            type: "Polygon",
            coordinates: closedRing([
              [-0.0024, -0.0078], [-0.0014, -0.0078], [-0.0011, -0.0100],
              [-0.0014, -0.0115], [-0.0023, -0.0115], [-0.0021, -0.0098]
            ])
          }
        },
        /* Crescent Superyacht Marina Stone Breakwater */
        {
          type: "Feature",
          id: 7411,
          properties: { kind: "pier" },
          geometry: {
            type: "Polygon",
            coordinates: arcBandPoly(0.0073, -0.0096, 0.0019, 0.00110, 0.00235, 0.00142, Math.PI * 1.05, Math.PI * 1.92, 16)
          }
        },
        /* Marina Yacht Pier Fingers */
        { type: "Feature", id: 7412, properties: { kind: "pier" }, geometry: { type: "Polygon", coordinates: rectPoly(0.0061, -0.0099, 0.0063, -0.0085) } },
        { type: "Feature", id: 7413, properties: { kind: "pier" }, geometry: { type: "Polygon", coordinates: rectPoly(0.0073, -0.0101, 0.0075, -0.0085) } },
        { type: "Feature", id: 7414, properties: { kind: "pier" }, geometry: { type: "Polygon", coordinates: rectPoly(0.0085, -0.0098, 0.0087, -0.0085) } },
        /* Zone Coliseum Circular Marble Civic Plaza & Promenade Apron */
        { type: "Feature", id: 7415, properties: { kind: "pier" }, geometry: { type: "Polygon", coordinates: ellipsePoly(0.0032, 0.0088, 0.00235, 0.00185, 24, 0) } },
        /* Grand Velvet Casino Forecourt Plaza */
        { type: "Feature", id: 7416, properties: { kind: "pier" }, geometry: { type: "Polygon", coordinates: ellipsePoly(-0.0102, 0.0008, 0.00155, 0.00118, 18, 0) } },
        /* Financial Island Pinnacle Sculpture Plaza */
        { type: "Feature", id: 7417, properties: { kind: "pier" }, geometry: { type: "Polygon", coordinates: ellipsePoly(0.0134, 0.0032, 0.00150, 0.00124, 16, 0) } }
      ];

      /* Mid-Depth Continental Shelf Bathymetry Band embracing the entire 3.2km Archipelago */
      var shelfMid = {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            id: 7220,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.0235, -0.0095], [-0.0195, -0.0165], [-0.0060, -0.0172],
                [0.0055, -0.0168], [0.0205, -0.0162], [0.0252, -0.0092],
                [0.0246, 0.0068], [0.0202, 0.0128], [0.0075, 0.0156],
                [-0.0085, 0.0154], [-0.0218, 0.0106], [-0.0242, 0.0012]
              ], 2)
            }
          }
        ]
      };

      /* Distant Atmospheric Atlantic Coastal Headlands & Outer Barrier Islands (100% opaque over Brooklyn) */
      var horizonLand = {
        type: "FeatureCollection",
        features: [
          /* Northern Coastal Mainland Headland across the Northern Sound */
          {
            type: "Feature",
            id: 7281,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.055, 0.0195], [-0.026, 0.0178], [-0.008, 0.0172],
                [0.012, 0.0168], [0.032, 0.0185], [0.058, 0.0205],
                [0.058, 0.048], [-0.055, 0.048]
              ], 2)
            }
          },
          /* Western Coastal Headland Ridge */
          {
            type: "Feature",
            id: 7282,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.058, -0.022], [-0.0265, -0.015], [-0.0248, -0.002],
                [-0.0258, 0.011], [-0.032, 0.020], [-0.058, 0.022]
              ], 2)
            }
          },
          /* Eastern Outer Barrier Sandspit Island */
          {
            type: "Feature",
            id: 7283,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [0.0272, -0.0115], [0.0335, -0.0082], [0.0358, 0.0045],
                [0.0310, 0.0124], [0.0268, 0.0086], [0.0264, -0.0032]
              ], 2)
            }
          },
          /* Southern Offshore Lighthouse Atoll */
          {
            type: "Feature",
            id: 7284,
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: smoothClosedPoly([
                [-0.022, -0.0215], [-0.009, -0.0192], [0.002, -0.0205],
                [0.001, -0.0245], [-0.014, -0.0255], [-0.024, -0.0240]
              ], 2)
            }
          }
        ]
      };

      /* Maritime Shipping Channel Guides */
      var shippingLanes = {
        type: "FeatureCollection",
        features: [
          { type: "Feature", id: 7291, properties: {}, geometry: { type: "LineString", coordinates: lineCoords([[-0.024, -0.0145], [-0.012, -0.0136], [-0.002, -0.0128], [0.0048, -0.0110], [0.0060, -0.0015], [0.0062, 0.0085], [0.0082, 0.0155]]) } },
          { type: "Feature", id: 7292, properties: {}, geometry: { type: "LineString", coordinates: lineCoords([[0.024, -0.0035], [0.013, -0.0035], [0.0060, -0.0036]]) } }
        ]
      };

      /* Runway & Speedway Painted Markings */
      var runwayCenter = {
        type: "FeatureCollection",
        features: [
          { type: "Feature", id: 7451, properties: {}, geometry: { type: "LineString", coordinates: [pt(0.0100, -0.00965), pt(0.0188, -0.00965)] } },
          { type: "Feature", id: 7452, properties: {}, geometry: { type: "LineString", coordinates: [pt(0.0106, -0.01130), pt(0.0184, -0.01130)] } },
          /* Speedway Center Racing Line Oval */
          { type: "Feature", id: 7453, properties: {}, geometry: { type: "LineString", coordinates: ellipseRing(-0.0026, 0.0092, 0.00215, 0.00118, 32, 0, false) } }
        ]
      };

      /* Wide Dual-Carriageway Grand Boulevards, Curved Corniche Highway, Roundabout & Dense Island Cross-Streets */
      var roadPaths = [
        /* Grand East-West Boulevard (West Riviera -> Riviera Arch Bridge -> Core -> Al-Noor Bridge -> Financial Island) */
        [[-0.0170, 0.0004], [-0.0124, 0.0004], [-0.0070, 0.0004], [-0.0046, 0.0004], [0.0046, 0.0004], [0.0074, 0.0004], [0.0134, 0.0004], [0.0178, 0.0004]],
        /* North Civic Boulevard & Coliseum Parkway (sweeping through Central Monument Roundabout) */
        [[-0.0164, 0.0042], [-0.0092, 0.0042], [-0.0064, 0.0043], [-0.0008, 0.0043]],
        [[0.0008, 0.0043], [0.0052, 0.0043], [0.0080, 0.0042], [0.0134, 0.0042], [0.0178, 0.0042]],
        /* Central Monument Roundabout Ring (0.0000, 0.0043) */
        null,
        /* Grand North-South Spine (Port Corniche -> Core -> Monument Roundabout -> Coliseum Park) */
        [[0.0000, -0.0074], [0.0000, -0.0034], [0.0000, 0.0036]],
        [[0.0000, 0.0050], [0.0000, 0.0122]],
        /* Curved Southern Coastal Corniche Highway (West Port -> Core Waterfront -> Emerald Bay overlook) */
        [[-0.0170, -0.0048], [-0.0120, -0.0046], [-0.0064, -0.0044], [-0.0012, -0.0042], [0.0032, -0.0040]],
        /* West Riviera Curved Corniche & Casino Avenue */
        [[-0.0164, -0.0028], [-0.0138, -0.0034], [-0.0096, -0.0032], [-0.0074, -0.0018], [-0.0074, 0.0022], [-0.0076, 0.0062], [-0.0114, 0.0068], [-0.0160, 0.0064]],
        [[-0.0124, -0.0032], [-0.0124, 0.0066]],
        /* Financial Island Waterfront Loop */
        [[0.0080, -0.0022], [0.0080, 0.0074], [0.0134, 0.0078], [0.0176, 0.0070], [0.0178, 0.0012], [0.0172, -0.0022], [0.0126, -0.0024], [0.0080, -0.0022]],
        /* Financial Island Spine -> Airport Causeway Bridge -> Terminal Loop & Marina Drive */
        [[0.0126, 0.0078], [0.0126, 0.0004], [0.0126, -0.0024], [0.0126, -0.0046], [0.0126, -0.0068]],
        [[0.0056, -0.0058], [0.0086, -0.0048], [0.0126, -0.0048], [0.0168, -0.0048], [0.0188, -0.0062]],
        [[0.0072, -0.0078], [0.0108, -0.0072], [0.0148, -0.0072], [0.0174, -0.0068]],
        /* Port Quay Industrial Drive */
        [[-0.0166, -0.0074], [-0.0102, -0.0075], [-0.0038, -0.0075], [0.0010, -0.0072]],
        /* Dense Financial Island Cross-Avenues (real urban block grid) */
        [[0.0080, 0.0020], [0.0178, 0.0020]],
        [[0.0080, 0.0058], [0.0176, 0.0058]],
        [[0.0080, -0.0008], [0.0176, -0.0008]],
        [[0.0100, -0.0023], [0.0100, 0.0076]],
        [[0.0150, -0.0023], [0.0150, 0.0076]],
        /* Dense West Riviera Cross-Avenues */
        [[-0.0168, -0.0014], [-0.0074, -0.0014]],
        [[-0.0168, 0.0024], [-0.0074, 0.0024]],
        [[-0.0164, 0.0056], [-0.0076, 0.0056]],
        [[-0.0094, -0.0032], [-0.0094, 0.0067]],
        [[-0.0146, -0.0032], [-0.0146, 0.0066]],
        /* North Coliseum & Speedway Park Drives */
        [[-0.0060, 0.0066], [0.0062, 0.0066]],
        [[-0.0054, 0.0116], [0.0054, 0.0116]],
        /* Port Pier Access Spurs & Airport Marina Lanes */
        [[-0.0146, -0.0048], [-0.0146, -0.0082]],
        [[-0.0102, -0.0048], [-0.0102, -0.0082]],
        [[-0.0058, -0.0048], [-0.0058, -0.0082]],
        [[0.0072, -0.0048], [0.0072, -0.0078]],
        [[0.0104, -0.0048], [0.0104, -0.0074]]
      ];

      var roads = roadPaths.map(function (path, rIdx) {
        var coords = path === null
          ? ellipseRing(0.0000, 0.0043, 0.00084, 0.00068, 20, 0, false)
          : lineCoords(path);
        return {
          type: "Feature",
          id: 7300 + rIdx,
          properties: { major: rIdx <= 6 || rIdx === 9 || rIdx === 10 ? 1 : 0 },
          geometry: { type: "LineString", coordinates: coords }
        };
      });

      return {
        oceanMask: oceanMask,
        shelfMid: shelfMid,
        horizonLand: horizonLand,
        shippingLanes: shippingLanes,
        land: { type: "FeatureCollection", features: landFeatures },
        water: bayWater,
        shallows: shallows,
        beaches: beaches,
        parks: parks,
        roads: { type: "FeatureCollection", features: roads },
        runway: { type: "FeatureCollection", features: pavedFeatures },
        runwayCenter: runwayCenter
      };
    }

    /* =========================================================================
       LIVING CITY ATMOSPHERE: 18 BOULEVARD/BRIDGE VEHICLES, 6 HARBOR BOATS,
       4 PULSING AVIATION/MARITIME BEACONS (Lightweight ~12fps, Auto-Paused)
       ========================================================================= */
    var VEHICLE_ROUTES = [
      /* 0-5: Grand East-West Boulevard across Riviera Bridge & Al-Noor Bridge */
      { pts: [[-0.0168, 0.00046], [0.0176, 0.00046]], speed: 0.0048, phase: 0.02, dir: 1 },
      { pts: [[-0.0168, 0.00046], [0.0176, 0.00046]], speed: 0.0044, phase: 0.34, dir: 1 },
      { pts: [[-0.0168, 0.00046], [0.0176, 0.00046]], speed: 0.0051, phase: 0.68, dir: 1 },
      { pts: [[0.0176, 0.00034], [-0.0168, 0.00034]], speed: 0.0046, phase: 0.14, dir: -1 },
      { pts: [[0.0176, 0.00034], [-0.0168, 0.00034]], speed: 0.0049, phase: 0.49, dir: -1 },
      { pts: [[0.0176, 0.00034], [-0.0168, 0.00034]], speed: 0.0042, phase: 0.82, dir: -1 },
      /* 6-9: Financial Island -> Airport Causeway Bridge -> Terminal Loop */
      { pts: [[0.01266, 0.0074], [0.01266, -0.0048], [0.0168, -0.0048], [0.0168, -0.0068]], speed: 0.0055, phase: 0.08, dir: 1 },
      { pts: [[0.01266, 0.0074], [0.01266, -0.0048], [0.0168, -0.0048], [0.0168, -0.0068]], speed: 0.0050, phase: 0.54, dir: 1 },
      { pts: [[0.0168, -0.0068], [0.01254, -0.0048], [0.01254, 0.0074]], speed: 0.0053, phase: 0.28, dir: -1 },
      { pts: [[0.0168, -0.0068], [0.01254, -0.0048], [0.01254, 0.0074]], speed: 0.0047, phase: 0.76, dir: -1 },
      /* 10-13: Grand North-South Spine & Coliseum Parkway */
      { pts: [[0.00006, -0.0072], [0.00006, 0.0035], [0.00075, 0.0043], [0.00006, 0.0051], [0.00006, 0.0120]], speed: 0.0056, phase: 0.11, dir: 1 },
      { pts: [[0.00006, -0.0072], [0.00006, 0.0035], [0.00075, 0.0043], [0.00006, 0.0051], [0.00006, 0.0120]], speed: 0.0052, phase: 0.61, dir: 1 },
      { pts: [[-0.00006, 0.0120], [-0.00006, 0.0051], [-0.00075, 0.0043], [-0.00006, 0.0035], [-0.00006, -0.0072]], speed: 0.0054, phase: 0.36, dir: -1 },
      { pts: [[-0.00006, 0.0120], [-0.00006, 0.0051], [-0.00075, 0.0043], [-0.00006, 0.0035], [-0.00006, -0.0072]], speed: 0.0049, phase: 0.85, dir: -1 },
      /* 14-15: Southern Coastal Corniche Highway */
      { pts: [[-0.0168, -0.0047], [-0.0080, -0.0044], [0.0030, -0.0040]], speed: 0.0052, phase: 0.22, dir: 1 },
      { pts: [[0.0030, -0.0041], [-0.0080, -0.0045], [-0.0168, -0.0048]], speed: 0.0050, phase: 0.71, dir: -1 },
      /* 16-17: Financial Island Waterfront Loop & West Riviera Loop */
      { pts: [[0.0080, -0.0020], [0.0080, 0.0072], [0.0176, 0.0070], [0.0176, -0.0020], [0.0080, -0.0020]], speed: 0.0038, phase: 0.18, dir: 1 },
      { pts: [[-0.0074, -0.0022], [-0.0074, 0.0062], [-0.0160, 0.0062], [-0.0160, -0.0024], [-0.0074, -0.0022]], speed: 0.0036, phase: 0.64, dir: -1 },
      /* 18-25: Central Downtown Syndicate Core Avenues (Cadman Plaza, Night Market, Harbor Apts, Central Bank, Precinct) */
      { pts: [[-0.0044, -0.0024], [0.0044, -0.0024]], speed: 0.0092, phase: 0.05, dir: 1 },
      { pts: [[0.0044, -0.00255], [-0.0044, -0.00255]], speed: 0.0088, phase: 0.44, dir: -1 },
      { pts: [[-0.0042, 0.0022], [0.0042, 0.0022]], speed: 0.0095, phase: 0.21, dir: 1 },
      { pts: [[0.0042, 0.00205], [-0.0042, 0.00205]], speed: 0.0086, phase: 0.72, dir: -1 },
      { pts: [[-0.0028, -0.0038], [-0.0028, 0.0036]], speed: 0.0094, phase: 0.15, dir: 1 },
      { pts: [[-0.00295, 0.0036], [-0.00295, -0.0038]], speed: 0.0089, phase: 0.62, dir: -1 },
      { pts: [[0.0026, -0.0038], [0.0026, 0.0036]], speed: 0.0091, phase: 0.33, dir: 1 },
      { pts: [[0.00245, 0.0036], [0.00245, -0.0038]], speed: 0.0087, phase: 0.81, dir: -1 }
    ];

    var BOAT_ROUTES = [
      /* 2 Ferries gliding up & down the winding Grand Canal */
      { pts: [[0.0059, -0.0078], [0.0060, -0.0018], [0.0059, 0.0038], [0.0068, 0.0108]], speed: 0.0022, phase: 0.10 },
      { pts: [[0.0068, 0.0108], [0.0059, 0.0038], [0.0060, -0.0018], [0.0059, -0.0078]], speed: 0.0020, phase: 0.58 },
      /* 2 Harbor Ferries crossing Southern Bay past the Lighthouse & Marina */
      { pts: [[-0.0165, -0.0132], [-0.0070, -0.0126], [0.0024, -0.0124], [0.0072, -0.0132]], speed: 0.0019, phase: 0.25 },
      { pts: [[0.0135, -0.0144], [0.0040, -0.0136], [-0.0030, -0.0126], [-0.0135, -0.0136]], speed: 0.0021, phase: 0.72 },
      /* 1 Riviera River Water Taxi */
      { pts: [[-0.0058, -0.0048], [-0.0058, 0.0016], [-0.0060, 0.0056], [-0.0076, 0.0102]], speed: 0.0024, phase: 0.42 },
      /* 1 Yacht cruising through Airport Strait into Emerald Bay */
      { pts: [[0.0205, -0.0036], [0.0140, -0.0035], [0.0078, -0.0037], [0.0036, -0.0076]], speed: 0.0023, phase: 0.88 }
    ];

    var BEACONS = [
      { id: "beacon-pinnacle", dx: 0.0134, dy: 0.0032, color: "#ff3b5c", phaseOff: 0.0 },
      { id: "beacon-atc", dx: 0.0168, dy: -0.0068, color: "#fbbf24", phaseOff: 1.6 },
      { id: "beacon-radio", dx: -0.0056, dy: 0.0072, color: "#ff3b5c", phaseOff: 3.1 },
      { id: "beacon-lighthouse", dx: -0.0018, dy: -0.0112, color: "#d4a359", phaseOff: 4.5 }
    ];

    function samplePolyline(pts, tNorm) {
      var t = ((tNorm % 1) + 1) % 1;
      var n = pts.length - 1;
      if (n <= 0) return pts[0] || [0, 0];
      var segLengths = [];
      var total = 0;
      for (var i = 0; i < n; i++) {
        var len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        segLengths.push(len);
        total += len;
      }
      var target = t * total;
      var acc = 0;
      for (var j = 0; j < n; j++) {
        if (acc + segLengths[j] >= target || j === n - 1) {
          var frac = segLengths[j] > 0 ? (target - acc) / segLengths[j] : 0;
          return [
            pts[j][0] + (pts[j + 1][0] - pts[j][0]) * frac,
            pts[j][1] + (pts[j + 1][1] - pts[j][1]) * frac
          ];
        }
        acc += segLengths[j];
      }
      return pts[0];
    }

    function buildLivingGeo(tick) {
      var features = [];
      var phaseKey = state.activePhase || computeDesiredPhase();
      var isNightLike = phaseKey === "night" || phaseKey === "dusk";
      var id = 8800;

      /* 18 Vehicles */
      VEHICLE_ROUTES.forEach(function (r, idx) {
        var pos = samplePolyline(r.pts, r.phase + tick * r.speed);
        var isHeadlight = r.dir > 0 || idx % 2 === 0;
        var col = isNightLike
          ? (isHeadlight ? "#fde68a" : "#fb7185")
          : (idx % 3 === 0 ? "#1e293b" : idx % 3 === 1 ? "#dc2626" : "#f8fafc");
        features.push({
          type: "Feature",
          id: id++,
          properties: {
            kind: "vehicle",
            color: col,
            glowColor: isNightLike ? col : "#94a3b8",
            radius: isNightLike ? 2.6 : 2.3,
            glowRadius: isNightLike ? 7.2 : 3.2,
            opacity: isNightLike ? 0.96 : 0.78,
            glowOpacity: isNightLike ? 0.48 : 0.14
          },
          geometry: { type: "Point", coordinates: pt(pos[0], pos[1]) }
        });
      });

      /* 6 Harbor Boats / Ferries */
      BOAT_ROUTES.forEach(function (b) {
        var pos = samplePolyline(b.pts, b.phase + tick * b.speed);
        features.push({
          type: "Feature",
          id: id++,
          properties: {
            kind: "boat",
            color: isNightLike ? "#e0f2fe" : "#ffffff",
            glowColor: "#64748b",
            radius: 3.1,
            glowRadius: isNightLike ? 8.5 : 5.6,
            opacity: 0.95,
            glowOpacity: isNightLike ? 0.44 : 0.30
          },
          geometry: { type: "Point", coordinates: pt(pos[0], pos[1]) }
        });
      });

      /* 4 Pulsing Aviation & Maritime Beacons */
      BEACONS.forEach(function (bc) {
        var pulse = state.reducedMotion ? 0.85 : (0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(tick * 0.28 + bc.phaseOff), 2));
        features.push({
          type: "Feature",
          id: id++,
          properties: {
            kind: "beacon",
            color: bc.color,
            glowColor: bc.color,
            radius: 2.8 + pulse * 1.8,
            glowRadius: 7.5 + pulse * 7.5,
            opacity: 0.45 + pulse * 0.55,
            glowOpacity: (isNightLike ? 0.62 : 0.34) * pulse
          },
          geometry: { type: "Point", coordinates: pt(bc.dx, bc.dy) }
        });
      });

      return { type: "FeatureCollection", features: features };
    }

    function tickLivingCity() {
      if (document.hidden || state.hostPaused || state.reducedMotion) return;
      if (!isMapStyleReady()) return;
      try {
        var src = map.getSource("metro-living-src");
        if (!src) return;
        var isPitched3d = (typeof map.getPitch === "function" ? map.getPitch() > 1 : true);
        if (isPitched3d && state.outerArchReady) {
          src.setData({ type: "FeatureCollection", features: [] });
          return;
        }
        state.livingTick += 1;
        src.setData(buildLivingGeo(state.livingTick));
      } catch (_) {}
    }

    function buildSectorLocksGeo() {
      return { type: 'FeatureCollection', features: [] };
      var features = [];
      var seq = 1;
      SECTORS.forEach(function (s) {
        var locked = state.playerLevel < s.minLevel;
        if (!locked) return;
        features.push({
          type: "Feature",
          id: 7500 + (seq++),
          properties: { id: s.id, minLevel: s.minLevel, color: s.color },
          geometry: { type: "Polygon", coordinates: rectPoly(s.bounds[0], s.bounds[1], s.bounds[2], s.bounds[3]) }
        });
        if (s.northBounds) {
          features.push({
            type: "Feature",
            id: 7500 + (seq++),
            properties: { id: s.id, minLevel: s.minLevel, color: s.color },
            geometry: { type: "Polygon", coordinates: rectPoly(s.northBounds[0], s.northBounds[1], s.northBounds[2], s.northBounds[3]) }
          });
        }
      });
      return { type: "FeatureCollection", features: features };
    }

    function buildMetroPoiGeo() {
      var ar = state.lang === "ar";
      return {
        type: "FeatureCollection",
        features: METRO_POIS.map(function (p, idx) {
          var locked = state.playerLevel < p.minLevel;
          var title = p.name[ar ? "ar" : "en"];
          var coinImg = ensureMetroCoinImage(p, locked);
          return {
            type: "Feature",
            id: 5000 + idx,
            properties: {
              id: p.id,
              sector: p.sector,
              minLevel: p.minLevel,
              locked: locked,
              iconImage: coinImg,
              color: p.color,
              strokeColor: locked ? "rgba(148, 163, 184, 0.38)" : "#64748b",
              label: (locked ? "Lv." + p.minLevel + " · " : "") + title
            },
            geometry: {
              type: "Point",
              coordinates: pt(p.dx, p.dy)
            }
          };
        })
      };
    }

    function safeAddSource(id, spec) {
      try {
        if (!map.getSource(id)) map.addSource(id, spec);
      } catch (_) {}
    }

    function safeAddLayer(spec, beforeId) {
      try {
        if (!map.getLayer(spec.id)) {
          if (beforeId && map.getLayer(beforeId)) map.addLayer(spec, beforeId);
          else map.addLayer(spec);
        }
      } catch (err) {
        try { document.body.dataset.zmxLayerErr = spec.id + ":" + String((err && err.message) || err); } catch (_) {}
      }
    }

    /* =========================================================================
       DEDICATED THREE.JS WEBGL OUTER ARCHITECTURE LAYER (`zone-outer-architecture`)
       Full procedural GLSL facades (curtain-wall glass, Art-Deco flutes, industrial
       brick, sweeping airport diagrid glass, classical Roman/modern Coliseum arches,
       coastal villas), shaded roofs + automatic mechanical penthouses, and glowing
       night window suites + perimeter roofline crowns + runway/stadium/bridge lights.
       ========================================================================= */
    var ARCH_STYLE_MAP = {
      stone: 0,
      glass: 1,
      deco: 2,
      industrial: 3,
      terminal: 4,
      stadium: 5,
      villa: 6
    };

    function hexToRgb01(hex, fallback) {
      var s = typeof hex === "string" ? hex.trim() : "";
      if (s.charAt(0) === "#") s = s.slice(1);
      if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
      if (!/^[0-9a-fA-F]{6}$/.test(s)) return fallback || [0.55, 0.62, 0.72];
      return [
        parseInt(s.slice(0, 2), 16) / 255,
        parseInt(s.slice(2, 4), 16) / 255,
        parseInt(s.slice(4, 6), 16) / 255
      ];
    }

    function hashString01(str) {
      var h = 2166136261;
      for (var i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return ((h >>> 0) % 10000) / 10000;
    }

    function mercatorCoord(coord) {
      var x = (coord[0] + 180) / 360;
      var y = (1 - Math.log(Math.tan(Math.PI / 4 + (coord[1] * Math.PI) / 360)) / Math.PI) / 2;
      return [x, y];
    }

    function pointInLocalRings(px, pz, rings) {
      var inside = false;
      for (var r = 0; r < rings.length; r++) {
        var ring = rings[r];
        for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
          var xi = ring[i][0], zi = ring[i][1];
          var xj = ring[j][0], zj = ring[j][1];
          if (((zi > pz) !== (zj > pz)) && (px < ((xj - xi) * (pz - zi)) / ((zj - zi) || 1e-9) + xi)) {
            inside = !inside;
          }
        }
      }
      return inside;
    }

    function ensureThreeModule() {
      if (state.threeMod) return Promise.resolve(state.threeMod);
      if (state.threePromise) return state.threePromise;
      try {
        var url = new URL("../lib/three184/three.module.js", window.location.href).href;
        state.threePromise = import(url).then(function (mod) {
          state.threeMod = mod;
          return mod;
        }).catch(function () {
          state.threePromise = null;
          return null;
        });
        return state.threePromise;
      } catch (_) {
        return Promise.resolve(null);
      }
    }

    function computeOuterSunDir(phaseKey) {
      var cfg = TIME_PHASES[phaseKey] || TIME_PHASES.day;
      var dir = (cfg && cfg.sun && cfg.sun.direction) || [138, 42];
      var az = (dir[0] * Math.PI) / 180;
      var pol = (dir[1] * Math.PI) / 180;
      var sinP = Math.sin(pol);
      var sx = Math.sin(az) * sinP;
      var sy = Math.cos(pol);
      var sz = -Math.cos(az) * sinP;
      var len = Math.hypot(sx, sy, sz) || 1;
      return [sx / len, Math.max(0.28, sy / len), sz / len];
    }

    function buildOuterArchGeometryData() {
      var src = state.outerArchSource;
      if (!src || !Array.isArray(src.items) || !src.items.length) return null;

      var CIRCUMFERENCE = 40075016.68557849;
      var origin = mercatorCoord(CENTER);
      var meter = 1 / (CIRCUMFERENCE * Math.cos((CENTER[1] * Math.PI) / 180));

      var wallPos = [], wallNorm = [], wallCol = [], wallUv = [], wallMeta = [];
      var solidPos = [], solidNorm = [], solidCol = [], solidMeta = [];
      var emPos = [], emCol = [], emPulse = [];

      function pushWallTri(p0, p1, p2, n, col, uv0, uv1, uv2, meta) {
        wallPos.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
        wallNorm.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
        wallCol.push(col[0], col[1], col[2], col[0], col[1], col[2], col[0], col[1], col[2]);
        wallUv.push(
          uv0[0], uv0[1], uv0[2], uv0[3],
          uv1[0], uv1[1], uv1[2], uv1[3],
          uv2[0], uv2[1], uv2[2], uv2[3]
        );
        wallMeta.push(
          meta[0], meta[1], meta[2], meta[3],
          meta[0], meta[1], meta[2], meta[3],
          meta[0], meta[1], meta[2], meta[3]
        );
      }

      function pushSolidTri(p0, p1, p2, n, col, kind) {
        solidPos.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
        solidNorm.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
        solidCol.push(col[0], col[1], col[2], col[0], col[1], col[2], col[0], col[1], col[2]);
        solidMeta.push(kind, kind, kind);
      }

      function pushSolidBox(cx, y0, y1, cz, w, d, col, kind) {
        var hx = w * 0.5, hz = d * 0.5;
        var a = [cx - hx, cz - hz], b = [cx + hx, cz - hz], c = [cx + hx, cz + hz], dd = [cx - hx, cz + hz];
        var sides = [
          [a, b, [0, 0, -1]],
          [b, c, [1, 0, 0]],
          [c, dd, [0, 0, 1]],
          [dd, a, [-1, 0, 0]]
        ];
        for (var s = 0; s < sides.length; s++) {
          var pA = sides[s][0], pB = sides[s][1], n = sides[s][2];
          var v0 = [pA[0], y0, pA[1]], v1 = [pB[0], y0, pB[1]], v2 = [pB[0], y1, pB[1]], v3 = [pA[0], y1, pA[1]];
          pushSolidTri(v0, v1, v2, n, col, kind);
          pushSolidTri(v0, v2, v3, n, col, kind);
        }
        var up = [0, 1, 0];
        pushSolidTri([a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], up, col, kind);
        pushSolidTri([a[0], y1, a[1]], [c[0], y1, c[1]], [dd[0], y1, dd[1]], up, col, kind);
      }

      function pushEmTri(p0, p1, p2, col, pulsePhase, dayVis) {
        emPos.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
        emCol.push(col[0], col[1], col[2], col[0], col[1], col[2], col[0], col[1], col[2]);
        emPulse.push(pulsePhase, dayVis, pulsePhase, dayVis, pulsePhase, dayVis);
      }

      function pushEmOcta(cx, cy, cz, r, col, pulsePhase, dayVis) {
        var top = [cx, cy + r, cz], bot = [cx, cy - r, cz];
        var e = [cx + r, cy, cz], w = [cx - r, cy, cz], s = [cx, cy, cz + r], n = [cx, cy, cz - r];
        pushEmTri(top, e, s, col, pulsePhase, dayVis);
        pushEmTri(top, s, w, col, pulsePhase, dayVis);
        pushEmTri(top, w, n, col, pulsePhase, dayVis);
        pushEmTri(top, n, e, col, pulsePhase, dayVis);
        pushEmTri(bot, s, e, col, pulsePhase, dayVis);
        pushEmTri(bot, w, s, col, pulsePhase, dayVis);
        pushEmTri(bot, n, w, col, pulsePhase, dayVis);
        pushEmTri(bot, e, n, col, pulsePhase, dayVis);
      }

      function defaultWallColor(archType, tone, accent) {
        if (accent) return hexToRgb01(accent, [0.68, 0.72, 0.78]);
        if (archType === "glass") {
          return tone === 0 ? [0.46, 0.60, 0.72] : tone === 1 ? [0.56, 0.71, 0.82] : [0.68, 0.80, 0.88];
        }
        if (archType === "deco") {
          return tone === 0 ? [0.76, 0.69, 0.60] : tone === 1 ? [0.83, 0.76, 0.68] : [0.70, 0.64, 0.74];
        }
        if (archType === "industrial") {
          return tone === 0 ? [0.62, 0.44, 0.36] : tone === 1 ? [0.70, 0.52, 0.41] : [0.56, 0.60, 0.64];
        }
        if (archType === "terminal") {
          return [0.74, 0.83, 0.89];
        }
        if (archType === "stadium") {
          return [0.87, 0.82, 0.72];
        }
        if (archType === "villa") {
          return tone === 0 ? [0.89, 0.85, 0.78] : [0.93, 0.90, 0.84];
        }
        return tone === 0 ? [0.72, 0.67, 0.59] : tone === 1 ? [0.80, 0.75, 0.67] : [0.86, 0.82, 0.74];
      }

      function defaultRoofColor(archType, tone, accent) {
        if (accent) {
          var ac = hexToRgb01(accent, [0.58, 0.62, 0.68]);
          return [Math.min(1, ac[0] * 1.04), Math.min(1, ac[1] * 1.04), Math.min(1, ac[2] * 1.04)];
        }
        if (archType === "glass") return tone === 2 ? [0.44, 0.54, 0.64] : [0.36, 0.45, 0.54];
        if (archType === "deco") return [0.64, 0.58, 0.52];
        if (archType === "industrial") return [0.48, 0.50, 0.52];
        if (archType === "terminal") return [0.84, 0.88, 0.92];
        if (archType === "stadium") return [0.88, 0.84, 0.75];
        if (archType === "villa") return [0.78, 0.54, 0.42];
        return [0.58, 0.55, 0.50];
      }

      function emitRoof(rings, roofKind, stripSteps, topY, col, isEmissive, dayVis) {
        var outer = rings[0];
        if (!outer || outer.length < 3) return;
        var up = [0, 1, 0];
        if (roofKind === "ring" && rings.length >= 2 && rings[1].length >= 3) {
          var inner = rings[1];
          var n = Math.min(outer.length, inner.length);
          /* Align inner ring winding & start index to outer[0] so quads never cross the hollow stadium pitch */
          var bestIdx = 0, bestDist = Infinity;
          for (var c0 = 0; c0 < n; c0++) {
            var dd0 = Math.hypot(outer[0][0] - inner[c0][0], outer[0][1] - inner[c0][1]);
            if (dd0 < bestDist) { bestDist = dd0; bestIdx = c0; }
          }
          var fwdIdx = (bestIdx + 1) % n;
          var revIdx = (bestIdx + n - 1) % n;
          var dFwd = Math.hypot(outer[1][0] - inner[fwdIdx][0], outer[1][1] - inner[fwdIdx][1]);
          var dRev = Math.hypot(outer[1][0] - inner[revIdx][0], outer[1][1] - inner[revIdx][1]);
          var stepSign = dRev < dFwd ? -1 : 1;
          for (var i = 0; i < n; i++) {
            var ni = (i + 1) % n;
            var ii0 = (bestIdx + i * stepSign + n * 4) % n;
            var ii1 = (bestIdx + ni * stepSign + n * 4) % n;
            var o0 = [outer[i][0], topY, outer[i][1]];
            var o1 = [outer[ni][0], topY, outer[ni][1]];
            var i0 = [inner[ii0][0], topY, inner[ii0][1]];
            var i1 = [inner[ii1][0], topY, inner[ii1][1]];
            if (isEmissive) {
              pushEmTri(o0, o1, i1, col, -1, dayVis);
              pushEmTri(o0, i1, i0, col, -1, dayVis);
            } else {
              pushSolidTri(o0, o1, i1, up, col, 0);
              pushSolidTri(o0, i1, i0, up, col, 0);
            }
          }
          return;
        }
        if (roofKind === "strip" && stripSteps >= 2 && outer.length >= (stripSteps + 1) * 2) {
          var half = stripSteps + 1;
          for (var s = 0; s < stripSteps; s++) {
            var a0 = outer[s];
            var a1 = outer[s + 1];
            var b0 = outer[outer.length - 1 - s];
            var b1 = outer[outer.length - 2 - s];
            if (!a0 || !a1 || !b0 || !b1) continue;
            var va0 = [a0[0], topY, a0[1]], va1 = [a1[0], topY, a1[1]];
            var vb0 = [b0[0], topY, b0[1]], vb1 = [b1[0], topY, b1[1]];
            if (isEmissive) {
              pushEmTri(va0, va1, vb1, col, -1, dayVis);
              pushEmTri(va0, vb1, vb0, col, -1, dayVis);
            } else {
              pushSolidTri(va0, va1, vb1, up, col, 0);
              pushSolidTri(va0, vb1, vb0, up, col, 0);
            }
          }
          return;
        }
        var cx = 0, cz = 0;
        for (var k = 0; k < outer.length; k++) {
          cx += outer[k][0];
          cz += outer[k][1];
        }
        cx /= outer.length;
        cz /= outer.length;
        var centerPt = [cx, topY, cz];
        for (var f = 0; f < outer.length; f++) {
          var nf = (f + 1) % outer.length;
          var pA = [outer[f][0], topY, outer[f][1]];
          var pB = [outer[nf][0], topY, outer[nf][1]];
          if (isEmissive) {
            pushEmTri(centerPt, pA, pB, col, -1, dayVis);
          } else {
            pushSolidTri(centerPt, pA, pB, up, col, 0);
          }
        }
      }

      for (var idx = 0; idx < src.items.length; idx++) {
        var feat = src.items[idx];
        var props = feat && feat.properties;
        var coords = feat && feat.geometry && feat.geometry.coordinates;
        if (!props || !Array.isArray(coords) || !coords.length) continue;

        var minZ = Math.max(0, Number(props.min_height) || 0);
        var maxZ = Number(props.height) || 0;
        var wallH = maxZ - minZ;
        if (!(wallH > 0.05)) continue;

        var rings = [];
        for (var rIdx = 0; rIdx < coords.length; rIdx++) {
          var rawRing = coords[rIdx];
          if (!Array.isArray(rawRing) || rawRing.length < 4) continue;
          var loc = [];
          for (var pIdx = 0; pIdx < rawRing.length - 1; pIdx++) {
            var m = mercatorCoord(rawRing[pIdx]);
            loc.push([(m[0] - origin[0]) / meter, (m[1] - origin[1]) / meter]);
          }
          if (loc.length >= 3) rings.push(loc);
        }
        if (!rings.length) continue;

        var archType = props.archType || "stone";
        var tone = Number(props.tone) || 0;
        var isEmissive = !!props.emissive;
        var isWindowed = !isEmissive && archType !== "accent" && archType !== "bridge";
        var styleId = ARCH_STYLE_MAP[archType] !== undefined ? ARCH_STYLE_MAP[archType] : 0;
        var bHash = hashString01(String(props.providerId || feat.id || idx));
        var wCol = defaultWallColor(archType, tone, props.accent);
        var rCol = defaultRoofColor(archType, tone, props.accent);
        var crownRgb = props.crownColor ? hexToRgb01(props.crownColor, null) : null;

        for (var r2 = 0; r2 < rings.length; r2++) {
          var ring = rings[r2];
          for (var e = 0; e < ring.length; e++) {
            var a = ring[e];
            var b = ring[(e + 1) % ring.length];
            var dx = b[0] - a[0];
            var dz = b[1] - a[1];
            var edgeLen = Math.hypot(dx, dz);
            if (edgeLen < 0.08) continue;
            var nx = -dz / edgeLen;
            var nz = dx / edgeLen;
            var mx = (a[0] + b[0]) * 0.5;
            var mz = (a[1] + b[1]) * 0.5;
            if (pointInLocalRings(mx + nx * 0.14, mz + nz * 0.14, rings)) {
              nx = -nx;
              nz = -nz;
            }
            var nVec = [nx, 0, nz];
            var v0 = [a[0], minZ, a[1]];
            var v1 = [b[0], minZ, b[1]];
            var v2 = [b[0], maxZ, b[1]];
            var v3 = [a[0], maxZ, a[1]];

            if (isEmissive) {
              pushEmTri(v0, v1, v2, wCol, -1, 0.85);
              pushEmTri(v0, v2, v3, wCol, -1, 0.85);
            } else if (isWindowed) {
              var uv0 = [0, 0, edgeLen, wallH];
              var uv1 = [edgeLen, 0, edgeLen, wallH];
              var uv2 = [edgeLen, wallH, edgeLen, wallH];
              var uv3 = [0, wallH, edgeLen, wallH];
              var meta = [styleId, bHash, minZ, tone];
              pushWallTri(v0, v1, v2, nVec, wCol, uv0, uv1, uv2, meta);
              pushWallTri(v0, v2, v3, nVec, wCol, uv0, uv2, uv3, meta);
            } else {
              pushSolidTri(v0, v1, v2, nVec, wCol, archType === "bridge" ? 2 : 1);
              pushSolidTri(v0, v2, v3, nVec, wCol, archType === "bridge" ? 2 : 1);
            }

            if (crownRgb && r2 === 0 && wallH >= 8) {
              var cBot = Math.max(minZ, maxZ - 1.35);
              var cTop = maxZ + 0.35;
              var off = 0.18;
              var ca = [a[0] + nx * off, a[1] + nz * off];
              var cb = [b[0] + nx * off, b[1] + nz * off];
              var cv0 = [ca[0], cBot, ca[1]];
              var cv1 = [cb[0], cBot, cb[1]];
              var cv2 = [cb[0], cTop, cb[1]];
              var cv3 = [ca[0], cTop, ca[1]];
              pushEmTri(cv0, cv1, cv2, crownRgb, -1, 0.42);
              pushEmTri(cv0, cv2, cv3, crownRgb, -1, 0.42);
            }
          }
        }

        emitRoof(rings, props.roofKind || "convex", props.stripSteps || 0, maxZ, isEmissive ? wCol : rCol, isEmissive, 0.85);

        /* Automatic sculptural rooftop mechanical penthouses on tall windowed towers */
        if (isWindowed && archType !== "stadium" && archType !== "terminal" && maxZ >= 44 && rings[0].length <= 10) {
          var oRing = rings[0];
          var minX = Infinity, maxX = -Infinity, minZ2 = Infinity, maxZ2 = -Infinity;
          for (var q = 0; q < oRing.length; q++) {
            if (oRing[q][0] < minX) minX = oRing[q][0];
            if (oRing[q][0] > maxX) maxX = oRing[q][0];
            if (oRing[q][1] < minZ2) minZ2 = oRing[q][1];
            if (oRing[q][1] > maxZ2) maxZ2 = oRing[q][1];
          }
          var bw = maxX - minX;
          var bd = maxZ2 - minZ2;
          if (bw > 9 && bd > 9) {
            var rcx = (minX + maxX) * 0.5;
            var rcz = (minZ2 + maxZ2) * 0.5;
            var phH = Math.min(6.5, 2.8 + wallH * 0.04);
            var phCol = [rCol[0] * 0.84, rCol[1] * 0.86, rCol[2] * 0.90];
            var capCol = [rCol[0] * 0.68, rCol[1] * 0.72, rCol[2] * 0.78];
            pushSolidBox(rcx, maxZ, maxZ + phH, rcz, bw * 0.42, bd * 0.42, phCol, 1);
            pushSolidBox(rcx + bw * 0.05, maxZ + phH, maxZ + phH + 2.2, rcz - bd * 0.04, bw * 0.22, bd * 0.22, capCol, 1);
          }
        }
      }

      if (Array.isArray(src.lights)) {
        for (var li = 0; li < src.lights.length; li++) {
          var lt = src.lights[li];
          if (!lt || !lt.coord) continue;
          var lm = mercatorCoord(lt.coord);
          var lx = (lm[0] - origin[0]) / meter;
          var lz = (lm[1] - origin[1]) / meter;
          var ly = Number(lt.z) || 4;
          var lr = Math.max(1.2, Number(lt.size) || 2.4);
          var lCol = hexToRgb01(lt.color, [1.0, 0.86, 0.55]);
          pushEmOcta(lx, ly, lz, lr, lCol, lt.pulsePhase !== undefined ? lt.pulsePhase : -1, lt.dayVisible ? 0.88 : 0.08);
        }
      }

      return {
        origin: { x: origin[0], y: origin[1], meter: meter },
        walls: { pos: wallPos, norm: wallNorm, col: wallCol, uv: wallUv, meta: wallMeta },
        solids: { pos: solidPos, norm: solidNorm, col: solidCol, meta: solidMeta },
        emissive: { pos: emPos, col: emCol, pulse: emPulse }
      };
    }

    function getLocalOrigin() {
      var CIRCUMFERENCE = 40075016.68557849;
      var origin = mercatorCoord(CENTER);
      var meter = 1 / (CIRCUMFERENCE * Math.cos((CENTER[1] * Math.PI) / 180));
      return { x: origin[0], y: origin[1], meter: meter };
    }

    function updateCamLocalPos(mapObj, originObj, outVec3) {
      if (mapObj && typeof mapObj.getFreeCameraOptions === "function") {
        try {
          var fc = mapObj.getFreeCameraOptions();
          if (fc && fc.position && Number.isFinite(fc.position.x) && Number.isFinite(fc.position.y) && Number.isFinite(fc.position.z)) {
            outVec3.set(
              (fc.position.x - originObj.x) / originObj.meter,
              fc.position.z / originObj.meter,
              (fc.position.y - originObj.y) / originObj.meter
            );
            return;
          }
        } catch (_) {}
      }
      var c = mapObj && typeof mapObj.getCenter === "function" ? mapObj.getCenter() : { lng: CENTER[0], lat: CENTER[1] };
      var cm = mercatorCoord([c.lng, c.lat]);
      outVec3.set((cm[0] - originObj.x) / originObj.meter, 900.0, (cm[1] - originObj.y) / originObj.meter + 800.0);
    }

    function updateCamLocalArr(mapObj, originObj, outArr3) {
      if (mapObj && typeof mapObj.getFreeCameraOptions === "function") {
        try {
          var fc = mapObj.getFreeCameraOptions();
          if (fc && fc.position && Number.isFinite(fc.position.x) && Number.isFinite(fc.position.y) && Number.isFinite(fc.position.z)) {
            outArr3[0] = (fc.position.x - originObj.x) / originObj.meter;
            outArr3[1] = fc.position.z / originObj.meter;
            outArr3[2] = (fc.position.y - originObj.y) / originObj.meter;
            return;
          }
        } catch (_) {}
      }
      var c = mapObj && typeof mapObj.getCenter === "function" ? mapObj.getCenter() : { lng: CENTER[0], lat: CENTER[1] };
      var cm = mercatorCoord([c.lng, c.lat]);
      outArr3[0] = (cm[0] - originObj.x) / originObj.meter;
      outArr3[1] = 900.0;
      outArr3[2] = (cm[1] - originObj.y) / originObj.meter + 800.0;
    }

    function multiplyMat4ColMajor(out, a, b) {
      for (var col = 0; col < 4; col++) {
        var b0 = b[col * 4];
        var b1 = b[col * 4 + 1];
        var b2 = b[col * 4 + 2];
        var b3 = b[col * 4 + 3];
        out[col * 4]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
        out[col * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
        out[col * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
        out[col * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
      }
      return out;
    }

    function syncOuterArchVisibility() {
      if (!map || !isMapStyleReady()) return;
      var tilted = typeof map.getPitch === "function" ? map.getPitch() > 1 : true;
      var useThree = !!(state.outerArchReady && tilted && map.getLayer("zone-outer-architecture"));
      if (map.getLayer("metro-outer-skyline-3d") && map.setLayoutProperty) {
        try {
          map.setLayoutProperty("metro-outer-skyline-3d", "visibility", useThree ? "none" : "visible");
        } catch (_) {}
      }
      if (map.getLayer("zone-outer-architecture") && map.setLayoutProperty) {
        try {
          map.setLayoutProperty("zone-outer-architecture", "visibility", useThree ? "visible" : "none");
        } catch (_) {}
      }
      /* Hide flat 2D GeoJSON living dots & blocky hexagonal 2D trees whenever AAA 3D GPU-instanced city is active */
      ["metro-living-glow", "metro-living-dots", "metro-trees-3d"].forEach(function (lid) {
        if (map.getLayer(lid) && map.setLayoutProperty) {
          try {
            map.setLayoutProperty(lid, "visibility", useThree ? "none" : "visible");
          } catch (_) {}
        }
      });
    }

    /* =========================================================================
       v187 AAA REFLECTIVE OCEAN & HARBOR WATER LAYER (`zone-aaa-water`)
       Raw WebGL2/WebGL1 custom layer (1 draw call) inserted directly BEFORE
       `metro-land-sectors` so every island coastline, beach, pier & breakwater
       masks animated Fresnel + wave-normal + nocturnal-reflection water cleanly!
       ========================================================================= */
    function installAaaWaterLayer(beforeId) {
      if (!map || !isMapStyleReady()) return;
      if (map.getLayer("zone-aaa-water")) return;

      var origin = getLocalOrigin();
      var startMs = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
      var camLocalArr = new Float32Array(3);
      var mvpMatArr = new Float32Array(16);
      /* Column-major localMat matching Three.js localMat: (x, y, z) -> (origin.x + m*x, origin.y + m*z, m*y) */
      var localMatArr = new Float32Array([
        origin.meter, 0, 0, 0,
        0, 0, origin.meter, 0,
        0, origin.meter, 0, 0,
        origin.x, origin.y, 0, 1
      ]);

      function llToXZ(dx, dy) {
        var m = mercatorCoord(pt(dx, dy));
        return [(m[0] - origin.x) / origin.meter, (m[1] - origin.y) / origin.meter];
      }

      /* 4 non-overlapping Mercator quads framing the exact Central Core cutout hole */
      var hx0 = llToXZ(-0.00475, 0)[0];
      var hx1 = llToXZ(0.00475, 0)[0];
      var hzMin = llToXZ(0, 0.00345)[1];  /* North edge of hole (-Z) */
      var hzMax = llToXZ(0, -0.00345)[1]; /* South edge of hole (+Z) */
      var ox0 = llToXZ(-0.065, 0)[0];
      var ox1 = llToXZ(0.065, 0)[0];
      var ozMin = llToXZ(0, 0.065)[1];
      var ozMax = llToXZ(0, -0.065)[1];

      var waterVerts = new Float32Array(48);
      var vOff = 0;
      function pushQuadXZ(x0, z0, x1, z1) {
        waterVerts[vOff++] = x0; waterVerts[vOff++] = z0;
        waterVerts[vOff++] = x1; waterVerts[vOff++] = z0;
        waterVerts[vOff++] = x1; waterVerts[vOff++] = z1;
        waterVerts[vOff++] = x0; waterVerts[vOff++] = z0;
        waterVerts[vOff++] = x1; waterVerts[vOff++] = z1;
        waterVerts[vOff++] = x0; waterVerts[vOff++] = z1;
      }
      pushQuadXZ(ox0, ozMin, ox1, hzMin); /* North ocean strip */
      pushQuadXZ(ox0, hzMax, ox1, ozMax); /* South ocean strip */
      pushQuadXZ(ox0, hzMin, hx0, hzMax); /* West mid strip */
      pushQuadXZ(hx1, hzMin, ox1, hzMax); /* East mid strip */

      var waterVsSrc = [
        "precision highp float;",
        "attribute vec2 aLocalXZ;",
        "uniform mat4 uMvpLocal;",
        "varying vec2 vWorldXZ;",
        "void main() {",
        "  vWorldXZ = aLocalXZ;",
        "  gl_Position = uMvpLocal * vec4(aLocalXZ.x, 0.0, aLocalXZ.y, 1.0);",
        "}"
      ].join("\n");

      var waterFsSrc = [
        "precision highp float;",
        "uniform float uTime;",
        "uniform float uDaylight;",
        "uniform float uNightGlow;",
        "uniform float uPhase;",
        "uniform vec3  uSunDir;",
        "uniform vec3  uSunTint;",
        "uniform vec3  uSkyTop;",
        "uniform vec3  uSkyHorizon;",
        "uniform vec3  uCamLocalPos;",
        "varying vec2 vWorldXZ;",
        "float hash21(vec2 p) {",
        "  p = fract(p * vec2(127.1, 311.7));",
        "  p += dot(p, p + 34.53);",
        "  return fract(p.x * p.y);",
        "}",
        "float vnoise(vec2 p) {",
        "  vec2 i = floor(p);",
        "  vec2 f = fract(p);",
        "  vec2 u = f * f * (3.0 - 2.0 * f);",
        "  return mix(",
        "    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),",
        "    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),",
        "    u.y",
        "  );",
        "}",
        "float waveH(vec2 p, float t) {",
        "  float w1 = vnoise(p * 0.022 + vec2(t * 0.32, t * 0.19));",
        "  float w2 = vnoise(p * 0.068 - vec2(t * 0.45, -t * 0.36)) * 0.45;",
        "  float w3 = sin(p.x * 0.035 + p.y * 0.024 + t * 1.15) * 0.18;",
        "  return w1 + w2 + w3;",
        "}",
        "vec3 acesTone(vec3 x) {",
        "  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);",
        "}",
        "void main() {",
        "  vec3 worldPos = vec3(vWorldXZ.x, 0.0, vWorldXZ.y);",
        "  vec3 toCam = uCamLocalPos - worldPos;",
        "  float dist = length(toCam);",
        "  vec3 V = toCam / max(dist, 0.001);",
        "  float eps = 2.4;",
        "  float h0 = waveH(vWorldXZ, uTime);",
        "  float hx = waveH(vWorldXZ + vec2(eps, 0.0), uTime);",
        "  float hz = waveH(vWorldXZ + vec2(0.0, eps), uTime);",
        "  float distFade = 1.0 - smoothstep(1400.0, 4800.0, dist);",
        "  float bumpAmp = mix(0.18, 0.52, distFade);",
        "  vec3 N = normalize(vec3((h0 - hx) * bumpAmp, 1.0, (h0 - hz) * bumpAmp));",
        "  float ndv = max(dot(N, V), 0.02);",
        "  float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 4.5);",
        "  float radial = length(vWorldXZ) / 2600.0;",
        "  float shallowMask = 1.0 - smoothstep(0.35, 1.35, radial);",
        "  vec3 dayDeep     = vec3(0.04, 0.21, 0.38);",
        "  vec3 dayShallow  = vec3(0.11, 0.44, 0.55);",
        "  vec3 nightDeep   = vec3(0.015, 0.035, 0.075);",
        "  vec3 nightShal   = vec3(0.035, 0.095, 0.165);",
        "  vec3 waterBody = mix(",
        "    mix(nightDeep, nightShal, shallowMask),",
        "    mix(dayDeep, dayShallow, shallowMask),",
        "    clamp(uDaylight, 0.0, 1.0)",
        "  );",
        "  vec3 R = reflect(-V, N);",
        "  float skyT = clamp(R.y * 1.35 + 0.15, 0.0, 1.0);",
        "  vec3 skyRefl = mix(uSkyHorizon, uSkyTop, skyT);",
        "  vec3 L = normalize(uSunDir);",
        "  vec3 H = normalize(L + V);",
        "  float ndh = max(dot(N, H), 0.0);",
        "  float specTight = pow(ndh, 180.0) * mix(1.35, 2.2, smoothstep(1.5, 3.0, uPhase));",
        "  float specBroad = pow(ndh, 24.0) * 0.22;",
        "  vec3 sunGlitter = uSunTint * (specTight + specBroad) * (0.45 + 0.55 * (1.0 - uNightGlow * 0.35));",
        "  float glow = clamp(uNightGlow, 0.0, 1.0);",
        "  float coreHalo = exp(-dot(vWorldXZ, vWorldXZ) / 950000.0);",
        "  float eastHalo = exp(-dot(vWorldXZ - vec2(1150.0, -180.0), vWorldXZ - vec2(1150.0, -180.0)) / 520000.0);",
        "  float westHalo = exp(-dot(vWorldXZ - vec2(-1120.0, 160.0), vWorldXZ - vec2(-1120.0, 160.0)) / 480000.0);",
        "  float rippleStreak = 0.55 + 0.45 * sin(vWorldXZ.x * 0.14 + N.x * 16.0 + uTime * 1.8)",
        "                             * cos(vWorldXZ.y * 0.11 + N.z * 14.0 - uTime * 1.4);",
        "  vec3 cityRefl = (vec3(1.00, 0.72, 0.34) * coreHalo",
        "                 + vec3(0.32, 0.76, 1.00) * eastHalo",
        "                 + vec3(0.95, 0.42, 0.88) * westHalo) * rippleStreak * glow * 0.65;",
        "  vec3 col = mix(waterBody, skyRefl, clamp(fresnel * 0.82 + 0.08, 0.0, 0.92));",
        "  col += sunGlitter + cityRefl;",
        "  float fogAmt = 1.0 - exp(-max(0.0, dist - 1400.0) * 0.00024);",
        "  vec3 fogCol = mix(uSkyHorizon * 0.88, uSkyTop * 0.55, glow * 0.55);",
        "  col = mix(col, fogCol, clamp(fogAmt * 0.78, 0.0, 0.78));",
        "  gl_FragColor = vec4(acesTone(col), 1.0);",
        "}"
      ].join("\n");

      var prog = null, vbo = null, vao = null, glRef = null;
      var locs = null, failed = false, disposed = false;

      function compileShader(gl, type, src) {
        var sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
          try { gl.deleteShader(sh); } catch (_) {}
          return null;
        }
        return sh;
      }

      function cleanupWater(gl) {
        if (disposed) return;
        disposed = true;
        state.waterLayerReady = false;
        var g = gl || glRef;
        if (g) {
          try { if (vao && g.deleteVertexArray) g.deleteVertexArray(vao); } catch (_) {}
          try { if (vbo) g.deleteBuffer(vbo); } catch (_) {}
          try { if (prog) g.deleteProgram(prog); } catch (_) {}
        }
        vao = null; vbo = null; prog = null; locs = null; glRef = null;
      }

      var waterCustomLayer = {
        id: "zone-aaa-water",
        type: "custom",
        renderingMode: "2d",
        onAdd: function (_map, gl) {
          glRef = gl;
          try {
            var vs = compileShader(gl, gl.VERTEX_SHADER, waterVsSrc);
            var fs = compileShader(gl, gl.FRAGMENT_SHADER, waterFsSrc);
            if (!vs || !fs) { failed = true; return; }
            prog = gl.createProgram();
            gl.attachShader(prog, vs);
            gl.attachShader(prog, fs);
            gl.linkProgram(prog);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
            if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
              gl.deleteProgram(prog);
              prog = null;
              failed = true;
              return;
            }
            locs = {
              aLocalXZ: gl.getAttribLocation(prog, "aLocalXZ"),
              uMvpLocal: gl.getUniformLocation(prog, "uMvpLocal"),
              uTime: gl.getUniformLocation(prog, "uTime"),
              uDaylight: gl.getUniformLocation(prog, "uDaylight"),
              uNightGlow: gl.getUniformLocation(prog, "uNightGlow"),
              uPhase: gl.getUniformLocation(prog, "uPhase"),
              uSunDir: gl.getUniformLocation(prog, "uSunDir"),
              uSunTint: gl.getUniformLocation(prog, "uSunTint"),
              uSkyTop: gl.getUniformLocation(prog, "uSkyTop"),
              uSkyHorizon: gl.getUniformLocation(prog, "uSkyHorizon"),
              uCamLocalPos: gl.getUniformLocation(prog, "uCamLocalPos")
            };
            var prevVao = (typeof gl.createVertexArray === "function" && gl.VERTEX_ARRAY_BINDING) ? gl.getParameter(gl.VERTEX_ARRAY_BINDING) : null;
            if (typeof gl.createVertexArray === "function") {
              vao = gl.createVertexArray();
              gl.bindVertexArray(vao);
            }
            vbo = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
            gl.bufferData(gl.ARRAY_BUFFER, waterVerts, gl.STATIC_DRAW);
            if (vao && locs.aLocalXZ >= 0) {
              gl.enableVertexAttribArray(locs.aLocalXZ);
              gl.vertexAttribPointer(locs.aLocalXZ, 2, gl.FLOAT, false, 0, 0);
              gl.bindVertexArray(prevVao || null);
            }
            gl.bindBuffer(gl.ARRAY_BUFFER, null);
            state.waterLayerReady = true;
            state.waterLayer = { cleanup: function () { cleanupWater(glRef); } };
          } catch (err) {
            failed = true;
            state.waterLayerReady = false;
            try { document.body.dataset.zmxWaterErr = String((err && err.message) || err); } catch (_) {}
          }
        },
        render: function (gl, input) {
          if (failed || disposed || !prog || !locs || !vbo) return;
          var proj = (input && input.defaultProjectionData && input.defaultProjectionData.mainMatrix) || input;
          if (!proj || proj.length !== 16) return;

          var prevProg = gl.getParameter(gl.CURRENT_PROGRAM);
          var prevDepth = gl.isEnabled(gl.DEPTH_TEST);
          var prevBlend = gl.isEnabled(gl.BLEND);
          var prevCull = gl.isEnabled(gl.CULL_FACE);
          var prevVao = (vao && gl.VERTEX_ARRAY_BINDING) ? gl.getParameter(gl.VERTEX_ARRAY_BINDING) : null;

          try {
            multiplyMat4ColMajor(mvpMatArr, proj, localMatArr);
            updateCamLocalArr(map, origin, camLocalArr);
            var curPhase = state.activePhase || computeDesiredPhase();
            var sh = (TIME_PHASES[curPhase] && TIME_PHASES[curPhase].shader) || TIME_PHASES.day.shader;
            var sd = computeOuterSunDir(curPhase);
            var nowMs = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
            var tSec = state.reducedMotion ? 0.0 : (nowMs - startMs) * 0.001;

            gl.useProgram(prog);
            gl.disable(gl.DEPTH_TEST);
            gl.disable(gl.BLEND);
            gl.disable(gl.CULL_FACE);

            gl.uniformMatrix4fv(locs.uMvpLocal, false, mvpMatArr);
            gl.uniform1f(locs.uTime, tSec);
            gl.uniform1f(locs.uDaylight, sh.daylight);
            gl.uniform1f(locs.uNightGlow, sh.nightGlow);
            gl.uniform1f(locs.uPhase, sh.phaseId);
            gl.uniform3f(locs.uSunDir, sd[0], sd[1], sd[2]);
            gl.uniform3f(locs.uSunTint, sh.sunTint[0], sh.sunTint[1], sh.sunTint[2]);
            gl.uniform3f(locs.uSkyTop, sh.skyTop[0], sh.skyTop[1], sh.skyTop[2]);
            gl.uniform3f(locs.uSkyHorizon, sh.skyHorizon[0], sh.skyHorizon[1], sh.skyHorizon[2]);
            gl.uniform3f(locs.uCamLocalPos, camLocalArr[0], camLocalArr[1], camLocalArr[2]);

            if (vao && gl.bindVertexArray) {
              gl.bindVertexArray(vao);
            } else {
              gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
              if (locs.aLocalXZ >= 0) {
                gl.enableVertexAttribArray(locs.aLocalXZ);
                gl.vertexAttribPointer(locs.aLocalXZ, 2, gl.FLOAT, false, 0, 0);
              }
            }
            gl.drawArrays(gl.TRIANGLES, 0, 24);
          } finally {
            if (vao && gl.bindVertexArray) gl.bindVertexArray(prevVao || null);
            else gl.bindBuffer(gl.ARRAY_BUFFER, null);
            if (prevDepth) gl.enable(gl.DEPTH_TEST);
            if (prevBlend) gl.enable(gl.BLEND);
            if (prevCull) gl.enable(gl.CULL_FACE);
            gl.useProgram(prevProg || null);
          }
        },
        onRemove: function (_map, gl) {
          cleanupWater(gl);
        }
      };

      try {
        var anchor = (beforeId && map.getLayer(beforeId)) ? beforeId : (map.getLayer("metro-land-sectors") ? "metro-land-sectors" : undefined);
        if (anchor) map.addLayer(waterCustomLayer, anchor);
        else map.addLayer(waterCustomLayer);
      } catch (err) {
        try { document.body.dataset.zmxWaterErr = String((err && err.message) || err); } catch (_) {}
      }
    }

    function sync2DPinStyle(isLightUiOverride) {
      if (!map || !isMapStyleReady()) return;
      var isLightUi = typeof isLightUiOverride === "boolean"
        ? isLightUiOverride
        : (document.body && document.body.dataset && document.body.dataset.zmxLight === "1");
      var tilted = typeof map.getPitch === "function" ? map.getPitch() > 1 : true;
      var setPaint = function (layerId, prop, val) {
        if (map.getLayer(layerId)) {
          try { map.setPaintProperty(layerId, prop, val); } catch (_) {}
        }
      };
      var setLayout = function (layerId, prop, val) {
        if (map.getLayer(layerId)) {
          try { map.setLayoutProperty(layerId, prop, val); } catch (_) {}
        }
      };

      /* Eliminate dark murky underglow smudges in both 3D and 2D */
      setPaint("zone-poi-underglow", "circle-opacity", 0);
      setPaint("metro-poi-underglow", "circle-opacity", 0);

      /* Replace giant solid-black 2D circles with crisp color-coded Sketchbook category pins */
      setPaint("zone-poi-halo", "circle-color", [
        "match", ["get", "cat"],
        "fin", SKETCHBOOK_CAT_COLORS.fin,
        "admin", SKETCHBOOK_CAT_COLORS.admin,
        "shop", SKETCHBOOK_CAT_COLORS.shop,
        "leisure", SKETCHBOOK_CAT_COLORS.leisure,
        "estate", SKETCHBOOK_CAT_COLORS.estate,
        "misc", SKETCHBOOK_CAT_COLORS.misc,
        SKETCHBOOK_CAT_COLORS.fin
      ]);
      setPaint("zone-poi-halo", "circle-stroke-color", [
        "case",
        ["boolean", ["feature-state", "selected"], false], "#f4ca5c",
        isLightUi ? "#faf4e6" : "#f3ecdc"
      ]);
      setPaint("zone-poi-halo", "circle-stroke-width", [
        "case",
        ["boolean", ["feature-state", "selected"], false], 2.4,
        1.6
      ]);
      setPaint("zone-poi-halo", "circle-radius", [
        "interpolate", ["linear"], ["zoom"],
        12.4, 5.2,
        14.5, 6.8,
        16.5, 9.0,
        18.5, 11.2
      ]);
      setPaint("zone-poi-halo", "circle-blur", 0.02);
      setPaint("zone-poi-halo", "circle-opacity", tilted ? 0 : ["case", ["boolean", ["get", "found"], false], 0.65, 0.94]);
      setPaint("zone-poi-halo", "circle-stroke-opacity", tilted ? 0 : 0.95);

      /* Keep detail-level halos hidden so decluttered sub-POIs never leave orphan dots */
      setPaint("zone-poi-halo-detail", "circle-opacity", 0);
      setPaint("zone-poi-halo-detail", "circle-stroke-opacity", 0);

      /* Clean decluttering & Sketchbook-proportioned icon sizing for both 3D and 2D */
      setLayout("zone-poi-icon", "icon-allow-overlap", false);
      setLayout("zone-poi-icon", "icon-padding", tilted ? 2 : 6);
      setLayout("zone-poi-icon", "icon-size", tilted
        ? ["interpolate", ["linear"], ["zoom"], 12.6, 0.36, 14.6, 0.54, 16.5, 0.78]
        : ["interpolate", ["linear"], ["zoom"], 12.4, 0.36, 14.5, 0.48, 16.5, 0.68]
      );
      setLayout("metro-poi-icon", "icon-allow-overlap", false);
      setLayout("metro-poi-icon", "icon-padding", 18);
    }

    function mergeGltfToNormalizedGeo(THREE, gltf, BufferGeometryUtils, yOffset, sx, sy, sz) {
      gltf.scene.updateMatrixWorld(true);
      var parts = [];
      gltf.scene.traverse(function (obj) {
        if (!obj.isMesh || !obj.geometry) return;
        var g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
        g.applyMatrix4(obj.matrixWorld);
        if (!g.attributes.normal) g.computeVertexNormals();
        if (!g.attributes.uv) {
          var cnt = g.attributes.position.count;
          g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(cnt * 2), 2));
        }
        var keep = { position: true, normal: true, uv: true };
        Object.keys(g.attributes).forEach(function (k) { if (!keep[k]) g.deleteAttribute(k); });
        parts.push(g);
      });
      if (!parts.length) return null;
      var merged = parts.length === 1 ? parts[0] : BufferGeometryUtils.mergeGeometries(parts, false);
      if (parts.length > 1) parts.forEach(function (p) { try { p.dispose(); } catch (_) {} });
      if (!merged) return null;
      if (yOffset) merged.translate(0, yOffset, 0);
      merged.scale(sx, sy || sx, sz || sx);
      /* Dispose temporary GLTF scene resources immediately so GPU holds ONLY 1 shared atlas texture */
      gltf.scene.traverse(function (obj) {
        if (obj.isMesh) {
          if (obj.geometry) { try { obj.geometry.dispose(); } catch (_) {} }
          var mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(function (m) {
            if (!m) return;
            if (m.map) { try { m.map.dispose(); } catch (_) {} }
            try { m.dispose(); } catch (_) {}
          });
        }
      });
      return merged;
    }

    function loadKaykitCatalog(THREE, renderer, isMobileGpu) {
      var gltfLoaderUrl = new URL("../lib/three184/GLTFLoader.js", window.location.href).href;
      var geomUtilsUrl = new URL("../lib/three184/BufferGeometryUtils.js", window.location.href).href;
      var kaykitBaseUrl = new URL("../assets/city/kaykit/", window.location.href).href;

      return Promise.all([
        import(gltfLoaderUrl),
        import(geomUtilsUrl)
      ]).then(function (mods) {
        var GLTFLoader = mods[0].GLTFLoader;
        var BufferGeometryUtils = mods[1];
        if (!GLTFLoader || !BufferGeometryUtils) return null;

        var texPromise = new Promise(function (resolve) {
          var texLoader = new THREE.TextureLoader();
          texLoader.load(
            kaykitBaseUrl + "citybits_texture.png",
            function (tex) {
              tex.flipY = false;
              tex.colorSpace = THREE.SRGBColorSpace;
              tex.wrapS = THREE.ClampToEdgeWrapping;
              tex.wrapT = THREE.ClampToEdgeWrapping;
              var maxAniso = (renderer && renderer.capabilities && renderer.capabilities.getMaxAnisotropy)
                ? renderer.capabilities.getMaxAnisotropy() : 4;
              tex.anisotropy = isMobileGpu ? 2 : Math.min(8, maxAniso);
              tex.needsUpdate = true;
              resolve(tex);
            },
            undefined,
            function () { resolve(null); }
          );
        });

        var loader = new GLTFLoader();
        var specs = [
          { key: "car_sedan", file: "car_sedan.gltf", yOff: 0.06104, sx: 5.757, sy: 5.757, sz: 5.757 },
          { key: "streetlight", file: "streetlight.gltf", yOff: 0.0, sx: 12.0, sy: 12.0, sz: 12.0 },
          { key: "watertower", file: "watertower.gltf", yOff: 0.0, sx: 18.0, sy: 18.0, sz: 18.0 },
          { key: "bush", file: "bush.gltf", yOff: 0.0, sx: 38.0, sy: 32.0, sz: 38.0 },
          { key: "building_A", file: "building_A_withoutBase.gltf", yOff: -0.09993, sx: 26.0, sy: 28.0, sz: 26.0 },
          { key: "building_C", file: "building_C_withoutBase.gltf", yOff: -0.09993, sx: 28.0, sy: 34.0, sz: 28.0 },
          { key: "building_E", file: "building_E_withoutBase.gltf", yOff: -0.09993, sx: 30.0, sy: 42.0, sz: 30.0 },
          { key: "building_G", file: "building_G_withoutBase.gltf", yOff: -0.09993, sx: 32.0, sy: 52.0, sz: 32.0 }
        ];

        var modelPromises = specs.map(function (sp) {
          return new Promise(function (resolve) {
            loader.load(
              kaykitBaseUrl + sp.file,
              function (gltf) {
                try {
                  var geo = mergeGltfToNormalizedGeo(THREE, gltf, BufferGeometryUtils, sp.yOff, sp.sx, sp.sy, sp.sz);
                  resolve({ key: sp.key, geo: geo });
                } catch (_) {
                  resolve({ key: sp.key, geo: null });
                }
              },
              undefined,
              function () { resolve({ key: sp.key, geo: null }); }
            );
          });
        });

        return Promise.all([texPromise].concat(modelPromises)).then(function (results) {
          var atlasTex = results[0];
          var models = {};
          var loadedCount = 0;
          for (var i = 1; i < results.length; i++) {
            if (results[i] && results[i].geo) {
              models[results[i].key] = results[i].geo;
              loadedCount++;
            }
          }
          return { atlasTex: atlasTex, models: models, loadedCount: loadedCount };
        });
      }).catch(function () {
        return null;
      });
    }

    function installOuterArchitectureLayer(beforeId) {
      if (!map || !isMapStyleReady()) return;
      if (map.getLayer("zone-outer-architecture")) {
        syncOuterArchVisibility();
        return;
      }
      if (state.outerArchLoading) return;
      state.outerArchLoading = true;

      ensureThreeModule().then(function (THREE) {
        state.outerArchLoading = false;
        /* v187 ULTIMA-GAME AAA: Full 3D GLSL Metropolis + KayKit GLTF Instancing runs on BOTH Desktop & Mobile! */
        if (!THREE || !map || !isMapStyleReady() || map.getLayer("zone-outer-architecture")) return;
        var geomData = buildOuterArchGeometryData();
        if (!geomData) return;

        var initPhase = state.activePhase || computeDesiredPhase();
        var initSh = (TIME_PHASES[initPhase] && TIME_PHASES[initPhase].shader) || TIME_PHASES.day.shader;
        var uPhase = { value: initSh.phaseId };
        var uDaylight = { value: initSh.daylight };
        var uNightGlow = { value: initSh.nightGlow };
        var sun0 = computeOuterSunDir(initPhase);
        var uSunDir = { value: new THREE.Vector3(sun0[0], sun0[1], sun0[2]) };
        var uSunTint = { value: new THREE.Vector3(initSh.sunTint[0], initSh.sunTint[1], initSh.sunTint[2]) };
        var uSkyTop = { value: new THREE.Vector3(initSh.skyTop[0], initSh.skyTop[1], initSh.skyTop[2]) };
        var uSkyHorizon = { value: new THREE.Vector3(initSh.skyHorizon[0], initSh.skyHorizon[1], initSh.skyHorizon[2]) };
        var uAmbient = { value: new THREE.Vector3(initSh.ambient[0], initSh.ambient[1], initSh.ambient[2]) };
        var uZoom = { value: typeof map.getZoom === "function" ? map.getZoom() : 13.45 };
        var uCarZoomScale = { value: 1.75 };
        var uCamLocalPos = { value: new THREE.Vector3(0, 900, 800) };
        var uTime = { value: 0.0 };
        var startMs = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();

        var localMat = new THREE.Matrix4()
          .makeTranslation(geomData.origin.x, geomData.origin.y, 0)
          .scale(new THREE.Vector3(geomData.origin.meter, -geomData.origin.meter, geomData.origin.meter))
          .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));

        var wallVertShader = [
          "precision highp float;",
          "attribute vec3 aColor;",
          "attribute vec4 aWall;",
          "attribute vec4 aMeta;",
          "varying vec3 vNormal;",
          "varying vec3 vBaseColor;",
          "varying vec4 vWall;",
          "varying vec4 vMeta;",
          "varying vec3 vWorldPos;",
          "varying float vClipW;",
          "void main() {",
          "  vNormal = normal;",
          "  vBaseColor = aColor;",
          "  vWall = aWall;",
          "  vMeta = aMeta;",
          "  vWorldPos = position;",
          "  vec4 clipPos = projectionMatrix * vec4(position, 1.0);",
          "  vClipW = max(0.001, clipPos.w);",
          "  gl_Position = clipPos;",
          "}"
        ].join("\n");

        var wallFragShader = [
          "precision highp float;",
          "uniform float uPhase;",
          "uniform float uDaylight;",
          "uniform float uNightGlow;",
          "uniform vec3 uSunDir;",
          "uniform vec3 uSunTint;",
          "uniform vec3 uSkyTop;",
          "uniform vec3 uSkyHorizon;",
          "uniform vec3 uAmbient;",
          "uniform vec3 uCamLocalPos;",
          "uniform float uZoom;",
          "varying vec3 vNormal;",
          "varying vec3 vBaseColor;",
          "varying vec4 vWall;",
          "varying vec4 vMeta;",
          "varying vec3 vWorldPos;",
          "varying float vClipW;",
          "float hash21(vec2 p) {",
          "  p = fract(p * vec2(127.1, 311.7));",
          "  p += dot(p, p + 34.53);",
          "  return fract(p.x * p.y);",
          "}",
          "float aaBand(float t, float lo, float hi, float fw) {",
          "  float coverage = clamp(hi - lo, 0.0, 1.0);",
          "  float raw = smoothstep(lo - fw, lo + fw, t) * (1.0 - smoothstep(hi - fw, hi + fw, t));",
          "  float fade = smoothstep(0.14, 0.42, fw);",
          "  return mix(raw, coverage, fade);",
          "}",
          "void main() {",
          "  vec3 n = normalize(vNormal);",
          "  float styleId = floor(vMeta.x + 0.5);",
          "  float bHash = vMeta.y;",
          "  float uM = vWall.x;",
          "  float vM = vWall.y;",
          "  float wallW = max(1.0, vWall.z);",
          "  float wallH = max(1.0, vWall.w);",
          "  float day = clamp(uDaylight, 0.0, 1.0);",
          "  float glow = clamp(uNightGlow, 0.0, 1.0);",
          "",
          "  float mpp = clamp(pow(2.0, 16.4 - uZoom) * 0.44, 0.22, 16.0);",
          "  float fwH = clamp(mpp * 0.055, 0.035, 0.44);",
          "  float fwV = clamp(mpp * 0.068, 0.035, 0.44);",
          "",
          "  float floorH = (styleId == 1.0) ? 4.8 : (styleId == 4.0) ? 5.8 : (styleId == 5.0) ? 10.6 : (styleId == 3.0) ? 5.2 : 4.6;",
          "  float bayW   = (styleId == 1.0) ? 7.2 : (styleId == 4.0) ? 7.6 : (styleId == 5.0) ? 11.4 : (styleId == 3.0) ? 7.0 : 5.6;",
          "  float flIdx = floor(vM / floorH);",
          "  float byIdx = floor(uM / bayW);",
          "  float fu = fract(uM / bayW);",
          "  float fv = fract(vM / floorH);",
          "",
          "  float corniceBand = smoothstep(wallH - 1.9, wallH - 0.8, vM);",
          "  float groundBand = (1.0 - smoothstep(4.2, 5.2, vM)) * step(10.0, wallH);",
          "  float baseAO = smoothstep(0.0, 7.5, vM) * 0.16 + 0.84;",
          "  float cornerAO = smoothstep(0.0, 1.8, min(uM, wallW - uM)) * 0.10 + 0.90;",
          "",
          "  float winMask = 0.0;",
          "  float litProb = 0.42;",
          "  vec3 spandrelTint = vec3(0.0);",
          "",
          "  if (styleId == 5.0) {",
          "    float cx = (fu - 0.5) * 2.0;",
          "    float archFw = clamp(fwH * 1.15, 0.04, 0.34);",
          "    float vLow = smoothstep(0.14 - archFw, 0.14 + archFw, fv);",
          "    float vTop = 1.0 - smoothstep(0.84 - archFw, 0.84 + archFw, fv);",
          "    float rectPart = (1.0 - smoothstep(0.56 - archFw, 0.56 + archFw, abs(cx))) * (1.0 - smoothstep(0.54 - archFw, 0.54 + archFw, fv));",
          "    float archDist = length(vec2(cx / 0.56, max(0.0, (fv - 0.54) / 0.29)));",
          "    float curvePart = (1.0 - smoothstep(0.92 - archFw, 1.02 + archFw, archDist)) * smoothstep(0.50 - archFw, 0.54 + archFw, fv);",
          "    float archRaw = clamp(max(rectPart, curvePart) * vLow * vTop, 0.0, 1.0);",
          "    winMask = mix(archRaw, 0.34, smoothstep(0.24, 0.44, fwH)) * (1.0 - corniceBand);",
          "    litProb = 0.92;",
          "  } else if (styleId == 4.0) {",
          "    float d1 = abs(fract((uM + vM * 0.72) / 9.5) - 0.5);",
          "    float d2 = abs(fract((uM - vM * 0.72) / 9.5) - 0.5);",
          "    float diagFw = clamp(fwH * 0.7, 0.03, 0.25);",
          "    float truss = max(1.0 - smoothstep(0.025, 0.065 + diagFw, d1), 1.0 - smoothstep(0.025, 0.065 + diagFw, d2));",
          "    truss *= (1.0 - smoothstep(0.18, 0.42, fwH));",
          "    float spandrel = 1.0 - aaBand(fv, 0.10, 0.90, fwV);",
          "    winMask = clamp(1.0 - max(truss * 0.85, spandrel * 0.75), 0.0, 1.0) * (1.0 - corniceBand);",
          "    litProb = 0.92;",
          "  } else if (styleId == 1.0) {",
          "    float glassBand = aaBand(fv, 0.22, 0.92, fwV);",
          "    float mullionGap = aaBand(fu, 0.06, 0.94, fwH);",
          "    winMask = glassBand * mix(mullionGap, 0.90, smoothstep(0.16, 0.38, fwH)) * (1.0 - corniceBand);",
          "    litProb = 0.56;",
          "    spandrelTint = vec3(0.06, 0.05, 0.03);",
          "  } else if (styleId == 2.0) {",
          "    float mx = aaBand(fu, 0.14, 0.86, fwH);",
          "    float my = aaBand(fv, 0.18, 0.86, fwV);",
          "    winMask = mx * my * (1.0 - corniceBand);",
          "    litProb = 0.54;",
          "  } else if (styleId == 3.0) {",
          "    float mx = aaBand(fu, 0.14, 0.86, fwH);",
          "    float my = aaBand(fv, 0.34, 0.84, fwV);",
          "    winMask = mx * my * (1.0 - corniceBand);",
          "    litProb = 0.36;",
          "  } else if (styleId == 6.0) {",
          "    float mx = aaBand(fu, 0.08, 0.92, fwH);",
          "    float my = aaBand(fv, 0.16, 0.88, fwV);",
          "    winMask = mx * my * (1.0 - corniceBand);",
          "    litProb = 0.62;",
          "  } else {",
          "    float mx = aaBand(fu, 0.16, 0.84, fwH);",
          "    float my = aaBand(fv, 0.20, 0.84, fwV);",
          "    winMask = mx * my * (1.0 - corniceBand);",
          "    litProb = 0.44;",
          "  }",
          "",
          "  float storeWin = groundBand * aaBand(fu, 0.10, 0.90, fwH) * smoothstep(0.4, 1.0, vM) * (1.0 - smoothstep(3.8, 4.4, vM));",
          "  winMask = max(winMask, storeWin);",
          "",
          "  vec3 sunDirN = normalize(uSunDir);",
          "  float ndl = max(dot(n, sunDirN), 0.0);",
          "  float ndFill = max(dot(n, normalize(vec3(-sunDirN.x, 0.46, -sunDirN.z))), 0.0);",
          "  float elevT = clamp(vM / max(wallH, 16.0), 0.0, 1.0);",
          "  float heightGrad = mix(0.82, 1.08, elevT);",
          "",
          "  vec3 wallLit = (vBaseColor + spandrelTint) * (uAmbient * (0.68 + 0.24 * ndFill) + uSunTint * (0.72 * ndl * (0.28 + 0.72 * day)));",
          "  wallLit *= heightGrad * baseAO * cornerAO;",
          "  vec3 corniceCol = mix(uAmbient * 1.45, vec3(0.95, 0.92, 0.86) * uSunTint, day);",
          "  vec3 wallCol = mix(wallLit, corniceCol, corniceBand * 0.68);",
          "",
          "  float suiteGroup = floor(byIdx * 0.5);",
          "  float suiteSeed = hash21(vec2(suiteGroup + bHash * 41.0, flIdx + bHash * 17.0));",
          "  float floorSeed = hash21(vec2(floor(flIdx * 0.5) + bHash * 23.0, bHash * 71.0));",
          "  float suiteScore = mix(suiteSeed, floorSeed, 0.35);",
          "  float suiteThreshold = mix(1.0 - litProb * 0.62, 1.0 - litProb, glow);",
          "  float isLit = smoothstep(suiteThreshold - 0.06, suiteThreshold + 0.06, suiteScore);",
          "  if (groundBand > 0.5) isLit = max(isLit, smoothstep(0.25, 0.38, suiteSeed));",
          "",
          "  /* True View-Dependent Schlick Fresnel Glazing + GGX-Style Specular Glint */",
          "  vec3 toCam = uCamLocalPos - vWorldPos;",
          "  float camDist = length(toCam);",
          "  vec3 V = toCam / max(camDist, 0.001);",
          "  float fresnel = 0.06 + 0.94 * pow(1.0 - max(dot(n, V), 0.0), 4.0);",
          "  vec3 R = reflect(-V, n);",
          "  vec3 skyRefl = mix(uSkyHorizon, uSkyTop, clamp(R.y * 1.2 + 0.25, 0.0, 1.0));",
          "  vec3 H = normalize(sunDirN + V);",
          "  float specGlint = pow(max(dot(n, H), 0.0), 42.0) * (0.28 + 0.45 * (1.0 - abs(uPhase - 2.0) * 0.5));",
          "  vec3 glassBase = (styleId == 1.0 || styleId == 4.0) ? vec3(0.15, 0.28, 0.42)",
          "                 : (styleId == 5.0) ? mix(vec3(0.32, 0.27, 0.23), vec3(0.46, 0.39, 0.33), ndl)",
          "                 : (styleId == 6.0) ? vec3(0.16, 0.38, 0.46)",
          "                 : vec3(0.18, 0.26, 0.35);",
          "  float reflWeight = (styleId == 5.0) ? 0.14 : (styleId == 1.0 || styleId == 4.0) ? clamp(fresnel * 0.85, 0.22, 0.90) : clamp(fresnel * 0.72, 0.15, 0.78);",
          "  vec3 dayGlass = mix(glassBase, skyRefl, reflWeight) + uSunTint * specGlint * (styleId == 5.0 ? 0.08 : 0.42);",
          "",
          "  vec3 litColor = (suiteSeed < 0.52) ? vec3(1.00, 0.84, 0.54)",
          "                : (suiteSeed < 0.78) ? vec3(0.86, 0.93, 1.00)",
          "                : (suiteSeed < 0.90) ? vec3(1.00, 0.68, 0.38)",
          "                : (styleId == 2.0)   ? vec3(0.92, 0.56, 0.98)",
          "                : vec3(0.48, 0.84, 1.00);",
          "  if (styleId == 5.0) litColor = vec3(1.00, 0.80, 0.46);",
          "  if (styleId == 4.0) litColor = mix(vec3(0.80, 0.94, 1.00), vec3(1.00, 0.88, 0.66), suiteSeed);",
          "  if (groundBand > 0.5) litColor = vec3(1.00, 0.80, 0.48);",
          "  float roomGrad = 0.78 + 0.26 * (1.0 - fv);",
          "  float farGlowBlend = smoothstep(0.18, 0.42, fwH);",
          "  float litSmoothed = mix(isLit, litProb * 0.82, farGlowBlend * 0.55);",
          "  vec3 unlitDarkGlass = mix(vec3(0.06, 0.10, 0.18), skyRefl * 0.58, clamp(fresnel * 0.75, 0.18, 0.75)) + uAmbient * 0.12;",
          "  vec3 nightGlass = mix(unlitDarkGlass, litColor * roomGrad, litSmoothed);",
          "",
          "  vec3 winFinal = mix(dayGlass, nightGlass, glow);",
          "  float decoEdge = (styleId == 2.0 && wallH > 34.0) ? (1.0 - smoothstep(0.0, 1.1, min(uM, wallW - uM))) : 0.0;",
          "  vec3 decoNeon = mix(vec3(0.90, 0.46, 0.96), vec3(0.98, 0.76, 0.34), step(0.5, bHash));",
          "",
          "  vec3 finalCol = mix(wallCol, winFinal, winMask);",
          "  float streetBounce = (1.0 - smoothstep(0.0, 14.0, vM)) * glow;",
          "  vec3 bounceCol = mix(vec3(0.96, 0.64, 0.28), vec3(0.32, 0.68, 0.96), step(0.55, bHash));",
          "  finalCol += bounceCol * streetBounce * 0.14;",
          "  finalCol += decoNeon * decoEdge * glow * 0.56;",
          "  /* Height-Aware Exponential Aerial Perspective Haze + Unified Narkowicz ACES */",
          "  float heightAtten = exp(-max(0.0, vWorldPos.y) * 0.008);",
          "  float fogFactor = (1.0 - exp(-max(0.0, camDist - 1250.0) * 0.00022)) * mix(0.65, 1.0, heightAtten);",
          "  vec3 fogColor = mix(uSkyHorizon, vec3(0.07, 0.10, 0.19), glow * 0.72);",
          "  finalCol = mix(finalCol, fogColor, clamp(fogFactor * 0.62, 0.0, 0.62));",
          "  vec3 mapped = (finalCol * (2.51 * finalCol + 0.03)) / (finalCol * (2.43 * finalCol + 0.59) + 0.14);",
          "  gl_FragColor = vec4(clamp(mapped, 0.0, 1.0), 1.0);",
          "}"
        ].join("\n");

        var solidVertShader = [
          "precision highp float;",
          "attribute vec3 aColor;",
          "attribute float aKind;",
          "varying vec3 vNormal;",
          "varying vec3 vColor;",
          "varying float vKind;",
          "varying vec3 vWorldPos;",
          "void main() {",
          "  vNormal = normal;",
          "  vColor = aColor;",
          "  vKind = aKind;",
          "  vWorldPos = position;",
          "  gl_Position = projectionMatrix * vec4(position, 1.0);",
          "}"
        ].join("\n");

        var solidFragShader = [
          "precision highp float;",
          "uniform float uDaylight;",
          "uniform float uNightGlow;",
          "uniform vec3 uSunDir;",
          "uniform vec3 uSunTint;",
          "uniform vec3 uSkyTop;",
          "uniform vec3 uSkyHorizon;",
          "uniform vec3 uAmbient;",
          "uniform vec3 uCamLocalPos;",
          "varying vec3 vNormal;",
          "varying vec3 vColor;",
          "varying float vKind;",
          "varying vec3 vWorldPos;",
          "void main() {",
          "  vec3 n = normalize(vNormal);",
          "  float day = clamp(uDaylight, 0.0, 1.0);",
          "  float glow = clamp(uNightGlow, 0.0, 1.0);",
          "  vec3 sunDirN = normalize(uSunDir);",
          "  vec3 toCam = uCamLocalPos - vWorldPos;",
          "  float camDist = length(toCam);",
          "  vec3 V = toCam / max(camDist, 0.001);",
          "  vec3 H = normalize(sunDirN + V);",
          "  float ndl = max(dot(n, sunDirN), 0.0);",
          "  float ndFill = max(dot(n, normalize(vec3(-sunDirN.x, 0.55, -sunDirN.z))), 0.0);",
          "  float upBoost = max(n.y, 0.0) * 0.16;",
          "  float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(n, V), 0.0), 4.0);",
          "  float spec = pow(max(dot(n, H), 0.0), 28.0) * 0.16;",
          "  vec3 lit = vColor * (uAmbient * (0.74 + 0.24 * ndFill + upBoost) + uSunTint * (0.72 * ndl * (0.24 + 0.76 * day)));",
          "  vec3 skyWash = mix(uSkyHorizon, uSkyTop, 0.35) * (0.06 + 0.10 * max(n.y, 0.0) + fresnel * 0.12) * (1.0 - glow * 0.35);",
          "  vec3 nightFloor = vec3(0.04, 0.06, 0.11) * glow;",
          "  vec3 finalCol = lit + skyWash + nightFloor + uSunTint * spec;",
          "  float heightAtten = exp(-max(0.0, vWorldPos.y) * 0.008);",
          "  float fogFactor = (1.0 - exp(-max(0.0, camDist - 1250.0) * 0.00022)) * mix(0.65, 1.0, heightAtten);",
          "  vec3 fogColor = mix(uSkyHorizon, vec3(0.07, 0.10, 0.19), glow * 0.72);",
          "  finalCol = mix(finalCol, fogColor, clamp(fogFactor * 0.62, 0.0, 0.62));",
          "  vec3 mapped = (finalCol * (2.51 * finalCol + 0.03)) / (finalCol * (2.43 * finalCol + 0.59) + 0.14);",
          "  gl_FragColor = vec4(clamp(mapped, 0.0, 1.0), 1.0);",
          "}"
        ].join("\n");

        var emVertShader = [
          "precision highp float;",
          "attribute vec3 aColor;",
          "attribute vec2 aPulse;",
          "varying vec3 vColor;",
          "varying vec2 vPulse;",
          "void main() {",
          "  vColor = aColor;",
          "  vPulse = aPulse;",
          "  gl_Position = projectionMatrix * vec4(position, 1.0);",
          "}"
        ].join("\n");

        var emFragShader = [
          "precision highp float;",
          "uniform float uNightGlow;",
          "uniform float uTime;",
          "varying vec3 vColor;",
          "varying vec2 vPulse;",
          "void main() {",
          "  float glow = clamp(uNightGlow, 0.0, 1.0);",
          "  float pulse = 1.0;",
          "  if (vPulse.x >= 0.0) {",
          "    pulse = 0.50 + 0.50 * (0.5 + 0.5 * sin(uTime * 3.2 + vPulse.x * 6.28318));",
          "  }",
          "  float vis = mix(vPulse.y, 1.0, glow);",
          "  if (vis < 0.09) discard;",
          "  vec3 col = vColor * mix(0.88, 1.12, glow) * pulse;",
          "  gl_FragColor = vec4(clamp(col, 0.0, 1.0), clamp(vis, 0.0, 1.0));",
          "}"
        ].join("\n");

        /* Unified KayKit Textured PBR-Lite Instanced Shader (All 8 GLTF Models, 1 Shared Atlas) */
        var kaykitInstVert = [
          "precision highp float;",
          "attribute vec3 aInstTint;",
          "attribute vec4 aInstParams;",
          "uniform float uCarZoomScale;",
          "varying vec2 vUv;",
          "varying vec3 vNormal;",
          "varying vec3 vWorldPos;",
          "varying vec3 vLocalPos;",
          "varying vec3 vInstTint;",
          "varying vec4 vInstParams;",
          "void main() {",
          "  float zoomMul = mix(1.0, uCarZoomScale, aInstParams.z);",
          "  vec3 scaledPos = position * zoomMul;",
          "  vec4 worldP = instanceMatrix * vec4(scaledPos, 1.0);",
          "  vWorldPos = worldP.xyz;",
          "  vLocalPos = position;",
          "  vUv = uv;",
          "  vNormal = normalize(mat3(instanceMatrix) * normal);",
          "  vInstTint = aInstTint;",
          "  vInstParams = aInstParams;",
          "  gl_Position = projectionMatrix * worldP;",
          "}"
        ].join("\n");

        var kaykitInstFrag = [
          "precision highp float;",
          "uniform sampler2D uAtlas;",
          "uniform float uAtlasIsLinear;",
          "uniform float uDaylight;",
          "uniform float uNightGlow;",
          "uniform vec3  uSunDir;",
          "uniform vec3  uSunTint;",
          "uniform vec3  uSkyTop;",
          "uniform vec3  uSkyHorizon;",
          "uniform vec3  uAmbient;",
          "uniform vec3  uCamLocalPos;",
          "uniform float uTime;",
          "varying vec2 vUv;",
          "varying vec3 vNormal;",
          "varying vec3 vWorldPos;",
          "varying vec3 vLocalPos;",
          "varying vec3 vInstTint;",
          "varying vec4 vInstParams;",
          "vec3 acesTone(vec3 x) {",
          "  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);",
          "}",
          "void main() {",
          "  vec4 tex = texture2D(uAtlas, vUv);",
          "  vec3 albedo = mix(pow(max(tex.rgb, vec3(0.0001)), vec3(2.2)), tex.rgb, uAtlasIsLinear);",
          "  vec3 texSrgb = mix(tex.rgb, pow(max(tex.rgb, vec3(0.0001)), vec3(1.0 / 2.2)), uAtlasIsLinear);",
          "  float lum = dot(albedo, vec3(0.299, 0.587, 0.114));",
          "  float paintMask = smoothstep(0.06, 0.32, lum) * vInstParams.x;",
          "  albedo = mix(albedo, albedo * vInstTint * 1.45, paintMask);",
          "  vec3 N = normalize(vNormal);",
          "  vec3 toCam = uCamLocalPos - vWorldPos;",
          "  float dist = length(toCam);",
          "  vec3 V = toCam / max(dist, 0.001);",
          "  vec3 L = normalize(uSunDir);",
          "  vec3 H = normalize(L + V);",
          "  float ndl = max(dot(N, L), 0.0);",
          "  float hemi = N.y * 0.5 + 0.5;",
          "  vec3 amb = mix(uAmbient * 0.55, uSkyHorizon * 0.42 + uAmbient * 0.65, hemi);",
          "  vec3 diffuse = albedo * (amb + uSunTint * ndl * (0.30 + 0.90 * uDaylight));",
          "  float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 4.5);",
          "  float shininess = mix(24.0, 64.0, vInstParams.z);",
          "  float spec = pow(max(dot(N, H), 0.0), shininess) * mix(0.22, 0.75, vInstParams.z);",
          "  vec3 R = reflect(-V, N);",
          "  vec3 skyRefl = mix(uSkyHorizon, uSkyTop, clamp(R.y * 1.2 + 0.2, 0.0, 1.0));",
          "  vec3 col = diffuse + skyRefl * fresnel * mix(0.18, 0.48, vInstParams.z) + uSunTint * spec;",
          "  float glow = clamp(uNightGlow, 0.0, 1.0);",
          "  if (vInstParams.z > 0.5) {",
          "    float frontLens = smoothstep(2.15, 2.55, vLocalPos.z) * smoothstep(0.45, 0.80, vLocalPos.y) * (1.0 - smoothstep(1.05, 1.35, vLocalPos.y));",
          "    float rearLens  = smoothstep(-2.15, -2.55, vLocalPos.z) * smoothstep(0.45, 0.85, vLocalPos.y) * (1.0 - smoothstep(1.10, 1.40, vLocalPos.y));",
          "    col += vec3(1.8, 1.65, 1.25) * frontLens * mix(0.35, 1.45, glow);",
          "    col += vec3(1.8, 0.14, 0.20) * rearLens * mix(0.45, 1.55, glow);",
          "    if (vInstParams.w > 0.5) {",
          "      float strobe = step(0.0, sin(uTime * 15.0 + vWorldPos.x * 0.1));",
          "      float roofMask = smoothstep(1.75, 2.05, vLocalPos.y) * (1.0 - smoothstep(0.5, 0.9, abs(vLocalPos.z)));",
          "      vec3 barCol = mix(vec3(1.9, 0.12, 0.22), vec3(0.15, 0.65, 2.0), step(0.0, vLocalPos.x) * strobe + (1.0 - step(0.0, vLocalPos.x)) * (1.0 - strobe));",
          "      col += barCol * roofMask * mix(0.7, 1.5, glow);",
          "    }",
          "  } else if (vInstParams.y > 0.05) {",
          "    float isWindowTexel = smoothstep(0.04, 0.18, texSrgb.b - texSrgb.r * 0.72) * (1.0 - abs(N.y));",
          "    col += vec3(1.05, 0.82, 0.44) * isWindowTexel * glow * vInstParams.y;",
          "  }",
          "  float heightAtten = exp(-max(0.0, vWorldPos.y) * 0.008);",
          "  float fogAmt = (1.0 - exp(-max(0.0, dist - 1250.0) * 0.00022)) * mix(0.65, 1.0, heightAtten);",
          "  vec3 fogCol = mix(uSkyHorizon, vec3(0.07, 0.10, 0.19), glow * 0.72);",
          "  col = mix(col, fogCol, clamp(fogAmt * 0.60, 0.0, 0.60));",
          "  gl_FragColor = vec4(pow(acesTone(col), vec3(1.0 / 2.2)), 1.0);",
          "}"
        ].join("\n");

        var scene = null, camera = null, renderer = null;
        var geometries = [], materials = [], textures = [];
        var layerDisposed = false;
        var shaderFailed = false;
        var contextLost = false;
        var livingFleet = null;
        var rafDriverId = 0;
        var lastRepaintMs = 0;
        var canvasEl = null;
        var onCtxLost = null, onCtxRestored = null;
        var isMobileGpu = typeof window !== "undefined" && (window.innerWidth <= 768 || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches));

        /* =====================================================================
           v187 ULTIMA-GAME AAA KAYKIT GLTF INSTANCED METROPOLIS FLEET & PROPS
           - 78 desktop / 48 mobile KayKit car_sedan.gltf + contact shadows +
             soft radial Gaussian headlight/taillight/police strobe pools
           - 140 desktop / 72 mobile KayKit streetlight.gltf + golden asphalt pools
           - 28 desktop / 18 mobile rooftop KayKit watertower.gltf
           - 200 desktop / 96 mobile park/promenade KayKit bush.gltf
           - 52 desktop / 32 mobile overview KayKit building_A/C/E/G landmarks
           - 12 desktop / 8 mobile harbor yachts + UV-faded wakes
           - 3 desktop / 2 mobile InstancedMesh helicopters (3 draw calls total)
           - 10 architectural 3D landmark rings/shafts + internal water basins
           Total custom 3D budget: <= 22 draw calls, 1 shared texture, 0 GC/frame!
           ===================================================================== */
        function compileMeterPolyline(relPts) {
          var ptsM = [];
          var segLens = [];
          var total = 0;
          for (var i = 0; i < relPts.length; i++) {
            var m = mercatorCoord(pt(relPts[i][0], relPts[i][1]));
            ptsM.push([
              (m[0] - geomData.origin.x) / geomData.origin.meter,
              (m[1] - geomData.origin.y) / geomData.origin.meter
            ]);
          }
          for (var j = 0; j < ptsM.length - 1; j++) {
            var len = Math.hypot(ptsM[j + 1][0] - ptsM[j][0], ptsM[j + 1][1] - ptsM[j][1]);
            segLens.push(len);
            total += len;
          }
          return { pts: ptsM, segLens: segLens, total: Math.max(1, total) };
        }

        function sampleCompiledPolyline(poly, tNorm, out) {
          var t = ((tNorm % 1) + 1) % 1;
          var target = t * poly.total;
          var acc = 0;
          var n = poly.segLens.length;
          for (var i = 0; i < n; i++) {
            var sl = poly.segLens[i];
            if (acc + sl >= target || i === n - 1) {
              var frac = sl > 0.001 ? (target - acc) / sl : 0;
              var p0 = poly.pts[i], p1 = poly.pts[i + 1];
              var dx = p1[0] - p0[0], dz = p1[1] - p0[1];
              out.x = p0[0] + dx * frac;
              out.z = p0[1] + dz * frac;
              out.yaw = Math.atan2(dx, dz);
              return;
            }
            acc += sl;
          }
        }

        function buildSculptedBoxGeo(parts) {
          var pos = [], norm = [];
          function addQuad(a, b, c, d, n) {
            pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
            pos.push(a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]);
            for (var k = 0; k < 6; k++) norm.push(n[0], n[1], n[2]);
          }
          for (var p = 0; p < parts.length; p++) {
            var b = parts[p];
            var x0 = b.x - b.w * 0.5, x1 = b.x + b.w * 0.5;
            var y0 = b.y, y1 = b.y + b.h;
            var z0 = b.z - b.d * 0.5, z1 = b.z + b.d * 0.5;
            addQuad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0]);
            addQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]);
            addQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1]);
            addQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0]);
            addQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]);
          }
          var geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
          geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
          return geo;
        }

        function buildCarShadowQuadGeo() {
          var w = 1.75, d = 3.35, y = 0.06;
          var pos = new Float32Array([
            -w, y, -d,  w, y, -d,  w, y,  d,
            -w, y, -d,  w, y,  d, -w, y,  d
          ]);
          var uv = new Float32Array([
            0, 0,  1, 0,  1, 1,
            0, 0,  1, 1,  0, 1
          ]);
          var geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
          geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
          return geo;
        }

        function buildCarLightBeamsGeo() {
          /* UV-parameterized radial Gaussian light pools (ZERO harsh paper triangles!) */
          var pos = [], uv = [], col = [], kind = [];
          function addUvQuad(a, b, c, d, rgb, k) {
            pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
            pos.push(a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]);
            uv.push(0, 0,  1, 0,  1, 1,  0, 0,  1, 1,  0, 1);
            for (var i = 0; i < 6; i++) { col.push(rgb[0], rgb[1], rgb[2]); kind.push(k); }
          }
          /* Soft combined oval headlight ground wash (+Z forward) */
          addUvQuad([-4.2, 0.22, 2.5], [4.2, 0.22, 2.5], [4.2, 0.22, 17.0], [-4.2, 0.22, 17.0], [1.0, 0.92, 0.72], 0.0);
          /* Dual ruby taillight Gaussian trailing smears (-Z backward) */
          addUvQuad([-1.8, 0.55, -2.6], [-0.2, 0.55, -2.6], [-0.2, 0.55, -9.0], [-1.8, 0.55, -9.0], [1.0, 0.14, 0.22], 1.0);
          addUvQuad([0.2, 0.55, -2.6], [1.8, 0.55, -2.6], [1.8, 0.55, -9.0], [0.2, 0.55, -9.0], [1.0, 0.14, 0.22], 1.0);
          /* Police rooftop radial red/blue strobe halos (horizontal + crossed vertical) */
          var rH = 3.6;
          addUvQuad([-rH - 0.5, 2.45, -rH], [rH - 0.5, 2.45, -rH], [rH - 0.5, 2.45, rH], [-rH - 0.5, 2.45, rH], [1.0, 0.10, 0.18], 2.0);
          addUvQuad([-rH + 0.5, 2.45, -rH], [rH + 0.5, 2.45, -rH], [rH + 0.5, 2.45, rH], [-rH + 0.5, 2.45, rH], [0.14, 0.58, 1.0], 3.0);
          var geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
          geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
          geo.setAttribute("aColor", new THREE.Float32BufferAttribute(col, 3));
          geo.setAttribute("aKind", new THREE.Float32BufferAttribute(kind, 1));
          return geo;
        }

        function buildLampGlowGeo() {
          /* Matches streetlight.gltf scaled 12x: lamp bulb center at (-2.424, 10.968, 0.0) */
          var pos = [], uv = [], kind = [];
          function addQuad(a, b, c, d, k) {
            pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
            pos.push(a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]);
            uv.push(0, 0,  1, 0,  1, 1,  0, 0,  1, 1,  0, 1);
            for (var i = 0; i < 6; i++) kind.push(k);
          }
          var lx = -2.424, ly = 10.968;
          /* 18m x 18m warm golden asphalt light pool */
          var pr = 9.0;
          addQuad([lx - pr, 0.22, -pr], [lx + pr, 0.22, -pr], [lx + pr, 0.22, pr], [lx - pr, 0.22, pr], 0.0);
          /* Crossed 4.6m x 4.6m bulb halo star planes */
          var br = 2.3;
          addQuad([lx - br, ly - br, 0], [lx + br, ly - br, 0], [lx + br, ly + br, 0], [lx - br, ly + br, 0], 1.0);
          addQuad([lx, ly - br, -br], [lx, ly - br, br], [lx, ly + br, br], [lx, ly + br, -br], 1.0);
          var geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
          geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
          geo.setAttribute("aKind", new THREE.Float32BufferAttribute(kind, 1));
          return geo;
        }

        function buildLandmarkBeaconGeo() {
          /* Unit-radius architectural ground ring (kind 0) + translucent height-faded vertical shaft (kind 1) */
          var pos = [], uv = [], kind = [];
          function addQuad(a, b, c, d, u0, v0, u1, v1, k) {
            pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
            pos.push(a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]);
            uv.push(u0, v0,  u1, v0,  u1, v1,  u0, v0,  u1, v1,  u0, v1);
            for (var i = 0; i < 6; i++) kind.push(k);
          }
          addQuad([-1, 0.38, -1], [1, 0.38, -1], [1, 0.38, 1], [-1, 0.38, 1], 0, 0, 1, 1, 0.0);
          var segs = 16, rS = 0.28, hTop = 1.9;
          for (var s = 0; s < segs; s++) {
            var a0 = (s / segs) * Math.PI * 2;
            var a1 = ((s + 1) / segs) * Math.PI * 2;
            var x0 = Math.cos(a0) * rS, z0 = Math.sin(a0) * rS;
            var x1 = Math.cos(a1) * rS, z1 = Math.sin(a1) * rS;
            addQuad([x0, 0.38, z0], [x1, 0.38, z1], [x1, hTop, z1], [x0, hTop, z0], s / segs, 0, (s + 1) / segs, 1, 1.0);
          }
          var geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
          geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
          geo.setAttribute("aKind", new THREE.Float32BufferAttribute(kind, 1));
          return geo;
        }

        function buildInternalWaterBasinsGeo() {
          /* Emerald Marina & Monument Reflecting Pool planar discs at y = 0.22m */
          var pos = [];
          function addEllipseFan(dx, dy, rx, ry, sides) {
            var cm = mercatorCoord(pt(dx, dy));
            var cx = (cm[0] - geomData.origin.x) / geomData.origin.meter;
            var cz = (cm[1] - geomData.origin.y) / geomData.origin.meter;
            var ring = ellipseRing(dx, dy, rx, ry, sides, 0, false);
            var localPts = [];
            for (var i = 0; i < ring.length - 1; i++) {
              var pm = mercatorCoord(ring[i]);
              localPts.push([
                (pm[0] - geomData.origin.x) / geomData.origin.meter,
                (pm[1] - geomData.origin.y) / geomData.origin.meter
              ]);
            }
            for (var j = 0; j < localPts.length; j++) {
              var a = localPts[j];
              var b = localPts[(j + 1) % localPts.length];
              pos.push(cx, 0.22, cz, a[0], 0.22, a[1], b[0], 0.22, b[1]);
            }
          }
          addEllipseFan(0.0073, -0.0097, 0.00215, 0.00120, 20);
          addEllipseFan(0.0000, 0.0043, 0.00054, 0.00042, 16);
          var geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
          return geo;
        }

        function buildBoatWakeGeo() {
          var pos = [], uv = [];
          pos.push(-1.6, 0.35, -5.5,  1.6, 0.35, -5.5,  5.8, 0.25, -24.0);
          uv.push(0.25, 0.0,  0.75, 0.0,  1.0, 1.0);
          pos.push(-1.6, 0.35, -5.5,  5.8, 0.25, -24.0, -5.8, 0.25, -24.0);
          uv.push(0.25, 0.0,  1.0, 1.0,  0.0, 1.0);
          var geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
          geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
          return geo;
        }

        function createLivingFleet3D(targetScene) {
          var instSolidVert = [
            "precision highp float;",
            "attribute vec3 aInstColor;",
            "uniform float uScaleMul;",
            "varying vec3 vNormal;",
            "varying vec3 vColor;",
            "varying vec3 vWorldPos;",
            "void main() {",
            "  mat3 nMat = mat3(instanceMatrix);",
            "  vNormal = normalize(nMat * normal);",
            "  vColor = aInstColor;",
            "  vec4 worldP = instanceMatrix * vec4(position * uScaleMul, 1.0);",
            "  vWorldPos = worldP.xyz;",
            "  gl_Position = projectionMatrix * worldP;",
            "}"
          ].join("\n");

          var instSolidFrag = [
            "precision highp float;",
            "uniform float uDaylight;",
            "uniform float uNightGlow;",
            "uniform vec3 uSunDir;",
            "uniform vec3 uSunTint;",
            "uniform vec3 uSkyHorizon;",
            "uniform vec3 uAmbient;",
            "uniform vec3 uCamLocalPos;",
            "varying vec3 vNormal;",
            "varying vec3 vColor;",
            "varying vec3 vWorldPos;",
            "void main() {",
            "  vec3 n = normalize(vNormal);",
            "  vec3 sd = normalize(uSunDir);",
            "  vec3 toCam = uCamLocalPos - vWorldPos;",
            "  float dist = length(toCam);",
            "  vec3 V = toCam / max(dist, 0.001);",
            "  vec3 H = normalize(sd + V);",
            "  float ndl = max(dot(n, sd), 0.0);",
            "  float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(n, V), 0.0), 4.0);",
            "  float spec = pow(max(dot(n, H), 0.0), 36.0) * 0.35;",
            "  vec3 col = vColor * (uAmbient * (0.78 + 0.30 * max(n.y, 0.0)) + uSunTint * (0.78 * ndl * (0.30 + 0.70 * uDaylight)));",
            "  col += uSkyHorizon * fresnel * 0.25 + uSunTint * spec;",
            "  float glow = clamp(uNightGlow, 0.0, 1.0);",
            "  float fogAmt = 1.0 - exp(-max(0.0, dist - 1250.0) * 0.00022);",
            "  vec3 fogCol = mix(uSkyHorizon, vec3(0.07, 0.10, 0.19), glow * 0.72);",
            "  col = mix(col, fogCol, clamp(fogAmt * 0.58, 0.0, 0.58));",
            "  vec3 mapped = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);",
            "  gl_FragColor = vec4(clamp(mapped, 0.0, 1.0), 1.0);",
            "}"
          ].join("\n");

          var shadowVert = [
            "precision highp float;",
            "uniform float uCarZoomScale;",
            "varying vec2 vUv;",
            "void main() {",
            "  vUv = uv;",
            "  vec3 sp = vec3(position.x * uCarZoomScale, position.y, position.z * uCarZoomScale);",
            "  gl_Position = projectionMatrix * instanceMatrix * vec4(sp, 1.0);",
            "}"
          ].join("\n");

          var shadowFrag = [
            "precision highp float;",
            "uniform float uNightGlow;",
            "varying vec2 vUv;",
            "void main() {",
            "  vec2 c = (vUv - 0.5) * 2.0;",
            "  float a = exp(-dot(c, c) * 4.5) * mix(0.52, 0.28, clamp(uNightGlow, 0.0, 1.0));",
            "  if (a < 0.015) discard;",
            "  gl_FragColor = vec4(0.02, 0.03, 0.05, a);",
            "}"
          ].join("\n");

          var beamVert = [
            "precision highp float;",
            "attribute vec3 aColor;",
            "attribute float aKind;",
            "attribute vec2 aInstMeta;",
            "uniform float uCarZoomScale;",
            "varying vec3 vColor;",
            "varying float vKind;",
            "varying vec2 vMeta;",
            "varying vec2 vUv;",
            "void main() {",
            "  vColor = aColor;",
            "  vKind = aKind;",
            "  vMeta = aInstMeta;",
            "  vUv = uv;",
            "  vec3 sp = position * uCarZoomScale;",
            "  gl_Position = projectionMatrix * instanceMatrix * vec4(sp, 1.0);",
            "}"
          ].join("\n");

          var beamFrag = [
            "precision highp float;",
            "uniform float uNightGlow;",
            "uniform float uTime;",
            "varying vec3 vColor;",
            "varying float vKind;",
            "varying vec2 vMeta;",
            "varying vec2 vUv;",
            "void main() {",
            "  float glow = clamp(uNightGlow, 0.0, 1.0);",
            "  float isPolice = vMeta.x;",
            "  float ph = vMeta.y;",
            "  float alpha = 0.0;",
            "  if (vKind < 0.5) {",
            "    float lat = exp(-pow((vUv.x - 0.5) * 2.4, 2.0));",
            "    float lon = smoothstep(0.0, 0.12, vUv.y) * pow(max(0.0, 1.0 - vUv.y), 1.8);",
            "    alpha = lat * lon * mix(0.12, 0.72, glow);",
            "  } else if (vKind < 1.5) {",
            "    float lat = exp(-pow((vUv.x - 0.5) * 2.6, 2.0));",
            "    float lon = smoothstep(0.0, 0.14, vUv.y) * pow(max(0.0, 1.0 - vUv.y), 2.0);",
            "    alpha = lat * lon * mix(0.18, 0.80, glow);",
            "  } else if (isPolice > 0.5) {",
            "    vec2 d = (vUv - 0.5) * 2.0;",
            "    float r2 = dot(d, d);",
            "    float halo = exp(-r2 * 5.0);",
            "    float strobe = step(0.0, sin(uTime * 15.0 + ph * 6.28318));",
            "    float sideMask = (vKind < 2.5) ? strobe : (1.0 - strobe);",
            "    alpha = halo * sideMask * mix(0.55, 0.96, glow);",
            "  }",
            "  if (alpha < 0.015) discard;",
            "  gl_FragColor = vec4(vColor * (1.15 + 0.35 * glow), alpha);",
            "}"
          ].join("\n");

          var lampGlowVert = [
            "precision highp float;",
            "attribute float aKind;",
            "varying vec2 vUv;",
            "varying float vKind;",
            "void main() {",
            "  vUv = uv;",
            "  vKind = aKind;",
            "  gl_Position = projectionMatrix * instanceMatrix * vec4(position, 1.0);",
            "}"
          ].join("\n");

          var lampGlowFrag = [
            "precision highp float;",
            "uniform float uNightGlow;",
            "varying vec2 vUv;",
            "varying float vKind;",
            "void main() {",
            "  float glow = clamp(uNightGlow, 0.0, 1.0);",
            "  if (glow < 0.05) discard;",
            "  vec2 d = (vUv - 0.5) * 2.0;",
            "  float r2 = dot(d, d);",
            "  if (vKind < 0.5) {",
            "    float a = exp(-r2 * 3.8) * 0.34 * glow;",
            "    if (a < 0.012) discard;",
            "    gl_FragColor = vec4(1.0, 0.74, 0.36, a);",
            "  } else {",
            "    float core = exp(-r2 * 18.0);",
            "    float corona = exp(-r2 * 6.5) * 0.65;",
            "    float a = (core + corona) * 0.85 * glow;",
            "    if (a < 0.015) discard;",
            "    vec3 col = mix(vec3(1.0, 0.78, 0.42), vec3(1.0, 0.96, 0.86), clamp(core, 0.0, 1.0));",
            "    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));",
            "  }",
            "}"
          ].join("\n");

          var beaconVert = [
            "precision highp float;",
            "attribute float aKind;",
            "attribute vec3 aInstColor;",
            "attribute float aInstPhase;",
            "varying vec2 vUv;",
            "varying float vKind;",
            "varying vec3 vColor;",
            "varying float vPhase;",
            "void main() {",
            "  vUv = uv;",
            "  vKind = aKind;",
            "  vColor = aInstColor;",
            "  vPhase = aInstPhase;",
            "  gl_Position = projectionMatrix * instanceMatrix * vec4(position, 1.0);",
            "}"
          ].join("\n");

          var beaconFrag = [
            "precision highp float;",
            "uniform float uTime;",
            "uniform float uNightGlow;",
            "uniform float uZoom;",
            "varying vec2 vUv;",
            "varying float vKind;",
            "varying vec3 vColor;",
            "varying float vPhase;",
            "void main() {",
            "  float glow = clamp(uNightGlow, 0.0, 1.0);",
            "  float zoomFade = 1.0 - smoothstep(16.2, 18.2, uZoom) * 0.58;",
            "  float breath = 0.76 + 0.24 * sin(uTime * 1.6 + vPhase);",
            "  if (vKind < 0.5) {",
            "    vec2 d = (vUv - 0.5) * 2.0;",
            "    float r = length(d);",
            "    float ring = smoothstep(0.76, 0.88, r) * (1.0 - smoothstep(0.90, 1.0, r));",
            "    float inner = smoothstep(0.54, 0.60, r) * (1.0 - smoothstep(0.62, 0.68, r)) * 0.42;",
            "    float a = (ring + inner) * breath * mix(0.32, 0.88, glow) * zoomFade;",
            "    if (a < 0.015) discard;",
            "    gl_FragColor = vec4(vColor * 1.25, a);",
            "  } else {",
            "    float shaft = pow(max(0.0, 1.0 - vUv.y), 2.2);",
            "    float a = shaft * 0.22 * breath * mix(0.18, 0.85, glow) * zoomFade;",
            "    if (a < 0.01) discard;",
            "    gl_FragColor = vec4(vColor * 1.1, a);",
            "  }",
            "}"
          ].join("\n");

          var wakeVert = [
            "precision highp float;",
            "varying vec2 vUv;",
            "void main() {",
            "  vUv = uv;",
            "  gl_Position = projectionMatrix * instanceMatrix * vec4(position, 1.0);",
            "}"
          ].join("\n");

          var wakeFrag = [
            "precision highp float;",
            "uniform float uNightGlow;",
            "varying vec2 vUv;",
            "void main() {",
            "  float lat = exp(-pow((vUv.x - 0.5) * 2.5, 2.0));",
            "  float lon = smoothstep(0.0, 0.08, vUv.y) * pow(max(0.0, 1.0 - vUv.y), 1.6);",
            "  vec3 col = mix(vec3(0.86, 0.96, 1.0), vec3(0.36, 0.82, 0.98), uNightGlow);",
            "  float a = lat * lon * mix(0.58, 0.44, uNightGlow);",
            "  if (a < 0.015) discard;",
            "  gl_FragColor = vec4(col, a);",
            "}"
          ].join("\n");

          var searchlightInstVert = [
            "precision highp float;",
            "varying float vH;",
            "void main() {",
            "  vH = clamp((position.y + 42.0) / 42.0, 0.0, 1.0);",
            "  gl_Position = projectionMatrix * instanceMatrix * vec4(position, 1.0);",
            "}"
          ].join("\n");

          var searchlightFrag = [
            "precision highp float;",
            "uniform float uNightGlow;",
            "varying float vH;",
            "void main() {",
            "  float a = pow(vH, 1.35) * mix(0.04, 0.28, clamp(uNightGlow, 0.0, 1.0));",
            "  if (a < 0.015) discard;",
            "  gl_FragColor = vec4(0.95, 0.92, 0.72, a);",
            "}"
          ].join("\n");

          var basinVert = [
            "precision highp float;",
            "varying vec2 vWorldXZ;",
            "void main() {",
            "  vWorldXZ = position.xz;",
            "  gl_Position = projectionMatrix * vec4(position, 1.0);",
            "}"
          ].join("\n");

          var basinFrag = [
            "precision highp float;",
            "uniform float uTime;",
            "uniform float uDaylight;",
            "uniform float uNightGlow;",
            "uniform vec3  uSunDir;",
            "uniform vec3  uSunTint;",
            "uniform vec3  uSkyTop;",
            "uniform vec3  uSkyHorizon;",
            "uniform vec3  uCamLocalPos;",
            "varying vec2 vWorldXZ;",
            "float hash21(vec2 p) {",
            "  p = fract(p * vec2(127.1, 311.7));",
            "  p += dot(p, p + 34.53);",
            "  return fract(p.x * p.y);",
            "}",
            "float vnoise(vec2 p) {",
            "  vec2 i = floor(p); vec2 f = fract(p);",
            "  vec2 u = f * f * (3.0 - 2.0 * f);",
            "  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);",
            "}",
            "vec3 acesTone(vec3 x) {",
            "  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);",
            "}",
            "void main() {",
            "  vec3 wp = vec3(vWorldXZ.x, 0.22, vWorldXZ.y);",
            "  vec3 toCam = uCamLocalPos - wp;",
            "  float dist = length(toCam);",
            "  vec3 V = toCam / max(dist, 0.001);",
            "  float n1 = vnoise(vWorldXZ * 0.055 + vec2(uTime * 0.26, uTime * 0.18));",
            "  float n2 = vnoise(vWorldXZ * 0.11 - vec2(uTime * 0.34, -uTime * 0.22));",
            "  vec3 N = normalize(vec3((n1 - 0.5) * 0.28, 1.0, (n2 - 0.5) * 0.28));",
            "  float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.02), 4.2);",
            "  vec3 body = mix(vec3(0.025, 0.085, 0.155), vec3(0.10, 0.44, 0.52), clamp(uDaylight, 0.0, 1.0));",
            "  vec3 R = reflect(-V, N);",
            "  vec3 skyRefl = mix(uSkyHorizon, uSkyTop, clamp(R.y * 1.25 + 0.18, 0.0, 1.0));",
            "  vec3 H = normalize(normalize(uSunDir) + V);",
            "  float spec = pow(max(dot(N, H), 0.0), 120.0) * 1.2;",
            "  vec3 col = mix(body, skyRefl, clamp(fresnel * 0.78 + 0.12, 0.0, 0.90)) + uSunTint * spec;",
            "  col += vec3(0.32, 0.82, 0.74) * clamp(uNightGlow, 0.0, 1.0) * 0.14;",
            "  gl_FragColor = vec4(acesTone(col), 1.0);",
            "}"
          ].join("\n");

          /* 1. Compile vehicle routes: 78 desktop / 48 mobile sedans */
          var targetCarCount = isMobileGpu ? 48 : 78;
          var compiledCarRoutes = VEHICLE_ROUTES.map(function (r) { return compileMeterPolyline(r.pts); });
          var carAgents = [];
          var carPalette = [
            [0.16, 0.19, 0.24], /* Syndicate Obsidian */
            [0.86, 0.18, 0.22], /* Crimson GT */
            [0.95, 0.91, 0.82], /* Ivory Cab / VIP */
            [0.68, 0.74, 0.82], /* Chrome Silver */
            [0.90, 0.70, 0.26], /* Gold Executive */
            [0.20, 0.30, 0.50]  /* Police Interceptor */
          ];
          for (var pass = 0; pass < 3 && carAgents.length < targetCarCount; pass++) {
            for (var rIdx = 0; rIdx < VEHICLE_ROUTES.length && carAgents.length < targetCarCount; rIdx++) {
              var r = VEHICLE_ROUTES[rIdx];
              var idx = carAgents.length;
              var isPolice = (idx % 7 === 0);
              var pal = isPolice ? carPalette[5] : carPalette[(idx + rIdx) % 5];
              carAgents.push({
                poly: compiledCarRoutes[rIdx],
                speed: r.speed * (0.28 + (pass * 0.045)),
                phase: (r.phase + pass / 3) % 1,
                color: pal,
                isPolice: isPolice ? 1.0 : 0.0,
                strobePhase: (idx * 0.37) % 1,
                scale: isPolice ? 1.08 : (0.94 + (idx % 3) * 0.08)
              });
            }
          }

          var carColors = new Float32Array(carAgents.length * 3);
          var carParams = new Float32Array(carAgents.length * 4);
          var carMeta = new Float32Array(carAgents.length * 2);
          for (var ci = 0; ci < carAgents.length; ci++) {
            carColors[ci * 3] = carAgents[ci].color[0];
            carColors[ci * 3 + 1] = carAgents[ci].color[1];
            carColors[ci * 3 + 2] = carAgents[ci].color[2];
            carParams[ci * 4] = 0.78;                  /* tintStrength */
            carParams[ci * 4 + 1] = 0.0;               /* nightWindowBoost */
            carParams[ci * 4 + 2] = 1.0;               /* isCar */
            carParams[ci * 4 + 3] = carAgents[ci].isPolice;
            carMeta[ci * 2] = carAgents[ci].isPolice;
            carMeta[ci * 2 + 1] = carAgents[ci].strobePhase;
          }

          /* Sculpted fallback car geometry (swapped seamlessly to KayKit car_sedan.gltf once loaded) */
          var carFallbackGeo = buildSculptedBoxGeo([
            { x: 0, y: 0.25, z: 0, w: 2.5, h: 1.15, d: 5.4 },
            { x: 0, y: 1.35, z: -0.35, w: 2.1, h: 0.85, d: 2.8 }
          ]);
          carFallbackGeo.setAttribute("aInstColor", new THREE.InstancedBufferAttribute(carColors, 3));
          geometries.push(carFallbackGeo);

          var uUnitScale = { value: 1.0 };
          var carFallbackMat = new THREE.ShaderMaterial({
            vertexShader: instSolidVert,
            fragmentShader: instSolidFrag,
            uniforms: {
              uScaleMul: uCarZoomScale,
              uDaylight: uDaylight,
              uNightGlow: uNightGlow,
              uSunDir: uSunDir,
              uSunTint: uSunTint,
              uSkyHorizon: uSkyHorizon,
              uAmbient: uAmbient,
              uCamLocalPos: uCamLocalPos
            },
            side: THREE.DoubleSide,
            depthTest: true,
            depthWrite: true
          });
          materials.push(carFallbackMat);

          var instSolidMat = new THREE.ShaderMaterial({
            vertexShader: instSolidVert,
            fragmentShader: instSolidFrag,
            uniforms: {
              uScaleMul: uUnitScale,
              uDaylight: uDaylight,
              uNightGlow: uNightGlow,
              uSunDir: uSunDir,
              uSunTint: uSunTint,
              uSkyHorizon: uSkyHorizon,
              uAmbient: uAmbient,
              uCamLocalPos: uCamLocalPos
            },
            side: THREE.DoubleSide,
            depthTest: true,
            depthWrite: true
          });
          materials.push(instSolidMat);

          var carsMesh = new THREE.InstancedMesh(carFallbackGeo, carFallbackMat, carAgents.length);
          carsMesh.frustumCulled = false;
          carsMesh.renderOrder = 3;
          targetScene.add(carsMesh);

          /* 1b. Car Soft Contact Shadows (anchors sedans onto asphalt) */
          var carShadowGeo = buildCarShadowQuadGeo();
          geometries.push(carShadowGeo);
          var carShadowMat = new THREE.ShaderMaterial({
            vertexShader: shadowVert,
            fragmentShader: shadowFrag,
            uniforms: { uCarZoomScale: uCarZoomScale, uNightGlow: uNightGlow },
            transparent: true,
            blending: THREE.NormalBlending,
            side: THREE.DoubleSide,
            depthTest: true,
            depthWrite: false
          });
          materials.push(carShadowMat);
          var carShadowsMesh = new THREE.InstancedMesh(carShadowGeo, carShadowMat, carAgents.length);
          carShadowsMesh.frustumCulled = false;
          carShadowsMesh.renderOrder = 2;
          targetScene.add(carShadowsMesh);

          /* 2. Soft Radial Gaussian Headlights, Ruby Taillights & Police Strobe Halos */
          var beamGeo = buildCarLightBeamsGeo();
          beamGeo.setAttribute("aInstMeta", new THREE.InstancedBufferAttribute(carMeta, 2));
          geometries.push(beamGeo);
          var beamMat = new THREE.ShaderMaterial({
            vertexShader: beamVert,
            fragmentShader: beamFrag,
            uniforms: { uCarZoomScale: uCarZoomScale, uNightGlow: uNightGlow, uTime: uTime },
            transparent: true,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            depthTest: true,
            depthWrite: false
          });
          materials.push(beamMat);
          var beamsMesh = new THREE.InstancedMesh(beamGeo, beamMat, carAgents.length);
          beamsMesh.frustumCulled = false;
          beamsMesh.renderOrder = 4;
          targetScene.add(beamsMesh);

          /* 3. Harbor Boats / Luxury Yachts (12 desktop / 8 mobile) + Soft Gaussian Wakes */
          var targetBoatCount = isMobileGpu ? 8 : 12;
          var boatAgents = [];
          for (var bp = 0; bp < 2 && boatAgents.length < targetBoatCount; bp++) {
            for (var bIdx = 0; bIdx < BOAT_ROUTES.length && boatAgents.length < targetBoatCount; bIdx++) {
              var br = BOAT_ROUTES[bIdx];
              boatAgents.push({
                poly: compileMeterPolyline(br.pts),
                speed: br.speed * (0.24 + bp * 0.05),
                phase: (br.phase + bp * 0.48) % 1,
                bobPhase: (bIdx * 1.3 + bp * 2.1),
                color: bp === 0 ? [0.94, 0.95, 0.97] : [0.22, 0.34, 0.48]
              });
            }
          }
          var boatGeo = buildSculptedBoxGeo([
            { x: 0, y: 0.2, z: 0, w: 4.8, h: 1.9, d: 12.6 },
            { x: 0, y: 2.1, z: -0.9, w: 3.4, h: 1.7, d: 5.8 }
          ]);
          var boatColors = new Float32Array(boatAgents.length * 3);
          for (var bi = 0; bi < boatAgents.length; bi++) {
            boatColors[bi * 3] = boatAgents[bi].color[0];
            boatColors[bi * 3 + 1] = boatAgents[bi].color[1];
            boatColors[bi * 3 + 2] = boatAgents[bi].color[2];
          }
          boatGeo.setAttribute("aInstColor", new THREE.InstancedBufferAttribute(boatColors, 3));
          geometries.push(boatGeo);
          var boatsMesh = new THREE.InstancedMesh(boatGeo, instSolidMat, boatAgents.length);
          boatsMesh.frustumCulled = false;
          boatsMesh.renderOrder = 3;
          targetScene.add(boatsMesh);

          var wakeGeo = buildBoatWakeGeo();
          geometries.push(wakeGeo);
          var wakeMat = new THREE.ShaderMaterial({
            vertexShader: wakeVert,
            fragmentShader: wakeFrag,
            uniforms: { uNightGlow: uNightGlow },
            transparent: true,
            side: THREE.DoubleSide,
            depthTest: true,
            depthWrite: false
          });
          materials.push(wakeMat);
          var wakesMesh = new THREE.InstancedMesh(wakeGeo, wakeMat, boatAgents.length);
          wakesMesh.frustumCulled = false;
          wakesMesh.renderOrder = 4;
          targetScene.add(wakesMesh);

          /* 4. Patrolling Syndicate Helicopters -> 3 InstancedMeshes (saves 6 draw calls!) */
          var allHeliConfigs = [
            { dx: -0.0005, dy: -0.0004, rx: 320, rz: 240, alt: 94, speed: 0.14, phase: 0.0 },
            { dx: 0.0115, dy: 0.0022, rx: 380, rz: 280, alt: 124, speed: -0.11, phase: 2.1 },
            { dx: -0.0095, dy: -0.0045, rx: 340, rz: 250, alt: 82, speed: 0.125, phase: 4.2 }
          ];
          var heliCount = isMobileGpu ? 2 : 3;
          var heliItems = [];
          for (var hi = 0; hi < heliCount; hi++) {
            var hcfg = allHeliConfigs[hi];
            var hm = mercatorCoord(pt(hcfg.dx, hcfg.dy));
            heliItems.push({
              cfg: hcfg,
              cx: (hm[0] - geomData.origin.x) / geomData.origin.meter,
              cz: (hm[1] - geomData.origin.y) / geomData.origin.meter
            });
          }

          var heliBodyGeo = buildSculptedBoxGeo([
            { x: 0, y: 0, z: 0.6, w: 3.4, h: 2.6, d: 7.4 },
            { x: 0, y: 0.9, z: -5.8, w: 1.0, h: 1.1, d: 7.0 },
            { x: 0, y: 1.9, z: -8.9, w: 0.7, h: 2.4, d: 1.6 }
          ]);
          var heliBodyCols = new Float32Array(heliCount * 3);
          var heliRotorCols = new Float32Array(heliCount * 3);
          for (var hc = 0; hc < heliCount; hc++) {
            heliBodyCols[hc * 3] = 0.14; heliBodyCols[hc * 3 + 1] = 0.17; heliBodyCols[hc * 3 + 2] = 0.22;
            heliRotorCols[hc * 3] = 0.78; heliRotorCols[hc * 3 + 1] = 0.82; heliRotorCols[hc * 3 + 2] = 0.88;
          }
          heliBodyGeo.setAttribute("aInstColor", new THREE.InstancedBufferAttribute(heliBodyCols, 3));
          geometries.push(heliBodyGeo);

          var rotorGeo = buildSculptedBoxGeo([
            { x: 0, y: 0, z: 0, w: 13.5, h: 0.22, d: 0.85 },
            { x: 0, y: 0, z: 0, w: 0.85, h: 0.22, d: 13.5 }
          ]);
          rotorGeo.setAttribute("aInstColor", new THREE.InstancedBufferAttribute(heliRotorCols, 3));
          geometries.push(rotorGeo);

          var coneGeo = new THREE.ConeGeometry(16.0, 42.0, 12, 1, true);
          coneGeo.translate(0, -21.0, 0);
          geometries.push(coneGeo);
          var coneMat = new THREE.ShaderMaterial({
            vertexShader: searchlightInstVert,
            fragmentShader: searchlightFrag,
            uniforms: { uNightGlow: uNightGlow },
            transparent: true,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            depthTest: true,
            depthWrite: false
          });
          materials.push(coneMat);

          var heliBodyMesh = new THREE.InstancedMesh(heliBodyGeo, instSolidMat, heliCount);
          heliBodyMesh.frustumCulled = false;
          heliBodyMesh.renderOrder = 3;
          targetScene.add(heliBodyMesh);

          var heliRotorMesh = new THREE.InstancedMesh(rotorGeo, instSolidMat, heliCount);
          heliRotorMesh.frustumCulled = false;
          heliRotorMesh.renderOrder = 3;
          targetScene.add(heliRotorMesh);

          var heliBeamMesh = new THREE.InstancedMesh(coneGeo, coneMat, heliCount);
          heliBeamMesh.frustumCulled = false;
          heliBeamMesh.renderOrder = 5;
          targetScene.add(heliBeamMesh);

          /* 5. 10 Architectural 3D Landmark Beacon Rings & Subtle Vertical Light Shafts */
          var LANDMARK_BEACONS = [
            { dx: -0.0102, dy: 0.0008, r: 24, col: [0.92, 0.72, 0.34] },  /* Grand Velvet Palace Casino */
            { dx: 0.0134,  dy: 0.0032, r: 28, col: [0.38, 0.65, 0.98] },  /* Sovereign Pinnacle Tower */
            { dx: -0.0031, dy: -0.0004, r: 20, col: [0.22, 0.90, 0.64] }, /* Central Metro Hub */
            { dx: -0.0102, dy: -0.0092, r: 24, col: [0.98, 0.45, 0.14] }, /* Deepwater Container Port */
            { dx: 0.0032,  dy: 0.0088, r: 28, col: [0.92, 0.70, 0.12] },  /* Zone Coliseum Arena */
            { dx: 0.0138,  dy: -0.0076, r: 26, col: [0.22, 0.74, 0.97] }, /* Zone International Airport */
            { dx: -0.0132, dy: 0.0024, r: 22, col: [0.95, 0.45, 0.72] },  /* Riviera Mirage Lounge */
            { dx: -0.00018, dy: -0.00055, r: 24, col: [0.22, 0.90, 0.64] }, /* Central Syndicate Plaza */
            { dx: 0.0072,  dy: -0.0081, r: 22, col: [0.18, 0.84, 0.75] }, /* Emerald Superyacht Marina */
            { dx: 0.0000,  dy: 0.0043, r: 26, col: [0.98, 0.80, 0.20] }   /* Monument Roundabout Plaza */
          ];
          var beaconGeo = buildLandmarkBeaconGeo();
          var bCols = new Float32Array(LANDMARK_BEACONS.length * 3);
          var bPhases = new Float32Array(LANDMARK_BEACONS.length);
          for (var lbi = 0; lbi < LANDMARK_BEACONS.length; lbi++) {
            bCols[lbi * 3] = LANDMARK_BEACONS[lbi].col[0];
            bCols[lbi * 3 + 1] = LANDMARK_BEACONS[lbi].col[1];
            bCols[lbi * 3 + 2] = LANDMARK_BEACONS[lbi].col[2];
            bPhases[lbi] = lbi * 0.72;
          }
          beaconGeo.setAttribute("aInstColor", new THREE.InstancedBufferAttribute(bCols, 3));
          beaconGeo.setAttribute("aInstPhase", new THREE.InstancedBufferAttribute(bPhases, 1));
          geometries.push(beaconGeo);
          var beaconMat = new THREE.ShaderMaterial({
            vertexShader: beaconVert,
            fragmentShader: beaconFrag,
            uniforms: { uTime: uTime, uNightGlow: uNightGlow, uZoom: uZoom },
            transparent: true,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            depthTest: true,
            depthWrite: false
          });
          materials.push(beaconMat);
          var landmarkBeaconsMesh = new THREE.InstancedMesh(beaconGeo, beaconMat, LANDMARK_BEACONS.length);
          landmarkBeaconsMesh.frustumCulled = false;
          landmarkBeaconsMesh.renderOrder = 4;

          /* 6. Internal Sheltered Water Basins (Emerald Marina & Monument Reflecting Pool, 1 draw call) */
          var basinGeo = buildInternalWaterBasinsGeo();
          geometries.push(basinGeo);
          var basinMat = new THREE.ShaderMaterial({
            vertexShader: basinVert,
            fragmentShader: basinFrag,
            uniforms: {
              uTime: uTime,
              uDaylight: uDaylight,
              uNightGlow: uNightGlow,
              uSunDir: uSunDir,
              uSunTint: uSunTint,
              uSkyTop: uSkyTop,
              uSkyHorizon: uSkyHorizon,
              uCamLocalPos: uCamLocalPos
            },
            side: THREE.DoubleSide,
            depthTest: true,
            depthWrite: true
          });
          materials.push(basinMat);
          var basinMesh = new THREE.Mesh(basinGeo, basinMat);
          basinMesh.frustumCulled = false;
          basinMesh.renderOrder = 1;
          targetScene.add(basinMesh);

          /* Pre-allocated scratch math objects (ZERO per-frame GC allocations!) */
          var tmpPos = new THREE.Vector3();
          var tmpQuat = new THREE.Quaternion();
          var tmpScl = new THREE.Vector3();
          var tmpMat = new THREE.Matrix4();
          var tmpMat2 = new THREE.Matrix4();
          var tmpMat3 = new THREE.Matrix4();
          var tmpPos2 = new THREE.Vector3();
          var tmpQuat2 = new THREE.Quaternion();
          var tmpScl1 = new THREE.Vector3(1, 1, 1);
          var tmpEuler = new THREE.Euler(0, 0, 0, "YXZ");
          var sampleOut = { x: 0, z: 0, yaw: 0 };

          /* Upload static landmark beacon matrices once */
          for (var lbi2 = 0; lbi2 < LANDMARK_BEACONS.length; lbi2++) {
            var lb = LANDMARK_BEACONS[lbi2];
            var lbm = mercatorCoord(pt(lb.dx, lb.dy));
            tmpPos.set(
              (lbm[0] - geomData.origin.x) / geomData.origin.meter,
              0,
              (lbm[1] - geomData.origin.y) / geomData.origin.meter
            );
            tmpQuat.identity();
            tmpScl.set(lb.r, lb.r, lb.r);
            tmpMat.compose(tmpPos, tmpQuat, tmpScl);
            landmarkBeaconsMesh.setMatrixAt(lbi2, tmpMat);
          }
          landmarkBeaconsMesh.instanceMatrix.needsUpdate = true;
          targetScene.add(landmarkBeaconsMesh);

          /* Build Static KayKit Urban Props once GLTF catalog resolves */
          var propCounts = { cars: carAgents.length, lamps: 0, towers: 0, bushes: 0, heroBuildings: 0, helis: heliCount, beacons: LANDMARK_BEACONS.length };

          function mountKaykitAssets(catalog, isWebGL2) {
            if (!catalog || layerDisposed) return;
            var atlasTex = catalog.atlasTex;
            if (!atlasTex) return;
            textures.push(atlasTex);

            var kaykitInstMat = new THREE.ShaderMaterial({
              vertexShader: kaykitInstVert,
              fragmentShader: kaykitInstFrag,
              uniforms: {
                uAtlas: { value: atlasTex },
                uAtlasIsLinear: { value: isWebGL2 ? 1.0 : 0.0 },
                uCarZoomScale: uCarZoomScale,
                uDaylight: uDaylight,
                uNightGlow: uNightGlow,
                uSunDir: uSunDir,
                uSunTint: uSunTint,
                uSkyTop: uSkyTop,
                uSkyHorizon: uSkyHorizon,
                uAmbient: uAmbient,
                uCamLocalPos: uCamLocalPos,
                uTime: uTime
              },
              side: THREE.FrontSide,
              depthTest: true,
              depthWrite: true
            });
            materials.push(kaykitInstMat);

            /* A. Hot-swap car_sedan.gltf onto carsMesh */
            if (catalog.models.car_sedan) {
              var kCarGeo = catalog.models.car_sedan;
              kCarGeo.setAttribute("aInstTint", new THREE.InstancedBufferAttribute(carColors, 3));
              kCarGeo.setAttribute("aInstParams", new THREE.InstancedBufferAttribute(carParams, 4));
              geometries.push(kCarGeo);
              carsMesh.geometry = kCarGeo;
              carsMesh.material = kaykitInstMat;
              try { carFallbackGeo.dispose(); } catch (_) {}
            }

            /* B. Instanced Streetlights (140 desktop / 72 mobile) + Bulb Halo & Warm Asphalt Pools */
            if (catalog.models.streetlight) {
              var targetLamps = isMobileGpu ? 72 : 140;
              var lampCorridors = [0, 6, 10, 14, 16, 17, 18, 20, 22, 24];
              var lampPlacements = [];
              var totalCorridorLen = 0;
              var corrPolys = lampCorridors.map(function (idx) {
                var p = compiledCarRoutes[idx];
                totalCorridorLen += p ? p.total : 0;
                return p;
              }).filter(Boolean);
              var spacing = Math.max(42, totalCorridorLen / Math.max(1, targetLamps));
              for (var lc = 0; lc < corrPolys.length && lampPlacements.length < targetLamps; lc++) {
                var cp = corrPolys[lc];
                var nOnRoute = Math.max(2, Math.round(cp.total / spacing));
                for (var li = 0; li < nOnRoute && lampPlacements.length < targetLamps; li++) {
                  var frac = (li + 0.5) / nOnRoute;
                  sampleCompiledPolyline(cp, frac, sampleOut);
                  var side = (li % 2 === 0) ? 1 : -1;
                  var tx = Math.sin(sampleOut.yaw);
                  var tz = Math.cos(sampleOut.yaw);
                  /* Offset curb along local +X = (tz, -tx) so local -X lamp arm overhangs road centerline */
                  var yawFinal = side > 0 ? sampleOut.yaw : (sampleOut.yaw + Math.PI);
                  var curb = 11.5 * side;
                  lampPlacements.push({
                    x: sampleOut.x + tz * curb,
                    z: sampleOut.z - tx * curb,
                    yaw: yawFinal
                  });
                }
              }
              if (lampPlacements.length > 0) {
                var lampGeo = catalog.models.streetlight;
                var lTints = new Float32Array(lampPlacements.length * 3);
                var lParams = new Float32Array(lampPlacements.length * 4);
                for (var lpi = 0; lpi < lampPlacements.length; lpi++) {
                  lTints[lpi * 3] = 0.85; lTints[lpi * 3 + 1] = 0.88; lTints[lpi * 3 + 2] = 0.92;
                  lParams[lpi * 4] = 0.15; lParams[lpi * 4 + 1] = 0.0; lParams[lpi * 4 + 2] = 0.0; lParams[lpi * 4 + 3] = 0.0;
                }
                lampGeo.setAttribute("aInstTint", new THREE.InstancedBufferAttribute(lTints, 3));
                lampGeo.setAttribute("aInstParams", new THREE.InstancedBufferAttribute(lParams, 4));
                geometries.push(lampGeo);

                var lampsMesh = new THREE.InstancedMesh(lampGeo, kaykitInstMat, lampPlacements.length);
                lampsMesh.frustumCulled = false;
                lampsMesh.renderOrder = 2;

                var lampGlowGeo = buildLampGlowGeo();
                geometries.push(lampGlowGeo);
                var lampGlowMat = new THREE.ShaderMaterial({
                  vertexShader: lampGlowVert,
                  fragmentShader: lampGlowFrag,
                  uniforms: { uNightGlow: uNightGlow },
                  transparent: true,
                  blending: THREE.AdditiveBlending,
                  side: THREE.DoubleSide,
                  depthTest: true,
                  depthWrite: false
                });
                materials.push(lampGlowMat);
                var lampGlowMesh = new THREE.InstancedMesh(lampGlowGeo, lampGlowMat, lampPlacements.length);
                lampGlowMesh.frustumCulled = false;
                lampGlowMesh.renderOrder = 4;

                for (var lpi2 = 0; lpi2 < lampPlacements.length; lpi2++) {
                  var lp = lampPlacements[lpi2];
                  tmpPos.set(lp.x, 0.0, lp.z);
                  tmpEuler.set(0, lp.yaw, 0);
                  tmpQuat.setFromEuler(tmpEuler);
                  tmpMat.compose(tmpPos, tmpQuat, tmpScl1);
                  lampsMesh.setMatrixAt(lpi2, tmpMat);
                  lampGlowMesh.setMatrixAt(lpi2, tmpMat);
                }
                lampsMesh.instanceMatrix.needsUpdate = true;
                lampGlowMesh.instanceMatrix.needsUpdate = true;
                targetScene.add(lampsMesh);
                targetScene.add(lampGlowMesh);
                propCounts.lamps = lampPlacements.length;
              }
            }

            /* C. Instanced Rooftop & Harbor Watertowers (28 desktop / 18 mobile) */
            if (catalog.models.watertower) {
              var targetTowers = isMobileGpu ? 18 : 28;
              var towerPlacements = [];
              var srcItems = (state.outerArchSource && state.outerArchSource.items) || [];
              for (var ti = 0; ti < srcItems.length && towerPlacements.length < targetTowers; ti++) {
                var it = srcItems[ti];
                var pr = it && it.properties;
                if (!pr || pr.emissive || pr.roofKind === "ring" || pr.roofKind === "strip") continue;
                var hh = Number(pr.height) || 0;
                var distTag = pr.district || "";
                if (hh < 16 || hh > 66) continue;
                if (distTag !== "harbor" && distTag !== "neon" && distTag !== "stone") continue;
                var ring0 = it.geometry && it.geometry.coordinates && it.geometry.coordinates[0];
                if (!ring0 || ring0.length < 4 || ring0.length > 9) continue;
                var sumX = 0, sumZ = 0, cntP = ring0.length - 1;
                for (var rp = 0; rp < cntP; rp++) {
                  var pm = mercatorCoord(ring0[rp]);
                  sumX += (pm[0] - geomData.origin.x) / geomData.origin.meter;
                  sumZ += (pm[1] - geomData.origin.y) / geomData.origin.meter;
                }
                var rcx = sumX / cntP, rcz = sumZ / cntP;
                /* Keep well-spaced (> 65m apart) */
                var tooClose = false;
                for (var tk = 0; tk < towerPlacements.length; tk++) {
                  if (Math.hypot(towerPlacements[tk].x - rcx, towerPlacements[tk].z - rcz) < 65) { tooClose = true; break; }
                }
                if (tooClose) continue;
                towerPlacements.push({ x: rcx, y: hh, z: rcz, yaw: (ti * 1.1) % (Math.PI * 2), sc: 0.85 + (ti % 3) * 0.14 });
              }
              if (towerPlacements.length > 0) {
                var towerGeo = catalog.models.watertower;
                var tTints = new Float32Array(towerPlacements.length * 3);
                var tParams = new Float32Array(towerPlacements.length * 4);
                for (var tpi = 0; tpi < towerPlacements.length; tpi++) {
                  tTints[tpi * 3] = 0.88; tTints[tpi * 3 + 1] = 0.82; tTints[tpi * 3 + 2] = 0.74;
                  tParams[tpi * 4] = 0.25; tParams[tpi * 4 + 1] = 0.0; tParams[tpi * 4 + 2] = 0.0; tParams[tpi * 4 + 3] = 0.0;
                }
                towerGeo.setAttribute("aInstTint", new THREE.InstancedBufferAttribute(tTints, 3));
                towerGeo.setAttribute("aInstParams", new THREE.InstancedBufferAttribute(tParams, 4));
                geometries.push(towerGeo);
                var towersMesh = new THREE.InstancedMesh(towerGeo, kaykitInstMat, towerPlacements.length);
                towersMesh.frustumCulled = false;
                towersMesh.renderOrder = 2;
                for (var tpi2 = 0; tpi2 < towerPlacements.length; tpi2++) {
                  var tp = towerPlacements[tpi2];
                  tmpPos.set(tp.x, tp.y, tp.z);
                  tmpEuler.set(0, tp.yaw, 0);
                  tmpQuat.setFromEuler(tmpEuler);
                  tmpScl.set(tp.sc, tp.sc, tp.sc);
                  tmpMat.compose(tmpPos, tmpQuat, tmpScl);
                  towersMesh.setMatrixAt(tpi2, tmpMat);
                }
                towersMesh.instanceMatrix.needsUpdate = true;
                targetScene.add(towersMesh);
                propCounts.towers = towerPlacements.length;
              }
            }

            /* D. Instanced Park & Promenade Foliage Bushes (200 desktop / 96 mobile) */
            if (catalog.models.bush) {
              var targetBushes = isMobileGpu ? 96 : 200;
              var bushZones = [
                /* Central Civic Park Belt & Monument Roundabout */
                [-0.0044, 0.0043, 0.00055, 0.00038], [-0.0032, 0.0043, 0.00055, 0.00038],
                [-0.0018, 0.0043, 0.00055, 0.00038], [0.0018, 0.0043, 0.00055, 0.00038],
                [0.0032, 0.0043, 0.00055, 0.00038], [0.0044, 0.0043, 0.00055, 0.00038],
                /* Coliseum Civic Park */
                [-0.0058, 0.0092, 0.00062, 0.00048], [-0.0048, 0.0118, 0.00062, 0.00048],
                [-0.0004, 0.0114, 0.00062, 0.00048], [0.0004, 0.0088, 0.00062, 0.00048],
                [0.0012, 0.0112, 0.00062, 0.00048], [0.0052, 0.0110, 0.00062, 0.00048],
                [0.0056, 0.0088, 0.00062, 0.00048], [-0.0026, 0.0062, 0.00062, 0.00048],
                [0.0030, 0.0062, 0.00062, 0.00048],
                /* West Riviera Promenade & Biotech University */
                [-0.0072, -0.0030, 0.00028, 0.00042], [-0.0072, -0.0012, 0.00028, 0.00042],
                [-0.0072, 0.0016, 0.00028, 0.00042], [-0.0072, 0.0034, 0.00028, 0.00042],
                [-0.0072, 0.0052, 0.00028, 0.00042], [-0.0144, 0.0066, 0.00085, 0.00035],
                [-0.0166, 0.0052, 0.00042, 0.00068], [-0.0124, 0.0044, 0.00052, 0.00040],
                /* Financial Island Waterfront & Sculpture Park */
                [0.0076, -0.0016, 0.00026, 0.00044], [0.0076, 0.0018, 0.00026, 0.00044],
                [0.0076, 0.0042, 0.00026, 0.00044], [0.0076, 0.0066, 0.00026, 0.00044],
                [0.0178, 0.0002, 0.00030, 0.00048], [0.0178, 0.0028, 0.00030, 0.00048],
                [0.0178, 0.0054, 0.00030, 0.00048], [0.0124, 0.0012, 0.00052, 0.00036],
                [0.0142, 0.0054, 0.00054, 0.00038],
                /* Emerald Marina Promenade & Villa Gardens */
                [0.0062, -0.0050, 0.00055, 0.00034], [0.0086, -0.0048, 0.00055, 0.00032],
                [0.0074, -0.0070, 0.00058, 0.00034], [0.0108, -0.0074, 0.00042, 0.00032]
              ];
              var bushGeo = catalog.models.bush;
              var buTints = new Float32Array(targetBushes * 3);
              var buParams = new Float32Array(targetBushes * 4);
              var bushPalette = [
                [0.36, 0.68, 0.36],
                [0.44, 0.78, 0.40],
                [0.28, 0.56, 0.34]
              ];
              for (var bsi = 0; bsi < targetBushes; bsi++) {
                var bpCol = bushPalette[bsi % 3];
                buTints[bsi * 3] = bpCol[0]; buTints[bsi * 3 + 1] = bpCol[1]; buTints[bsi * 3 + 2] = bpCol[2];
                buParams[bsi * 4] = 0.55; buParams[bsi * 4 + 1] = 0.0; buParams[bsi * 4 + 2] = 0.0; buParams[bsi * 4 + 3] = 0.0;
              }
              bushGeo.setAttribute("aInstTint", new THREE.InstancedBufferAttribute(buTints, 3));
              bushGeo.setAttribute("aInstParams", new THREE.InstancedBufferAttribute(buParams, 4));
              geometries.push(bushGeo);

              var bushesMesh = new THREE.InstancedMesh(bushGeo, kaykitInstMat, targetBushes);
              bushesMesh.frustumCulled = false;
              bushesMesh.renderOrder = 2;
              for (var bsi2 = 0; bsi2 < targetBushes; bsi2++) {
                var zc = bushZones[bsi2 % bushZones.length];
                var slot = Math.floor(bsi2 / bushZones.length);
                var ang = slot * 2.39996 + (bsi2 % 7) * 0.45;
                var rad = 0.25 + ((bsi2 * 13 + slot * 7) % 10) * 0.08;
                var bdx = zc[0] + Math.cos(ang) * zc[2] * rad;
                var bdy = zc[1] + Math.sin(ang) * zc[3] * rad;
                var bm = mercatorCoord(pt(bdx, bdy));
                var bsc = 0.78 + ((bsi2 * 17) % 7) * 0.09;
                tmpPos.set(
                  (bm[0] - geomData.origin.x) / geomData.origin.meter,
                  0.0,
                  (bm[1] - geomData.origin.y) / geomData.origin.meter
                );
                tmpEuler.set(0, (bsi2 * 1.37) % (Math.PI * 2), 0);
                tmpQuat.setFromEuler(tmpEuler);
                tmpScl.set(bsc, bsc * (0.9 + (bsi2 % 3) * 0.12), bsc);
                tmpMat.compose(tmpPos, tmpQuat, tmpScl);
                bushesMesh.setMatrixAt(bsi2, tmpMat);
              }
              bushesMesh.instanceMatrix.needsUpdate = true;
              targetScene.add(bushesMesh);
              propCounts.bushes = targetBushes;
            }

            /* E. Instanced KayKit Hero Landmarks (building_A/C/E/G_withoutBase: 52 desktop / 32 mobile, visible at overview 12.6+) */
            var HERO_SPECS = [
              {
                key: "building_A",
                desktopMax: 16,
                mobileMax: 10,
                tint: [0.95, 0.88, 0.78],
                spots: [
                  [-0.0085, -0.0022, 0.0], [-0.0110, -0.0020, 1.57], [-0.0138, -0.0022, 0.0], [-0.0156, -0.0004, 1.57],
                  [-0.0086, 0.0032, 0.0],  [-0.0112, 0.0034, 3.14],  [-0.0136, 0.0032, 0.0],  [-0.0156, 0.0032, 1.57],
                  [-0.0046, 0.0062, 0.0],  [-0.0016, 0.0062, 1.57],  [0.0016, 0.0062, 0.0],   [0.0046, 0.0062, 3.14],
                  [-0.0134, -0.0058, 0.0], [-0.0074, -0.0058, 1.57], [0.0060, -0.0058, 0.0],  [0.0094, -0.0058, 1.57]
                ]
              },
              {
                key: "building_C",
                desktopMax: 14,
                mobileMax: 8,
                tint: [0.92, 0.84, 0.88],
                spots: [
                  [-0.0086, -0.0006, 0.0], [-0.0112, 0.0014, 1.57],  [-0.0142, 0.0014, 0.0],  [-0.0088, 0.0048, 3.14],
                  [-0.0112, 0.0052, 0.0],  [0.0088, -0.0014, 1.57],  [0.0114, -0.0014, 0.0],  [0.0140, -0.0014, 3.14],
                  [0.0164, -0.0012, 1.57], [0.0088, 0.0066, 0.0],    [0.0140, 0.0066, 1.57],  [0.0074, -0.0064, 0.0],
                  [0.0108, -0.0064, 1.57], [-0.0036, -0.0056, 0.0]
                ]
              },
              {
                key: "building_E",
                desktopMax: 12,
                mobileMax: 8,
                tint: [0.80, 0.88, 0.98],
                spots: [
                  [0.0090, 0.0010, 0.0],   [0.0112, 0.0010, 1.57],   [0.0142, 0.0010, 0.0],   [0.0164, 0.0012, 3.14],
                  [0.0090, 0.0030, 1.57],  [0.0164, 0.0030, 0.0],    [0.0090, 0.0050, 0.0],   [0.0114, 0.0050, 1.57],
                  [0.0162, 0.0050, 3.14],  [-0.0096, -0.0006, 0.0],  [-0.0128, -0.0006, 1.57], [0.0128, -0.0054, 0.0]
                ]
              },
              {
                key: "building_G",
                desktopMax: 10,
                mobileMax: 6,
                tint: [0.76, 0.86, 1.00],
                spots: [
                  [0.0112, 0.0030, 0.0],   [0.0152, 0.0030, 1.57],   [0.0112, 0.0064, 0.0],   [0.0154, 0.0064, 3.14],
                  [0.0128, -0.0006, 0.0],  [0.0154, -0.0006, 1.57],  [-0.0108, 0.0018, 0.0],  [-0.0086, 0.0016, 1.57],
                  [0.0088, -0.0052, 0.0],  [0.0144, -0.0052, 1.57]
                ]
              }
            ];

            HERO_SPECS.forEach(function (hs) {
              var bGeo = catalog.models[hs.key];
              if (!bGeo) return;
              var lim = isMobileGpu ? hs.mobileMax : hs.desktopMax;
              var spots = hs.spots.slice(0, lim);
              if (!spots.length) return;
              var hTints = new Float32Array(spots.length * 3);
              var hParams = new Float32Array(spots.length * 4);
              for (var si = 0; si < spots.length; si++) {
                var shade = 0.90 + (si % 3) * 0.07;
                hTints[si * 3] = hs.tint[0] * shade;
                hTints[si * 3 + 1] = hs.tint[1] * shade;
                hTints[si * 3 + 2] = hs.tint[2] * shade;
                hParams[si * 4] = 0.42;     /* tintStrength */
                hParams[si * 4 + 1] = 0.88; /* nightWindowBoost */
                hParams[si * 4 + 2] = 0.0;
                hParams[si * 4 + 3] = 0.0;
              }
              bGeo.setAttribute("aInstTint", new THREE.InstancedBufferAttribute(hTints, 3));
              bGeo.setAttribute("aInstParams", new THREE.InstancedBufferAttribute(hParams, 4));
              geometries.push(bGeo);

              var hMesh = new THREE.InstancedMesh(bGeo, kaykitInstMat, spots.length);
              hMesh.frustumCulled = false;
              hMesh.renderOrder = 1;
              for (var si2 = 0; si2 < spots.length; si2++) {
                var sp = spots[si2];
                var sm = mercatorCoord(pt(sp[0], sp[1]));
                var scY = 0.88 + (si2 % 4) * 0.10;
                tmpPos.set(
                  (sm[0] - geomData.origin.x) / geomData.origin.meter,
                  0.0,
                  (sm[1] - geomData.origin.y) / geomData.origin.meter
                );
                tmpEuler.set(0, sp[2], 0);
                tmpQuat.setFromEuler(tmpEuler);
                tmpScl.set(1.0, scY, 1.0);
                tmpMat.compose(tmpPos, tmpQuat, tmpScl);
                hMesh.setMatrixAt(si2, tmpMat);
              }
              hMesh.instanceMatrix.needsUpdate = true;
              targetScene.add(hMesh);
              propCounts.heroBuildings += spots.length;
            });

            state.kaykitReady = true;
            state.kaykitModelsCount = catalog.loadedCount;
            syncZmxReadyDataset();
            if (map && map.triggerRepaint) map.triggerRepaint();
          }

          return {
            counts: propCounts,
            mountKaykit: mountKaykitAssets,
            update: function (elapsedSec) {
              var i, a;
              for (i = 0; i < carAgents.length; i++) {
                a = carAgents[i];
                sampleCompiledPolyline(a.poly, a.phase + elapsedSec * a.speed, sampleOut);
                tmpPos.set(sampleOut.x, 0.05, sampleOut.z);
                tmpEuler.set(0, sampleOut.yaw, 0);
                tmpQuat.setFromEuler(tmpEuler);
                tmpScl.set(a.scale, a.scale, a.scale);
                tmpMat.compose(tmpPos, tmpQuat, tmpScl);
                carsMesh.setMatrixAt(i, tmpMat);
                carShadowsMesh.setMatrixAt(i, tmpMat);
                beamsMesh.setMatrixAt(i, tmpMat);
              }
              carsMesh.instanceMatrix.needsUpdate = true;
              carShadowsMesh.instanceMatrix.needsUpdate = true;
              beamsMesh.instanceMatrix.needsUpdate = true;

              for (i = 0; i < boatAgents.length; i++) {
                a = boatAgents[i];
                sampleCompiledPolyline(a.poly, a.phase + elapsedSec * a.speed, sampleOut);
                var bob = Math.sin(elapsedSec * 2.2 + a.bobPhase) * 0.05;
                tmpPos.set(sampleOut.x, 0.15, sampleOut.z);
                tmpEuler.set(bob, sampleOut.yaw, bob * 0.6);
                tmpQuat.setFromEuler(tmpEuler);
                tmpMat.compose(tmpPos, tmpQuat, tmpScl1);
                boatsMesh.setMatrixAt(i, tmpMat);
                wakesMesh.setMatrixAt(i, tmpMat);
              }
              boatsMesh.instanceMatrix.needsUpdate = true;
              wakesMesh.instanceMatrix.needsUpdate = true;

              for (i = 0; i < heliItems.length; i++) {
                var h = heliItems[i];
                var ang = h.cfg.phase + elapsedSec * h.cfg.speed;
                var hx = h.cx + Math.cos(ang) * h.cfg.rx;
                var hz = h.cz + Math.sin(ang) * h.cfg.rz;
                var vx = -Math.sin(ang) * h.cfg.rx * h.cfg.speed;
                var vz = Math.cos(ang) * h.cfg.rz * h.cfg.speed;
                tmpPos.set(hx, h.cfg.alt + Math.sin(elapsedSec * 1.4 + i) * 2.2, hz);
                tmpEuler.set(0.08, Math.atan2(vx, vz), h.cfg.speed > 0 ? -0.14 : 0.14);
                tmpQuat.setFromEuler(tmpEuler);
                tmpMat.compose(tmpPos, tmpQuat, tmpScl1);
                heliBodyMesh.setMatrixAt(i, tmpMat);

                /* Rotor local offset (0, 3.0, 0.2) + rapid spin */
                tmpPos2.set(0, 3.0, 0.2);
                tmpEuler.set(0, elapsedSec * 24.0, 0);
                tmpQuat2.setFromEuler(tmpEuler);
                tmpMat2.compose(tmpPos2, tmpQuat2, tmpScl1);
                tmpMat3.multiplyMatrices(tmpMat, tmpMat2);
                heliRotorMesh.setMatrixAt(i, tmpMat3);

                /* Searchlight local offset (0, 0.2, 2.5) + sweeping cone */
                tmpPos2.set(0, 0.2, 2.5);
                tmpEuler.set(0.42, 0, Math.sin(elapsedSec * 0.9 + i * 2.0) * 0.28);
                tmpQuat2.setFromEuler(tmpEuler);
                tmpMat2.compose(tmpPos2, tmpQuat2, tmpScl1);
                tmpMat3.multiplyMatrices(tmpMat, tmpMat2);
                heliBeamMesh.setMatrixAt(i, tmpMat3);
              }
              heliBodyMesh.instanceMatrix.needsUpdate = true;
              heliRotorMesh.instanceMatrix.needsUpdate = true;
              heliBeamMesh.instanceMatrix.needsUpdate = true;
            }
          };
        }

        function stopLivingRaf() {
          if (rafDriverId) {
            try { cancelAnimationFrame(rafDriverId); } catch (_) {}
            rafDriverId = 0;
          }
        }

        function startLivingRaf() {
          if (rafDriverId || layerDisposed || shaderFailed || contextLost) return;
          var minIntervalMs = isMobileGpu ? 33 : 16; /* Locked 30fps mobile / 60fps desktop */
          function step(nowMs) {
            if (layerDisposed || shaderFailed || contextLost) { rafDriverId = 0; return; }
            rafDriverId = requestAnimationFrame(step);
            if (document.hidden || state.hostPaused || state.reducedMotion) return;
            if (typeof map.getPitch === "function" && map.getPitch() <= 1) return;
            if (nowMs - lastRepaintMs >= minIntervalMs) {
              lastRepaintMs = nowMs;
              try { if (map && map.triggerRepaint) map.triggerRepaint(); } catch (_) {}
            }
          }
          rafDriverId = requestAnimationFrame(step);
        }

        function applyShaderPreset(phaseKey) {
          var sh = (TIME_PHASES[phaseKey] && TIME_PHASES[phaseKey].shader) || TIME_PHASES.day.shader;
          uPhase.value = sh.phaseId;
          uDaylight.value = sh.daylight;
          uNightGlow.value = sh.nightGlow;
          var sd = computeOuterSunDir(phaseKey);
          uSunDir.value.set(sd[0], sd[1], sd[2]);
          uSunTint.value.set(sh.sunTint[0], sh.sunTint[1], sh.sunTint[2]);
          uSkyTop.value.set(sh.skyTop[0], sh.skyTop[1], sh.skyTop[2]);
          uSkyHorizon.value.set(sh.skyHorizon[0], sh.skyHorizon[1], sh.skyHorizon[2]);
          uAmbient.value.set(sh.ambient[0], sh.ambient[1], sh.ambient[2]);
        }

        function cleanupThree() {
          if (layerDisposed) return;
          layerDisposed = true;
          stopLivingRaf();
          if (canvasEl) {
            if (onCtxLost) { try { canvasEl.removeEventListener("webglcontextlost", onCtxLost); } catch (_) {} }
            if (onCtxRestored) { try { canvasEl.removeEventListener("webglcontextrestored", onCtxRestored); } catch (_) {} }
            canvasEl = null;
          }
          livingFleet = null;
          state.outerArchReady = false;
          state.kaykitReady = false;
          geometries.forEach(function (g) { try { g.dispose(); } catch (_) {} });
          materials.forEach(function (m) { try { m.dispose(); } catch (_) {} });
          textures.forEach(function (t) { try { t.dispose(); } catch (_) {} });
          geometries.length = 0;
          materials.length = 0;
          textures.length = 0;
          if (renderer) {
            try { renderer.dispose(); } catch (_) {}
            renderer = null;
          }
        }

        var customLayer = {
          id: "zone-outer-architecture",
          type: "custom",
          renderingMode: "3d",
          onAdd: function (_map, gl) {
            try {
              scene = new THREE.Scene();
              camera = new THREE.Camera();

              if (geomData.walls.pos.length) {
                var wGeo = new THREE.BufferGeometry();
                wGeo.setAttribute("position", new THREE.Float32BufferAttribute(geomData.walls.pos, 3));
                wGeo.setAttribute("normal", new THREE.Float32BufferAttribute(geomData.walls.norm, 3));
                wGeo.setAttribute("aColor", new THREE.Float32BufferAttribute(geomData.walls.col, 3));
                wGeo.setAttribute("aWall", new THREE.Float32BufferAttribute(geomData.walls.uv, 4));
                wGeo.setAttribute("aMeta", new THREE.Float32BufferAttribute(geomData.walls.meta, 4));
                geometries.push(wGeo);
                var wMat = new THREE.ShaderMaterial({
                  vertexShader: wallVertShader,
                  fragmentShader: wallFragShader,
                  uniforms: {
                    uPhase: uPhase,
                    uDaylight: uDaylight,
                    uNightGlow: uNightGlow,
                    uSunDir: uSunDir,
                    uSunTint: uSunTint,
                    uSkyTop: uSkyTop,
                    uSkyHorizon: uSkyHorizon,
                    uAmbient: uAmbient,
                    uCamLocalPos: uCamLocalPos,
                    uZoom: uZoom
                  },
                  side: THREE.DoubleSide,
                  depthTest: true,
                  depthWrite: true
                });
                materials.push(wMat);
                var wMesh = new THREE.Mesh(wGeo, wMat);
                wMesh.frustumCulled = false;
                wMesh.renderOrder = 0;
                scene.add(wMesh);
              }

              if (geomData.solids.pos.length) {
                var sGeo = new THREE.BufferGeometry();
                sGeo.setAttribute("position", new THREE.Float32BufferAttribute(geomData.solids.pos, 3));
                sGeo.setAttribute("normal", new THREE.Float32BufferAttribute(geomData.solids.norm, 3));
                sGeo.setAttribute("aColor", new THREE.Float32BufferAttribute(geomData.solids.col, 3));
                sGeo.setAttribute("aKind", new THREE.Float32BufferAttribute(geomData.solids.meta, 1));
                geometries.push(sGeo);
                var sMat = new THREE.ShaderMaterial({
                  vertexShader: solidVertShader,
                  fragmentShader: solidFragShader,
                  uniforms: {
                    uDaylight: uDaylight,
                    uNightGlow: uNightGlow,
                    uSunDir: uSunDir,
                    uSunTint: uSunTint,
                    uSkyTop: uSkyTop,
                    uSkyHorizon: uSkyHorizon,
                    uAmbient: uAmbient,
                    uCamLocalPos: uCamLocalPos
                  },
                  side: THREE.DoubleSide,
                  depthTest: true,
                  depthWrite: true
                });
                materials.push(sMat);
                var sMesh = new THREE.Mesh(sGeo, sMat);
                sMesh.frustumCulled = false;
                sMesh.renderOrder = 1;
                scene.add(sMesh);
              }

              if (geomData.emissive.pos.length) {
                var eGeo = new THREE.BufferGeometry();
                eGeo.setAttribute("position", new THREE.Float32BufferAttribute(geomData.emissive.pos, 3));
                eGeo.setAttribute("aColor", new THREE.Float32BufferAttribute(geomData.emissive.col, 3));
                eGeo.setAttribute("aPulse", new THREE.Float32BufferAttribute(geomData.emissive.pulse, 2));
                geometries.push(eGeo);
                var eMat = new THREE.ShaderMaterial({
                  vertexShader: emVertShader,
                  fragmentShader: emFragShader,
                  uniforms: { uNightGlow: uNightGlow, uTime: uTime },
                  side: THREE.DoubleSide,
                  transparent: true,
                  depthTest: true,
                  depthWrite: false
                });
                materials.push(eMat);
                var eMesh = new THREE.Mesh(eGeo, eMat);
                eMesh.frustumCulled = false;
                eMesh.renderOrder = 2;
                scene.add(eMesh);
              }

              try {
                livingFleet = createLivingFleet3D(scene);
                if (livingFleet) livingFleet.update(0);
              } catch (fleetErr) {
                livingFleet = null;
                try { document.body.dataset.zmxFleetErr = String((fleetErr && fleetErr.message) || fleetErr); } catch (_) {}
              }

              canvasEl = map.getCanvas();
              renderer = new THREE.WebGLRenderer({ canvas: canvasEl, context: gl, antialias: !isMobileGpu });
              renderer.autoClear = false;
              renderer.debug.checkShaderErrors = true;
              renderer.debug.onShaderError = function () {
                shaderFailed = true;
                state.outerArchReady = false;
                syncOuterArchVisibility();
                syncZmxReadyDataset();
              };

              /* Handle WebGL context loss/restore cleanly (especially mobile tab resume) */
              onCtxLost = function (ev) {
                if (ev && ev.preventDefault) ev.preventDefault();
                contextLost = true;
                stopLivingRaf();
              };
              onCtxRestored = function () {
                contextLost = false;
                if (!layerDisposed && renderer && scene && camera) {
                  try {
                    renderer.resetState();
                    renderer.compile(scene, camera);
                    renderer.resetState();
                  } catch (_) {}
                  startLivingRaf();
                  if (map && map.triggerRepaint) map.triggerRepaint();
                }
              };
              if (canvasEl && canvasEl.addEventListener) {
                canvasEl.addEventListener("webglcontextlost", onCtxLost, false);
                canvasEl.addEventListener("webglcontextrestored", onCtxRestored, false);
              }

              renderer.resetState();
              renderer.compile(scene, camera);
              renderer.resetState();

              if (!shaderFailed) {
                state.outerArchReady = true;
                applyShaderPreset(state.activePhase || computeDesiredPhase());
                state.outerArchLayer = {
                  cleanup: cleanupThree,
                  getStats: function () {
                    return {
                      drawCalls: renderer && renderer.info && renderer.info.render ? renderer.info.render.calls : 0,
                      textures: renderer && renderer.info && renderer.info.memory ? renderer.info.memory.textures : 0,
                      counts: livingFleet ? livingFleet.counts : null
                    };
                  },
                  syncUniforms: function (_dayVal, phaseKey) {
                    applyShaderPreset(phaseKey || state.activePhase || computeDesiredPhase());
                  }
                };
                syncOuterArchVisibility();
                syncZmxReadyDataset();
                startLivingRaf();
                if (map.triggerRepaint) map.triggerRepaint();

                /* Async progressive upgrade: mount all 8 KayKit GLTF instanced meshes + single shared atlas */
                var isWebGL2 = !!(renderer && renderer.capabilities && renderer.capabilities.isWebGL2);
                loadKaykitCatalog(THREE, renderer, isMobileGpu).then(function (catalog) {
                  if (!catalog || layerDisposed || shaderFailed || !livingFleet) return;
                  try {
                    livingFleet.mountKaykit(catalog, isWebGL2);
                    syncOuterArchVisibility();
                    syncZmxReadyDataset();
                    if (map && map.triggerRepaint) map.triggerRepaint();
                  } catch (kErr) {
                    try { document.body.dataset.zmxKaykitErr = String((kErr && kErr.message) || kErr); } catch (_) {}
                  }
                });
              }
            } catch (err) {
              shaderFailed = true;
              state.outerArchReady = false;
              try { document.body.dataset.zmxArchErr = String((err && err.message) || err); } catch (_) {}
              syncOuterArchVisibility();
              syncZmxReadyDataset();
            }
          },
          render: function (_gl, input) {
            if (layerDisposed || shaderFailed || contextLost || !renderer || !scene || !camera) return;
            if (typeof map.getPitch === "function" && map.getPitch() <= 1) return;
            var proj = (input && input.defaultProjectionData && input.defaultProjectionData.mainMatrix) || input;
            if (!proj || proj.length !== 16) return;
            var curPhase = state.activePhase || computeDesiredPhase();
            applyShaderPreset(curPhase);
            if (typeof map.getZoom === "function") {
              uZoom.value = map.getZoom();
            }
            var zt = Math.max(0, Math.min(1, (uZoom.value - 13.2) / 3.0));
            zt = zt * zt * (3.0 - 2.0 * zt);
            uCarZoomScale.value = 1.95 * (1.0 - zt) + 1.0 * zt;
            updateCamLocalPos(map, geomData.origin, uCamLocalPos.value);

            var nowMs = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
            uTime.value = (nowMs - startMs) * 0.001;
            if (livingFleet && !state.reducedMotion) {
              livingFleet.update(uTime.value);
            }
            camera.projectionMatrix.fromArray(proj).multiply(localMat);
            try {
              renderer.resetState();
              renderer.render(scene, camera);
              if (typeof window !== "undefined") {
                window.__zoneMap3DStats = {
                  waterLayerReady: !!state.waterLayerReady,
                  kaykitReady: !!state.kaykitReady,
                  kaykitModelsCount: state.kaykitModelsCount,
                  threeDrawCalls: renderer.info.render.calls,
                  totalDrawCalls: renderer.info.render.calls + (state.waterLayerReady ? 1 : 0),
                  textures: renderer.info.memory.textures,
                  counts: livingFleet ? livingFleet.counts : null
                };
              }
            } catch (_) {
              shaderFailed = true;
              state.outerArchReady = false;
              syncOuterArchVisibility();
            } finally {
              try { renderer.resetState(); } catch (_) {}
            }
          },
          onRemove: function () {
            cleanupThree();
            syncOuterArchVisibility();
          }
        };

        try {
          var anchor = (beforeId && map.getLayer(beforeId)) ? beforeId : (map.getLayer("metro-living-glow") ? "metro-living-glow" : undefined);
          if (anchor) map.addLayer(customLayer, anchor);
          else map.addLayer(customLayer);
        } catch (err) {
          try { document.body.dataset.zmxArchErr = String((err && err.message) || err); } catch (_) {}
        }
      });
    }

    function installMetroLayers() {
      if (!isMapStyleReady()) return;

      Object.keys(EXTRA_ICONS).forEach(function (iconKey) {
        try {
          if (typeof ensurePoiImage === "function") ensurePoiImage(iconKey);
        } catch (_) {}
      });

      /* Keep secondary service & detail POIs tucked until zoomed into Central Core so overview stays clean,
         scale core POI coins proportionally at overview zoom, and hide raw Brooklyn street names */
      ["zone-poi-icon-service", "zone-poi-service-reservations", "zone-poi-icon-detail", "zone-poi-halo-detail", "zone-poi-hitbox-detail"].forEach(function (lid) {
        if (map.getLayer(lid)) {
          try { map.setLayerZoomRange(lid, 15.15, 20); } catch (_) {}
        }
      });
      if (map.getLayer("zone-poi-icon")) {
        try {
          map.setLayoutProperty("zone-poi-icon", "icon-size", ["interpolate", ["linear"], ["zoom"], 12.6, 0.36, 14.6, 0.54, 16.5, 0.78]);
          map.setLayoutProperty("zone-poi-icon", "icon-allow-overlap", false);
          map.setLayoutProperty("zone-poi-icon", "icon-padding", 2);
        } catch (_) {}
      }
      if (map.getLayer("district-road-labels")) {
        try { map.setLayoutProperty("district-road-labels", "visibility", "none"); } catch (_) {}
      }
      /* Clip native Streets v8 3D buildings strictly to the Central Core cutout so ZERO Brooklyn/Manhattan
         extrusions ever bleed into Zone City's Ocean, Grand Canal, Stadium, Speedway, Runways, or Islands! */
      if (map.getLayer("district-buildings-3d") && map.setFilter) {
        try {
          var coreCutoutPoly = {
            type: "Polygon",
            coordinates: [[
              pt(-0.00475, -0.00345), pt(0.00475, -0.00345),
              pt(0.00475, 0.00345), pt(-0.00475, 0.00345),
              pt(-0.00475, -0.00345)
            ]]
          };
          map.setFilter("district-buildings-3d", [
            "all",
            ["==", ["get", "extrude"], "true"],
            ["!=", ["get", "underground"], "true"],
            ["within", coreCutoutPoly]
          ]);
        } catch (_) {}
      }

      var base = buildMetroLandAndRoadsGeo();
      /* Place our opaque Ocean Mask + Sculpted Archipelago Islands ABOVE district-road-labels / district-roads /
         district-buildings so zero Brooklyn grids, East River water, or ferry lines ever bleed into our ocean or islands,
         while keeping Central Core's cutout hole 100% open to real Streets v8 roads, 120 blocks & 3D buildings! */
      var beforeOverlay = map.getLayer("district-buildings-3d")
        ? "district-buildings-3d"
        : (map.getLayer("zone-blocks-fill") ? "zone-blocks-fill" : undefined);
      var beforeCoins = map.getLayer("zone-poi-underglow") ? "zone-poi-underglow" : undefined;

      /* 1. Opaque Full-World Ocean Mask (cutout hole exposes ONLY Central Core Streets v8) */
      safeAddSource("metro-ocean-mask-src", { type: "geojson", data: base.oceanMask });
      safeAddLayer({
        id: "metro-ocean-mask",
        type: "fill",
        source: "metro-ocean-mask-src",
        paint: { "fill-color": "#051426", "fill-opacity": 1 }
      }, beforeOverlay);

      /* 1b. Mid-Depth Continental Shelf Bathymetry Band (replaces flat blue pool with coastal depth) */
      safeAddSource("metro-shelf-mid-src", { type: "geojson", data: base.shelfMid });
      safeAddLayer({
        id: "metro-shelf-mid",
        type: "fill",
        source: "metro-shelf-mid-src",
        paint: { "fill-color": "#29749e", "fill-opacity": 0.72 }
      }, beforeOverlay);

      /* 1c. Distant Atmospheric Atlantic Headlands & Barrier Islands along Horizon Edges */
      safeAddSource("metro-horizon-land-src", { type: "geojson", data: base.horizonLand });
      safeAddLayer({
        id: "metro-horizon-land",
        type: "fill",
        source: "metro-horizon-land-src",
        paint: { "fill-color": "#ddd4c2", "fill-opacity": 0.92 }
      }, beforeOverlay);
      safeAddLayer({
        id: "metro-horizon-rim",
        type: "line",
        source: "metro-horizon-land-src",
        paint: { "line-color": "#94a3b8", "line-width": 1.2, "line-opacity": 0.45 }
      }, beforeOverlay);

      /* 1d. Subtle Maritime Shipping Channel Lines */
      safeAddSource("metro-shipping-src", { type: "geojson", data: base.shippingLanes });
      safeAddLayer({
        id: "metro-shipping-lanes",
        type: "line",
        source: "metro-shipping-src",
        paint: { "line-color": "#7c93ab", "line-width": 1.1, "line-dasharray": [5, 7], "line-opacity": 0.28 }
      }, beforeOverlay);

      /* 2. Coastal Turquoise Shallows & Reefs hugging sculpted island coastlines */
      safeAddSource("metro-shallows-src", { type: "geojson", data: base.shallows });
      safeAddLayer({
        id: "metro-shallows",
        type: "fill",
        source: "metro-shallows-src",
        paint: { "fill-color": "#52c4cc", "fill-opacity": 0.34 }
      }, beforeOverlay);

      /* 3. Opaque Sculpted Archipelago Islands & Mainland Connectors + Subtle Sector Tint + Seawall Rim */
      safeAddSource("metro-land-src", { type: "geojson", data: base.land });
      safeAddLayer({
        id: "metro-land-sectors",
        type: "fill",
        source: "metro-land-src",
        paint: { "fill-color": "#0f1522", "fill-opacity": 1 }
      }, beforeOverlay);
      /* 2b. AAA Reflective Animated Ocean & Harbor Water Layer (1 draw call, masked cleanly by metro-land-sectors) */
      installAaaWaterLayer("metro-land-sectors");
      safeAddLayer({
        id: "metro-land-tint",
        type: "fill",
        source: "metro-land-src",
        paint: { "fill-color": ["get", "color"], "fill-opacity": 0.08 }
      }, beforeOverlay);
      safeAddLayer({
        id: "metro-coastline-glow",
        type: "line",
        source: "metro-land-src",
        layout: { "line-join": "round" },
        paint: {
          "line-color": ["coalesce", ["get", "color"], "#38bdf8"],
          "line-width": ["interpolate", ["linear"], ["zoom"], 12.4, 4.5, 16, 7.5],
          "line-blur": 3.5,
          "line-opacity": 0
        }
      }, beforeOverlay);
      safeAddLayer({
        id: "metro-coastline-rim",
        type: "line",
        source: "metro-land-src",
        layout: { "line-join": "round" },
        paint: { "line-color": "#334c66", "line-width": ["interpolate", ["linear"], ["zoom"], 12.4, 1.4, 16, 3.0], "line-opacity": 0.82 }
      }, beforeOverlay);

      /* 3b. Internal Sheltered Water Basins (Emerald Marina & Monument Roundabout Reflecting Pool) */
      safeAddSource("metro-water-src", { type: "geojson", data: base.water });
      safeAddLayer({
        id: "metro-bay-water",
        type: "fill",
        source: "metro-water-src",
        paint: { "fill-color": "#071a2d", "fill-opacity": 0.98 }
      }, beforeOverlay);

      /* 4. Warm Sandy Corniche Cove Beaches */
      safeAddSource("metro-beaches-src", { type: "geojson", data: base.beaches });
      safeAddLayer({
        id: "metro-beaches",
        type: "fill",
        source: "metro-beaches-src",
        paint: { "fill-color": "#ecd9ae", "fill-opacity": 0.96 }
      }, beforeOverlay);

      /* 5. Lush Green Urban Parks, Waterfront Promenades & Stadium Pitch */
      safeAddSource("metro-parks-src", { type: "geojson", data: base.parks });
      safeAddLayer({
        id: "metro-parks",
        type: "fill",
        source: "metro-parks-src",
        paint: {
          "fill-color": ["case", ["==", ["get", "kind"], "pitch"], "#46b859", "#74a55b"],
          "fill-opacity": 0.95
        }
      }, beforeOverlay);

      /* 6. Paved Dual Runways, Speedway Oval Asphalt Track, Concrete Piers & Breakwaters */
      safeAddSource("metro-runway-src", { type: "geojson", data: base.runway });
      safeAddLayer({
        id: "metro-runway",
        type: "fill",
        source: "metro-runway-src",
        paint: {
          "fill-color": ["case", ["==", ["get", "kind"], "pier"], "#dcd2be", "#2c3440"],
          "fill-outline-color": ["case", ["==", ["get", "kind"], "pier"], "#9d9079", "#475569"],
          "fill-opacity": 0.98
        }
      }, beforeOverlay);

      safeAddSource("metro-runway-line-src", { type: "geojson", data: base.runwayCenter });
      safeAddLayer({
        id: "metro-runway-marks",
        type: "line",
        source: "metro-runway-line-src",
        paint: { "line-color": "#f8fafc", "line-width": 1.9, "line-dasharray": [3, 3], "line-opacity": 0.94 }
      }, beforeOverlay);

      /* 7. Wide Dual-Carriageway Grand Boulevards, Curved Corniche Highway & Roundabout */
      safeAddSource("metro-roads-src", { type: "geojson", data: base.roads });
      safeAddLayer({
        id: "metro-arterials-casing",
        type: "line",
        source: "metro-roads-src",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": "#131926",
          "line-width": ["interpolate", ["linear"], ["zoom"], 12.4, ["case", ["==", ["get", "major"], 1], 4.8, 3.0], 16, ["case", ["==", ["get", "major"], 1], 11.5, 7.2]],
          "line-opacity": 0.94
        }
      }, beforeOverlay);
      safeAddLayer({
        id: "metro-arterials",
        type: "line",
        source: "metro-roads-src",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": "#2b384e",
          "line-width": ["interpolate", ["linear"], ["zoom"], 12.4, ["case", ["==", ["get", "major"], 1], 3.0, 1.8], 16, ["case", ["==", ["get", "major"], 1], 8.2, 4.8]],
          "line-opacity": 0.98
        }
      }, beforeOverlay);
      safeAddLayer({
        id: "metro-arterials-center",
        type: "line",
        source: "metro-roads-src",
        filter: ["==", ["get", "major"], 1],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": "#e0b354",
          "line-width": ["interpolate", ["linear"], ["zoom"], 12.5, 0.7, 16, 1.5],
          "line-dasharray": [4, 4],
          "line-opacity": 0.82
        }
      }, beforeOverlay);

      /* 8. 3D Layered Tree-Canopy Layer (Corniche, Parks, University & Villa Gardens) */
      safeAddSource("metro-trees-src", { type: "geojson", data: buildMetroTreesGeo() });
      safeAddLayer({
        id: "metro-trees-3d",
        type: "fill-extrusion",
        source: "metro-trees-src",
        paint: {
          "fill-extrusion-color": ["match", ["to-number", ["get", "tone"], 1], 0, "#3e7340", 1, "#558f4e", "#6ea85c"],
          "fill-extrusion-height": ["get", "height"],
          "fill-extrusion-base": ["get", "min_height"],
          "fill-extrusion-opacity": 0.94,
          "fill-extrusion-vertical-gradient": true
        }
      }, beforeCoins);

      /* 9. Sculpted Unique Architecture (Mapbox 2D fallback + Dedicated Three.js GLSL Custom WebGL Layer) */
      safeAddSource("metro-skyline-src", { type: "geojson", data: buildOuterSkylineGeo() });
      safeAddLayer({
        id: "metro-outer-skyline-3d",
        type: "fill-extrusion",
        source: "metro-skyline-src",
        paint: {
          "fill-extrusion-color": [
            "case",
            ["!=", ["coalesce", ["get", "accent"], ""], ""],
            ["get", "accent"],
            ["match", ["to-number", ["get", "tone"], 1], 0, "#1e2a3f", 1, "#293954", "#354a6b"]
          ],
          "fill-extrusion-height": ["get", "height"],
          "fill-extrusion-base": ["get", "min_height"],
          "fill-extrusion-opacity": 0.96,
          "fill-extrusion-vertical-gradient": true
        }
      }, beforeCoins);
      installOuterArchitectureLayer(beforeCoins);
      if (typeof ctx.onOuterBuildingsReady === "function") {
        try { ctx.onOuterBuildingsReady(); } catch (_) {}
      }

      /* 10. Living City Atmosphere: 2D flat fallback (hidden whenever pitched 3D instanced fleet is active) */
      var initPitched = typeof map.getPitch === "function" ? map.getPitch() > 1 : true;
      var initLivingVis = initPitched ? "none" : "visible";
      safeAddSource("metro-living-src", {
        type: "geojson",
        data: initPitched ? { type: "FeatureCollection", features: [] } : buildLivingGeo(state.livingTick)
      });
      safeAddLayer({
        id: "metro-living-glow",
        type: "circle",
        source: "metro-living-src",
        layout: { visibility: initLivingVis },
        paint: {
          "circle-pitch-alignment": "map",
          "circle-radius": ["get", "glowRadius"],
          "circle-color": ["get", "glowColor"],
          "circle-blur": 0.72,
          "circle-opacity": ["get", "glowOpacity"]
        }
      }, beforeCoins);
      safeAddLayer({
        id: "metro-living-dots",
        type: "circle",
        source: "metro-living-src",
        layout: { visibility: initLivingVis },
        paint: {
          "circle-pitch-alignment": "viewport",
          "circle-radius": ["get", "radius"],
          "circle-color": ["get", "color"],
          "circle-opacity": ["get", "opacity"]
        }
      }, beforeCoins);

      /* 11. Sector Locks & Metro POIs */
      safeAddSource("sector-locks-src", { type: "geojson", data: buildSectorLocksGeo() });
      safeAddLayer({
        id: "sector-lock-fill",
        type: "fill",
        source: "sector-locks-src",
        paint: { "fill-color": "#090d16", "fill-opacity": 0.11 }
      }, beforeCoins);
      safeAddLayer({
        id: "sector-lock-border",
        type: "line",
        source: "sector-locks-src",
        paint: { "line-color": "#94a3b8", "line-width": 1.1, "line-dasharray": [4, 3], "line-opacity": 0.30 }
      }, beforeCoins);

      safeAddSource("metro-pois-src", { type: "geojson", data: buildMetroPoiGeo() });
      safeAddLayer({
        id: "metro-poi-underglow",
        type: "circle",
        source: "metro-pois-src",
        paint: {
          "circle-pitch-alignment": "viewport",
          "circle-pitch-scale": "viewport",
          "circle-radius": ["interpolate", ["linear"], ["zoom"], 12.4, 13, 15.5, 19, 18, 25],
          "circle-color": ["case", ["boolean", ["get", "locked"], false], ["get", "color"], "#64748b"],
          "circle-blur": 0.85,
          "circle-opacity": 0
        }
      });
      safeAddLayer({
        id: "metro-poi-halo",
        type: "circle",
        source: "metro-pois-src",
        paint: {
          "circle-pitch-alignment": "viewport",
          "circle-pitch-scale": "viewport",
          "circle-radius": ["interpolate", ["linear"], ["zoom"], 12.4, 9, 15.5, 13, 18, 17],
          "circle-color": "rgba(8, 13, 23, 0.88)",
          "circle-stroke-color": ["get", "strokeColor"],
          "circle-stroke-width": ["case", ["boolean", ["get", "locked"], false], 1.2, 2.1],
          "circle-opacity": 0,
          "circle-stroke-opacity": 0
        }
      });
      safeAddLayer({
        id: "metro-poi-icon",
        type: "symbol",
        source: "metro-pois-src",
        minzoom: 14.2,
        layout: {
          "icon-image": ["get", "iconImage"],
          "icon-size": ["interpolate", ["linear"], ["zoom"], 14.2, 0.36, 15.8, 0.50, 17.5, 0.68],
          "icon-allow-overlap": false,
          "icon-ignore-placement": false,
          "icon-padding": 18,
          "icon-pitch-alignment": "viewport",
          "icon-rotation-alignment": "viewport",
          "symbol-z-elevate": true,
          "text-field": ["get", "label"],
          "text-size": ["interpolate", ["linear"], ["zoom"], 12.4, 10, 15.5, 11.5],
          "text-font": ["Open Sans Semibold", "Arial Unicode MS Bold"],
          "text-offset": [0, 1.85],
          "text-anchor": "top",
          "text-max-width": 11,
          "text-optional": true,
          "text-allow-overlap": false,
          "text-padding": 10
        },
        paint: {
          "icon-opacity": 1,
          "text-opacity": ["interpolate", ["linear"], ["zoom"], 14.05, 0, 14.55, 1],
          "text-color": "#f8fafc",
          "text-halo-color": "rgba(4, 8, 15, 0.96)",
          "text-halo-width": 1.8
        }
      });

      if (!state.metroInstalled && map.getLayer("metro-poi-icon")) {
        state.metroInstalled = true;
        map.on("click", "metro-poi-icon", handleMetroPoiClick);
        map.on("click", "metro-poi-halo", handleMetroPoiClick);
        map.on("click", "sector-lock-fill", function (ev) {
          var feat = ev && ev.features && ev.features[0];
          var secId = feat && feat.properties && feat.properties.id;
          var sec = SECTORS.find(function (s) { return s.id === secId; });
          if (sec) openSectorModal(sec);
        });
        var showPoiHover = function (ev) {
          map.getCanvas().style.cursor = "pointer";
          if (!hoverTipEl || !ev || !ev.features || !ev.features[0] || !ev.point) return;
          var lbl = ev.features[0].properties && ev.features[0].properties.label;
          if (!lbl) return;
          hoverTipEl.textContent = lbl;
          var host = hoverTipEl.parentElement;
          var maxW = host ? host.clientWidth : 800;
          var maxH = host ? host.clientHeight : 600;
          var clampedX = Math.max(90, Math.min(maxW - 90, Math.round(ev.point.x)));
          var clampedY = Math.max(52, Math.min(maxH - 48, Math.round(ev.point.y)));
          hoverTipEl.style.left = clampedX + "px";
          hoverTipEl.style.top = clampedY + "px";
          hoverTipEl.hidden = false;
        };
        var hidePoiHover = function () {
          map.getCanvas().style.cursor = "";
          if (hoverTipEl) hoverTipEl.hidden = true;
        };
        map.on("mousemove", "metro-poi-icon", showPoiHover);
        map.on("mouseleave", "metro-poi-icon", hidePoiHover);
        map.on("mousemove", "metro-poi-halo", showPoiHover);
        map.on("mouseleave", "metro-poi-halo", hidePoiHover);
      }

      widenMetroBounds();
      syncGateMarkers();
      applyAtmosphere(true);
      syncZmxReadyDataset();
    }

    function syncZmxReadyDataset() {
      try {
        var archStats = (state.outerArchLayer && typeof state.outerArchLayer.getStats === "function")
          ? state.outerArchLayer.getStats() : null;
        var readyPayload = {
          version: 187,
          ready: isMapStyleReady(),
          oceanMaskLayer: !!(map && map.getLayer && map.getLayer("metro-ocean-mask")),
          waterLayer: !!(map && map.getLayer && map.getLayer("zone-aaa-water")),
          waterLayerReady: !!state.waterLayerReady,
          metroIconLayer: !!(map && map.getLayer && map.getLayer("metro-poi-icon")),
          skylineLayer: !!(map && map.getLayer && map.getLayer("metro-outer-skyline-3d")),
          outerArchLayer: !!(map && map.getLayer && map.getLayer("zone-outer-architecture")),
          outerArchReady: !!state.outerArchReady,
          kaykitReady: !!state.kaykitReady,
          kaykitModelsCount: state.kaykitModelsCount || 0,
          drawCalls: archStats ? (archStats.drawCalls + (state.waterLayerReady ? 1 : 0)) : 0,
          textures: archStats ? archStats.textures : 0,
          treesLayer: !!(map && map.getLayer && map.getLayer("metro-trees-3d")),
          livingLayer: !!(map && map.getLayer && map.getLayer("metro-living-dots")),
          poiCount: METRO_POIS.length,
          outerFeatureCount: state.outerFeatureCount || (state.outerArchSource && state.outerArchSource.items ? state.outerArchSource.items.length : 0),
          phase: state.activePhase || computeDesiredPhase(),
          timeMode: state.timeMode,
          manualPhase: state.manualPhase,
          dark: !!state.dark
        };
        if (typeof window !== "undefined") {
          window.__zoneMapExpansionReady = readyPayload;
        }
        if (document.body && document.body.dataset) {
          document.body.dataset.zmxReady = JSON.stringify(readyPayload);
        }
      } catch (_) {}
    }

    function widenMetroBounds() {
      if (!map) return;
      try {
        map.setMinZoom(12.4);
        map.setMaxBounds([
          [CENTER[0] - 0.036, CENTER[1] - 0.025],
          [CENTER[0] + 0.036, CENTER[1] + 0.025]
        ]);
      } catch (_) {}
    }

    function frameArchipelago(animate) {
      if (!map) return;
      var container = map.getContainer && map.getContainer();
      if (!container || container.clientWidth < 120 || container.clientHeight < 120) return;
      widenMetroBounds();
      try {
        var mobile = container.clientWidth <= 760;
        var pose = {
          center: CENTER,
          zoom: mobile ? 13.05 : 13.45,
          pitch: 52,
          bearing: -22
        };
        if (animate) {
          pose.duration = 320;
          pose.essential = true;
          map.easeTo(pose);
        } else {
          map.jumpTo(pose);
        }
      } catch (_) {}
    }

    function ensureInitialMetroFraming(forceCheck) {
      if (!map || state.userTouchedCamera) return;
      var container = map.getContainer && map.getContainer();
      if (!container || container.clientWidth < 120 || container.clientHeight < 120) return;
      var mobile = container.clientWidth <= 760;
      var curZoom = typeof map.getZoom === "function" ? map.getZoom() : 16;
      var tooTight = curZoom > (mobile ? 13.8 : 14.2);
      if (state.didMetroFrame && !tooTight && !forceCheck) return;
      if (state.didMetroFrame && Date.now() > state.startupGuardUntil) return;
      if (!state.didMetroFrame) {
        state.didMetroFrame = true;
        state.startupGuardUntil = Date.now() + 2800;
      }
      frameArchipelago(false);
      setTimeout(function () {
        if (state.userTouchedCamera) return;
        var zNow = typeof map.getZoom === "function" ? map.getZoom() : 16;
        if (zNow > (mobile ? 13.8 : 14.2)) {
          frameArchipelago(false);
        }
      }, 120);
    }

    function syncGateMarkers() {
      state.gateMarkers.forEach(function (m) { try { m.remove(); } catch (_) {} });
      state.gateMarkers = [];
      return;
      if (!window.mapboxgl) return;
      var ar = state.lang === "ar";
      var shortSectorNames = {
        "sector-neon": { en: "West Riviera", ar: "النيون والريفييرا" },
        "sector-harbor": { en: "Port & Coliseum", ar: "الميناء والكولوسيوم" },
        "sector-citadel": { en: "Financial Island", ar: "الجزيرة المالية" },
        "sector-airport": { en: "Airport & Marina", ar: "المطار والمرسى" }
      };
      SECTORS.forEach(function (s) {
        if (s.minLevel <= 1) return;
        var unlocked = state.playerLevel >= s.minLevel;
        var el = document.createElement("button");
        el.type = "button";
        el.className = "zmx-gate-marker" + (unlocked ? " unlocked" : "");
        var shortPair = shortSectorNames[s.id] || s.name;
        var title = shortPair[ar ? "ar" : "en"];
        el.innerHTML = (unlocked ? ZMX_SVGS.unlock : ZMX_SVGS.lock) + '<span>' + (ar ? "م." : "LV.") + s.minLevel + " · " + title + '</span>';
        el.addEventListener("click", function (ev) {
          ev.stopPropagation();
          openSectorModal(s);
        });
        var marker = new window.mapboxgl.Marker({ element: el, anchor: "center" })
          .setLngLat(s.gatePos)
          .addTo(map);
        state.gateMarkers.push(marker);
      });
    }

    function handleMetroPoiClick(ev) {
      var feat = ev && ev.features && ev.features[0];
      if (!feat) return;
      var poiId = feat.properties && feat.properties.id;
      var poi = METRO_POIS.find(function (item) { return item.id === poiId; });
      if (!poi) return;
      if (ev.originalEvent) ev.originalEvent.stopPropagation();

      if (state.playerLevel < poi.minLevel) {
        var sec = SECTORS.find(function (s) { return s.id === poi.sector; }) || SECTORS[1];
        openSectorModal(sec, poi);
        return;
      }
      if (poi.screen === "__world_travel__") {
        openWorldCitiesModal();
        return;
      }
      if (poi.screen && window.parent && window.parent !== window) {
        window.parent.postMessage({ zoneGo: poi.screen, MARKER_CLICK: poi.id, v: 1 }, window.location.origin);
      }
    }

    function openSectorModal(sector, clickedPoi) {
      if (!modalBackdrop) return;
      var ar = state.lang === "ar";
      var unlocked = state.playerLevel >= sector.minLevel;
      var pct = Math.min(100, Math.round((state.playerLevel / Math.max(1, sector.minLevel)) * 100));
      var poiLine = clickedPoi
        ? '<p style="margin:0 0 8px;font-weight:800;color:#d97706">' +
          (ar ? "الموقع المحدد: " : "Target Venue: ") + clickedPoi.name[ar ? "ar" : "en"] + "</p>"
        : "";

      modalBackdrop.innerHTML =
        '<div class="zmx-modal" dir="' + (ar ? "rtl" : "ltr") + '">' +
          '<div class="zmx-modal-head">' +
            '<div>' +
              '<div style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;color:' + (unlocked ? "#10b981" : "#d97706") + '">' +
                (unlocked ? ZMX_SVGS.unlock + '<span>' + (ar ? "قطاع مفتوح للعمليات" : "Sector Clearance Active") + '</span>' : ZMX_SVGS.lock + '<span>' + (ar ? "قطاع مقفل بالمستوى" : "Restricted District") + '</span>') +
              '</div>' +
              '<h3 class="zmx-modal-title">' + sector.name[ar ? "ar" : "en"] + '</h3>' +
            '</div>' +
            '<button type="button" class="zmx-close" id="zmxModalClose">' + (ar ? "إغلاق" : "Close") + '</button>' +
          '</div>' +
          poiLine +
          '<p style="margin:0 0 12px;opacity:0.9">' + sector.desc[ar ? "ar" : "en"] + '</p>' +
          '<div style="padding:10px 12px;border-radius:6px;background:rgba(15,23,42,0.10);border:1px solid rgba(148,163,184,0.32);margin-bottom:12px">' +
            '<div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:6px">' +
              '<span>' + (ar ? "المستوى المطلوب: " : "Required Level: ") + "Lv." + sector.minLevel + '</span>' +
              '<span>' + (ar ? "مستواك الحالي: " : "Your Level: ") + "Lv." + state.playerLevel + '</span>' +
            '</div>' +
            '<div style="height:9px;border-radius:4px;background:rgba(0,0,0,0.22);overflow:hidden">' +
              '<div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#f59e0b,#39e7a3)"></div>' +
            '</div>' +
          '</div>' +
          '<div style="margin-bottom:14px">' +
            '<strong style="display:block;margin-bottom:6px;font-size:11.5px;text-transform:uppercase;letter-spacing:0.05em">' +
              (ar ? "المواقع والمزايا داخل هذا القطاع:" : "Locations & Rackets Inside This Sector:") +
            '</strong>' +
            '<ul style="margin:0;padding-inline-start:18px;display:grid;gap:4px">' +
              sector.unlocks[ar ? "ar" : "en"].map(function (u) { return "<li>" + u + "</li>"; }).join("") +
            '</ul>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="zmx-cta-sec" id="zmxReconBtn">' + ZMX_SVGS.recon + '<span>' + (ar ? "استطلاع ثلاثي الأبعاد" : "3D Recon Flyover") + '</span></button>' +
            (!unlocked
              ? '<button type="button" class="zmx-cta" data-go="crimes">' + ZMX_SVGS.bolt + '<span>' + (ar ? "اكسب خبرة من الجرائم" : "Earn XP in Crimes") + '</span></button>' +
                '<button type="button" class="zmx-cta-sec" data-go="missions">' + (ar ? "لوحة المهمات" : "Missions Board") + '</button>'
              : '<button type="button" class="zmx-cta" id="zmxExploreUnlocked">' + (ar ? "استكشف القطاع الآن" : "Explore Sector Now") + '</button>') +
          '</div>' +
        '</div>';

      modalBackdrop.hidden = false;
      modalBackdrop.querySelector("#zmxModalClose").onclick = function () { modalBackdrop.hidden = true; };
      modalBackdrop.querySelector("#zmxReconBtn").onclick = function () {
        modalBackdrop.hidden = true;
        widenMetroBounds();
        map.flyTo({ center: sector.anchor, zoom: 14.85, pitch: 54, bearing: -22, duration: 850, essential: true });
      };
      var expBtn = modalBackdrop.querySelector("#zmxExploreUnlocked");
      if (expBtn) {
        expBtn.onclick = function () {
          modalBackdrop.hidden = true;
          widenMetroBounds();
          map.flyTo({ center: sector.anchor, zoom: 15.1, pitch: 52, bearing: -22, duration: 700, essential: true });
        };
      }
      Array.from(modalBackdrop.querySelectorAll("[data-go]")).forEach(function (b) {
        b.onclick = function () {
          modalBackdrop.hidden = true;
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ zoneGo: b.getAttribute("data-go"), v: 1 }, window.location.origin);
          }
        };
      });
    }

    function openWorldCitiesModal() {
      if (!modalBackdrop) return;
      var ar = state.lang === "ar";
      var curCity = getActiveCity();

      var arcsSvg = WORLD_CITIES.filter(function (c) { return c.id !== curCity.id; }).map(function (c) {
        var unlocked = state.playerLevel >= c.minLevel;
        var midX = (curCity.mapX + c.mapX) / 2;
        var midY = Math.min(curCity.mapY, c.mapY) - 34;
        return '<path d="M' + curCity.mapX + ' ' + curCity.mapY + ' Q ' + midX + ' ' + midY + ' ' + c.mapX + ' ' + c.mapY + '" fill="none" stroke="' + (unlocked ? c.accent : "#64748b") + '" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.82"/>';
      }).join("");

      var nodesSvg = WORLD_CITIES.map(function (c) {
        var isHere = c.id === curCity.id;
        var unlocked = state.playerLevel >= c.minLevel;
        return (
          '<g transform="translate(' + c.mapX + ',' + c.mapY + ')">' +
            '<circle r="' + (isHere ? 7 : 5) + '" fill="' + (isHere ? "#39e7a3" : unlocked ? c.accent : "#475569") + '" stroke="#fff" stroke-width="1.4"/>' +
            '<text y="-10" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="800">' + c.code + '</text>' +
          '</g>'
        );
      }).join("");

      modalBackdrop.innerHTML =
        '<div class="zmx-modal" dir="' + (ar ? "rtl" : "ltr") + '">' +
          '<div class="zmx-modal-head">' +
            '<div>' +
              '<div style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;color:#38bdf8">' +
                ZMX_SVGS.plane + '<span>' + (ar ? "شبكة الطيران العالمية" : "Global Flight Network") + '</span>' +
              '</div>' +
              '<h3 class="zmx-modal-title">' +
                (ar ? "الرحلات العالمية · " : "World Flights · ") + curCity.name[ar ? "ar" : "en"] +
              '</h3>' +
            '</div>' +
            '<button type="button" class="zmx-close" id="zmxWorldClose">' + (ar ? "إغلاق" : "Close") + '</button>' +
          '</div>' +
          '<svg class="zmx-world-svg" viewBox="0 0 820 200" aria-label="World Flight Radar">' +
            '<g fill="rgba(148,163,184,0.16)" stroke="rgba(148,163,184,0.28)" stroke-width="0.8">' +
              '<path d="M95 52 L285 46 L310 112 L245 178 L185 170 L135 118 Z"/>' +
              '<path d="M368 48 L565 42 L748 64 L760 142 L635 162 L510 146 L440 168 L378 135 Z"/>' +
            '</g>' +
            arcsSvg +
            nodesSvg +
          '</svg>' +
          '<div id="zmxTransitStatus" hidden style="padding:10px 12px;margin-bottom:10px;border-radius:6px;background:rgba(56,189,248,0.16);border:1px solid #38bdf8;font-weight:800;text-align:center"></div>' +
          '<div class="zmx-city-grid">' +
            WORLD_CITIES.map(function (c) {
              var isHere = c.id === curCity.id;
              var unlocked = state.playerLevel >= c.minLevel;
              var cDate = getCityDate(c);
              var cPhase = TIME_PHASES[phaseFromHour(cDate.getHours())] || TIME_PHASES.day;
              return (
                '<div class="zmx-city-card' + (isHere ? " active" : "") + (!unlocked ? " locked" : "") + '">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center">' +
                    '<strong style="font-size:13.5px">' + c.name[ar ? "ar" : "en"] + " (" + c.code + ')</strong>' +
                    '<span style="display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:800;color:' + (unlocked ? "#059669" : "#d97706") + '">' +
                      (unlocked ? cPhase.icon + '<span>' + formatClock(cDate).slice(0, 5) + '</span>' : ZMX_SVGS.lock + '<span>Lv.' + c.minLevel + '</span>') +
                    '</span>' +
                  '</div>' +
                  '<div style="font-size:11px;opacity:0.84">' + c.region[ar ? "ar" : "en"] + '</div>' +
                  '<div style="font-size:10.5px;color:#b4781e;font-weight:800">' + c.perk[ar ? "ar" : "en"] + '</div>' +
                  '<div style="margin-top:auto;padding-top:6px;display:flex;gap:6px;align-items:center;justify-content:space-between">' +
                    (isHere
                      ? '<button type="button" class="zmx-cta" data-contract="' + c.id + '" style="width:100%">' +
                          (ar ? "تنفيذ عملية محلية (+$" : "Run Regional Op (+$") + c.contract.cash.toLocaleString("en-US") + ")" +
                        '</button>'
                      : !unlocked
                        ? '<span style="font-size:10.5px;font-weight:800;color:#d97706">' + (ar ? "يتطلب المستوى " : "Requires Level ") + c.minLevel + '</span>'
                        : '<span style="font-size:11px;font-weight:800">' + (c.fare ? "$" + c.fare.toLocaleString("en-US") : (ar ? "مجاناً" : "Free")) + '</span>' +
                          '<button type="button" class="zmx-cta-sec" data-fly="' + c.id + '">' + ZMX_SVGS.plane + '<span>' + (ar ? "سافر الآن" : "Fly Now") + '</span></button>') +
                  '</div>' +
                '</div>'
              );
            }).join("") +
          '</div>' +
        '</div>';

      modalBackdrop.hidden = false;
      modalBackdrop.querySelector("#zmxWorldClose").onclick = function () {
        if (!state.transitBusy) modalBackdrop.hidden = true;
      };

      Array.from(modalBackdrop.querySelectorAll("[data-fly]")).forEach(function (btn) {
        btn.onclick = function () {
          var targetId = btn.getAttribute("data-fly");
          triggerCityFlight(targetId);
        };
      });

      Array.from(modalBackdrop.querySelectorAll("[data-contract]")).forEach(function (btn) {
        btn.onclick = function () {
          var c = getActiveCity();
          state.playerCash += c.contract.cash;
          state.playerXp += c.contract.xp;
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({
              type: "ZONE_WORLD_TRAVEL",
              action: "contract",
              cityId: c.id,
              cityName: c.name[state.lang === "ar" ? "ar" : "en"],
              cashDelta: c.contract.cash,
              xpDelta: c.contract.xp,
              contractLabel: c.contract[state.lang === "ar" ? "ar" : "en"]
            }, window.location.origin);
          }
          var banner = modalBackdrop.querySelector("#zmxTransitStatus");
          if (banner) {
            banner.hidden = false;
            banner.innerHTML = ZMX_SVGS.check + " <span>" +
              (state.lang === "ar" ? "تمت العملية بنجاح: +$" : "Syndicate Op Complete: +$") +
              c.contract.cash.toLocaleString("en-US") + " & +" + c.contract.xp + " XP!</span>";
          }
        };
      });
    }

    function triggerCityFlight(targetId) {
      if (state.transitBusy) return;
      var dest = WORLD_CITIES.find(function (c) { return c.id === targetId; });
      if (!dest || state.playerLevel < dest.minLevel) return;
      var ar = state.lang === "ar";
      var statusEl = modalBackdrop && modalBackdrop.querySelector("#zmxTransitStatus");
      if (state.playerCash < dest.fare) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.innerHTML = ZMX_SVGS.alert + " <span>" +
            (ar ? "رصيدك النقدي غير كافٍ لتذكرة الطيران." : "Insufficient cash for charter flight fare.") + "</span>";
        }
        return;
      }

      state.transitBusy = true;
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.innerHTML = ZMX_SVGS.plane + " <span>" +
          (ar ? "الطائرة الخاصة في الجو نحو " : "Syndicate Jet in transit to ") + dest.name[ar ? "ar" : "en"] + " (" + dest.code + ")...</span>";
      }

      setTimeout(function () {
        state.transitBusy = false;
        state.activeCityId = dest.id;
        state.playerCash = Math.max(0, state.playerCash - dest.fare);
        try { localStorage.setItem("zone_world_city", dest.id); } catch (_) {}

        if (window.parent && window.parent !== window) {
          window.parent.postMessage({
            type: "ZONE_WORLD_TRAVEL",
            action: "fly",
            cityId: dest.id,
            cityCode: dest.code,
            cityName: dest.name[ar ? "ar" : "en"],
            fare: dest.fare,
            xpDelta: 35
          }, window.location.origin);
        }

        applyAtmosphere(true);
        renderChronoHud();
        openWorldCitiesModal();
      }, 1050);
    }

    function applyAtmosphere(force) {
      var phaseKey = computeDesiredPhase();
      var cfg = TIME_PHASES[phaseKey] || TIME_PHASES.day;

      document.body.dataset.timePhase = phaseKey;
      document.body.dataset.zmxLight = cfg.isLightUi ? "1" : "0";

      if (!isMapStyleReady()) return;
      if (!force && phaseKey === state.activePhase) return;
      state.activePhase = phaseKey;

      try { map.setFog(cfg.fog); } catch (_) {}
      try {
        if (map.setLights) {
          map.setLights([
            { id: "zone-ambient", type: "ambient", properties: { color: cfg.ambient.color, intensity: cfg.ambient.intensity } },
            { id: "zone-sun", type: "directional", properties: { color: cfg.sun.color, intensity: cfg.sun.intensity, direction: cfg.sun.direction, "cast-shadows": false } }
          ]);
        } else if (map.setLight) {
          map.setLight({ anchor: "viewport", color: cfg.sun.color, intensity: cfg.sun.intensity, position: [1.3, cfg.sun.direction[0], cfg.sun.direction[1]] });
        }
      } catch (_) {}

      var setPaint = function (layerId, prop, val) {
        if (map.getLayer(layerId)) {
          try { map.setPaintProperty(layerId, prop, val); } catch (_) {}
        }
      };

      setPaint("background", "background-color", cfg.land);
      setPaint("district-land", "fill-color", ["match", ["get", "class"], "park", cfg.park, "pitch", cfg.pitch, "industrial", cfg.landInd, cfg.land]);
      setPaint("district-land", "fill-opacity", 0.92);
      setPaint("district-water", "fill-color", cfg.water);
      setPaint("metro-ocean-mask", "fill-color", cfg.water);
      setPaint("metro-shelf-mid", "fill-color", cfg.shelfMid || cfg.shallows);
      setPaint("metro-shelf-mid", "fill-opacity", cfg.isLightUi ? 0.68 : 0.72);
      setPaint("metro-horizon-land", "fill-color", cfg.isLightUi ? "#88b2be" : (cfg.horizonLand || cfg.land));
      setPaint("metro-horizon-land", "fill-opacity", cfg.isLightUi ? 0.36 : 0.55);
      setPaint("metro-horizon-rim", "line-color", cfg.isLightUi ? "#6d96a6" : "#1f3a54");
      setPaint("metro-horizon-rim", "line-opacity", cfg.isLightUi ? 0.25 : 0.36);
      setPaint("metro-shipping-lanes", "line-color", cfg.isLightUi ? "#bae6fd" : "#64748b");
      setPaint("metro-shipping-lanes", "line-opacity", cfg.isLightUi ? 0.34 : 0.24);
      var isNocturnalRim = phaseKey === "dusk" || phaseKey === "night";
      setPaint("metro-land-sectors", "fill-color", cfg.land);
      setPaint("metro-land-tint", "fill-opacity", cfg.isLightUi ? 0.06 : 0.10);
      setPaint("metro-coastline-glow", "line-color", ["coalesce", ["get", "color"], "#38bdf8"]);
      setPaint("metro-coastline-glow", "line-opacity", isNocturnalRim ? (phaseKey === "night" ? 0.34 : 0.24) : 0.0);
      setPaint("metro-coastline-rim", "line-color", isNocturnalRim ? ["coalesce", ["get", "color"], "#38bdf8"] : "#8a7a60");
      setPaint("metro-coastline-rim", "line-opacity", isNocturnalRim ? (phaseKey === "night" ? 0.80 : 0.70) : 0.76);
      setPaint("metro-bay-water", "fill-color", cfg.water);
      setPaint("metro-shallows", "fill-color", cfg.shallows);
      setPaint("metro-shallows", "fill-opacity", cfg.isLightUi ? 0.36 : 0.28);
      setPaint("metro-beaches", "fill-color", cfg.beach);
      setPaint("metro-parks", "fill-color", [
        "match", ["get", "kind"],
        "pitch", cfg.pitch,
        "pitch-stripe", cfg.pitchStripe || cfg.pitch,
        cfg.park
      ]);
      setPaint("district-waterway", "line-color", cfg.water);

      setPaint("metro-runway", "fill-color", ["case", ["==", ["get", "kind"], "pier"], cfg.pier, cfg.asphalt]);
      setPaint("metro-runway", "fill-outline-color", ["case", ["==", ["get", "kind"], "pier"], cfg.roadCase, cfg.isLightUi ? "#64748b" : "#64748b"]);

      setPaint("district-road-casing", "line-color", cfg.roadCase);
      setPaint("district-roads", "line-color", ["match", ["get", "class"], ["motorway", "trunk"], cfg.roadMain, ["primary", "secondary"], cfg.road, cfg.road]);
      setPaint("metro-arterials-casing", "line-color", cfg.roadCase);
      setPaint("metro-arterials", "line-color", cfg.roadMain);
      setPaint("metro-arterials-center", "line-color", cfg.roadCenter);

      setPaint("metro-trees-3d", "fill-extrusion-color", ["match", ["to-number", ["get", "tone"], 1], 0, cfg.tree[0], 1, cfg.tree[1], cfg.tree[2]]);

      setPaint("district-buildings", "fill-color", cfg.bldg[0]);
      setPaint("district-buildings", "fill-outline-color", cfg.roadCase);

      var hExpr = ["max", 0, ["to-number", ["get", "height"], 0]];
      var heightGrad = cfg.isLightUi
        ? ["interpolate", ["linear"], hExpr, 0, "#dcd0ba", 24, "#ece3d2", 58, "#d4b596", 88, "#a6c1d1"]
        : ["interpolate", ["linear"], hExpr, 0, cfg.bldg[0], 24, cfg.bldg[1], 75, cfg.bldg[2]];
      setPaint("district-buildings-3d", "fill-extrusion-color", heightGrad);
      setPaint("district-complete-volumes", "fill-extrusion-color", heightGrad);
      if (map.getLayer("district-buildings-3d") && map.setLayoutProperty) {
        try { map.setLayoutProperty("district-buildings-3d", "visibility", "visible"); } catch (_) {}
      }

      setPaint("district-skyline-3d", "fill-extrusion-color", cfg.isLightUi
        ? [
            "match", ["to-string", ["get", "tone"]],
            "#16212f", "#dcd1bd",
            "#1e2c3e", "#e8dfd0",
            "#273950", "#b6cad7",
            "#3b526e", "#9eb8c9",
            "#a58d5e", "#d6b56d",
            "#122420", "#cad8ce",
            "#1a332d", "#dbe6de",
            "#24453d", "#8db5a4",
            "#346358", "#6f9f8d",
            "#4ea884", "#55b58d",
            "#122232", "#c8d6e2",
            "#193148", "#d7e3ec",
            "#224463", "#8cb0cc",
            "#32608a", "#719bc0",
            "#5594c9", "#5c9ed6",
            "#241d14", "#dfd0b8",
            "#342a1d", "#ece0cc",
            "#473927", "#d9b98c",
            "#634f36", "#c8a36c",
            "#c29d52", "#d9b15c",
            "#25151e", "#dfcbc8",
            "#351e2b", "#ecdcd8",
            "#49293b", "#d6a498",
            "#663952", "#c48a7e",
            "#b0547c", "#cc7488",
            "#e7decb"
          ]
        : [
            "match", ["to-string", ["get", "tone"]],
            "#162234", cfg.bldg[0],
            "#1c2b42", cfg.bldg[1],
            ["coalesce", ["get", "tone"], cfg.bldg[1]]
          ]
      );
      setPaint("metro-outer-skyline-3d", "fill-extrusion-color", [
        "case",
        ["!=", ["coalesce", ["get", "accent"], ""], ""],
        ["get", "accent"],
        ["match", ["to-number", ["get", "tone"], 1], 0, cfg.bldg[0], 1, cfg.bldg[1], cfg.bldg[2]]
      ]);

      setPaint("sector-lock-fill", "fill-color", cfg.lockFill);
      setPaint("sector-lock-fill", "fill-opacity", cfg.lockOpacity);
      setPaint("sector-lock-border", "line-color", isNocturnalRim ? ["coalesce", ["get", "color"], "#eab308"] : "#475569");
      setPaint("sector-lock-border", "line-opacity", isNocturnalRim ? (phaseKey === "night" ? 0.48 : 0.38) : 0.30);

      /* Keep 2D living dots empty when pitched 3D instanced fleet is active; populate only for flat 2D fallback */
      try {
        var livingSrc = map.getSource("metro-living-src");
        var isPitched3d = (typeof map.getPitch === "function" ? map.getPitch() > 1 : true);
        if (livingSrc) {
          livingSrc.setData(isPitched3d ? { type: "FeatureCollection", features: [] } : buildLivingGeo(state.livingTick));
        }
      } catch (_) {}

      /* Keep Three.js architectural window/roof custom layers VISIBLE across all 4 phases,
         syncing full 4-phase lighting + broadcasting `zone-phase-change` to Central Core & basemap! */
      var shCfg = cfg.shader || TIME_PHASES.day.shader;
      var daylightFactor = shCfg.daylight;
      var nightGlowFactor = shCfg.nightGlow;
      var phaseDetail = {
        phase: phaseKey,
        mode: state.manualPhase ? "manual" : "auto",
        isDark: phaseKey === "night" || phaseKey === "dusk",
        isLightUi: !!cfg.isLightUi,
        daylight: daylightFactor,
        nightGlow: nightGlowFactor
      };
      if (typeof window !== "undefined") {
        window.__zoneMapAtmosphere = phaseDetail;
        try {
          window.dispatchEvent(new CustomEvent("zone-phase-change", { detail: phaseDetail }));
        } catch (_) {}
      }
      if (state.outerArchLayer && typeof state.outerArchLayer.syncUniforms === "function") {
        try { state.outerArchLayer.syncUniforms(daylightFactor, phaseKey); } catch (_) {}
      }
      try {
        var allLayers = (map.getStyle && map.getStyle() && map.getStyle().layers) || [];
        allLayers.forEach(function (ly) {
          if (ly && ly.type === "custom" && map.setLayoutProperty) {
            try { map.setLayoutProperty(ly.id, "visibility", "visible"); } catch (_) {}
          }
        });
        syncOuterArchVisibility();
        if (map.triggerRepaint) map.triggerRepaint();
      } catch (_) {}

      var textCol = cfg.isLightUi ? "#1e1b18" : "#f8fafc";
      var haloCol = cfg.isLightUi ? "rgba(252,248,238,0.98)" : "rgba(4,8,15,0.98)";
      ["zone-poi-icon", "zone-poi-label", "zone-poi-icon-service", "zone-poi-icon-detail", "zone-poi-label-detail", "metro-poi-icon", "district-road-labels"].forEach(function (lid) {
        setPaint(lid, "text-color", textCol);
        setPaint(lid, "text-halo-color", haloCol);
        setPaint(lid, "text-halo-width", 2.2);
      });
      setPaint("zone-poi-icon", "text-opacity", ["interpolate", ["linear"], ["zoom"], 14.15, 0, 14.65, 1]);
      sync2DPinStyle(cfg.isLightUi);
      syncZmxReadyDataset();
    }

    function onMapReadyPass() {
      state.styleReadyLatch = true;
      installMetroLayers();
      widenMetroBounds();
      ensureInitialMetroFraming(true);
      applyAtmosphere(true);
    }

    function onRender(data) {
      if (!data) return;
      state.lastData = data;
      if (data.lang) state.lang = data.lang === "ar" ? "ar" : "en";
      var nextDark = data.dark !== false;
      if (state.lastThemeDark !== nextDark) {
        state.lastThemeDark = nextDark;
        state.dark = nextDark;
      }
      if (Number.isFinite(Number(data.playerLevel)) && Number(data.playerLevel) >= 1) {
        state.playerLevel = Math.floor(Number(data.playerLevel));
      }
      if (Number.isFinite(Number(data.playerXp))) state.playerXp = Number(data.playerXp);
      if (Number.isFinite(Number(data.playerCash))) state.playerCash = Number(data.playerCash);
      if (typeof data.currentCityId === "string" && WORLD_CITIES.some(function (c) { return c.id === data.currentCityId; })) {
        state.activeCityId = data.currentCityId;
      }

      installMetroLayers();
      widenMetroBounds();
      ensureInitialMetroFraming(true);

      try {
        var lockSrc = map.getSource("sector-locks-src");
        if (lockSrc) lockSrc.setData(buildSectorLocksGeo());
        var poiSrc = map.getSource("metro-pois-src");
        if (poiSrc) poiSrc.setData(buildMetroPoiGeo());
      } catch (_) {}

      syncGateMarkers();
      /* Respect locked manualPhase: never overwrite user's Day/Afternoon/Dusk/Night click */
      applyAtmosphere(!state.manualPhase);
      renderChronoHud();
    }

    var markUserCameraTouch = function (ev) {
      if (ev && ev.isTrusted) {
        state.userTouchedCamera = true;
      }
    };
    document.addEventListener("pointerdown", markUserCameraTouch, { capture: true, passive: true });
    document.addEventListener("wheel", markUserCameraTouch, { capture: true, passive: true });
    document.addEventListener("keydown", markUserCameraTouch, true);

    injectStyles();
    buildChronoHud();
    /* Pre-seed sculpted outer architectural polygons immediately for Three.js WebGL layer */
    try { buildOuterSkylineGeo(); } catch (_) {}
    syncZmxReadyDataset();
    if (isMapStyleReady()) onMapReadyPass();
    map.on("style.load", onMapReadyPass);
    map.on("load", onMapReadyPass);
    map.on("moveend", function () {
      if (!state.userTouchedCamera && Date.now() <= state.startupGuardUntil) {
        ensureInitialMetroFraming(false);
      }
    });
    var handlePitchChange = function () {
      syncOuterArchVisibility();
      sync2DPinStyle();
      try {
        var livingSrc = map.getSource("metro-living-src");
        if (livingSrc) {
          var isFlat = typeof map.getPitch === "function" && map.getPitch() <= 1;
          livingSrc.setData(isFlat ? buildLivingGeo(state.livingTick) : { type: "FeatureCollection", features: [] });
        }
      } catch (_) {}
      setTimeout(function () {
        syncOuterArchVisibility();
        sync2DPinStyle();
      }, 45);
    };
    map.on("pitch", handlePitchChange);
    map.on("pitchend", handlePitchChange);
    map.on("idle", function () {
      if (!map.getLayer("metro-poi-icon") || !map.getLayer("metro-outer-skyline-3d")) {
        installMetroLayers();
      } else {
        if (!map.getLayer("zone-aaa-water")) {
          installAaaWaterLayer("metro-land-sectors");
        }
        if (!map.getLayer("zone-outer-architecture") && !state.outerArchLoading) {
          installOuterArchitectureLayer(map.getLayer("zone-poi-underglow") ? "zone-poi-underglow" : undefined);
        }
      }
      widenMetroBounds();
      ensureInitialMetroFraming(false);
      applyAtmosphere(false);
      syncOuterArchVisibility();
      sync2DPinStyle();
    });
    map.on("resize", function () {
      setTimeout(widenMetroBounds, 30);
    });

    window.addEventListener("message", function (ev) {
      if (ev.origin !== window.location.origin || !ev.data || typeof ev.data !== "object") return;
      if (ev.data.type === "ZONE_RENDER_PAUSE" || ev.data.zonePauseRender !== undefined) {
        state.hostPaused = Boolean(ev.data.zonePauseRender);
        if (!state.hostPaused) {
          tickClock();
          tickLivingCity();
        }
        return;
      }
      if (ev.data.type === "ZONE_THEME_SYNC") {
        var nextThemeDark = typeof ev.data.theme === "string"
          ? ev.data.theme.toLowerCase() !== "light"
          : (ev.data.dark !== false);
        state.dark = nextThemeDark;
        state.lastThemeDark = nextThemeDark;
        /* Strict manualPhase lock: only sync atmosphere when in Auto mode; never hijack manual Day/Afternoon/Dusk/Night picks! */
        if (!state.manualPhase) {
          state.timeMode = "auto";
          applyAtmosphere(true);
          renderChronoHud();
        }
        return;
      }
      if (ev.data.type === "ZONE_OPEN_WORLD_CITIES") {
        openWorldCitiesModal();
      } else if (ev.data.type === "ZONE_SYNC_WORLD_CITY" && ev.data.cityId) {
        state.activeCityId = ev.data.cityId;
        try { localStorage.setItem("zone_world_city", ev.data.cityId); } catch (_) {}
        applyAtmosphere(true);
        renderChronoHud();
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && !state.hostPaused) {
        tickClock();
        tickLivingCity();
      }
    });

    window.addEventListener("pagehide", function () {
      if (state.clockTimer) { clearInterval(state.clockTimer); state.clockTimer = null; }
      if (state.livingTimer) { clearInterval(state.livingTimer); state.livingTimer = null; }
      if (state.waterLayer && typeof state.waterLayer.cleanup === "function") {
        try { state.waterLayer.cleanup(); } catch (_) {}
        state.waterLayer = null;
      }
      if (state.outerArchLayer && typeof state.outerArchLayer.cleanup === "function") {
        try { state.outerArchLayer.cleanup(); } catch (_) {}
        state.outerArchLayer = null;
      }
    });

    state.clockTimer = setInterval(tickClock, 15000);
    /* v184 Perf Fix: NEVER run 85ms GeoJSON setData() loop (melted mobile GPU & Web Worker).
       Render living city layer once cleanly on boot/theme change for locked 60fps pan/zoom. */
    state.livingTimer = null;

    return {
      onRender: onRender,
      openWorldCitiesModal: openWorldCitiesModal,
      applyAtmosphere: applyAtmosphere,
      widenBounds: widenMetroBounds
    };
  }

  var expansionApi = {
    version: "144.0",
    WORLD_CITIES: WORLD_CITIES,
    EXTRA_ICONS: EXTRA_ICONS,
    init: function (ctx) {
      if (typeof WebGLRenderingContext === "undefined") return null;
      if (!root.__zoneMapExpansionInstance) {
        root.__zoneMapExpansionInstance = createExpansionController(ctx);
      }
      return root.__zoneMapExpansionInstance;
    },
    onRender: function (data) {
      if (root.__zoneMapExpansionInstance) {
        root.__zoneMapExpansionInstance.onRender(data);
      }
    }
  };
  root.__zoneMapExpansionVersion = 144;
  try {
    Object.defineProperty(root, "ZoneMapExpansion", {
      value: expansionApi,
      writable: false,
      configurable: false,
      enumerable: true
    });
  } catch (_) {
    root.ZoneMapExpansion = expansionApi;
  }
})(typeof window !== "undefined" ? window : globalThis);
