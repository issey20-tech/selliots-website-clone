/* Selliots POS — static front end. No framework, no backend calls. */
(function () {
  'use strict';
  var A = 'assets/';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var svg = function (size, inner, sw, cls) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (cls ? ' class="' + cls + '"' : '') + '>' + inner + '</svg>';
  };
  var I = {
    sun: '<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"></path><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"></path>',
    moon: '<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008"></path>',
    x: '<path d="M18 6l-12 12"></path><path d="M6 6l12 12"></path>',
    menu: '<path d="M4 6l16 0"></path><path d="M4 12l16 0"></path><path d="M4 18l16 0"></path>',
    mobile: '<path d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14"></path><path d="M11 4h2"></path><path d="M12 17v.01"></path>',
    apple: '<path d="M8.286 7.008c-3.216 0 -4.286 3.23 -4.286 5.92c0 3.229 2.143 8.072 4.286 8.072c1.165 -.05 1.799 -.538 3.214 -.538c1.406 0 1.607 .538 3.214 .538s4.286 -3.229 4.286 -5.381c-.03 -.011 -2.649 -.434 -2.679 -3.23c-.02 -2.335 2.589 -3.179 2.679 -3.228c-1.096 -1.606 -3.162 -2.113 -3.75 -2.153c-1.535 -.12 -3.032 1.077 -3.75 1.077c-.729 0 -2.036 -1.077 -3.214 -1.077"></path><path d="M12 4a2 2 0 0 0 2 -2a2 2 0 0 0 -2 2"></path>',
    desktop: '<path d="M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10"></path><path d="M7 20h10"></path><path d="M9 16v4"></path><path d="M15 16v4"></path>',
    download: '<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"></path><path d="M7 11l5 5l5 -5"></path><path d="M12 4l0 12"></path>',
    cart: '<circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>',
    chart: '<path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path>'
  };

  /* ------------------------------------------------------------ theme */
  function theme() { return document.documentElement.className === 'light' ? 'light' : 'dark'; }
  var themeButtons = [];
  function paintTheme() {
    themeButtons.forEach(function (b) {
      b.btn.innerHTML = svg(b.size, theme() === 'dark' ? I.sun : I.moon);
      if (b.title) b.btn.title = theme() === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    });
  }
  function toggleTheme() {
    var t = theme() === 'dark' ? 'light' : 'dark';
    store.set('selliots-theme', t);
    document.documentElement.className = t;
    paintTheme();
  }

  /* ------------------------------------------------------------ nav */
  function initNav() {
    var nav = $('nav');
    if (!nav) return;
    var btns = nav.querySelectorAll('button');
    themeButtons.push({ btn: btns[0], size: 18, title: true }, { btn: btns[1], size: 16 });
    btns[0].addEventListener('click', toggleTheme);
    btns[1].addEventListener('click', toggleTheme);
    paintTheme();

    var link = 'text-sm text-text-secondary transition hover:text-text-primary py-1';
    var menu = el(
      '<div class="border-t border-border bg-bg-secondary px-4 pb-4 pt-3 md:hidden" hidden><div class="flex flex-col gap-3">' +
      '<a href="#features" class="' + link + '">Features</a>' +
      '<a href="#terminal" class="' + link + '">POS Terminal</a>' +
      '<a href="#why" class="' + link + '">Why Selliots</a>' +
      '<a href="#pricing" class="' + link + '">Pricing</a>' +
      '<a href="login.html" class="' + link + ' flex items-center gap-1.5">Selliots R+ <span class="rounded bg-accent/10 px-1.5 py-0.5 text-[9px] font-bold text-accent">NEW</span></a>' +
      '<div class="mt-2 flex flex-col gap-2 border-t border-border pt-3">' +
      '<a href="login.html" class="rounded-lg border border-border py-2.5 text-center text-sm font-semibold text-text-secondary transition hover:bg-card-hover">Sign In</a>' +
      '<a href="signup.html" class="rounded-lg bg-accent py-2.5 text-center text-sm font-semibold text-white shadow-sm shadow-accent/20 transition hover:brightness-110">Get Started</a>' +
      '</div></div></div>');
    nav.appendChild(menu);
    function setMenu(open) { menu.hidden = !open; btns[2].innerHTML = svg(18, open ? I.x : I.menu); }
    btns[2].addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }

  /* ------------------------------------------------------------ hero slider */
  var SLIDES = [
    { photo: 'hero-person-1.png', title: 'Smart POS', subtitle: 'for Your Business', description: 'AI-powered point of sale that works on any device. Manage sales, inventory & customers in one place.', button: 'Start Free Trial', bg: '#2d1b69', features: [['cart', 'Fast Checkout'], ['chart', 'Track Sales'], ['cloud', 'Cloud Ready']] },
    { photo: 'hero-person-3.png', title: 'Real-Time', subtitle: 'Sales Analytics', description: 'Track every transaction, monitor trends, and get AI-powered insights to grow your revenue faster.', button: 'Try It Free', bg: '#0f4c3a', features: [['chart', 'Live Dashboard'], ['cart', 'Sales Reports'], ['cloud', 'Auto Sync']] },
    { photo: 'hero-person-2.png', title: 'Multi-Currency', subtitle: 'Global Operations', description: 'Support for 150+ currencies, multi-branch management, and automatic tax calculations. Serve customers worldwide.', button: 'Get Started', bg: '#1e3a5f', features: [['cloud', '150+ Currencies'], ['cart', 'Multi-Branch'], ['chart', 'Auto Tax']] },
    { photo: 'hero-person-4.png', title: 'Works On', subtitle: 'Every Device', description: 'Desktop, tablet, or phone — install as a native app or use the browser. Offline-ready and always up to date.', button: 'Start Free Trial', bg: '#4a1942', features: [['cloud', 'Cloud Based'], ['cart', 'Offline Ready'], ['chart', 'Any Device']] }
  ];
  function initHero() {
    var root = $('#hero');
    if (!root) return;
    var cur = 0;
    SLIDES.forEach(function (s) { new Image().src = A + s.photo; });
    function render(dir) {
      var s = SLIDES[cur], bg = s.bg;
      var glow = 'drop-shadow(0 0 3px ' + bg + ') drop-shadow(0 0 6px ' + bg + ') drop-shadow(0 0 10px ' + bg + ')';
      var glowSm = 'drop-shadow(0 0 4px ' + bg + ') drop-shadow(0 0 8px ' + bg + ')';
      root.innerHTML =
        '<div class="banner-enter relative overflow-hidden' + (dir < 0 ? ' slide-left' : '') + '" style="background:' + bg + ';height:clamp(360px, 45vw, 480px)">' +
        '<div class="absolute inset-0" style="background:radial-gradient(ellipse at 80% 50%, ' + bg + 'cc 0%, ' + bg + ' 70%)"></div>' +
        '<div class="absolute right-0 top-0 w-1/2 h-full" style="background:radial-gradient(ellipse at 70% 50%, rgba(139,92,246,0.2) 0%, transparent 70%)"></div>' +
        '<div class="absolute left-0 bottom-0 w-1/3 h-1/2" style="background:radial-gradient(ellipse at 30% 100%, rgba(255,255,255,0.05) 0%, transparent 70%)"></div>' +
        '<div class="relative mx-auto max-w-7xl px-4 sm:px-6 h-full"><div class="flex flex-col sm:flex-row sm:items-center h-full">' +
        '<div class="hidden sm:flex items-end justify-center w-[35%] lg:w-[40%] relative z-10 self-end shrink-0 h-full"><img src="' + A + s.photo + '" alt="" class="max-h-full w-auto object-contain object-bottom" style="filter:' + glow + '"></div>' +
        '<div class="absolute bottom-0 right-0 sm:hidden z-0 opacity-20 pointer-events-none" style="height:80%"><img src="' + A + s.photo + '" alt="" class="h-full w-auto object-contain object-bottom" style="filter:' + glowSm + '"></div>' +
        '<div class="flex-1 py-8 sm:py-12 lg:py-16 sm:pl-6 lg:pl-10 relative z-10">' +
        '<div class="mb-3 sm:mb-5 flex items-center gap-2 slide-text"><img src="' + A + 'favicon.png" alt="" class="h-6 sm:h-8 lg:h-9"><div><div class="text-white text-xs sm:text-base lg:text-lg font-bold tracking-wide">selliots</div><div class="text-white/50 text-[7px] sm:text-[9px] lg:text-[10px] tracking-widest">Smart Business. Greater Growth.</div></div></div>' +
        '<h2 class="text-2xl sm:text-3xl lg:text-5xl font-bold text-white leading-tight mb-2 sm:mb-3 slide-text">' + esc(s.title) + ' <span class="text-amber-400">' + esc(s.subtitle) + '</span></h2>' +
        '<p class="text-white/60 text-xs sm:text-sm lg:text-base max-w-md mb-4 sm:mb-6 fade-up-2 leading-relaxed">' + esc(s.description) + '</p>' +
        '<div class="flex flex-wrap gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 fade-up-3">' +
        s.features.map(function (f) { return '<div class="flex items-center gap-1.5 sm:gap-2 text-white/80"><div class="flex h-7 w-7 sm:h-9 sm:w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">' + svg(16, I[f[0]]) + '</div><span class="text-[10px] sm:text-xs lg:text-sm font-semibold">' + esc(f[1]) + '</span></div>'; }).join('') +
        '</div>' +
        '<div class="fade-up-4"><a href="signup.html" class="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 sm:px-7 lg:px-8 py-2.5 sm:py-3 text-xs sm:text-sm lg:text-base font-bold text-black shadow-lg shadow-amber-500/30 transition hover:bg-amber-400 hover:shadow-amber-400/40">' + esc(s.button) + svg(16, '<path d="m9 18 6-6-6-6"></path>', 2.5) + '</a></div>' +
        '</div></div></div>' +
        '<div class="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 z-20">' +
        SLIDES.map(function (_, i) { return '<button data-i="' + i + '" aria-label="Slide ' + (i + 1) + '" class="hero-dot relative h-2 overflow-hidden rounded-full transition-all ' + (i === cur ? 'hero-dot-active bg-white/40' : 'w-2 bg-white/20 hover:bg-white/40') + '">' + (i === cur ? '<div class="hero-progress absolute inset-y-0 left-0 rounded-full bg-white"></div>' : '') + '</button>'; }).join('') +
        '</div></div>';
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]');
      if (!b) return;
      var i = +b.dataset.i;
      if (i === cur) return;
      var dir = i > cur ? 1 : -1;
      cur = i; render(dir);
    });
    setInterval(function () { cur = (cur + 1) % SLIDES.length; render(1); }, 6000);
    render(1);
  }

  /* ------------------------------------------------------------ install prompt */
  function initInstall() {
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    var d = store.get('install-dismissed');
    if (d && Date.now() - parseInt(d, 10) < 864e5) return;
    var ua = navigator.userAgent;
    var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var deferred = null, card = null, modal = null;

    function dismiss() {
      if (card) card.remove();
      if (modal) modal.remove();
      card = modal = null;
      store.set('install-dismissed', Date.now().toString());
    }
    function openModal(html, align) {
      modal = el('<div class="fixed inset-0 z-[110] flex ' + align + ' justify-center bg-black/60 backdrop-blur-sm p-4"><div class="w-full max-w-md animate-[slideUp_0.3s_ease-out] rounded-2xl border border-border bg-bg-secondary p-6 shadow-2xl">' + html + '<button data-close class="mt-4 w-full rounded-xl bg-accent py-3 text-xs font-bold text-bg-primary hover:opacity-90 transition">Got it</button></div></div>');
      modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('[data-close]')) dismiss(); });
      document.body.appendChild(modal);
    }
    var step = function (n, html) { return '<div class="flex items-center gap-3 rounded-xl bg-white/5 p-3"><div class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-bold text-accent">' + n + '</div><span class="text-xs text-text-primary">' + html + '</span></div>'; };
    var line = function (n, color, html) { return '<div class="flex items-start gap-2 text-xs text-text-secondary"><span class="font-bold ' + color + '">' + n + '.</span><span>' + html + '</span></div>'; };
    var strong = function (t) { return '<strong class="text-text-primary">' + t + '</strong>'; };
    var head = function (title, sub) { return '<div class="text-center"><img src="' + A + 'favicon.png" alt="Selliots" class="mx-auto mb-3 h-14 w-14 rounded-2xl"><h3 class="text-base font-bold text-text-primary">' + title + '</h3><p class="mt-1 text-xs text-text-secondary">' + sub + '</p></div>'; };

    function install() {
      if (ios) {
        return openModal(head('Install on iPhone / iPad', 'Follow these steps to add Selliots POS to your home screen:') +
          '<div class="mt-4 space-y-3">' +
          step(1, 'Tap the <strong>Share</strong> button <span class="inline-block rounded bg-blue-500/20 px-1.5 py-0.5 text-blue-400">↑</span> at the bottom of Safari') +
          step(2, 'Scroll down and tap <strong>"Add to Home Screen"</strong>') +
          step(3, 'Tap <strong>"Add"</strong> to install the app') + '</div>', 'items-end');
      }
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function (c) { if (c.outcome === 'accepted' && card) { card.remove(); card = null; } });
        deferred = null;
        return;
      }
      openModal(head('Install Selliots POS', 'Follow these steps to install the app:') +
        '<div class="mt-4 space-y-3">' +
        '<div class="rounded-xl bg-white/5 p-3"><div class="flex items-center gap-2 mb-2">' + svg(16, I.desktop, 2, 'text-accent') + '<span class="text-xs font-bold text-text-primary">Chrome / Edge (Desktop)</span></div><div class="space-y-1.5 pl-6">' +
        line(1, 'text-accent', 'Click the ' + strong('install icon') + ' in the address bar (right side)') +
        line(2, 'text-accent', 'Or click ' + strong('Menu (⋮)') + ' → ' + strong('"Install Selliots POS"')) +
        line(3, 'text-accent', 'A ' + strong('desktop shortcut') + ' is created automatically on your PC') + '</div></div>' +
        '<div class="rounded-xl bg-white/5 p-3"><div class="flex items-center gap-2 mb-2">' + svg(16, I.mobile, 2, 'text-teal') + '<span class="text-xs font-bold text-text-primary">Android (Chrome)</span></div><div class="space-y-1.5 pl-6">' +
        line(1, 'text-teal', 'Tap ' + strong('Menu (⋮)') + ' in Chrome') +
        line(2, 'text-teal', 'Tap ' + strong('"Add to Home screen"') + ' or ' + strong('"Install app"')) + '</div></div></div>', 'items-center');
    }
    function show() {
      if (card) return;
      card = el('<div class="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-md animate-[slideUp_0.4s_ease-out] rounded-2xl border border-accent/20 bg-bg-secondary shadow-2xl shadow-black/40 backdrop-blur-xl"><div class="p-4">' +
        '<div class="flex items-start gap-3"><img src="' + A + 'favicon.png" alt="Selliots" class="h-12 w-12 flex-shrink-0 rounded-xl"><div class="flex-1"><h3 class="text-sm font-bold text-text-primary">Install Selliots POS</h3><p class="mt-0.5 text-xs text-text-secondary">Install as an app for faster access — works like a native app on your device.</p>' +
        '<div class="mt-2 flex items-center gap-3 text-[10px] text-text-secondary"><span class="flex items-center gap-1">' + svg(12, I.mobile) + ' Android</span><span class="flex items-center gap-1">' + svg(12, I.apple) + ' iPhone / iPad</span><span class="flex items-center gap-1">' + svg(12, I.desktop) + ' Desktop</span></div></div>' +
        '<button data-dismiss aria-label="Close" class="flex-shrink-0 rounded-lg p-1 text-text-secondary hover:bg-white/8 hover:text-text-primary transition">' + svg(16, I.x) + '</button></div>' +
        '<div class="mt-3 flex gap-2"><button data-dismiss class="flex-1 rounded-xl border border-border py-2.5 text-xs font-bold text-text-secondary hover:bg-white/5 transition">Not Now</button><button data-install class="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-accent py-2.5 text-xs font-bold text-bg-primary hover:opacity-90 transition">' + svg(14, I.download) + ' Install App</button></div></div></div>');
      card.addEventListener('click', function (e) {
        if (e.target.closest('[data-dismiss]')) dismiss();
        else if (e.target.closest('[data-install]')) install();
      });
      document.body.appendChild(card);
    }
    if (ios) { setTimeout(show, 3000); return; }
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; show(); });
    window.addEventListener('appinstalled', function () { if (card) card.remove(); card = null; deferred = null; });
    setTimeout(show, 5000);
  }

  /* ------------------------------------------------------------ AI Selli chat */
  var TOPICS = [
    { label: 'About Selliots', questions: [
      { q: 'What is Selliots POS?', a: "Selliots is a next-generation AI-powered Point of Sale and business management platform. It works on desktop, tablet, and mobile — install as a native app or use the browser. It's designed for retail shops, restaurants, cafes, and wholesale businesses worldwide." },
      { q: 'What countries does Selliots support?', a: 'Selliots serves businesses across the USA, Europe, UAE, Maldives, and Asia. It supports multi-currency operations, so you can run your business globally with ease.' },
      { q: 'Is Selliots cloud-based?', a: "Yes! Selliots is 100% cloud-based. Your data is securely stored and synced in real-time. You can access your business from anywhere, on any device. It also works offline and syncs when you're back online." }] },
    { label: 'Features', questions: [
      { q: 'What features does Selliots have?', a: 'Selliots includes: Smart POS & Billing, Inventory Management, Multi-currency support, Real-time Sales Analytics & Reports, Customer Management, Multi-user access with role permissions, AI-powered insights, Barcode scanning, Kitchen/Order display, and much more!' },
      { q: 'Does it work on mobile?', a: 'Absolutely! Selliots works beautifully on desktop, tablet, and mobile. You can install it as a native app on Android or iPhone, or simply use it in your browser. The interface adapts perfectly to every screen size.' },
      { q: 'Does Selliots support multiple currencies?', a: 'Yes! Selliots supports multi-currency operations. You can set your base currency and handle transactions in different currencies — perfect for international businesses, hotels, and tourist areas.' },
      { q: 'Can I manage inventory?', a: 'Yes! Selliots has a powerful inventory management system. Track stock levels, get low-stock alerts, manage suppliers, do stock transfers between locations, and view detailed inventory reports.' }] },
    { label: 'Pricing & Plans', questions: [
      { q: 'Is Selliots free?', a: "Yes! Selliots offers a Free plan with basic POS features to get you started. No credit card required. You can upgrade anytime when you're ready for more features." },
      { q: 'What plans are available?', a: 'Selliots offers flexible plans:\n\n- **Free** — Basic POS features\n- **Starter** — Up to 500 products, reports\n- **Professional** — Unlimited products, multi-user\n- **Enterprise** — Full suite, priority support\n\nAll paid plans come with a free trial!' },
      { q: 'Can I try before I buy?', a: 'Of course! You can start with the Free plan immediately, or sign up for a free trial of any paid plan. No credit card required. Try all features risk-free!' }] },
    { label: 'Setup & Support', questions: [
      { q: 'How do I get started?', a: "Getting started is easy!\n\n1. Visit selliots.com and click 'Get Started Free'\n2. Create your account\n3. Set up your shop details\n4. Add your products\n5. Start selling!\n\nThe whole setup takes just a few minutes." },
      { q: 'Do you offer support?', a: 'Yes! We offer support across all plans. Free plan users get community support. Paid plans include email support, and Enterprise customers get priority support with dedicated assistance. You can also reach us anytime through this chat!' },
      { q: 'Can I import my existing data?', a: 'Yes! Selliots supports data import. You can import your products, customers, and inventory from spreadsheets (CSV/Excel). Our support team can also help with migration from other POS systems.' }] }
  ];
  var FALLBACK = 'Great question! For detailed assistance, our team is happy to help. You can reach us at support@selliots.com or sign up at selliots.com and explore the platform. Would you like to see our menu of topics?';

  function initSelli() {
    var open = false, msgs = [], showMenu = true, topic = null, typing = false, panel = null;
    var avatar = function (cls) { return '<img src="' + A + 'ai-selli.png" alt="" class="' + cls + '">'; };
    var btn = el('<button class="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-accent pl-1 pr-4 py-1 text-white shadow-xl shadow-accent/30 transition-all hover:scale-105 hover:shadow-2xl" style="font-family:inherit"><img src="' + A + 'ai-selli.png" alt="AI Selli" class="h-10 w-10 rounded-full object-cover object-top border-2 border-white/30"><span class="text-sm font-semibold">AI Selli</span><span data-ping class="absolute -top-1 -right-1 flex h-4 w-4"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span><span class="relative inline-flex h-4 w-4 rounded-full bg-green-500 border-2 border-white"></span></span></button>');
    document.body.appendChild(btn);
    setTimeout(function () { var p = $('[data-ping]', btn); if (p) p.remove(); }, 8000);

    function body() {
      var h = '';
      if (!msgs.length && showMenu) h += '<div class="flex gap-2">' + avatar('h-7 w-7 rounded-full object-cover object-top shrink-0 mt-1') + '<div class="bg-white rounded-xl rounded-tl-sm px-3 py-2 text-[13px] text-gray-700 shadow-sm border border-gray-100 max-w-[85%]"><p class="mb-2">Hi there! I\'m <strong>AI Selli</strong>, your Selliots assistant. How can I help you today?</p><p class="text-gray-500 text-[11px]">Choose a topic below or type your question.</p></div></div>';
      msgs.forEach(function (m) {
        h += '<div class="flex gap-2 ' + (m.role === 'user' ? 'justify-end' : '') + '">' + (m.role === 'ai' ? avatar('h-7 w-7 rounded-full object-cover object-top shrink-0 mt-1') : '') +
          '<div class="max-w-[80%] rounded-xl px-3 py-2 text-[13px] shadow-sm ' + (m.role === 'user' ? 'bg-accent text-white rounded-tr-sm' : 'bg-white text-gray-700 rounded-tl-sm border border-gray-100') + '">' +
          m.text.split('\n').map(function (l) { return '<p class="mb-1">' + esc(l).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') + '</p>'; }).join('') + '</div></div>';
      });
      if (typing) h += '<div class="flex gap-2">' + avatar('h-7 w-7 rounded-full object-cover object-top shrink-0 mt-1') + '<div class="bg-white rounded-xl rounded-tl-sm px-4 py-3 shadow-sm border border-gray-100"><div class="flex gap-1"><span class="h-2 w-2 rounded-full bg-gray-300 animate-bounce" style="animation-delay:0ms"></span><span class="h-2 w-2 rounded-full bg-gray-300 animate-bounce" style="animation-delay:150ms"></span><span class="h-2 w-2 rounded-full bg-gray-300 animate-bounce" style="animation-delay:300ms"></span></div></div></div>';
      if (!typing && showMenu) {
        h += '<div class="space-y-2 pt-1">';
        if (topic !== null) {
          h += '<button data-act="topics" class="flex items-center gap-1 text-[11px] text-accent font-medium hover:underline mb-1">' + svg(12, '<path d="m15 18-6-6 6-6"></path>') + 'Back to topics</button>';
          TOPICS[topic].questions.forEach(function (q, i) { h += '<button data-q="' + i + '" class="w-full text-left bg-white hover:bg-accent/5 border border-gray-200 hover:border-accent/30 rounded-xl px-3 py-2 text-[12px] text-gray-600 transition shadow-sm">' + esc(q.q) + '</button>'; });
        } else {
          TOPICS.forEach(function (t, i) { h += '<button data-topic="' + i + '" class="w-full text-left bg-white hover:bg-accent/5 border border-gray-200 hover:border-accent/30 rounded-xl px-3 py-2.5 text-[13px] font-medium text-gray-700 transition shadow-sm flex items-center justify-between">' + esc(t.label) + svg(14, '<path d="m9 18 6-6-6-6"></path>', 2, 'text-gray-400') + '</button>'; });
        }
        h += '</div>';
      }
      if (!typing && !showMenu && msgs.length) h += '<div class="flex gap-2 pt-1"><button data-act="menu" class="flex items-center gap-1.5 bg-accent/10 hover:bg-accent/20 text-accent text-[12px] font-medium rounded-lg px-3 py-1.5 transition">' + svg(12, '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>') + 'Back to Menu</button></div>';
      return h;
    }
    function paint() { if (!panel) return; var b = $('[data-body]', panel); b.innerHTML = body(); b.scrollTop = b.scrollHeight; }
    function reply(q, a, delay) {
      msgs.push({ role: 'user', text: q }); showMenu = false; topic = null; typing = true; paint();
      setTimeout(function () { msgs.push({ role: 'ai', text: a }); typing = false; paint(); }, delay);
    }
    function send() {
      var input = $('input', panel), text = input.value.trim();
      if (!text) return;
      input.value = '';
      var s = text.toLowerCase(), hit = null;
      TOPICS.forEach(function (t) { t.questions.forEach(function (q) {
        if (hit) return;
        if (q.q.toLowerCase().indexOf(s) > -1 || s.indexOf(q.q.toLowerCase().replace('?', '').split(' ').slice(1).join(' ')) > -1 || q.a.toLowerCase().indexOf(s) > -1) hit = q;
      }); });
      reply(text, hit ? hit.a : FALLBACK, 1000 + 500 * Math.random());
    }
    function build() {
      panel = el('<div class="fixed bottom-20 right-5 z-50 flex flex-col w-[340px] sm:w-[380px] h-[520px] rounded-2xl bg-white shadow-2xl shadow-black/20 border border-gray-200 overflow-hidden" style="font-family:inherit">' +
        '<div class="bg-gradient-to-r from-[#2d1b69] to-[#4a1942] px-4 py-3 flex items-center gap-3"><div class="relative"><img src="' + A + 'ai-selli.png" alt="AI Selli" class="h-10 w-10 rounded-full object-cover object-top border-2 border-white/30"><span class="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-[#2d1b69]"></span></div>' +
        '<div class="flex-1"><div class="text-white font-semibold text-sm">AI Selli</div><div class="text-white/60 text-[10px]">Selliots AI Assistant - Online</div></div>' +
        '<button data-act="reset" class="text-white/50 hover:text-white transition" title="New chat">' + svg(16, '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path><path d="M16 16h5v5"></path>') + '</button>' +
        '<button data-act="close" aria-label="Close" class="text-white/50 hover:text-white transition ml-1">' + svg(18, '<path d="m7 7 10 10M7 17 17 7"></path>') + '</button></div>' +
        '<div data-body class="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-gray-50"></div>' +
        '<div class="border-t border-gray-200 bg-white px-3 py-2.5 flex gap-2"><input type="text" placeholder="Type your question..." class="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-[13px] text-gray-700 placeholder:text-gray-400 outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition"><button data-act="send" aria-label="Send" class="bg-accent text-white rounded-lg px-3 py-2 hover:brightness-110 transition">' + svg(16, '<path d="m22 2-7 20-4-9-9-4z"></path><path d="M22 2 11 13"></path>') + '</button></div></div>');
      panel.addEventListener('click', function (e) {
        var t = e.target.closest('button');
        if (!t) return;
        var act = t.dataset.act;
        if (act === 'close') return toggle();
        if (act === 'reset') { msgs = []; showMenu = true; topic = null; }
        else if (act === 'topics') topic = null;
        else if (act === 'menu') { showMenu = true; topic = null; }
        else if (act === 'send') return send();
        else if (t.dataset.topic) topic = +t.dataset.topic;
        else if (t.dataset.q) { var q = TOPICS[topic].questions[+t.dataset.q]; return reply(q.q, q.a, 800 + 600 * Math.random()); }
        paint();
      });
      $('input', panel).addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
    }
    function toggle() {
      open = !open;
      if (open) { if (!panel) build(); document.body.appendChild(panel); paint(); }
      else if (panel) panel.remove();
    }
    btn.addEventListener('click', toggle);
  }

  /* ------------------------------------------------------------ toasts + auth forms */
  function toast(msg) {
    var wrap = $('.toast-wrap') || document.body.appendChild(el('<div class="toast-wrap"></div>'));
    var t = el('<div class="toast" role="status"></div>');
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; setTimeout(function () { t.remove(); }, 300); }, 4000);
  }
  /* The forms are front end only. Wire your auth API in here; nothing typed is sent or stored. */
  var NOT_CONNECTED = 'This page is not connected to the Selliots backend yet.';

  function initLogin() {
    var pinForm = $('#form-pin'), emailForm = $('#form-email');
    var tabs = document.querySelectorAll('[data-tab]');
    var on = ['bg-accent', 'text-white', 'shadow-sm'], off = ['text-text-secondary', 'hover:text-text-primary'];
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        var pin = t.dataset.tab === 'pin';
        pinForm.hidden = !pin; emailForm.hidden = pin;
        tabs.forEach(function (o) {
          var active = o === t;
          on.forEach(function (c) { o.classList.toggle(c, active); });
          off.forEach(function (c) { o.classList.toggle(c, !active); });
        });
      });
    });
    var boxes = [].slice.call(pinForm.querySelectorAll('input[maxlength="1"]'));
    var submit = $('button[type=submit]', pinForm);
    var pin = function () { return boxes.map(function (b) { return b.value; }).join(''); };
    boxes.forEach(function (b, i) {
      b.addEventListener('input', function () {
        b.value = b.value.replace(/\D/g, '');
        if (b.value && boxes[i + 1]) boxes[i + 1].focus();
        submit.disabled = pin().length < 4;
      });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !b.value && i > 0) { boxes[i - 1].value = ''; boxes[i - 1].focus(); submit.disabled = pin().length < 4; }
      });
    });
    [pinForm, emailForm].forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); toast(NOT_CONNECTED); }); });
  }
  function initSignup() {
    $('#form-signup').addEventListener('submit', function (e) { e.preventDefault(); toast(NOT_CONNECTED); });
  }

  /* ------------------------------------------------------------ boot */
  var page = document.body.dataset.page;
  if (page === 'home') { initNav(); initHero(); initSelli(); }
  if (page === 'login') initLogin();
  if (page === 'signup') initSignup();
  initInstall();
})();
