/* ZONE Syndicate Crime MMO - Unified Gameplay Fixes, 409 Auto-Retry & EN->AR Error Localizer (v187)
 * Preserves index.html <body> SHA-256 lock while patching runtime gameplay state, RTL copy,
 * combat odds clamping, casino log attribution, safehouse routing, and gym SVG path sync. */
(function (global) {
  'use strict';

  const isLiveHttpBrowser = () => {
    try {
      return (
        typeof window !== 'undefined' &&
        typeof document !== 'undefined' &&
        !window.__zoneUnitTest &&
        /^https?:$/i.test(String(window.location?.protocol || ''))
      );
    } catch (_) {
      return false;
    }
  };

  const getLang = () => {
    try {
      const g = global.__zoneGame;
      if (g && g.state && g.state.lang) return g.state.lang === 'ar' ? 'ar' : 'en';
      if (typeof document !== 'undefined') {
        const dl = document.documentElement.getAttribute('lang') || document.documentElement.lang;
        if (dl && dl.toLowerCase().startsWith('ar')) return 'ar';
        if (document.documentElement.dir === 'rtl') return 'ar';
      }
    } catch (_) {}
    return 'en';
  };

  // Feature name translations for server level-gate messages
  const FEATURE_AR = {
    'city dump': 'مكب المدينة',
    'daily spin wheels': 'عجلات الحظ اليومية',
    'personal bazaars': 'البازارات الشخصية',
    '2-player direct trades': 'التبادل المباشر بين اللاعبين',
    'npc fixer contracts': 'عقود وكلاء المهام',
    'player companies': 'شركات اللاعبين',
    'bank term cds': 'شهادات الإيداع البنكية',
    'stock exchange': 'بورصة الأسهم',
    'international airport flights': 'رحلات المطار الدولي',
    'casino floor & daily spin wheels': 'صالة الكازينو وعجلات الحظ اليومية',
  };

  const translateFeature = (feat) => {
    const k = String(feat || '').trim().toLowerCase();
    return FEATURE_AR[k] || feat;
  };

  const EXACT_AR_ERRORS = {
    'action unavailable.': 'الإجراء غير متاح حالياً.',
    'action rejected by server.': 'رفض الخادم تنفيذ الإجراء.',
    'action failed.': 'فشل تنفيذ الإجراء.',
    'invalid server response.': 'استجابة غير صالحة من الخادم.',
    'network error.': 'خطأ في الاتصال بالشبكة.',
    'request failed.': 'فشل الطلب. حاول مجدداً.',
    'insufficient cash.': 'النقد غير كافٍ.',
    'not enough cash.': 'النقد غير كافٍ.',
    'insufficient energy.': 'الطاقة غير كافية.',
    'not enough energy.': 'الطاقة غير كافية.',
    'not enough energy to train.': 'طاقتك لا تكفي للتدريب.',
    'insufficient nerve.': 'الجرأة غير كافية.',
    'not enough nerve.': 'الجرأة غير كافية.',
    'insufficient points.': 'النقاط غير كافية.',
    'not enough points.': 'النقاط غير كافية.',
    'insufficient respect.': 'الاحترام غير كافٍ.',
    'insufficient job points.': 'نقاط العمل غير كافية.',
    'you do not own this item.': 'لا تملك هذا العنصر.',
    'you do not own this armor item.': 'لا تملك هذا الدرع.',
    'this item is not equipped.': 'هذا العنصر غير مجهّز حالياً.',
    'this item cannot be consumed.': 'لا يمكن استهلاك هذا العنصر.',
    'only owned weapons or armor can be equipped.': 'يمكن تجهيز الأسلحة أو الدروع المملوكة فقط.',
    'only weapons or armor can be unequipped.': 'يمكن نزع الأسلحة أو الدروع فقط.',
    'only owned weapons can be equipped in weapon slots.': 'يمكن وضع الأسلحة المملوكة فقط في خانات الأسلحة.',
    'only armor items can be equipped in armor slots.': 'يمكن وضع الدروع فقط في خانات الدروع.',
    'only tactical grenades or weapons can be equipped in the temporary slot.': 'يمكن تجهيز القنابل التكتيكية أو الأسلحة فقط في الخانة المؤقتة.',
    'only owned melee weapons or blades can be equipped in the melee slot.': 'يمكن تجهيز الأسلحة البيضاء المملوكة فقط في خانة القتال القريب.',
    'ranked war bonus weapons cannot be placed in the temporary grenade slot.': 'لا يمكن وضع أسلحة الحرب المصنفة في خانة القنابل المؤقتة.',
    'your resources are full. the item has been kept.': 'مواردك ممتلئة بالفعل. تم الاحتفاظ بالعنصر.',
    'you already live at this property.': 'أنت تسكن بالفعل في هذا العقار.',
    'this listing is no longer published.': 'لم يعد هذا العرض منشوراً في السوق.',
    'this listing is sold out.': 'نفد مخزون هذا العرض.',
    'the market price changed. refresh and try again.': 'تغيّر سعر السوق. تم التحديث، حاول مجدداً.',
    'a current market price is required.': 'يجب تحديث سعر السوق الحالي قبل الشراء.',
    'honor bar has already been claimed.': 'تم استلام شارة الشرف هذه بالفعل.',
    'all available honor bars have been claimed.': 'تم استلام جميع شارات الشرف المتاحة.',
    'daily contract is not complete yet.': 'لم يكتمل الهدف اليومي بعد.',
    'daily contract has already been claimed.': 'تم استلام مكافأة الهدف اليومي بالفعل.',
    'mission already claimed.': 'تم استلام مكافأة هذه المهمة بالفعل.',
    'mission is not complete yet.': 'لم تكتمل متطلبات هذه المهمة بعد.',
    'this find has already gone.': 'تم التقاط هذه الغنيمة بالفعل.',
    'city dispatch unavailable.': 'نشرة المدينة غير متاحة حالياً.',
    'you are in jail.': 'أنت في السجن حالياً.',
    'you are in hospital.': 'أنت في المستشفى حالياً.',
    'you are currently hospitalized.': 'أنت تتلقى العلاج في المستشفى حالياً.',
    'you are currently in jail.': 'أنت محتجز في السجن حالياً.',
    'you are traveling.': 'أنت في رحلة سفر حالياً.',
    'travel action failed.': 'فشل إجراء السفر.',
    'faction action failed.': 'فشل إجراء العائلة.',
    'revive failed.': 'فشل الإنعاش الطبي.',
    'bounty placement failed.': 'فشل وضع المكافأة على الهدف.',
    'mail dispatch failed.': 'فشل إرسال البريد المشفر.',
    'unable to connect. please try again.': 'تعذر الاتصال بالخادم. حاول مجدداً.',
    'only the faction leader or co-leader can toggle open recruitment.': 'يحق لزعيم العائلة أو نائبه فقط تغيير حالة التجنيد.',
    'cannot send empty message.': 'لا يمكن إرسال رسالة فارغة.',
    'sign in to continue.': 'سجّل الدخول للمتابعة.',
    'unauthorized.': 'يلزم تسجيل الدخول للمتابعة.',
  };

  function ZoneLocalizeError(msg, langOverride) {
    const raw = msg instanceof Error ? msg.message : String(msg == null ? '' : msg);
    const trimmed = raw.trim();
    if (!trimmed) {
      return (langOverride || getLang()) === 'ar' ? 'تعذر تنفيذ الإجراء.' : 'Action unavailable.';
    }
    const lang = langOverride || getLang();
    if (lang !== 'ar') return trimmed;

    // Already predominantly Arabic -> return as-is
    if (/[\u0600-\u06FF]/.test(trimmed) && !/[A-Za-z]{4,}/.test(trimmed.replace(/XP|HP|API|CD|NPC|PvP|Lv/gi, ''))) {
      return trimmed;
    }

    const lower = trimmed.toLowerCase();
    if (EXACT_AR_ERRORS[lower]) return EXACT_AR_ERRORS[lower];

    // Pattern: Locked: Reach Level X to unlock Feature (Current: Lv Y).
    let m = trimmed.match(/^Locked:\s*Reach\s+Level\s+(\d+)\s+to\s+unlock\s+(.+?)(?:\s*\(Current:\s*Lv\s*(\d+)\))?\.?$/i);
    if (m) {
      const req = m[1];
      const feat = translateFeature(m[2]);
      const cur = m[3] ? ` (مستواك الحالي: م ${m[3]})` : '';
      return `مغلق: يتطلب الوصول إلى المستوى ${req} لفتح ${feat}${cur}.`;
    }

    // Pattern: Feature unlocks at Level X.
    m = trimmed.match(/^(.+?)\s+unlocks?\s+at\s+Level\s+(\d+)\.?$/i);
    if (m) {
      return `مغلق: تُفتح ميزة ${translateFeature(m[1])} عند المستوى ${m[2]}.`;
    }

    // Pattern: Need $X cash to spin the ...
    m = trimmed.match(/^Need\s+\$?([\d,]+)\s+cash\s+to\s+spin\s+the\s+(.+?)\.?$/i);
    if (m) {
      return `تحتاج \u2066$${m[1]}\u2069 نقداً لتدوير ${m[2]}.`;
    }

    // Pattern: Not enough cash for X.
    m = trimmed.match(/^Not enough cash(?:\s+for\s+(.+?))?\.?$/i);
    if (m) {
      return m[1] ? `النقد غير كافٍ لشراء ${m[1]}.` : 'النقد غير كافٍ لإتمام الإجراء.';
    }

    // Pattern: Insufficient bankroll for ...
    m = trimmed.match(/^Insufficient bankroll for\s+\$?([\d,]+)\s*(.*)$/i);
    if (m) {
      return `رصيدك النقدي غير كافٍ لرهان \u2066$${m[1]}\u2069.`;
    }

    // Pattern: Wheel of X is still spinning down (Ns remaining).
    m = trimmed.match(/^Wheel of\s+(\w+)\s+is still spinning down\s*\((\d+)s\s+remaining\)\.?$/i);
    if (m) {
      return `العجلة في فترة تهدئة (متبقي \u2066${m[2]}ث\u2069).`;
    }

    // Pattern: Cooldown active (Xs / Xm remaining)
    m = trimmed.match(/cooldown|wait\s+(\d+)\s*s|(\d+)\s*s\s+remaining/i);
    if (m) {
      const secs = m[1] || m[2];
      return secs ? `الميزة في فترة تهدئة (متبقي \u2066${secs}ث\u2069).` : 'الميزة في فترة تهدئة. حاول بعد قليل.';
    }

    // Pattern: Overdose
    if (/overdose/i.test(trimmed)) {
      return 'جرعة زائدة! تم نقلك إلى المستشفى واستُنفدت الطاقة.';
    }

    // Pattern: HTTP 409 / Conflict / Version mismatch / State changed
    if (/409|conflict|version|stale|changed\.?\s*refresh/i.test(trimmed)) {
      return 'تم تحديث حالتك على الخادم. جارٍ المزامنة، أعد المحاولة.';
    }

    // Pattern: Invalid loadout slot / Unknown item
    m = trimmed.match(/^Invalid loadout slot:\s*(.+)$/i);
    if (m) return `خانة عتاد غير صالحة: ${m[1]}.`;

    m = trimmed.match(/^You do not own\s+(.+?)\.?$/i);
    if (m) return `لا تملك العنصر: ${m[1]}.`;

    m = trimmed.match(/^(.+?)\s+belongs in the\s+(\w+)\s+armor slot\.?$/i);
    if (m) return `هذا الدرع مخصص لخانة (${m[2]}) فقط.`;

    // Pattern: Loan cap / Duke overdue
    if (/duke.*enforcers.*overdue/i.test(trimmed)) {
      return 'رجـال ديوك يطالبونك بسداد القرض المتأخر (أكثر من 72 ساعة) أولاً.';
    }
    m = trimmed.match(/^Loan exceeds Duke credit cap of\s+\$?([\d,]+)\s+for\s+Level\s+(\d+)/i);
    if (m) {
      return `يتجاوز القرض سقف ائتمان ديوك (\u2066$${m[1]}\u2069 للمستوى ${m[2]}).`;
    }

    // Pattern: Usage: /me <action> or Unknown command
    if (/^Usage:\s*\/me/i.test(trimmed)) return 'الاستخدام: /me <الحركة>';
    m = trimmed.match(/^Unknown command:\s*(.+)$/i);
    if (m) return `أمر غير معروف: ${m[1]}`;

    // Generic English fallback phrases
    if (/insufficient|not enough/i.test(trimmed)) {
      if (/energy/i.test(trimmed)) return 'الطاقة غير كافية لتنفيذ هذا الإجراء.';
      if (/nerve/i.test(trimmed)) return 'الجرأة غير كافية لتنفيذ هذا الإجراء.';
      if (/cash|money|funds|bank/i.test(trimmed)) return 'الرصيد النقدي غير كافٍ لتنفيذ هذا الإجراء.';
      if (/point/i.test(trimmed)) return 'النقاط غير كافية لتنفيذ هذا الإجراء.';
      if (/respect/i.test(trimmed)) return 'الاحترام غير كافٍ لتنفيذ هذا الإجراء.';
      return 'الموارد غير كافية لتنفيذ هذا الإجراء.';
    }
    if (/already claimed|already collected/i.test(trimmed)) {
      return 'تم استلام هذه المكافأة بالفعل.';
    }
    if (/jail/i.test(trimmed)) return 'لا يمكن تنفيذ هذا الإجراء أثناء وجودك في السجن.';
    if (/hospital/i.test(trimmed)) return 'لا يمكن تنفيذ هذا الإجراء أثناء وجودك في المستشفى.';
    if (/travel|flight|abroad/i.test(trimmed)) return 'لا يمكن تنفيذ هذا الإجراء أثناء السفر.';
    if (/level\s+(\d+)/i.test(trimmed)) {
      const lm = trimmed.match(/level\s+(\d+)/i);
      return `يتطلب هذا الإجراء الوصول إلى المستوى ${lm[1]}.`;
    }
    if (/rate limit|too many requests/i.test(trimmed)) {
      return 'طلبات كثيرة جداً. انتظر لحظة ثم حاول مجدداً.';
    }
    if (/401|403|unauth|forbidden/i.test(trimmed)) {
      return 'يلزم تسجيل الدخول أو تجديد الجلسة للمتابعة.';
    }
    if (/500|502|503|504|unavailable|timeout/i.test(trimmed)) {
      return 'الخادم مشغول مؤقتاً. حاول مجدداً بعد لحظات.';
    }

    return trimmed;
  }

  global.ZoneLocalizeError = ZoneLocalizeError;

  // --- BUG-07 Fixture Matcher (live HTTP browser ONLY; NEVER Node test-client.mjs) ---
  const DEBUG_FIXTURE_ID_RE = /omar[-_]?(beta[-_]?)?blade/i;
  const DEBUG_FIXTURE_NAME_RE = /omar\s*(beta\s*)?blade|نصل\s*عمر(\s*التجريبي)?/i;

  function isDebugFixtureItem(id, name) {
    return (
      (id && DEBUG_FIXTURE_ID_RE.test(String(id))) ||
      (name && DEBUG_FIXTURE_NAME_RE.test(String(name)))
    );
  }

  function stripClientFixtures(game) {
    if (!isLiveHttpBrowser() || !game || !game.p) return;
    if (game.p.inv && typeof game.p.inv === 'object') {
      for (const key of Object.keys(game.p.inv)) {
        if (DEBUG_FIXTURE_ID_RE.test(key)) delete game.p.inv[key];
      }
    }
    if (typeof game.p.equip === 'string' && DEBUG_FIXTURE_ID_RE.test(game.p.equip)) {
      game.p.equip = null;
    }
    if (Array.isArray(game.market)) {
      game.market = game.market.filter((row) => !isDebugFixtureItem(row?.item, row?.name));
    }
  }

  // --- Gym SVG Path Sync (Cross-shard from Shard 4) ---
  // Crisp Yoga / Agility balance silhouette for Dexterity (512x512 viewBox)
  const YOGA_DEX_SVG_PATH =
    'M256 64a42 42 0 1 1 0 84 42 42 0 0 1 0-84zm-96 138c20-18 48-24 96-24s76 6 96 24l46 46a18 18 0 1 1-26 26l-38-38-18 72 64 48a18 18 0 0 1-11 32H143a18 18 0 0 1-11-32l64-48-18-72-38 38a18 18 0 1 1-26-26l46-46zm-44 226h280a18 18 0 1 1 0 36H116a18 18 0 1 1 0-36z';
  const STR_FALLBACK_SVG_PATH =
    'M96 184h44v144H96V184zm-44 36h32v72H52v-72zm320-36h44v144h-44V184zm56 36h32v72h-32v-72zM152 234h208v44H152v-44z';

  function syncGymSvgPaths() {
    if (typeof document === 'undefined') return;
    const g = global.__zoneGame;
    const activeStation = g?.state?.gymStation || 'str';
    const paths = document.querySelectorAll('.zone-gym-station-icon path');
    for (let i = 0; i < paths.length; i++) {
      const pathEl = paths[i];
      const dzp = (pathEl.getAttribute('data-zone-path') || '').trim();
      if (activeStation === 'dex') {
        if (pathEl.getAttribute('d') !== YOGA_DEX_SVG_PATH) {
          pathEl.setAttribute('d', YOGA_DEX_SVG_PATH);
        }
      } else if (dzp && dzp !== 'M0 0' && dzp.indexOf('{{') === -1 && /^[Mm]/.test(dzp)) {
        if (pathEl.getAttribute('d') !== dzp) {
          pathEl.setAttribute('d', dzp);
        }
      } else {
        const curD = (pathEl.getAttribute('d') || '').trim();
        if (!curD || curD === 'M0 0') {
          pathEl.setAttribute('d', STR_FALLBACK_SVG_PATH);
        }
      }
    }
  }

  // --- BUG-03: Compact Active Residence CTA Enhancement ---
  function enhanceCurrentPropertyStrip() {
    if (typeof document === 'undefined') return;
    const main = document.getElementById('zone-main');
    if (!main || main.getAttribute('data-zone-screen') !== 'properties') return;
    const strip = main.querySelector('.zone-current-property');
    if (!strip) return;
    const g = global.__zoneGame;
    const lang = getLang();
    const activePropId = g?.p?.prop || 'shack';
    let cta = strip.querySelector('[data-zgf-enter-active="1"]');
    if (!cta) {
      cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'zone-action-primary zgf-enter-active-safehouse';
      cta.setAttribute('data-zgf-enter-active', '1');
      cta.style.cssText = 'margin-inline-start:auto;flex:0 0 auto;min-height:36px;padding:6px 12px;font-size:12px;font-weight:700;border-radius:6px;white-space:nowrap;';
      cta.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const game = global.__zoneGame;
        if (game && typeof game.enterSafehouse === 'function') {
          game.enterSafehouse(game.p?.prop || 'shack');
        }
      });
      strip.appendChild(cta);
    }
    const label = lang === 'ar' ? 'ادخل المخبأ النشط' : 'Enter Active Safehouse';
    if (cta.textContent !== label) cta.textContent = label;
    cta.setAttribute('data-prop-id', activePropId);
  }

  // --- Casino Log Copy Map (BUG-06) ---
  const CASINO_LOG_TEMPLATES = {
    en: {
      blackjack: { win: 'Won {cash} at Blackjack 21.', lose: 'Lost {cash} at Blackjack 21.' },
      roulette: { win: 'Won {cash} at European Roulette.', lose: 'Lost {cash} at European Roulette.' },
      slots: { win: 'Won {cash} at Syndicate Slots.', lose: 'Lost {cash} at Syndicate Slots.' },
      highlow: { win: 'Won {cash} at High-Low.', lose: 'Lost {cash} at High-Low.' },
    },
    ar: {
      blackjack: { win: 'كسبت \u2066{cash}\u2069 في بلاك جاك 21.', lose: 'خسرت \u2066{cash}\u2069 في بلاك جاك 21.' },
      roulette: { win: 'كسبت \u2066{cash}\u2069 في الروليت الأوروبي.', lose: 'خسرت \u2066{cash}\u2069 في الروليت الأوروبي.' },
      slots: { win: 'كسبت \u2066{cash}\u2069 في ماكينات الجائزة الكبرى.', lose: 'خسرت \u2066{cash}\u2069 في ماكينات الحظ.' },
      highlow: { win: 'كسبت \u2066{cash}\u2069 في أعلى-أدنى.', lose: 'خسرت \u2066{cash}\u2069 في أعلى-أدنى.' },
    },
  };

  function formatCasinoLogText(entry, lang) {
    if (!entry || (entry.k !== 'casinoWin' && entry.k !== 'casinoLose')) return null;
    const gameKey = entry.a && entry.a.game;
    if (!gameKey || gameKey === 'highlow') return null;
    const langSet = CASINO_LOG_TEMPLATES[lang === 'ar' ? 'ar' : 'en'] || CASINO_LOG_TEMPLATES.en;
    const table = langSet[gameKey];
    if (!table) return null;
    const tpl = entry.k === 'casinoWin' ? table.win : table.lose;
    const cashVal = entry.a && entry.a.cash != null ? String(entry.a.cash) : '$0';
    return tpl.replace('{cash}', cashVal);
  }

  // --- Clamp Attack Win Probability to 5%..99% (BUG-09) ---
  function clampPowerRatio(rawPowerRatio) {
    const numVal = parseFloat(String(rawPowerRatio == null ? '100' : rawPowerRatio).replace(/[^0-9.\-]/g, ''));
    const ratio = Number.isFinite(numVal) && numVal > 0 ? numVal / 100 : 1.0;
    const winPct = Math.max(5, Math.min(99, Math.round((ratio / (1 + ratio)) * 100)));
    return winPct + '%';
  }

  // --- Main Runtime Patch Installer ---
  function installPatches(game) {
    if (!game || game.__zoneGameplayFixesInstalled) return false;
    game.__zoneGameplayFixesInstalled = true;

    // 1. Wrap serverError() -> ZoneLocalizeError (BUG-11)
    if (typeof game.serverError === 'function') {
      const origServerError = game.serverError.bind(game);
      game.serverError = function (error) {
        const res = origServerError(error);
        const lang = this.state?.lang === 'ar' ? 'ar' : 'en';
        return ZoneLocalizeError(res || error, lang);
      };
    }

    // 2. Wrap loadGameplay() to clear stale gameplayError on success (BUG-01)
    if (typeof game.loadGameplay === 'function') {
      const origLoadGameplay = game.loadGameplay.bind(game);
      game.loadGameplay = async function () {
        const res = await origLoadGameplay.apply(this, arguments);
        if (this.gameplayReady) {
          this.gameplayError = '';
          stripClientFixtures(this);
        }
        return res;
      };
    }

    // 3. Wrap applyGameplay() to capture server loadout snapshot & strip fixtures (BUG-02 & BUG-07)
    if (typeof game.applyGameplay === 'function') {
      const origApplyGameplay = game.applyGameplay.bind(game);
      game.applyGameplay = function (snapshot) {
        if (snapshot && snapshot.loadout) {
          this._lastServerLoadout = snapshot.loadout;
        }
        if (snapshot && snapshot.state) {
          this.gameplayError = '';
        }
        const out = origApplyGameplay.apply(this, arguments);
        stripClientFixtures(this);
        return out;
      };
    }

    // 4. Wrap gameplayAction() with automatic HTTP 409 retry once & stale error clear (BUG-01 & BUG-02)
    if (typeof game.gameplayAction === 'function') {
      const origGameplayAction = game.gameplayAction.bind(game);
      game.gameplayAction = async function (action, id = '', expectedPrice) {
        // Clear any stale transient error before retrying a live gameplay mutation
        if (this.gameplayReady && this.runtimeConnection !== 'offline') {
          this.gameplayError = '';
        }
        try {
          const snap = await origGameplayAction(action, id, expectedPrice);
          this.gameplayError = '';
          return snap;
        } catch (err) {
          const msg = String(err?.message || '');
          const isVersionConflict =
            err?.status === 409 ||
            /409|version|conflict|stale|out of date|changed\.\s*refresh/i.test(msg);
          if (isVersionConflict && !this._zgfRetrying409) {
            this._zgfRetrying409 = true;
            try {
              this.gameplayBusy = false;
              this.gameplayError = '';
              await this.loadGameplay();
              const retrySnap = await origGameplayAction(action, id, expectedPrice);
              this.gameplayError = '';
              return retrySnap;
            } finally {
              this._zgfRetrying409 = false;
            }
          }
          throw err;
        }
      };
    }

    // 5. Wrap go() to clear stale gameplayError & auto-recover Missions screen (BUG-01)
    if (typeof game.go === 'function') {
      const origGo = game.go.bind(game);
      game.go = function (screen) {
        if (this.runtimeConnection !== 'offline') {
          this.gameplayError = '';
        }
        const out = origGo.apply(this, arguments);
        if (screen === 'missions' && isLiveHttpBrowser() && !this.gameplayReady && !this._gameplayLoad) {
          setTimeout(() => {
            if (!this.gameplayReady && !this._gameplayLoad && typeof this.loadGameplay === 'function') {
              this.loadGameplay().then(() => this.forceUpdate()).catch(() => {});
            }
          }, 350);
        }
        requestAnimationFrame(() => {
          syncGymSvgPaths();
          enhanceCurrentPropertyStrip();
        });
        return out;
      };
    }

    // 6. Wrap enterSafehouse() & safehouseAction() (BUG-03)
    if (typeof game.enterSafehouse === 'function') {
      const origEnterSafehouse = game.enterSafehouse.bind(game);
      game.enterSafehouse = function (id) {
        this._safehouseSig = '';
        if (this.state?.screen !== 'properties') {
          this.setState({ screen: 'properties', safehouseId: id }, () => {
            if (typeof this.syncRoute === 'function') this.syncRoute('properties');
            if (typeof this.pushSafehouse === 'function') this.pushSafehouse();
            requestAnimationFrame(() => {
              const frame = document.getElementById('zone-safehouse-frame');
              frame?.scrollIntoView({ block: 'start', behavior: 'smooth' });
              frame?.focus?.({ preventScroll: true });
            });
          });
          return;
        }
        const out = origEnterSafehouse(id);
        requestAnimationFrame(() => {
          const frame = document.getElementById('zone-safehouse-frame');
          frame?.scrollIntoView({ block: 'start', behavior: 'smooth' });
        });
        return out;
      };
    }

    if (typeof game.safehouseAction === 'function') {
      const origSafehouseAction = game.safehouseAction.bind(game);
      game.safehouseAction = function (action) {
        if (action === 'exit') {
          this.setState({ safehouseId: null });
          return;
        }
        const owned = Array.isArray(this.p?.ownedProperties)
          ? this.p.ownedProperties.includes(this.state?.safehouseId)
          : !!this.p?.ownedProperties?.[this.state?.safehouseId];
        const lang = this.state?.lang === 'ar' ? 'ar' : 'en';
        if (!owned && action !== 'exit') {
          return origSafehouseAction(action);
        }
        if (action === 'lounge') {
          const curHappy = typeof this.cur === 'function' ? this.cur('happy') : Number(this.p?.happy || 0);
          const maxHappy = typeof this.maxOf === 'function' ? this.maxOf('happy') : Number(this.p?.maxHappy || 100);
          const mult = (1 + Math.log1p(curHappy / 500) * 0.35).toFixed(2);
          const msg =
            lang === 'ar'
              ? `استراحة المخبأ: السعادة \u2066${curHappy}/${maxHappy}\u2069 · مضاعف تدريب النادي \u2066×${mult}\u2069. أنت مسترخٍ داخل مخبئك.`
              : `Safehouse Lounge: Happiness ${curHappy}/${maxHappy} · Gym boost ×${mult}. Resting inside your safehouse.`;
          if (typeof this.toast === 'function') this.toast(msg);
          return;
        }
        if (action === 'vault') {
          this.setState({ safehouseId: null }, () => {
            const vaultSec = document.getElementById('zone-torn-route-section');
            if (this.state?.screen === 'properties' && vaultSec && vaultSec.offsetHeight > 0) {
              vaultSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else if (typeof this.go === 'function') {
              this.go('bank');
            }
          });
          return;
        }
        if (action === 'armory') {
          if (typeof this.go === 'function') this.go('items');
          return;
        }
        return origSafehouseAction(action);
      };
    }

    // 7. Wrap applyServerPlayer() & claimPlayerReward() (BUG-04: real-time Daily streak sync, zero $0 ghost claim)
    if (typeof game.applyServerPlayer === 'function') {
      const origApplyServerPlayer = game.applyServerPlayer.bind(game);
      game.applyServerPlayer = function (pl) {
        const prevDay = this._zgfLastLoginDay;
        const prevStreak = this._zgfLastLoginStreak;
        const out = origApplyServerPlayer.apply(this, arguments);
        if (pl && typeof pl === 'object') {
          const nextDay = pl.last_login_day || null;
          const nextStreak = Number(pl.login_streak ?? prevStreak ?? 0);
          const changed =
            (nextDay && nextDay !== prevDay) ||
            (Number.isFinite(nextStreak) && prevStreak !== undefined && nextStreak !== prevStreak);
          this._zgfLastLoginDay = nextDay;
          this._zgfLastLoginStreak = nextStreak;
          if (changed && this.modulePanel && typeof this.loadPlayerActivity === 'function' && !this.moduleBusy) {
            setTimeout(() => {
              if (!this.moduleBusy && typeof this.loadPlayerActivity === 'function') {
                this.loadPlayerActivity().catch(() => {});
              }
            }, 120);
          }
        }
        return out;
      };
    }

    if (typeof game.claimPlayerReward === 'function') {
      const origClaimPlayerReward = game.claimPlayerReward.bind(game);
      game.claimPlayerReward = async function (kind) {
        const origToast = this.toast ? this.toast.bind(this) : null;
        if (kind === 'login' && origToast) {
          this.toast = (msg, bad) => {
            const lr = this.modulePanel?.view?.(this.state?.lang)?.lastReward;
            if (!bad && lr && lr.kind === 'login' && lr.alreadyClaimed) {
              const streakDay = Number(this.modulePanel?.view?.(this.state?.lang)?.streak?.day || 1);
              const ar = this.state?.lang === 'ar';
              return origToast(
                ar
                  ? `تم استلام مكافأة الدخول اليومي لهذا اليوم بالفعل (اليوم ${streakDay}).`
                  : `Daily login bonus already collected today (Day ${streakDay}).`,
                false
              );
            }
            return origToast(msg, bad);
          };
        }
        try {
          return await origClaimPlayerReward(kind);
        } finally {
          if (origToast) this.toast = origToast;
        }
      };
    }

    // 8. Wrap Casino Actions + log() (BUG-06: exact game attribution)
    if (typeof game.log === 'function') {
      const origLog = game.log.bind(game);
      game.log = function (k, a, kind) {
        if ((k === 'casinoWin' || k === 'casinoLose') && a && typeof a === 'object' && !a.game && this._activeCasinoGame) {
          a = { ...a, game: this._activeCasinoGame };
        }
        return origLog(k, a, kind);
      };
    }

    for (const [methodName, gameTag] of [
      ['blackjackAction', 'blackjack'],
      ['spinRoulette', 'roulette'],
      ['spinSlots', 'slots'],
    ]) {
      if (typeof game[methodName] === 'function') {
        const origFn = game[methodName].bind(game);
        game[methodName] = async function () {
          const prevTag = this._activeCasinoGame;
          this._activeCasinoGame = gameTag;
          try {
            return await origFn.apply(this, arguments);
          } finally {
            this._activeCasinoGame = prevTag || null;
          }
        };
      }
    }

    // 9. Wrap renderVals() for BUG-01, BUG-02, BUG-06, BUG-07, BUG-09, BUG-11 + Gym SVG sync
    if (typeof game.renderVals === 'function') {
      const origRenderVals = game.renderVals.bind(game);
      game.renderVals = function () {
        stripClientFixtures(this);
        const view = origRenderVals.apply(this, arguments);
        if (!view || typeof view !== 'object') return view;
        const lang = this.state?.lang === 'ar' ? 'ar' : 'en';

        // BUG-01: Unlock ready missions & onboarding steps whenever server is ready and player is not blocked
        const canClaimMissions =
          this.gameplayReady &&
          this.runtimeConnection !== 'offline' &&
          !this.gameplayBusy &&
          !this.moduleBusy &&
          !(typeof this.blocked === 'function' && this.blocked()) &&
          this.p?.travel?.status !== 'traveling';
        if (canClaimMissions) {
          if (Array.isArray(view.missions)) {
            for (const m of view.missions) {
              if (m && !m.claimed && Number(m.remaining) === 0) {
                m.disabled = false;
              }
            }
          }
          if (view.onboarding && Array.isArray(view.onboarding.steps)) {
            for (const step of view.onboarding.steps) {
              if (step && !step.claimed && Number(step.remaining) === 0) {
                step.disabled = false;
              }
            }
          }
        }

        // BUG-02: Ensure view.loadout.weapon resolves equipped owned weapon cleanly (never stuck on Bare fists)
        if (view.loadout && view.loadout.weapon && (!view.loadout.weapon.id || view.loadout.weapon.id === 'fists')) {
          const srvLoadout = this._lastServerLoadout;
          const fallbackId =
            (this.p?.equip && this.p.equip !== 'fists' && (this.p.inv?.[this.p.equip] || 0) > 0 ? this.p.equip : '') ||
            (srvLoadout && srvLoadout.weaponId && srvLoadout.weaponId !== 'fists' ? srvLoadout.weaponId : '');
          if (fallbackId) {
            const wName =
              (srvLoadout && srvLoadout.weaponId === fallbackId && (lang === 'ar' ? srvLoadout.weaponNameAr : srvLoadout.weaponNameEn)) ||
              view.t?.items?.[fallbackId] ||
              fallbackId.replace(/_/g, ' ');
            const wMult = Number(srvLoadout?.weaponMultiplier || 1.25).toFixed(2).replace(/\.00$/, '');
            view.loadout.weapon = {
              ...view.loadout.weapon,
              id: fallbackId,
              name: wName,
              detail: '×' + wMult + ' ' + (view.t?.dmgMult || (lang === 'ar' ? 'ضرر' : 'dmg')),
            };
          }
        }

        // BUG-06: Exact casino game attribution in view.log
        if (Array.isArray(view.log) && Array.isArray(this.p?.log)) {
          const rawLog = this.p.log.slice(0, view.log.length);
          for (let i = 0; i < view.log.length; i++) {
            const formatted = formatCasinoLogText(rawLog[i], lang);
            if (formatted) {
              view.log[i] = { ...view.log[i], text: formatted };
            }
          }
        }

        // BUG-07: Live HTTP browser sanitization of Omar Beta Blade fixture
        if (isLiveHttpBrowser()) {
          if (Array.isArray(view.inv)) {
            view.inv = view.inv.filter((row) => !isDebugFixtureItem(row?.id, row?.name));
            view.invEmpty = view.inv.length === 0;
          }
          if (Array.isArray(view.market)) {
            view.market = view.market.filter((row) => !isDebugFixtureItem(row?.item || row?.id, row?.name));
          }
        }

        // BUG-09: Clamp every Attack opponent powerRatio strictly to 5%..99%
        if (Array.isArray(view.opps)) {
          for (let i = 0; i < view.opps.length; i++) {
            const o = view.opps[i];
            if (o && o.powerRatio != null) {
              o.powerRatio = clampPowerRatio(o.powerRatio);
            }
          }
        }

        // BUG-11: Replace awkward Arabic combat leave label 'امشِ' -> 'اتركه'
        if (lang === 'ar') {
          if (view.t && typeof view.t === 'object') {
            if (view.t.leave === 'امشِ') {
              view.t = { ...view.t, leave: 'اتركه' };
            }
          }
          if (typeof view.tutText === 'string' && view.tutText.includes('امشِ')) {
            view.tutText = view.tutText.replace(/امشِ/g, 'اتركه');
          }
          if (view.combatScene && typeof view.combatScene.note === 'string' && view.combatScene.note.includes('امشِ')) {
            view.combatScene = { ...view.combatScene, note: view.combatScene.note.replace(/امشِ/g, 'اتركه') };
          }
        }

        return view;
      };
    }

    // Trigger immediate re-render & DOM sync
    try {
      stripClientFixtures(game);
      if (typeof game.forceUpdate === 'function') game.forceUpdate();
    } catch (_) {}
    requestAnimationFrame(() => {
      syncGymSvgPaths();
      enhanceCurrentPropertyStrip();
    });
    return true;
  }

  // Poll briefly for window.__zoneGame mount (loaded via deferred script)
  function boot() {
    if (global.__zoneGame && installPatches(global.__zoneGame)) return;
    let attempts = 0;
    const timer = setInterval(() => {
      attempts++;
      if (global.__zoneGame && installPatches(global.__zoneGame)) {
        clearInterval(timer);
      } else if (attempts >= 80) {
        clearInterval(timer);
      }
    }, 50);

    if (typeof window !== 'undefined') {
      window.addEventListener('zone:render', () => {
        if (global.__zoneGame && !global.__zoneGame.__zoneGameplayFixesInstalled) {
          installPatches(global.__zoneGame);
        }
        syncGymSvgPaths();
        enhanceCurrentPropertyStrip();
      });

      const attachObserver = () => {
        const main = document.getElementById('zone-main');
        if (!main || main.__zgfObserver) return;
        let rafPending = false;
        const obs = new MutationObserver(() => {
          if (rafPending) return;
          rafPending = true;
          requestAnimationFrame(() => {
            rafPending = false;
            syncGymSvgPaths();
            enhanceCurrentPropertyStrip();
          });
        });
        obs.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-zone-screen', 'data-zone-path'] });
        main.__zgfObserver = obs;
        syncGymSvgPaths();
        enhanceCurrentPropertyStrip();
      };

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', attachObserver, { once: true });
      } else {
        attachObserver();
      }
    }
  }

  boot();
})(typeof globalThis !== 'undefined' ? globalThis : window);
