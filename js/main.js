/* ============================================================
   РОЗА ОТ КУТЮР — main.js (финальная версия с исправлениями)
   ============================================================ */
(function () {
    'use strict';

    ['responsive.css', 'app.css', 'themes.css'].forEach(function (f) {
        if (!document.querySelector('link[href*="' + f + '"]')) {
            var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/' + f; document.head.appendChild(l);
        }
    });
    if (!document.querySelector('script[src*="legal.js"]')) {
        var lsc = document.createElement('script'); lsc.src = 'js/legal.js'; document.body.appendChild(lsc);
    }

    var fixStyle = document.createElement('style');
    fixStyle.textContent = '[hidden]{display:none!important}';
    document.head.appendChild(fixStyle);

    var icon = document.querySelector('link[rel="icon"]');
    if (!icon) { icon = document.createElement('link'); icon.rel = 'icon'; document.head.appendChild(icon); }
    icon.type = 'image/svg+xml'; icon.href = 'favicon.svg';

    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function money(n) { return Number(n).toLocaleString('ru-RU') + ' ₽'; }
    var PAGE = (location.pathname.split('/').pop() || 'index.html');

    /* ---------- ТЕМЫ + ДЕКОР ---------- */
    function getTheme() { try { return localStorage.getItem('rk-theme') || ''; } catch (e) { return ''; } }
    function applyThemeAttr(t) { if (t) document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme'); }
    applyThemeAttr(getTheme());

    var ICONS = {
        snow: '<path d="M12 2v20M4 5l16 14M20 5L4 19M3 12h18"/>',
        gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-3 0-5-1.5-5-3.5S9.5 2 12 4.5C14.5 2 17 2.5 17 4.5S15 8 12 8z"/>',
        tree: '<path d="M12 2L6 10h3l-4 7h14l-4-7h3zM12 17v5"/>',
        star: '<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z"/>',
        shield: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/>',
        heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
        letter: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
        tulip: '<path d="M12 22v-8M12 14c-4.5 0-7-3-7-8 2.2 1.2 3.6 1.2 4.6 0 1 1.2 3.8 1.2 4.8 0 1 1.2 2.4 1.2 4.6 0 0 5-2.5 8-7 8z"/>',
        bell: '<path d="M18 16H6c2-2 2.5-4 2.5-7a3.5 3.5 0 0 1 7 0c0 3 .5 5 2.5 7zM10 19a2 2 0 0 0 4 0"/>',
        book: '<path d="M4 4h7v16H4zM13 4h7v16h-7z"/>',
        pencil: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/>',
        cap: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c0 2.5 12 2.5 12 0v-4.5"/>',
        flower: '<circle cx="12" cy="10" r="3"/><circle cx="12" cy="4.5" r="2.5"/><circle cx="17" cy="7.5" r="2.5"/><circle cx="15.5" cy="13" r="2.5"/><circle cx="8.5" cy="13" r="2.5"/><circle cx="7" cy="7.5" r="2.5"/><path d="M12 13v9M12 18c-2.5-.8-4-2.5-4-2.5M12 20c2.5-.8 4-2.5 4-2.5"/>'
    };
    var DECOR = {
        newyear: ['snow', 'tree', 'gift', 'snow', 'star'],
        feb23: ['star', 'shield', 'star', 'shield'],
        feb14: ['heart', 'letter', 'heart', 'heart'],
        mar8: ['tulip', 'flower', 'tulip', 'flower', 'tulip'],
        russia: ['star', 'star'],
        sep1: ['bell', 'book', 'pencil', 'bell'],
        teacher: ['cap', 'flower', 'book', 'cap']
    };
    var POS = [[8, 18], [86, 12], [12, 74], [82, 70], [48, 88]];
    function buildDecor(t) {
        var old = document.querySelector('.theme-decor'); if (old) old.remove();
        var set = DECOR[t]; if (!set) return;
        var d = document.createElement('div');
        d.className = 'theme-decor'; d.setAttribute('aria-hidden', 'true');
        set.forEach(function (ic, i) {
            var p = POS[i % POS.length];
            d.innerHTML += '<svg style="left:' + p[0] + '%;top:' + p[1] + '%;animation-delay:' + (i * 1.4) + 's" width="' + (44 + i * 10) + '" height="' + (44 + i * 10) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[ic] || '') + '</svg>';
        });
        document.body.appendChild(d);
    }
    buildDecor(getTheme());
    window.RKBuildDecor = buildDecor;
    window.RKApplyTheme = function (t) { applyThemeAttr(t); buildDecor(t); };

    /* ---------- МЕНУ ---------- */
    document.querySelectorAll('a[href="konstruktor.html"]').forEach(function (a) {
        var li = a.closest('li'); if (li) li.remove(); else a.remove();
    });
    document.querySelectorAll('.nav-menu li, .footer-links li').forEach(function (li) {
        if (!li.textContent.trim()) li.remove();
    });
    document.querySelectorAll('a[href="belye.html"]').forEach(function (a) {
        if (!a.querySelector('*')) a.textContent = 'Бельё';
    });
    document.querySelectorAll('.nav-menu').forEach(function (menu) {
        if (!menu.querySelector('a[href="belye.html"]')) {
            var ref = menu.querySelector('a[href="komplekty.html"]');
            var li = document.createElement('li');
            li.innerHTML = '<a href="belye.html" class="nav-link">Бельё</a>';
            if (ref) menu.insertBefore(li, ref.closest('li')); else menu.appendChild(li);
        }
        if (!menu.querySelector('a[href="admin.html"]')) {
            var li2 = document.createElement('li');
            li2.innerHTML = '<a href="admin.html" class="nav-link">Кабинет</a>';
            menu.appendChild(li2);
        }
    });

    document.querySelectorAll('section.section-bordo').forEach(function (s) {
        var t = s.textContent || '';
        if (/пятниц/i.test(t) && /15/.test(t)) s.remove();
    });

    try {
        if (localStorage.getItem('rk-promos-seeded') !== '1') {
            var ex = JSON.parse(localStorage.getItem('rk-promos') || '[]');
            if (!ex.length) {
                ex = [{ id: 'friday', title: 'Пятница −15% на все розы', text: 'Каждую пятницу до конца января', discount: 15, start: '', end: '', active: true }];
                localStorage.setItem('rk-promos', JSON.stringify(ex));
            }
            localStorage.setItem('rk-promos-seeded', '1');
        }
    } catch (e) {}

    var header = document.querySelector('header');
    function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 10); }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    var burger = document.getElementById('burgerBtn'), menu = document.getElementById('navMenu');
    function closeMenu() { if (!menu) return; menu.classList.remove('active'); if (burger) burger.setAttribute('aria-expanded', 'false'); }
    if (burger && menu) {
        burger.setAttribute('aria-expanded', 'false');
        burger.addEventListener('click', function (e) { e.stopPropagation(); var open = menu.classList.toggle('active'); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); });
        document.addEventListener('click', function (e) { if (menu.classList.contains('active') && !menu.contains(e.target) && !burger.contains(e.target)) closeMenu(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
        menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    }
    document.querySelectorAll('.nav-link').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === PAGE); });

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var faders = document.querySelectorAll('.fade-in');
    if (reduced || !('IntersectionObserver' in window)) {
        faders.forEach(function (el) { el.classList.add('visible'); });
    } else {
        var groups = new Map();
        faders.forEach(function (el) { var k = el.parentElement, n = groups.get(k) || 0; el.style.transitionDelay = (n % 4) * 90 + 'ms'; groups.set(k, n + 1); });
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        faders.forEach(function (el) { io.observe(el); });
    }

    document.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn'); if (!btn) return;
        if (btn.hasAttribute('data-atab')) return;
        var wrap = btn.closest('.filters');
        if (wrap) wrap.querySelectorAll('.filter-btn:not([data-atab])').forEach(function (b) { b.classList.toggle('active', b === btn); });
        var filter = btn.getAttribute('data-filter') || 'all';
        var scope = btn.closest('section') || document;
        scope.querySelectorAll('[data-category]').forEach(function (card) {
            var show = filter === 'all' || card.getAttribute('data-category') === filter;
            card.classList.toggle('is-hidden', !show);
            if (show) { card.classList.remove('visible'); requestAnimationFrame(function () { requestAnimationFrame(function () { card.classList.add('visible'); }); }); }
        });
    });

    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-order]'); if (!b) return; e.preventDefault();
        window.open('https://wa.me/79269642658?text=' + encodeURIComponent('Здравствуйте! Интересует ' + (b.getAttribute('data-order') || 'товар') + '. Подскажите наличие, цену и возможность доставки.'), '_blank', 'noopener');
    });
    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-order-tg]'); if (!b) return; e.preventDefault();
        window.open('https://t.me/79269642658?text=' + encodeURIComponent('Здравствуйте! Интересует ' + (b.getAttribute('data-order-tg') || 'товар') + '. Подскажите наличие, цену и возможность доставки.'), '_blank', 'noopener');
    });

    /* ---------- ВИДЕО: ИСПРАВЛЕННЫЙ ФОЛБЭК ---------- */
    document.querySelectorAll('.video-container video').forEach(function (v) {
        function fail() {
            var wrap = v.closest('.video-container');
            if (!wrap || wrap.dataset.fallback === '1') return;
            wrap.dataset.fallback = '1'; wrap.style.paddingBottom = '0'; wrap.style.height = 'auto';
            wrap.innerHTML = '<div style="display:grid;place-items:center;gap:14px;padding:56px 24px;text-align:center;background:linear-gradient(160deg,#7B1E2B,#1A1A1A);border-radius:8px;"><svg width="72" height="72" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="11" fill="none" stroke="#C9A84C" stroke-width="2"/><circle cx="32" cy="24" r="5.5" fill="none" stroke="#C9A84C" stroke-width="2"/><path d="M32 35v20M32 45c-6-2-9-6-9-6M32 49c6-2 9-6 9-6" stroke="#C9A84C" stroke-width="2" fill="none" stroke-linecap="round"/></svg><p style="color:#F2F2F2;margin:0;font-family:\'Playfair Display\',serif;font-size:1.2rem;">Видео-обзор появится здесь</p><p style="color:#C9A84C;margin:0;font-size:.85rem;letter-spacing:.12em;text-transform:uppercase;">Роза от Кутюр</p></div>';
        }
        v.addEventListener('error', fail);
        v.querySelectorAll('source').forEach(function (s) { s.addEventListener('error', fail); });
    });

    /* ---------- МЕДИА-СЛОТЫ ---------- */
    function getMedia() { try { return JSON.parse(localStorage.getItem('rk-media') || '{}'); } catch (e) { return {}; } }
    function applyMedia() {
        var m = getMedia();
        if (m['hero-bg']) {
            var hb = document.querySelector('.hero-bg');
            if (hb) { hb.style.backgroundImage = 'url("' + m['hero-bg'] + '")'; hb.style.opacity = '0.45'; }
        }
        if (m['hero-logo']) {
            var hl = document.querySelector('img.hero-logo');
            if (hl) hl.src = m['hero-logo'];
        }
        var vmap = { 'index.html': 'video-main', 'belye.html': 'video-belye', 'komplekty.html': 'video-komplekty' };
        var vk = vmap[PAGE];
        if (vk && m[vk]) {
            var vc = document.querySelector('.video-container');
            if (vc) {
                var v = vc.querySelector('video');
                if (v) {
                    var s = v.querySelector('source'); if (s) s.remove();
                    v.setAttribute('src', m[vk]);
                    // ИСПРАВЛЕНИЕ: блокируем фолбэк только при успешной загрузке
                    v.addEventListener('loadeddata', function () { vc.dataset.fallback = '1'; }, { once: true });
                    v.addEventListener('error', function () { vc.dataset.fallback = '0'; }, { once: true });
                    try { v.load(); } catch (e) {}
                }
            }
        }
        if (PAGE === 'o-nas.html') {
            var gs = document.querySelectorAll('.gallery-item');
            for (var i = 0; i < 4; i++) {
                var key = 'onas-' + (i + 1);
                if (gs[i] && m[key]) {
                    var ov = gs[i].querySelector('.gallery-overlay');
                    gs[i].innerHTML = '<img src="' + m[key] + '" alt="" style="width:100%;height:100%;object-fit:cover">' + (ov ? ov.outerHTML : '');
                }
            }
        }
        if (PAGE === 'index.html') {
            var cards = document.querySelectorAll('.products-grid .product-card');
            var keys = ['tile-rozy', 'tile-mono', 'tile-belye', 'tile-set'];
            for (var c = 0; c < cards.length && c < 4; c++) {
                if (m[keys[c]]) {
                    var ph = cards[c].querySelector('.product-img');
                    if (ph) ph.innerHTML = '<img src="' + m[keys[c]] + '" alt="" style="width:100%;height:100%;object-fit:cover">';
                }
            }
        }
    }
    window.RKApplyMedia = applyMedia;
    applyMedia();

    /* ---------- ПОЗИЦИИ БЕЛЬЯ/КОМПЛЕКТОВ ---------- */
    (function () {
        var kind = PAGE === 'belye.html' ? 'lingerie' : (PAGE === 'komplekty.html' ? 'set' : null);
        if (!kind) return;
        var store = null;
        try { store = JSON.parse(localStorage.getItem('rk-couture-v1') || 'null'); } catch (e) {}
        if (!store || !store.products) return;
        var grid = document.querySelector('.products-grid');
        if (!grid) return;
        store.products.forEach(function (p) {
            if (p.kind !== kind) return;
            var el = document.createElement('article');
            el.className = 'product-card fade-in visible';
            var img = p.photo
                ? '<img src="' + p.photo + '" alt="" style="width:100%;height:100%;object-fit:cover">'
                : '<div style="display:grid;place-items:center;width:100%;height:100%;background:linear-gradient(160deg,#7B1E2B,#1A1A1A);color:#C9A84C"><svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">' + (kind === 'lingerie' ? '<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/>' : '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/>') + '</svg></div>';
            el.innerHTML =
                '<div class="product-img">' + img + '</div>' +
                '<div class="product-info"><h3 class="product-name">' + esc(p.name) + '</h3>' +
                '<p class="product-desc">' + esc(p.desc || '') + '</p>' +
                '<p class="product-price">' + money(p.price) + '</p>' +
                '<button class="btn-order" data-order="' + esc(p.name) + '">Узнать наличие и заказать</button></div>';
            grid.appendChild(el);
        });
    })();

    var mf = document.querySelector('.map-frame');
    if (mf) {
        var addr = 'Московская область, п.г.т. Мирный, Академика Северина, 13';
        mf.outerHTML =
            '<div style="display:grid;gap:16px;place-items:center;text-align:center;background:var(--color-white);border-radius:8px;box-shadow:var(--shadow-card);padding:44px 26px;margin-top:44px;border-top:3px solid var(--color-gold)">' +
            '<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#7B1E2B" stroke-width="1.6"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>' +
            '<h3 style="margin:0;font-family:var(--font-heading);color:var(--color-bordo);font-size:1.5rem">Академика Северина, 13</h3>' +
            '<p style="margin:0;color:var(--color-gray-dark)">Московская область, п.г.т. Мирный · вход украшен розами<br>Ежедневно 9:00 – 21:00, без перерывов</p>' +
            '<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center">' +
            '<a class="btn-primary" style="padding:12px 26px;font-size:.9rem" target="_blank" rel="noopener" href="https://yandex.ru/maps/?text=' + encodeURIComponent(addr) + '">Открыть в Яндекс Картах</a>' +
            '<a class="btn-secondary" style="padding:12px 26px;font-size:.9rem;color:var(--color-bordo);border-color:var(--color-bordo)" target="_blank" rel="noopener" href="https://yandex.ru/maps/?rtext=' + encodeURIComponent(addr) + '">Построить маршрут</a>' +
            '</div>' +
            '<p style="margin:0;font-size:.78rem;color:var(--color-gray-dark);opacity:.8">Метка магазина появится после регистрации организации в Яндекс Бизнесе.</p>' +
            '</div>';
    }

    var QR_LINKS = { whatsapp: 'https://wa.me/79269642658', instagram: 'https://www.instagram.com/roza.ot.couture', telegram: 'https://t.me/+79269642658' };
    var QR_ICONS = {
        whatsapp: '<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c0 4 2.5 6.5 6.5 6.5l.5-2-2.5-1-1 1c-1.5-.7-2.3-1.5-3-3l1-1-1-2.5z"/></svg>',
        instagram: '<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#E4405F" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="#E4405F" stroke="none"/></svg>',
        telegram: '<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#0088cc" stroke-width="1.7" stroke-linejoin="round"><path d="M21 4L3 11.2l5.4 2L10 19l2.8-3.4 4.6 3.4z"/></svg>'
    };
    document.querySelectorAll('.qr-code').forEach(function (tile) {
        var labelEl = tile.querySelector('.qr-label');
        var key = ((labelEl && labelEl.textContent) || '').trim().toLowerCase();
        var url = QR_LINKS[key]; if (!url) return;
        var box = tile.querySelector('.qr-img');
        if (box && !box.querySelector('img') && !box.children.length) box.innerHTML = QR_ICONS[key] || '';
        tile.style.cursor = 'pointer'; tile.setAttribute('role', 'link'); tile.setAttribute('tabindex', '0');
        function go() { window.open(url, '_blank', 'noopener'); }
        tile.addEventListener('click', go);
        tile.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    function renderPromos() {
        var old = document.querySelector('.promo-stack'); if (old) old.remove();
        var list = []; try { list = JSON.parse(localStorage.getItem('rk-promos') || '[]'); } catch (e) {}
        var now = new Date().toISOString().slice(0, 10);
        var act = list.filter(function (p) { return p.active && (!p.start || now >= p.start) && (!p.end || now <= p.end); }).slice(0, 3);
        if (!act.length) return;
        var stack = document.createElement('div');
        stack.className = 'promo-stack';
        act.forEach(function (p) {
            var bar = document.createElement('div');
            bar.className = 'promo-bar';
            bar.innerHTML = '<span>' + (p.discount ? '<b>−' + esc(p.discount) + '%</b> · ' : '') + '<strong>' + esc(p.title) + '</strong>' + (p.text ? ' — ' + esc(p.text) : '') + '</span><button class="promo-close" aria-label="Скрыть">×</button>';
            bar.querySelector('.promo-close').addEventListener('click', function () {
                bar.remove();
                if (!stack.children.length) stack.remove();
            });
            stack.appendChild(bar);
        });
        document.body.appendChild(stack);
    }
    window.RKRenderPromos = renderPromos;
    renderPromos();

    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();