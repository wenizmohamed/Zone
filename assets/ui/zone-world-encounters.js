/* ==========================================================================
 * ZONE - UNDERWORLD STREET VIGNETTES
 * Exclusive Ownership: assets/ui/zone-world-encounters.js
 * Exposes: window.ZoneWorldEncounters (plus CommonJS export for Node tests)
 *
 * Mounts an optional, collapsed-by-default 1-line street vignette ONLY on:
 *   - education: Street Law, Ledger & Trauma Quick Check
 *   - job / jobs: Front-Office Shift Calls
 *   - hospital: Back-Alley Ward Notes
 *   - jail: Cellblock Counsel Notes
 *
 * Guardrails:
 *   - ZERO mounts on home, account, or tutorial (showMatrix: false everywhere)
 *   - ZERO horizontal overflow on 390px viewports
 *   - Full Light + Dark + EN + AR RTL parity
 *   - Fiber-safe & detachment-safe: append-only on #zone-main + HTML memoization
 * ========================================================================== */
(function (rootFactory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = rootFactory(typeof window !== 'undefined' ? window : globalThis);
  }
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    rootFactory(window);
  }
})(function (globalObj) {
  'use strict';

  var DATA_URL = '/assets/data/zone-300-skills-encyclopedia.json';
  var CODEX_URL = '/assets/data/zone-config-skills-468.json';
  var STORAGE_KEY = 'zone.streetVignettes.v180';
  var ROOT_ID = 'zone-world-encounters-root';
  var MATRIX_ID = 'zone-skills-matrix-root';
  var LEGACY_MATRIX_ID = 'zwe-skills-matrix';
  var STYLE_ID = 'zwe-sketchbook-styles';

  var ENCOUNTER_SCREENS = {
    education: true,
    job: true,
    jobs: true,
    hospital: true,
    jail: true
  };

  var SCREEN_LABELS = {
    en: {
      attack: 'Attack',
      bank: 'City Bank',
      market: 'Item Market',
      crimes: 'Crimes',
      education: 'Education',
      jobs: 'Jobs',
      job: 'Jobs',
      hospital: 'Hospital',
      jail: 'Jail',
      casino: 'Casino',
      city: 'City',
      faction: 'My Faction',
      gym: 'Gym',
      items: 'Items',
      missions: 'Missions'
    },
    ar: {
      attack: 'الهجوم',
      bank: 'البنك',
      market: 'سوق العتاد',
      crimes: 'الجرائم',
      education: 'التعليم',
      jobs: 'الوظائف',
      job: 'الوظائف',
      hospital: 'المستشفى',
      jail: 'السجن',
      casino: 'الكازينو',
      city: 'المدينة',
      faction: 'الفاكشن',
      gym: 'النادي',
      items: 'الأغراض',
      missions: 'المهمات'
    }
  };

  var COPY = {
    en: {
      eduLabel: 'Street Casebook',
      jobLabel: 'Shift Desk Note',
      hospLabel: 'Ward Whisper',
      jailLabel: 'Yard Counsel',
      nextBtn: 'Next',
      goBtn: 'Go to',
      solvedTag: 'Noted'
    },
    ar: {
      eduLabel: 'دفتر الشارع',
      jobLabel: 'مذكرة الوردية',
      hospLabel: 'همس الجناح',
      jailLabel: 'مشورة الساحة',
      nextBtn: 'التالي',
      goBtn: 'انتقل إلى',
      solvedTag: 'تم الحفظ'
    }
  };

  var STREET_VIGNETTES = {
    education: [
      {
        id: 'edu_alibi_01',
        titleEn: 'Chain-of-Custody Loophole',
        titleAr: 'ثغرة محضر الضبط',
        promptEn: 'Precinct clerks logged a dockside seizure without a seal number. What clears your crew fastest?',
        promptAr: 'سجّل المخفر محضر مصادرة في المرفأ بلا رقم ختم رسمي. ما الإجراء الأسرع لتبرئة طاقمك؟',
        options: [
          { id: 'a', labelEn: 'File to suppress the unsealed manifest', labelAr: 'الطعن ببطلان المحضر غير المختوم', correct: true, outcomeEn: 'Judge tosses the dockside exhibit before arraignment.', outcomeAr: 'أسقط القاضي دليل المرفأ قبل جلسة الاتهام.' },
          { id: 'b', labelEn: 'Bribe the tow-yard watchman', labelAr: 'رشوة حارس ساحة الحجز', correct: false, outcomeEn: 'Too noisy when the paperwork already breaks their case.', outcomeAr: 'خطوة مكشوفة طالما أن الثغرة القانونية تكفي لإسقاط القضية.' }
        ]
      },
      {
        id: 'edu_ledger_02',
        titleEn: 'Shell-Front Cash Wash',
        titleAr: 'تغطية دفاتر الواجهة',
        promptEn: 'Harbor cash needs clean cover before Friday bank audit. Where do you route small bills?',
        promptAr: 'سيولة المرفأ تحتاج غطاءً نظيفاً قبل تدقيق البنك يوم الجمعة. أين تمرر الفئات النقدية الصغيرة؟',
        options: [
          { id: 'a', labelEn: 'Split across high-turnover night laundromats', labelAr: 'توزيعها على مغاسل ومطاعم ليلية عالية الدوران', correct: true, outcomeEn: 'Receipts blend into regular cash-heavy foot traffic.', outcomeAr: 'اندمجت الإيصالات بسلاسة مع حركة النقد اليومية.' },
          { id: 'b', labelEn: 'Dump one lump sum into a new teller window', labelAr: 'إيداع المبلغ كاملاً دفعة واحدة لدى صراف جديد', correct: false, outcomeEn: 'Single large cash drops trigger an immediate compliance hold.', outcomeAr: 'الإيداع النقدي الكبير دفعة واحدة يفتح بلاغ اشتباه فوري.' }
        ]
      },
      {
        id: 'edu_triage_03',
        titleEn: 'Field Stitch Protocol',
        titleAr: 'إسعاف الميدان السريع',
        promptEn: 'Your driver takes a graze during a warehouse exit. What keeps him out of police trauma wards?',
        promptAr: 'أصيب سائقكت بجرح سطحي أثناء الخروج من المستودع. كيف تتفادى بلاغات الطوارئ الرسمية؟',
        options: [
          { id: 'a', labelEn: 'Pressure wrap first, then private back-room clinic', labelAr: 'ضماد ضاغط فوري ثم عيادة خاصة خارج السجلات', correct: true, outcomeEn: 'Bleeding stops clean with zero precinct paperwork.', outcomeAr: 'توقف النزيف دون أي بلاغ في سجلات الشرطة.' },
          { id: 'b', labelEn: 'Walk into central ER under his real ID', labelAr: 'دخول طوارئ المستشفى العام بالهوية الحقيقية', correct: false, outcomeEn: 'Gunshot intake automatically alerts the duty detective.', outcomeAr: 'طوارئ المستشفى العام تبلغ المناوب الجنائي تلقائياً.' }
        ]
      }
    ],
    jobs: [
      {
        id: 'job_dock_01',
        titleEn: 'Late Manifest at Pier 4',
        titleAr: 'بيان شحن متأخر في الرصيف 4',
        promptEn: 'An unmarked crate arrives ten minutes before customs lockup.',
        promptAr: 'وصل صندوق غير مسجل قبل إغلاق الجمارك بعشر دقائق.',
        options: [
          { id: 'a', labelEn: 'Tag it as spare marine parts and clear the bay', labelAr: 'تسجيله كقطع غيار بحرية وإخلاء الرصيف', correct: true, outcomeEn: 'Foreman nods and slips an extra envelope into your locker.', outcomeAr: 'اعتمد المشرف الشحنة وترك مكافأة إضافية في خزانتك.' },
          { id: 'b', labelEn: 'Hold the gate for morning inspectors', labelAr: 'تعليق البوابة حتى وصول مفتشي الصباح', correct: false, outcomeEn: 'Overtime stalls the whole dock crew and draws heat.', outcomeAr: 'تعطل طاقم الرصيف بالكامل ولفت التأخير الأنظار.' }
        ]
      },
      {
        id: 'job_pit_02',
        titleEn: 'High-Roller Credit Marker',
        titleAr: 'سند ائتمان طاولة النخبة',
        promptEn: 'A regular whale asks to double his table marker after midnight.',
        promptAr: 'طلب مقامر معروف مضاعفة سقف ائتمانه على الطاولة بعد منتصف الليل.',
        options: [
          { id: 'a', labelEn: 'Verify his vault collateral first, then approve half', labelAr: 'التحقق من ضمان الخزنة أولاً ثم اعتماد النصف', correct: true, outcomeEn: 'House keeps the action live without risking bad paper.', outcomeAr: 'استمر اللعب على الطاولة مع حماية أموال الصالة بالكامل.' },
          { id: 'b', labelEn: 'Sign an uncapped house slip on his word', labelAr: 'توقيع سند مفتوح استناداً إلى وعده فقط', correct: false, outcomeEn: 'Floor boss docks your shift points for loose underwriting.', outcomeAr: 'خصم مدير الصالة نقاط ورديتك بسبب التساهل في الضمان.' }
        ]
      },
      {
        id: 'job_clinic_03',
        titleEn: 'After-Hours Supply Count',
        titleAr: 'جرد المستلزمات الليلي',
        promptEn: 'Two morphine vials are missing from the night dispensary tray.',
        promptAr: 'نقصت عبوتا مورفين من درج الصيدلية المناوبة.',
        options: [
          { id: 'a', labelEn: 'Audit shift sign-outs and lock the narcotics cabinet', labelAr: 'مراجعة سجل الاستلام وإقفال خزانة المخدرات الطبية', correct: true, outcomeEn: 'Chief surgeon credits your clean ledger before morning rounds.', outcomeAr: 'أشاد كبير الجراحين بدقة سجلك قبل جولة الصباح.' },
          { id: 'b', labelEn: 'Fudge the count and hope nobody checks', labelAr: 'تعديل الرقم يدوياً وتجاهل النقص', correct: false, outcomeEn: 'Morning inventory flags your badge on the discrepancy.', outcomeAr: 'كشف جرد الصباح الفارق وسُجل التقصير باسم مناوبتك.' }
        ]
      }
    ],
    hospital: [
      {
        id: 'hosp_doc_01',
        titleEn: 'Dr. Salma · Night Trauma',
        titleAr: 'د. سلمى · مناوبة الطوارئ',
        promptEn: '"Stitches hold if you stay off alley rooftops for an hour. Need clean meds or a quiet exit?"',
        promptAr: '«الغرز ثابتة بشرط أن تبتعد عن الأزقة لساعة. هل تريد دواءً نظيفاً أم مخرجاً هادئاً؟»',
        options: [
          { id: 'a', labelEn: 'Take the back-stair discharge slip', labelAr: 'استلام إذن الخروج من السلم الخلفي', correct: true, linkedScreen: 'items', outcomeEn: 'Slip signed; check your medkit stock before heading back out.', outcomeAr: 'تم توقيع الخروج؛ تفقد حقيبتك الطبية قبل العودة للشارع.' },
          { id: 'b', labelEn: 'Ask who checked into Ward B tonight', labelAr: 'السؤال عمن دخل الجناح «ب» الليلة', correct: true, linkedScreen: 'attack', outcomeEn: 'Two bruised enforcers from Red Fang are resting unguarded.', outcomeAr: 'يرقد عنصران من عصابة الناب الأحمر في الجناح بلا حراسة.' }
        ]
      },
      {
        id: 'hosp_orderly_02',
        titleEn: 'Orderly Musa · Blood Bank',
        titleAr: 'الممرض موسى · بنك الدم',
        promptEn: '"Surplus O-negative bags move fast during turf wars. Keep spares in your safehouse cooler."',
        promptAr: '«أكياس الدم تنفد بسرعة أثناء حروب الشوارع. احتفظ دائماً باحتياطي جاهز في مخبئك.»',
        options: [
          { id: 'a', labelEn: 'Check pharmacy & blood stock', labelAr: 'مراجعة مخزون الإسعاف والدم', correct: true, linkedScreen: 'items', outcomeEn: 'Musa marks the clean batch code on your wrist tag.', outcomeAr: 'كتب موسى رمز الدفعة المضمونة على سوار المعصم.' },
          { id: 'b', labelEn: 'Rest quiet until pulse steadies', labelAr: 'الراحة بهدوء حتى يستقر النبض', correct: true, outcomeEn: 'Heart rate settles; you save energy for the next hit.', outcomeAr: 'استقر النبض واستعدت تركيزك للجولة القادمة.' }
        ]
      }
    ],
    jail: [
      {
        id: 'jail_counsel_01',
        titleEn: 'Advocate Rami · Bail Desk',
        titleAr: 'المحامي رامي · مكتب الكفالة',
        promptEn: '"Duty magistrate changes at the top of the hour. Keep your mouth shut and let my clerk post bond."',
        promptAr: '«يتبدل قاضي المناوبة على رأس الساعة. التزم الصمت ودع كاتبي يودع الكفالة.»',
        options: [
          { id: 'a', labelEn: 'Sign the power-of-attorney slip', labelAr: 'توقيع وكالة المحامي بهدوء', correct: true, linkedScreen: 'crimes', outcomeEn: 'Clerk stamps your release order ahead of the docket.', outcomeAr: 'ختم الكاتب أمر الإفراج قبل ازدحام جدول الجلسات.' },
          { id: 'b', labelEn: 'Sound out the cellblock runner', labelAr: 'استطلاع أخبار العنبر من المندوب', correct: true, linkedScreen: 'city', outcomeEn: 'Runner tips you off about an unguarded harbor lockup.', outcomeAr: 'أخبرك المندوب عن مستودع بلا حراسة قرب المرفأ.' }
        ]
      },
      {
        id: 'jail_veteran_02',
        titleEn: 'Old Karim · East Yard',
        titleAr: 'كريم القديم · الساحة الشرقية',
        promptEn: '"Rookies talk in the holding van; pros count camera blind spots on the ride in."',
        promptAr: '«المبتدئ يتكلم في عربة النقل، أما المحترف فيحفظ زوايا الكاميرات العمياء.»',
        options: [
          { id: 'a', labelEn: 'Memorize the patrol shift window', labelAr: 'حفظ توقيت تبديل الدوريات', correct: true, linkedScreen: 'crimes', outcomeEn: 'Next alley run gets a cleaner five-minute window.', outcomeAr: 'حصلت على نافذة حركة أوضح لعمليتك القادمة.' },
          { id: 'b', labelEn: 'Keep walking laps in the yard', labelAr: 'مواصلة المشي في الساحة بصمت', correct: true, outcomeEn: 'Guards ignore you completely while the clock ticks down.', outcomeAr: 'تجاهلك الحراس تماماً بينما يمضي وقت التوقيف.' }
        ]
      }
    ]
  };

  var state = {
    data: null,
    codexData: null,
    loading: false,
    loaded: true,
    codexLoading: false,
    codexLoaded: false,
    loadError: null,
    indices: { education: 0, jobs: 0, hospital: 0, jail: 0, drills: 0 },
    picks: {},
    quizAnswers: {},
    drillAnswers: {},
    jobChoices: {},
    dialogueBranches: {},
    openScreens: {},
    matrixOpen: false,
    matrixModule: 'all',
    matrixQuery: '',
    codexOpen: false,
    codexCluster: 'all',
    codexQuery: ''
  };

  function getDoc() {
    return globalObj.document || (typeof document !== 'undefined' ? document : null);
  }

  function isArabic() {
    var doc = getDoc();
    if (doc && doc.documentElement) {
      if (doc.documentElement.dir === 'rtl' || doc.documentElement.lang === 'ar') return true;
    }
    var g = globalObj.__zoneGame;
    return Boolean(g && g.state && g.state.lang === 'ar');
  }

  function copyDict() {
    return isArabic() ? COPY.ar : COPY.en;
  }

  function cleanText(val) {
    return String(val == null ? '' : val)
      .replace(/[\u2014\u2013]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function esc(val) {
    return cleanText(val).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] || c;
    });
  }

  function pickText(obj, enKey, arKey) {
    if (!obj) return '';
    var ar = isArabic();
    return cleanText((ar ? obj[arKey] : obj[enKey]) || obj[enKey] || obj[arKey] || '');
  }

  function formatScreenLabel(screenId) {
    var key = String(screenId || '').toLowerCase();
    var dict = isArabic() ? SCREEN_LABELS.ar : SCREEN_LABELS.en;
    return dict[key] || screenId || '';
  }

  function loadProgress() {
    try {
      var ls = globalObj.localStorage;
      if (!ls) return;
      var raw = ls.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.picks) {
        state.picks = parsed.picks;
      }
    } catch (_) {}
  }

  function saveProgress() {
    try {
      var ls = globalObj.localStorage;
      if (!ls) return;
      ls.setItem(STORAGE_KEY, JSON.stringify({ picks: state.picks }));
    } catch (_) {}
  }

  function pulseFeedback(kind) {
    try {
      var ah = globalObj.ZoneAudioHaptics;
      if (ah && typeof ah.play === 'function') {
        ah.play(kind || 'ui_tap');
      }
    } catch (_) {}
  }

  function navigateScreen(screenId) {
    if (!screenId) return;
    var g = globalObj.__zoneGame;
    if (g && typeof g.go === 'function') {
      g.go(screenId);
      return;
    }
    var doc = getDoc();
    if (!doc || !doc.querySelector) return;
    var btn = doc.querySelector('#zone-area-navigation button[data-zone-screen="' + screenId + '"]');
    if (btn && typeof btn.click === 'function') btn.click();
  }

  function detectContext() {
    var doc = getDoc();
    if (!doc) {
      return {
        screen: 'home',
        isAccountPage: false,
        isTutorialOpen: false,
        showEncounters: false,
        showMatrix: false,
        matrixHostType: 'none'
      };
    }

    var pathname = '';
    try {
      pathname = String((globalObj.location && globalObj.location.pathname) || '').toLowerCase();
    } catch (_) {}

    var body = doc.body;
    var isAccountPage = pathname.indexOf('account') >= 0 || Boolean(body && body.classList && body.classList.contains('zone-account'));

    var main = doc.getElementById('zone-main');
    var screen = 'home';
    if (main && main.getAttribute('data-zone-screen')) {
      screen = String(main.getAttribute('data-zone-screen')).toLowerCase();
    } else if (globalObj.__zoneGame && globalObj.__zoneGame.state && globalObj.__zoneGame.state.screen) {
      screen = String(globalObj.__zoneGame.state.screen).toLowerCase();
    }

    if (screen === 'job') screen = 'jobs';

    var tutPanel = doc.getElementById('zone-tutorial-panel');
    var isTutorialOpen = Boolean(tutPanel && !tutPanel.hidden);

    var isHomeScreen = !isAccountPage && screen === 'home';
    var showEncounters = !isHomeScreen && !isAccountPage && Boolean(ENCOUNTER_SCREENS[screen]);

    return {
      screen: screen,
      isAccountPage: isAccountPage,
      isTutorialOpen: isTutorialOpen,
      showEncounters: showEncounters,
      showMatrix: false,
      matrixHostType: 'none'
    };
  }

  function ensureStyles() {
    var doc = getDoc();
    if (!doc || !doc.head) return;
    if (doc.getElementById(STYLE_ID)) return;
    var style = doc.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '#' + ROOT_ID + ' {',
      '  order: 48;',
      '  box-sizing: border-box;',
      '  width: 100%;',
      '  max-width: 100%;',
      '  min-width: 0;',
      '  overflow-x: hidden;',
      '  margin-top: 6px;',
      '  font-family: var(--zwc-font-hand, "Rubik", "Cairo", sans-serif);',
      '  color: var(--zwc-ink, var(--t1, #1e1b18));',
      '}',
      '#' + ROOT_ID + ' * {',
      '  box-sizing: border-box;',
      '  max-width: 100%;',
      '  min-width: 0;',
      '}',
      '.zwe-vignette {',
      '  background: var(--zwc-card-bg, var(--panel, #1b1814));',
      '  border: 1.2px solid var(--zwc-border-strong, var(--border3, #3a332b));',
      '  border-radius: 8px;',
      '  padding: 8px 11px;',
      '  overflow-x: hidden;',
      '}',
      '.zwe-vignette > summary {',
      '  list-style: none;',
      '  cursor: pointer;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  flex-wrap: wrap;',
      '  font-size: 12.5px;',
      '  font-weight: 700;',
      '  min-height: 28px;',
      '}',
      '.zwe-vignette > summary::-webkit-details-marker { display: none; }',
      '.zwe-pill {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  padding: 2px 7px;',
      '  border-radius: 999px;',
      '  border: 1px solid var(--zwc-border, rgba(214,167,86,0.4));',
      '  background: var(--zwc-wash-gold, rgba(218,168,59,0.16));',
      '  color: var(--zwc-wash-gold-ink, var(--gold, #d6a756));',
      '  font-size: 11px;',
      '  font-weight: 700;',
      '}',
      '.zwe-body {',
      '  margin-top: 8px;',
      '  padding-top: 8px;',
      '  border-top: 1px dashed var(--zwc-ink-rule, rgba(255,255,255,0.14));',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 7px;',
      '}',
      '.zwe-prompt {',
      '  margin: 0;',
      '  font-size: 12.5px;',
      '  line-height: 1.4;',
      '}',
      '.zwe-options {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  gap: 6px;',
      '}',
      '.zwe-btn {',
      '  background: var(--zwc-btn-bg, var(--btn, #28231d));',
      '  color: var(--zwc-ink, var(--t1, #f3ecdc));',
      '  border: 1px solid var(--zwc-border-strong, var(--border3, #473d33));',
      '  border-radius: 6px;',
      '  padding: 5px 10px;',
      '  min-height: 32px;',
      '  font: inherit;',
      '  font-size: 12px;',
      '  font-weight: 700;',
      '  cursor: pointer;',
      '  text-align: start;',
      '}',
      '.zwe-btn[data-active="true"] {',
      '  border-color: var(--gold, #d6a756);',
      '  background: rgba(214,167,86,0.2);',
      '}',
      '.zwe-feedback {',
      '  padding: 6px 9px;',
      '  border-radius: 6px;',
      '  border-inline-start: 3px solid var(--gold, #d6a756);',
      '  background: rgba(0,0,0,0.18);',
      '  font-size: 12px;',
      '  line-height: 1.35;',
      '}',
      '@media (max-width: 680px) {',
      '  .zwe-btn { min-height: 44px; }',
      '}'
    ].join('\n');
    doc.head.appendChild(style);
  }

  function renderVignetteHtml(screenKey, c) {
    var list = STREET_VIGNETTES[screenKey] || [];
    if (!list.length) return '';
    var idx = ((state.indices[screenKey] % list.length) + list.length) % list.length;
    var item = list[idx];
    var pickedId = state.picks[item.id];
    var pickedOpt = null;
    for (var i = 0; i < (item.options || []).length; i++) {
      if (item.options[i].id === pickedId) pickedOpt = item.options[i];
    }

    var labelMap = {
      education: c.eduLabel,
      jobs: c.jobLabel,
      hospital: c.hospLabel,
      jail: c.jailLabel
    };
    var badgeLabel = labelMap[screenKey] || c.eduLabel;
    var ar = isArabic();
    var dirAttr = ar ? 'rtl' : 'ltr';
    var isOpen = Boolean(state.openScreens[screenKey]);

    var optsHtml = (item.options || []).map(function (opt) {
      var active = pickedId === opt.id ? 'true' : 'false';
      return '<button type="button" class="zwe-btn" data-zwe-act="vignette-pick" data-screen-key="' + esc(screenKey) + '" data-item="' + esc(item.id) + '" data-opt="' + esc(opt.id) + '" data-active="' + active + '">' + esc(pickText(opt, 'labelEn', 'labelAr')) + '</button>';
    }).join('');

    var outcomeHtml = '';
    if (pickedOpt) {
      var jumpHtml = pickedOpt.linkedScreen
        ? ' <button type="button" class="zwe-btn" data-zwe-act="go-screen" data-screen="' + esc(pickedOpt.linkedScreen) + '">' + esc(c.goBtn) + ' ' + esc(formatScreenLabel(pickedOpt.linkedScreen)) + '</button>'
        : '';
      outcomeHtml = '<div class="zwe-feedback">' + esc(pickText(pickedOpt, 'outcomeEn', 'outcomeAr')) + jumpHtml + '</div>';
    }

    return '<details class="zwe-vignette" dir="' + dirAttr + '" data-zwe-screen="' + esc(screenKey) + '"' + (isOpen ? ' open' : '') + '>' +
      '<summary data-zwe-summary="' + esc(screenKey) + '">' +
        '<span><span class="zwe-pill">' + esc(badgeLabel) + '</span> ' + esc(pickText(item, 'titleEn', 'titleAr')) + '</span>' +
        '<bdi class="zwe-pill">' + (pickedOpt ? esc(c.solvedTag) + ' · ' : '') + (idx + 1) + '/' + list.length + '</bdi>' +
      '</summary>' +
      '<div class="zwe-body">' +
        '<p class="zwe-prompt">' + esc(pickText(item, 'promptEn', 'promptAr')) + '</p>' +
        '<div class="zwe-options">' +
          optsHtml +
          '<button type="button" class="zwe-btn" data-zwe-act="page" data-track="' + esc(screenKey) + '" data-dir="1">' + esc(c.nextBtn) + '</button>' +
        '</div>' +
        outcomeHtml +
      '</div>' +
    '</details>';
  }

  function removeNodeById(id) {
    var doc = getDoc();
    if (!doc) return;
    var el = doc.getElementById(id);
    if (el && el.parentElement) {
      el.parentElement.removeChild(el);
    }
  }

  function handleContainerClick(ev) {
    var t = ev && ev.target;
    if (!t || typeof t.closest !== 'function') return;

    var sumEl = t.closest('summary[data-zwe-summary]');
    if (sumEl) {
      var sKey = sumEl.getAttribute('data-zwe-summary');
      if (sKey) {
        var det = sumEl.parentElement;
        var willOpen = det ? !det.hasAttribute('open') : !state.openScreens[sKey];
        state.openScreens[sKey] = willOpen;
      }
      return;
    }

    var btn = t.closest('[data-zwe-act]');
    if (!btn) return;
    var act = btn.getAttribute('data-zwe-act');
    if (act === 'page') {
      ev.preventDefault();
      var track = btn.getAttribute('data-track') || 'education';
      var dir = Number(btn.getAttribute('data-dir')) || 1;
      state.indices[track] = (state.indices[track] || 0) + dir;
      state.openScreens[track] = true;
      pulseFeedback('ui_tap');
      render();
    } else if (act === 'vignette-pick') {
      ev.preventDefault();
      var scrKey = btn.getAttribute('data-screen-key') || 'education';
      var itemId = btn.getAttribute('data-item');
      var optId = btn.getAttribute('data-opt');
      if (itemId && optId) {
        state.picks[itemId] = optId;
        state.openScreens[scrKey] = true;
        if (scrKey === 'education') state.quizAnswers[itemId] = optId;
        else if (scrKey === 'jobs') state.jobChoices[itemId] = optId;
        else state.dialogueBranches[itemId] = optId;
        saveProgress();
        pulseFeedback('ui_confirm');
        render();
      }
    } else if (act === 'quiz-pick') {
      var courseId = btn.getAttribute('data-course');
      var qOpt = btn.getAttribute('data-opt');
      if (courseId && qOpt) {
        state.quizAnswers[courseId] = qOpt;
        state.picks[courseId] = qOpt;
        saveProgress();
        render();
      }
    } else if (act === 'job-pick') {
      var scId = btn.getAttribute('data-scenario');
      var chId = btn.getAttribute('data-choice');
      if (scId && chId) {
        state.jobChoices[scId] = chId;
        state.picks[scId] = chId;
        saveProgress();
        render();
      }
    } else if (act === 'enc-pick') {
      var encId = btn.getAttribute('data-enc');
      var brId = btn.getAttribute('data-branch');
      if (encId && brId) {
        state.dialogueBranches[encId] = brId;
        state.picks[encId] = brId;
        saveProgress();
        render();
      }
    } else if (act === 'go-screen') {
      ev.preventDefault();
      navigateScreen(btn.getAttribute('data-screen'));
    }
  }

  function render() {
    var doc = getDoc();
    if (!doc) return;
    if (doc.querySelector && doc.querySelector('x-dc')) return;

    removeNodeById(MATRIX_ID);
    removeNodeById(LEGACY_MATRIX_ID);
    removeNodeById(ROOT_ID);
    return;

    var ctx = detectContext();
    if (!ctx.showEncounters) {
      removeNodeById(ROOT_ID);
      return;
    }

    ensureStyles();
    var main = doc.getElementById('zone-main');
    if (!main) return;

    var rootEl = doc.getElementById(ROOT_ID);
    if (!rootEl || rootEl.parentElement !== main) {
      removeNodeById(ROOT_ID);
      rootEl = doc.createElement('section');
      rootEl.id = ROOT_ID;
      rootEl.setAttribute('aria-label', 'Street Vignette');
      rootEl.addEventListener('click', handleContainerClick);
      main.appendChild(rootEl);
    }

    var c = copyDict();
    var html = renderVignetteHtml(ctx.screen, c);
    if (!html) {
      removeNodeById(ROOT_ID);
      return;
    }

    if (rootEl.__zweLastHtml !== html) {
      rootEl.__zweLastHtml = html;
      rootEl.innerHTML = html;
    }
  }

  function loadCodexData() {
    state.codexLoaded = true;
    state.codexLoading = false;
    return Promise.resolve(state.codexData);
  }

  function loadData() {
    state.loaded = true;
    state.loading = false;
    return Promise.resolve(state.data);
  }

  function boot() {
    var doc = getDoc();
    if (!doc) return;
    loadProgress();

    var scheduled = false;
    var schedule = function () {
      if (scheduled) return;
      scheduled = true;
      var raf = globalObj.requestAnimationFrame || function (fn) { return globalObj.setTimeout(fn, 16); };
      raf(function () {
        scheduled = false;
        render();
      });
    };

    if (typeof globalObj.addEventListener === 'function') {
      globalObj.addEventListener('zone:render', schedule, { passive: true });
      globalObj.addEventListener('popstate', schedule);
    }

    try {
      if (typeof globalObj.MutationObserver === 'function') {
        var obs = new globalObj.MutationObserver(schedule);
        obs.observe(doc.documentElement, {
          attributes: true,
          attributeFilter: ['lang', 'dir', 'data-theme']
        });
        var mainNode = doc.getElementById('zone-main');
        if (mainNode) {
          obs.observe(mainNode, { attributes: true, attributeFilter: ['data-zone-screen'], childList: false });
        }
      }
    } catch (_) {}

    schedule();
  }

  var api = {
    ROOT_ID: ROOT_ID,
    MATRIX_ID: MATRIX_ID,
    DATA_URL: DATA_URL,
    CODEX_URL: CODEX_URL,
    setData: function (data) {
      state.data = data;
      state.loaded = Boolean(data);
      render();
      return data;
    },
    setCodexData: function (codexData) {
      state.codexData = codexData;
      state.codexLoaded = Boolean(codexData);
      render();
      return state.codexData;
    },
    getState: function () { return state; },
    detectContext: detectContext,
    loadData: loadData,
    loadCodexData: loadCodexData,
    render: render,
    boot: boot
  };

  globalObj.ZoneWorldEncounters = api;

  var doc = getDoc();
  if (doc) {
    if (doc.readyState === 'loading') {
      doc.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
      boot();
    }
  }

  return api;
});
