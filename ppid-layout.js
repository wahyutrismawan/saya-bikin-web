(function () {
  'use strict';

  /* ===========================================================================
     1. KONFIGURASI TERPUSAT (UBAH SEKALI -> BERLAKU DI SEMUA HALAMAN)
     =========================================================================== */
  const PPID_CONFIG = {
    homePage: 'index.html',
    portalUrls: {
      login: 'https://ppid.kemnaker.go.id/login',
      dashboard: 'https://ppid.kemnaker.go.id/login',
      playStore: 'https://play.google.com/store/apps/details?id=id.go.kemnaker.siapkerja',
      appStore: 'https://apps.apple.com/id/app/siapkerja-kemnaker/id1638880309',
      siapkerjaIcon: 'https://play-lh.googleusercontent.com/rmbElzQs6WAkR9cWGVmhW3j_c1MQ_BgZtiez1XxeeXscNfpyEOKxIw-iWhwM8MLsKL2bpjLhIyTmPC030_3dzQ=w480-h960-rw'
    },
    topbar: {
      text: 'Temukan tempat magang terbaik favoritmu, raih pengalaman berharga!',
      url: 'https://maganghub.kemnaker.go.id/',
      title: 'MagangHub Kemnaker',
      sub: 'Menuju portal resmi pemagangan Kementerian Ketenagakerjaan RI…'
    },
    splashMinDurationMs: 1150,
    splashMaxDurationMs: 2100
  };

  const THEME_STORAGE_KEY = 'ppid_kemnaker_theme_v1';
  const SSO_SESSION_KEY = 'ppid_kemnaker_siapkerja_session_v3';
  const SSO_SESSION_TTL_MS = 12 * 60 * 60 * 1000;
  const CACHE_KEY_LS = 'ppid_kemnaker_splash_logo_svg_v2';
  const CACHE_BUCKET = 'ppid-kemnaker-static-v2';
  const CACHE_URL_PATH = '/__cached__/logo-kemnaker-splash.svg';

  /* ===========================================================================
     2. TERAPKAN TEMA TERANG/GELAP SEGERA (TANPA KEDIP)
     =========================================================================== */
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  } catch (e) {}

  /* Pastikan tab browser selalu punya favicon emblem Kemnaker (mencegah 404 /favicon.ico) */
  if (document.head && !document.querySelector('link[rel*="icon"]')) {
    const fav = document.createElement('link');
    fav.rel = 'icon';
    fav.type = 'image/svg+xml';
    fav.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='40 15 100 100'%3E%3Cg fill='%2315406a'%3E%3Cpath d='m78.8 51.8c2.2-0.5 3.1-1.6 4.1-2.5 6.5-6.4 12.9-12.8 19.4-19.3 3.3-3.3 6.2-3.2 9.7 0.2 3.6 3.6 3.7 6.7 0.4 10-6.4 6.4-12.8 12.7-19.2 19-2.5 2.4-3.8 2.4-6.3 0.1-2.6-2.4-5.2-4.8-8.1-7.5z'/%3E%3Cpath d='m77.2 75.7c-0.7-1.9-1.8-3-2.8-4l-19.2-19.5c-3.2-3.2-3-6.3 0.6-9.7 3.5-3.4 6.5-3.5 9.7-0.3l19.2 19.5c2.3 2.4 2.3 3.7 0 6-2.4 2.5-4.8 5.1-7.5 8z'/%3E%3Cpath d='m103 53.8c0.5 2.1 1.6 3 2.7 4 6.3 6.4 12.6 12.8 18.9 19.3 3.3 3.3 3.2 6.3-0.2 9.7-3.5 3.6-6.7 3.7-9.9 0.5-6.4-6.5-12.8-13-19.1-19.5-2.3-2.4-2.3-3.6 0-6 2.3-2.6 4.8-5.1 7.6-8z'/%3E%3Cpath d='m101.2 77.8c-2.4 0.4-3.2 1.5-4.2 2.5-6.5 6.4-12.9 12.8-19.4 19.2-3.2 3.2-6.3 3-9.7-0.5s-3.5-6.6-0.3-9.8c6.4-6.4 12.9-12.8 19.4-19.2 2.4-2.4 3.6-2.4 6-0.1 2.6 2.4 5.1 4.9 8.2 7.9z'/%3E%3Cpath d='m65.7 35.9c-0.1-2.8 2.8-6.5 5.9-7.8 2.8-1.2 4.9-0.1 6.8 1.9 2.4 2.6 4.9 5.1 7.5 7.6 1.8 1.8 1.8 3.6 0.1 5.4-1.7 1.7-3.3 3.4-5.1 5-1.7 1.5-3.4 1.7-5.2-0.2-2.7-2.9-5.5-5.7-8.3-8.5-1.1-1-1.6-2.2-1.7-3.4z'/%3E%3Cpath d='m114.3 93.8c-0.5 3.6-2.8 5.8-5.8 7.3-2.9 1.4-5.1 0.1-7-2.1-2.3-2.5-4.7-4.8-7-7.2-2.2-2.3-2.2-3.6-0.1-5.8 1.6-1.6 3.2-3.2 4.9-4.8s3.4-1.7 5.1 0.1c2.7 2.9 5.5 5.7 8.3 8.5 1 1.2 1.7 2.4 1.6 4z'/%3E%3Cpath d='m118.9 40.4c2.7-0.1 6.3 2.7 7.6 5.8 1.2 2.8 0.2 4.9-1.9 6.9-2.6 2.4-5.1 5-7.6 7.5-1.8 1.9-3.6 1.9-5.4 0.1-1.7-1.7-3.4-3.3-5-5.1-1.6-1.7-1.7-3.4 0.1-5.2 2.9-2.7 5.6-5.5 8.4-8.3 1.2-1.1 2.4-1.7 3.8-1.7z'/%3E%3Cpath d='m61 89c-2.9-0.1-6.4-2.9-7.6-6.1-1.1-2.7 0.1-4.7 2-6.6 2.7-2.5 5.2-5.1 7.8-7.7 1.6-1.6 3.3-1.6 4.9-0.1 1.8 1.7 3.5 3.5 5.2 5.3 1.6 1.7 1.7 3.4-0.1 5.2-2.9 2.7-5.6 5.6-8.4 8.3-1.1 1.1-2.4 1.8-3.8 1.7z'/%3E%3Cpath d='m98.3 26.1c0 4.5-3.4 8.2-7.9 8.3s-8.3-3.6-8.3-8.2c0-4.5 3.6-8.1 8.1-8.2 4.4 0 8 3.6 8.1 8.1z'/%3E%3Cpath d='m136.5 65c-0.1 4.5-3.6 8.1-8.1 8-4.6 0-8.2-3.8-8.1-8.4 0.1-4.5 3.9-8 8.3-7.9s7.9 3.8 7.9 8.3z'/%3E%3Cpath d='m89.9 111.2c-4.5 0-8.1-3.5-8.2-8s3.7-8.3 8.3-8.3c4.4 0 8.1 3.8 8.1 8.2-0.1 4.4-3.7 8-8.2 8.1z'/%3E%3Cpath d='m51.5 56.2c4.4-0.1 8.1 3.5 8.2 8 0.1 4.6-3.5 8.4-8.1 8.4-4.4 0-8.1-3.7-8.1-8.1 0-4.5 3.6-8.2 8-8.3z'/%3E%3C/g%3E%3C/svg%3E";
    document.head.appendChild(fav);
  }

  /* ===========================================================================
     3. ASET EMBLEM RESMI KEMNAKER & KATALOG 17 LAYANAN
     =========================================================================== */
  const DEFAULT_SPLASH_SVG =
    '<svg class="ppid-splash-logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="34 9 112 112" aria-hidden="true">' +
      '<path class="ppid-logo-part" style="--tx:54px;--ty:-54px;--rot:14deg;--d:0.04s" d="m78.8 51.8c2.2-0.5 3.1-1.6 4.1-2.5 6.5-6.4 12.9-12.8 19.4-19.3 3.3-3.3 6.2-3.2 9.7 0.2 3.6 3.6 3.7 6.7 0.4 10-6.4 6.4-12.8 12.7-19.2 19-2.5 2.4-3.8 2.4-6.3 0.1-2.6-2.4-5.2-4.8-8.1-7.5z"/>' +
      '<path class="ppid-logo-part" style="--tx:-54px;--ty:-54px;--rot:-14deg;--d:0.08s" d="m77.2 75.7c-0.7-1.9-1.8-3-2.8-4l-19.2-19.5c-3.2-3.2-3-6.3 0.6-9.7 3.5-3.4 6.5-3.5 9.7-0.3l19.2 19.5c2.3 2.4 2.3 3.7 0 6-2.4 2.5-4.8 5.1-7.5 8z"/>' +
      '<path class="ppid-logo-part" style="--tx:54px;--ty:54px;--rot:-14deg;--d:0.12s" d="m103 53.8c0.5 2.1 1.6 3 2.7 4 6.3 6.4 12.6 12.8 18.9 19.3 3.3 3.3 3.2 6.3-0.2 9.7-3.5 3.6-6.7 3.7-9.9 0.5-6.4-6.5-12.8-13-19.1-19.5-2.3-2.4-2.3-3.6 0-6 2.3-2.6 4.8-5.1 7.6-8z"/>' +
      '<path class="ppid-logo-part" style="--tx:-54px;--ty:54px;--rot:14deg;--d:0.16s" d="m101.2 77.8c-2.4 0.4-3.2 1.5-4.2 2.5-6.5 6.4-12.9 12.8-19.4 19.2-3.2 3.2-6.3 3-9.7-0.5s-3.5-6.6-0.3-9.8c6.4-6.4 12.9-12.8 19.4-19.2 2.4-2.4 3.6-2.4 6-0.1 2.6 2.4 5.1 4.9 8.2 7.9z"/>' +
      '<path class="ppid-logo-part" style="--tx:-44px;--ty:-60px;--rot:-18deg;--d:0.20s" d="m65.7 35.9c-0.1-2.8 2.8-6.5 5.9-7.8 2.8-1.2 4.9-0.1 6.8 1.9 2.4 2.6 4.9 5.1 7.5 7.6 1.8 1.8 1.8 3.6 0.1 5.4-1.7 1.7-3.3 3.4-5.1 5-1.7 1.5-3.4 1.7-5.2-0.2-2.7-2.9-5.5-5.7-8.3-8.5-1.1-1-1.6-2.2-1.7-3.4z"/>' +
      '<path class="ppid-logo-part" style="--tx:44px;--ty:60px;--rot:-18deg;--d:0.24s" d="m114.3 93.8c-0.5 3.6-2.8 5.8-5.8 7.3-2.9 1.4-5.1 0.1-7-2.1-2.3-2.5-4.7-4.8-7-7.2-2.2-2.3-2.2-3.6-0.1-5.8 1.6-1.6 3.2-3.2 4.9-4.8s3.4-1.7 5.1 0.1c2.7 2.9 5.5 5.7 8.3 8.5 1 1.2 1.7 2.4 1.6 4z"/>' +
      '<path class="ppid-logo-part" style="--tx:60px;--ty:-44px;--rot:18deg;--d:0.28s" d="m118.9 40.4c2.7-0.1 6.3 2.7 7.6 5.8 1.2 2.8 0.2 4.9-1.9 6.9-2.6 2.4-5.1 5-7.6 7.5-1.8 1.9-3.6 1.9-5.4 0.1-1.7-1.7-3.4-3.3-5-5.1-1.6-1.7-1.7-3.4 0.1-5.2 2.9-2.7 5.6-5.5 8.4-8.3 1.2-1.1 2.4-1.7 3.8-1.7z"/>' +
      '<path class="ppid-logo-part" style="--tx:-60px;--ty:44px;--rot:18deg;--d:0.32s" d="m61 89c-2.9-0.1-6.4-2.9-7.6-6.1-1.1-2.7 0.1-4.7 2-6.6 2.7-2.5 5.2-5.1 7.8-7.7 1.6-1.6 3.3-1.6 4.9-0.1 1.8 1.7 3.5 3.5 5.2 5.3 1.6 1.7 1.7 3.4-0.1 5.2-2.9 2.7-5.6 5.6-8.4 8.3-1.1 1.1-2.4 1.8-3.8 1.7z"/>' +
      '<path class="ppid-logo-part" style="--tx:0px;--ty:-66px;--rot:0deg;--d:0.36s" d="m98.3 26.1c0 4.5-3.4 8.2-7.9 8.3s-8.3-3.6-8.3-8.2c0-4.5 3.6-8.1 8.1-8.2 4.4 0 8 3.6 8.1 8.1z"/>' +
      '<path class="ppid-logo-part" style="--tx:66px;--ty:0px;--rot:0deg;--d:0.40s" d="m136.5 65c-0.1 4.5-3.6 8.1-8.1 8-4.6 0-8.2-3.8-8.1-8.4 0.1-4.5 3.9-8 8.3-7.9s7.9 3.8 7.9 8.3z"/>' +
      '<path class="ppid-logo-part" style="--tx:0px;--ty:66px;--rot:0deg;--d:0.44s" d="m89.9 111.2c-4.5 0-8.1-3.5-8.2-8s3.7-8.3 8.3-8.3c4.4 0 8.1 3.8 8.1 8.2-0.1 4.4-3.7 8-8.2 8.1z"/>' +
      '<path class="ppid-logo-part" style="--tx:-66px;--ty:0px;--rot:0deg;--d:0.48s" d="m51.5 56.2c4.4-0.1 8.1 3.5 8.2 8 0.1 4.6-3.5 8.4-8.1 8.4-4.4 0-8.1-3.7-8.1-8.1 0-4.5 3.6-8.2 8-8.3z"/>' +
    '</svg>';

  const OFFICIAL_SVG_DEFS =
    '<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden;" aria-hidden="true">' +
      '<defs>' +
        '<symbol id="official-kemnaker-mark" viewBox="40 15 100 100">' +
          '<g fill="currentColor">' +
            '<path d="m78.8 51.8c2.2-0.5 3.1-1.6 4.1-2.5 6.5-6.4 12.9-12.8 19.4-19.3 3.3-3.3 6.2-3.2 9.7 0.2 3.6 3.6 3.7 6.7 0.4 10-6.4 6.4-12.8 12.7-19.2 19-2.5 2.4-3.8 2.4-6.3 0.1-2.6-2.4-5.2-4.8-8.1-7.5z"/>' +
            '<path d="m77.2 75.7c-0.7-1.9-1.8-3-2.8-4l-19.2-19.5c-3.2-3.2-3-6.3 0.6-9.7 3.5-3.4 6.5-3.5 9.7-0.3l19.2 19.5c2.3 2.4 2.3 3.7 0 6-2.4 2.5-4.8 5.1-7.5 8z"/>' +
            '<path d="m103 53.8c0.5 2.1 1.6 3 2.7 4 6.3 6.4 12.6 12.8 18.9 19.3 3.3 3.3 3.2 6.3-0.2 9.7-3.5 3.6-6.7 3.7-9.9 0.5-6.4-6.5-12.8-13-19.1-19.5-2.3-2.4-2.3-3.6 0-6 2.3-2.6 4.8-5.1 7.6-8z"/>' +
            '<path d="m101.2 77.8c-2.4 0.4-3.2 1.5-4.2 2.5-6.5 6.4-12.9 12.8-19.4 19.2-3.2 3.2-6.3 3-9.7-0.5s-3.5-6.6-0.3-9.8c6.4-6.4 12.9-12.8 19.4-19.2 2.4-2.4 3.6-2.4 6-0.1 2.6 2.4 5.1 4.9 8.2 7.9z"/>' +
            '<path d="m65.7 35.9c-0.1-2.8 2.8-6.5 5.9-7.8 2.8-1.2 4.9-0.1 6.8 1.9 2.4 2.6 4.9 5.1 7.5 7.6 1.8 1.8 1.8 3.6 0.1 5.4-1.7 1.7-3.3 3.4-5.1 5-1.7 1.5-3.4 1.7-5.2-0.2-2.7-2.9-5.5-5.7-8.3-8.5-1.1-1-1.6-2.2-1.7-3.4z"/>' +
            '<path d="m114.3 93.8c-0.5 3.6-2.8 5.8-5.8 7.3-2.9 1.4-5.1 0.1-7-2.1-2.3-2.5-4.7-4.8-7-7.2-2.2-2.3-2.2-3.6-0.1-5.8 1.6-1.6 3.2-3.2 4.9-4.8s3.4-1.7 5.1 0.1c2.7 2.9 5.5 5.7 8.3 8.5 1 1.2 1.7 2.4 1.6 4z"/>' +
            '<path d="m118.9 40.4c2.7-0.1 6.3 2.7 7.6 5.8 1.2 2.8 0.2 4.9-1.9 6.9-2.6 2.4-5.1 5-7.6 7.5-1.8 1.9-3.6 1.9-5.4 0.1-1.7-1.7-3.4-3.3-5-5.1-1.6-1.7-1.7-3.4 0.1-5.2 2.9-2.7 5.6-5.5 8.4-8.3 1.2-1.1 2.4-1.7 3.8-1.7z"/>' +
            '<path d="m61 89c-2.9-0.1-6.4-2.9-7.6-6.1-1.1-2.7 0.1-4.7 2-6.6 2.7-2.5 5.2-5.1 7.8-7.7 1.6-1.6 3.3-1.6 4.9-0.1 1.8 1.7 3.5 3.5 5.2 5.3 1.6 1.7 1.7 3.4-0.1 5.2-2.9 2.7-5.6 5.6-8.4 8.3-1.1 1.1-2.4 1.8-3.8 1.7z"/>' +
            '<path d="m98.3 26.1c0 4.5-3.4 8.2-7.9 8.3s-8.3-3.6-8.3-8.2c0-4.5 3.6-8.1 8.1-8.2 4.4 0 8 3.6 8.1 8.1z"/>' +
            '<path d="m136.5 65c-0.1 4.5-3.6 8.1-8.1 8-4.6 0-8.2-3.8-8.1-8.4 0.1-4.5 3.9-8 8.3-7.9s7.9 3.8 7.9 8.3z"/>' +
            '<path d="m89.9 111.2c-4.5 0-8.1-3.5-8.2-8s3.7-8.3 8.3-8.3c4.4 0 8.1 3.8 8.1 8.2-0.1 4.4-3.7 8-8.2 8.1z"/>' +
            '<path d="m51.5 56.2c4.4-0.1 8.1 3.5 8.2 8 0.1 4.6-3.5 8.4-8.1 8.4-4.4 0-8.1-3.7-8.1-8.1 0-4.5 3.6-8.2 8-8.3z"/>' +
          '</g>' +
        '</symbol>' +
      '</defs>' +
    '</svg>';

  const SERVICE_ICONS = {
    help: '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 8v3"/><path d="M12 14h.01"/></svg>',
    building: '<svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/></svg>',
    landmark: '<svg viewBox="0 0 24 24"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    survey: '<svg viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    database: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    grad: '<svg viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    access: '<svg viewBox="0 0 24 24"><circle cx="12" cy="4.5" r="2"/><path d="M12 8.5v5.5h4.5l2 4.5"/><path d="M9 11h5.5"/><path d="M14.5 18.2a5 5 0 1 1-6-5.2"/></svg>',
    wallet: '<svg viewBox="0 0 24 24"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>',
    hand: '<svg viewBox="0 0 24 24"><path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.8-5.9-2.2L3.3 17a2 2 0 0 1 2.8-2.8L8 16"/></svg>'
  };

  const ALL_KEMNAKER_SERVICES = [
    { name: 'Pusat Bantuan', desc: 'Bantuan terkait masalah tenaga kerja dan layanan', url: 'https://bantuan.kemnaker.go.id/support/home', icon: 'help' },
    { name: 'WLKP', desc: 'Layanan mendata keadaan tenaga kerja di perusahaan', url: 'https://wajiblapor.kemnaker.go.id/', icon: 'building' },
    { name: 'Kelembagaan', desc: 'Layanan untuk registrasi dan informasi lembaga pelatihan', url: 'https://kelembagaan.kemnaker.go.id/', icon: 'landmark' },
    { name: 'PP dan PKB', desc: 'Layanan pengajuan PP dan PKB untuk perusahaan', url: 'https://pppkb.kemnaker.go.id/', icon: 'doc' },
    { name: 'Teman K3', desc: 'Sistem Layanan Keselamatan dan Kesehatan Kerja', url: 'https://temank3.kemnaker.go.id/', icon: 'shield' },
    { name: 'Survei', desc: 'Survei Indeks Kepuasan Masyarakat', url: 'https://skm.kemnaker.go.id/', icon: 'survey' },
    { name: 'Jobfair', desc: 'Cari lowongan pekerjaan pada kegiatan bursa kerja', url: 'https://jobfair.kemnaker.go.id/', icon: 'briefcase' },
    { name: 'PPID', desc: 'Pejabat Pengelola Informasi Dan Dokumentasi', url: 'https://ppid.kemnaker.go.id/', icon: 'info' },
    { name: 'Portal 1 Data', desc: 'Tata Kelola Data Ketenagakerjaan sesuai prinsip Satu Data Indonesia', url: 'https://satudata.kemnaker.go.id/', icon: 'database' },
    { name: 'SKKNI', desc: 'Temukan informasi terkait SKKNI oleh Kementerian', url: 'https://skkni.kemnaker.go.id/', icon: 'award' },
    { name: 'Proglat', desc: 'Informasi mengenai program pelatihan', url: 'https://proglat.kemnaker.go.id/', icon: 'book' },
    { name: 'Pemagangan', desc: 'Tingkatkan keahlian dengan mengikuti magang di perusahaan', url: 'https://maganghub.kemnaker.go.id/', icon: 'grad' },
    { name: 'Penggunaan TKA', desc: 'Layanan penggunaan tenaga kerja asing', url: 'https://tka-online.kemnaker.go.id/', icon: 'globe' },
    { name: 'Linkabilitas', desc: 'Layanan Informasi Ketenagakerjaan Disabilitas', url: 'https://linkabilitas.kemnaker.go.id/', icon: 'access' },
    { name: 'e-LHKPN', desc: 'Informasi Pengumuman Harta Kekayaan Penyelenggara Negara', url: 'https://elhkpn.kpk.go.id/', icon: 'doc' },
    { name: 'Wagepedia', desc: 'Sistem Informasi Pengupahan Indonesia', url: 'https://wagepedia.kemnaker.go.id/', icon: 'wallet' },
    { name: 'Unit Pengendalian Gratifikasi', desc: 'Layanan pelaporan dan pengendalian gratifikasi Kemnaker RI', url: 'https://upg.kemnaker.go.id/', icon: 'hand' }
  ];

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCachedSplashSvg() {
    let svgMarkup = '';
    try {
      svgMarkup = localStorage.getItem(CACHE_KEY_LS) || '';
      if (!svgMarkup || svgMarkup.indexOf('ppid-splash-logo-svg') === -1) {
        svgMarkup = DEFAULT_SPLASH_SVG;
        localStorage.setItem(CACHE_KEY_LS, svgMarkup);
      }
    } catch (err) {
      svgMarkup = DEFAULT_SPLASH_SVG;
    }

    if ('caches' in window && window.isSecureContext) {
      caches.open(CACHE_BUCKET).then(function (cache) {
        return cache.match(CACHE_URL_PATH).then(function (existing) {
          if (!existing) {
            return cache.put(CACHE_URL_PATH, new Response(svgMarkup, {
              headers: {
                'Content-Type': 'image/svg+xml; charset=utf-8',
                'Cache-Control': 'public, max-age=31536000, immutable'
              }
            }));
          }
        });
      }).catch(function () {});
    }

    window.__PPID_SPLASH_SVG__ = svgMarkup;
    return svgMarkup;
  }

  function isHomePage() {
    const path = (window.location.pathname || '').toLowerCase();
    return path === '/' || path.endsWith('/index.html') || path === 'index.html' || path === '';
  }

  function resolveSectionHref(anchorId) {
    const basePrefix = (document.body && document.body.getAttribute('data-base-path')) || '';
    if (isHomePage() && document.getElementById(anchorId)) {
      return '#' + anchorId;
    }
    return basePrefix + PPID_CONFIG.homePage + '#' + anchorId;
  }

  function resolveHomeHref() {
    const basePrefix = (document.body && document.body.getAttribute('data-base-path')) || '';
    return isHomePage() ? '#beranda' : (basePrefix + PPID_CONFIG.homePage);
  }

  function buildServiceCardMarkup(svc) {
    const iconSvg = SERVICE_ICONS[svc.icon] || SERVICE_ICONS.info;
    return (
      '<a class="ppid-other-service-card" href="' + escapeHtml(svc.url) + '" ' +
         'data-ext-link data-ext-theme="portal" ' +
         'data-ext-badge="LAYANAN KEMNAKER RI" ' +
         'data-ext-title="' + escapeHtml(svc.name) + '" ' +
         'data-ext-sub="Menuju layanan resmi ' + escapeHtml(svc.name) + ' Kementerian Ketenagakerjaan RI…">' +
        '<span class="ppid-other-service-card__ico" aria-hidden="true">' + iconSvg + '</span>' +
        '<h4 class="ppid-other-service-card__title">' + escapeHtml(svc.name) + '</h4>' +
        '<p class="ppid-other-service-card__desc">' + escapeHtml(svc.desc) + '</p>' +
        '<span class="ppid-other-service-card__link">Kunjungi Layanan <span>→</span></span>' +
      '</a>'
    );
  }

  /* ===========================================================================
     4. TEMPLATE HTML: SPLASH SCREEN, HEADER, MOBILE DRAWER, FOOTER & MODALS
     =========================================================================== */
  function buildHeaderMarkup() {
    const homeHref = resolveHomeHref();
    const statHref = resolveSectionHref('ringkasan-statistik');
    const newsHref = resolveSectionHref('berita');
    const progHref = resolveSectionHref('program-unggulan');

    return (
      '<div class="ppid-topbar">' +
        '<div class="ppid-container ppid-topbar__inner">' +
          '<div class="ppid-topbar__news">' +
            '<span class="ppid-topbar__badge">' +
              '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>' +
              'INFO' +
            '</span>' +
            '<a id="topbarNewsLink" class="ppid-topbar__link" href="' + escapeHtml(PPID_CONFIG.topbar.url) + '" data-ext-link data-ext-theme="portal" data-ext-badge="PROGRAM KEMNAKER" data-ext-title="' + escapeHtml(PPID_CONFIG.topbar.title) + '" data-ext-sub="' + escapeHtml(PPID_CONFIG.topbar.sub) + '">' +
              escapeHtml(PPID_CONFIG.topbar.text) +
            '</a>' +
          '</div>' +
          '<div class="ppid-topbar__meta">' +
            '<span class="ppid-topbar__meta-item">' +
              '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
              'Call Center: 1500-630' +
            '</span>' +
            '<span>•</span>' +
            '<span class="ppid-topbar__meta-item">' +
              '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' +
              'Senin–Jumat, 08.00–16.00 WIB' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<header class="ppid-navbar" id="mainNavbar">' +
        '<div class="ppid-container ppid-navbar__inner">' +
          '<a class="ppid-brand" href="' + escapeHtml(homeHref) + '" aria-label="PPID Kementerian Ketenagakerjaan RI Beranda">' +
            '<span class="ppid-brand__mark">' +
              '<svg viewBox="0 0 100 100" role="img" aria-label="Emblem Kementerian Ketenagakerjaan RI"><use href="#official-kemnaker-mark"></use></svg>' +
            '</span>' +
            '<span class="ppid-brand__divider" aria-hidden="true"></span>' +
            '<span class="ppid-brand__text">' +
              '<span class="ppid-brand__title">PPID</span>' +
              '<span class="ppid-brand__sub">Kementerian Ketenagakerjaan RI</span>' +
            '</span>' +
          '</a>' +

          '<nav class="ppid-nav-menu" aria-label="Navigasi Utama">' +
            '<div class="ppid-nav-item" data-nav-key="profil">' +
              '<button type="button" class="ppid-nav-trigger" aria-expanded="false">' +
                '<svg class="ppid-nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>' +
                'Profil' +
                '<svg class="ppid-nav-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>' +
              '</button>' +
              '<div class="ppid-nav-dropdown" role="menu">' +
                '<a href="https://ppid.kemnaker.go.id/tentang-ppid" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Tentang PPID Kemnaker" data-ext-sub="Membuka halaman profil resmi PPID Kemnaker RI…">Tentang PPID <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/tugas-dan-fungsi" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Tugas dan Fungsi PPID" data-ext-sub="Membuka halaman tugas &amp; fungsi PPID Kemnaker RI…">Tugas dan Fungsi <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/struktur-organisasi" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Struktur Organisasi PPID" data-ext-sub="Membuka bagan struktur organisasi PPID Kemnaker RI…">Struktur Organisasi <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/profile-pejabat" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Profil Pejabat PPID" data-ext-sub="Membuka profil pejabat pengelola informasi publik…">Profil Pejabat <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/visi-misi" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Visi dan Misi PPID" data-ext-sub="Membuka visi &amp; misi layanan informasi publik…">Visi Misi <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/kontak" data-ext-link data-ext-theme="portal" data-ext-badge="KONTAK RESMI" data-ext-title="Kontak PPID Kemnaker" data-ext-sub="Membuka informasi kontak &amp; lokasi layanan…">Kontak PPID <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/gallery" data-ext-link data-ext-theme="portal" data-ext-badge="GALERI PPID" data-ext-title="Galeri Foto PPID" data-ext-sub="Membuka dokumentasi kegiatan PPID Kemnaker RI…">Galeri Foto <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/UPT" data-ext-link data-ext-theme="portal" data-ext-badge="PPID PELAKSANA" data-ext-title="PPID Pelaksana UPT" data-ext-sub="Membuka daftar PPID Pelaksana Unit Pelaksana Teknis…">PPID Pelaksana UPT <span>↗</span></a>' +
              '</div>' +
            '</div>' +

            '<div class="ppid-nav-item" data-nav-key="informasi">' +
              '<button type="button" class="ppid-nav-trigger" aria-expanded="false">' +
                '<svg class="ppid-nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>' +
                'Informasi Publik' +
                '<svg class="ppid-nav-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>' +
              '</button>' +
              '<div class="ppid-nav-dropdown" role="menu">' +
                '<a href="https://ppid.kemnaker.go.id/informasi-publik/berkala" data-ext-link data-ext-theme="portal" data-ext-badge="INFORMASI PUBLIK" data-ext-title="Informasi Berkala" data-ext-sub="Membuka daftar informasi publik berkala Kemnaker…">Informasi Berkala <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/informasi-publik/secara-serta-merta" data-ext-link data-ext-theme="portal" data-ext-badge="INFORMASI PUBLIK" data-ext-title="Informasi Serta Merta" data-ext-sub="Membuka daftar informasi serta merta Kemnaker…">Informasi Serta Merta <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/informasi-publik/tersedia-setiap-saat" data-ext-link data-ext-theme="portal" data-ext-badge="INFORMASI PUBLIK" data-ext-title="Informasi Setiap Saat" data-ext-sub="Membuka daftar informasi tersedia setiap saat…">Informasi Setiap Saat <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/DIP" data-ext-link data-ext-theme="portal" data-ext-badge="DOKUMEN RESMI" data-ext-title="Daftar Informasi Publik Online" data-ext-sub="Membuka portal Daftar Informasi Publik (DIP) Kemnaker…">Daftar Informasi Publik Online <span>↗</span></a>' +
              '</div>' +
            '</div>' +

            '<div class="ppid-nav-item" data-nav-key="standar">' +
              '<button type="button" class="ppid-nav-trigger" aria-expanded="false">' +
                '<svg class="ppid-nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' +
                'Standar Layanan' +
                '<svg class="ppid-nav-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>' +
              '</button>' +
              '<div class="ppid-nav-dropdown" role="menu">' +
                '<a href="https://ppid.kemnaker.go.id/regulasi" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="Regulasi KIP" data-ext-sub="Membuka dokumen regulasi keterbukaan informasi publik…">Regulasi <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/tatacara-permohonan-informasi" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="Prosedur Permohonan Informasi" data-ext-sub="Membuka panduan tata cara permohonan informasi…">Prosedur Permohonan Informasi <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/tatacara-pengajuan-keberatan" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="Prosedur Pengajuan Keberatan" data-ext-sub="Membuka panduan tata cara pengajuan keberatan…">Prosedur Pengajuan Keberatan <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/tatacara-sengketa" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="Penanganan Sengketa Informasi" data-ext-sub="Membuka mekanisme penyelesaian sengketa informasi…">Mekanisme Penanganan Sengketa <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/sop" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="SOP PPID Kemnaker" data-ext-sub="Membuka Standar Operasional Prosedur layanan PPID…">SOP PPID <span>↗</span></a>' +
                '<a href="https://bantuan.kemnaker.go.id/support/home" data-ext-link data-ext-theme="portal" data-ext-badge="PUSAT BANTUAN" data-ext-title="Kanal Layanan Informasi" data-ext-sub="Menuju Pusat Bantuan Kemnaker RI…">Kanal Layanan Informasi <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/biaya-dan-waktu" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="Waktu &amp; Biaya Layanan" data-ext-sub="Membuka rincian waktu dan biaya pelayanan informasi…">Waktu &amp; Biaya Layanan <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/maklumat" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="Maklumat Informasi Publik" data-ext-sub="Membuka Maklumat Pelayanan PPID Kemnaker RI…">Maklumat Informasi Publik <span>↗</span></a>' +
                '<button type="button" data-open-modal="modalSurvey">Survei Kepuasan Masyarakat <span>→</span></button>' +
              '</div>' +
            '</div>' +

            '<div class="ppid-nav-item" data-nav-key="laporan">' +
              '<button type="button" class="ppid-nav-trigger" aria-expanded="false">' +
                '<svg class="ppid-nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>' +
                'Laporan' +
                '<svg class="ppid-nav-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>' +
              '</button>' +
              '<div class="ppid-nav-dropdown" role="menu">' +
                '<a href="https://ppid.kemnaker.go.id/laporan-tahunan" data-ext-link data-ext-theme="portal" data-ext-badge="LAPORAN RESMI" data-ext-title="Laporan Tahunan PPID" data-ext-sub="Membuka arsip Laporan Tahunan PPID Kemnaker RI…">Laporan Tahunan PPID <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/laporan-survey" data-ext-link data-ext-theme="portal" data-ext-badge="LAPORAN RESMI" data-ext-title="Laporan Survei SKM" data-ext-sub="Membuka laporan Survei Kepuasan Masyarakat PPID…">Laporan Survei Kepuasan Masyarakat <span>↗</span></a>' +
                '<a href="' + escapeHtml(statHref) + '">Ringkasan Statistik 2026 <span>↓</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/statistik" data-ext-link data-ext-theme="portal" data-ext-badge="STATISTIK PPID" data-ext-title="Statistik Layanan Lengkap" data-ext-sub="Menuju portal statistik resmi PPID Kemnaker RI…">Statistik Layanan Lengkap <span>↗</span></a>' +
              '</div>' +
            '</div>' +
          '</nav>' +

          '<div class="ppid-navbar__actions">' +
            '<button type="button" class="ppid-btn ppid-btn--primary" data-open-siapkerja="permohonan">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="M9 15h6"/></svg>' +
              'Permohonan Informasi' +
            '</button>' +
            '<button type="button" class="ppid-mobile-toggle" id="mobileMenuBtn" aria-label="Buka menu navigasi" aria-expanded="false">' +
              '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>' +

      '<div class="ppid-mobile-drawer" id="mobileDrawer" aria-hidden="true">' +
        '<div class="ppid-mobile-drawer__backdrop" data-close-drawer></div>' +
        '<div class="ppid-mobile-drawer__panel" role="dialog" aria-label="Menu Mobile PPID Kemnaker">' +
          '<div class="ppid-mobile-drawer__head">' +
            '<div class="ppid-brand">' +
              '<span class="ppid-brand__mark" style="width:36px;height:36px;">' +
                '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#official-kemnaker-mark"></use></svg>' +
              '</span>' +
              '<span class="ppid-brand__divider" style="height:28px;" aria-hidden="true"></span>' +
              '<span class="ppid-brand__text">' +
                '<span class="ppid-brand__title" style="font-size:18px;">PPID</span>' +
                '<span class="ppid-brand__sub">Layanan Informasi Publik</span>' +
              '</span>' +
            '</div>' +
            '<button type="button" class="ppid-mobile-drawer__close" data-close-drawer aria-label="Tutup menu">✕</button>' +
          '</div>' +

          '<div class="ppid-mobile-drawer__section-label">Menu Utama</div>' +

          '<div class="ppid-mobile-acc-list" id="mobileAccordion">' +
            '<a href="' + escapeHtml(homeHref) + '" class="ppid-mobile-acc-direct" data-close-drawer>' +
              '<span class="ppid-mobile-acc-left">' +
                '<span class="ppid-mobile-acc-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span>' +
                '<span>BERANDA</span>' +
              '</span>' +
            '</a>' +

            '<div class="ppid-mobile-acc-item">' +
              '<button type="button" class="ppid-mobile-acc-trigger" aria-expanded="false">' +
                '<span class="ppid-mobile-acc-left">' +
                  '<span class="ppid-mobile-acc-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg></span>' +
                  '<span>PROFIL</span>' +
                '</span>' +
                '<svg class="ppid-mobile-acc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6"/></svg>' +
              '</button>' +
              '<div class="ppid-mobile-acc-panel"><div class="ppid-mobile-acc-inner"><div class="ppid-mobile-acc-links">' +
                '<a href="https://ppid.kemnaker.go.id/tentang-ppid" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Tentang PPID Kemnaker" data-ext-sub="Membuka profil resmi PPID Kemnaker RI…" data-close-drawer>Tentang PPID <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/tugas-dan-fungsi" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Tugas dan Fungsi PPID" data-ext-sub="Membuka tugas &amp; fungsi PPID Kemnaker RI…" data-close-drawer>Tugas dan Fungsi <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/struktur-organisasi" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Struktur Organisasi" data-ext-sub="Membuka struktur organisasi PPID Kemnaker RI…" data-close-drawer>Struktur Organisasi <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/visi-misi" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Visi dan Misi" data-ext-sub="Membuka visi &amp; misi PPID Kemnaker RI…" data-close-drawer>Visi &amp; Misi <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/UPT" data-ext-link data-ext-theme="portal" data-ext-badge="PPID PELAKSANA" data-ext-title="PPID Pelaksana UPT" data-ext-sub="Membuka daftar PPID Pelaksana UPT…" data-close-drawer>PPID Pelaksana UPT <span>↗</span></a>' +
              '</div></div></div>' +
            '</div>' +

            '<div class="ppid-mobile-acc-item">' +
              '<button type="button" class="ppid-mobile-acc-trigger" aria-expanded="false">' +
                '<span class="ppid-mobile-acc-left">' +
                  '<span class="ppid-mobile-acc-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg></span>' +
                  '<span>INFORMASI PUBLIK</span>' +
                '</span>' +
                '<svg class="ppid-mobile-acc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6"/></svg>' +
              '</button>' +
              '<div class="ppid-mobile-acc-panel"><div class="ppid-mobile-acc-inner"><div class="ppid-mobile-acc-links">' +
                '<a href="https://ppid.kemnaker.go.id/informasi-publik/berkala" data-ext-link data-ext-theme="portal" data-ext-badge="INFORMASI PUBLIK" data-ext-title="Informasi Berkala" data-ext-sub="Membuka daftar informasi publik berkala…" data-close-drawer>Informasi Berkala <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/informasi-publik/secara-serta-merta" data-ext-link data-ext-theme="portal" data-ext-badge="INFORMASI PUBLIK" data-ext-title="Informasi Serta Merta" data-ext-sub="Membuka daftar informasi serta merta…" data-close-drawer>Informasi Serta Merta <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/informasi-publik/tersedia-setiap-saat" data-ext-link data-ext-theme="portal" data-ext-badge="INFORMASI PUBLIK" data-ext-title="Informasi Setiap Saat" data-ext-sub="Membuka daftar informasi tersedia setiap saat…" data-close-drawer>Informasi Setiap Saat <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/DIP" data-ext-link data-ext-theme="portal" data-ext-badge="DOKUMEN RESMI" data-ext-title="Daftar Informasi Publik Online" data-ext-sub="Membuka Daftar Informasi Publik Online…" data-close-drawer>Daftar Informasi Publik Online <span>↗</span></a>' +
              '</div></div></div>' +
            '</div>' +

            '<div class="ppid-mobile-acc-item">' +
              '<button type="button" class="ppid-mobile-acc-trigger" aria-expanded="false">' +
                '<span class="ppid-mobile-acc-left">' +
                  '<span class="ppid-mobile-acc-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></span>' +
                  '<span>STANDAR LAYANAN</span>' +
                '</span>' +
                '<svg class="ppid-mobile-acc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6"/></svg>' +
              '</button>' +
              '<div class="ppid-mobile-acc-panel"><div class="ppid-mobile-acc-inner"><div class="ppid-mobile-acc-links">' +
                '<a href="https://ppid.kemnaker.go.id/regulasi" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="Regulasi KIP" data-ext-sub="Membuka regulasi keterbukaan informasi publik…" data-close-drawer>Regulasi &amp; Dasar Hukum <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/sop" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="SOP PPID" data-ext-sub="Membuka Standar Operasional Prosedur PPID…" data-close-drawer>SOP Layanan PPID <span>↗</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/biaya-dan-waktu" data-ext-link data-ext-theme="portal" data-ext-badge="STANDAR LAYANAN" data-ext-title="Waktu &amp; Biaya Layanan" data-ext-sub="Membuka informasi waktu dan biaya layanan…" data-close-drawer>Waktu &amp; Biaya Layanan <span>↗</span></a>' +
                '<button type="button" data-open-modal="modalSurvey" data-close-drawer>Survei Kepuasan Masyarakat <span>→</span></button>' +
              '</div></div></div>' +
            '</div>' +

            '<div class="ppid-mobile-acc-item">' +
              '<button type="button" class="ppid-mobile-acc-trigger" aria-expanded="false">' +
                '<span class="ppid-mobile-acc-left">' +
                  '<span class="ppid-mobile-acc-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg></span>' +
                  '<span>BERITA &amp; LAPORAN</span>' +
                '</span>' +
                '<svg class="ppid-mobile-acc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6"/></svg>' +
              '</button>' +
              '<div class="ppid-mobile-acc-panel"><div class="ppid-mobile-acc-inner"><div class="ppid-mobile-acc-links">' +
                '<a href="' + escapeHtml(statHref) + '" data-close-drawer>Ringkasan Statistik 2026 <span>↓</span></a>' +
                '<a href="' + escapeHtml(newsHref) + '" data-close-drawer>Berita Terbaru Kemnaker <span>↓</span></a>' +
                '<a href="' + escapeHtml(progHref) + '" data-close-drawer>Program Unggulan &amp; Layanan <span>↓</span></a>' +
                '<a href="https://ppid.kemnaker.go.id/laporan-tahunan" data-ext-link data-ext-theme="portal" data-ext-badge="LAPORAN RESMI" data-ext-title="Laporan Tahunan PPID" data-ext-sub="Membuka Laporan Tahunan PPID Kemnaker…" data-close-drawer>Laporan Tahunan PPID <span>↗</span></a>' +
              '</div></div></div>' +
            '</div>' +
          '</div>' +

          '<button type="button" class="ppid-btn ppid-btn--primary" style="width:100%;" data-open-siapkerja="permohonan" data-close-drawer>Permohonan Informasi →</button>' +

          '<a href="https://api.whatsapp.com/send?phone=628119521150&text=Halo%20Admin%20PPID%20Kemnaker%2C%20saya%20membutuhkan%20bantuan%20informasi." class="ppid-mobile-help-card" data-ext-link data-ext-theme="portal" data-ext-badge="LAYANAN KONTAK PPID" data-ext-title="WhatsApp Admin PPID" data-ext-sub="Menghubungkan Anda ke layanan bantuan WhatsApp PPID Kemnaker…" data-close-drawer>' +
            '<span class="ppid-mobile-help-card__left">' +
              '<span class="ppid-mobile-help-card__ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg></span>' +
              '<span><span class="ppid-mobile-help-card__sub">Butuh bantuan?</span><span class="ppid-mobile-help-card__title">Hubungi layanan PPID</span></span>' +
            '</span>' +
            '<span aria-hidden="true" style="color: var(--ppid-teal-primary); font-weight: 800;">→</span>' +
          '</a>' +
        '</div>' +
      '</div>'
    );
  }

  function buildFooterMarkup() {
    const homeHref = resolveHomeHref();
    const u = PPID_CONFIG.portalUrls;

    return (
      '<footer class="ppid-footer">' +
        '<div class="ppid-container">' +
          '<div class="ppid-footer-app-promo" aria-label="Unduh Aplikasi SIAPkerja Mobile">' +
            '<div class="ppid-footer-app-promo__info">' +
              '<span class="ppid-footer-app-promo__icon">' +
                '<img src="' + escapeHtml(u.siapkerjaIcon) + '" alt="Logo Aplikasi SIAPkerja Kemnaker" loading="lazy" decoding="async" referrerpolicy="no-referrer" />' +
              '</span>' +
              '<div>' +
                '<div class="ppid-footer-app-promo__title">Akses Layanan Lebih Praktis dengan Aplikasi SIAPkerja</div>' +
                '<p class="ppid-footer-app-promo__sub">Unduh aplikasi resmi SIAPkerja Kemnaker di ponsel Anda untuk kemudahan akses layanan ketenagakerjaan kapan saja dan di mana saja.</p>' +
              '</div>' +
            '</div>' +

            '<div class="ppid-app-store-badges">' +
              '<a id="playStoreLink" class="ppid-store-badge-btn" href="' + escapeHtml(u.playStore) + '" target="_blank" rel="noopener noreferrer" aria-label="Unduh aplikasi SIAPkerja di Google Play">' +
                '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
                  '<path d="M3.6 2.4c-.3.3-.5.8-.5 1.4v16.4c0 .6.2 1.1.5 1.4l.1.1 9.2-9.2v-.2L3.7 2.3l-.1.1Z" fill="#32BBFF"/>' +
                  '<path d="m16 15.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1-.1-.1Z" fill="#FFCE00"/>' +
                  '<path d="M16.1 15.5 12.9 12.3 3.6 21.6c.3.4.9.4 1.6 0l10.9-6.1Z" fill="#F14336"/>' +
                  '<path d="M16.1 9.1 5.2 3c-.7-.4-1.3-.3-1.6 0l9.3 9.3 3.2-3.2Z" fill="#00F076"/>' +
                '</svg>' +
                '<span class="ppid-store-badge-btn__meta"><span class="ppid-store-badge-btn__small">Dapatkan di</span><span class="ppid-store-badge-btn__big">Google Play</span></span>' +
              '</a>' +

              '<a id="appStoreLink" class="ppid-store-badge-btn" href="' + escapeHtml(u.appStore) + '" target="_blank" rel="noopener noreferrer" aria-label="Unduh aplikasi SIAPkerja di App Store">' +
                '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
                  '<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3Z"/>' +
                '</svg>' +
                '<span class="ppid-store-badge-btn__meta"><span class="ppid-store-badge-btn__small">Unduh di</span><span class="ppid-store-badge-btn__big">App Store</span></span>' +
              '</a>' +
            '</div>' +
          '</div>' +

          '<div class="ppid-footer-grid">' +
            '<div>' +
              '<a class="ppid-brand" href="' + escapeHtml(homeHref) + '" aria-label="PPID Kementerian Ketenagakerjaan RI">' +
                '<span class="ppid-brand__mark"><svg viewBox="0 0 100 100" role="img" aria-label="Emblem Putih Kemnaker RI"><use href="#official-kemnaker-mark"></use></svg></span>' +
                '<span class="ppid-brand__divider" aria-hidden="true"></span>' +
                '<span class="ppid-brand__text"><span class="ppid-brand__title">PPID</span><span class="ppid-brand__sub">Kementerian Ketenagakerjaan RI</span></span>' +
              '</a>' +
              '<p class="ppid-footer__desc">Pusat Pelayanan Informasi dan Dokumentasi (PPID) Kementerian Ketenagakerjaan Republik Indonesia berkomitmen menyelenggarakan keterbukaan informasi publik yang transparan, cepat, dan akuntabel.</p>' +
              '<div class="ppid-footer__socials" aria-label="Media Sosial Kemnaker">' +
                '<a class="ppid-social-btn" href="https://www.instagram.com/ppid.kemnaker" data-ext-link data-ext-theme="instagram" data-ext-badge="INSTAGRAM RESMI PPID" data-ext-title="@ppid.kemnaker" data-ext-sub="Menuju Instagram resmi PPID Kemnaker RI…" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>' +
                '<a class="ppid-social-btn" href="https://www.tiktok.com/@kemnaker" data-ext-link data-ext-theme="portal" data-ext-badge="TIKTOK RESMI" data-ext-title="TikTok @kemnaker" data-ext-sub="Menuju akun resmi TikTok Kemnaker RI…" aria-label="TikTok"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg></a>' +
                '<a class="ppid-social-btn" href="https://twitter.com/KemnakerRI" data-ext-link data-ext-theme="portal" data-ext-badge="X RESMI KEMNAKER" data-ext-title="X @KemnakerRI" data-ext-sub="Menuju akun resmi X Kementerian Ketenagakerjaan RI…" aria-label="X Twitter"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4l16 16M20 4L4 20"/></svg></a>' +
                '<a class="ppid-social-btn" href="https://facebook.com/KemnakerRI" data-ext-link data-ext-theme="portal" data-ext-badge="FACEBOOK RESMI" data-ext-title="Facebook Kemnaker RI" data-ext-sub="Menuju halaman resmi Facebook Kemnaker RI…" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>' +
                '<a class="ppid-social-btn" href="https://www.youtube.com/@KemnakerRI" data-ext-link data-ext-theme="youtube" data-ext-badge="KANAL YOUTUBE RESMI" data-ext-title="YouTube Kemnaker RI" data-ext-sub="Menuju kanal YouTube resmi Kementerian Ketenagakerjaan RI…" aria-label="YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"/></svg></a>' +
              '</div>' +
            '</div>' +

            '<div>' +
              '<h3 class="ppid-footer__heading">Profil</h3>' +
              '<ul class="ppid-footer__links">' +
                '<li><a href="https://ppid.kemnaker.go.id/tentang-ppid" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Tentang PPID" data-ext-sub="Membuka profil resmi PPID Kemnaker RI…">Tentang PPID</a></li>' +
                '<li><a href="https://ppid.kemnaker.go.id/tugas-dan-fungsi" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Tugas &amp; Fungsi" data-ext-sub="Membuka tugas &amp; fungsi PPID Kemnaker RI…">Tugas &amp; Fungsi</a></li>' +
                '<li><a href="https://ppid.kemnaker.go.id/struktur-organisasi" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Struktur Organisasi" data-ext-sub="Membuka struktur organisasi PPID Kemnaker RI…">Struktur Organisasi</a></li>' +
                '<li><a href="https://ppid.kemnaker.go.id/visi-misi" data-ext-link data-ext-theme="portal" data-ext-badge="PROFIL PPID" data-ext-title="Visi &amp; Misi" data-ext-sub="Membuka visi &amp; misi PPID Kemnaker RI…">Visi &amp; Misi</a></li>' +
                '<li><a href="https://ppid.kemnaker.go.id/UPT" data-ext-link data-ext-theme="portal" data-ext-badge="PPID PELAKSANA" data-ext-title="PPID Pelaksana UPT" data-ext-sub="Membuka daftar PPID Pelaksana UPT…">PPID Pelaksana UPT</a></li>' +
              '</ul>' +
            '</div>' +

            '<div>' +
              '<h3 class="ppid-footer__heading">Informasi Publik</h3>' +
              '<ul class="ppid-footer__links">' +
                '<li><a href="https://ppid.kemnaker.go.id/informasi-publik/berkala" data-ext-link data-ext-theme="portal" data-ext-badge="INFORMASI PUBLIK" data-ext-title="Informasi Berkala" data-ext-sub="Membuka daftar informasi berkala…">Informasi Berkala</a></li>' +
                '<li><a href="https://ppid.kemnaker.go.id/informasi-publik/secara-serta-merta" data-ext-link data-ext-theme="portal" data-ext-badge="INFORMASI PUBLIK" data-ext-title="Informasi Serta Merta" data-ext-sub="Membuka daftar informasi serta merta…">Informasi Serta Merta</a></li>' +
                '<li><a href="https://ppid.kemnaker.go.id/informasi-publik/tersedia-setiap-saat" data-ext-link data-ext-theme="portal" data-ext-badge="INFORMASI PUBLIK" data-ext-title="Informasi Setiap Saat" data-ext-sub="Membuka daftar informasi tersedia setiap saat…">Informasi Setiap Saat</a></li>' +
                '<li><a href="https://ppid.kemnaker.go.id/DIP" data-ext-link data-ext-theme="portal" data-ext-badge="DOKUMEN RESMI" data-ext-title="Daftar Informasi Publik" data-ext-sub="Membuka Daftar Informasi Publik Online…">Daftar Informasi Publik</a></li>' +
                '<li><a href="https://ppid.kemnaker.go.id/laporan-tahunan" data-ext-link data-ext-theme="portal" data-ext-badge="LAPORAN RESMI" data-ext-title="Laporan Tahunan" data-ext-sub="Membuka Laporan Tahunan PPID Kemnaker…">Laporan Tahunan</a></li>' +
              '</ul>' +
            '</div>' +

            '<div>' +
              '<h3 class="ppid-footer__heading">Layanan</h3>' +
              '<ul class="ppid-footer__links">' +
                '<li><button type="button" data-open-siapkerja="permohonan">Form Permohonan</button></li>' +
                '<li><button type="button" data-open-siapkerja="keberatan">Form Keberatan</button></li>' +
                '<li><button type="button" data-open-modal="modalStatus">Cek Status Layanan</button></li>' +
                '<li><button type="button" data-open-modal="modalSurvey">Survei Kepuasan (SKM)</button></li>' +
                '<li><button type="button" data-open-modal="modalAllServices">Semua Layanan Kemnaker</button></li>' +
              '</ul>' +
            '</div>' +

            '<div>' +
              '<h3 class="ppid-footer__heading">Kontak</h3>' +
              '<p class="ppid-footer__contact-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>Jl. Gatot Subroto Kav. 51, Gedung B Lantai I PTSA, Jakarta Selatan 12950</span></p>' +
              '<p class="ppid-footer__contact-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>Telepon: (021) 1500 630<br/>WhatsApp: 0811-9521-150 / 0811-9521-151</span></p>' +
              '<p class="ppid-footer__contact-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><span>Surel: ppid@kemnaker.go.id</span></p>' +
            '</div>' +
          '</div>' +

          '<div class="ppid-footer__bottom">' +
            '<span>© 2026 Kementerian Ketenagakerjaan RI. Hak cipta dilindungi.</span>' +
            '<span>Transparan • Akuntabel • Ramah Aksesibilitas</span>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  function buildFloatingAndModalsMarkup() {
    const dashUrl = PPID_CONFIG.portalUrls.dashboard;
    return (
      '<div class="ppid-bottom-left-dock" aria-label="Pengaturan Tema dan Survei Kepuasan">' +
        '<button type="button" class="ppid-theme-slider-btn" id="themeToggleBtn" role="switch" aria-checked="false" aria-label="Ubah mode terang dan gelap">' +
          '<span class="ppid-theme-track" aria-hidden="true">' +
            '<svg class="ppid-theme-track__ico ppid-theme-track__ico--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>' +
            '<svg class="ppid-theme-track__ico ppid-theme-track__ico--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' +
            '<span class="ppid-theme-thumb"></span>' +
          '</span>' +
          '<span class="ppid-theme-slider-label" id="themeLabelText">Terang</span>' +
        '</button>' +
        '<button type="button" class="ppid-fab-btn ppid-fab-btn--survey" data-open-modal="modalSurvey" aria-label="Buka Survei Kepuasan Masyarakat">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>' +
          '<span>Survei Kepuasan</span>' +
        '</button>' +
      '</div>' +

      '<div class="ppid-floating-dock" aria-label="Aksesibilitas Disabilitas dan Bantuan">' +
        '<div class="ppid-tts-status-pill" id="ttsStatusPill" role="status" aria-live="off">' +
          '<span class="ppid-tts-status-pill__dot" aria-hidden="true"></span>' +
          '<span class="ppid-tts-status-pill__text" id="ttsStatusLabel">Pembaca Suara Aktif</span>' +
          '<button type="button" class="ppid-tts-status-pill__stop" id="ttsQuickStopBtn" aria-label="Matikan Pembaca Suara">Matikan</button>' +
        '</div>' +
        '<button type="button" class="ppid-fab-btn ppid-fab-btn--a11y" id="a11yToggleBtn" aria-label="Buka Menu Aksesibilitas Disabilitas" aria-expanded="false" title="Menu Aksesibilitas &amp; Ramah Disabilitas">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M12 8.5v5.5h4.5l2 4.5"/><path d="M9 11h5.5"/><path d="M14.5 18.2a5 5 0 1 1-6-5.2"/></svg>' +
          '<span>Disabilitas</span>' +
        '</button>' +
        '<button type="button" class="ppid-fab-btn ppid-fab-btn--help" id="helpToggleBtn" aria-label="Buka Bantuan Cepat" aria-expanded="false">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>' +
          '<span>Bantuan</span>' +
        '</button>' +
      '</div>' +

      '<div class="ppid-a11y-drawer" id="a11yDrawer" role="dialog" aria-label="Pengaturan Aksesibilitas Disabilitas">' +
        '<div class="ppid-help-popover__head">' +
          '<strong style="display:inline-flex;align-items:center;gap:8px;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ppid-teal-primary)" stroke-width="2.2"><circle cx="12" cy="4.5" r="2"/><path d="M12 8.5v5.5h4.5l2 4.5"/><path d="M9 11h5.5"/><path d="M14.5 18.2a5 5 0 1 1-6-5.2"/></svg>Menu Aksesibilitas</strong>' +
          '<button type="button" id="a11yCloseBtn" aria-label="Tutup menu aksesibilitas">✕</button>' +
        '</div>' +
        '<p class="ppid-caption">Sesuaikan tampilan halaman untuk kenyamanan membaca dan ramah disabilitas.</p>' +
        '<div class="ppid-a11y-grid">' +
          '<button type="button" class="ppid-a11y-opt" data-a11y="fontUp">Perbesar Teks (A+)</button>' +
          '<button type="button" class="ppid-a11y-opt" data-a11y="contrast">Kontras Tinggi</button>' +
          '<button type="button" class="ppid-a11y-opt" data-a11y="grayscale">Mode Abu-abu</button>' +
          '<button type="button" class="ppid-a11y-opt" data-a11y="dyslexia">Ramah Disleksia</button>' +
          '<button type="button" class="ppid-a11y-opt" data-a11y="links">Sorot Tautan</button>' +
          '<button type="button" class="ppid-a11y-opt" data-a11y="tts">Pembaca Suara</button>' +
        '</div>' +
        '<div class="ppid-a11y-tts-hint" id="a11yTtsHint"><strong>Pembaca Suara aktif:</strong> Arahkan kursor, klik/sentuh teks, tekan Tab, atau gulir halaman di HP untuk mendengarkan isi secara otomatis.</div>' +
        '<button type="button" class="ppid-btn ppid-btn--outline ppid-btn--sm" style="width:100%;margin-top:12px;" data-a11y="reset">Kembalikan Pengaturan Standar</button>' +
      '</div>' +

      '<div class="ppid-help-popover" id="helpPopover" role="dialog" aria-label="Bantuan Cepat PPID">' +
        '<div class="ppid-help-popover__head"><strong>Bantuan Layanan PPID</strong><button type="button" id="helpCloseBtn" aria-label="Tutup bantuan">✕</button></div>' +
        '<div class="ppid-help-popover__list">' +
          '<button type="button" class="ppid-help-popover__item" data-open-siapkerja="permohonan">Ajukan Permohonan (SIAPkerja) <span>→</span></button>' +
          '<button type="button" class="ppid-help-popover__item" data-open-modal="modalStatus">Cek Status Permohonan <span>→</span></button>' +
          '<a class="ppid-help-popover__item" href="https://api.whatsapp.com/send?phone=628119521150&text=Halo%20Admin%20PPID%20Kemnaker%2C%20saya%20membutuhkan%20bantuan%20informasi." data-ext-link data-ext-theme="portal" data-ext-badge="WHATSAPP ADMIN PPID" data-ext-title="Layanan WhatsApp PPID" data-ext-sub="Menghubungkan ke WhatsApp resmi Admin PPID Kemnaker…">Chat WhatsApp Admin PPID <span>↗</span></a>' +
          '<a class="ppid-help-popover__item" href="tel:1500630">Call Center Kemnaker (1500-630) <span>☎</span></a>' +
        '</div>' +
      '</div>' +

      '<div class="ppid-modal-backdrop" id="modalSiapkerja" role="dialog" aria-modal="true" aria-labelledby="siapkerjaTitle">' +
        '<div class="ppid-modal-dialog ppid-modal-dialog--siapkerja">' +
          '<div class="ppid-modal-header">' +
            '<div><h3 id="siapkerjaTitle">Login SIAPkerja — PPID Kemnaker</h3><p id="siapkerjaTargetLabel">Tujuan: Form Permohonan Informasi Publik</p></div>' +
            '<button type="button" class="ppid-modal-close" data-close-modal aria-label="Tutup">✕</button>' +
          '</div>' +
          '<div class="ppid-modal-body ppid-modal-body--flush">' +
            '<div class="ppid-sk-modal-body" id="skStateUnlinked">' +
              '<div class="ppid-sk-emblem-circle" aria-hidden="true"><svg width="38" height="38" viewBox="0 0 100 100"><use href="#official-kemnaker-mark"></use></svg></div>' +
              '<div><strong style="font-size:17px; display:block;">Masuk dengan Akun SIAPkerja</strong><p class="ppid-caption" style="margin-top:4px; color:var(--ppid-text-body);">Akses layanan permohonan dan keberatan informasi publik secara terpadu.</p></div>' +
              '<div class="ppid-sk-guide-card">' +
                '<div class="ppid-sk-guide-card__title"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>Panduan Singkat Login</div>' +
                '<div class="ppid-sk-guide-steps">' +
                  '<div class="ppid-sk-guide-step"><span class="ppid-sk-step-num">1</span><span>Klik tombol <strong>Login SIAPkerja</strong> di bawah untuk membuka halaman masuk resmi SIAPkerja.</span></div>' +
                  '<div class="ppid-sk-guide-step"><span class="ppid-sk-step-num">2</span><span>Setelah berhasil masuk ke akun Anda, silakan <strong>tutup (close) tab/jendela login</strong> tersebut.</span></div>' +
                  '<div class="ppid-sk-guide-step"><span class="ppid-sk-step-num">3</span><span>Klik <strong>Lanjut ke Dashboard</strong> pada popup ini untuk langsung membuka Dashboard PPID Kemnaker.</span></div>' +
                '</div>' +
              '</div>' +
              '<div class="ppid-sk-btn-row">' +
                '<button type="button" class="ppid-btn ppid-btn--primary" id="skOpenPopupBtn">Login SIAPkerja ↗</button>' +
                '<button type="button" class="ppid-btn ppid-btn--outline" id="skGoDashboardBtn">Lanjut ke Dashboard →</button>' +
              '</div>' +
            '</div>' +

            '<div class="ppid-sk-modal-body" id="skStateLinked" style="display:none;">' +
              '<div class="ppid-sk-emblem-circle" aria-hidden="true"><svg width="38" height="38" viewBox="0 0 100 100"><use href="#official-kemnaker-mark"></use></svg></div>' +
              '<span class="ppid-sk-linked-badge"><span class="ppid-sk-linked-dot" aria-hidden="true"></span>Akun SIAPkerja Tertaut</span>' +
              '<div class="ppid-sk-welcome-box">' +
                '<div class="ppid-sk-welcome-box__greeting">Selamat datang kembali, <span class="ppid-sk-welcome-box__name" id="skWelcomeAccountName">Rekanaker</span></div>' +
                '<p class="ppid-sk-welcome-box__desc">Akun SIAPkerja Anda masih tertaut di perangkat ini. Silakan klik tombol di bawah untuk langsung masuk ke <strong>Dashboard PPID Kemnaker</strong> tanpa perlu login ulang.</p>' +
              '</div>' +
              '<div class="ppid-sk-btn-row"><button type="button" class="ppid-btn ppid-btn--primary" id="skLinkedDashboardBtn" style="width:100%;">Masuk ke Dashboard PPID →</button></div>' +
            '</div>' +

            '<div class="ppid-siapkerja-footer-bar" id="skFooterLinked" style="display:none;">' +
              '<span class="ppid-caption">Bukan akun Anda atau sesi sudah keluar?</span>' +
              '<button type="button" id="skSwitchAccountBtn" class="ppid-btn ppid-btn--outline ppid-btn--sm">Ganti Akun / Login Ulang</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="ppid-modal-backdrop" id="modalAllServices" role="dialog" aria-modal="true" aria-labelledby="allServicesTitle">' +
        '<div class="ppid-modal-dialog ppid-modal-dialog--services">' +
          '<div class="ppid-modal-header">' +
            '<div><h3 id="allServicesTitle">Semua Layanan Kemnaker RI</h3><p>17 layanan digital terintegrasi Kementerian Ketenagakerjaan Republik Indonesia</p></div>' +
            '<button type="button" class="ppid-modal-close" data-close-modal aria-label="Tutup daftar layanan">✕</button>' +
          '</div>' +
          '<div class="ppid-modal-body">' +
            '<div class="ppid-services-modal-search">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>' +
              '<input type="search" id="allServicesSearch" class="ppid-form-control" placeholder="Cari layanan (mis. WLKP, Teman K3, TKA, Wagepedia, SKKNI)…" autocomplete="off" aria-label="Cari layanan Kemnaker" />' +
            '</div>' +
            '<div class="ppid-all-services-grid" id="allServicesGrid"></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="ppid-modal-backdrop" id="modalStatus" role="dialog" aria-modal="true" aria-labelledby="statusModalTitle">' +
        '<div class="ppid-modal-dialog">' +
          '<div class="ppid-modal-header">' +
            '<div><h3 id="statusModalTitle">Periksa Status Permohonan Informasi</h3><p>Pantau progres penyelesaian permohonan secara transparan</p></div>' +
            '<button type="button" class="ppid-modal-close" data-close-modal aria-label="Tutup">✕</button>' +
          '</div>' +
          '<div class="ppid-modal-body">' +
            '<form id="statusCheckForm" novalidate>' +
              '<div class="ppid-form-group"><label class="ppid-form-label" for="statusEmail">Alamat Email Pemohon</label><input type="email" id="statusEmail" class="ppid-form-control" placeholder="email@anda.com" required /></div>' +
              '<div class="ppid-form-group"><label class="ppid-form-label" for="statusCode">Kode Registrasi Permohonan / Keberatan</label><input type="text" id="statusCode" class="ppid-form-control" placeholder="Contoh: PPID-2026-0110" required /></div>' +
              '<div class="ppid-alert-box" id="statusAlert" role="status"></div>' +
              '<div style="display:flex; gap:10px; margin-top: 18px; flex-wrap:wrap;">' +
                '<button type="submit" class="ppid-btn ppid-btn--primary" style="flex:1;">Periksa Status</button>' +
                '<a href="' + escapeHtml(dashUrl) + '" data-ext-link data-ext-theme="dashboard" data-ext-badge="PORTAL PPID KEMNAKER" data-ext-title="Dashboard PPID Kemnaker" data-ext-sub="Menuju portal resmi PPID Kemnaker RI…" class="ppid-btn ppid-btn--outline">Portal PPID ↗</a>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="ppid-modal-backdrop" id="modalSurvey" role="dialog" aria-modal="true" aria-labelledby="surveyModalTitle">' +
        '<div class="ppid-modal-dialog ppid-modal-dialog--wide">' +
          '<div class="ppid-modal-header">' +
            '<div><h3 id="surveyModalTitle">Survei Kepuasan Masyarakat (SKM)</h3><p>Penilaian kualitas pelayanan informasi publik PPID Kemnaker RI</p></div>' +
            '<button type="button" class="ppid-modal-close" data-close-modal aria-label="Tutup">✕</button>' +
          '</div>' +
          '<div class="ppid-modal-body">' +
            '<div class="ppid-tab-bar" role="tablist">' +
              '<button type="button" class="ppid-tab-btn is-active" data-skm-tab="identitas" role="tab">1. Form Identitas</button>' +
              '<button type="button" class="ppid-tab-btn" data-skm-tab="kuesioner" role="tab">2. Kuesioner (<span id="skmProgressCount">0</span>/5)</button>' +
              '<button type="button" class="ppid-tab-btn" data-skm-tab="ikm" role="tab">3. Indeks IKM</button>' +
            '</div>' +
            '<form id="skmForm" novalidate>' +
              '<div class="ppid-tab-pane is-active" data-skm-pane="identitas">' +
                '<div class="ppid-form-group"><label class="ppid-form-label" for="skmNama">Nama Lengkap</label><input type="text" id="skmNama" class="ppid-form-control" placeholder="Masukkan nama lengkap Anda" required /></div>' +
                '<div style="display:grid; grid-template-columns: repeat(2, 1fr); gap:14px;">' +
                  '<div class="ppid-form-group"><label class="ppid-form-label" for="skmGender">Jenis Kelamin</label><select id="skmGender" class="ppid-form-control" required><option value="">Pilih</option><option value="Laki-laki">Laki-laki</option><option value="Perempuan">Perempuan</option></select></div>' +
                  '<div class="ppid-form-group"><label class="ppid-form-label" for="skmEmail">Email</label><input type="email" id="skmEmail" class="ppid-form-control" placeholder="nama@email.com" required /></div>' +
                  '<div class="ppid-form-group"><label class="ppid-form-label" for="skmPendidikan">Pendidikan Terakhir</label><select id="skmPendidikan" class="ppid-form-control" required><option value="">Pilih</option><option>SMA / SMK / Sederajat</option><option>Diploma (D1–D4)</option><option>Sarjana (S1)</option><option>Magister (S2)</option><option>Doktor (S3)</option></select></div>' +
                  '<div class="ppid-form-group"><label class="ppid-form-label" for="skmPekerjaan">Pekerjaan</label><select id="skmPekerjaan" class="ppid-form-control" required><option value="">Pilih</option><option>Pelajar / Mahasiswa</option><option>Pegawai Swasta</option><option>ASN / TNI / Polri</option><option>Wiraswasta</option><option>Peneliti / Akademisi</option><option>Lainnya</option></select></div>' +
                '</div>' +
                '<div style="text-align:right; margin-top: 8px;"><button type="button" class="ppid-btn ppid-btn--primary" id="skmNextToQ">Lanjut ke Kuesioner →</button></div>' +
              '</div>' +

              '<div class="ppid-tab-pane" data-skm-pane="kuesioner">' +
                '<div class="ppid-q-card"><div class="ppid-q-card__title">1. Bagaimana menurut Saudara tentang kelengkapan persyaratan yang harus dipenuhi dalam permohonan informasi publik di PPID KEMNAKER?</div><div class="ppid-radio-grid"><label class="ppid-radio-opt"><input type="radio" name="q1" value="Sangat Baik" /> Sangat Baik</label><label class="ppid-radio-opt"><input type="radio" name="q1" value="Baik" /> Baik</label><label class="ppid-radio-opt"><input type="radio" name="q1" value="Cukup Baik" /> Cukup Baik</label><label class="ppid-radio-opt"><input type="radio" name="q1" value="Tidak Baik" /> Tidak Baik</label></div></div>' +
                '<div class="ppid-q-card"><div class="ppid-q-card__title">2. Bagaimana menurut Saudara tentang prosedur/tata cara/alur mekanisme pelayanan Informasi Publik di PPID KEMNAKER?</div><div class="ppid-radio-grid"><label class="ppid-radio-opt"><input type="radio" name="q2" value="Sangat Baik" /> Sangat Baik</label><label class="ppid-radio-opt"><input type="radio" name="q2" value="Baik" /> Baik</label><label class="ppid-radio-opt"><input type="radio" name="q2" value="Cukup Baik" /> Cukup Baik</label><label class="ppid-radio-opt"><input type="radio" name="q2" value="Tidak Baik" /> Tidak Baik</label></div></div>' +
                '<div class="ppid-q-card"><div class="ppid-q-card__title">3. Bagaimana pendapat Saudara mengenai ketepatan waktu PPID KEMNAKER dalam memberikan pelayanan informasi publik?</div><div class="ppid-radio-grid"><label class="ppid-radio-opt"><input type="radio" name="q3" value="Sangat Baik" /> Sangat Baik</label><label class="ppid-radio-opt"><input type="radio" name="q3" value="Baik" /> Baik</label><label class="ppid-radio-opt"><input type="radio" name="q3" value="Cukup Baik" /> Cukup Baik</label><label class="ppid-radio-opt"><input type="radio" name="q3" value="Tidak Baik" /> Tidak Baik</label></div></div>' +
                '<div class="ppid-q-card"><div class="ppid-q-card__title">4. Bagaimana pendapat Saudara tentang pengetahuan dan penguasaan materi petugas data dan informasi publik PPID KEMNAKER dalam memberikan pelayanan informasi publik?</div><div class="ppid-radio-grid"><label class="ppid-radio-opt"><input type="radio" name="q4" value="Sangat Baik" /> Sangat Baik</label><label class="ppid-radio-opt"><input type="radio" name="q4" value="Baik" /> Baik</label><label class="ppid-radio-opt"><input type="radio" name="q4" value="Cukup Baik" /> Cukup Baik</label><label class="ppid-radio-opt"><input type="radio" name="q4" value="Tidak Baik" /> Tidak Baik</label></div></div>' +
                '<div class="ppid-q-card"><div class="ppid-q-card__title">5. Bagaimana pendapat Saudara tentang tanggung jawab petugas data dan informasi publik PPID KEMNAKER dalam memberikan pelayanan informasi publik?</div><div class="ppid-radio-grid"><label class="ppid-radio-opt"><input type="radio" name="q5" value="Sangat Baik" /> Sangat Baik</label><label class="ppid-radio-opt"><input type="radio" name="q5" value="Baik" /> Baik</label><label class="ppid-radio-opt"><input type="radio" name="q5" value="Cukup Baik" /> Cukup Baik</label><label class="ppid-radio-opt"><input type="radio" name="q5" value="Tidak Baik" /> Tidak Baik</label></div></div>' +
                '<div class="ppid-alert-box" id="skmAlert" role="status"></div>' +
                '<div style="display:flex; justify-content:space-between; gap:12px; margin-top: 16px;"><button type="button" class="ppid-btn ppid-btn--outline" data-skm-tab="identitas">← Kembali</button><button type="submit" class="ppid-btn ppid-btn--primary">Kirim Survei Kepuasan</button></div>' +
              '</div>' +

              '<div class="ppid-tab-pane" data-skm-pane="ikm">' +
                '<div style="background:var(--ppid-surface-tint); border:1px solid var(--ppid-border-color); border-radius:16px; padding:22px; text-align:center;"><span class="ppid-chip ppid-chip--teal">MUTU PELAYANAN: A (SANGAT BAIK)</span><div style="font-size:44px; font-weight:800; color: var(--ppid-brand-title); margin-top:10px;">91,40</div><p class="ppid-caption" style="color: var(--ppid-text-body); margin-top:4px;">Indeks Kepuasan Masyarakat (IKM) PPID Kementerian Ketenagakerjaan RI</p></div>' +
                '<div style="margin-top:16px; text-align:center;"><a href="https://ppid.kemnaker.go.id/laporan-survey" data-ext-link data-ext-theme="portal" data-ext-badge="LAPORAN SKM" data-ext-title="Laporan Resmi Survei SKM" data-ext-sub="Menuju halaman laporan resmi Survei Kepuasan Masyarakat…" class="ppid-btn ppid-btn--outline">Lihat Laporan Resmi Survei SKM ↗</a></div>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ===========================================================================
     5. INISIALISASI LAYOUT & SELURUH INTERAKSI GLOBAL
     =========================================================================== */
  let layoutMounted = false;

  function mountGlobalLayout() {
    if (layoutMounted) return;
    layoutMounted = true;

    const svgMarkup = getCachedSplashSvg();
    const disableSplash = document.body.getAttribute('data-splash') === 'off';

    // 5A. Sisipkan Skip-Link, Scroll Progress, Emblem Defs, & Splash Screens di awal <body>
    if (!document.getElementById('official-kemnaker-mark')) {
      const topShell = document.createElement('div');
      topShell.innerHTML =
        '<a href="#mainContent" class="ppid-scope ppid-skip-link">Langsung ke konten utama</a>' +
        '<div class="ppid-scroll-progress" id="scrollProgress" aria-hidden="true"></div>' +
        OFFICIAL_SVG_DEFS +
        (disableSplash
          ? ''
          : '<div class="ppid-scope ppid-splash" id="ppidSplash" role="status" aria-live="polite" aria-label="Memuat Portal PPID Kemnaker RI">' +
              '<div class="ppid-splash-stage" id="splashLogoMount" aria-hidden="true"></div>' +
              '<div class="ppid-splash-brand">' +
                '<div class="ppid-splash-brand__title">PPID KEMNAKER RI</div>' +
                '<div class="ppid-splash-brand__sub">Kementerian Ketenagakerjaan Republik Indonesia</div>' +
              '</div>' +
              '<div class="ppid-splash-bar" aria-hidden="true"><div class="ppid-splash-bar__fill"></div></div>' +
            '</div>') +
        '<div class="ppid-scope ppid-splash ppid-splash--external is-hidden" id="externalSplash" data-ext-theme="dashboard" role="status" aria-live="polite" aria-hidden="true">' +
          '<div class="ppid-splash-stage" id="externalSplashLogoMount" aria-hidden="true"></div>' +
          '<div class="ppid-splash-brand">' +
            '<span class="ppid-splash-brand__badge" id="externalSplashBadge">PORTAL RESMI KEMNAKER</span>' +
            '<div class="ppid-splash-brand__title" id="externalSplashTitle">Menuju Kanal Resmi</div>' +
            '<div class="ppid-splash-brand__sub" id="externalSplashSub">Menghubungkan Anda ke halaman tujuan…</div>' +
          '</div>' +
          '<div class="ppid-splash-bar" aria-hidden="true"><div class="ppid-splash-bar__fill"></div></div>' +
        '</div>';

      while (topShell.lastChild) {
        document.body.insertBefore(topShell.lastChild, document.body.firstChild);
      }
    }

    // 5B. Jalankan Splash Screen Pembuka
    const splashEl = document.getElementById('ppidSplash');
    const mountEl = document.getElementById('splashLogoMount');
    if (splashEl && mountEl) {
      document.body.classList.add('ppid-is-splashing');
      mountEl.innerHTML = svgMarkup;

      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          splashEl.classList.add('is-assembled');
        });
      });

      let dismissed = false;
      let minTimeReached = false;
      let pageLoaded = document.readyState === 'complete';

      function hideSplash() {
        if (dismissed) return;
        dismissed = true;
        splashEl.classList.add('is-hidden');
        document.body.classList.remove('ppid-is-splashing');
        window.setTimeout(function () {
          if (splashEl && splashEl.parentNode) splashEl.parentNode.removeChild(splashEl);
        }, 460);
      }

      function tryDismiss() {
        if (minTimeReached && pageLoaded) hideSplash();
      }

      window.setTimeout(function () { minTimeReached = true; tryDismiss(); }, PPID_CONFIG.splashMinDurationMs);
      window.addEventListener('load', function () { pageLoaded = true; tryDismiss(); });
      window.setTimeout(hideSplash, PPID_CONFIG.splashMaxDurationMs);
    }

    // 5C. Pasang Header (ke #ppid-header jika ada, atau sebelum <main>)
    if (!document.getElementById('mainNavbar')) {
      const headerHost = document.getElementById('ppid-header');
      if (headerHost) {
        headerHost.classList.add('ppid-scope');
        headerHost.innerHTML = buildHeaderMarkup();
      } else {
        const wrapper = document.createElement('div');
        wrapper.id = 'ppid-header';
        wrapper.className = 'ppid-scope';
        wrapper.innerHTML = buildHeaderMarkup();
        const mainEl = document.querySelector('main');
        if (mainEl && mainEl.parentNode) {
          mainEl.parentNode.insertBefore(wrapper, mainEl);
        } else {
          document.body.insertBefore(wrapper, document.body.firstChild);
        }
      }
    }

    // Tandai menu aktif sesuai atribut data-active-nav pada <body> (contoh: data-active-nav="profil")
    const activeNavKey = (document.body.getAttribute('data-active-nav') || '').trim().toLowerCase();
    if (activeNavKey) {
      const activeItem = document.querySelector('.ppid-nav-item[data-nav-key="' + activeNavKey + '"]');
      if (activeItem) activeItem.classList.add('is-active');
    }

    // 5D. Pasang Footer (ke #ppid-footer jika ada, atau di akhir <body>)
    if (!document.querySelector('footer.ppid-footer')) {
      const footerHost = document.getElementById('ppid-footer');
      if (footerHost) {
        footerHost.classList.add('ppid-scope');
        footerHost.innerHTML = buildFooterMarkup();
      } else {
        const wrapper = document.createElement('div');
        wrapper.id = 'ppid-footer';
        wrapper.className = 'ppid-scope';
        wrapper.innerHTML = buildFooterMarkup();
        document.body.appendChild(wrapper);
      }
    }

    // 5E. Pasang Floating Docks & Modal Global
    if (!document.getElementById('modalSiapkerja')) {
      const uiWrap = document.createElement('div');
      uiWrap.id = 'ppid-global-ui';
      uiWrap.className = 'ppid-scope';
      uiWrap.innerHTML = buildFloatingAndModalsMarkup();
      document.body.appendChild(uiWrap);
    }

    bindGlobalInteractions();
  }

  /* ===========================================================================
     6. EVENT HANDLERS GLOBAL
     =========================================================================== */
  function bindGlobalInteractions() {
    // --- A. Slider Mode Terang / Gelap ---
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeLabelText = document.getElementById('themeLabelText');

    function applyTheme(theme, persist) {
      const nextTheme = theme === 'dark' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', nextTheme);
      if (themeToggleBtn) themeToggleBtn.setAttribute('aria-checked', nextTheme === 'dark' ? 'true' : 'false');
      if (themeLabelText) themeLabelText.textContent = nextTheme === 'dark' ? 'Gelap' : 'Terang';
      if (persist) {
        try { localStorage.setItem(THEME_STORAGE_KEY, nextTheme); } catch (err) {}
      }
    }

    applyTheme(document.documentElement.getAttribute('data-theme') || 'light', false);
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
      });
    }

    // --- B. Scroll Progress, Sticky Navbar & Animasi Reveal ---
    document.documentElement.classList.add('ppid-anim-ready');
    const scrollProgressEl = document.getElementById('scrollProgress');
    const mainNavbarEl = document.getElementById('mainNavbar');

    function handleScrollUI() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      if (scrollProgressEl) scrollProgressEl.style.width = pct + '%';
      if (mainNavbarEl) mainNavbarEl.classList.toggle('is-scrolled', scrollTop > 12);
    }

    window.addEventListener('scroll', handleScrollUI, { passive: true });
    handleScrollUI();

    const revealEls = document.querySelectorAll('.ppid-reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    // --- C. Navbar Desktop Dropdown & Mobile Drawer ---
    const navItems = document.querySelectorAll('.ppid-nav-item');

    function closeAllDropdowns() {
      navItems.forEach(function (item) {
        item.classList.remove('is-open');
        const trigger = item.querySelector('.ppid-nav-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    }

    navItems.forEach(function (item) {
      const trigger = item.querySelector('.ppid-nav-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        const willOpen = !item.classList.contains('is-open');
        closeAllDropdowns();
        if (willOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });

    document.addEventListener('click', closeAllDropdowns);

    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');

    function toggleMobileDrawer(open) {
      if (!mobileDrawer) return;
      mobileDrawer.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', function () {
        toggleMobileDrawer(!mobileDrawer.classList.contains('is-open'));
      });
    }

    document.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', function () { toggleMobileDrawer(false); });
    });

    const mobileAccordion = document.getElementById('mobileAccordion');
    if (mobileAccordion) {
      mobileAccordion.addEventListener('click', function (e) {
        const trigger = e.target.closest('.ppid-mobile-acc-trigger');
        if (!trigger) return;
        const item = trigger.closest('.ppid-mobile-acc-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');

        mobileAccordion.querySelectorAll('.ppid-mobile-acc-item.is-open').forEach(function (openItem) {
          openItem.classList.remove('is-open');
          const openBtn = openItem.querySelector('.ppid-mobile-acc-trigger');
          if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
        });

        if (willOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    }

    // --- D. Transisi Splash Screen untuk Kanal Eksternal ---
    const extSplashEl = document.getElementById('externalSplash');
    const extSplashMount = document.getElementById('externalSplashLogoMount');
    const extSplashBadge = document.getElementById('externalSplashBadge');
    const extSplashTitle = document.getElementById('externalSplashTitle');
    const extSplashSub = document.getElementById('externalSplashSub');

    let extNavTimer = null;
    let isExtTransitioning = false;

    function resetExternalSplash() {
      isExtTransitioning = false;
      if (extNavTimer) { clearTimeout(extNavTimer); extNavTimer = null; }
      if (extSplashEl) {
        extSplashEl.classList.remove('is-assembled');
        extSplashEl.classList.add('is-hidden');
        extSplashEl.setAttribute('aria-hidden', 'true');
      }
      document.body.classList.remove('ppid-is-splashing');
    }

    function playExternalSplash(opts) {
      const targetUrl = opts && opts.url ? opts.url : '';
      if (!targetUrl) return;

      const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!extSplashEl || !extSplashMount || prefersReduced) {
        window.location.href = targetUrl;
        return;
      }

      if (isExtTransitioning) return;
      isExtTransitioning = true;

      extSplashEl.setAttribute('data-ext-theme', (opts && opts.theme) || 'portal');
      if (extSplashBadge) extSplashBadge.textContent = (opts && opts.badge) || 'PORTAL RESMI KEMNAKER';
      if (extSplashTitle) extSplashTitle.textContent = (opts && opts.title) || 'Menuju Kanal Resmi';
      if (extSplashSub) extSplashSub.textContent = (opts && opts.sub) || 'Menghubungkan Anda ke halaman tujuan…';

      extSplashMount.innerHTML = window.__PPID_SPLASH_SVG__ || DEFAULT_SPLASH_SVG;
      extSplashEl.classList.remove('is-assembled', 'is-hidden');
      extSplashEl.setAttribute('aria-hidden', 'false');
      document.body.classList.add('ppid-is-splashing');

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          extSplashEl.classList.add('is-assembled');
        });
      });

      extNavTimer = setTimeout(function () {
        window.location.href = targetUrl;
      }, 1050);
    }

    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[data-ext-link]');
      if (!link) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;

      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      e.preventDefault();
      toggleMobileDrawer(false);
      closeFloatingPanels();
      closeAllModals();

      playExternalSplash({
        url: href,
        theme: link.getAttribute('data-ext-theme') || 'portal',
        badge: link.getAttribute('data-ext-badge') || 'PORTAL RESMI KEMNAKER',
        title: link.getAttribute('data-ext-title') || 'Menuju Kanal Tujuan',
        sub: link.getAttribute('data-ext-sub') || 'Menghubungkan Anda ke halaman tujuan…'
      });
    });

    window.addEventListener('pageshow', resetExternalSplash);

    // --- E. Popover Bantuan & Drawer Aksesibilitas Disabilitas ---
    const helpToggleBtn = document.getElementById('helpToggleBtn');
    const helpPopover = document.getElementById('helpPopover');
    const helpCloseBtn = document.getElementById('helpCloseBtn');
    const a11yToggleBtn = document.getElementById('a11yToggleBtn');
    const a11yDrawer = document.getElementById('a11yDrawer');
    const a11yCloseBtn = document.getElementById('a11yCloseBtn');

    function closeFloatingPanels() {
      if (helpPopover) helpPopover.classList.remove('is-open');
      if (helpToggleBtn) helpToggleBtn.setAttribute('aria-expanded', 'false');
      if (a11yDrawer) a11yDrawer.classList.remove('is-open');
      if (a11yToggleBtn) a11yToggleBtn.setAttribute('aria-expanded', 'false');
    }

    if (helpToggleBtn && helpPopover) {
      helpToggleBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const willOpen = !helpPopover.classList.contains('is-open');
        closeFloatingPanels();
        if (willOpen) {
          helpPopover.classList.add('is-open');
          helpToggleBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
    if (helpCloseBtn) helpCloseBtn.addEventListener('click', closeFloatingPanels);

    if (a11yToggleBtn && a11yDrawer) {
      a11yToggleBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const willOpen = !a11yDrawer.classList.contains('is-open');
        closeFloatingPanels();
        if (willOpen) {
          a11yDrawer.classList.add('is-open');
          a11yToggleBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
    if (a11yCloseBtn) a11yCloseBtn.addEventListener('click', closeFloatingPanels);

    document.addEventListener('click', function (e) {
      if (helpPopover && helpPopover.classList.contains('is-open') && !helpPopover.contains(e.target) && !helpToggleBtn.contains(e.target)) {
        closeFloatingPanels();
      }
      if (a11yDrawer && a11yDrawer.classList.contains('is-open') && !a11yDrawer.contains(e.target) && !a11yToggleBtn.contains(e.target)) {
        closeFloatingPanels();
      }
    });

    const A11Y_STORAGE_KEY = 'ppid_kemnaker_a11y_v1';
    const ttsStatusPill = document.getElementById('ttsStatusPill');
    const ttsStatusLabel = document.getElementById('ttsStatusLabel');
    const ttsQuickStopBtn = document.getElementById('ttsQuickStopBtn');
    const a11yTtsHint = document.getElementById('a11yTtsHint');

    const a11yState = { fontScale: 1, contrast: false, grayscale: false, dyslexia: false, links: false, tts: false };

    try {
      const savedA11y = JSON.parse(localStorage.getItem(A11Y_STORAGE_KEY) || 'null');
      if (savedA11y && typeof savedA11y === 'object') {
        if (typeof savedA11y.fontScale === 'number' && savedA11y.fontScale >= 1 && savedA11y.fontScale <= 1.2) {
          a11yState.fontScale = savedA11y.fontScale;
        }
        ['contrast', 'grayscale', 'dyslexia', 'links', 'tts'].forEach(function (k) {
          if (typeof savedA11y[k] === 'boolean') a11yState[k] = savedA11y[k];
        });
      }
    } catch (err) {}

    function saveA11yState() {
      try {
        localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(a11yState));
      } catch (err) {}
    }

    /* -------------------------------------------------------------------------
       Mesin Pembaca Suara Interaktif (Sorot Kursor, Klik, Blok, Tab & Gulir HP)
       Kompatibel untuk halaman baru (.ppid-*) maupun halaman Bootstrap/Laravel
       ------------------------------------------------------------------------- */
    let cachedIndoVoice = null;
    let currentHighlightedEl = null;
    let hoverSpeakTimer = null;
    let scrollSpeakTimer = null;
    let lastHoveredTarget = null;
    let lastScrollTarget = null;
    let lastSpokenText = '';
    let lastSpokenAt = 0;

    const READABLE_TARGET_SELECTOR = [
      '.ppid-other-service-card',
      '.ppid-content-card',
      '.ppid-footer-app-promo',
      '.ppid-mobile-help-card',
      '.ppid-help-popover__item',
      '.ppid-q-card',
      '.ppid-nav-trigger',
      '.ppid-nav-dropdown a',
      '.ppid-nav-dropdown button',
      '.ppid-btn',
      '.card',
      '.accordion-item',
      '.list-group-item',
      'h1', 'h2', 'h3', 'h4', 'p', 'blockquote', 'label', 'a', 'button', 'li', 'th', 'td'
    ].join(', ');

    const MOBILE_SCROLL_BLOCK_SELECTOR = [
      '.ppid-page-hero',
      '.ppid-section-head',
      '.ppid-content-card',
      '.ppid-other-service-card',
      '.ppid-footer-app-promo',
      '.ppid-footer-grid > div',
      'main .card',
      'main .accordion-item',
      'main article',
      'main section > .container > h1',
      'main section > .container > h2',
      'main section > .container > p',
      'main h1', 'main h2', 'main h3', 'main p'
    ].join(', ');

    function isMobileOrTouchMode() {
      return Boolean(
        window.matchMedia &&
        window.matchMedia('(max-width: 1024px), (hover: none), (pointer: coarse)').matches
      );
    }

    function pickIndonesianVoice() {
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      if (!voices.length) return cachedIndoVoice;

      const idVoices = voices.filter(function (v) {
        return v && v.lang && /^id([-_]|$)/i.test(v.lang);
      });
      if (idVoices.length) {
        cachedIndoVoice =
          idVoices.find(function (v) { return /google|gadis|ardi|natural|neural/i.test(v.name || ''); }) ||
          idVoices[0];
        return cachedIndoVoice;
      }
      return null;
    }

    if ('speechSynthesis' in window) {
      pickIndonesianVoice();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', pickIndonesianVoice);
      } else {
        window.speechSynthesis.onvoiceschanged = pickIndonesianVoice;
      }
    }

    function clearTtsHighlight() {
      if (currentHighlightedEl) {
        currentHighlightedEl.classList.remove('ppid-a11y-tts-reading');
        currentHighlightedEl = null;
      }
    }

    function setTtsHighlight(el) {
      clearTtsHighlight();
      if (el && el.nodeType === 1 && el !== document.body && el !== document.documentElement) {
        currentHighlightedEl = el;
        currentHighlightedEl.classList.add('ppid-a11y-tts-reading');
      }
    }

    function cleanSpeechText(raw) {
      return String(raw || '')
        .replace(/[↗→←↓↑‹›▸▹✕✓◷🔍☎•|]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 380);
    }

    function getReadableText(el) {
      if (!el || el.nodeType !== 1) return '';
      if (el.getAttribute('aria-hidden') === 'true') return '';

      const ariaLabel = el.getAttribute('aria-label');
      if (ariaLabel && !el.matches('.ppid-page-hero, .ppid-content-card, .ppid-section-head, .ppid-footer-app-promo, .card')) {
        return cleanSpeechText(ariaLabel);
      }

      if (el.tagName === 'IMG') {
        return cleanSpeechText(el.getAttribute('alt') || '');
      }

      if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
        const placeholder = el.getAttribute('placeholder') || '';
        const id = el.id;
        const labelEl = id ? document.querySelector('label[for="' + id + '"]') : null;
        const labelText = labelEl ? labelEl.textContent : '';
        const valText = el.tagName === 'SELECT' && el.selectedIndex >= 0
          ? (el.options[el.selectedIndex] ? el.options[el.selectedIndex].text : '')
          : (el.value || '');
        return cleanSpeechText([labelText, placeholder, valText].filter(Boolean).join('. '));
      }

      const rawText = (el.innerText || el.textContent || '').trim();
      return cleanSpeechText(rawText);
    }

    function findReadableTarget(node) {
      if (!node || node.nodeType !== 1) return null;
      if (node.closest('#ttsStatusPill, .ppid-splash, .gpr-widget-hidden')) return null;

      const target = node.closest(READABLE_TARGET_SELECTOR);
      if (!target) return null;
      if (target.closest('[aria-hidden="true"]')) return null;
      return target;
    }

    function stopSpeech(clearTimers) {
      if (clearTimers) {
        if (hoverSpeakTimer) { clearTimeout(hoverSpeakTimer); hoverSpeakTimer = null; }
        if (scrollSpeakTimer) { clearTimeout(scrollSpeakTimer); scrollSpeakTimer = null; }
      }
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (err) {}
      }
      clearTtsHighlight();
      if (ttsStatusLabel) {
        ttsStatusLabel.textContent = a11yState.tts ? 'Pembaca Suara Aktif' : 'Pembaca Suara';
      }
    }

    function speakText(text, sourceEl, force) {
      if (!a11yState.tts || !('speechSynthesis' in window)) return;
      const cleaned = cleanSpeechText(text);
      if (!cleaned || cleaned.length < 2) return;

      const now = Date.now();
      if (!force && cleaned === lastSpokenText && now - lastSpokenAt < 1800) return;

      lastSpokenText = cleaned;
      lastSpokenAt = now;

      try {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(cleaned);
        const voice = pickIndonesianVoice();
        msg.lang = (voice && voice.lang) ? voice.lang : 'id-ID';
        if (voice) msg.voice = voice;
        msg.rate = 1.02;
        msg.pitch = 1;

        msg.onstart = function () {
          if (sourceEl) setTtsHighlight(sourceEl);
          if (ttsStatusLabel) {
            ttsStatusLabel.textContent = 'Membaca: ' + (cleaned.length > 26 ? cleaned.slice(0, 26) + '…' : cleaned);
          }
        };

        msg.onend = function () {
          clearTtsHighlight();
          if (ttsStatusLabel && a11yState.tts) {
            ttsStatusLabel.textContent = 'Pembaca Suara Aktif';
          }
        };

        msg.onerror = function () {
          clearTtsHighlight();
          if (ttsStatusLabel && a11yState.tts) {
            ttsStatusLabel.textContent = 'Pembaca Suara Aktif';
          }
        };

        window.speechSynthesis.speak(msg);
      } catch (err) {}
    }

    function isElementVisibleInViewport(el) {
      if (!el) return false;
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return false;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return rect.bottom > 80 && rect.top < vh - 80;
    }

    function speakMostVisibleMobileBlock(force) {
      if (!a11yState.tts || !isMobileOrTouchMode()) return;

      const openModalEl = document.querySelector('.ppid-modal-backdrop.is-open .ppid-modal-dialog');
      const openDrawerEl = document.querySelector('#mobileDrawer.is-open .ppid-mobile-drawer__panel');

      const candidates = openModalEl
        ? Array.from(openModalEl.querySelectorAll('.ppid-modal-header, .ppid-q-card, .ppid-sk-welcome-box, .ppid-sk-guide-card, .ppid-other-service-card, p, h3'))
        : (openDrawerEl
          ? Array.from(openDrawerEl.querySelectorAll('.ppid-mobile-acc-direct, .ppid-mobile-acc-trigger, .ppid-mobile-help-card'))
          : Array.from(document.querySelectorAll(MOBILE_SCROLL_BLOCK_SELECTOR)));

      const vh = window.innerHeight || document.documentElement.clientHeight;
      const focalY = vh * 0.38;
      let bestEl = null;
      let bestDist = Infinity;

      for (let i = 0; i < candidates.length; i++) {
        const el = candidates[i];
        if (!isElementVisibleInViewport(el)) continue;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + Math.min(rect.height, vh * 0.5) / 2;
        const dist = Math.abs(centerY - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestEl = el;
        }
      }

      if (!bestEl) return;
      if (!force && bestEl === lastScrollTarget) return;

      const txt = getReadableText(bestEl);
      if (!txt) return;

      lastScrollTarget = bestEl;
      speakText(txt, bestEl, Boolean(force));
    }

    // 1. Sorot Kursor (Desktop Hover)
    document.addEventListener('pointerover', function (e) {
      if (!a11yState.tts || e.pointerType !== 'mouse') return;
      const target = findReadableTarget(e.target);
      if (!target || target === lastHoveredTarget) return;

      lastHoveredTarget = target;
      if (hoverSpeakTimer) clearTimeout(hoverSpeakTimer);
      hoverSpeakTimer = setTimeout(function () {
        if (!a11yState.tts) return;
        const txt = getReadableText(target);
        if (txt) speakText(txt, target, false);
      }, 260);
    }, { passive: true });

    document.addEventListener('pointerout', function (e) {
      if (!a11yState.tts || e.pointerType !== 'mouse') return;
      if (lastHoveredTarget && !lastHoveredTarget.contains(e.relatedTarget)) {
        lastHoveredTarget = null;
        if (hoverSpeakTimer) { clearTimeout(hoverSpeakTimer); hoverSpeakTimer = null; }
      }
    }, { passive: true });

    // 2. Klik / Sentuh Elemen (Desktop & Mobile)
    document.addEventListener('click', function (e) {
      if (!a11yState.tts) return;
      if (e.target.closest('[data-a11y="tts"], [data-a11y="reset"], #ttsQuickStopBtn')) return;

      const selected = window.getSelection ? String(window.getSelection()).trim() : '';
      if (selected.length >= 2) {
        speakText(selected, null, true);
        return;
      }

      const target = findReadableTarget(e.target);
      if (!target) return;

      if (hoverSpeakTimer) { clearTimeout(hoverSpeakTimer); hoverSpeakTimer = null; }
      const txt = getReadableText(target);
      if (txt) speakText(txt, target, true);
    }, true);

    // 3. Blok Teks (Mouse Selection)
    document.addEventListener('mouseup', function () {
      if (!a11yState.tts) return;
      const selected = window.getSelection ? String(window.getSelection()).trim() : '';
      if (selected.length >= 3) {
        speakText(selected, null, true);
      }
    });

    // 4. Navigasi Keyboard (Tab / Focus)
    document.addEventListener('focusin', function (e) {
      if (!a11yState.tts) return;
      const target = findReadableTarget(e.target);
      if (!target) return;
      const txt = getReadableText(target);
      if (txt) speakText(txt, target, false);
    });

    // 5. Gulir Otomatis saat Mode Mobile / Layar Sentuh
    window.addEventListener('scroll', function () {
      if (!a11yState.tts || !isMobileOrTouchMode()) return;
      if (scrollSpeakTimer) clearTimeout(scrollSpeakTimer);
      scrollSpeakTimer = setTimeout(function () {
        speakMostVisibleMobileBlock(false);
      }, 480);
    }, { passive: true });

    // Hentikan suara cepat saat Escape ditekan
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && a11yState.tts) {
        stopSpeech(true);
      }
    });

    function applyA11y() {
      const html = document.documentElement;
      html.style.setProperty('--ppid-font-scale', String(a11yState.fontScale));
      html.classList.toggle('ppid-font-scaled', a11yState.fontScale > 1);
      html.classList.toggle('ppid-a11y-contrast', a11yState.contrast);
      html.classList.toggle('ppid-a11y-grayscale', a11yState.grayscale);
      html.classList.toggle('ppid-a11y-dyslexia', a11yState.dyslexia);
      html.classList.toggle('ppid-a11y-links', a11yState.links);

      if (ttsStatusPill) ttsStatusPill.classList.toggle('is-active', a11yState.tts);
      if (a11yTtsHint) a11yTtsHint.classList.toggle('is-show', a11yState.tts);

      document.querySelectorAll('[data-a11y]').forEach(function (btn) {
        const k = btn.getAttribute('data-a11y');
        if (k === 'fontUp') btn.classList.toggle('is-active', a11yState.fontScale > 1);
        else if (k !== 'reset') btn.classList.toggle('is-active', Boolean(a11yState[k]));
      });

      saveA11yState();
    }

    if (ttsQuickStopBtn) {
      ttsQuickStopBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        a11yState.tts = false;
        lastHoveredTarget = null;
        lastScrollTarget = null;
        stopSpeech(true);
        applyA11y();
      });
    }

    document.querySelectorAll('[data-a11y]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const action = btn.getAttribute('data-a11y');
        if (action === 'fontUp') {
          a11yState.fontScale = a11yState.fontScale >= 1.2 ? 1 : Number((a11yState.fontScale + 0.1).toFixed(1));
        } else if (action === 'tts') {
          a11yState.tts = !a11yState.tts;
          lastHoveredTarget = null;
          lastScrollTarget = null;
          if (a11yState.tts) {
            applyA11y();
            const introMsg = isMobileOrTouchMode()
              ? 'Mode pembaca suara aktif. Sentuh teks atau gulir halaman untuk mendengarkan informasi secara otomatis.'
              : 'Mode pembaca suara aktif. Arahkan kursor, klik teks, atau tekan tombol Tab untuk mendengarkan informasi.';
            speakText(introMsg, null, true);
            return;
          } else {
            stopSpeech(true);
          }
        } else if (action === 'reset') {
          a11yState.fontScale = 1;
          a11yState.contrast = false;
          a11yState.grayscale = false;
          a11yState.dyslexia = false;
          a11yState.links = false;
          a11yState.tts = false;
          lastHoveredTarget = null;
          lastScrollTarget = null;
          stopSpeech(true);
        } else if (action in a11yState) {
          a11yState[action] = !a11yState[action];
        }
        applyA11y();
      });
    });

    // Terapkan preferensi disabilitas yang tersimpan saat halaman dibuka
    applyA11y();

    // --- F. Sistem Modal Global (Semua Layanan, Status, Survei SKM) ---
    const allServicesGrid = document.getElementById('allServicesGrid');
    const allServicesSearch = document.getElementById('allServicesSearch');

    function renderAllServicesModal(filterText) {
      if (!allServicesGrid) return;
      const q = (filterText || '').trim().toLowerCase();
      const filtered = ALL_KEMNAKER_SERVICES.filter(function (svc) {
        if (!q) return true;
        return svc.name.toLowerCase().includes(q) || svc.desc.toLowerCase().includes(q);
      });

      if (!filtered.length) {
        allServicesGrid.innerHTML =
          '<div style="grid-column: 1 / -1; text-align:center; padding:28px 12px; color:var(--ppid-text-muted); font-size:14px;">' +
            'Layanan “<strong>' + escapeHtml(filterText) + '</strong>” tidak ditemukan.' +
          '</div>';
        return;
      }
      allServicesGrid.innerHTML = filtered.map(buildServiceCardMarkup).join('');
    }

    renderAllServicesModal('');
    if (allServicesSearch) {
      allServicesSearch.addEventListener('input', function () {
        renderAllServicesModal(allServicesSearch.value);
      });
    }

    function openModal(modalId) {
      const modal = document.getElementById(modalId);
      if (!modal) return;
      closeFloatingPanels();
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';

      if (modalId === 'modalAllServices' && allServicesSearch) {
        allServicesSearch.value = '';
        renderAllServicesModal('');
        setTimeout(function () { try { allServicesSearch.focus(); } catch (err) {} }, 180);
      }
    }

    function closeModal(modal) {
      if (!modal) return;
      modal.classList.remove('is-open');
      if (modal.id === 'modalVideo') {
        const frame = document.getElementById('videoModalFrame');
        if (frame) frame.src = '';
      }
      if (!document.querySelector('.ppid-modal-backdrop.is-open')) {
        document.body.style.overflow = '';
      }
    }

    function closeAllModals() {
      document.querySelectorAll('.ppid-modal-backdrop.is-open').forEach(closeModal);
    }

    document.addEventListener('click', function (e) {
      const openBtn = e.target.closest('[data-open-modal]');
      if (openBtn) {
        const modalId = openBtn.getAttribute('data-open-modal');
        if (modalId === 'modalStatus') {
          const mode = openBtn.getAttribute('data-status-mode') || 'permohonan';
          const titleEl = document.getElementById('statusModalTitle');
          if (titleEl) {
            titleEl.textContent = mode === 'keberatan'
              ? 'Periksa Status Keberatan Informasi Publik'
              : 'Periksa Status Permohonan Informasi';
          }
        }
        openModal(modalId);
        return;
      }

      if (e.target.closest('[data-close-modal]')) {
        closeModal(e.target.closest('.ppid-modal-backdrop'));
        return;
      }

      if (e.target.classList.contains('ppid-modal-backdrop')) {
        closeModal(e.target);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllModals();
        closeAllDropdowns();
        closeFloatingPanels();
        toggleMobileDrawer(false);
      }
    });

    // Form Cek Status
    const statusForm = document.getElementById('statusCheckForm');
    const statusAlert = document.getElementById('statusAlert');
    if (statusForm && statusAlert) {
      statusForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = (document.getElementById('statusEmail').value || '').trim();
        const code = (document.getElementById('statusCode').value || '').trim();

        statusAlert.className = 'ppid-alert-box is-show';
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || code.length < 4) {
          statusAlert.classList.add('ppid-alert-box--error');
          statusAlert.textContent = 'Mohon lengkapi alamat email yang valid dan kode registrasi permohonan Anda.';
          return;
        }
        statusAlert.classList.add('ppid-alert-box--success');
        statusAlert.innerHTML =
          'Kode registrasi <strong>' + escapeHtml(code.toUpperCase()) + '</strong> tercatat. Untuk rincian dokumen jawaban resmi, silakan masuk ke <strong>Portal PPID Kemnaker</strong> menggunakan akun SIAPkerja Anda.';
      });
    }

    // Form Survei SKM
    const skmForm = document.getElementById('skmForm');
    const skmProgressCount = document.getElementById('skmProgressCount');
    const skmAlert = document.getElementById('skmAlert');

    function switchSkmTab(tabName) {
      document.querySelectorAll('[data-skm-tab]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-skm-tab') === tabName);
      });
      document.querySelectorAll('[data-skm-pane]').forEach(function (pane) {
        pane.classList.toggle('is-active', pane.getAttribute('data-skm-pane') === tabName);
      });
    }

    document.querySelectorAll('[data-skm-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchSkmTab(btn.getAttribute('data-skm-tab'));
      });
    });

    const skmNextToQ = document.getElementById('skmNextToQ');
    if (skmNextToQ) {
      skmNextToQ.addEventListener('click', function () {
        const nama = (document.getElementById('skmNama').value || '').trim();
        const gender = document.getElementById('skmGender').value;
        const email = (document.getElementById('skmEmail').value || '').trim();
        if (!nama || !gender || !email) {
          alert('Mohon lengkapi Nama, Jenis Kelamin, dan Email terlebih dahulu.');
          return;
        }
        switchSkmTab('kuesioner');
      });
    }

    if (skmForm) {
      skmForm.addEventListener('change', function () {
        let answered = 0;
        for (let i = 1; i <= 5; i++) {
          if (skmForm.querySelector('input[name="q' + i + '"]:checked')) answered++;
        }
        if (skmProgressCount) skmProgressCount.textContent = String(answered);
      });

      skmForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let answered = 0;
        for (let i = 1; i <= 5; i++) {
          if (skmForm.querySelector('input[name="q' + i + '"]:checked')) answered++;
        }
        if (skmAlert) {
          skmAlert.className = 'ppid-alert-box is-show';
          if (answered < 5) {
            skmAlert.classList.add('ppid-alert-box--error');
            skmAlert.textContent = 'Mohon jawab seluruh 5 pertanyaan kuesioner sebelum mengirim survei.';
            return;
          }
          skmAlert.classList.add('ppid-alert-box--success');
          skmAlert.textContent = 'Terima kasih! Penilaian Survei Kepuasan Masyarakat Anda telah tercatat.';
          setTimeout(function () { switchSkmTab('ikm'); }, 1000);
        }
      });
    }

    // --- G. Popup Login SIAPkerja ---
    let siapkerjaPopupWin = null;
    let siapkerjaPollTimer = null;
    let popupWasInteracted = false;
    let popupOpenedAt = 0;
    let currentSiapkerjaMode = 'permohonan';

    const skStateUnlinked = document.getElementById('skStateUnlinked');
    const skStateLinked = document.getElementById('skStateLinked');
    const skFooterLinked = document.getElementById('skFooterLinked');
    const skWelcomeAccountName = document.getElementById('skWelcomeAccountName');
    const skOpenPopupBtn = document.getElementById('skOpenPopupBtn');
    const skGoDashboardBtn = document.getElementById('skGoDashboardBtn');
    const skLinkedDashboardBtn = document.getElementById('skLinkedDashboardBtn');
    const skSwitchAccountBtn = document.getElementById('skSwitchAccountBtn');

    function getSiapkerjaSession() {
      try {
        const raw = localStorage.getItem(SSO_SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.loggedIn || !parsed.ts) return null;
        if (Date.now() - parsed.ts > SSO_SESSION_TTL_MS) {
          localStorage.removeItem(SSO_SESSION_KEY);
          return null;
        }
        return parsed;
      } catch (err) {
        return null;
      }
    }

    function markSiapkerjaSessionActive(optionalName) {
      const existing = getSiapkerjaSession();
      const finalName = String(optionalName || (existing && existing.accountName) || 'Rekanaker').trim();
      const payload = { loggedIn: true, accountName: finalName || 'Rekanaker', ts: Date.now() };
      try { localStorage.setItem(SSO_SESSION_KEY, JSON.stringify(payload)); } catch (err) {}
      return payload;
    }

    function clearSiapkerjaSession() {
      try { localStorage.removeItem(SSO_SESSION_KEY); } catch (err) {}
    }

    function renderSiapkerjaModalState() {
      const session = getSiapkerjaSession();
      const isLinked = Boolean(session);
      if (skStateUnlinked) skStateUnlinked.style.display = isLinked ? 'none' : 'flex';
      if (skStateLinked) skStateLinked.style.display = isLinked ? 'flex' : 'none';
      if (skFooterLinked) skFooterLinked.style.display = isLinked ? 'flex' : 'none';
      if (isLinked && skWelcomeAccountName) {
        skWelcomeAccountName.textContent = session.accountName || 'Rekanaker';
      }
    }

    function stopSiapkerjaMonitor() {
      if (siapkerjaPollTimer) { clearInterval(siapkerjaPollTimer); siapkerjaPollTimer = null; }
    }

    function closeSiapkerjaExternalPopup() {
      if (siapkerjaPopupWin && !siapkerjaPopupWin.closed) {
        try { siapkerjaPopupWin.close(); } catch (err) {}
      }
      siapkerjaPopupWin = null;
    }

    function goToDashboardWithSplash(mode) {
      stopSiapkerjaMonitor();
      closeSiapkerjaExternalPopup();
      closeModal(document.getElementById('modalSiapkerja'));
      toggleMobileDrawer(false);

      const session = markSiapkerjaSessionActive();
      const isKeberatan = mode === 'keberatan';
      const displayName = session && session.accountName ? session.accountName : 'Rekanaker';

      playExternalSplash({
        url: PPID_CONFIG.portalUrls.dashboard,
        theme: 'dashboard',
        badge: 'AKUN SIAPKERJA TERTAUT',
        title: 'Dashboard PPID Kemnaker',
        sub: isKeberatan
          ? 'Selamat datang kembali, ' + displayName + ' — mengalihkan ke Dashboard Pengajuan Keberatan…'
          : 'Selamat datang kembali, ' + displayName + ' — mengalihkan ke Dashboard Permohonan Informasi…'
      });
    }

    function launchSiapkerjaLoginPopup() {
      const w = 540;
      const h = 680;
      const left = Math.max(0, Math.round((window.screen.width - w) / 2));
      const top = Math.max(0, Math.round((window.screen.height - h) / 2));
      const features = 'width=' + w + ',height=' + h + ',left=' + left + ',top=' + top + ',resizable=yes,scrollbars=yes';

      popupWasInteracted = false;
      popupOpenedAt = Date.now();
      siapkerjaPopupWin = window.open(PPID_CONFIG.portalUrls.login, 'siapkerja_sso_ppid', features);

      if (!siapkerjaPopupWin || siapkerjaPopupWin.closed) {
        window.open(PPID_CONFIG.portalUrls.login, '_blank', 'noopener,noreferrer');
        return;
      }

      try { siapkerjaPopupWin.focus(); } catch (err) {}

      stopSiapkerjaMonitor();
      siapkerjaPollTimer = setInterval(function () {
        if (!siapkerjaPopupWin) { stopSiapkerjaMonitor(); return; }
        if (siapkerjaPopupWin.closed) {
          const elapsed = Date.now() - popupOpenedAt;
          stopSiapkerjaMonitor();
          siapkerjaPopupWin = null;
          if (popupWasInteracted || elapsed >= 1200) {
            markSiapkerjaSessionActive();
            renderSiapkerjaModalState();
          }
          return;
        }
        try {
          const href = siapkerjaPopupWin.location && siapkerjaPopupWin.location.href;
          if (href && href.indexOf('/dashboard') !== -1) {
            closeSiapkerjaExternalPopup();
            markSiapkerjaSessionActive();
            renderSiapkerjaModalState();
          }
        } catch (err) {}
      }, 450);
    }

    window.addEventListener('blur', function () {
      if (siapkerjaPopupWin && !siapkerjaPopupWin.closed) popupWasInteracted = true;
    });

    window.addEventListener('message', function (event) {
      if (event && event.data && event.data.type === 'PPID_SSO_SUCCESS') {
        closeSiapkerjaExternalPopup();
        markSiapkerjaSessionActive(event.data.accountName || event.data.name || '');
        renderSiapkerjaModalState();
      }
    });

    function openSiapkerjaFlow(mode) {
      currentSiapkerjaMode = mode || 'permohonan';
      const labelEl = document.getElementById('siapkerjaTargetLabel');
      if (labelEl) {
        labelEl.textContent = currentSiapkerjaMode === 'keberatan'
          ? 'Tujuan: Form Keberatan Informasi Publik'
          : 'Tujuan: Form Permohonan Informasi Publik';
      }
      renderSiapkerjaModalState();
      openModal('modalSiapkerja');
    }

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-open-siapkerja]');
      if (!trigger) return;
      e.preventDefault();
      openSiapkerjaFlow(trigger.getAttribute('data-open-siapkerja') || 'permohonan');
    });

    if (skOpenPopupBtn) skOpenPopupBtn.addEventListener('click', launchSiapkerjaLoginPopup);
    if (skGoDashboardBtn) skGoDashboardBtn.addEventListener('click', function () { goToDashboardWithSplash(currentSiapkerjaMode); });
    if (skLinkedDashboardBtn) skLinkedDashboardBtn.addEventListener('click', function () { goToDashboardWithSplash(currentSiapkerjaMode); });
    if (skSwitchAccountBtn) {
      skSwitchAccountBtn.addEventListener('click', function () {
        clearSiapkerjaSession();
        renderSiapkerjaModalState();
      });
    }

    // Ekspor API global agar bisa dipakai oleh skrip khusus di index.html maupun halaman lain
    window.PPIDLayout = {
      config: PPID_CONFIG,
      openModal: openModal,
      closeModal: closeModal,
      closeAllModals: closeAllModals,
      openSiapkerjaFlow: openSiapkerjaFlow,
      playExternalSplash: playExternalSplash,
      services: ALL_KEMNAKER_SERVICES,
      serviceIcons: SERVICE_ICONS,
      buildServiceCardMarkup: buildServiceCardMarkup,
      speakText: speakText,
      stopSpeech: stopSpeech
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountGlobalLayout);
  } else {
    mountGlobalLayout();
  }
})();
