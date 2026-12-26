/* ============================================================
   РОЗА ОТ КУТЮР — legal.js (исправленная версия)
   ============================================================ */
(function () {
    'use strict';

    var st = document.createElement('style');
    st.textContent =
        '.consent-bar{position:fixed;left:0;right:0;bottom:0;z-index:1300;background:#1A1A1A;color:#F2F2F2;' +
        'padding:14px 18px;display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;' +
        'font-size:.88rem;box-shadow:0 -8px 24px rgba(0,0,0,.4);animation:consentUp .5s ease}' +
        '@keyframes consentUp{from{transform:translateY(120%)}to{transform:translateY(0)}}' +
        '.consent-bar span{max-width:820px;text-align:center}' +
        '.consent-bar a{color:#C9A84C;text-decoration:underline}' +
        '.consent-bar button{background:#C9A84C;color:#1A1A1A;border:none;border-radius:30px;padding:9px 22px;font-weight:700;cursor:pointer;transition:.25s}' +
        '.consent-bar button:hover{background:#fff}';
    document.head.appendChild(st);

    try {
        if (localStorage.getItem('rk-consent') !== '1') {
            var b = document.createElement('div');
            b.className = 'consent-bar';
            b.innerHTML =
                '<span>Мы используем файлы cookie и обрабатываем персональные данные (имя, телефон, адрес доставки) для работы сайта и оформления заказов. Продолжая использовать сайт, вы соглашаетесь с <a href="privacy.html" target="_blank" rel="noopener">политикой конфиденциальности</a> и <a href="privacy.html#terms" target="_blank" rel="noopener">пользовательским соглашением</a>.</span>' +
                '<button type="button">Принять</button>';
            document.body.appendChild(b);

            // ИСПРАВЛЕНИЕ: сдвигаем промо-стек, пока баннер виден
            var promoStack = document.querySelector('.promo-stack');
            if (promoStack) promoStack.style.bottom = '70px';

            b.querySelector('button').addEventListener('click', function () {
                try { localStorage.setItem('rk-consent', '1'); } catch (e) {}
                b.remove();
                if (promoStack) promoStack.style.bottom = '';
            });
        }
    } catch (e) {}

    document.querySelectorAll('footer .footer-grid').forEach(function (g) {
        if (g.querySelector('a[href="privacy.html"]')) return;
        var col = document.createElement('div');
        col.className = 'footer-col';
        col.innerHTML =
            '<h4>Документы</h4><ul class="footer-links">' +
            '<li><a href="privacy.html">Политика конфиденциальности</a></li>' +
            '<li><a href="privacy.html#terms">Пользовательское соглашение</a></li>' +
            '</ul>';
        g.appendChild(col);
    });
})();