/* =========================================================
   SOFI — Interactive Prototype Controller (v2)
   ========================================================= */

(function () {
  'use strict';

  const STORAGE_KEY = 'sofi_app_state_v4';

  /* =======================================================
     BESPOKE MINIMAL SVG ICONS (10 Sounds + 17 Badges + UI)
     ======================================================= */
  const ICONS = {
    // 10 Ambient Sounds
    rain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 14.5a4 4 0 0 1-.4-7.98A5.5 5.5 0 0 1 16.7 7.8a3.5 3.5 0 0 1 .8 6.7"/><path d="M8.5 17.5l-1 3M12.5 17.5l-1 3M16.5 17.5l-1 3"/></svg>`,
    forest: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L6.5 11.5h3.2L5.5 18h13l-4.2-6.5h3.2L12 3Z"/><path d="M12 18v3.5"/></svg>`,
    waves: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5c2 0 2.5-2 4.5-2s2.5 2 4.5 2 2.5-2 4.5-2 2.5 2 4.5 2"/><path d="M3 15.5c2 0 2.5-2 4.5-2s2.5 2 4.5 2 2.5-2 4.5-2 2.5 2 4.5 2"/></svg>`,
    night: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 14.8A7 7 0 0 1 9.2 5.5a7 7 0 1 0 9.3 9.3Z"/><path d="M16.5 5.5v2M15.5 6.5h2M20 9.5v1.5M19.25 10.25h1.5"/></svg>`,
    library: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5C4 5.4 5.2 4.8 7 4.8c2 0 3.7.7 5 2 1.3-1.3 3-2 5-2 1.8 0 3 .6 3 1.7v11.3c0 .9-1.1 1.4-2.7 1.4-2 0-3.8.6-5.3 1.8-1.5-1.2-3.3-1.8-5.3-1.8-1.6 0-2.7-.5-2.7-1.4V6.5Z"/><path d="M12 6.8v14"/></svg>`,
    cafe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h11v5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 15v-5Z"/><path d="M16 11.2h1.6a2.4 2.4 0 0 1 0 4.8H16"/><path d="M8.5 6.8c0-1 .8-1.4.8-2.3M12.2 6.8c0-1 .8-1.4.8-2.3"/></svg>`,
    fireplace: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 3.5c1.5 2.5 4.5 4.8 4.5 9a5 5 0 0 1-10 0c0-2.3 1.2-4.2 2.5-5.6 0 1.8 1 2.8 1.8 2.8 0-2.3.5-4.3 1.2-6.2Z"/><path d="M6 20.5h12"/></svg>`,
    train: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 17l-2 3.5M15.5 17l2 3.5M8 19.5h8"/></svg>`,
    cat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 13.5c0-3.2 2.6-5.5 6.5-5.5s6.5 2.3 6.5 5.5c0 3.3-2.9 5.7-6.5 5.7s-6.5-2.4-6.5-5.7Z"/><path d="M6.2 10.2 5.4 5.5l4.1 2.7M17.8 10.2l.8-4.7-4.1 2.7"/><path d="M9.4 13.3c.3.4.9.4 1.2 0M13.4 13.3c.3.4.9.4 1.2 0"/><path d="M11.2 15.5c.4.4 1.2.4 1.6 0"/></svg>`,
    sketch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 4.5l3 3L8 19l-4 1 1-4L16.5 4.5Z"/><path d="M14 7l3 3"/></svg>`,

    // Badge & UI Icons
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.2L20.5 11l-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-1.8L12 3Z"/></svg>`,
    coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h11v5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 15v-5Z"/><path d="M16 11h1.8a2.3 2.3 0 0 1 0 4.6H16"/><path d="M9 6.5V4.5M12.5 6.5V4.5"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><polygon points="15.2 8.8 13.5 13.5 8.8 15.2 10.5 10.5 15.2 8.8"/></svg>`,
    sunrise: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v3M5.2 10.2l2 2M18.8 10.2l-2 2M3.5 17.5h17"/><path d="M7.5 17.5a4.5 4.5 0 0 1 9 0"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 3 5.5 5.2 5.5 10a5.5 5.5 0 0 1-11 0c0-2.6 1.4-4.7 3-6.2 0 2 1.2 3 2 3 0-2.5.1-4.7.5-6.8Z"/></svg>`,
    radio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="8" width="17" height="11" rx="3"/><path d="M7 8l9-4"/><circle cx="9" cy="13.5" r="2.2"/><path d="M14.5 12h3M14.5 15h3"/></svg>`,
    flask: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3.5h5M10.5 3.5v5.2L5.8 17a2.2 2.2 0 0 0 1.9 3.3h8.6a2.2 2.2 0 0 0 1.9-3.3l-4.7-8.3V3.5"/><path d="M7.8 14.5h8.4"/></svg>`,
    rings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9.5" cy="12" r="5.2"/><circle cx="14.5" cy="12" r="5.2"/></svg>`,
    duo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8.5" r="3"/><path d="M3.5 18.5c.8-2.8 3-4.2 5.5-4.2s4.7 1.4 5.5 4.2"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M16.5 14.5c1.8 0 3.3 1 4 3.2"/></svg>`,
    group: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="2.7"/><path d="M7.5 18.5c.6-2.5 2.2-3.8 4.5-3.8s3.9 1.3 4.5 3.8"/><circle cx="5.5" cy="10.2" r="2"/><circle cx="18.5" cy="10.2" r="2"/><path d="M2.5 18.5c.4-1.8 1.5-2.8 3-2.8M21.5 18.5c-.4-1.8-1.5-2.8-3-2.8"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M4.5 7.5 12 13l7.5-5.5"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/></svg>`,
    siren: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 17v-4.5a4.5 4.5 0 0 1 9 0V17"/><path d="M5 17h14v2.5H5zM12 4.5V6M5 8l1.2 1M19 8l-1.2 1"/></svg>`,
    box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 8.5 12 4.5l7.5 4v7L12 19.5l-7.5-4v-7Z"/><path d="M4.5 8.5 12 12.5l7.5-4M12 12.5v7"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.8v12.4c0 .9.98 1.45 1.75.98l9.8-6.2a1.15 1.15 0 0 0 0-1.96l-9.8-6.2A1.15 1.15 0 0 0 8 5.8Z"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1.5"/><rect x="13.5" y="5" width="4" height="14" rx="1.5"/></svg>`,
    spotify: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M7.5 10.2c3-1 6.4-.8 9.1.7"/><path d="M8.3 13.3c2.4-.7 5.2-.5 7.4.6"/><path d="M9.3 16.1c1.8-.5 3.9-.3 5.5.5"/></svg>`,
    ytmusic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5" opacity="0.45"/><polygon points="10.5 9.3 15.2 12 10.5 14.7 10.5 9.3" fill="currentColor" stroke="none"/></svg>`,
    nudge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 5-2 7-2 7h16s-2-2-2-7"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 9.8 17 19 7.5"/></svg>`
  };

  /* =======================================================
     APP STATE
     ======================================================= */
  let state = loadState();

  function createEmptySoundMap() {
    const obj = {};
    window.SOFI_SOUND_DEFS.forEach((s) => { obj[s.key] = 0; });
    return obj;
  }

  const ui = {
    currentScreen: 'home',
    previousTab: 'home',
    authMode: 'login',       // 'login' | 'register'
    groupFilter: 'all',      // 'all' | 'live' | 'scheduled' | 'joined'
    createGroupRatio: '50-15',
    customizeCat: 'hat',      // 'hat' | 'headband' | 'glasses' | 'neck'
    wardrobeFilter: 'all',    // 'all' | 'owned' | 'market'
    tryOnItemId: null,
    customizePreviewAvatarId: null,
    calendarView: 'weekly',
    selectedDateKey: formatDateKey(new Date()),
    accountTab: 'spaces', // 'spaces' | 'badges' | 'friends' | 'avatars'
    badgeCategory: 'all', // 'all' | 'time' | 'ambient' | 'social' | 'creative'
    soundCategory: 'all', // 'all' | 'nature' | 'spaces' | 'studio'
    audioPreviewActive: false,
    mixer: {
      focusMin: 25,
      breakMin: 5,
      templateId: 'classic',
      sounds: { ...createEmptySoundMap(), rain: 45, sketch: 20 },
      lastNonZero: {
        rain: 55, forest: 50, waves: 45, night: 40,
        library: 45, cafe: 45, fireplace: 50, train: 45,
        cat: 45, sketch: 35
      },
      lofiEnabled: false,
      lofiStation: 'night-studio',
      saveIcon: 'moon',
      saveColorId: 'matcha'
    },
    activeGuideId: null,
    pendingNudgeFriend: null,
    focus: {
      active: false,
      isBreak: false,
      paused: false,
      totalSeconds: 1500,
      remainingSeconds: 1500,
      focusMin: 25,
      breakMin: 5,
      envLabel: '',
      sounds: createEmptySoundMap(),
      lofiEnabled: false,
      lofiStation: 'night-studio',
      partner: null,
      groupMembers: null,
      fromNudge: false,
      intervalId: null
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          parsed &&
          parsed.user &&
          parsed.user.username &&
          parsed.user.badgeStats &&
          parsed.calendarLogs &&
          parsed.pomodoroGroups &&
          parsed.auth
        ) {
          if (!parsed.user.accessories) {
            parsed.user.accessories = { hat: null, glasses: null, neck: null };
          }
          if (typeof parsed.user.coins !== 'number') {
            parsed.user.coins = parsed.user.totalMinutes || 50;
          }
          if (!Array.isArray(parsed.user.ownedAccessories)) {
            parsed.user.ownedAccessories = [];
          }
          return parsed;
        }
      }
    } catch (_) {}
    return window.createDefaultSofiState();
  }

  function sanitizeUsername(raw) {
    const map = {
      'ç': 'c', 'Ç': 'c', 'ğ': 'g', 'Ğ': 'g', 'ı': 'i', 'İ': 'i',
      'ö': 'o', 'Ö': 'o', 'ş': 's', 'Ş': 's', 'ü': 'u', 'Ü': 'u'
    };
    return String(raw || '')
      .trim()
      .replace(/^@+/, '')
      .replace(/[çÇğĞıİöÖşŞüÜ]/g, (ch) => map[ch] || ch)
      .toLowerCase()
      .replace(/[^a-z0-9_.]/g, '')
      .slice(0, 22);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function t(key, vars = {}) {
    const dict = window.SOFI_I18N[state.lang] || window.SOFI_I18N.tr;
    let val = dict[key];
    if (val === undefined) return key;
    Object.keys(vars).forEach((k) => {
      val = val.replace(`{${k}}`, vars[k]);
    });
    return val;
  }

  function formatDateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      el.style.transition = 'opacity 0.25s, transform 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  /* =======================================================
     THEME (WITH DYNAMIC APP ICON FAVICON) & LANGUAGE
     ======================================================= */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const themeToggle = document.getElementById('theme-toggle-input');
    if (themeToggle) themeToggle.checked = state.theme === 'dark';

    const fav = document.getElementById('app-favicon');
    if (fav) {
      fav.href = state.theme === 'dark'
        ? 'assets/icons/app-icon-dark.png'
        : 'assets/icons/app-icon-light.png';
    }
    // Re-render saved environments so palette tones harmonize with Light/Dark mode
    if (ui.currentScreen === 'account') renderSavedEnvs();
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    const dict = window.SOFI_I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const friendInput = document.getElementById('friend-code-input');
    if (friendInput) friendInput.placeholder = dict.addFriendPlaceholder;
    const presetInput = document.getElementById('save-env-name');
    if (presetInput) presetInput.placeholder = dict.presetNamePlaceholder;
    const authEmail = document.getElementById('auth-email-input');
    if (authEmail) authEmail.placeholder = dict.authEmailPlaceholder;
    const authPwd = document.getElementById('auth-password-input');
    if (authPwd) authPwd.placeholder = dict.authPasswordPlaceholder;
    const authUser = document.getElementById('auth-username-input');
    if (authUser) authUser.placeholder = dict.authUsernamePlaceholder;
    const grpTitle = document.getElementById('create-group-title');
    if (grpTitle) grpTitle.placeholder = dict.groupTitlePlaceholder;

    updateAuthModeUI();

    document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.langChoice === state.lang);
    });

    renderAll();
  }

  function updateStatusClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const el = document.getElementById('status-time');
    if (el) el.textContent = `${hh}:${mm}`;
  }

  /* =======================================================
     VEGGIE AVATAR & ACCESSORY COMPOSITE RENDER HELPERS
     ======================================================= */
  function isAvatarUnlocked(av) {
    return state.user.totalMinutes >= av.unlockMin;
  }

  function getAvatarById(id) {
    return window.SOFI_AVATARS.find((a) => a.id === id) || window.SOFI_AVATARS[0];
  }

  function getCurrentAvatarObj() {
    return getAvatarById(state.user.avatarId);
  }

  function isAccessoryOwned(item) {
    if (!item) return false;
    if (!item.price || item.price <= 0) return true;
    return Array.isArray(state.user.ownedAccessories) && state.user.ownedAccessories.includes(item.id);
  }

  function updateCoinDisplays() {
    const coins = typeof state.user.coins === 'number' ? state.user.coins : 0;
    ['home-coin-val', 'customize-coin-val', 'account-coin-val'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = coins;
    });
  }

  function buyAccessory(itemId) {
    const item = window.SOFI_ACCESSORIES.find((a) => a.id === itemId);
    if (!item) return;
    if (isAccessoryOwned(item)) {
      state.user.accessories[item.slot] = item.id;
      ui.tryOnItemId = null;
      saveState();
      renderAll();
      return;
    }
    const coins = state.user.coins || 0;
    if (coins < item.price) {
      showToast(t('marketNeedMore', { need: item.price - coins }));
      return;
    }
    state.user.coins = coins - item.price;
    if (!Array.isArray(state.user.ownedAccessories)) state.user.ownedAccessories = [];
    state.user.ownedAccessories.push(item.id);
    if (!state.user.accessories) state.user.accessories = { hat: null, glasses: null, neck: null };
    state.user.accessories[item.slot] = item.id;
    state.user.customAvatarUrl = null;
    ui.tryOnItemId = null;
    saveState();
    window.sofiAudio.playCompletionChime();
    renderAll();
    showToast(t('marketPurchasedToast', { name: item[state.lang] }));
  }

  function buildDecoratedAvatarHtml(avatarId, accessories = {}, altText = '') {
    const av = getAvatarById(avatarId);
    const acc = accessories || {};
    const layers = ['neck', 'glasses', 'hat'].map((slot) => {
      const accId = acc[slot];
      if (!accId) return '';
      const item = window.SOFI_ACCESSORIES.find((x) => x.id === accId);
      if (!item) return '';
      const anchor = (av.anchors && av.anchors[slot]) || { top: 50, left: 50, width: 42, rotate: 0 };
      const wPct = (anchor.width * (item.widthScale || 1)).toFixed(1);
      const topPct = (anchor.top + (item.offsetY || 0)).toFixed(1);
      const leftPct = (anchor.left + (item.offsetX || 0)).toFixed(1);
      const rot = anchor.rotate || 0;
      return `<img class="av-acc av-acc-${slot}" src="${item.img}" alt="" style="top:${topPct}%;left:${leftPct}%;width:${wPct}%;transform:translate(-50%, 0) rotate(${rot}deg);" />`;
    }).join('');

    return `
      <span class="decorated-avatar" style="background:${av.bg}">
        <img class="av-base" src="${av.img}" alt="${escapeHtml(altText || av[state.lang].name)}" />
        ${layers}
      </span>`;
  }

  function renderUserAvatarInto(el, overrideAvatarId = null) {
    if (!el) return;
    if (!overrideAvatarId && state.user.customAvatarUrl) {
      el.style.background = 'transparent';
      el.innerHTML = `<img src="${state.user.customAvatarUrl}" alt="@${escapeHtml(state.user.username)}" />`;
      return;
    }
    const avId = overrideAvatarId || state.user.avatarId;
    const av = getAvatarById(avId);
    el.style.background = av.bg;
    el.innerHTML = buildDecoratedAvatarHtml(avId, state.user.accessories, `@${state.user.username}`);
  }

  /* =======================================================
     ALL 17 BADGES EVALUATION ENGINE
     ======================================================= */
  function isBadgeEarned(badge) {
    const u = state.user;
    const s = u.badgeStats || {};
    const todayKey = formatDateKey(new Date());
    const todaySessions = state.calendarLogs[todayKey]?.sessions || 0;

    switch (badge.id) {
      // Category 1: Time & Focus
      case 'first-spark':    return u.completedSessions >= 1;
      case 'calm-rhythm':    return u.completedSessions >= 5;
      case 'craft-master':   return u.totalMinutes >= 3000;
      case 'early-bird':     return Boolean(s.earlyBirdDone);
      case 'streak-focus':   return u.streakDays >= 5;
      // Category 2: Ambient & Sound
      case 'rain-lover':     return (s.rainOver50Sessions || 0) >= 1;
      case 'purr-pal':       return (s.catSessions || 0) >= 3;
      case 'radio-traveler': return (s.radioSessions || 0) >= 1;
      case 'alchemist':      return (s.customSavedCount || 0) >= 1;
      // Category 3: Co-Focus & Social
      case 'studio-flow':    return (s.coFocusCompleted || 0) >= 1;
      case 'co-rhythm':      return (s.nudgeCoFocusCompleted || 0) >= 3;
      case 'social-desk':    return (s.groupCoFocus || 0) >= 1;
      case 'matchmaker':     return (s.friendInvited || 0) >= 1;
      // Category 4: Creative & Studio Life
      case 'night-sketcher': return (s.nightSessions || 0) >= 2;
      case 'zen-architect':  return (s.noisySpaceSessions || 0) >= 1;
      case 'pre-jury':       return (s.marathonSessions || 0) >= 4;
      case 'deadline-mode':  return todaySessions >= 6;
      default:               return false;
    }
  }

  /* =======================================================
     EMAIL AUTH & USERNAME ONBOARDING
     ======================================================= */
  function showAuthScreen(show) {
    const authEl = document.getElementById('screen-auth');
    if (!authEl) return;
    authEl.classList.toggle('hidden', !show);
    authEl.setAttribute('aria-hidden', String(!show));
    if (show) {
      const emailIn = document.getElementById('auth-email-input');
      const userIn = document.getElementById('auth-username-input');
      const pwdIn = document.getElementById('auth-password-input');
      const errEl = document.getElementById('auth-error-msg');
      if (emailIn && !emailIn.value && state.user.email) emailIn.value = state.user.email;
      if (userIn && !userIn.value && state.user.username) userIn.value = state.user.username;
      if (pwdIn) pwdIn.value = '';
      if (errEl) errEl.classList.add('hidden');
      updateAuthModeUI();
    }
  }

  function updateAuthModeUI() {
    document.querySelectorAll('[data-auth-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.authMode === ui.authMode);
    });
    const submitBtn = document.getElementById('auth-submit-btn');
    if (submitBtn) {
      submitBtn.textContent = ui.authMode === 'register' ? t('authRegisterSubmit') : t('authLoginSubmit');
    }
  }

  function completeEmailAuth(email, usernameRaw) {
    const cleanUser = sanitizeUsername(usernameRaw) || sanitizeUsername(email.split('@')[0]) || 'trakyadacicek';
    const prevUsername = state.user.username;
    state.auth.loggedIn = true;
    state.auth.email = email;
    state.user.email = email;
    state.user.username = cleanUser;

    // Keep user's membership entries synced with new username
    state.pomodoroGroups.forEach((grp) => {
      if (grp.hostUsername === prevUsername) grp.hostUsername = cleanUser;
      grp.members.forEach((m) => {
        if (m.username === prevUsername) m.username = cleanUser;
      });
    });

    saveState();
    showAuthScreen(false);
    renderAll();
    showToast(t('authWelcomeToast', { username: cleanUser }));
  }

  /* =======================================================
     NAVIGATION ROUTER
     ======================================================= */
  function navigateTo(screenId) {
    const mainTabs = ['home', 'groups', 'mixer', 'customize', 'account'];
    if (mainTabs.includes(ui.currentScreen) && screenId !== ui.currentScreen) {
      if (!mainTabs.includes(screenId) || screenId === 'mixer') {
        ui.previousTab = ui.currentScreen;
      }
    }

    if (ui.currentScreen === 'mixer' && screenId !== 'mixer' && !ui.focus.active) {
      stopMixerPreview();
    }

    ui.currentScreen = screenId;

    document.querySelectorAll('.screen').forEach((sec) => {
      sec.classList.toggle('active', sec.dataset.screen === screenId);
    });

    const bottomNav = document.getElementById('bottom-nav');
    const isMainTab = mainTabs.includes(screenId);
    bottomNav.classList.toggle('hidden-nav', !isMainTab);

    document.querySelectorAll('.bottom-nav [data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === screenId);
    });

    if (screenId === 'home') renderHome();
    if (screenId === 'groups') renderGroups();
    if (screenId === 'mixer') renderMixer();
    if (screenId === 'customize') renderCustomize();
    if (screenId === 'account') renderAccount();
    if (screenId === 'notifications') renderNotifications();
    if (screenId === 'settings') renderSettings();
  }

  function switchAccountTab(tabId) {
    ui.accountTab = tabId;
    document.querySelectorAll('.account-hub-tabs .hub-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accountTab === tabId);
    });
    ['spaces', 'badges', 'friends', 'avatars'].forEach((id) => {
      const panel = document.getElementById(`panel-${id}`);
      if (panel) panel.classList.toggle('hidden', id !== tabId);
    });
  }

  /* =======================================================
     SCREEN A: HOME RENDERING
     ======================================================= */
  function renderHome() {
    const hour = new Date().getHours();
    let greetKey = 'greetingAfternoon';
    if (hour < 12) greetKey = 'greetingMorning';
    else if (hour >= 18) greetKey = 'greetingEvening';
    document.getElementById('home-greeting').textContent = `${t(greetKey)}, @${state.user.username}`;

    const todayKey = formatDateKey(new Date());
    const todayMins = state.calendarLogs[todayKey]?.minutes || 0;
    document.getElementById('home-today-summary').innerHTML =
      `${t('todayFocusPrefix')} <strong>${todayMins}</strong> ${t('todayFocusSuffix')}`;

    renderUserAvatarInto(document.getElementById('home-mini-avatar'));
    updateCoinDisplays();
    renderHomeGroupSpotlight();
    renderCalendar();
    renderMilestone();
    renderGuidesCarousel();
    updateNotifDots();
  }

  function renderHomeGroupSpotlight() {
    const container = document.getElementById('home-group-spotlight');
    if (!container) return;
    const grp = state.pomodoroGroups.find((g) => g.featured) || state.pomodoroGroups[0];
    if (!grp) {
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');
    const ratio = `${grp.focusMin}×${grp.breakMin}`;
    const note = state.lang === 'tr' ? grp.noteTr : grp.noteEn;
    container.innerHTML = `
      <div class="spotlight-top">
        <span class="spotlight-pill">🕒 ${grp.time} · ${ratio} ${t('minShort')}</span>
        <button class="spotlight-see-all" data-nav="groups">${t('homeGroupSeeAll')} →</button>
      </div>
      <div class="spotlight-body">
        <div class="spotlight-avatar">
          ${buildDecoratedAvatarHtml(grp.hostAvatarId, grp.hostAccessories, `@${grp.hostUsername}`)}
        </div>
        <div class="spotlight-info">
          <p class="spotlight-msg">${escapeHtml(note)}</p>
          <div class="spotlight-meta-row">
            <span>@${escapeHtml(grp.hostUsername)}</span>
            <span>·</span>
            <span>${t('groupMembersCount', { count: grp.members.length, max: grp.maxMembers })}</span>
          </div>
        </div>
        <div class="spotlight-actions">
          <button class="group-join-btn tactile-press ${grp.joined ? 'joined' : ''}" data-toggle-group-join="${grp.id}">
            ${grp.joined ? t('groupJoinedBtn') : t('groupJoinBtn')}
          </button>
        </div>
      </div>`;
  }

  /* =======================================================
     SCREEN G: POMODORO GRUPLARI (EXISTING & SCHEDULED GROUPS)
     ======================================================= */
  function renderGroups() {
    document.querySelectorAll('#groups-filter-pills [data-group-filter]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.groupFilter === ui.groupFilter);
    });

    const listEl = document.getElementById('groups-list');
    if (!listEl) return;

    const filtered = state.pomodoroGroups.filter((g) => {
      if (ui.groupFilter === 'live') return g.status === 'live';
      if (ui.groupFilter === 'scheduled') return g.status === 'scheduled';
      if (ui.groupFilter === 'joined') return Boolean(g.joined);
      return true;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="soft-card" style="text-align:center;color:var(--text-secondary);font-size:13px">${t('groupsEmpty')}</div>`;
      return;
    }

    const dict = window.SOFI_I18N[state.lang];
    listEl.innerHTML = filtered.map((g) => {
      const soundNames = window.SOFI_SOUND_DEFS
        .filter((def) => g.sounds && g.sounds[def.key] > 0)
        .map((def) => dict.sounds[def.key].name);
      if (g.lofiEnabled) soundNames.push('Sofi Radyo');

      const statusBadge = g.status === 'live'
        ? `<span class="group-status-pill live"><span class="live-blink-dot"></span>${t('groupLiveBadge')}</span>`
        : `<span class="group-status-pill">🕒 ${t('groupScheduledBadge', { time: g.time })}</span>`;

      const memberAvatars = g.members.slice(0, 4).map((m) => {
        const isMe = m.username === state.user.username;
        const avId = isMe ? state.user.avatarId : m.avatarId;
        const accs = isMe ? state.user.accessories : m.accessories;
        return `<span class="group-member-mini" title="@${escapeHtml(m.username)}">${buildDecoratedAvatarHtml(avId, accs, `@${m.username}`)}</span>`;
      }).join('');

      const hostIsMe = g.hostUsername === state.user.username;
      const hostAvId = hostIsMe ? state.user.avatarId : g.hostAvatarId;
      const hostAccs = hostIsMe ? state.user.accessories : g.hostAccessories;

      return `
        <article class="group-card ${g.featured ? 'featured' : ''} ${g.joined ? 'joined' : ''}">
          <div class="group-card-head">
            <div class="group-host-cluster">
              <div class="group-host-avatar">
                ${buildDecoratedAvatarHtml(hostAvId, hostAccs, `@${g.hostUsername}`)}
              </div>
              <div>
                <h3 class="group-title">${escapeHtml(state.lang === 'tr' ? g.titleTr : g.titleEn)}</h3>
                <span class="group-host-handle">@${escapeHtml(g.hostUsername)}</span>
              </div>
            </div>
            <div class="group-badges-col">
              ${statusBadge}
              <span class="group-ratio-pill">${g.focusMin}×${g.breakMin} ${dict.minShort}</span>
            </div>
          </div>

          <p class="group-note">${escapeHtml(state.lang === 'tr' ? g.noteTr : g.noteEn)}</p>

          <div class="group-tags-row">
            ${soundNames.map((s) => `<span class="notif-pill">${s}</span>`).join('')}
          </div>

          <div class="group-card-footer">
            <div class="group-members-wrap">
              <div class="group-members-stack">${memberAvatars}</div>
              <span class="group-members-text">${t('groupMembersCount', { count: g.members.length, max: g.maxMembers })}</span>
            </div>
            <div class="group-card-actions">
              <button class="group-join-btn tactile-press ${g.joined ? 'joined' : ''}" data-toggle-group-join="${g.id}">
                ${g.joined ? t('groupJoinedBtn') : t('groupJoinBtn')}
              </button>
              <button class="group-enter-btn tactile-press" data-enter-group="${g.id}">
                ${t('groupEnterRoomBtn')}
              </button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function toggleGroupJoin(groupId) {
    const grp = state.pomodoroGroups.find((g) => g.id === groupId);
    if (!grp) return;
    const uname = state.user.username;
    if (grp.joined) {
      grp.joined = false;
      grp.members = grp.members.filter((m) => m.username !== uname);
      showToast(t('groupLeftToast', { host: grp.hostUsername }));
    } else {
      grp.joined = true;
      if (!grp.members.some((m) => m.username === uname)) {
        grp.members.push({
          username: uname,
          avatarId: state.user.avatarId,
          accessories: { ...state.user.accessories }
        });
      }
      showToast(t('groupJoinedToast', {
        host: grp.hostUsername,
        time: grp.time,
        ratio: `${grp.focusMin}×${grp.breakMin}`
      }));
    }
    saveState();
    renderHomeGroupSpotlight();
    renderGroups();
  }

  function enterGroupSession(groupId) {
    const grp = state.pomodoroGroups.find((g) => g.id === groupId);
    if (!grp) return;
    const uname = state.user.username;
    if (!grp.joined) {
      grp.joined = true;
      if (!grp.members.some((m) => m.username === uname)) {
        grp.members.push({
          username: uname,
          avatarId: state.user.avatarId,
          accessories: { ...state.user.accessories }
        });
      }
      saveState();
    }
    startFocusSession({
      focusMin: grp.focusMin,
      breakMin: grp.breakMin,
      sounds: grp.sounds,
      lofiEnabled: grp.lofiEnabled,
      lofiStation: grp.lofiStation || 'night-studio',
      envLabel: `${state.lang === 'tr' ? grp.titleTr : grp.titleEn} · ${grp.focusMin}×${grp.breakMin}`,
      partner: {
        username: grp.hostUsername,
        avatarId: grp.hostAvatarId,
        accessories: grp.hostAccessories
      },
      groupMembers: grp.members
    });
  }

  /* =======================================================
     SCREEN H: AVATAR SÜSLEME & COIN MARKET (STYLE STUDIO)
     ======================================================= */
  function renderCustomize() {
    updateCoinDisplays();

    const activeAvId = ui.customizePreviewAvatarId || state.user.avatarId;
    const avObj = getAvatarById(activeAvId);
    const unlocked = isAvatarUnlocked(avObj);

    // Combine user's real accessories with any live Try-On preview item
    const effectiveAcc = { ...(state.user.accessories || {}) };
    const tryOnItem = ui.tryOnItemId
      ? window.SOFI_ACCESSORIES.find((a) => a.id === ui.tryOnItemId)
      : null;
    if (tryOnItem && !isAccessoryOwned(tryOnItem)) {
      effectiveAcc[tryOnItem.slot] = tryOnItem.id;
    }

    const stageEl = document.getElementById('customize-stage-avatar');
    const glowEl = document.getElementById('customize-stage-glow');
    if (stageEl) {
      stageEl.innerHTML = buildDecoratedAvatarHtml(activeAvId, effectiveAcc, avObj[state.lang].name);
    }
    if (glowEl) {
      glowEl.style.background = avObj.bg;
    }

    const handlePill = document.getElementById('customize-username-pill');
    if (handlePill) handlePill.textContent = `@${state.user.username}`;

    const previewNote = document.getElementById('customize-preview-note');
    if (previewNote) {
      if (!unlocked) {
        const left = Math.max(1, avObj.unlockMin - state.user.totalMinutes);
        previewNote.textContent = t('customizePreviewLocked', { left });
        previewNote.classList.remove('hidden');
      } else {
        previewNote.classList.add('hidden');
      }
    }

    // Inline Market Try-On & Buy Bar
    const buyBar = document.getElementById('market-buy-bar');
    if (buyBar) {
      if (tryOnItem && !isAccessoryOwned(tryOnItem)) {
        const coins = state.user.coins || 0;
        const canAfford = coins >= tryOnItem.price;
        const need = Math.max(1, tryOnItem.price - coins);
        buyBar.classList.remove('hidden');
        buyBar.innerHTML = `
          <div class="market-buy-left">
            <div class="market-buy-thumb"><img src="${tryOnItem.img}" alt="${tryOnItem[state.lang]}" /></div>
            <div class="market-buy-info">
              <strong>${tryOnItem[state.lang]}</strong>
              <span>${canAfford ? t('marketTryOnTag') : t('marketNeedMore', { need })}</span>
            </div>
          </div>
          <div class="market-buy-actions">
            ${canAfford
              ? `<button class="btn-coin-buy tactile-press" data-buy-acc="${tryOnItem.id}"><span class="coin-icon sm"></span>${t('marketBuyBtn', { price: tryOnItem.price })}</button>`
              : `<button class="btn-coin-earn tactile-press" data-nav="mixer">${t('marketFocusToEarn')}</button>`
            }
            <button class="icon-btn small" data-cancel-tryon aria-label="${t('marketCancelTryOn')}">✕</button>
          </div>`;
      } else {
        buyBar.classList.add('hidden');
        buyBar.innerHTML = '';
      }
    }

    // Fruit & Veggie Avatar Switcher Bar (all 9!)
    const avBar = document.getElementById('customize-avatar-bar');
    if (avBar) {
      avBar.innerHTML = window.SOFI_AVATARS.map((av) => {
        const isUnl = isAvatarUnlocked(av);
        const isSel = av.id === activeAvId;
        return `
          <button class="customize-av-btn ${isSel ? 'active' : ''} ${isUnl ? '' : 'locked'}" data-customize-avatar="${av.id}" title="${av[state.lang].name}">
            <img src="${av.img}" alt="${av[state.lang].name}" />
            ${isUnl ? '' : `<span class="customize-av-lock">${ICONS.lock}</span>`}
          </button>`;
      }).join('');
    }

    // 4 Wardrobe Category Tabs
    document.querySelectorAll('#wardrobe-tabs [data-acc-cat]').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.accCat === ui.customizeCat);
    });

    // Wardrobe Filter Pills (Tümü / Dolabım / Market)
    document.querySelectorAll('#wardrobe-filter-pills [data-wardrobe-filter]').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.wardrobeFilter === ui.wardrobeFilter);
    });

    // Accessory Grid for current category + filter
    const grid = document.getElementById('customize-accessories-grid');
    if (!grid) return;

    const catSlotMap = { hat: 'hat', headband: 'hat', glasses: 'glasses', neck: 'neck' };
    const slotKey = catSlotMap[ui.customizeCat] || 'hat';
    const currentId = state.user.accessories ? state.user.accessories[slotKey] : null;

    const catItems = window.SOFI_ACCESSORIES.filter((a) => {
      if (a.cat !== ui.customizeCat) return false;
      if (ui.wardrobeFilter === 'owned') return isAccessoryOwned(a);
      if (ui.wardrobeFilter === 'market') return !isAccessoryOwned(a);
      return true;
    });

    const showNone = ui.wardrobeFilter !== 'market';
    const noneTile = showNone ? `
      <button class="acc-tile ${!currentId && !ui.tryOnItemId ? 'active' : ''}" data-equip-acc="" data-equip-slot="${slotKey}">
        <div class="acc-tile-img-box"><span class="acc-tile-none-icon">✕</span></div>
        <span class="acc-tile-name">${t('customizeNone')}</span>
        ${!currentId && !ui.tryOnItemId ? `<span class="acc-tile-check">${ICONS.check}</span>` : ''}
      </button>` : '';

    if (catItems.length === 0 && !showNone) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:18px 8px;color:var(--text-secondary);font-size:12.5px">${t('marketEmptyFilter')}</div>`;
      return;
    }

    const itemTiles = catItems.map((item) => {
      const owned = isAccessoryOwned(item);
      const equipped = owned && currentId === item.id;
      const tryingOn = !owned && ui.tryOnItemId === item.id;
      return `
        <button class="acc-tile ${equipped ? 'active' : ''} ${owned ? '' : 'locked-market'} ${tryingOn ? 'try-on' : ''}" data-equip-acc="${item.id}" data-equip-slot="${item.slot}">
          ${owned ? '' : `<span class="acc-lock-dot">${ICONS.lock}</span>`}
          <div class="acc-tile-img-box"><img src="${item.img}" alt="${item[state.lang]}" /></div>
          <span class="acc-tile-name">${item[state.lang]}</span>
          ${owned
            ? (equipped ? `<span class="acc-tile-check">${ICONS.check}</span>` : '')
            : `<span class="acc-price-pill"><span class="coin-icon sm"></span>${item.price}</span>`
          }
        </button>`;
    }).join('');

    grid.innerHTML = noneTile + itemTiles;
  }

  function getHeatLevel(mins) {
    if (!mins || mins <= 0) return 0;
    if (mins < 30) return 1;
    if (mins < 60) return 2;
    if (mins < 85) return 3;
    return 4;
  }

  function renderCalendar() {
    const dict = window.SOFI_I18N[state.lang];
    const today = new Date();
    const todayKey = formatDateKey(today);

    document.getElementById('calendar-period-label').textContent =
      `${dict.monthsFull[today.getMonth()]} ${today.getFullYear()}`;

    document.getElementById('cal-btn-weekly').classList.toggle('active', ui.calendarView === 'weekly');
    document.getElementById('cal-btn-monthly').classList.toggle('active', ui.calendarView === 'monthly');

    document.getElementById('calendar-weekdays').innerHTML =
      dict.weekdaysShort.map((d) => `<span>${d}</span>`).join('');

    const gridEl = document.getElementById('calendar-grid');
    gridEl.classList.toggle('monthly', ui.calendarView === 'monthly');

    let cellsHtml = '';

    if (ui.calendarView === 'weekly') {
      const dayOfWeek = (today.getDay() + 6) % 7;
      const monday = new Date(today);
      monday.setDate(today.getDate() - dayOfWeek);

      for (let i = 0; i < 7; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        const key = formatDateKey(d);
        const log = state.calendarLogs[key];
        const mins = log ? log.minutes : 0;
        const lvl = getHeatLevel(mins);
        cellsHtml += `
          <button class="cal-day-cell lvl-${lvl} ${key === todayKey ? 'today' : ''} ${key === ui.selectedDateKey ? 'selected' : ''}" data-cal-date="${key}">
            <span class="cal-day-num">${d.getDate()}</span>
            <span class="cal-day-mins">${mins > 0 ? `${mins}${dict.minShort}` : '—'}</span>
          </button>`;
      }
    } else {
      const year = today.getFullYear();
      const month = today.getMonth();
      const firstDay = new Date(year, month, 1);
      const startOffset = (firstDay.getDay() + 6) % 7;
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      for (let b = 0; b < startOffset; b++) {
        cellsHtml += `<div class="cal-day-cell empty"></div>`;
      }
      for (let day = 1; day <= daysInMonth; day++) {
        const d = new Date(year, month, day);
        const key = formatDateKey(d);
        const log = state.calendarLogs[key];
        const mins = log ? log.minutes : 0;
        const lvl = getHeatLevel(mins);
        cellsHtml += `
          <button class="cal-day-cell lvl-${lvl} ${key === todayKey ? 'today' : ''} ${key === ui.selectedDateKey ? 'selected' : ''}" data-cal-date="${key}">
            <span class="cal-day-num">${day}</span>
            <span class="cal-day-mins">${mins > 0 ? `${mins}m` : ''}</span>
          </button>`;
      }
    }

    gridEl.innerHTML = cellsHtml;

    const selDate = parseDateKey(ui.selectedDateKey);
    const selLog = state.calendarLogs[ui.selectedDateKey];
    const dateNice = `${selDate.getDate()} ${dict.monthsFull[selDate.getMonth()]}`;
    const detailEl = document.getElementById('selected-day-detail');
    if (selLog && selLog.minutes > 0) {
      detailEl.innerHTML = `<strong>${dateNice}</strong> · ${selLog.minutes} ${dict.minShort} · ${selLog.sessions} ${dict.sessionsWord}`;
    } else {
      detailEl.innerHTML = `<strong>${dateNice}</strong> · ${dict.noSessionDay}`;
    }
  }

  function renderMilestone() {
    const total = state.user.totalMinutes;
    const nextAvatar = window.SOFI_AVATARS.find((av) => total < av.unlockMin);
    const iconBox = document.getElementById('milestone-badge-icon');

    if (nextAvatar) {
      const prevUnlocked = window.SOFI_AVATARS.filter((a) => a.unlockMin < nextAvatar.unlockMin);
      const prevMin = prevUnlocked.length ? prevUnlocked[prevUnlocked.length - 1].unlockMin : 0;
      const pct = Math.max(8, Math.min(100, Math.round(((total - prevMin) / (nextAvatar.unlockMin - prevMin)) * 100)));

      document.getElementById('milestone-progress-fill').style.width = `${pct}%`;
      document.getElementById('milestone-next-label').textContent =
        `${t('milestoneNextPrefix')} ${nextAvatar[state.lang].name}`;

      iconBox.classList.add('has-avatar-img');
      iconBox.style.background = nextAvatar.bg;
      iconBox.innerHTML = `<img src="${nextAvatar.img}" alt="${nextAvatar[state.lang].name}" />`;

      document.getElementById('milestone-current-text').textContent =
        `${total} / ${nextAvatar.unlockMin} ${t('minShort')}`;
      document.getElementById('milestone-left-pill').textContent =
        t('milestoneRemaining', { left: nextAvatar.unlockMin - total });
    } else {
      // All 5 veggie avatars unlocked -> track 50h Craft Master
      const target = 3000;
      const pct = Math.min(100, Math.round((total / target) * 100));
      document.getElementById('milestone-progress-fill').style.width = `${pct}%`;
      document.getElementById('milestone-next-label').textContent = t('milestoneAllDone');
      iconBox.classList.remove('has-avatar-img');
      iconBox.style.background = 'var(--sage-soft)';
      iconBox.style.color = 'var(--sage-strong)';
      iconBox.innerHTML = ICONS.compass;
      document.getElementById('milestone-current-text').textContent = `${total} / ${target} ${t('minShort')}`;
      document.getElementById('milestone-left-pill').textContent = `${pct}%`;
    }

    const tickValues = [0, 75, 200, 400, 650, 800];
    document.getElementById('milestone-ticks').innerHTML = tickValues
      .map((val) => `<span class="m-tick ${total >= val ? 'reached' : ''}">${val}${t('minShort')}</span>`)
      .join('');
  }

  function renderGuidesCarousel() {
    const carousel = document.getElementById('guides-carousel');
    carousel.innerHTML = window.SOFI_GUIDES.map((g) => {
      const content = g[state.lang];
      return `
        <button class="guide-card" data-guide-id="${g.id}">
          <div>
            <div class="guide-card-top">
              <span class="guide-ratio-badge ${g.accent}">${g.ratio}</span>
              <span class="guide-tag">${content.tag}</span>
            </div>
            <h3 class="guide-title">${content.title}</h3>
            <p class="guide-summary">${content.summary}</p>
          </div>
          <span class="guide-read-more">
            ${t('readMore')}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </span>
        </button>`;
    }).join('');
  }

  /* =======================================================
     SCREEN B: POMODORO & EXPANDED 10-LAYER SOUND MIXER
     ======================================================= */
  const TEMPLATES = [
    { id: 'classic', focusMin: 25, breakMin: 5 },
    { id: 'deep', focusMin: 50, breakMin: 10 },
    { id: 'flow', focusMin: 90, breakMin: 20 },
    { id: 'warmup', focusMin: 15, breakMin: 3 }
  ];

  function buildDialTicks() {
    const ticksG = document.getElementById('dial-ticks');
    if (!ticksG || ticksG.childElementCount > 0) return;
    let html = '';
    for (let i = 0; i < 24; i++) {
      const angle = (i * 15) * (Math.PI / 180);
      const isMajor = i % 3 === 0;
      const rOuter = 113;
      const rInner = isMajor ? 105 : 108;
      const x1 = 120 + rInner * Math.cos(angle);
      const y1 = 120 + rInner * Math.sin(angle);
      const x2 = 120 + rOuter * Math.cos(angle);
      const y2 = 120 + rOuter * Math.sin(angle);
      html += `<line class="dial-tick ${isMajor ? 'major' : ''}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
    }
    ticksG.innerHTML = html;
  }

  function updateDialVisual() {
    const mins = ui.mixer.focusMin;
    const minVal = 5;
    const maxVal = 120;
    const fraction = (mins - minVal) / (maxVal - minVal);
    const radius = 92;
    const circumference = 2 * Math.PI * radius;

    const progressCircle = document.getElementById('dial-progress');
    const thumb = document.getElementById('dial-thumb');
    const isDeep = mins >= 50;

    progressCircle.style.strokeDasharray = circumference.toFixed(2);
    progressCircle.style.strokeDashoffset = (circumference * (1 - Math.max(0.03, fraction))).toFixed(2);
    progressCircle.classList.toggle('deep-tone', isDeep);

    const angleRad = (fraction * 360 - 90) * (Math.PI / 180);
    const cx = 112;
    const cy = 112;
    const thumbRadius = 92 * (224 / 240);
    thumb.style.left = `${cx + thumbRadius * Math.cos(angleRad)}px`;
    thumb.style.top = `${cy + thumbRadius * Math.sin(angleRad)}px`;
    thumb.classList.toggle('deep-tone', isDeep);

    document.getElementById('dial-value').textContent = mins;
    document.getElementById('dial-break-pill').textContent =
      `+ ${ui.mixer.breakMin} ${t('minShort')} ${t('breakLabel')}`;

    document.getElementById('rotary-dial').setAttribute('aria-valuenow', mins);

    const matched = TEMPLATES.find((tp) => tp.focusMin === mins);
    ui.mixer.templateId = matched ? matched.id : 'custom';
    document.querySelectorAll('.template-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.template === ui.mixer.templateId);
    });
  }

  function setMixerMinutes(newMins, playTick = true) {
    const clamped = Math.max(5, Math.min(120, Math.round(newMins)));
    if (clamped !== ui.mixer.focusMin && playTick) {
      window.sofiAudio.playTactileTick();
    }
    ui.mixer.focusMin = clamped;
    const matched = TEMPLATES.find((tp) => tp.focusMin === clamped);
    ui.mixer.breakMin = matched ? matched.breakMin : Math.max(3, Math.round(clamped / 5));
    updateDialVisual();
  }

  function updateActiveSoundsCounter() {
    const count = Object.values(ui.mixer.sounds).filter((v) => v > 0).length;
    const el = document.getElementById('active-sounds-counter');
    if (el) el.textContent = t('activeSoundsCount', { n: count });
  }

  function renderMixer() {
    buildDialTicks();
    const dict = window.SOFI_I18N[state.lang];

    document.getElementById('template-chips').innerHTML = [
      ...TEMPLATES.map((tp) => `
        <button class="template-chip ${ui.mixer.templateId === tp.id ? 'active' : ''}" data-template="${tp.id}">
          ${dict.templates[tp.id]} · ${tp.focusMin}/${tp.breakMin}
        </button>`),
      `<button class="template-chip ${ui.mixer.templateId === 'custom' ? 'active' : ''}" data-template="custom">${dict.templates.custom}</button>`
    ].join('');

    document.querySelectorAll('#sound-cat-pills [data-sound-cat]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.soundCat === ui.soundCategory);
    });

    updateDialVisual();
    renderSoundLayersInto(document.getElementById('sound-layers-list'), ui.mixer.sounds, 'mixer', ui.soundCategory);
    updateActiveSoundsCounter();
    updatePreviewButtonUI();
    renderLofiSection();
    renderMusicAppsInto(document.getElementById('mixer-music-apps'));
  }

  function renderSoundLayersInto(container, soundObj, scope, category = 'all') {
    const dict = window.SOFI_I18N[state.lang];
    const filtered = window.SOFI_SOUND_DEFS.filter((def) => category === 'all' || def.category === category);

    container.innerHTML = filtered.map((def) => {
      const key = def.key;
      const val = soundObj[key] || 0;
      const meta = dict.sounds[key];
      const isActive = val > 0;
      return `
        <div class="sound-layer-row ${isActive ? 'active' : ''}" data-sound-row="${key}">
          <div class="sound-layer-top">
            <button class="sound-icon-btn" data-sound-toggle="${key}" data-sound-scope="${scope}" aria-label="${meta.name}">
              ${ICONS[key]}
            </button>
            <div class="sound-info">
              <span class="sound-name">${meta.name}</span>
              ${scope === 'mixer' ? `<span class="sound-desc">${meta.desc}</span>` : ''}
            </div>
            <span class="sound-pct" data-sound-pct="${scope}-${key}">${isActive ? `${val}%` : dict.soundOff}</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value="${val}"
            class="soft-slider"
            style="--val: ${val}%"
            data-sound-slider="${key}"
            data-sound-scope="${scope}"
            aria-label="${meta.name}"
          />
        </div>`;
    }).join('');
  }

  function renderLofiSection() {
    const grid = document.getElementById('lofi-stations-grid');
    grid.innerHTML = window.SOFI_LOFI_STATIONS.map((st) => {
      const selected = ui.mixer.lofiStation === st.id;
      return `
        <button class="lofi-station-btn ${selected ? 'selected' : ''}" data-lofi-station="${st.id}">
          <span class="lofi-station-name">${st[state.lang]}</span>
          <span class="lofi-station-mood">${state.lang === 'tr' ? st.moodTr : st.moodEn}</span>
        </button>`;
    }).join('');

    const toggleBtn = document.getElementById('lofi-toggle-btn');
    toggleBtn.classList.toggle('active', ui.mixer.lofiEnabled);
    toggleBtn.setAttribute('aria-pressed', String(ui.mixer.lofiEnabled));
    document.getElementById('lofi-toggle-text').textContent = ui.mixer.lofiEnabled ? t('lofiPlaying') : t('lofiStopped');
  }

  function renderMusicAppsInto(container) {
    if (!container) return;
    const apps = [
      {
        id: 'spotify',
        name: 'Spotify',
        connected: state.musicConnections.spotify,
        connectedSub: t('spotifyPlaylistMock'),
        disconnectedSub: t('musicDisconnectedDesc'),
        icon: ICONS.spotify
      },
      {
        id: 'ytMusic',
        name: 'YouTube Music',
        connected: state.musicConnections.ytMusic,
        connectedSub: t('ytMusicPlaylistMock'),
        disconnectedSub: t('musicDisconnectedDesc'),
        icon: ICONS.ytmusic
      }
    ];

    container.innerHTML = apps.map((app) => `
      <div class="music-service-card">
        <div class="music-service-left">
          <div class="service-badge-icon ${app.id === 'spotify' ? 'spotify' : 'ytmusic'}">${app.icon}</div>
          <div class="service-meta">
            <span class="service-name">${app.name}</span>
            <span class="service-sub">${app.connected ? app.connectedSub : app.disconnectedSub}</span>
          </div>
        </div>
        <button class="service-connect-btn tactile-press ${app.connected ? 'connected' : ''}" data-toggle-music="${app.id}">
          ${app.connected ? t('connected') : t('connectBtn')}
        </button>
      </div>
    `).join('');
  }

  function syncAudioFromMixer() {
    const stationIdx = Math.max(0, window.SOFI_LOFI_STATIONS.findIndex((s) => s.id === ui.mixer.lofiStation));
    window.sofiAudio.setLevels(ui.mixer.sounds, ui.mixer.lofiEnabled, stationIdx);
  }

  function updatePreviewButtonUI() {
    const btn = document.getElementById('audio-preview-btn');
    const lbl = document.getElementById('audio-preview-label');
    if (!btn || !lbl) return;
    btn.classList.toggle('active', ui.audioPreviewActive);
    lbl.textContent = ui.audioPreviewActive ? t('previewOn') : t('previewOff');
  }

  function startMixerPreview() {
    ui.audioPreviewActive = true;
    syncAudioFromMixer();
    window.sofiAudio.start();
    updatePreviewButtonUI();
  }

  function stopMixerPreview() {
    ui.audioPreviewActive = false;
    window.sofiAudio.stop();
    updatePreviewButtonUI();
  }

  /* =======================================================
     SCREEN C: ACTIVE FOCUS ENGINE & HOLD-FOR-2S EXIT
     ======================================================= */
  function startFocusSession(config) {
    // Turn off mixer preview flag without tearing down AudioContext right before focus audio starts
    ui.audioPreviewActive = false;
    updatePreviewButtonUI();
    closeAllModals();

    const startHour = new Date().getHours();
    if (!config.isBreak && startHour >= 6 && startHour < 9) {
      state.user.badgeStats.earlyBirdDone = true;
      saveState();
    }

    ui.focus.active = true;
    ui.focus.isBreak = Boolean(config.isBreak);
    ui.focus.paused = false;
    ui.focus.focusMin = config.focusMin || 25;
    ui.focus.breakMin = config.breakMin || 5;
    ui.focus.totalSeconds = (ui.focus.isBreak ? ui.focus.breakMin : ui.focus.focusMin) * 60;
    ui.focus.remainingSeconds = ui.focus.totalSeconds;
    ui.focus.sounds = { ...createEmptySoundMap(), ...(config.sounds || {}) };
    ui.focus.lofiEnabled = Boolean(config.lofiEnabled);
    ui.focus.lofiStation = config.lofiStation || 'night-studio';
    ui.focus.partner = config.partner || null;
    ui.focus.groupMembers = config.groupMembers || null;
    ui.focus.fromNudge = Boolean(config.fromNudge);
    ui.focus.envLabel = config.envLabel || buildEnvSummaryLabel(ui.focus.sounds, ui.focus.lofiEnabled);

    const screen = document.getElementById('screen-focus');
    screen.classList.remove('hidden');
    screen.setAttribute('aria-hidden', 'false');
    document.getElementById('device-frame').classList.add('focus-mode-active');
    document.getElementById('bottom-nav').classList.add('hidden-nav');
    document.getElementById('focus-sound-sheet').classList.add('hidden');

    const phasePill = document.getElementById('focus-phase-pill');
    const ringFg = document.getElementById('focus-ring-fg');
    phasePill.textContent = ui.focus.isBreak ? t('breakPhase') : t('focusPhase');
    phasePill.classList.toggle('break-mode', ui.focus.isBreak);
    ringFg.classList.toggle('break-mode', ui.focus.isBreak);

    document.getElementById('focus-env-name').textContent = ui.focus.envLabel;

    // Co-Focus indicator with decorated veggie avatars + @username
    const coPill = document.getElementById('co-focus-pill');
    if (ui.focus.partner) {
      coPill.classList.remove('hidden');
      let avatarsHtml = '';
      if (ui.focus.groupMembers && ui.focus.groupMembers.length > 0) {
        avatarsHtml = ui.focus.groupMembers.slice(0, 3).map((m) => {
          const isMe = m.username === state.user.username;
          const avId = isMe ? state.user.avatarId : m.avatarId;
          const accs = isMe ? state.user.accessories : m.accessories;
          return `<span class="co-mini-avatar">${buildDecoratedAvatarHtml(avId, accs, `@${m.username}`)}</span>`;
        }).join('');
      } else {
        const userAvHtml = state.user.customAvatarUrl
          ? `<span class="co-mini-avatar"><img src="${state.user.customAvatarUrl}" alt="" /></span>`
          : `<span class="co-mini-avatar">${buildDecoratedAvatarHtml(state.user.avatarId, state.user.accessories)}</span>`;
        const partnerAvHtml = `<span class="co-mini-avatar">${buildDecoratedAvatarHtml(ui.focus.partner.avatarId || 'cauliflower', ui.focus.partner.accessories)}</span>`;
        avatarsHtml = userAvHtml + partnerAvHtml;
      }
      document.getElementById('co-focus-avatars').innerHTML = avatarsHtml;
      const partnerHandle = `@${ui.focus.partner.username || 'fushfe'}`;
      const extraCount = ui.focus.groupMembers && ui.focus.groupMembers.length > 2
        ? ` +${ui.focus.groupMembers.length - 1}`
        : '';
      document.getElementById('co-focus-text').textContent = t('coFocusText', { name: partnerHandle + extraCount });
    } else {
      coPill.classList.add('hidden');
    }

    const stIdx = Math.max(0, window.SOFI_LOFI_STATIONS.findIndex((s) => s.id === ui.focus.lofiStation));
    window.sofiAudio.setLevels(ui.focus.sounds, ui.focus.lofiEnabled, stIdx);
    window.sofiAudio.start();
    window.sofiAudio.playStartChime();

    renderSoundLayersInto(document.getElementById('focus-sound-layers'), ui.focus.sounds, 'focus', 'all');
    updateFocusTimerUI();
    updateFocusPauseUI();

    clearInterval(ui.focus.intervalId);
    ui.focus.intervalId = setInterval(() => {
      if (!ui.focus.active || ui.focus.paused) return;
      ui.focus.remainingSeconds -= 1;
      updateFocusTimerUI();
      if (ui.focus.remainingSeconds <= 0) {
        completeFocusSession();
      }
    }, 1000);
  }

  function buildEnvSummaryLabel(sounds, lofiEnabled) {
    const dict = window.SOFI_I18N[state.lang];
    const activeNames = window.SOFI_SOUND_DEFS
      .filter((def) => (sounds[def.key] || 0) > 0)
      .map((def) => dict.sounds[def.key].name);
    if (lofiEnabled) activeNames.push('Sofi Radyo');
    return activeNames.length ? activeNames.slice(0, 3).join(' · ') : (state.lang === 'tr' ? 'Saf Sessizlik' : 'Pure Silence');
  }

  function updateFocusTimerUI() {
    const sec = Math.max(0, ui.focus.remainingSeconds);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    document.getElementById('focus-countdown').textContent =
      `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    const circumference = 2 * Math.PI * 112;
    const elapsedFrac = 1 - (sec / Math.max(1, ui.focus.totalSeconds));
    const fg = document.getElementById('focus-ring-fg');
    fg.style.strokeDasharray = circumference.toFixed(2);
    fg.style.strokeDashoffset = (circumference * elapsedFrac).toFixed(2);
  }

  function updateFocusPauseUI() {
    const btn = document.getElementById('focus-pause-btn');
    btn.innerHTML = ui.focus.paused ? ICONS.play : ICONS.pause;
    btn.setAttribute('aria-label', ui.focus.paused ? t('resumeLabel') : t('pauseLabel'));
  }

  function teardownFocusScreen() {
    clearInterval(ui.focus.intervalId);
    ui.focus.intervalId = null;
    ui.focus.active = false;
    window.sofiAudio.stop();
    const screen = document.getElementById('screen-focus');
    screen.classList.add('hidden');
    screen.setAttribute('aria-hidden', 'true');
    document.getElementById('device-frame').classList.remove('focus-mode-active');
  }

  function handleEarlyExit() {
    const elapsedSec = ui.focus.totalSeconds - ui.focus.remainingSeconds;
    const elapsedMin = Math.floor(elapsedSec / 60);
    teardownFocusScreen();

    const msgEl = document.getElementById('early-exit-message');
    if (elapsedMin >= 1) {
      msgEl.textContent = t('earlyExitBody', { mins: elapsedMin });
    } else {
      msgEl.textContent = t('earlyExitZeroBody');
    }
    openModal('modal-early-exit', true);
  }

  function completeFocusSession() {
    const wasBreak = ui.focus.isBreak;
    const earnedMin = ui.focus.focusMin;
    const breakMin = ui.focus.breakMin;
    const hadPartner = Boolean(ui.focus.partner);
    const groupSize = ui.focus.groupMembers ? ui.focus.groupMembers.length : 0;
    const fromNudge = ui.focus.fromNudge;
    const usedSounds = { ...ui.focus.sounds };
    const usedLofi = ui.focus.lofiEnabled;
    const savedConfig = {
      focusMin: ui.focus.focusMin,
      breakMin: ui.focus.breakMin,
      sounds: usedSounds,
      lofiEnabled: usedLofi,
      lofiStation: ui.focus.lofiStation,
      partner: ui.focus.partner,
      groupMembers: ui.focus.groupMembers,
      fromNudge
    };

    teardownFocusScreen();
    window.sofiAudio.playCompletionChime();

    if (wasBreak) {
      showToast(state.lang === 'tr' ? 'Mola tamamlandı, zihnin tazelendi!' : 'Break finished, feeling refreshed!');
      navigateTo('home');
      return;
    }

    // Track unlocked Badges & Avatars BEFORE update
    const earnedBadgesBefore = new Set(window.SOFI_BADGES.filter(isBadgeEarned).map((b) => b.id));
    const unlockedAvatarsBefore = new Set(window.SOFI_AVATARS.filter(isAvatarUnlocked).map((a) => a.id));

    // Update calendar & user stats
    const todayKey = formatDateKey(new Date());
    if (!state.calendarLogs[todayKey]) {
      state.calendarLogs[todayKey] = { minutes: 0, sessions: 0 };
    }
    state.calendarLogs[todayKey].minutes += earnedMin;
    state.calendarLogs[todayKey].sessions += 1;
    state.user.totalMinutes += earnedMin;
    state.user.coins = (state.user.coins || 0) + earnedMin; // 1 focus minute = 1 Sofi Coin!
    state.user.completedSessions += 1;

    const bs = state.user.badgeStats;
    bs.marathonSessions = (bs.marathonSessions || 0) + 1;
    if ((usedSounds.rain || 0) > 50) bs.rainOver50Sessions = (bs.rainOver50Sessions || 0) + 1;
    if ((usedSounds.cat || 0) > 0) bs.catSessions = (bs.catSessions || 0) + 1;
    if (usedLofi || state.musicConnections.spotify || state.musicConnections.ytMusic) {
      bs.radioSessions = (bs.radioSessions || 0) + 1;
    }
    if ((usedSounds.cafe || 0) > 0 || (usedSounds.library || 0) > 0) {
      bs.noisySpaceSessions = (bs.noisySpaceSessions || 0) + 1;
    }
    if (hadPartner) {
      bs.coFocusCompleted = (bs.coFocusCompleted || 0) + 1;
      if (fromNudge) bs.nudgeCoFocusCompleted = (bs.nudgeCoFocusCompleted || 0) + 1;
      if (groupSize >= 3) bs.groupCoFocus = (bs.groupCoFocus || 0) + 1;
    }
    const nowHour = new Date().getHours();
    if (nowHour >= 0 && nowHour < 5) bs.nightSessions = (bs.nightSessions || 0) + 1;
    if (nowHour >= 6 && nowHour < 9) bs.earlyBirdDone = true;

    saveState();

    const newlyUnlockedBadges = window.SOFI_BADGES.filter((b) => isBadgeEarned(b) && !earnedBadgesBefore.has(b.id));
    const newlyUnlockedAvatars = window.SOFI_AVATARS.filter((a) => isAvatarUnlocked(a) && !unlockedAvatarsBefore.has(a.id));

    // Populate celebration modal
    const celebIcon = document.getElementById('celebration-icon');
    const newBadgePill = document.getElementById('celebration-new-badge');
    const unlockedList = document.getElementById('celebration-unlocked-list');

    const rewardCards = [];
    newlyUnlockedAvatars.forEach((av) => {
      rewardCards.push(`
        <div class="celebration-unlocked-item">
          <img src="${av.img}" alt="${av[state.lang].name}" />
          <div>
            <strong style="display:block;font-size:13.5px">${t('newAvatarLabel')}: ${av[state.lang].name}</strong>
            <span style="font-size:11.5px;color:var(--text-secondary)">${av[state.lang].hint}</span>
          </div>
        </div>`);
    });
    newlyUnlockedBadges.forEach((b) => {
      rewardCards.push(`
        <div class="celebration-unlocked-item">
          <div class="badge-emblem" style="background:${b.bg};color:${b.color};margin:0;flex-shrink:0;width:40px;height:40px">${ICONS[b.icon] || ICONS.spark}</div>
          <div>
            <strong style="display:block;font-size:13.5px">${b[state.lang].name}</strong>
            <span style="font-size:11.5px;color:var(--text-secondary)">${b[state.lang].desc}</span>
          </div>
        </div>`);
    });

    if (newlyUnlockedAvatars.length > 0) {
      const av = newlyUnlockedAvatars[0];
      celebIcon.style.background = av.bg;
      celebIcon.innerHTML = `<img src="${av.img}" style="width:100%;height:100%;border-radius:50%;object-fit:cover" alt="" />`;
    } else if (newlyUnlockedBadges.length > 0) {
      const b = newlyUnlockedBadges[0];
      celebIcon.style.background = b.bg;
      celebIcon.style.color = b.color;
      celebIcon.innerHTML = ICONS[b.icon] || ICONS.spark;
    } else {
      celebIcon.style.background = 'var(--sage-soft)';
      celebIcon.style.color = 'var(--sage-strong)';
      celebIcon.innerHTML = ICONS.check;
    }

    if (rewardCards.length > 0) {
      newBadgePill.classList.remove('hidden');
      unlockedList.classList.remove('hidden');
      unlockedList.innerHTML = rewardCards.join('');
    } else {
      newBadgePill.classList.add('hidden');
      unlockedList.classList.add('hidden');
    }

    document.getElementById('complete-message').innerHTML =
      `<span class="coin-reward-chip"><span class="coin-icon sm"></span>${t('coinEarnedMsg', { mins: earnedMin })}</span><br/>${escapeHtml(t('completeSubtitle', { mins: earnedMin }))}`;
    const breakBtn = document.getElementById('complete-start-break-btn');
    breakBtn.textContent = t('startBreakBtn', { breakMin });
    breakBtn.onclick = () => {
      startFocusSession({ ...savedConfig, isBreak: true });
    };

    openModal('modal-complete', true);
    renderHome();
    renderCustomize();
    renderAccount();
  }

  /* =======================================================
     SCREEN D: CLICKABLE ACCOUNT HUB
     ======================================================= */
  function renderSavedEnvs() {
    const envsList = document.getElementById('saved-envs-list');
    if (!envsList) return;
    if (state.savedEnvs.length === 0) {
      envsList.innerHTML = `<div class="soft-card" style="text-align:center;color:var(--text-secondary);font-size:13px">${t('savedEnvsEmpty')}</div>`;
      return;
    }

    const dict = window.SOFI_I18N[state.lang];
    const isDark = state.theme === 'dark';

    envsList.innerHTML = state.savedEnvs.map((env) => {
      const pal = window.SOFI_ENV_PALETTE.find((p) => p.id === env.colorId) || window.SOFI_ENV_PALETTE[0];
      const activeSoundNames = window.SOFI_SOUND_DEFS
        .filter((def) => (env.sounds && env.sounds[def.key] > 0))
        .map((def) => dict.sounds[def.key].name);
      if (env.lofiEnabled) activeSoundNames.push('Sofi Radyo');

      const styleVars = `
        --env-bg: ${isDark ? pal.darkBg : pal.lightBg};
        --env-border: ${isDark ? pal.darkBorder : pal.lightBorder};
        --env-text: ${isDark ? pal.darkText : pal.lightText};
        --env-btn-bg: ${pal.btnBg};
        --env-btn-text: ${pal.btnText};
      `;

      return `
        <div class="saved-env-card palette-themed" style="${styleVars}">
          <div class="env-left">
            <div class="env-icon-box">${ICONS[env.icon] || ICONS.moon}</div>
            <div class="env-meta">
              <h3 class="env-title">${escapeHtml(env.name)}</h3>
              <div class="env-tags">
                <span class="env-chip">${env.focusMin}/${env.breakMin} ${dict.minShort}</span>
                ${activeSoundNames.slice(0, 2).map((n) => `<span class="env-chip">${n}</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="env-actions">
            <button class="env-play-btn tactile-press" data-play-env="${env.id}" aria-label="${dict.startNow}">
              ${ICONS.play}
            </button>
          </div>
        </div>`;
    }).join('');
  }

  function renderBadgesShelf() {
    const earnedCount = window.SOFI_BADGES.filter(isBadgeEarned).length;
    document.getElementById('badges-count-pill').textContent = t('badgesCount', {
      earned: earnedCount,
      total: window.SOFI_BADGES.length
    });

    document.querySelectorAll('#badge-cat-pills [data-badge-cat]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.badgeCat === ui.badgeCategory);
    });

    const visibleBadges = window.SOFI_BADGES.filter(
      (b) => ui.badgeCategory === 'all' || b.category === ui.badgeCategory
    );

    document.getElementById('badges-grid').innerHTML = visibleBadges.map((b) => {
      const earned = isBadgeEarned(b);
      return `
        <button class="badge-tile ${earned ? 'earned' : 'locked'}" data-badge-id="${b.id}">
          <div class="badge-emblem" style="background:${earned ? b.bg : 'var(--bg-card)'};color:${earned ? b.color : 'var(--text-muted)'}">
            ${ICONS[b.icon] || ICONS.spark}
            ${earned ? '' : `<span class="badge-lock-mini">${ICONS.lock}</span>`}
          </div>
          <span class="badge-label">${b[state.lang].name}</span>
        </button>`;
    }).join('');
  }

  function renderAvatarCollection() {
    const grid = document.getElementById('avatar-collection-grid');
    if (!grid) return;
    const total = state.user.totalMinutes;

    grid.innerHTML = window.SOFI_AVATARS.map((av) => {
      const unlocked = isAvatarUnlocked(av);
      const equipped = !state.user.customAvatarUrl && state.user.avatarId === av.id;
      const pct = av.unlockMin === 0 ? 100 : Math.min(100, Math.round((total / av.unlockMin) * 100));

      return `
        <button class="avatar-card ${equipped ? 'equipped' : ''} ${unlocked ? '' : 'locked'}" data-pick-avatar="${av.id}">
          <div class="avatar-card-img-wrap">
            <img src="${av.img}" alt="${av[state.lang].name}" />
            ${unlocked ? '' : `<span class="avatar-lock-badge">${ICONS.lock}</span>`}
          </div>
          <span class="avatar-card-name">${av[state.lang].name}</span>
          <span class="avatar-card-hint">${av[state.lang].hint}</span>
          ${unlocked
            ? `<span class="avatar-status-pill">${equipped ? t('avatarEquipped') : t('avatarUseBtn')}</span>`
            : `<div class="avatar-mini-bar"><span style="width:${pct}%"></span></div>`
          }
        </button>`;
    }).join('');
  }

  function renderAccount() {
    renderUserAvatarInto(document.getElementById('account-avatar'));
    updateCoinDisplays();
    document.getElementById('account-name').textContent = `@${state.user.username}`;
    const emailEl = document.getElementById('account-email');
    if (emailEl) emailEl.textContent = state.user.email || `${state.user.username}@sofi.app`;
    document.getElementById('stat-hours').textContent = (state.user.totalMinutes / 60).toFixed(1);
    document.getElementById('stat-sessions').textContent = state.user.completedSessions;
    document.getElementById('stat-streak').textContent = state.user.streakDays;
    document.getElementById('my-invite-code').textContent = state.user.inviteCode;

    switchAccountTab(ui.accountTab);
    renderSavedEnvs();
    renderBadgesShelf();
    renderAvatarCollection();

    // Friends list (all using cute decorated veggie avatars + @usernames)
    const statusMap = {
      online: t('statusOnline'),
      focusing: t('statusFocusing'),
      away: t('statusAway')
    };

    document.getElementById('friends-list').innerHTML = state.friends.map((fr) => `
      <div class="friend-row">
        <div class="friend-left">
          <div class="avatar-sm has-veggie">
            ${buildDecoratedAvatarHtml(fr.avatarId || 'tomato', fr.accessories, `@${fr.username}`)}
            <span class="status-indicator ${fr.status}"></span>
          </div>
          <div>
            <span class="friend-name">@${escapeHtml(fr.username)}</span>
            <span class="friend-sub">${state.lang === 'tr' ? fr.roleTr : fr.roleEn} · ${statusMap[fr.status] || statusMap.online}</span>
          </div>
        </div>
        <button class="nudge-btn ${fr.nudged ? 'nudged' : ''}" data-nudge-friend="${fr.id}">
          ${ICONS.nudge}
          <span>${fr.nudged ? t('nudgedBtn') : t('nudgeBtn')}</span>
        </button>
      </div>
    `).join('');

    updateNotifDots();
  }

  /* =======================================================
     SCREEN E: NOTIFICATIONS
     ======================================================= */
  function renderNotifications() {
    const listEl = document.getElementById('notifications-list');
    const pending = state.notifications.filter((n) => n.status === 'pending');

    if (pending.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state-card">
          <div class="empty-state-icon">${ICONS.nudge}</div>
          <h3>${t('noNotificationsTitle')}</h3>
          <p>${t('noNotificationsDesc')}</p>
          <button class="btn-secondary tactile-press" id="restore-demo-notif-btn">${t('restoreDemoNotif')}</button>
        </div>`;
      return;
    }

    const dict = window.SOFI_I18N[state.lang];
    listEl.innerHTML = pending.map((n) => {
      const soundLabels = window.SOFI_SOUND_DEFS
        .filter((def) => n.sounds && n.sounds[def.key] > 0)
        .map((def) => dict.sounds[def.key].name);
      if (n.lofiEnabled) soundLabels.push('Sofi Radyo');

      return `
        <article class="notif-card" data-notif-card="${n.id}">
          <div class="notif-top">
            <div class="avatar-sm has-veggie">${buildDecoratedAvatarHtml(n.avatarId || 'cauliflower', n.accessories, `@${n.friendUsername}`)}</div>
            <div class="notif-meta">
              <span class="notif-name">@${escapeHtml(n.friendUsername)}</span>
              <span class="notif-time">${state.lang === 'tr' ? n.timeTr : n.timeEn}</span>
            </div>
          </div>
          <p class="notif-message">${escapeHtml(state.lang === 'tr' ? n.messageTr : n.messageEn)}</p>
          <div class="notif-preset-pills">
            <span class="notif-pill">${n.focusMin}/${n.breakMin} ${dict.minShort}</span>
            ${soundLabels.map((lbl) => `<span class="notif-pill">${lbl}</span>`).join('')}
          </div>
          <div class="notif-actions">
            <button class="btn-primary tactile-press" data-accept-notif="${n.id}">${dict.acceptBtn}</button>
            <button class="btn-secondary tactile-press" data-decline-notif="${n.id}">${dict.declineBtn}</button>
          </div>
        </article>`;
    }).join('');
  }

  function updateNotifDots() {
    const hasUnread = state.notifications.some((n) => n.status === 'pending');
    ['home-notif-dot', 'account-notif-dot'].forEach((id) => {
      const dot = document.getElementById(id);
      if (dot) dot.classList.toggle('empty', !hasUnread);
    });
  }

  /* =======================================================
     SCREEN F: SETTINGS
     ======================================================= */
  function renderSettings() {
    applyTheme();
    document.getElementById('tactile-toggle-input').checked = state.tactileAudio !== false;
    window.sofiAudio.tactileEnabled = state.tactileAudio !== false;

    const emailDisp = document.getElementById('settings-email-display');
    if (emailDisp) emailDisp.textContent = state.user.email || `${state.user.username}@sofi.app`;
    const userIn = document.getElementById('settings-username-input');
    if (userIn) userIn.value = state.user.username;

    renderUserAvatarInto(document.getElementById('settings-avatar-preview'));

    document.getElementById('avatar-choices-row').innerHTML = window.SOFI_AVATARS.map((av) => {
      const unlocked = isAvatarUnlocked(av);
      const active = !state.user.customAvatarUrl && state.user.avatarId === av.id;
      return `
        <button class="avatar-choice-btn ${active ? 'active' : ''} ${unlocked ? '' : 'locked'}" data-pick-avatar="${av.id}" title="${av[state.lang].name}">
          <img src="${av.img}" alt="${av[state.lang].name}" />
          ${unlocked ? '' : `<span class="avatar-choice-lock">${ICONS.lock}</span>`}
        </button>`;
    }).join('');

    renderMusicAppsInto(document.getElementById('settings-music-apps'));
  }

  /* =======================================================
     MODALS MANAGEMENT (INCLUDING 6-COLOR PALETTE PICKER)
     ======================================================= */
  function openModal(modalId, centered = false) {
    const backdrop = document.getElementById('modal-backdrop');
    backdrop.classList.remove('hidden');
    backdrop.classList.toggle('centered', centered);

    backdrop.querySelectorAll('.bottom-sheet, .center-dialog').forEach((el) => {
      el.classList.toggle('hidden', el.id !== modalId);
    });
  }

  function closeAllModals() {
    const backdrop = document.getElementById('modal-backdrop');
    backdrop.classList.add('hidden');
    backdrop.querySelectorAll('.bottom-sheet, .center-dialog').forEach((el) => el.classList.add('hidden'));
  }

  function renderPalettePicker() {
    const picker = document.getElementById('color-palette-picker');
    if (!picker) return;
    picker.innerHTML = window.SOFI_ENV_PALETTE.map((pal) => `
      <button type="button" class="palette-swatch-btn ${ui.mixer.saveColorId === pal.id ? 'active' : ''}" data-pick-color="${pal.id}">
        <span class="palette-dot" style="background:${pal.hex}"></span>
        <span>${pal.name}</span>
      </button>
    `).join('');
  }

  function openGuideModal(guideId) {
    const g = window.SOFI_GUIDES.find((item) => item.id === guideId);
    if (!g) return;
    ui.activeGuideId = guideId;
    const content = g[state.lang];
    const ratioEl = document.getElementById('guide-modal-ratio');
    ratioEl.textContent = g.ratio;
    ratioEl.className = `guide-ratio-badge ${g.accent}`;
    document.getElementById('guide-modal-title').textContent = content.title;
    document.getElementById('guide-modal-tag').textContent = content.tag;
    document.getElementById('guide-modal-how').textContent = content.how;
    document.getElementById('guide-modal-best').textContent = content.bestFor;
    openModal('modal-guide', false);
  }

  function openBadgeModal(badgeId) {
    const b = window.SOFI_BADGES.find((item) => item.id === badgeId);
    if (!b) return;
    const earned = isBadgeEarned(b);
    const iconEl = document.getElementById('badge-dialog-icon');
    iconEl.style.background = earned ? b.bg : 'var(--bg-card-subtle)';
    iconEl.style.color = earned ? b.color : 'var(--text-muted)';
    iconEl.innerHTML = ICONS[b.icon] || ICONS.spark;

    const statusEl = document.getElementById('badge-dialog-status');
    statusEl.textContent = earned ? t('badgeUnlockedLabel') : `${t('badgeLockedLabel')} · ${b[state.lang].req}`;
    statusEl.classList.toggle('locked', !earned);

    document.getElementById('badge-dialog-name').textContent = b[state.lang].name;
    document.getElementById('badge-dialog-desc').textContent = b[state.lang].desc;
    openModal('modal-badge', true);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function renderAll() {
    renderHome();
    renderGroups();
    renderMixer();
    renderCustomize();
    renderAccount();
    renderNotifications();
    renderSettings();
  }

  /* =======================================================
     ROTARY DIAL INTERACTION
     ======================================================= */
  function initRotaryDial() {
    const dial = document.getElementById('rotary-dial');
    let dragging = false;

    function updateFromPointer(clientX, clientY) {
      const rect = dial.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let deg = Math.atan2(clientY - cy, clientX - cx) * (180 / Math.PI) + 90;
      if (deg < 0) deg += 360;
      const rawMins = 5 + (deg / 360) * (120 - 5);
      const snapped = Math.max(5, Math.min(120, Math.round(rawMins / 5) * 5));
      setMixerMinutes(snapped, true);
    }

    dial.addEventListener('pointerdown', (e) => {
      dragging = true;
      dial.classList.add('dragging');
      dial.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX, e.clientY);
    });

    dial.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromPointer(e.clientX, e.clientY);
    });

    const endDrag = () => {
      dragging = false;
      dial.classList.remove('dragging');
    };
    dial.addEventListener('pointerup', endDrag);
    dial.addEventListener('pointercancel', endDrag);

    dial.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        setMixerMinutes(ui.mixer.focusMin + 5, true);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        setMixerMinutes(ui.mixer.focusMin - 5, true);
      }
    });

    document.getElementById('dial-minus').addEventListener('click', () => setMixerMinutes(ui.mixer.focusMin - 5, true));
    document.getElementById('dial-plus').addEventListener('click', () => setMixerMinutes(ui.mixer.focusMin + 5, true));
  }

  /* =======================================================
     HOLD-FOR-2-SECONDS EXIT INTERACTION
     ======================================================= */
  function initHoldToExit() {
    const btn = document.getElementById('hold-exit-btn');
    const fill = document.getElementById('hold-exit-fill');
    const label = document.getElementById('hold-exit-label');
    const DURATION_MS = 2000;

    let holding = false;
    let startTime = 0;
    let rafId = null;

    function resetHold(showWarning = false) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      const elapsed = holding ? performance.now() - startTime : 0;
      holding = false;
      btn.classList.remove('holding');
      fill.style.transition = 'width 0.22s ease';
      fill.style.width = '0%';
      label.textContent = t('holdToEndIdle');
      if (showWarning && elapsed > 80 && elapsed < DURATION_MS) {
        showToast(t('holdTooShortToast'));
      }
    }

    function step(now) {
      if (!holding) return;
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
      fill.style.width = `${pct}%`;

      const secLeft = Math.max(0.1, (DURATION_MS - elapsed) / 1000).toFixed(1);
      label.textContent = t('holdToEndActive', { sec: secLeft });

      if (elapsed >= DURATION_MS) {
        holding = false;
        btn.classList.remove('holding');
        fill.style.width = '0%';
        label.textContent = t('holdToEndIdle');
        handleEarlyExit();
        return;
      }
      rafId = requestAnimationFrame(step);
    }

    btn.addEventListener('pointerdown', (e) => {
      if (!ui.focus.active) return;
      e.preventDefault();
      holding = true;
      startTime = performance.now();
      btn.classList.add('holding');
      fill.style.transition = 'none';
      btn.setPointerCapture(e.pointerId);
      rafId = requestAnimationFrame(step);
    });

    btn.addEventListener('pointerup', () => resetHold(true));
    btn.addEventListener('pointercancel', () => resetHold(false));
  }

  /* =======================================================
     GLOBAL EVENT DELEGATION & WIRING
     ======================================================= */
  function bindEvents() {
    document.addEventListener('click', (e) => {
      // Main Navigation
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        const target = navBtn.dataset.nav;
        if (target === 'mixer' && ui.currentScreen === 'mixer') {
          navigateTo(ui.previousTab === 'mixer' ? 'home' : ui.previousTab);
        } else {
          navigateTo(target);
        }
        return;
      }

      // Close Modals
      if (e.target.closest('[data-close-modal]')) {
        closeAllModals();
        return;
      }

      // Account Clickable Hub Tabs
      const accTabBtn = e.target.closest('[data-account-tab]');
      if (accTabBtn) {
        switchAccountTab(accTabBtn.dataset.accountTab);
        return;
      }

      // Badge Category Filter
      const badgeCatBtn = e.target.closest('[data-badge-cat]');
      if (badgeCatBtn) {
        ui.badgeCategory = badgeCatBtn.dataset.badgeCat;
        renderBadgesShelf();
        return;
      }

      // Sound Category Filter on Mixer
      const soundCatBtn = e.target.closest('[data-sound-cat]');
      if (soundCatBtn) {
        ui.soundCategory = soundCatBtn.dataset.soundCat;
        document.querySelectorAll('#sound-cat-pills [data-sound-cat]').forEach((b) => {
          b.classList.toggle('active', b.dataset.soundCat === ui.soundCategory);
        });
        renderSoundLayersInto(document.getElementById('sound-layers-list'), ui.mixer.sounds, 'mixer', ui.soundCategory);
        return;
      }

      // Calendar view switch
      const calViewBtn = e.target.closest('[data-cal-view]');
      if (calViewBtn) {
        ui.calendarView = calViewBtn.dataset.calView;
        renderCalendar();
        return;
      }

      // Calendar day selection
      const calDayBtn = e.target.closest('[data-cal-date]');
      if (calDayBtn) {
        ui.selectedDateKey = calDayBtn.dataset.calDate;
        renderCalendar();
        return;
      }

      // Guide card open
      const guideCard = e.target.closest('[data-guide-id]');
      if (guideCard) {
        openGuideModal(guideCard.dataset.guideId);
        return;
      }

      // Template chip selection
      const tplBtn = e.target.closest('[data-template]');
      if (tplBtn) {
        const tp = TEMPLATES.find((x) => x.id === tplBtn.dataset.template);
        if (tp) setMixerMinutes(tp.focusMin, true);
        else {
          ui.mixer.templateId = 'custom';
          updateDialVisual();
        }
        return;
      }

      // Sound icon mute/unmute toggle
      const soundToggle = e.target.closest('[data-sound-toggle]');
      if (soundToggle) {
        const key = soundToggle.dataset.soundToggle;
        const scope = soundToggle.dataset.soundScope;
        const targetObj = scope === 'focus' ? ui.focus.sounds : ui.mixer.sounds;
        if (targetObj[key] > 0) {
          ui.mixer.lastNonZero[key] = targetObj[key];
          targetObj[key] = 0;
        } else {
          targetObj[key] = ui.mixer.lastNonZero[key] || 50;
        }
        if (scope === 'focus') {
          const stIdx = Math.max(0, window.SOFI_LOFI_STATIONS.findIndex((s) => s.id === ui.focus.lofiStation));
          window.sofiAudio.setLevels(ui.focus.sounds, ui.focus.lofiEnabled, stIdx);
          renderSoundLayersInto(document.getElementById('focus-sound-layers'), ui.focus.sounds, 'focus', 'all');
          document.getElementById('focus-env-name').textContent = buildEnvSummaryLabel(ui.focus.sounds, ui.focus.lofiEnabled);
        } else {
          renderSoundLayersInto(document.getElementById('sound-layers-list'), ui.mixer.sounds, 'mixer', ui.soundCategory);
          updateActiveSoundsCounter();
          if (targetObj[key] > 0 && !ui.audioPreviewActive) startMixerPreview();
          else syncAudioFromMixer();
        }
        return;
      }

      // Lo-Fi Station pick
      const stationBtn = e.target.closest('[data-lofi-station]');
      if (stationBtn) {
        ui.mixer.lofiStation = stationBtn.dataset.lofiStation;
        ui.mixer.lofiEnabled = true;
        renderLofiSection();
        if (!ui.audioPreviewActive) startMixerPreview();
        else syncAudioFromMixer();
        return;
      }

      // External Music Service toggle
      const musicBtn = e.target.closest('[data-toggle-music]');
      if (musicBtn) {
        const key = musicBtn.dataset.toggleMusic;
        state.musicConnections[key] = !state.musicConnections[key];
        saveState();
        renderMusicAppsInto(document.getElementById('mixer-music-apps'));
        renderMusicAppsInto(document.getElementById('settings-music-apps'));
        const label = key === 'spotify' ? 'Spotify' : 'YouTube Music';
        showToast(state.musicConnections[key] ? `${label} ${t('connected')}` : `${label} ${t('disconnectBtn')}`);
        return;
      }

      // Saved Environment one-tap Play
      const playEnvBtn = e.target.closest('[data-play-env]');
      if (playEnvBtn) {
        const env = state.savedEnvs.find((x) => x.id === playEnvBtn.dataset.playEnv);
        if (env) {
          startFocusSession({
            focusMin: env.focusMin,
            breakMin: env.breakMin,
            sounds: env.sounds,
            lofiEnabled: env.lofiEnabled,
            lofiStation: env.lofiStation,
            envLabel: env.name,
            partner: null
          });
        }
        return;
      }

      // Badge tile inspect
      const badgeTile = e.target.closest('[data-badge-id]');
      if (badgeTile) {
        openBadgeModal(badgeTile.dataset.badgeId);
        return;
      }

      // Auth mode switch (Giriş Yap / Kayıt Ol)
      const authModeBtn = e.target.closest('[data-auth-mode]');
      if (authModeBtn) {
        ui.authMode = authModeBtn.dataset.authMode;
        updateAuthModeUI();
        return;
      }

      // Auth username suggestion chip
      const suggestBtn = e.target.closest('[data-suggest-username]');
      if (suggestBtn) {
        const uIn = document.getElementById('auth-username-input');
        if (uIn) uIn.value = suggestBtn.dataset.suggestUsername;
        return;
      }

      // Pomodoro Group filter pills
      const grpFilterBtn = e.target.closest('[data-group-filter]');
      if (grpFilterBtn) {
        ui.groupFilter = grpFilterBtn.dataset.groupFilter;
        renderGroups();
        return;
      }

      // Join / Leave Pomodoro Group
      const grpJoinBtn = e.target.closest('[data-toggle-group-join]');
      if (grpJoinBtn) {
        toggleGroupJoin(grpJoinBtn.dataset.toggleGroupJoin);
        return;
      }

      // Enter Pomodoro Group Room
      const grpEnterBtn = e.target.closest('[data-enter-group]');
      if (grpEnterBtn) {
        enterGroupSession(grpEnterBtn.dataset.enterGroup);
        return;
      }

      // Create Group modal ratio choice
      const grpRatioBtn = e.target.closest('[data-group-ratio]');
      if (grpRatioBtn) {
        ui.createGroupRatio = grpRatioBtn.dataset.groupRatio;
        document.querySelectorAll('#group-ratio-picker [data-group-ratio]').forEach((b) => {
          b.classList.toggle('active', b.dataset.groupRatio === ui.createGroupRatio);
        });
        return;
      }

      // Customize: Switch Veggie Avatar on stage
      const custAvBtn = e.target.closest('[data-customize-avatar]');
      if (custAvBtn) {
        const av = getAvatarById(custAvBtn.dataset.customizeAvatar);
        if (isAvatarUnlocked(av)) {
          state.user.avatarId = av.id;
          state.user.customAvatarUrl = null;
          ui.customizePreviewAvatarId = null;
          saveState();
          renderHome();
          renderAccount();
          renderSettings();
          renderGroups();
          showToast(t('avatarChangedToast', { name: av[state.lang].name }));
        } else {
          ui.customizePreviewAvatarId = av.id;
        }
        renderCustomize();
        return;
      }

      // Customize: Switch Wardrobe Category Tab (hat / headband / glasses / neck)
      const accCatBtn = e.target.closest('[data-acc-cat]');
      if (accCatBtn) {
        ui.customizeCat = accCatBtn.dataset.accCat;
        renderCustomize();
        return;
      }

      // Customize: Switch Wardrobe Filter (all / owned / market)
      const wfBtn = e.target.closest('[data-wardrobe-filter]');
      if (wfBtn) {
        ui.wardrobeFilter = wfBtn.dataset.wardrobeFilter;
        renderCustomize();
        return;
      }

      // Customize Market: Buy Accessory with Focus Coins
      const buyBtn = e.target.closest('[data-buy-acc]');
      if (buyBtn) {
        buyAccessory(buyBtn.dataset.buyAcc);
        return;
      }

      // Customize Market: Cancel Try-On preview
      if (e.target.closest('[data-cancel-tryon]')) {
        ui.tryOnItemId = null;
        renderCustomize();
        return;
      }

      // Customize: Equip Owned Accessory OR Try-On Market Accessory
      const equipAccBtn = e.target.closest('[data-equip-acc]');
      if (equipAccBtn) {
        const slot = equipAccBtn.dataset.equipSlot;
        const accId = equipAccBtn.dataset.equipAcc || null;
        if (!state.user.accessories) state.user.accessories = { hat: null, glasses: null, neck: null };

        if (!accId) {
          state.user.accessories[slot] = null;
          ui.tryOnItemId = null;
          saveState();
          renderCustomize();
          renderHome();
          renderAccount();
          renderSettings();
          renderGroups();
          if (state.tactileAudio !== false) window.sofiAudio.playTactileTick();
          return;
        }

        const item = window.SOFI_ACCESSORIES.find((a) => a.id === accId);
        if (!item) return;

        if (!isAccessoryOwned(item)) {
          // Toggle live Try-On preview & show Market Buy Bar
          ui.tryOnItemId = ui.tryOnItemId === item.id ? null : item.id;
          renderCustomize();
          if (state.tactileAudio !== false) window.sofiAudio.playTactileTick();
          return;
        }

        ui.tryOnItemId = null;
        state.user.accessories[slot] = state.user.accessories[slot] === accId ? null : accId;
        state.user.customAvatarUrl = null;
        saveState();
        renderCustomize();
        renderHome();
        renderAccount();
        renderSettings();
        renderGroups();
        if (state.tactileAudio !== false) window.sofiAudio.playTactileTick();
        return;
      }

      // Nudge friend button
      const nudgeBtn = e.target.closest('[data-nudge-friend]');
      if (nudgeBtn) {
        const fr = state.friends.find((f) => f.id === nudgeBtn.dataset.nudgeFriend);
        if (!fr) return;
        fr.nudged = true;
        saveState();
        renderAccount();
        showToast(t('nudgeSentToast', { name: `@${fr.username}` }));

        setTimeout(() => {
          ui.pendingNudgeFriend = fr;
          const banner = document.getElementById('nudge-accepted-banner');
          document.getElementById('nudge-accepted-text').textContent = t('nudgeAcceptedBanner', { name: `@${fr.username}` });
          banner.classList.remove('hidden');
        }, 1300);
        return;
      }

      // Accept incoming notification nudge
      const acceptNotifBtn = e.target.closest('[data-accept-notif]');
      if (acceptNotifBtn) {
        const n = state.notifications.find((item) => item.id === acceptNotifBtn.dataset.acceptNotif);
        if (!n) return;
        n.status = 'accepted';
        saveState();
        updateNotifDots();
        showToast(t('acceptedToast', { name: `@${n.friendUsername}` }));
        startFocusSession({
          focusMin: n.focusMin,
          breakMin: n.breakMin,
          sounds: n.sounds,
          lofiEnabled: n.lofiEnabled,
          lofiStation: n.lofiStation,
          fromNudge: true,
          partner: { username: n.friendUsername, avatarId: n.avatarId, accessories: n.accessories }
        });
        return;
      }

      // Decline incoming notification
      const declineNotifBtn = e.target.closest('[data-decline-notif]');
      if (declineNotifBtn) {
        const n = state.notifications.find((item) => item.id === declineNotifBtn.dataset.declineNotif);
        if (!n) return;
        n.status = 'declined';
        saveState();
        renderNotifications();
        updateNotifDots();
        showToast(t('declinedToast', { name: `@${n.friendUsername}` }));
        return;
      }

      // Restore sample notification demo button
      if (e.target.closest('#restore-demo-notif-btn')) {
        state.notifications = window.createDefaultSofiState().notifications;
        saveState();
        renderNotifications();
        updateNotifDots();
        return;
      }

      // Language choice
      const langBtn = e.target.closest('[data-lang-choice]');
      if (langBtn) {
        state.lang = langBtn.dataset.langChoice;
        saveState();
        applyLanguage();
        return;
      }

      // Veggie Avatar picker (both Account > Avatarlar and Settings)
      const avatarPick = e.target.closest('[data-pick-avatar]');
      if (avatarPick) {
        const av = window.SOFI_AVATARS.find((a) => a.id === avatarPick.dataset.pickAvatar);
        if (!av) return;
        if (!isAvatarUnlocked(av)) {
          const left = Math.max(1, av.unlockMin - state.user.totalMinutes);
          showToast(t('avatarLockedToast', { name: av[state.lang].name, left }));
          return;
        }
        state.user.avatarId = av.id;
        state.user.customAvatarUrl = null;
        saveState();
        renderHome();
        renderAccount();
        renderSettings();
        showToast(t('avatarChangedToast', { name: av[state.lang].name }));
        return;
      }

      // Save Modal Color Palette choice
      const colorOpt = e.target.closest('[data-pick-color]');
      if (colorOpt) {
        ui.mixer.saveColorId = colorOpt.dataset.pickColor;
        renderPalettePicker();
        return;
      }

      // Save Modal Icon choice
      const envIconOpt = e.target.closest('[data-env-icon]');
      if (envIconOpt) {
        ui.mixer.saveIcon = envIconOpt.dataset.envIcon;
        document.querySelectorAll('.env-icon-opt').forEach((b) => {
          b.classList.toggle('active', b.dataset.envIcon === ui.mixer.saveIcon);
        });
      }
    });

    // Home mini-avatar pill -> jump straight to Avatar Style Studio (Süsle)!
    document.getElementById('home-mini-avatar').addEventListener('click', () => {
      navigateTo('customize');
    });

    // Email Auth form submission
    document.getElementById('auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const emailVal = document.getElementById('auth-email-input').value.trim();
      const pwdVal = document.getElementById('auth-password-input').value;
      const userRaw = document.getElementById('auth-username-input').value;
      const errEl = document.getElementById('auth-error-msg');

      const showErr = (msg) => {
        errEl.textContent = msg;
        errEl.classList.remove('hidden');
      };

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        showErr(t('authInvalidEmail'));
        return;
      }
      if (pwdVal.length < 6) {
        showErr(t('authInvalidPassword'));
        return;
      }
      const cleanUser = sanitizeUsername(userRaw);
      if (ui.authMode === 'register' && cleanUser.length < 3) {
        showErr(t('authInvalidUsername'));
        return;
      }
      if (userRaw.trim().length > 0 && cleanUser.length < 3) {
        showErr(t('authInvalidUsername'));
        return;
      }
      errEl.classList.add('hidden');
      completeEmailAuth(emailVal, cleanUser || state.user.username);
    });

    // Auth password visibility toggle
    document.getElementById('auth-pwd-toggle').addEventListener('click', () => {
      const pwdIn = document.getElementById('auth-password-input');
      pwdIn.type = pwdIn.type === 'password' ? 'text' : 'password';
    });

    // Auth quick demo login
    document.getElementById('auth-demo-btn').addEventListener('click', () => {
      completeEmailAuth('trakyadacicek@sofi.app', 'trakyadacicek');
    });

    // Customize: Shuffle random OWNED accessories
    document.getElementById('customize-random-btn').addEventListener('click', () => {
      const owned = window.SOFI_ACCESSORIES.filter(isAccessoryOwned);
      const hats = owned.filter((a) => a.slot === 'hat');
      const glasses = owned.filter((a) => a.slot === 'glasses');
      const necks = owned.filter((a) => a.slot === 'neck');
      state.user.accessories = {
        hat: hats.length ? hats[Math.floor(Math.random() * hats.length)].id : null,
        glasses: glasses.length ? glasses[Math.floor(Math.random() * glasses.length)].id : null,
        neck: necks.length ? necks[Math.floor(Math.random() * necks.length)].id : null
      };
      ui.tryOnItemId = null;
      state.user.customAvatarUrl = null;
      saveState();
      renderCustomize();
      renderHome();
      renderAccount();
      renderSettings();
      renderGroups();
      showToast(t('customizeSavedToast'));
    });

    // Customize: Clear all accessories
    document.getElementById('customize-clear-btn').addEventListener('click', () => {
      state.user.accessories = { hat: null, glasses: null, neck: null };
      ui.tryOnItemId = null;
      saveState();
      renderCustomize();
      renderHome();
      renderAccount();
      renderSettings();
      renderGroups();
      showToast(t('customizeClearedToast'));
    });

    // Groups: Open Schedule New Pomodoro Group Modal
    document.getElementById('open-create-group-btn').addEventListener('click', () => {
      document.getElementById('create-group-title').value = '';
      openModal('modal-create-group', false);
    });

    // Groups: Confirm Create New Pomodoro Group
    document.getElementById('confirm-create-group-btn').addEventListener('click', () => {
      const titleIn = document.getElementById('create-group-title').value.trim();
      const timeVal = document.getElementById('create-group-time').value || '20:00';
      const soundPick = document.getElementById('create-group-sound').value || 'rain';
      const [fMin, bMin] = ui.createGroupRatio.split('-').map(Number);
      const ratioStr = `${fMin}×${bMin}`;
      const uname = state.user.username;

      const soundPresets = {
        rain: { ...createEmptySoundMap(), rain: 55, library: 30 },
        fireplace: { ...createEmptySoundMap(), fireplace: 50, cat: 40 },
        cafe: { ...createEmptySoundMap(), cafe: 45, sketch: 25 },
        forest: { ...createEmptySoundMap(), forest: 60 }
      };

      const newGroup = {
        id: `grp-${Date.now()}`,
        hostUsername: uname,
        hostAvatarId: state.user.avatarId,
        hostAccessories: { ...state.user.accessories },
        time: timeVal,
        focusMin: fMin,
        breakMin: bMin,
        status: 'scheduled',
        featured: false,
        titleTr: titleIn || `${timeVal} Ortak Odak`,
        titleEn: titleIn || `${timeVal} Shared Focus`,
        noteTr: `${uname} adlı kullanıcı ${timeVal.replace(':', '.')}'da ${ratioStr} pomodoro planladı. İstersen katılabilirsin!`,
        noteEn: `${uname} scheduled a ${ratioStr} pomodoro at ${timeVal}. Join if you want!`,
        sounds: soundPresets[soundPick] || soundPresets.rain,
        lofiEnabled: soundPick === 'cafe',
        lofiStation: 'night-studio',
        maxMembers: 8,
        joined: true,
        members: [
          { username: uname, avatarId: state.user.avatarId, accessories: { ...state.user.accessories } }
        ]
      };

      state.pomodoroGroups.unshift(newGroup);
      saveState();
      closeAllModals();
      renderGroups();
      renderHomeGroupSpotlight();
      showToast(t('groupCreatedToast', { time: timeVal, ratio: ratioStr }));
    });

    // Mute All Sounds button on Mixer
    document.getElementById('mute-all-sounds-btn').addEventListener('click', () => {
      ui.mixer.sounds = createEmptySoundMap();
      ui.mixer.lofiEnabled = false;
      stopMixerPreview();
      renderMixer();
    });

    // Sound sliders live input
    document.addEventListener('input', (e) => {
      const slider = e.target.closest('[data-sound-slider]');
      if (!slider) return;
      const key = slider.dataset.soundSlider;
      const scope = slider.dataset.soundScope;
      const val = Number(slider.value);
      slider.style.setProperty('--val', `${val}%`);

      const row = slider.closest('.sound-layer-row');
      if (row) row.classList.toggle('active', val > 0);

      const pctEl = document.querySelector(`[data-sound-pct="${scope}-${key}"]`);
      if (pctEl) pctEl.textContent = val > 0 ? `${val}%` : t('soundOff');

      if (scope === 'focus') {
        ui.focus.sounds[key] = val;
        const stIdx = Math.max(0, window.SOFI_LOFI_STATIONS.findIndex((s) => s.id === ui.focus.lofiStation));
        window.sofiAudio.setLevels(ui.focus.sounds, ui.focus.lofiEnabled, stIdx);
        document.getElementById('focus-env-name').textContent = buildEnvSummaryLabel(ui.focus.sounds, ui.focus.lofiEnabled);
      } else {
        ui.mixer.sounds[key] = val;
        if (val > 0) ui.mixer.lastNonZero[key] = val;
        updateActiveSoundsCounter();
        if (val > 0 && !ui.audioPreviewActive) startMixerPreview();
        else syncAudioFromMixer();
      }
    });

    // Back buttons
    document.getElementById('notif-back-btn').addEventListener('click', () => navigateTo(ui.previousTab));
    document.getElementById('settings-back-btn').addEventListener('click', () => navigateTo(ui.previousTab));

    // Audio Preview Toggle
    document.getElementById('audio-preview-btn').addEventListener('click', () => {
      if (ui.audioPreviewActive) stopMixerPreview();
      else startMixerPreview();
    });

    // Sofi Radio Power Pill
    document.getElementById('lofi-toggle-btn').addEventListener('click', () => {
      ui.mixer.lofiEnabled = !ui.mixer.lofiEnabled;
      renderLofiSection();
      if (ui.mixer.lofiEnabled && !ui.audioPreviewActive) startMixerPreview();
      else syncAudioFromMixer();
    });

    // Guide Modal -> Open Preset in Mixer
    document.getElementById('guide-try-preset-btn').addEventListener('click', () => {
      const g = window.SOFI_GUIDES.find((item) => item.id === ui.activeGuideId);
      closeAllModals();
      if (g) {
        ui.mixer.focusMin = g.focusMin;
        ui.mixer.breakMin = g.breakMin;
      }
      navigateTo('mixer');
    });

    // Save Environment Modal Open & Confirm (with 6-color palette + Alchemist badge trigger!)
    document.getElementById('open-save-preset-btn').addEventListener('click', () => {
      const input = document.getElementById('save-env-name');
      input.value = '';
      renderPalettePicker();
      document.querySelectorAll('.env-icon-opt').forEach((btn) => {
        btn.innerHTML = ICONS[btn.dataset.envIcon] || ICONS.moon;
        btn.classList.toggle('active', btn.dataset.envIcon === ui.mixer.saveIcon);
      });
      openModal('modal-save-env', false);
      setTimeout(() => input.focus(), 180);
    });

    document.getElementById('confirm-save-env-btn').addEventListener('click', () => {
      const input = document.getElementById('save-env-name');
      const name = input.value.trim() || (state.lang === 'tr' ? `Özel Ortam (${ui.mixer.focusMin} dk)` : `Custom Space (${ui.mixer.focusMin}m)`);
      const hadAlchemist = (state.user.badgeStats.customSavedCount || 0) >= 1;

      state.savedEnvs.unshift({
        id: `env-${Date.now()}`,
        name,
        icon: ui.mixer.saveIcon,
        colorId: ui.mixer.saveColorId,
        focusMin: ui.mixer.focusMin,
        breakMin: ui.mixer.breakMin,
        sounds: { ...ui.mixer.sounds },
        lofiEnabled: ui.mixer.lofiEnabled,
        lofiStation: ui.mixer.lofiStation
      });
      state.user.badgeStats.customSavedCount = (state.user.badgeStats.customSavedCount || 0) + 1;
      saveState();
      closeAllModals();

      if (!hadAlchemist) {
        const alchName = window.SOFI_BADGES.find((b) => b.id === 'alchemist')[state.lang].name;
        showToast(`${t('presetSavedToast', { name })} · 🏆 ${alchName}`);
      } else {
        showToast(t('presetSavedToast', { name }));
      }
    });

    // Start Focus CTA from Mixer
    document.getElementById('start-focus-btn').addEventListener('click', () => {
      startFocusSession({
        focusMin: ui.mixer.focusMin,
        breakMin: ui.mixer.breakMin,
        sounds: ui.mixer.sounds,
        lofiEnabled: ui.mixer.lofiEnabled,
        lofiStation: ui.mixer.lofiStation,
        partner: null
      });
    });

    // Focus Screen Controls
    document.getElementById('focus-pause-btn').addEventListener('click', () => {
      ui.focus.paused = !ui.focus.paused;
      updateFocusPauseUI();
      if (ui.focus.paused) window.sofiAudio.stop();
      else window.sofiAudio.start();
    });

    document.getElementById('focus-sound-drawer-btn').addEventListener('click', () => {
      document.getElementById('focus-sound-sheet').classList.toggle('hidden');
    });

    document.getElementById('close-focus-sound-sheet').addEventListener('click', () => {
      document.getElementById('focus-sound-sheet').classList.add('hidden');
    });

    document.getElementById('demo-finish-btn').addEventListener('click', () => {
      if (ui.focus.active) completeFocusSession();
    });

    document.getElementById('early-exit-home-btn').addEventListener('click', () => {
      closeAllModals();
      navigateTo('home');
    });

    document.getElementById('complete-home-btn').addEventListener('click', () => {
      closeAllModals();
      navigateTo('home');
    });

    // Account: Copy Invite Code (unlocks Matchmaker badge!)
    document.getElementById('copy-code-btn').addEventListener('click', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(state.user.inviteCode).catch(() => {});
      const hadMatchmaker = (state.user.badgeStats.friendInvited || 0) >= 1;
      state.user.badgeStats.friendInvited = (state.user.badgeStats.friendInvited || 0) + 1;
      saveState();
      renderBadgesShelf();
      if (!hadMatchmaker) {
        const bName = window.SOFI_BADGES.find((b) => b.id === 'matchmaker')[state.lang].name;
        showToast(`${t('codeCopied')} · 🏆 ${bName}`);
      } else {
        showToast(t('codeCopied'));
      }
    });

    // Account: Add Friend by Invite Code (unlocks Matchmaker badge!)
    document.getElementById('add-friend-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('friend-code-input');
      const code = input.value.trim().toUpperCase();
      if (code.length < 4) {
        showToast(t('invalidCodeToast'));
        return;
      }
      const mockNewFriends = [
        { username: 'bulutmasasi', avatarId: 'tomato', accessories: { hat: 'hat-straw', glasses: null, neck: 'bow-pink' }, roleTr: 'Moda Tasarımı', roleEn: 'Fashion Design' },
        { username: 'sakinritim', avatarId: 'carrot', accessories: { hat: 'hat-beanie', glasses: 'glasses-round', neck: null }, roleTr: 'Endüstriyel Tasarım', roleEn: 'Industrial Design' },
        { username: 'papatyacayi', avatarId: 'corn', accessories: { hat: null, glasses: 'glasses-pink-sun', neck: 'bow-gingham' }, roleTr: 'Dijital Oyun Tasarımı', roleEn: 'Game Design' }
      ];
      const pick = mockNewFriends[state.friends.length % mockNewFriends.length];
      state.friends.unshift({
        id: `fr-${Date.now()}`,
        ...pick,
        status: 'online',
        nudged: false
      });
      state.user.badgeStats.friendInvited = (state.user.badgeStats.friendInvited || 0) + 1;
      saveState();
      input.value = '';
      renderAccount();
      showToast(t('friendAddedToast', { name: `@${pick.username}` }));
    });

    // Account: Join Accepted Nudge Co-Focus
    document.getElementById('nudge-join-btn').addEventListener('click', () => {
      const fr = ui.pendingNudgeFriend;
      document.getElementById('nudge-accepted-banner').classList.add('hidden');
      if (!fr) return;
      startFocusSession({
        focusMin: ui.mixer.focusMin,
        breakMin: ui.mixer.breakMin,
        sounds: ui.mixer.sounds,
        lofiEnabled: ui.mixer.lofiEnabled,
        lofiStation: ui.mixer.lofiStation,
        fromNudge: true,
        partner: { username: fr.username, avatarId: fr.avatarId, accessories: fr.accessories }
      });
    });

    // Settings: Update Username
    document.getElementById('settings-username-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('settings-username-input');
      const clean = sanitizeUsername(input.value);
      if (clean.length < 3) {
        showToast(t('authInvalidUsername'));
        return;
      }
      const prev = state.user.username;
      state.user.username = clean;
      state.pomodoroGroups.forEach((grp) => {
        if (grp.hostUsername === prev) grp.hostUsername = clean;
        grp.members.forEach((m) => {
          if (m.username === prev) m.username = clean;
        });
      });
      saveState();
      renderAll();
      showToast(t('usernameUpdatedToast', { username: clean }));
    });

    // Settings: Sign Out / Switch Email Account
    document.getElementById('settings-logout-btn').addEventListener('click', () => {
      state.auth.loggedIn = false;
      saveState();
      showAuthScreen(true);
      showToast(t('authSignedOutToast'));
    });

    // Settings: Theme Toggle
    document.getElementById('theme-toggle-input').addEventListener('change', (e) => {
      state.theme = e.target.checked ? 'dark' : 'light';
      saveState();
      applyTheme();
    });

    // Settings: Tactile Audio Toggle
    document.getElementById('tactile-toggle-input').addEventListener('change', (e) => {
      state.tactileAudio = e.target.checked;
      window.sofiAudio.tactileEnabled = state.tactileAudio;
      saveState();
      if (state.tactileAudio) window.sofiAudio.playTactileTick();
    });

    // Settings: Custom Profile Photo Upload
    document.getElementById('avatar-file-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.user.customAvatarUrl = reader.result;
        saveState();
        renderHome();
        renderSettings();
        renderAccount();
        showToast(t('photoUpdatedToast'));
      };
      reader.readAsDataURL(file);
    });

    // Settings: Reset Demo Data
    document.getElementById('reset-demo-btn').addEventListener('click', () => {
      state = window.createDefaultSofiState();
      state.auth.loggedIn = true;
      saveState();
      applyTheme();
      applyLanguage();
      showToast(t('resetDemoToast'));
    });

    // Backdrop click closes dismissible modals
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') {
        const earlyVisible = !document.getElementById('modal-early-exit').classList.contains('hidden');
        const completeVisible = !document.getElementById('modal-complete').classList.contains('hidden');
        if (!earlyVisible && !completeVisible) closeAllModals();
      }
    });

    // Desktop drag-to-scroll on horizontal Guides carousel
    const carousel = document.getElementById('guides-carousel');
    let isDown = false, hasDragged = false, startX = 0, scrollLeft = 0;
    carousel.addEventListener('mousedown', (e) => {
      isDown = true;
      hasDragged = false;
      startX = e.pageX - carousel.offsetLeft;
      scrollLeft = carousel.scrollLeft;
    });
    carousel.addEventListener('mouseleave', () => { isDown = false; });
    carousel.addEventListener('mouseup', () => { isDown = false; });
    carousel.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - carousel.offsetLeft;
      if (Math.abs(x - startX) > 6) hasDragged = true;
      if (hasDragged) {
        e.preventDefault();
        carousel.scrollLeft = scrollLeft - (x - startX) * 1.4;
      }
    });
    carousel.addEventListener('click', (e) => {
      if (hasDragged) {
        e.stopPropagation();
        e.preventDefault();
        hasDragged = false;
      }
    }, true);
  }

  /* =======================================================
     BOOTSTRAP
     ======================================================= */
  function init() {
    // Unlock Web Audio API on first user gesture so browser autoplay policy never blocks Pomodoro audio
    const unlockAudioOnce = () => {
      if (window.sofiAudio) window.sofiAudio.ensureContext();
      window.removeEventListener('pointerdown', unlockAudioOnce);
      window.removeEventListener('keydown', unlockAudioOnce);
    };
    window.addEventListener('pointerdown', unlockAudioOnce, { passive: true });
    window.addEventListener('keydown', unlockAudioOnce, { passive: true });

    applyTheme();
    updateStatusClock();
    setInterval(updateStatusClock, 30000);
    initRotaryDial();
    initHoldToExit();
    bindEvents();
    applyLanguage();
    navigateTo('home');
    if (!state.auth || !state.auth.loggedIn) {
      showAuthScreen(true);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
