/* ============================================================
   РОЗА ОТ КУТЮР — gallery.js
   Лайтбокс для фото: клик по .gallery-item / [data-lightbox]
   Стрелки, клавиатура, счётчик, блокировка скролла
   ============================================================ */
(function () {
    'use strict';

    var items = [];
    var index = 0;
    var box = null, img = null, cap = null, count = null;

    function collect() {
        items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item img, [data-lightbox]'));
    }

    function build() {
        box = document.createElement('div');
        box.className = 'lightbox';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.innerHTML =
            '<button class="lb-close" aria-label="Закрыть">&times;</button>' +
            '<button class="lb-prev" aria-label="Предыдущее">&#10094;</button>' +
            '<figure class="lb-stage"><img alt=""><figcaption class="lb-cap"></figcaption></figure>' +
            '<button class="lb-next" aria-label="Следующее">&#10095;</button>' +
            '<span class="lb-count"></span>';
        document.body.appendChild(box);
        img = box.querySelector('img');
        cap = box.querySelector('.lb-cap');
        count = box.querySelector('.lb-count');
        box.querySelector('.lb-close').addEventListener('click', close);
        box.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
        box.querySelector('.lb-next').addEventListener('click', function () { step(1); });
        box.addEventListener('click', function (e) { if (e.target === box) close(); });
        document.addEventListener('keydown', function (e) {
            if (!box.classList.contains('open')) return;
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowLeft') step(-1);
            if (e.key === 'ArrowRight') step(1);
        });
    }

    function show(i) {
        index = (i + items.length) % items.length;
        var src = items[index];
        img.src = src.currentSrc || src.src;
        img.alt = src.alt || '';
        cap.textContent = src.getAttribute('data-caption') || src.alt || '';
        count.textContent = (index + 1) + ' / ' + items.length;
    }
    function step(d) { show(index + d); }

    function open(i) {
        if (!box) build();
        collect();
        if (!items.length) return;
        show(i);
        box.classList.add('open');
        document.body.classList.add('lb-lock');
    }
    function close() {
        if (!box) return;
        box.classList.remove('open');
        document.body.classList.remove('lb-lock');
    }

    document.addEventListener('click', function (e) {
        var t = e.target.closest('.gallery-item img, [data-lightbox]');
        if (!t) return;
        e.preventDefault();
        collect();
        open(items.indexOf(t));
    });
})();