/* ==========================================================================
 * ZONE - STREET WIRE & BLACK MARKET NOTES
 * Exclusive Ownership: assets/ui/zone-batch-liveops.js
 * Global Public Handle: window.ZoneBatchLiveOps
 *
 * Grounded bilingual (EN + AR RTL) underworld street notes:
 *   1. Black Market Note on 3D Inspector Modal & Items Inspector (1 sentence).
 *   2. Street Wire on Newspaper (1-line tip) & City (collapsed disclosure).
 *   3. Fixer Wire on Missions (collapsed disclosure).
 *
 * Layout & Safety Invariants:
 *   - 0px impact on Home #zig-home-arcade (never mounts on Home).
 *   - 0px horizontal overflow at 390px mobile in both LTR and RTL.
 *   - 100% <x-dc> Fiber-safe: append-only mounts, HTML memoized.
 * ========================================================================== */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.ZoneBatchLiveOps && window.ZoneBatchLiveOps.__booted) return;

  var PACK_URL = './assets/data/zone-batch-skill-pack.json?v=180';
  var DISTRICTS = [
    { id: 'all', en: 'All', ar: 'الكل' },
    { id: 'north', en: 'Harbor', ar: 'المرفأ' },
    { id: 'fin', en: 'Financial', ar: 'المالية' },
    { id: 'res', en: 'Safehouse', ar: 'المخابئ' },
    { id: 'red', en: 'Foundry', ar: 'المسبك' },
    { id: 'west', en: 'Neon Strip', ar: 'النيون' },
    { id: 'center', en: 'Plaza', ar: 'الساحة' }
  ];

  var COPY = {
    en: {
      provBadge: 'Black Market Note',
      wireTitle: 'Street Wire',
      nextRumorBtn: 'Next Tip',
      goBtn: 'Move Out',
      questTitle: 'Syndicate Flash Contracts',
      speakerLuna: 'LUNA',
      speakerTariq: 'MAYOR TARIQ',
      nextCommBtn: 'Next'
    },
    ar: {
      provBadge: 'ملاحظة السوق السوداء',
      wireTitle: 'برقية الشارع',
      nextRumorBtn: 'التالي',
      goBtn: 'تحرك',
      questTitle: 'برقية الوسطاء',
      speakerLuna: 'لونا',
      speakerTariq: 'العمدة طارق',
      nextCommBtn: 'التالي'
    }
  };

  var STREET_NOTES = {
    roulette_wheel: {
      noteEn: 'Balanced 37-pocket European wheel from the back-room VIP pit; single zero keeps house vigorish tight.',
      noteAr: 'عجلة روليت أوروبية موزونة من صالة كبار الشخصيات بصفر مفرد يبقي نسبة الطاولة منضبطة.'
    },
    slot_machine: {
      noteEn: 'Three-reel mechanical cabinet wired into the floor jackpot pot on the West Strip.',
      noteAr: 'ماكينة ثلاثية البكرات مربوطة مباشرة بصندوق الجائزة التراكمية في شارع النيون.'
    },
    armored_van: {
      noteEn: 'Reinforced Pier 4 bullion carrier built to push heavy cash crates past harbor checkpoints.',
      noteAr: 'عربة نقل مصفحة من الرصيف الرابع مجهزة لتمرير صناديق النقد عبر نقاط التفتيش.'
    },
    interceptor_sedan: {
      noteEn: 'Tuned all-wheel night sedan favored by getaway drivers for fast district crossings.',
      noteAr: 'سيارة مطاردة ليلية بدفع رباعي يعتمدها سائقو الهروب للعبور السريع بين الأحياء.'
    },
    edu_bio: {
      noteEn: 'Lab-grade optics used by underground medics to type blood bags and cut revive energy costs.',
      noteAr: 'معدات مختبر دقيقة يستخدمها مسعفو الخفاء لفحص أكياس الدم وخفض كلفة الإنعاش.'
    },
    edu_cs: {
      noteEn: 'Portable terminal rig built to clone magnetic strips and bypass vault keypad lockouts.',
      noteAr: 'وحدة طرفية محمولة لنسخ البطاقات وتجاوز أقفال الخزائن الرقمية.'
    },
    edu_law: {
      noteEn: 'Courtroom reference kit that shaves jail sentences and spots weak prosecution warrants.',
      noteAr: 'دليل مرافعات جنائية يقلص مدد التوقيف ويكشف ثغرات مذكرات القبض.'
    },
    edu_command: {
      noteEn: 'Crew planning board piece marking veteran organizers who split four-man heist cuts cleanly.',
      noteAr: 'قطعة تخطيط ميدانية ترمز لقادة الطواقم المحترفين في إدارة عمليات السطو الرباعية.'
    },
    ak: {
      noteEn: 'Crate-greased 7.62mm harbor rifle with filed serials; hits hard through light cover.',
      noteAr: 'بندقية هجومية عيار 7.62 ممسوحة الأرقام من شحنات المرفأ تخترق السواتر الخفيفة.'
    },
    sniper: {
      noteEn: 'Long-barrel rooftop rifle zeroed for quiet cross-block ambushes.',
      noteAr: 'بندقية قنص بعيدة المدى مضبوطة لكمائن الأسطح الصامتة.'
    },
    shotgun: {
      noteEn: 'Close-corridor scattergun favored by warehouse guards and stairwell breachers.',
      noteAr: 'خرطوش للمسافات القريبة يفضله حراس المستودعات ومقتحمو السلالم.'
    },
    smg: {
      noteEn: 'Compact room-clearing submachine gun light enough to hide under a trench coat.',
      noteAr: 'رشاش قصير خفيف الوزن يسهل إخفاؤه تحت المعطف في الأزقة الضيقة.'
    },
    pistol: {
      noteEn: 'Clean 9mm sidearm carried by harbor runners when speed matters more than firepower.',
      noteAr: 'مسدس 9 ملم خفيف يحمله مناديب المرفأ حين تكون السرعة أهم من الكثافة النارية.'
    },
    revolver: {
      noteEn: 'Heavy six-shot wheelgun that leaves zero spent brass on the pavement.',
      noteAr: 'مسدس دوار ثقيل بست طلقات لا يترك أي فوارغ نحاسية في موقع العملية.'
    },
    knife: {
      noteEn: 'Silent alley blade tempered for zero-noise close work.',
      noteAr: 'نصل أزقة صامت مصقول للاشتباك القريب دون ضجيج.'
    },
    katana: {
      noteEn: 'Folded steel blade prized by syndicate enforcers for fast arterial strikes.',
      noteAr: 'سيف فولاذي حاد يفضله منفذو العائلات للضربات الخاطفة.'
    },
    bat: {
      noteEn: 'Weighted ash club used by loan collectors to settle overdue harbor tabs.',
      noteAr: 'مضرب خشبي مثقل يستخدمه محصلو الديون لتصفية الحسابات المتأخرة.'
    },
    kevlar: {
      noteEn: 'Concealable ballistic vest stitched to stop street-caliber rounds without slowing your stride.',
      noteAr: 'سترة واقية مخفية توقف طلقات الشارع دون إبطاء حركتك.'
    },
    helmet: {
      noteEn: 'Surplus riot shell that turns lethal headshots into ringing ears.',
      noteAr: 'خوذة تدريع ثقيلة تحميك من الإصابات المباشرة في الرأس.'
    },
    xanax: {
      noteEn: 'Blister-packed Johannesburg import that floods your energy bar at the cost of drug cooldown.',
      noteAr: 'شحنة مستوردة ترفع سقف الطاقة بقوة مقابل فترة تهدئة دوائية.'
    },
    medkit: {
      noteEn: 'Sterile trauma kit stocked with sutures and clotting gauze to cut hospital recovery.',
      noteAr: 'حقيبة إسعاف معقمة تقلص وقت البقاء في المستشفى بعد الاشتباكات.'
    },
    small_medkit: {
      noteEn: 'Pocket bandage roll for quick alley patching between fights.',
      noteAr: 'ضماد جيب سريع لتضميد الجروح بين المواجهات المتقاربة.'
    },
    bloodbag: {
      noteEn: 'Chilled transfusion pack kept on ice for rapid post-war recovery.',
      noteAr: 'كيس دم مبرد مخصص للاستشفاء السريع بعد معارك الشوارع.'
    },
    morphine: {
      noteEn: 'Back-door clinic ampoule that gets wounded crew back on their feet fast.',
      noteAr: 'أمبولة طبية قوية تعيد المصابين إلى الخدمة الميدانية بسرعة.'
    },
    edrink: {
      noteEn: 'Black-label caffeine tallboy used by gym grinders before heavy sets.',
      noteAr: 'مشروب طاقة مركز يفضله رواد النادي قبل جلسات التدريب الثقيلة.'
    },
    edvd: {
      noteEn: 'Unmarked courier disc that spikes safehouse morale before a gym push.',
      noteAr: 'قرص مهرب يرفع المعنويات قبل جلسات التدريب المكثفة.'
    },
    lockpick: {
      noteEn: 'Spring-steel tension set that opens padlock tumblers without snapping.',
      noteAr: 'طقم أقفال فولاذي مرن يفتح الأقفال الميكانيكية بصمت.'
    },
    crowbar: {
      noteEn: 'Forged pry bar built to pop rusted shipping containers in one pull.',
      noteAr: 'عتلة فولاذية صلبة لكسر أقفال الحاويات الصدئة بحركة واحدة.'
    },
    weapon_cache: {
      noteEn: 'Unmarked street gear traded cash-only through trusted district fences.',
      noteAr: 'عتاد ميداني غير مسجل يُتداول نقداً عبر وسطاء الأحياء الموثوقين.'
    }
  };

  var DEFAULT_RUMORS = [
    { id: 'rw_north', district: 'north', linkedScreen: 'crimes', headlineEn: 'Pier 4 Night Watch Short-Handed', headlineAr: 'نقص في حراسة الرصيف الرابع الليلة', bodyEn: 'Customs pulled two harbor patrols to cover the bridge; dockside containers are quiet for the next hour.', bodyAr: 'سحبت الجمارك دوريتين لتغطية الجسر؛ حاويات المرفأ شبه خالية خلال الساعة القادمة.' },
    { id: 'rw_fin', district: 'fin', linkedScreen: 'bank', headlineEn: 'Citadel Couriers Moving Unmarked Bonds', headlineAr: 'نقل سندات غير مختومة في القلعة المالية', bodyEn: 'Private armored sedans are rotating vault deposits before the morning rate lock.', bodyAr: 'تتحرك سيارات مصفحة خاصة لنقل ودائع الخزائن قبل تثبيت الفائدة الصباحي.' },
    { id: 'rw_res', district: 'res', linkedScreen: 'properties', headlineEn: 'East Safehouse Leases Tightening', headlineAr: 'ارتفاع الطلب على مخابئ الحي الشرقي', bodyEn: 'Crews laying low after last night\'s raid bought up half the quiet back-street flats.', bodyAr: 'استأجرت الطواقم المتوارية بعد مداهمة الأمس نصف الشقق الهادئة في الأزقة الخلفية.' },
    { id: 'rw_red', district: 'red', linkedScreen: 'items', headlineEn: 'Fresh Surplus Crates in Crimson Foundry', headlineAr: 'وصول صناديق عتاد جديدة للمسبك القرمزي', bodyEn: 'Smelters unloaded unserialized vests and rifles behind Furnace Row at wholesale.', bodyAr: 'أفرغ الوسطاء سترات وبنادق بلا أرقام خلف صف الأفران بأسعار الجملة.' },
    { id: 'rw_west', district: 'west', linkedScreen: 'casino', headlineEn: 'Heavy Cash Action on the Neon Strip', headlineAr: 'سيولة عالية على طاولات شارع النيون', bodyEn: 'Out-of-town whales just bought into the back-room roulette and blackjack pits.', bodyAr: 'دخل مقامرون كبار بسيولة ضخمة إلى طاولات الروليت والبلاك جاك الليلة.' },
    { id: 'rw_center', district: 'center', linkedScreen: 'faction', headlineEn: 'Four Families Post Guards Around Plaza', headlineAr: 'العائلات الأربع تعزز حراسة الساحة', bodyEn: 'Spotters on the corner say a turf push is brewing along Sector ZC-046.', bodyAr: 'يؤكد المراقبون على الزوايا اقتراب مواجهة نفوذ على جدار القطاع المركزي.' }
  ];

  var DEFAULT_CONTRACTS = [
    {
      id: 'fc_harbor_manifest',
      speaker: 'luna',
      district: 'north',
      titleEn: 'Intercept Pier 4 Manifest',
      titleAr: 'اعتراض بيان شحن الرصيف 4',
      briefingEn: 'Grab the harbor clerk\'s ledger before the midnight patrol swap.',
      briefingAr: 'انتزع دفتر كاتب المرفأ قبل تبديل دورية منتصف الليل.',
      branches: [
        { id: 'quiet', labelEn: 'Slip Lock', labelAr: 'تسلل صامت', hintEn: 'Low heat through side alley.', hintAr: 'حرارة منخفضة عبر الزقاق الجانبي.', targetScreen: 'crimes' },
        { id: 'heavy', labelEn: 'Ram Gate', labelAr: 'اقتحام البوابة', hintEn: 'Faster grab, louder exit.', hintAr: 'غنائم أسرع مع ضجيج أعلى.', targetScreen: 'attack' }
      ]
    },
    {
      id: 'fc_plaza_collection',
      speaker: 'mayor_tariq',
      district: 'center',
      titleEn: 'Collect Overdue Tribute',
      titleAr: 'تحصيل الإتاوة المتأخرة',
      briefingEn: 'Remind two storefronts near Syndicate Plaza who keeps their shutters safe.',
      briefingAr: 'ذكّر متجرين قرب ساحة النقابة بمن يحمي أبوابهم ليلاً.',
      branches: [
        { id: 'lean', labelEn: 'Firm Warning', labelAr: 'تحذير حازم', hintEn: 'Steady cash without sirens.', hintAr: 'نقد مضمون دون صافرات شرطة.', targetScreen: 'crimes' },
        { id: 'seize', labelEn: 'Seize Stock', labelAr: 'مصادرة البضاعة', hintEn: 'Move crates straight to bazaar.', hintAr: 'نقل الصناديق مباشرة إلى البازار.', targetScreen: 'market' }
      ]
    }
  ];

  var state = {
    pack: null,
    packPromise: null,
    loading: false,
    loaded: true,
    activeDistrict: 'all',
    rumorIndex: 0,
    commIndex: 0,
    selectedBranches: {},
    wireOpenOnCity: false,
    questOpen: false,
    lastModalItemId: '',
    lastInspectorKey: '',
    mounts: {
      modalProvenance: false,
      itemInspector: false,
      rumorWire: false,
      questHub: false
    }
  };

  function isArabic() {
    var html = document.documentElement;
    if (html && (html.dir === 'rtl' || String(html.lang || '').toLowerCase().indexOf('ar') === 0)) {
      return true;
    }
    var g = window.__zoneGame;
    return Boolean(g && g.state && g.state.lang === 'ar');
  }

  function t() {
    return isArabic() ? COPY.ar : COPY.en;
  }

  function cleanStreetLine(raw) {
    var str = String(raw == null ? '' : raw)
      .replace(/[\u2014\u2013]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
    if (str.length > 140) {
      var cut = str.indexOf('. ');
      if (cut > 25 && cut < 135) str = str.slice(0, cut + 1);
      else str = str.slice(0, 137).trim() + '...';
    }
    return str;
  }

  function esc(val) {
    return String(val == null ? '' : val).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] || c;
    });
  }

  function getActiveScreen() {
    var main = document.getElementById('zone-main');
    if (main) {
      var attr = main.getAttribute('data-zone-screen');
      if (attr) return String(attr).toLowerCase();
    }
    var g = window.__zoneGame;
    if (g && g.state && g.state.screen) return String(g.state.screen).toLowerCase();
    return '';
  }

  function navigateScreen(screen) {
    if (!screen) return false;
    var g = window.__zoneGame;
    if (g && typeof g.go === 'function') {
      g.go(screen);
      return true;
    }
    var navBtn = document.querySelector('button[data-zone-screen="' + screen + '"]');
    if (navBtn && typeof navBtn.click === 'function') {
      navBtn.click();
      return true;
    }
    return false;
  }

  function inferItemId(rawName, rawMeta) {
    var direct = String(rawName || '').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_|_$/g, '');
    if (STREET_NOTES[direct]) return direct;
    if (state.pack && state.pack.itemProvenance && state.pack.itemProvenance[direct]) {
      return direct;
    }
    var hay = (String(rawName || '') + ' ' + String(rawMeta || '')).toLowerCase();
    if (/roulette|روليت/.test(hay)) return 'roulette_wheel';
    if (/slot|jackpot|ماكينة/.test(hay)) return 'slot_machine';
    if (/armored van|bullion.*van|فان الميناء/.test(hay)) return 'armored_van';
    if (/interceptor|أبيكس/.test(hay)) return 'interceptor_sedan';
    if (/عتلة|crowbar|pry/.test(hay)) return 'crowbar';
    if (/أقفال|lockpick/.test(hay)) return 'lockpick';
    if (/كلاشنكوف|\bak\b/.test(hay)) return 'ak';
    if (/قنّاص|قناص|dragunov|sniper/.test(hay)) return 'sniper';
    if (/خرطوش|shotgun|sawed/.test(hay)) return 'shotgun';
    if (/رشاش|smg|submachine/.test(hay)) return 'smg';
    if (/دوّار|دوار|revolver|magnum/.test(hay)) return 'revolver';
    if (/مسدس|glock|pistol/.test(hay)) return 'pistol';
    if (/بندقية|m4|rifle|bullpup/.test(hay)) return 'ak';
    if (/كاتانا|سيف|katana|sword/.test(hay)) return 'katana';
    if (/سكين|شفرة|knife|blade|dagger|razor/.test(hay)) return 'knife';
    if (/مضرب|هراوة|bat|club/.test(hay)) return 'bat';
    if (/خوذة|helmet/.test(hay)) return 'helmet';
    if (/درع|سترة|kevlar|vest|armor/.test(hay)) return 'kevlar';
    if (/زاناكس|xanax|ecstasy|vicodin|cannabis|lsd/.test(hay)) return 'xanax';
    if (/دم|blood/.test(hay)) return 'bloodbag';
    if (/مورفين|morphine|syringe/.test(hay)) return 'morphine';
    if (/صغيرة|small.*med|first aid/.test(hay)) return 'small_medkit';
    if (/إسعاف|طب|medkit|medical|heal/.test(hay)) return 'medkit';
    if (/قرص|dvd|edvd/.test(hay)) return 'edvd';
    if (/طاقة|معزز|energy|drink|can|booster|candy|fhc/.test(hay)) return 'edrink';
    return 'weapon_cache';
  }

  function getItemProvenance(itemIdOrName, metaText) {
    var key = inferItemId(itemIdOrName, metaText);
    var curated = STREET_NOTES[key] || STREET_NOTES.weapon_cache;
    if (state.pack && state.pack.itemProvenance && state.pack.itemProvenance[key]) {
      var ext = state.pack.itemProvenance[key];
      return {
        id: key,
        data: {
          noteEn: curated.noteEn || cleanStreetLine(ext.originEn),
          noteAr: curated.noteAr || cleanStreetLine(ext.originAr),
          craftTier: ext.craftTier || 'Street-Grade'
        }
      };
    }
    return { id: key, data: curated };
  }

  function getDistrictRumors(districtId) {
    var source = DEFAULT_RUMORS;
    if (state.pack && Array.isArray(state.pack.rumorWire) && state.pack.rumorWire.length) {
      source = state.pack.rumorWire.filter(function (r) {
        var txt = String((r && r.bodyEn) || '');
        return txt.length > 0 && txt.length <= 160 && !/handbook|skill\.md/i.test(txt);
      });
      if (!source.length) source = DEFAULT_RUMORS;
    }
    if (!districtId || districtId === 'all') return source;
    return source.filter(function (r) { return r && r.district === districtId; });
  }

  function getFlashContracts() {
    if (state.pack && state.pack.questHub && Array.isArray(state.pack.questHub.flashContracts) && state.pack.questHub.flashContracts.length) {
      return state.pack.questHub.flashContracts;
    }
    return DEFAULT_CONTRACTS;
  }

  function getTacticalComms() {
    if (state.pack && state.pack.questHub && Array.isArray(state.pack.questHub.tacticalComms)) {
      return state.pack.questHub.tacticalComms.filter(function (cm) {
        var idStr = String((cm && cm.id) || '') + ' ' + String((cm && cm.lineEn) || '');
        return !/batch|handbook|skill\.md|synthesized/i.test(idStr);
      });
    }
    return [];
  }

  function injectStyles() {
    if (document.getElementById('zbl-liveops-styles') || !document.head) return;
    var style = document.createElement('style');
    style.id = 'zbl-liveops-styles';
    style.textContent = [
      '.zbl-card,.zbl-prov{box-sizing:border-box;max-width:100%;overflow-x:clip;word-break:break-word;font-family:inherit;}',
      '.zbl-prov{margin-top:6px;padding:7px 10px;border-radius:6px;border:1px solid rgba(214,167,86,.32);background:rgba(20,17,14,.92);color:#f3ecdc;display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;font-size:11.5px;line-height:1.4;}',
      'html[data-theme="light"] .zbl-prov{background:#f5ede0;color:#1e1b18;border-color:rgba(34,30,25,.3);}',
      '.zbl-pill{display:inline-flex;align-items:center;padding:1px 7px;border-radius:999px;font-size:10.5px;font-weight:700;border:1px solid rgba(214,167,86,.45);background:rgba(214,167,86,.14);color:var(--gold,#d6a756);white-space:nowrap;}',
      '.zbl-card{order:46;margin-top:8px;padding:9px 11px;border-radius:7px;border:1px solid var(--border3,#3a332b);background:var(--panel,#181512);color:var(--t1,#f3ecdc);display:flex;flex-direction:column;gap:7px;}',
      '.zbl-disclosure{width:100%;}',
      '.zbl-disclosure>summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;font-weight:700;color:var(--gold,#f4cf78);}',
      '.zbl-disclosure>summary::-webkit-details-marker{display:none;}',
      '.zbl-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
      '.zbl-title{font-size:12.5px;font-weight:700;color:var(--gold,#f4cf78);}',
      '.zbl-filters{display:flex;gap:4px;flex-wrap:wrap;}',
      '.zbl-chip-btn{background:var(--btn,#24201b);color:var(--t2,#e5decb);border:1px solid var(--border3,#3c342b);border-radius:999px;padding:2px 8px;font:inherit;font-size:10.5px;font-weight:600;cursor:pointer;white-space:nowrap;}',
      '.zbl-chip-btn[aria-pressed="true"]{background:var(--activebg,rgba(214,167,86,.2));color:var(--gold,#f4cf78);border-color:var(--gold,#d6a756);}',
      '.zbl-body-box{padding:7px 9px;border-radius:6px;background:rgba(0,0,0,.16);border:1px solid var(--border,rgba(255,255,255,.08));display:flex;flex-direction:column;gap:5px;}',
      'html[data-theme="light"] .zbl-body-box{background:rgba(34,30,25,.04);border-color:rgba(34,30,25,.16);}',
      '.zbl-headline{font-size:12.5px;font-weight:700;color:var(--t1,#faf4e6);}',
      '.zbl-copy{margin:0;font-size:11.5px;line-height:1.4;color:var(--t2,#ddd5c3);}',
      '.zbl-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.zbl-btn{background:var(--btn,#28231d);color:var(--t1,#f3ecdc);border:1px solid var(--border3,#473d33);border-radius:4px;padding:4px 9px;font:inherit;font-size:10.5px;font-weight:700;cursor:pointer;}',
      '.zbl-btn--primary{background:var(--activebg,rgba(214,167,86,.22));color:var(--activefg,#f4cf78);border-color:var(--gold,#d6a756);}',
      '.zbl-contracts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:7px;margin-top:7px;}',
      '.zbl-contract{padding:8px 9px;border-radius:6px;background:rgba(0,0,0,.16);border:1px solid var(--border,rgba(255,255,255,.09));display:flex;flex-direction:column;gap:5px;min-width:0;}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function renderProvenanceHtml(itemId, prov) {
    var ar = isArabic();
    var c = t();
    var d = prov.data || {};
    var note = ar
      ? (d.noteAr || d.originAr || d.noteEn || d.originEn)
      : (d.noteEn || d.originEn || d.noteAr || d.originAr);
    var tierAttr = d.craftTier ? (' data-zbl-tier="' + esc(d.craftTier) + '"') : '';
    return '<span class="zbl-pill"' + tierAttr + '>' + esc(c.provBadge) + '</span>' +
      '<span class="zbl-copy">' + esc(cleanStreetLine(note)) + '</span>';
  }

  function setHtmlMemoized(el, html) {
    if (!el) return;
    if (el.__zblLastHtml === html) return;
    el.__zblLastHtml = html;
    el.innerHTML = html;
  }

  function syncModalProvenance() {
    var modal = document.querySelector('.z3d-inspector-modal');
    if (!modal) {
      state.mounts.modalProvenance = false;
      return;
    }
    var card = modal.querySelector('.z3d-inspector-card');
    if (!card) return;
    var titleEl = modal.querySelector('.z3d-inspector-title');
    var eyebrowEl = modal.querySelector('.z3d-inspector-eyebrow');
    var titleText = titleEl ? titleEl.textContent.trim() : '';
    var eyebrowText = eyebrowEl ? eyebrowEl.textContent.trim() : '';
    var prov = getItemProvenance(titleText, eyebrowText);
    if (!prov) return;

    var box = card.querySelector('.zbl-modal-provenance');
    if (!box) {
      box = document.createElement('div');
      box.className = 'zbl-prov zbl-modal-provenance';
      box.setAttribute('data-zbl-scope', 'modal-provenance');
      var foot = card.querySelector('.z3d-inspector-foot');
      if (foot && foot.parentElement === card) {
        card.insertBefore(box, foot);
      } else {
        card.appendChild(box);
      }
    }
    box.setAttribute('data-zbl-item-id', prov.id);
    box.setAttribute('dir', isArabic() ? 'rtl' : 'ltr');
    setHtmlMemoized(box, renderProvenanceHtml(prov.id, prov));
    state.lastModalItemId = prov.id;
    state.mounts.modalProvenance = true;
  }

  function syncItemsInspector(main, screen) {
    if (screen !== 'items') {
      state.mounts.itemInspector = false;
      return;
    }
    var inspector = main.querySelector('.zone-item-inspector');
    if (!inspector) {
      state.mounts.itemInspector = false;
      return;
    }
    var headSpans = inspector.querySelectorAll('.zone-panel-heading span');
    var titleText = headSpans[0] ? headSpans[0].textContent.trim() : '';
    var metaText = headSpans[headSpans.length - 1] ? headSpans[headSpans.length - 1].textContent.trim() : '';
    var prov = getItemProvenance(titleText, metaText);
    if (!prov) return;

    var box = inspector.querySelector('.zbl-inspector-provenance');
    if (!box) {
      box = document.createElement('div');
      box.className = 'zbl-prov zbl-inspector-provenance';
      box.setAttribute('data-zbl-scope', 'items-provenance');
      inspector.appendChild(box);
    }
    box.setAttribute('data-zbl-item-id', prov.id);
    box.setAttribute('dir', isArabic() ? 'rtl' : 'ltr');
    setHtmlMemoized(box, renderProvenanceHtml(prov.id, prov));
    state.lastInspectorKey = prov.id + ':' + (isArabic() ? 'ar' : 'en');
    state.mounts.itemInspector = true;
  }

  function removeEl(id) {
    var el = document.getElementById(id);
    if (el && el.parentElement) el.parentElement.removeChild(el);
  }

  function syncRumorWire(main, screen) {
    if (screen !== 'newspaper' && screen !== 'city') {
      removeEl('zbl-rumor-wire');
      state.mounts.rumorWire = false;
      return;
    }

    var host = main;
    var card = document.getElementById('zbl-rumor-wire');
    if (!card) {
      card = document.createElement('section');
      card.id = 'zbl-rumor-wire';
      card.className = 'zbl-card';
      card.setAttribute('data-zbl-scope', 'rumor-wire');
      host.appendChild(card);
    } else if (card.parentElement !== host) {
      host.appendChild(card);
    }

    var ar = isArabic();
    var c = t();
    var filtered = getDistrictRumors(state.activeDistrict);
    if (!filtered.length) filtered = getDistrictRumors('all');
    var idx = filtered.length ? (state.rumorIndex % filtered.length) : 0;
    var active = filtered[idx];

    var filterHtml = DISTRICTS.map(function (d) {
      var pressed = state.activeDistrict === d.id ? 'true' : 'false';
      return '<button type="button" class="zbl-chip-btn" data-zbl-act="district" data-district="' + esc(d.id) + '" aria-pressed="' + pressed + '">' + esc(ar ? d.ar : d.en) + '</button>';
    }).join('');

    var bodyHtml = '';
    var headline = '';
    if (active) {
      headline = ar ? (active.headlineAr || active.headlineEn) : (active.headlineEn || active.headlineAr);
      var body = ar ? (active.bodyAr || active.bodyEn) : (active.bodyEn || active.bodyAr);
      bodyHtml = [
        '<div class="zbl-body-box" data-zbl-rumor-id="' + esc(active.id) + '" data-zbl-district="' + esc(active.district) + '">',
        '  <div class="zbl-headline">' + esc(headline) + '</div>',
        '  <p class="zbl-copy">' + esc(body) + '</p>',
        '  <div class="zbl-actions">',
        '    <button type="button" class="zbl-btn zbl-btn--primary" data-zbl-act="go-screen" data-screen="' + esc(active.linkedScreen || 'crimes') + '">' + esc(c.goBtn) + '</button>',
        '    <button type="button" class="zbl-btn" data-zbl-act="next-rumor">' + esc(c.nextRumorBtn) + ' (' + (idx + 1) + '/' + filtered.length + ')</button>',
        '  </div>',
        '</div>'
      ].join('');
    }

    card.setAttribute('dir', ar ? 'rtl' : 'ltr');
    card.setAttribute('data-zbl-screen', screen);

    if (screen === 'city') {
      setHtmlMemoized(card, [
        '<details class="zbl-disclosure"' + (state.wireOpenOnCity ? ' open' : '') + '>',
        '  <summary data-zbl-toggle="city-wire"><span>' + esc(c.wireTitle) + ': ' + esc(headline) + '</span><span class="zbl-pill">' + (idx + 1) + '/' + filtered.length + '</span></summary>',
        '  <div style="margin-top:7px;display:flex;flex-direction:column;gap:6px">',
        '    <div class="zbl-filters" role="group">' + filterHtml + '</div>',
             bodyHtml,
        '  </div>',
        '</details>'
      ].join(''));
    } else {
      setHtmlMemoized(card, [
        '<div class="zbl-head">',
        '  <div class="zbl-title">' + esc(c.wireTitle) + '</div>',
        '  <div class="zbl-filters" role="group">' + filterHtml + '</div>',
        '</div>',
        bodyHtml
      ].join(''));
    }
    state.mounts.rumorWire = true;
  }

  function syncQuestHub(main, screen) {
    if (screen !== 'missions') {
      removeEl('zbl-quest-hub');
      state.mounts.questHub = false;
      return;
    }

    var card = document.getElementById('zbl-quest-hub');
    if (!card) {
      card = document.createElement('section');
      card.id = 'zbl-quest-hub';
      card.className = 'zbl-card';
      card.setAttribute('data-zbl-scope', 'quest-hub');
      main.appendChild(card);
    } else if (card.parentElement !== main) {
      main.appendChild(card);
    }

    var ar = isArabic();
    var c = t();
    var contracts = getFlashContracts();

    var contractsHtml = contracts.slice(0, 2).map(function (ct) {
      var branches = Array.isArray(ct.branches) ? ct.branches : [];
      var chosenId = state.selectedBranches[ct.id] || (branches[0] ? branches[0].id : '');
      var chosen = branches.find(function (b) { return b.id === chosenId; }) || branches[0];
      var speakerTag = ct.speaker === 'luna' ? c.speakerLuna : c.speakerTariq;
      var title = ar ? (ct.titleAr || ct.titleEn) : (ct.titleEn || ct.titleAr);
      var brief = ar ? (ct.briefingAr || ct.briefingEn) : (ct.briefingEn || ct.briefingAr);
      var branchBtns = branches.map(function (b) {
        var pressed = chosen && b.id === chosen.id ? 'true' : 'false';
        var bLabel = ar ? (b.labelAr || b.labelEn) : (b.labelEn || b.labelAr);
        return '<button type="button" class="zbl-chip-btn" data-zbl-act="branch" data-contract="' + esc(ct.id) + '" data-branch="' + esc(b.id) + '" aria-pressed="' + pressed + '">' + esc(bLabel) + '</button>';
      }).join('');
      var hintText = chosen ? (ar ? (chosen.hintAr || chosen.hintEn) : (chosen.hintEn || chosen.hintAr)) : '';
      var targetScreen = chosen ? (chosen.targetScreen || 'crimes') : 'crimes';

      return [
        '<article class="zbl-contract" data-zbl-contract-id="' + esc(ct.id) + '">',
        '  <div class="zbl-head"><span class="zbl-headline">' + esc(title) + '</span><span class="zbl-pill">' + esc(speakerTag) + '</span></div>',
        '  <p class="zbl-copy">' + esc(brief) + '</p>',
        '  <div class="zbl-filters">' + branchBtns + '</div>',
        hintText ? '  <p class="zbl-copy">' + esc(hintText) + '</p>' : '',
        '  <div class="zbl-actions"><button type="button" class="zbl-btn zbl-btn--primary" data-zbl-act="go-screen" data-screen="' + esc(targetScreen) + '">' + esc(c.goBtn) + '</button></div>',
        '</article>'
      ].join('');
    }).join('');

    card.setAttribute('dir', ar ? 'rtl' : 'ltr');
    setHtmlMemoized(card, [
      '<details class="zbl-disclosure"' + (state.questOpen ? ' open' : '') + '>',
      '  <summary data-zbl-toggle="quest-wire"><span>' + esc(c.questTitle) + '</span><span class="zbl-pill">' + contracts.slice(0, 2).length + '</span></summary>',
      '  <div class="zbl-contracts-grid">' + contractsHtml + '</div>',
      '</details>'
    ].join(''));
    state.mounts.questHub = true;
  }

  function renderAll() {
    var main = document.getElementById('zone-main');
    var screen = getActiveScreen();
    var hasOpenInspector = Boolean(document.querySelector('.z3d-inspector-modal'));
    var isTargetScreen = screen === 'items' || screen === 'newspaper' || screen === 'city' || screen === 'missions';

    if (!isTargetScreen && !hasOpenInspector) {
      if (state.mounts.rumorWire) removeEl('zbl-rumor-wire');
      if (state.mounts.questHub) removeEl('zbl-quest-hub');
      state.mounts.modalProvenance = false;
      state.mounts.itemInspector = false;
      state.mounts.rumorWire = false;
      state.mounts.questHub = false;
      return true;
    }

    injectStyles();
    syncModalProvenance();

    if (!main) return true;

    syncItemsInspector(main, screen);
    syncRumorWire(main, screen);
    syncQuestHub(main, screen);
    return true;
  }

  function loadPack(customUrl) {
    if (!customUrl && state.pack) return Promise.resolve(state.pack);
    if (state.loading && state.packPromise) return state.packPromise;
    if (typeof fetch !== 'function') return Promise.resolve(state.pack);
    state.loading = true;
    state.packPromise = fetch(customUrl || PACK_URL, { credentials: 'same-origin' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        state.pack = data;
        state.loaded = true;
        state.loading = false;
        state.packPromise = null;
        renderAll();
        return data;
      })
      .catch(function () {
        state.loading = false;
        state.packPromise = null;
        return null;
      });
    return state.packPromise;
  }

  document.addEventListener('click', function (ev) {
    var sumTarget = ev.target && typeof ev.target.closest === 'function'
      ? ev.target.closest('summary[data-zbl-toggle]')
      : null;
    if (sumTarget) {
      var kind = sumTarget.getAttribute('data-zbl-toggle');
      var det = sumTarget.parentElement;
      var willOpen = det ? !det.hasAttribute('open') : true;
      if (kind === 'city-wire') state.wireOpenOnCity = willOpen;
      else if (kind === 'quest-wire') state.questOpen = willOpen;
      return;
    }

    var target = ev.target && typeof ev.target.closest === 'function'
      ? ev.target.closest('[data-zbl-act]')
      : null;
    if (!target) return;
    var act = target.getAttribute('data-zbl-act');
    if (act === 'district') {
      ev.preventDefault();
      state.activeDistrict = target.getAttribute('data-district') || 'all';
      state.rumorIndex = 0;
      state.wireOpenOnCity = true;
      renderAll();
    } else if (act === 'next-rumor') {
      ev.preventDefault();
      state.rumorIndex += 1;
      state.wireOpenOnCity = true;
      renderAll();
    } else if (act === 'next-comm') {
      ev.preventDefault();
      state.commIndex += 1;
      renderAll();
    } else if (act === 'branch') {
      ev.preventDefault();
      var cid = target.getAttribute('data-contract') || '';
      var bid = target.getAttribute('data-branch') || '';
      if (cid && bid) {
        state.selectedBranches[cid] = bid;
        state.questOpen = true;
        renderAll();
      }
    } else if (act === 'go-screen') {
      ev.preventDefault();
      navigateScreen(target.getAttribute('data-screen') || '');
    }
  });

  var rafPending = false;
  function scheduleRender() {
    if (rafPending) return;
    rafPending = true;
    var run = function () {
      rafPending = false;
      renderAll();
    };
    if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(run);
    else setTimeout(run, 16);
  }

  function attachScopedObservers() {
    if (typeof MutationObserver !== 'function') return;
    if (document.documentElement && !document.documentElement.__zblDocObs) {
      document.documentElement.__zblDocObs = true;
      var docObs = new MutationObserver(scheduleRender);
      docObs.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['dir', 'lang', 'data-theme']
      });
    }
    var main = document.getElementById('zone-main');
    if (main && !main.__zblMainObs) {
      main.__zblMainObs = true;
      var mainObs = new MutationObserver(scheduleRender);
      mainObs.observe(main, {
        attributes: true,
        attributeFilter: ['data-zone-screen']
      });
    }
    if (document.body && !document.body.__zblBodyObs) {
      document.body.__zblBodyObs = true;
      var bodyObs = new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var added = records[i].addedNodes || [];
          for (var j = 0; j < added.length; j++) {
            var node = added[j];
            if (node && node.className && String(node.className).indexOf('z3d-inspector-modal') !== -1) {
              scheduleRender();
              return;
            }
          }
        }
      });
      bodyObs.observe(document.body, { childList: true });
    }
  }

  function boot() {
    window.addEventListener('zone:render', function () {
      attachScopedObservers();
      scheduleRender();
    });
    attachScopedObservers();
    setTimeout(attachScopedObservers, 500);
    scheduleRender();
  }

  window.ZoneBatchLiveOps = {
    __booted: true,
    loadPack: loadPack,
    setPack: function (packObj) {
      state.pack = packObj;
      state.loaded = Boolean(packObj);
      renderAll();
      return state.pack;
    },
    getPack: function () { return state.pack; },
    inferItemId: inferItemId,
    getItemProvenance: getItemProvenance,
    getDistrictRumors: getDistrictRumors,
    getFlashContracts: getFlashContracts,
    getTacticalComms: getTacticalComms,
    selectDistrict: function (d) {
      state.activeDistrict = d || 'all';
      state.rumorIndex = 0;
      renderAll();
    },
    nextRumor: function () {
      state.rumorIndex += 1;
      renderAll();
    },
    selectBranch: function (contractId, branchId) {
      if (contractId && branchId) {
        state.selectedBranches[contractId] = branchId;
        renderAll();
      }
    },
    nextComm: function () {
      state.commIndex += 1;
      renderAll();
    },
    render: renderAll,
    diagnostics: function () {
      var meta = (state.pack && state.pack.batchJobMeta) ? state.pack.batchJobMeta : null;
      return {
        ready: state.loaded,
        screen: getActiveScreen(),
        activeDistrict: state.activeDistrict,
        mounts: Object.assign({}, state.mounts),
        skillsDigested: meta ? meta.skillsDigestedCount : 0,
        batchState: meta ? meta.state : null
      };
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
