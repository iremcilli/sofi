/* =========================================================
   SOFI — Localization (TR / EN), Badges, Avatars, Palette & Mock Data
   ========================================================= */

window.SOFI_ENV_PALETTE = [
  {
    id: 'matcha',
    name: 'Matcha',
    hex: '#8FB78F',
    lightBg: '#E6F1E6',
    lightBorder: '#B9D3B9',
    lightText: '#233D23',
    darkBg: 'rgba(143, 183, 143, 0.16)',
    darkBorder: 'rgba(143, 183, 143, 0.36)',
    darkText: '#D2E7D2',
    btnBg: '#8FB78F',
    btnText: '#1A2D1A'
  },
  {
    id: 'pistachio',
    name: 'Pistachio',
    hex: '#CBE6C7',
    lightBg: '#EFF8EE',
    lightBorder: '#CBE6C7',
    lightText: '#284525',
    darkBg: 'rgba(203, 230, 199, 0.14)',
    darkBorder: 'rgba(203, 230, 199, 0.34)',
    darkText: '#DFF0DC',
    btnBg: '#B7DAB2',
    btnText: '#1D331B'
  },
  {
    id: 'azure',
    name: 'Azure',
    hex: '#B4CCCF',
    lightBg: '#EBF3F4',
    lightBorder: '#B4CCCF',
    lightText: '#244147',
    darkBg: 'rgba(180, 204, 207, 0.15)',
    darkBorder: 'rgba(180, 204, 207, 0.34)',
    darkText: '#D6E7E9',
    btnBg: '#9EBEC2',
    btnText: '#192F33'
  },
  {
    id: 'indigo',
    name: 'Indigo',
    hex: '#28536B',
    lightBg: '#DFEAEE',
    lightBorder: '#8EAAB9',
    lightText: '#1B3A4B',
    darkBg: 'rgba(40, 83, 107, 0.34)',
    darkBorder: 'rgba(116, 165, 191, 0.42)',
    darkText: '#D5E7F0',
    btnBg: '#28536B',
    btnText: '#F2F7FA'
  },
  {
    id: 'orchid',
    name: 'Orchid',
    hex: '#F3A5BC',
    lightBg: '#FDECF1',
    lightBorder: '#F3B7C9',
    lightText: '#662439',
    darkBg: 'rgba(243, 165, 188, 0.15)',
    darkBorder: 'rgba(243, 165, 188, 0.36)',
    darkText: '#F8D4DF',
    btnBg: '#EE99B2',
    btnText: '#491627'
  },
  {
    id: 'peach',
    name: 'Peach',
    hex: '#FFC49B',
    lightBg: '#FFF2E8',
    lightBorder: '#F7C9A8',
    lightText: '#6B3918',
    darkBg: 'rgba(255, 196, 155, 0.16)',
    darkBorder: 'rgba(255, 196, 155, 0.36)',
    darkText: '#FCE0CC',
    btnBg: '#F8BA8E',
    btnText: '#4B250D'
  }
];

/* 9 Cute Fruit & Veggie Avatars (fruits interleaved among veggies) with per-avatar accessory anchors */
window.SOFI_AVATARS = [
  {
    id: 'tomato',
    img: 'assets/avatars/tomato.png',
    unlockMin: 0,
    bg: '#FDD7CC',
    anchors: {
      hat:     { top: 6,  left: 50, width: 48, rotate: -3 },
      glasses: { top: 49, left: 50, width: 48, rotate: 0 },
      neck:    { top: 68, left: 50, width: 32, rotate: 0 }
    },
    tr: { name: 'Domates', hint: 'Başlangıç avatarı' },
    en: { name: 'Tomato', hint: 'Starter avatar' }
  },
  {
    id: 'peach',
    img: 'assets/avatars/peach.png',
    unlockMin: 75,
    bg: '#FDE3D2',
    anchors: {
      hat:     { top: 6,  left: 50, width: 48, rotate: -2 },
      glasses: { top: 49, left: 50, width: 46, rotate: 0 },
      neck:    { top: 71, left: 50, width: 32, rotate: 0 }
    },
    tr: { name: 'Şeftali', hint: '75 dk odaklanınca açılır' },
    en: { name: 'Peach', hint: 'Unlocks at 75 min focus' }
  },
  {
    id: 'carrot',
    img: 'assets/avatars/carrot.png',
    unlockMin: 125,
    bg: '#FFD0A2',
    anchors: {
      hat:     { top: 7,  left: 50, width: 42, rotate: 0 },
      glasses: { top: 45, left: 50, width: 38, rotate: 0 },
      neck:    { top: 64, left: 50, width: 28, rotate: 0 }
    },
    tr: { name: 'Havuç', hint: '125 dk odaklanınca açılır' },
    en: { name: 'Carrot', hint: 'Unlocks at 125 min focus' }
  },
  {
    id: 'watermelon',
    img: 'assets/avatars/watermelon.png',
    unlockMin: 200,
    bg: '#FDE0DC',
    anchors: {
      hat:     { top: 10, left: 50, width: 48, rotate: 0 },
      glasses: { top: 38, left: 50, width: 46, rotate: 0 },
      neck:    { top: 62, left: 50, width: 32, rotate: 0 }
    },
    tr: { name: 'Karpuz', hint: '200 dk odaklanınca açılır' },
    en: { name: 'Watermelon', hint: 'Unlocks at 200 min focus' }
  },
  {
    id: 'corn',
    img: 'assets/avatars/corn.png',
    unlockMin: 300,
    bg: '#FFE99D',
    anchors: {
      hat:     { top: 3,  left: 50, width: 42, rotate: 0 },
      glasses: { top: 38, left: 50, width: 38, rotate: 0 },
      neck:    { top: 59, left: 50, width: 30, rotate: 0 }
    },
    tr: { name: 'Mısır', hint: '300 dk odaklanınca açılır' },
    en: { name: 'Corn', hint: 'Unlocks at 300 min focus' }
  },
  {
    id: 'lemon',
    img: 'assets/avatars/lemon.png',
    unlockMin: 400,
    bg: '#F9EAA7',
    anchors: {
      hat:     { top: 5,  left: 50, width: 44, rotate: -3 },
      glasses: { top: 47, left: 50, width: 42, rotate: 0 },
      neck:    { top: 68, left: 50, width: 30, rotate: 0 }
    },
    tr: { name: 'Limon', hint: '400 dk odaklanınca açılır' },
    en: { name: 'Lemon', hint: 'Unlocks at 400 min focus' }
  },
  {
    id: 'cauliflower',
    img: 'assets/avatars/cauliflower.png',
    unlockMin: 500,
    bg: '#FFECDB',
    anchors: {
      hat:     { top: 5,  left: 50, width: 46, rotate: 0 },
      glasses: { top: 45, left: 50, width: 46, rotate: 0 },
      neck:    { top: 69, left: 50, width: 31, rotate: 0 }
    },
    tr: { name: 'Karnabahar', hint: '500 dk odaklanınca açılır' },
    en: { name: 'Cauliflower', hint: 'Unlocks at 500 min focus' }
  },
  {
    id: 'pear',
    img: 'assets/avatars/pear.png',
    unlockMin: 650,
    bg: '#CBDCB0',
    anchors: {
      hat:     { top: 6,  left: 50, width: 42, rotate: 2 },
      glasses: { top: 50, left: 50, width: 42, rotate: 0 },
      neck:    { top: 70, left: 50, width: 30, rotate: 0 }
    },
    tr: { name: 'Armut', hint: '650 dk odaklanınca açılır' },
    en: { name: 'Pear', hint: 'Unlocks at 650 min focus' }
  },
  {
    id: 'eggplant',
    img: 'assets/avatars/eggplant.png',
    unlockMin: 800,
    bg: '#EBD3ED',
    anchors: {
      hat:     { top: 7,  left: 57, width: 44, rotate: 10 },
      glasses: { top: 43, left: 54, width: 40, rotate: 7 },
      neck:    { top: 63, left: 52, width: 30, rotate: 5 }
    },
    tr: { name: 'Patlıcan', hint: '800 dk odaklanınca açılır' },
    en: { name: 'Eggplant', hint: 'Unlocks at 800 min focus' }
  }
];

/* 51 Cute Avatar Accessories (Free Starter + Coin Market Unlockables across 4 Categories) */
window.SOFI_ACCESSORIES = [
  // CATEGORY 1: HATS (13 items — slot: 'hat', cat: 'hat')
  { id: 'hat-straw',     cat: 'hat', slot: 'hat', price: 0,   img: 'assets/accessories/hat-straw.png',     widthScale: 1.15, offsetY: 4,  tr: 'Hasır Şapka',     en: 'Straw Hat' },
  { id: 'hat-beanie',    cat: 'hat', slot: 'hat', price: 0,   img: 'assets/accessories/hat-beanie.png',    widthScale: 0.88, offsetY: -3, tr: 'Sarı Bere',       en: 'Yellow Beanie' },
  { id: 'hat-cap',       cat: 'hat', slot: 'hat', price: 0,   img: 'assets/accessories/hat-cap.png',       widthScale: 1.02, offsetY: 1,  tr: 'Kırmızı Şapka',   en: 'Red Cap' },
  { id: 'hat-bucket',    cat: 'hat', slot: 'hat', price: 0,   img: 'assets/accessories/hat-bucket.png',    widthScale: 1.04, offsetY: 3,  tr: 'Balıkçı Şapka',   en: 'Bucket Hat' },
  { id: 'hat-beret',     cat: 'hat', slot: 'hat', price: 35,  img: 'assets/accessories/hat-beret.png',     widthScale: 1.00, offsetY: 4,  tr: 'Ressam Beresi',   en: 'Artist Beret' },
  { id: 'hat-fedora',    cat: 'hat', slot: 'hat', price: 40,  img: 'assets/accessories/hat-fedora.png',    widthScale: 1.05, offsetY: 4,  tr: 'Fötr Şapka',      en: 'Brown Fedora' },
  { id: 'hat-party',     cat: 'hat', slot: 'hat', price: 45,  img: 'assets/accessories/hat-party.png',     widthScale: 0.64, offsetY: -5, tr: 'Parti Şapkası',   en: 'Party Hat' },
  { id: 'hat-top',       cat: 'hat', slot: 'hat', price: 60,  img: 'assets/accessories/hat-top.png',       widthScale: 0.94, offsetY: -3, tr: 'Silindir Şapka',  en: 'Top Hat' },
  { id: 'hat-cowboy',    cat: 'hat', slot: 'hat', price: 65,  img: 'assets/accessories/hat-cowboy.png',    widthScale: 1.16, offsetY: 3,  tr: 'Kovboy Şapkası',  en: 'Cowboy Hat' },
  { id: 'hat-chef',      cat: 'hat', slot: 'hat', price: 70,  img: 'assets/accessories/hat-chef.png',      widthScale: 1.04, offsetY: -5, tr: 'Şef Şapkası',     en: 'Chef Hat' },
  { id: 'hat-detective', cat: 'hat', slot: 'hat', price: 75,  img: 'assets/accessories/hat-detective.png', widthScale: 1.14, offsetY: 3,  tr: 'Dedektif Şapka',  en: 'Detective Hat' },
  { id: 'hat-witch',     cat: 'hat', slot: 'hat', price: 95,  img: 'assets/accessories/hat-witch.png',     widthScale: 1.24, offsetY: -6, tr: 'Cadı Şapkası',    en: 'Witch Hat' },
  { id: 'hat-crown',     cat: 'hat', slot: 'hat', price: 150, img: 'assets/accessories/hat-crown.png',     widthScale: 0.92, offsetY: 1,  tr: 'Altın Taç',       en: 'Golden Crown' },

  // CATEGORY 2: HEADBANDS, HEADPHONES & CLIPS (8 items — slot: 'hat', cat: 'headband')
  { id: 'head-bow-band',     cat: 'headband', slot: 'hat', price: 0,   img: 'assets/accessories/head-bow-band.png',     widthScale: 1.10, offsetY: 3,  tr: 'Fiyonk Taç',       en: 'Bow Headband' },
  { id: 'head-clips-pb',     cat: 'headband', slot: 'hat', price: 0,   img: 'assets/accessories/head-clips-pb.png',     widthScale: 0.68, offsetY: 12, offsetX: -14, tr: 'Pembe-Mavi Toka',  en: 'Pastel Clips' },
  { id: 'head-flower-crown', cat: 'headband', slot: 'hat', price: 0,   img: 'assets/accessories/head-flower-crown.png', widthScale: 1.16, offsetY: 10, tr: 'Çiçek Tacı',       en: 'Flower Crown' },
  { id: 'head-clips-yp',     cat: 'headband', slot: 'hat', price: 30,  img: 'assets/accessories/head-clips-yp.png',     widthScale: 0.68, offsetY: 12, offsetX: 14,  tr: 'Sarı-Mor Toka',    en: 'Sunny Clips' },
  { id: 'head-bunny',        cat: 'headband', slot: 'hat', price: 45,  img: 'assets/accessories/head-bunny.png',        widthScale: 1.06, offsetY: -8, tr: 'Tavşan Kulağı',    en: 'Bunny Ears' },
  { id: 'head-earmuffs',     cat: 'headband', slot: 'hat', price: 60,  img: 'assets/accessories/head-earmuffs.png',     widthScale: 1.48, offsetY: 16, tr: 'Pembe Kulaklık',   en: 'Fluffy Earmuffs' },
  { id: 'head-headphones',   cat: 'headband', slot: 'hat', price: 75,  img: 'assets/accessories/head-headphones.png',   widthScale: 1.48, offsetY: 16, tr: 'Stüdyo Kulaklık',  en: 'Studio Headphones' },
  { id: 'head-tiara',        cat: 'headband', slot: 'hat', price: 110, img: 'assets/accessories/head-tiara.png',        widthScale: 1.06, offsetY: 2,  tr: 'Prenses Tacı',     en: 'Crystal Tiara' },

  // CATEGORY 3: GLASSES & EYEWEAR (12 items — slot: 'glasses', cat: 'glasses')
  { id: 'glasses-round',      cat: 'glasses', slot: 'glasses', price: 0,  img: 'assets/accessories/glasses-round.png',      widthScale: 1.00, offsetY: 0,  tr: 'Yuvarlak Gözlük',  en: 'Round Wire' },
  { id: 'glasses-tortoise',   cat: 'glasses', slot: 'glasses', price: 0,  img: 'assets/accessories/glasses-tortoise.png',   widthScale: 1.00, offsetY: 0,  tr: 'Leopar Gözlük',    en: 'Tortoiseshell' },
  { id: 'glasses-blue',       cat: 'glasses', slot: 'glasses', price: 0,  img: 'assets/accessories/glasses-blue.png',       widthScale: 1.02, offsetY: 0,  tr: 'Mavi Çerçeve',     en: 'Blue Frames' },
  { id: 'glasses-green',      cat: 'glasses', slot: 'glasses', price: 0,  img: 'assets/accessories/glasses-green.png',      widthScale: 1.02, offsetY: 0,  tr: 'Yeşil Çerçeve',    en: 'Green Frames' },
  { id: 'glasses-pink-sun',   cat: 'glasses', slot: 'glasses', price: 35, img: 'assets/accessories/glasses-pink-sun.png',   widthScale: 1.04, offsetY: -1, tr: 'Pembe Güneş',      en: 'Pink Sunnies' },
  { id: 'glasses-cateye',     cat: 'glasses', slot: 'glasses', price: 35, img: 'assets/accessories/glasses-cateye.png',     widthScale: 1.04, offsetY: 0,  tr: 'Kedi Gözü',        en: 'Red Cat-Eye' },
  { id: 'head-sleepmask',     cat: 'glasses', slot: 'glasses', price: 35, img: 'assets/accessories/head-sleepmask.png',     widthScale: 1.12, offsetY: -2, tr: 'Uyku Maskesi',     en: 'Sleep Mask' },
  { id: 'glasses-purple-sun', cat: 'glasses', slot: 'glasses', price: 45, img: 'assets/accessories/glasses-purple-sun.png', widthScale: 1.06, offsetY: 0,  tr: 'Mor Güneş',        en: 'Violet Shades' },
  { id: 'glasses-aviator',    cat: 'glasses', slot: 'glasses', price: 55, img: 'assets/accessories/glasses-aviator.png',    widthScale: 1.04, offsetY: 0,  tr: 'Pilot Gözlüğü',    en: 'Aviators' },
  { id: 'glasses-heart',      cat: 'glasses', slot: 'glasses', price: 60, img: 'assets/accessories/glasses-heart.png',      widthScale: 1.08, offsetY: -1, tr: 'Kalp Gözlük',      en: 'Heart Shades' },
  { id: 'glasses-monocle',    cat: 'glasses', slot: 'glasses', price: 75, img: 'assets/accessories/glasses-monocle.png',    widthScale: 1.04, offsetY: 0,  tr: 'Monokl Gözlük',    en: 'Monocle Frames' },
  { id: 'glasses-steampunk',  cat: 'glasses', slot: 'glasses', price: 80, img: 'assets/accessories/glasses-steampunk.png',  widthScale: 1.04, offsetY: 0,  tr: 'Steampunk',        en: 'Steampunk' },

  // CATEGORY 4: NECK, BOWS, TIES & SCARVES (18 items — slot: 'neck', cat: 'neck')
  { id: 'bow-pink',          cat: 'neck', slot: 'neck', price: 0,  img: 'assets/accessories/bow-pink.png',          widthScale: 1.00, offsetY: 0,  tr: 'Pembe Fiyonk',      en: 'Pink Bow' },
  { id: 'bow-red',           cat: 'neck', slot: 'neck', price: 0,  img: 'assets/accessories/bow-red.png',           widthScale: 1.00, offsetY: 0,  tr: 'Kırmızı Papyon',    en: 'Red Bow Tie' },
  { id: 'bow-yellow',        cat: 'neck', slot: 'neck', price: 0,  img: 'assets/accessories/bow-yellow.png',        widthScale: 1.05, offsetY: 0,  tr: 'Sarı Kurdele',      en: 'Yellow Ribbon' },
  { id: 'neck-bandana',      cat: 'neck', slot: 'neck', price: 0,  img: 'assets/accessories/neck-bandana.png',      widthScale: 1.24, offsetY: -2, tr: 'Kırmızı Bandana',   en: 'Red Bandana' },
  { id: 'bow-polka',         cat: 'neck', slot: 'neck', price: 25, img: 'assets/accessories/bow-polka.png',         widthScale: 1.05, offsetY: 0,  tr: 'Puantiyeli Bow',    en: 'Polka Ribbon' },
  { id: 'bow-gingham',       cat: 'neck', slot: 'neck', price: 25, img: 'assets/accessories/bow-gingham.png',       widthScale: 1.00, offsetY: 0,  tr: 'Ekose Papyon',      en: 'Gingham Bow' },
  { id: 'bow-orange',        cat: 'neck', slot: 'neck', price: 25, img: 'assets/accessories/bow-orange.png',        widthScale: 1.00, offsetY: 0,  tr: 'Turuncu Papyon',    en: 'Orange Bow' },
  { id: 'bow-purple',        cat: 'neck', slot: 'neck', price: 30, img: 'assets/accessories/bow-purple.png',        widthScale: 1.05, offsetY: 0,  tr: 'Mor Kurdele',       en: 'Purple Ribbon' },
  { id: 'bow-yellow-dots',   cat: 'neck', slot: 'neck', price: 30, img: 'assets/accessories/bow-yellow-dots.png',   widthScale: 1.00, offsetY: 0,  tr: 'Sarı Puantiyeli',   en: 'Sunny Polka' },
  { id: 'tie-red',           cat: 'neck', slot: 'neck', price: 35, img: 'assets/accessories/tie-red.png',           widthScale: 0.36, offsetY: 0,  tr: 'Kırmızı Kravat',    en: 'Red Tie' },
  { id: 'tie-striped',       cat: 'neck', slot: 'neck', price: 40, img: 'assets/accessories/tie-striped.png',       widthScale: 0.38, offsetY: 0,  tr: 'Çizgili Kravat',    en: 'Striped Tie' },
  { id: 'bow-black',         cat: 'neck', slot: 'neck', price: 40, img: 'assets/accessories/bow-black.png',         widthScale: 1.00, offsetY: 0,  tr: 'Siyah Papyon',      en: 'Black Bow Tie' },
  { id: 'neck-scarf-yellow', cat: 'neck', slot: 'neck', price: 40, img: 'assets/accessories/neck-scarf-yellow.png', widthScale: 1.20, offsetY: -2, tr: 'Sarı Atkı',         en: 'Cozy Scarf' },
  { id: 'neck-scarf-stripe', cat: 'neck', slot: 'neck', price: 45, img: 'assets/accessories/neck-scarf-stripe.png', widthScale: 1.24, offsetY: -2, tr: 'Çizgili Atkı',      en: 'Striped Scarf' },
  { id: 'neck-collar',       cat: 'neck', slot: 'neck', price: 55, img: 'assets/accessories/neck-collar.png',       widthScale: 1.26, offsetY: -4, tr: 'Smokin Yaka',       en: 'Tuxedo Collar' },
  { id: 'neck-bolo',         cat: 'neck', slot: 'neck', price: 60, img: 'assets/accessories/neck-bolo.png',         widthScale: 0.56, offsetY: -2, tr: 'Kovboy Kolyesi',    en: 'Bolo Tie' },
  { id: 'neck-purple-gem',   cat: 'neck', slot: 'neck', price: 70, img: 'assets/accessories/neck-purple-gem.png',   widthScale: 1.14, offsetY: 0,  tr: 'Taşlı Papyon',      en: 'Jeweled Bow' },
  { id: 'neck-pearls',       cat: 'neck', slot: 'neck', price: 80, img: 'assets/accessories/neck-pearls.png',       widthScale: 1.02, offsetY: -10, tr: 'İnci Kolye',        en: 'Pearl Necklace' }
];

/* 10 Ambient Sound Layers grouped into categories */
window.SOFI_SOUND_DEFS = [
  { key: 'rain',      category: 'nature' },
  { key: 'forest',    category: 'nature' },
  { key: 'waves',     category: 'nature' },
  { key: 'night',     category: 'nature' },
  { key: 'library',   category: 'spaces' },
  { key: 'cafe',      category: 'spaces' },
  { key: 'fireplace', category: 'spaces' },
  { key: 'train',     category: 'spaces' },
  { key: 'cat',       category: 'studio' },
  { key: 'sketch',    category: 'studio' }
];

window.SOFI_I18N = {
  tr: {
    appName: 'Sofi',
    greetingMorning: 'Günaydın',
    greetingAfternoon: 'İyi çalışmalar',
    greetingEvening: 'Sakin bir akşam',
    todayFocusPrefix: 'Bugün',
    todayFocusSuffix: 'dk odaklandın',
    navHome: 'Ana Sayfa',
    navGroups: 'Gruplar',
    navCreate: 'Oluştur',
    navCustomize: 'Süsle',
    navAccount: 'Hesap',

    // Auth / Email Login & Username
    authWelcomeTitle: 'Sofi\'ye Hoş Geldin',
    authWelcomeSub: 'E-postanla giriş yap, benzersiz kullanıcı adını oluştur ve odak masana otur.',
    authTabLogin: 'Giriş Yap',
    authTabRegister: 'Kayıt Ol',
    authEmailLabel: 'E-posta Adresi',
    authEmailPlaceholder: 'ornek@mail.com',
    authPasswordLabel: 'Şifre',
    authPasswordPlaceholder: 'En az 6 karakter',
    authUsernameLabel: 'Kullanıcı Adı',
    authUsernamePlaceholder: 'örn: trakyadacicek',
    authUsernameHint: 'Gerçek isim yerine sadece kullanıcı adın görünür (örn: trakyadacicek)',
    authUsernameSuggestLabel: 'Hızlı öneriler:',
    authLoginSubmit: 'E-posta ile Giriş Yap',
    authRegisterSubmit: 'Hesap Oluştur ve Başla',
    authQuickDemoBtn: 'Hızlı Demo Girişi (@trakyadacicek)',
    authInvalidEmail: 'Lütfen geçerli bir e-posta adresi gir.',
    authInvalidPassword: 'Şifre en az 6 karakter olmalı.',
    authInvalidUsername: 'Kullanıcı adı en az 3 karakter olmalı (harf, rakam, _).',
    authWelcomeToast: 'Hoş geldin @{username}!',
    authSignedOutToast: 'Hesaptan çıkış yapıldı',

    // Pomodoro Groups
    groupsTitle: 'Pomodoro Grupları',
    groupsSubtitle: 'Planlanan veya canlı ortak odak odalarına katıl',
    groupsCreateBtn: '+ Planla',
    groupsFilterAll: 'Tümü',
    groupsFilterLive: 'Canlı',
    groupsFilterScheduled: 'Planlı',
    groupsFilterJoined: 'Katıldıklarım',
    groupsEmpty: 'Bu filtrede henüz pomodoro grubu yok.',
    groupLiveBadge: 'CANLI',
    groupScheduledBadge: 'Saat {time}',
    groupJoinBtn: 'Katıl',
    groupJoinedBtn: 'Katıldın ✓',
    groupEnterRoomBtn: 'Odaya Gir',
    groupMembersCount: '{count}/{max} kişi',
    groupJoinedToast: '@{host} grubuna katıldın! Saat {time} ({ratio})',
    groupLeftToast: '@{host} grubundan ayrıldın',
    groupCreateModalTitle: 'Pomodoro Grubu Planla',
    groupCreateModalDesc: 'Saatini ve odak düzenini seç, diğer kullanıcılar da katılabilsin.',
    groupTitleLabel: 'Grup Başlığı',
    groupTitlePlaceholder: 'Örn: Gece Teslim Masası',
    groupTimeLabel: 'Başlangıç Saati',
    groupRatioLabel: 'Pomodoro Düzeni',
    groupSoundLabel: 'Ambiyans',
    groupCreateConfirmBtn: 'Grubu Yayınla',
    groupCreatedToast: 'Grubun yayınlandı! Saat {time} · {ratio}',
    homeGroupSpotlightTag: 'Planlı Grup',
    homeGroupSeeAll: 'Tüm Gruplar',

    // Avatar Customization Studio & Coin Market (Süsle)
    customizeTitle: 'Süsle & Market',
    customizeSubtitle: '1 dk odak = 1 Coin · Aksesuar aç ve tarzını oluştur',
    customizeSlotHat: 'Şapka',
    customizeSlotHeadband: 'Taç & Kulak',
    customizeSlotGlasses: 'Gözlük',
    customizeSlotNeck: 'Boyun',
    customizeFilterAll: 'Tümü',
    customizeFilterOwned: 'Dolabım',
    customizeFilterMarket: 'Market',
    customizeNone: 'Yok',
    customizeRandomBtn: 'Rastgele',
    customizeClearBtn: 'Temizle',
    customizeAvatarBarLabel: 'Meyve & Sebze Avatarların',
    customizePreviewLocked: 'Önizleme ({left} dk sonra açılır)',
    customizeSavedToast: 'Avatar süslemesi güncellendi!',
    customizeClearedToast: 'Tüm aksesuarlar çıkarıldı',
    customizeBtnFromAvatars: 'Süsle & Market',
    coinWord: 'Coin',
    coinEarnedMsg: '+{mins} Coin kazandın!',
    marketTryOnTag: 'Deneme Modu',
    marketBuyBtn: 'Satın Al · {price}',
    marketNeedMore: '{need} Coin eksik',
    marketFocusToEarn: 'Odaklan (+Coin)',
    marketPurchasedToast: '{name} satın alındı ve takıldı!',
    marketCancelTryOn: 'İptal',
    marketEmptyFilter: 'Bu filtrede aksesuar bulunamadı.',

    // Account & Settings Email/Username
    settingsAccountSection: 'Hesap & E-posta Girişi',
    settingsSignedInAs: 'Giriş yapılan e-posta',
    settingsUsernameLabel: 'Kullanıcı Adın',
    settingsSaveUsernameBtn: 'Güncelle',
    settingsLogoutBtn: 'Çıkış Yap / Hesap Değiştir',
    usernameUpdatedToast: 'Kullanıcı adın @{username} olarak güncellendi!',

    // Home - Calendar
    calendarTitle: 'Odak Takvimi',
    viewWeekly: 'Haftalık',
    viewMonthly: 'Aylık',
    weekdaysShort: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
    monthsFull: [
      'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
      'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ],
    minShort: 'dk',
    sessionsWord: 'seans',
    noSessionDay: 'Dinlenme günü · Odak kaydı yok',
    heatmapLess: 'Az',
    heatmapMore: 'Yoğun',

    // Home - Milestone
    milestoneTitle: 'Avatar & Baraj İlerlemesi',
    milestoneNextPrefix: 'Sonraki avatar:',
    milestoneRemaining: '{left} dk kaldı',
    milestoneAllDone: 'Tüm avatarlar açıldı! Atölye Ustası yolundasın',
    totalFocusLabel: 'Toplam odak',

    // Home - Guides
    guidesTitle: 'Pomodoro Rehberi',
    guidesSubtitle: 'Üretim ritmine uygun tekniği seç',
    readMore: 'İncele',
    guideHowTitle: 'Nasıl Uygulanır?',
    guideBestForTitle: 'Hangi Süreç İçin İdeal?',
    guideTryBtn: 'Bu Şablonu Mikserde Aç',

    // Mixer (+)
    mixerTitle: 'Odak Ortamını Kur',
    mixerSubtitle: 'Süreni ayarla, ambiyans seslerini harmanla',
    timerSection: 'Zamanlayıcı',
    dialMinutes: 'dakika',
    breakLabel: 'mola',
    dialHint: 'Süreyi ayarlamak için kadranı çevir',
    templates: {
      classic: 'Klasik',
      deep: 'Derin Odak',
      flow: 'Akış',
      warmup: 'Isınma',
      custom: 'Özel'
    },
    soundMixerTitle: 'Ambiyans & Ortam Sesleri',
    soundCatAll: 'Tümü',
    soundCatNature: 'Doğa',
    soundCatSpaces: 'Mekan',
    soundCatStudio: 'Atölye',
    activeSoundsCount: '{n} ses açık',
    previewOn: 'Önizleme Açık',
    previewOff: 'Sesi Dinle',
    muteAll: 'Sustur',
    soundOff: 'Kapalı',
    sounds: {
      rain:      { name: 'Yağmur', desc: 'Pencereye vuran yumuşak damlalar' },
      forest:    { name: 'Orman & Esinti', desc: 'Hışırdayan yapraklar ve dingin rüzgar' },
      waves:     { name: 'Deniz Dalgaları', desc: 'Yavaşça kıyıya vuran sakin dalgalar' },
      night:     { name: 'Gece Bahçesi', desc: 'Yaz gecesi dinginliği ve hafif cırcır' },
      library:   { name: 'Kütüphane', desc: 'Sakin salon ve sayfa hışırtısı' },
      cafe:      { name: 'Kafe Uğultusu', desc: 'Sıcak ve uzak sohbet dokusu' },
      fireplace: { name: 'Şömine Çıtırtısı', desc: 'Sıcak odun ateşi ve huzurlu çıtırtı' },
      train:     { name: 'Gece Treni', desc: 'Raylarda ritmik, kesintisiz odak ritmi' },
      cat:       { name: 'Kedi Mırıltısı', desc: 'Ritmik, huzurlu mırıltı' },
      sketch:    { name: 'Eskiz Masası', desc: 'Kağıt üzerinde yumuşak çizim dokusu' }
    },
    musicSectionTitle: 'Müzik & Sofi Radyo',
    lofiRadioLabel: 'Dahili Sofi Radyo',
    lofiPlaying: 'Çalıyor',
    lofiStopped: 'Duraklatıldı',
    connectMusicHint: 'Dış Hesaplar',
    connected: 'Bağlı',
    connectBtn: 'Bağla',
    disconnectBtn: 'Bağlantıyı Kes',
    spotifyPlaylistMock: 'Çalma Listesi: Late Night Studio Beats',
    ytMusicPlaylistMock: 'Çalma Listesi: Design Flow Instrumental',
    savePresetBtn: 'Bu Ortamı Kaydet',
    startFocusBtn: 'Odaklanmaya Başla',
    saveModalTitle: 'Bu Ortamı Kaydet',
    saveModalDesc: 'Süre ve ses karışımına isim ve palet rengi seç, tek dokunuşla başlat.',
    presetNamePlaceholder: 'Örn: Gece Maket Masası',
    chooseColorLabel: 'Ortam Rengi Seç',
    chooseAccent: 'İkon Seç',
    cancelBtn: 'Vazgeç',
    confirmSaveBtn: 'Kaydet',
    presetSavedToast: '"{name}" ortamı kaydedildi!',

    // Active Focus
    focusPhase: 'Odaklanma',
    breakPhase: 'Kısa Mola',
    coFocusText: '{name} ile odaklanıyorsun',
    pauseLabel: 'Duraklat',
    resumeLabel: 'Devam Et',
    soundQuickLabel: 'Sesler',
    holdToEndIdle: 'Bitirmek için 2 sn basılı tut',
    holdToEndActive: 'Basılı tut... {sec} sn',
    holdTooShortToast: 'Yanlışlıkla çıkışı önledik · 2 sn basılı tut',
    demoCompleteBtn: 'Demo: Süreyi Bitir',
    earlyExitTitle: 'Seans Erken Sonlandı',
    earlyExitBody: '{mins} dakika odaklandın. Yine de güzel bir adımdı, ancak seans tamamlanmadığı için bu süre rozet ve avatar sayacına eklenmeyecek.',
    earlyExitZeroBody: '1 dakikadan az odaklandın. Hazır hissettiğinde sakin bir nefesle yeniden başlayabilirsin.',
    backHomeBtn: 'Ana Sayfaya Dön',
    completeTitle: 'Harika Bir Seans!',
    completeSubtitle: '+{mins} dk odaklanma takvimine ve ilerleme barajına eklendi.',
    newBadgeUnlocked: 'Yeni Ödül Kazandın!',
    newAvatarLabel: 'Yeni Avatar Açıldı',
    startBreakBtn: 'Molayı Başlat ({breakMin} dk)',
    finishAndHomeBtn: 'Ana Sayfaya Dön',

    // Account (Clickable Hub)
    accountTitle: 'Hesabım',
    studentRole: 'Endüstriyel Tasarım Öğrencisi',
    statHours: 'Saat',
    statSessions: 'Seans',
    statStreak: 'Gün Seri',
    tabSpaces: 'Ortamlar',
    tabBadges: 'Rozetler',
    tabFriends: 'Arkadaşlar',
    tabAvatars: 'Avatarlar',
    savedEnvsTitle: 'Kayıtlı Ortamlarım',
    savedEnvsEmpty: 'Henüz kayıtlı ortamın yok. + sekmesinden oluşturabilirsin.',
    startNow: 'Başlat',
    badgesTitle: 'Ödül Rafı',
    badgesCount: '{earned}/{total} Rozet',
    badgeUnlockedLabel: 'Kazanıldı',
    badgeLockedLabel: 'Kilitli',
    badgeCatAll: 'Tümü',
    badgeCatTime: 'Zaman',
    badgeCatAmbient: 'Ses',
    badgeCatSocial: 'Sosyal',
    badgeCatCreative: 'Üretim',
    avatarsTitle: 'Avatar Koleksiyonu',
    avatarsSubtitle: 'Odaklanma süren arttıkça yeni sevimli avatarların kilidi açılır.',
    avatarEquipped: 'Seçili',
    avatarUseBtn: 'Kullan',
    avatarLockedToast: '{name} avatarı için {left} dk daha odaklanmalısın!',
    avatarChangedToast: '{name} avatarı seçildi!',
    friendsTitle: 'Arkadaşlar & Ortak Pomodoro',
    yourInviteCode: 'Davet Kodun',
    copyCode: 'Kopyala',
    codeCopied: 'Davet kodu kopyalandı',
    addFriendPlaceholder: 'Davet kodu gir (örn: SOFI-7712)',
    addFriendBtn: 'Ekle',
    friendAddedToast: '{name} arkadaş listene eklendi!',
    invalidCodeToast: 'Lütfen geçerli bir davet kodu gir (örn: SOFI-7712)',
    nudgeBtn: 'Dürt',
    nudgedBtn: 'Dürtüldü',
    nudgeSentToast: '{name} dürtüldü! Ortak seans isteği iletildi.',
    nudgeAcceptedBanner: '{name} dürtmeni kabul etti!',
    joinNowBtn: 'Birlikte Başla',
    statusOnline: 'Çevrimiçi',
    statusFocusing: 'Odaklanıyor',
    statusAway: '2 saat önce',

    // Notifications
    notificationsTitle: 'Bildirimler',
    notificationsSubtitle: 'Ortak odaklanma davetleri',
    acceptBtn: 'Kabul Et',
    declineBtn: 'Şu an müsait değilim',
    declinedToast: '{name} kişisine müsait olmadığın nazikçe iletildi',
    acceptedToast: '{name} ile ortak odaklanma başlatılıyor...',
    noNotificationsTitle: 'Tüm bildirimler sakin',
    noNotificationsDesc: 'Yeni bir ortak Pomodoro dürtmesi geldiğinde burada görünecek.',
    restoreDemoNotif: 'Örnek Dürtme Gönder (Demo)',

    // Settings
    settingsTitle: 'Ayarlar',
    settingsAppearance: 'Görünüm & Dil',
    languageLabel: 'Uygulama Dili',
    themeLabel: 'Karanlık Tema',
    themeDesc: 'Mat kömür grisi, göz yormayan arayüz',
    settingsProfile: 'Profil Avatarı',
    chooseAvatar: 'Açık Avatarlarından Seç',
    uploadPhoto: 'Cihazdan Yükle',
    photoUpdatedToast: 'Profil fotoğrafın güncellendi',
    settingsMusic: 'Bağlı Müzik Uygulamaları',
    musicConnectedDesc: 'Çalma listelerin mikserde kullanıma hazır',
    musicDisconnectedDesc: 'Odak çalma listelerini senkronize et',
    settingsTactile: 'Dokunsal Ses Efektleri',
    tactileDesc: 'Döner kadranda hafif tık sesi çal',
    resetDemoBtn: 'Örnek Verileri Sıfırla',
    resetDemoToast: 'Tüm prototip verileri sıfırlandı'
  },

  en: {
    appName: 'Sofi',
    greetingMorning: 'Good morning',
    greetingAfternoon: 'Happy creating',
    greetingEvening: 'A calm evening',
    todayFocusPrefix: 'Focused',
    todayFocusSuffix: 'min today',
    navHome: 'Home',
    navGroups: 'Groups',
    navCreate: 'Create',
    navCustomize: 'Style',
    navAccount: 'Account',

    // Auth / Email Login & Username
    authWelcomeTitle: 'Welcome to Sofi',
    authWelcomeSub: 'Sign in with your email, pick a unique username, and settle into calm focus.',
    authTabLogin: 'Sign In',
    authTabRegister: 'Sign Up',
    authEmailLabel: 'Email Address',
    authEmailPlaceholder: 'you@example.com',
    authPasswordLabel: 'Password',
    authPasswordPlaceholder: 'At least 6 characters',
    authUsernameLabel: 'Username',
    authUsernamePlaceholder: 'e.g. trakyadacicek',
    authUsernameHint: 'Only your username is shown instead of real names (e.g. trakyadacicek)',
    authUsernameSuggestLabel: 'Quick picks:',
    authLoginSubmit: 'Sign In with Email',
    authRegisterSubmit: 'Create Account',
    authQuickDemoBtn: 'Quick Demo Login (@trakyadacicek)',
    authInvalidEmail: 'Please enter a valid email address.',
    authInvalidPassword: 'Password must be at least 6 characters.',
    authInvalidUsername: 'Username must be at least 3 chars (letters, digits, _).',
    authWelcomeToast: 'Welcome @{username}!',
    authSignedOutToast: 'Signed out',

    // Pomodoro Groups
    groupsTitle: 'Pomodoro Groups',
    groupsSubtitle: 'Join scheduled or live shared focus sessions',
    groupsCreateBtn: '+ Schedule',
    groupsFilterAll: 'All',
    groupsFilterLive: 'Live',
    groupsFilterScheduled: 'Scheduled',
    groupsFilterJoined: 'Joined',
    groupsEmpty: 'No pomodoro groups match this filter yet.',
    groupLiveBadge: 'LIVE',
    groupScheduledBadge: 'At {time}',
    groupJoinBtn: 'Join',
    groupJoinedBtn: 'Joined ✓',
    groupEnterRoomBtn: 'Enter Room',
    groupMembersCount: '{count}/{max} people',
    groupJoinedToast: 'Joined @{host}\'s group! {time} ({ratio})',
    groupLeftToast: 'Left @{host}\'s group',
    groupCreateModalTitle: 'Schedule a Pomodoro Group',
    groupCreateModalDesc: 'Pick a time and focus cadence so others can join you.',
    groupTitleLabel: 'Group Title',
    groupTitlePlaceholder: 'e.g. Midnight Sketch Desk',
    groupTimeLabel: 'Start Time',
    groupRatioLabel: 'Pomodoro Ratio',
    groupSoundLabel: 'Ambiance',
    groupCreateConfirmBtn: 'Publish Group',
    groupCreatedToast: 'Group published! {time} · {ratio}',
    homeGroupSpotlightTag: 'Scheduled Group',
    homeGroupSeeAll: 'All Groups',

    // Avatar Customization Studio & Coin Market (Style)
    customizeTitle: 'Style & Market',
    customizeSubtitle: '1 min focus = 1 Coin · Unlock & style accessories',
    customizeSlotHat: 'Hats',
    customizeSlotHeadband: 'Head & Audio',
    customizeSlotGlasses: 'Glasses',
    customizeSlotNeck: 'Neck',
    customizeFilterAll: 'All',
    customizeFilterOwned: 'Wardrobe',
    customizeFilterMarket: 'Market',
    customizeNone: 'None',
    customizeRandomBtn: 'Shuffle',
    customizeClearBtn: 'Clear',
    customizeAvatarBarLabel: 'Fruit & Veggie Avatars',
    customizePreviewLocked: 'Preview (unlocks in {left}m)',
    customizeSavedToast: 'Avatar look updated!',
    customizeClearedToast: 'All accessories removed',
    customizeBtnFromAvatars: 'Style & Market',
    coinWord: 'Coins',
    coinEarnedMsg: '+{mins} Coins earned!',
    marketTryOnTag: 'Try-On Preview',
    marketBuyBtn: 'Buy · {price}',
    marketNeedMore: 'Need {need} more',
    marketFocusToEarn: 'Focus (+Coins)',
    marketPurchasedToast: 'Unlocked & equipped {name}!',
    marketCancelTryOn: 'Cancel',
    marketEmptyFilter: 'No items in this filter yet.',

    // Account & Settings Email/Username
    settingsAccountSection: 'Account & Email Sign-In',
    settingsSignedInAs: 'Signed-in email',
    settingsUsernameLabel: 'Your Username',
    settingsSaveUsernameBtn: 'Save',
    settingsLogoutBtn: 'Sign Out / Switch Account',
    usernameUpdatedToast: 'Username updated to @{username}!',

    calendarTitle: 'Focus Calendar',
    viewWeekly: 'Weekly',
    viewMonthly: 'Monthly',
    weekdaysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    monthsFull: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ],
    minShort: 'min',
    sessionsWord: 'sessions',
    noSessionDay: 'Rest day · No focus logged',
    heatmapLess: 'Less',
    heatmapMore: 'Deep',

    milestoneTitle: 'Avatar & Milestone Progress',
    milestoneNextPrefix: 'Next avatar:',
    milestoneRemaining: '{left} min left',
    milestoneAllDone: 'All avatars unlocked! Onward to Craft Master',
    totalFocusLabel: 'Total focus',

    guidesTitle: 'Pomodoro Guide',
    guidesSubtitle: 'Find the rhythm that fits your studio flow',
    readMore: 'Read',
    guideHowTitle: 'How It Works',
    guideBestForTitle: 'Best Suited For',
    guideTryBtn: 'Open Preset in Mixer',

    mixerTitle: 'Craft Your Focus Space',
    mixerSubtitle: 'Dial your duration, blend ambient sounds',
    timerSection: 'Timer',
    dialMinutes: 'minutes',
    breakLabel: 'break',
    dialHint: 'Rotate the dial to set custom minutes',
    templates: {
      classic: 'Classic',
      deep: 'Deep Focus',
      flow: 'Flow',
      warmup: 'Warm-up',
      custom: 'Custom'
    },
    soundMixerTitle: 'Ambient & Studio Sounds',
    soundCatAll: 'All',
    soundCatNature: 'Nature',
    soundCatSpaces: 'Spaces',
    soundCatStudio: 'Studio',
    activeSoundsCount: '{n} active',
    previewOn: 'Preview On',
    previewOff: 'Preview Mix',
    muteAll: 'Mute',
    soundOff: 'Off',
    sounds: {
      rain:      { name: 'Rain', desc: 'Soft droplets on studio glass' },
      forest:    { name: 'Forest Breeze', desc: 'Rustling leaves and gentle wind' },
      waves:     { name: 'Ocean Waves', desc: 'Slow calming shore tide' },
      night:     { name: 'Night Garden', desc: 'Quiet summer dusk & soft crickets' },
      library:   { name: 'Library', desc: 'Quiet room tone & page whispers' },
      cafe:      { name: 'Café Hum', desc: 'Warm distant coffeehouse murmur' },
      fireplace: { name: 'Fireplace', desc: 'Cozy hearth warmth & gentle crackle' },
      train:     { name: 'Night Train', desc: 'Steady rhythmic rail motion' },
      cat:       { name: 'Cat Purr', desc: 'Gentle rhythmic soothing purr' },
      sketch:    { name: 'Sketch Desk', desc: 'Soft pencil-on-paper craft texture' }
    },
    musicSectionTitle: 'Music & Sofi Radio',
    lofiRadioLabel: 'Built-in Sofi Radio',
    lofiPlaying: 'Playing',
    lofiStopped: 'Paused',
    connectMusicHint: 'Connected Services',
    connected: 'Connected',
    connectBtn: 'Connect',
    disconnectBtn: 'Disconnect',
    spotifyPlaylistMock: 'Playlist: Late Night Studio Beats',
    ytMusicPlaylistMock: 'Playlist: Design Flow Instrumental',
    savePresetBtn: 'Save Space',
    startFocusBtn: 'Start Focusing',
    saveModalTitle: 'Save This Space',
    saveModalDesc: 'Pick a name and palette color for one-tap launch later.',
    presetNamePlaceholder: 'e.g. Midnight Model Desk',
    chooseColorLabel: 'Choose Palette Color',
    chooseAccent: 'Choose Icon',
    cancelBtn: 'Cancel',
    confirmSaveBtn: 'Save',
    presetSavedToast: '"{name}" saved!',

    focusPhase: 'Focusing',
    breakPhase: 'Short Break',
    coFocusText: 'Focusing with {name}',
    pauseLabel: 'Pause',
    resumeLabel: 'Resume',
    soundQuickLabel: 'Sounds',
    holdToEndIdle: 'Hold 2s to end session',
    holdToEndActive: 'Keep holding... {sec}s',
    holdTooShortToast: 'Accidental tap prevented · Hold for 2s',
    demoCompleteBtn: 'Demo: Finish Now',
    earlyExitTitle: 'Session Ended Early',
    earlyExitBody: 'You focused for {mins} minutes. A gentle effort, though this session won’t count toward your badges or avatar unlocks.',
    earlyExitZeroBody: 'Under 1 minute logged. Take a calm breath and start whenever you feel ready.',
    backHomeBtn: 'Back to Home',
    completeTitle: 'Peaceful Session Complete!',
    completeSubtitle: '+{mins} min added to your calendar and progress.',
    newBadgeUnlocked: 'New Reward Unlocked!',
    newAvatarLabel: 'New Avatar Unlocked',
    startBreakBtn: 'Start Break ({breakMin} min)',
    finishAndHomeBtn: 'Return Home',

    accountTitle: 'Account',
    studentRole: 'Industrial Design Student',
    statHours: 'Hours',
    statSessions: 'Sessions',
    statStreak: 'Day Streak',
    tabSpaces: 'Spaces',
    tabBadges: 'Badges',
    tabFriends: 'Friends',
    tabAvatars: 'Avatars',
    savedEnvsTitle: 'Saved Spaces',
    savedEnvsEmpty: 'No saved spaces yet. Create one from the + tab.',
    startNow: 'Play',
    badgesTitle: 'Badge Shelf',
    badgesCount: '{earned}/{total} Badges',
    badgeUnlockedLabel: 'Earned',
    badgeLockedLabel: 'Locked',
    badgeCatAll: 'All',
    badgeCatTime: 'Time',
    badgeCatAmbient: 'Audio',
    badgeCatSocial: 'Social',
    badgeCatCreative: 'Craft',
    avatarsTitle: 'Avatar Collection',
    avatarsSubtitle: 'Unlock adorable studio companions as your focus minutes grow.',
    avatarEquipped: 'Active',
    avatarUseBtn: 'Equip',
    avatarLockedToast: 'Focus {left} more min to unlock {name}!',
    avatarChangedToast: 'Equipped {name} avatar!',
    friendsTitle: 'Friends & Co-Focus',
    yourInviteCode: 'Your Invite Code',
    copyCode: 'Copy',
    codeCopied: 'Invite code copied',
    addFriendPlaceholder: 'Enter invite code (e.g. SOFI-7712)',
    addFriendBtn: 'Add',
    friendAddedToast: '{name} joined your studio circle!',
    invalidCodeToast: 'Enter a valid invite code (e.g. SOFI-7712)',
    nudgeBtn: 'Nudge',
    nudgedBtn: 'Nudged',
    nudgeSentToast: 'Nudged {name}! Co-focus invite sent.',
    nudgeAcceptedBanner: '{name} accepted your nudge!',
    joinNowBtn: 'Join Focus',
    statusOnline: 'Online',
    statusFocusing: 'Focusing',
    statusAway: '2h ago',

    notificationsTitle: 'Notifications',
    notificationsSubtitle: 'Co-focus Pomodoro nudges',
    acceptBtn: 'Accept',
    declineBtn: 'Not available now',
    declinedToast: 'Gently let {name} know you’re busy',
    acceptedToast: 'Starting synced focus with {name}...',
    noNotificationsTitle: 'All quiet here',
    noNotificationsDesc: 'Incoming co-focus nudges from friends will appear here.',
    restoreDemoNotif: 'Send Sample Nudge (Demo)',

    settingsTitle: 'Settings',
    settingsAppearance: 'Appearance & Language',
    languageLabel: 'Language',
    themeLabel: 'Dark Mode',
    themeDesc: 'Matte charcoal palette for low-glare focus',
    settingsProfile: 'Profile Avatar',
    chooseAvatar: 'Pick an Unlocked Avatar',
    uploadPhoto: 'Upload Photo',
    photoUpdatedToast: 'Profile photo updated',
    settingsMusic: 'Connected Music Apps',
    musicConnectedDesc: 'Playlists ready inside your mixer',
    musicDisconnectedDesc: 'Sync your focus playlists',
    settingsTactile: 'Tactile Dial Sounds',
    tactileDesc: 'Play subtle soft ticks when rotating dial',
    resetDemoBtn: 'Reset Demo Data',
    resetDemoToast: 'All prototype data has been reset'
  }
};

window.SOFI_LOFI_STATIONS = [
  {
    id: 'night-studio',
    tr: 'Gece Stüdyosu',
    en: 'Night Studio',
    moodTr: 'Sıcak Rhodes · 72 BPM',
    moodEn: 'Warm Rhodes · 72 BPM',
    chordSet: 0
  },
  {
    id: 'rainy-sketch',
    tr: 'Yağmurlu Eskiz',
    en: 'Rainy Sketchbook',
    moodTr: 'Yumuşak Piyano · 68 BPM',
    moodEn: 'Soft Piano · 68 BPM',
    chordSet: 1
  },
  {
    id: 'morning-clay',
    tr: 'Sabah Kahvesi',
    en: 'Morning Coffee',
    moodTr: 'Akustik Tını · 78 BPM',
    moodEn: 'Acoustic Warmth · 78 BPM',
    chordSet: 2
  },
  {
    id: 'warm-tape',
    tr: 'Sıcak Kaset',
    en: 'Warm Cassette',
    moodTr: 'Lo-Fi Vinil · 65 BPM',
    moodEn: 'Lo-Fi Vinyl · 65 BPM',
    chordSet: 3
  }
];

window.SOFI_GUIDES = [
  {
    id: 'classic-25-5',
    ratio: '25 / 5',
    focusMin: 25,
    breakMin: 5,
    accent: 'sage',
    tr: {
      title: 'Klasik Pomodoro',
      tag: 'Başlangıç & Dengeli',
      summary: 'Zihni yormadan ritim kazanmak ve ilk adımı kolaylaştırmak için ideal klasik döngü.',
      how: '25 dakika boyunca yalnızca tek bir eskiz, okuma veya taslağa odaklan. Süre bittiğinde 5 dakika ekrandan uzaklaşıp suyunu yudumla. 4 tur sonunda 20 dakika uzun mola ver.',
      bestFor: 'Fikir eskizleri, literatür okumaları, sunum slaytları düzenleme ve başlama direncini kırma.'
    },
    en: {
      title: 'Classic Pomodoro',
      tag: 'Balanced Starter',
      summary: 'The timeless cadence to build gentle momentum without mental fatigue.',
      how: 'Dedicate 25 uninterrupted minutes to a single sketch, draft, or reading. Step away for 5 calm minutes when the chime sounds. After 4 cycles, take a 20-minute restorative break.',
      bestFor: 'Concept sketching, reading design notes, organizing slides, and overcoming procrastination.'
    }
  },
  {
    id: 'deep-50-10',
    ratio: '50 / 10',
    focusMin: 50,
    breakMin: 10,
    accent: 'clay',
    tr: {
      title: 'Derin Atölye',
      tag: 'Tasarım & Üretim',
      summary: 'Akış durumunu bölmeden 3D modelleme, UI tasarımı veya maket üretimi için geniş alan.',
      how: '50 dakikalık kesintisiz üretim bloğunda derin katmanlara in. Ardından 10 dakika omuzlarını esnetip gözlerini uzak bir noktada dinlendir.',
      bestFor: 'Figma prototipleri, Rhino/Blender modelleme, maket kesimi ve kesintisiz kodlama.'
    },
    en: {
      title: 'Deep Studio',
      tag: 'Design & Craft',
      summary: 'Extended space for CAD, UI crafting, or physical model-making without breaking flow.',
      how: 'Sink into a 50-minute uninterrupted making block, followed by a mindful 10-minute reset to stretch your shoulders and rest your eyes.',
      bestFor: 'Figma prototyping, 3D modeling, studio mockups, and focused coding sprints.'
    }
  },
  {
    id: 'ultradian-90-20',
    ratio: '90 / 20',
    focusMin: 90,
    breakMin: 20,
    accent: 'lavender',
    tr: {
      title: 'Ultradiyen Akış',
      tag: 'Büyük Projeler',
      summary: 'İnsan beyninin doğal 90 dakikalık dikkat dalgasıyla uyumlu yoğun üretim seansı.',
      how: 'Tüm bildirimleri kapatıp 90 dakika boyunca yalnızca ana projene dal. Sonrasında 20 dakika gerçek bir mola vererek zihnini tamamen tazele.',
      bestFor: 'Jüri öncesi teslimler, kapsamlı araştırma raporları ve portfolyo derleme.'
    },
    en: {
      title: 'Ultradian Flow',
      tag: 'Heavy Sprints',
      summary: 'Aligned with the brain’s natural 90-minute focus wave for deep creative breakthroughs.',
      how: 'Silence distractions for a full 90-minute creative immersion, then recharge completely with a 20-minute screen-free break.',
      bestFor: 'Final jury deliverables, in-depth thesis research, and portfolio curation.'
    }
  },
  {
    id: 'micro-15-3',
    ratio: '15 / 3',
    focusMin: 15,
    breakMin: 3,
    accent: 'sage',
    tr: {
      title: 'Mikro Isınma',
      tag: 'Erteleme Kırıcı',
      summary: 'Masaya oturmak zor geldiğinde sürtünmeyi sıfıra indiren yumuşak başlangıç tekniği.',
      how: 'Sadece 15 dakika çalışacağına söz ver. Çoğu zaman ilk 15 dakika bittiğinde zihin ısınır ve sonraki turda 25 veya 50 dakikaya geçmek zahmetsiz olur.',
      bestFor: 'Boş sayfa korkusu, dağınık masayı toparlama ve sabah ısınma eskizleri.'
    },
    en: {
      title: 'Micro Warm-up',
      tag: 'Frictionless Start',
      summary: 'A gentle low-pressure entry when getting started feels heavier than the task itself.',
      how: 'Commit to just 15 quiet minutes. Once the initial friction melts away, transitioning into a longer studio cycle becomes effortless.',
      bestFor: 'Blank-canvas hesitation, organizing references, and morning warm-up sketches.'
    }
  },
  {
    id: 'rhythm-45-15',
    ratio: '45 / 15',
    focusMin: 45,
    breakMin: 15,
    accent: 'clay',
    tr: {
      title: 'Dengeli Ritim',
      tag: 'Uzun Günler',
      summary: 'Tüm gün süren proje günlerinde enerjiyi akşama kadar koruyan cömert molalı düzen.',
      how: '45 dakika tempolu odaklan, 15 dakika tamamen zihnini dinlendir. Uzun mola sayesinde gün boyu tükenmişlik yaşamadan 6-7 tur sürdürebilirsin.',
      bestFor: 'Vize-final haftaları, tam günlük atölye çalışmaları ve ekip araştırmaları.'
    },
    en: {
      title: 'Balanced Rhythm',
      tag: 'Full-Day Pace',
      summary: 'Generous recovery intervals to keep creative energy steady from morning to night.',
      how: 'Work with clarity for 45 minutes and take a full 15-minute reset to sustain focus across marathon studio days without burnout.',
      bestFor: 'Exam weeks, full-day workshop sessions, and collaborative research.'
    }
  }
];

/* =========================================================
   ALL 17 BADGES ACROSS 4 CATEGORIES (from rozet 1, 2, 3, 4)
   ========================================================= */
window.SOFI_BADGES = [
  // KATEGORİ 1: ZAMAN VE ODAK
  {
    id: 'first-spark',
    category: 'time',
    color: '#D4A373',
    bg: 'rgba(212, 163, 115, 0.22)',
    icon: 'spark',
    tr: { name: 'İlk Kıvılcım', desc: "İlk Pomodoro'yu başarıyla bitirenlere.", req: '1 Pomodoro' },
    en: { name: 'First Spark', desc: 'Complete your very first Pomodoro session.', req: '1 Pomodoro' }
  },
  {
    id: 'calm-rhythm',
    category: 'time',
    color: '#8FB78F',
    bg: 'rgba(143, 183, 143, 0.22)',
    icon: 'coffee',
    tr: { name: 'Sakin Ritim', desc: "5 Pomodoro'yu kesintisiz tamamlayanlara.", req: '5 Pomodoro' },
    en: { name: 'Calm Rhythm', desc: 'Complete 5 uninterrupted Pomodoros.', req: '5 Pomodoros' }
  },
  {
    id: 'craft-master',
    category: 'time',
    color: '#28536B',
    bg: 'rgba(40, 83, 107, 0.16)',
    icon: 'compass',
    tr: { name: 'Atölye Ustası', desc: 'Toplam 50 saat odaklanmaya ulaşanlara.', req: '50 saat (3000 dk)' },
    en: { name: 'Craft Master', desc: 'Reach 50 total hours of deep focus.', req: '50 hours' }
  },
  {
    id: 'early-bird',
    category: 'time',
    color: '#E59A68',
    bg: 'rgba(255, 196, 155, 0.28)',
    icon: 'sunrise',
    tr: { name: 'Sabahlayan', desc: 'Sabah 06:00 - 09:00 saatleri arasında ilk odağını başlatanlara.', req: '06:00–09:00 odak' },
    en: { name: 'Early Bird', desc: 'Start your first focus session between 06:00 and 09:00.', req: '06:00–09:00 focus' }
  },
  {
    id: 'streak-focus',
    category: 'time',
    color: '#D97B54',
    bg: 'rgba(217, 123, 84, 0.2)',
    icon: 'flame',
    tr: { name: 'Seri Odakçı', desc: 'Üst üste 5 gün boyunca en az 2 Pomodoro tamamlayanlara.', req: '5 gün seri' },
    en: { name: 'Streak Focuser', desc: 'Complete at least 2 Pomodoros for 5 consecutive days.', req: '5-day streak' }
  },

  // KATEGORİ 2: AMBİYANS VE SES
  {
    id: 'rain-lover',
    category: 'ambient',
    color: '#6E9AA0',
    bg: 'rgba(180, 204, 207, 0.30)',
    icon: 'rain',
    tr: { name: 'Yağmur Dostu', desc: "Yağmur sesini mikserde %50'den fazla açarak bir seans tamamlayanlara.", req: 'Yağmur > %50' },
    en: { name: 'Rain Companion', desc: 'Finish a session with Rain volume above 50%.', req: 'Rain > 50%' }
  },
  {
    id: 'purr-pal',
    category: 'ambient',
    color: '#DF84A0',
    bg: 'rgba(243, 165, 188, 0.24)',
    icon: 'cat',
    tr: { name: 'Mırıl Mırıl', desc: 'Kedi mırıltısı eşliğinde 3 seans tamamlayanlara.', req: '3 kedi seansı' },
    en: { name: 'Purr Pal', desc: 'Complete 3 sessions accompanied by Cat Purr.', req: '3 cat sessions' }
  },
  {
    id: 'radio-traveler',
    category: 'ambient',
    color: '#5C7B99',
    bg: 'rgba(92, 123, 153, 0.2)',
    icon: 'radio',
    tr: { name: 'Radyo Yolcusu', desc: '"Sofi Radyo" veya entegre müzik uygulamasıyla seans bitirenlere.', req: 'Radyo / Müzik' },
    en: { name: 'Radio Traveler', desc: 'Finish a session with Sofi Radio or a connected music app.', req: 'Radio / Music' }
  },
  {
    id: 'alchemist',
    category: 'ambient',
    color: '#6EA36E',
    bg: 'rgba(143, 183, 143, 0.24)',
    icon: 'flask',
    tr: { name: 'Simyacı', desc: 'Kendi özel ses kombinasyonunu oluşturup kaydedenlere.', req: '1 özel ortam kaydet' },
    en: { name: 'Alchemist', desc: 'Craft and save your own custom ambient sound blend.', req: 'Save 1 space' }
  },

  // KATEGORİ 3: ORTAK ODAK VE SOSYAL
  {
    id: 'studio-flow',
    category: 'social',
    color: '#8878A8',
    bg: 'rgba(184, 174, 199, 0.26)',
    icon: 'rings',
    tr: { name: 'Stüdyo Akışı', desc: 'Ortak bir Pomodoro seansına ilk kez katılanlara.', req: '1 ortak seans' },
    en: { name: 'Studio Flow', desc: 'Join your first synchronized co-focus session.', req: '1 co-focus' }
  },
  {
    id: 'co-rhythm',
    category: 'social',
    color: '#7A9B76',
    bg: 'rgba(143, 183, 143, 0.24)',
    icon: 'duo',
    tr: { name: 'Ortak Ritim', desc: 'Bir arkadaşını "dürtüp" onunla aynı anda 3 seans tamamlayanlara.', req: '3 dürtmeli seans' },
    en: { name: 'Shared Rhythm', desc: 'Nudge a friend and complete 3 synced sessions together.', req: '3 nudged sessions' }
  },
  {
    id: 'social-desk',
    category: 'social',
    color: '#4B7890',
    bg: 'rgba(40, 83, 107, 0.16)',
    icon: 'group',
    tr: { name: 'Sosyal Masa', desc: 'Aynı davet koduyla 3 veya daha fazla kişiyle eş zamanlı odaklananlara.', req: '3+ kişi ortak odak' },
    en: { name: 'Social Desk', desc: 'Focus simultaneously with 3 or more friends via invite code.', req: '3+ co-focus' }
  },
  {
    id: 'matchmaker',
    category: 'social',
    color: '#DF84A0',
    bg: 'rgba(243, 165, 188, 0.24)',
    icon: 'mail',
    tr: { name: 'Arabulucu', desc: 'İlk kez bir arkadaş davet kodu gönderene veya ekleyene.', req: '1 davet / ekleme' },
    en: { name: 'Connector', desc: 'Share your invite code or add your first studio friend.', req: '1 invite / add' }
  },

  // KATEGORİ 4: ÜRETİM VE YARATICILIK
  {
    id: 'night-sketcher',
    category: 'creative',
    color: '#5C6C96',
    bg: 'rgba(92, 108, 150, 0.22)',
    icon: 'moon',
    tr: { name: 'Gece Eskizcisi', desc: "Gece 00:00'dan sonra 2 seans kesintisiz Pomodoro yapanlara.", req: '2 gece seansı' },
    en: { name: 'Night Sketcher', desc: 'Complete 2 uninterrupted sessions after midnight.', req: '2 late sessions' }
  },
  {
    id: 'zen-architect',
    category: 'creative',
    color: '#D4985B',
    bg: 'rgba(255, 196, 155, 0.28)',
    icon: 'sun',
    tr: { name: 'Huzur Mimarı', desc: 'Gürültülü bir günde (kafe/kütüphane uğultusu açarak) odaklanmayı başaranlara.', req: 'Kafe/Kütüphane' },
    en: { name: 'Zen Architect', desc: 'Stay focused using Café Hum or Library ambiance.', req: 'Café / Library' }
  },
  {
    id: 'pre-jury',
    category: 'creative',
    color: '#C96F7B',
    bg: 'rgba(243, 165, 188, 0.24)',
    icon: 'siren',
    tr: { name: 'Jüri Öncesi', desc: "Aralıksız 4 Pomodoro'yu mola sürelerini verimli kullanarak tamamlayanlara.", req: '4 seri seans' },
    en: { name: 'Pre-Jury', desc: 'Complete a 4-Pomodoro studio marathon efficiently.', req: '4-session run' }
  },
  {
    id: 'deadline-mode',
    category: 'creative',
    color: '#B57F50',
    bg: 'rgba(212, 163, 115, 0.24)',
    icon: 'box',
    tr: { name: 'Teslim Modu', desc: "Bir gün içinde toplam 6'dan fazla Pomodoro tamamlayan yorulmaz öğrencilere.", req: 'Günde 6+ seans' },
    en: { name: 'Deadline Mode', desc: 'Complete more than 6 Pomodoros in a single studio day.', req: '6+ in one day' }
  }
];

/* Fresh default state: starts with Tomato as the ONLY unlocked avatar (50 min total) */
window.createDefaultSofiState = function () {
  const today = new Date();
  const formatDateKey = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  // Light realistic history on calendar for visual warmth
  const samplePattern = [
    25, 0, 50, 0, 25, 50, 25,
    0, 25, 50, 0, 25, 0, 50,
    25, 0, 50, 25, 0, 50, 25,
    0, 25, 0, 50, 25, 0, 25
  ];

  const calendarLogs = {};
  for (let i = 1; i <= 28; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const mins = samplePattern[(i - 1) % samplePattern.length];
    if (mins > 0) {
      calendarLogs[formatDateKey(d)] = {
        minutes: mins,
        sessions: Math.max(1, Math.round(mins / 25))
      };
    }
  }
  // Today: 50 min (2 sessions) -> Tomato unlocked; 25 min more unlocks Carrot (75 min)!
  calendarLogs[formatDateKey(today)] = { minutes: 50, sessions: 2 };

  return {
    lang: 'tr',
    theme: 'light',
    tactileAudio: true,
    auth: {
      loggedIn: false,
      email: 'trakyadacicek@sofi.app'
    },
    user: {
      username: 'trakyadacicek',
      email: 'trakyadacicek@sofi.app',
      inviteCode: 'SOFI-4829',
      avatarId: 'tomato', // Only Tomato unlocked on first launch!
      accessories: {
        hat: null,
        glasses: null,
        neck: 'bow-pink'
      },
      coins: 50, // 1 focus minute = 1 Sofi Coin!
      ownedAccessories: [], // All price: 0 starter accessories are automatically owned
      customAvatarUrl: null,
      totalMinutes: 50,
      completedSessions: 2,
      streakDays: 3,
      badgeStats: {
        rainOver50Sessions: 1,
        catSessions: 1,
        radioSessions: 0,
        customSavedCount: 0,
        coFocusCompleted: 0,
        nudgeCoFocusCompleted: 0,
        groupCoFocus: 0,
        friendInvited: 0,
        earlyBirdDone: false,
        nightSessions: 0,
        noisySpaceSessions: 1,
        marathonSessions: 2
      }
    },
    musicConnections: {
      spotify: true,
      ytMusic: false
    },
    calendarLogs,
    savedEnvs: [
      {
        id: 'env-1',
        name: 'Gece Eskiz Masası',
        icon: 'moon',
        colorId: 'indigo',
        focusMin: 50,
        breakMin: 10,
        sounds: { rain: 60, library: 20, cafe: 0, cat: 30, fireplace: 25, forest: 0, waves: 0, night: 15, sketch: 40, train: 0 },
        lofiEnabled: true,
        lofiStation: 'night-studio'
      },
      {
        id: 'env-2',
        name: 'Yağmurlu Kütüphane',
        icon: 'rain',
        colorId: 'azure',
        focusMin: 25,
        breakMin: 5,
        sounds: { rain: 70, library: 50, cafe: 0, cat: 0, fireplace: 0, forest: 0, waves: 0, night: 0, sketch: 0, train: 0 },
        lofiEnabled: false,
        lofiStation: 'rainy-sketch'
      },
      {
        id: 'env-3',
        name: 'Kafe & Kedi Molası',
        icon: 'cafe',
        colorId: 'peach',
        focusMin: 45,
        breakMin: 15,
        sounds: { rain: 0, library: 0, cafe: 50, cat: 60, fireplace: 0, forest: 0, waves: 0, night: 0, sketch: 0, train: 0 },
        lofiEnabled: true,
        lofiStation: 'morning-clay'
      },
      {
        id: 'env-4',
        name: 'Orman & Şömine',
        icon: 'forest',
        colorId: 'matcha',
        focusMin: 25,
        breakMin: 5,
        sounds: { rain: 0, library: 0, cafe: 0, cat: 0, fireplace: 55, forest: 65, waves: 0, night: 0, sketch: 25, train: 0 },
        lofiEnabled: false,
        lofiStation: 'warm-tape'
      }
    ],
    friends: [
      {
        id: 'fr-fushfe',
        username: 'fushfe',
        avatarId: 'peach',
        accessories: { hat: 'head-headphones', glasses: null, neck: 'bow-pink' },
        status: 'online',
        roleTr: '20.00\'da 50×15 planladı',
        roleEn: 'Planned 50×15 at 20:00',
        nudged: false
      },
      {
        id: 'fr-kahve',
        username: 'kahvekokusu',
        avatarId: 'watermelon',
        accessories: { hat: 'hat-beret', glasses: 'glasses-tortoise', neck: null },
        status: 'focusing',
        roleTr: 'Kütüphane · 45×15',
        roleEn: 'Library · 45×15',
        nudged: false
      },
      {
        id: 'fr-gece',
        username: 'gecebaykusu',
        avatarId: 'lemon',
        accessories: { hat: 'hat-fedora', glasses: 'glasses-round', neck: 'neck-scarf-yellow' },
        status: 'online',
        roleTr: 'Eskiz masası',
        roleEn: 'Sketch desk',
        nudged: false
      },
      {
        id: 'fr-eskiz',
        username: 'eskizdefteri',
        avatarId: 'pear',
        accessories: { hat: 'hat-cap', glasses: 'glasses-blue', neck: null },
        status: 'away',
        roleTr: 'Son odak: 50 dk',
        roleEn: 'Last focus: 50m',
        nudged: false
      }
    ],
    pomodoroGroups: [
      {
        id: 'grp-fushfe',
        hostUsername: 'fushfe',
        hostAvatarId: 'peach',
        hostAccessories: { hat: 'head-headphones', glasses: null, neck: 'bow-pink' },
        time: '20:00',
        focusMin: 50,
        breakMin: 15,
        status: 'scheduled',
        featured: true,
        titleTr: 'Akşam Derin Odak',
        titleEn: 'Evening Deep Focus',
        noteTr: 'fushfe adlı kullanıcı 20.00\'da 50×15 pomodoro planladı. İstersen katılabilirsin!',
        noteEn: 'fushfe scheduled a 50×15 pomodoro at 20:00. Feel free to join!',
        sounds: { rain: 55, library: 30, cafe: 0, cat: 0, fireplace: 0, forest: 0, waves: 0, night: 0, sketch: 25, train: 0 },
        lofiEnabled: true,
        lofiStation: 'night-studio',
        maxMembers: 8,
        joined: false,
        members: [
          { username: 'fushfe', avatarId: 'peach', accessories: { hat: 'head-headphones', glasses: null, neck: 'bow-pink' } },
          { username: 'kahvekokusu', avatarId: 'watermelon', accessories: { hat: 'hat-beret', glasses: 'glasses-tortoise', neck: null } },
          { username: 'bulutmasasi', avatarId: 'tomato', accessories: { hat: 'hat-straw', glasses: null, neck: null } }
        ]
      },
      {
        id: 'grp-live-1',
        hostUsername: 'kahvekokusu',
        hostAvatarId: 'watermelon',
        hostAccessories: { hat: 'hat-beret', glasses: 'glasses-tortoise', neck: null },
        time: '14:00',
        focusMin: 45,
        breakMin: 15,
        status: 'live',
        featured: false,
        titleTr: 'Kütüphane Sessizliği',
        titleEn: 'Library Quiet Hall',
        noteTr: 'kahvekokusu şu an 45×15 pomodoro seansında. Hemen katılıp eş zamanlı odaklanabilirsin.',
        noteEn: 'kahvekokusu is currently in a 45×15 session. Hop in for synced focus.',
        sounds: { rain: 35, library: 60, cafe: 0, cat: 0, fireplace: 0, forest: 0, waves: 0, night: 0, sketch: 0, train: 0 },
        lofiEnabled: false,
        lofiStation: 'night-studio',
        maxMembers: 6,
        joined: false,
        members: [
          { username: 'kahvekokusu', avatarId: 'watermelon', accessories: { hat: 'hat-beret', glasses: 'glasses-tortoise', neck: null } },
          { username: 'gecebaykusu', avatarId: 'lemon', accessories: { hat: 'hat-fedora', glasses: 'glasses-round', neck: null } }
        ]
      },
      {
        id: 'grp-sched-2',
        hostUsername: 'gecebaykusu',
        hostAvatarId: 'lemon',
        hostAccessories: { hat: 'hat-fedora', glasses: 'glasses-round', neck: 'neck-scarf-yellow' },
        time: '21:30',
        focusMin: 25,
        breakMin: 5,
        status: 'scheduled',
        featured: false,
        titleTr: 'Gece Eskiz Kulübü',
        titleEn: 'Late Night Sketch Club',
        noteTr: 'gecebaykusu adlı kullanıcı 21.30\'da 25×5 klasik pomodoro planladı. Çayını al, masaya katıl.',
        noteEn: 'gecebaykusu scheduled a 25×5 classic pomodoro at 21:30. Grab tea and join.',
        sounds: { rain: 0, library: 0, cafe: 0, cat: 40, fireplace: 50, forest: 0, waves: 0, night: 0, sketch: 30, train: 0 },
        lofiEnabled: true,
        lofiStation: 'rainy-sketch',
        maxMembers: 8,
        joined: false,
        members: [
          { username: 'gecebaykusu', avatarId: 'lemon', accessories: { hat: 'hat-fedora', glasses: 'glasses-round', neck: 'neck-scarf-yellow' } },
          { username: 'eskizdefteri', avatarId: 'pear', accessories: { hat: 'hat-cap', glasses: 'glasses-blue', neck: null } }
        ]
      },
      {
        id: 'grp-sched-3',
        hostUsername: 'papatyacayi',
        hostAvatarId: 'corn',
        hostAccessories: { hat: 'head-flower-crown', glasses: 'glasses-heart', neck: 'bow-gingham' },
        time: '22:00',
        focusMin: 50,
        breakMin: 10,
        status: 'scheduled',
        featured: false,
        titleTr: 'Jüri Öncesi Maraton',
        titleEn: 'Pre-Jury Marathon',
        noteTr: 'papatyacayi adlı kullanıcı 22.00\'da 50×10 derin odak seansı planladı. Birlikte teslim yetiştirelim!',
        noteEn: 'papatyacayi scheduled a 50×10 deep sprint at 22:00. Finish deliverables together!',
        sounds: { rain: 65, library: 0, cafe: 25, cat: 0, fireplace: 0, forest: 0, waves: 0, night: 0, sketch: 0, train: 0 },
        lofiEnabled: true,
        lofiStation: 'warm-tape',
        maxMembers: 10,
        joined: false,
        members: [
          { username: 'papatyacayi', avatarId: 'corn', accessories: { hat: 'head-flower-crown', glasses: 'glasses-heart', neck: 'bow-gingham' } }
        ]
      }
    ],
    notifications: [
      {
        id: 'notif-1',
        friendId: 'fr-fushfe',
        friendUsername: 'fushfe',
        avatarId: 'peach',
        accessories: { hat: 'head-headphones', glasses: null, neck: 'bow-pink' },
        timeTr: '2 dk önce',
        timeEn: '2m ago',
        messageTr: '20.00\'da 50×15 pomodoro planladım, istersen hemen katılıp birlikte başlayabiliriz!',
        messageEn: 'I scheduled a 50×15 pomodoro at 20:00 — want to join and start together?',
        focusMin: 50,
        breakMin: 15,
        sounds: { rain: 55, library: 30, cafe: 0, cat: 0, fireplace: 0, forest: 0, waves: 0, night: 0, sketch: 25, train: 0 },
        lofiEnabled: true,
        lofiStation: 'night-studio',
        status: 'pending'
      },
      {
        id: 'notif-2',
        friendId: 'fr-gece',
        friendUsername: 'gecebaykusu',
        avatarId: 'lemon',
        accessories: { hat: 'hat-fedora', glasses: 'glasses-round', neck: 'neck-scarf-yellow' },
        timeTr: '18 dk önce',
        timeEn: '18m ago',
        messageTr: '25×5 gece eskiz seansına başlıyorum, masaya gelmek ister misin?',
        messageEn: 'Starting a 25×5 night sketch session — care to join?',
        focusMin: 25,
        breakMin: 5,
        sounds: { rain: 0, library: 45, cafe: 20, cat: 30, fireplace: 0, forest: 0, waves: 0, night: 0, sketch: 25, train: 0 },
        lofiEnabled: false,
        lofiStation: 'rainy-sketch',
        status: 'pending'
      }
    ]
  };
};
