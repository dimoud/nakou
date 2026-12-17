/**
 * animations.js — κίνηση και μικρές συμπεριφορές (ιστότοπος Νάκου)
 * ════════════════════════════════════════════════════════════════════════════
 * Φορτώνει ΜΕΤΑ το site-init.js και το i18n.js (βλέπει ό,τι χτίστηκε).
 * Με prefers-reduced-motion: καμία κίνηση· τα περιεχόμενα εμφανίζονται αμέσως.
 * Τίποτα εδώ δεν γράφει περιεχόμενο — μόνο κλάσεις, στυλ και συμβάντα.
 * ════════════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';
    if (window.__PRERENDER) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia('(pointer: fine)').matches;
    var root = document.documentElement;
    function $(id) { return document.getElementById(id); }
    function onScroll(fn) { window.addEventListener('scroll', fn, { passive: true }); fn(); }
    function frame(fn) { var r = 0; return function () { cancelAnimationFrame(r); r = requestAnimationFrame(fn); }; }

    var y = document.getElementById('ecYear');
    if (y) y.textContent = new Date().getFullYear();

    /* 1. Εμφάνιση με την κύλιση ([data-reveal] → .visible) */
    var rev = document.querySelectorAll('[data-reveal]');
    if (reduced || !('IntersectionObserver' in window)) {
        rev.forEach(function (e) { e.classList.add('visible'); });
    } else {
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
        }, { threshold: 0, rootMargin: '0px 0px 12% 0px' });
        rev.forEach(function (e) { io.observe(e); });
    }

    /* 2. Μενού: συμπαγές μετά από 60px · μπάρα προόδου · κουμπί «επάνω» */
    var nav = $('nav'), bar = $('progress'), top = $('backToTop');
    /* το ύψος της σελίδας μετριέται μόνο όταν αλλάζει, όχι σε κάθε καρέ κύλισης */
    var pageH = 0, meter = function () { pageH = root.scrollHeight - root.clientHeight; };
    meter(); window.addEventListener('load', meter);
    if ('ResizeObserver' in window) new ResizeObserver(meter).observe(document.body);
    onScroll(frame(function () {
        var s = window.scrollY, h = pageH;
        if (nav) nav.classList.toggle('solid', s > 60);
        if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? s / h : 0) + ')';
        if (top) { top.classList.toggle('show', s > 500); top.classList.toggle('telos', s > h - 80); }
    }));
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });

    /* 4. Παράλλαξη πρώτης οθόνης (μόνο με ποντίκι) */
    var inner = $('heroInner'), embBg = document.querySelector('.hero-emblem-bg');
    if (fine && !reduced && inner) {
        onScroll(frame(function () {
            var s = window.scrollY, vh = window.innerHeight;
            if (s > vh * 1.25) return;
            var p = Math.min(s / vh, 1);
            inner.style.transform = 'translateY(' + (s * 0.3) + 'px)';
            inner.style.opacity = String(Math.max(0, 1 - p * 1.3));
            if (embBg) embBg.style.transform = 'translate(-50%, calc(-46% + ' + (s * 0.14) + 'px)) scale(' + (1 + p * 0.14) + ')';
        }));
    }

    /* 5. Λέξεις που σχηματίζονται με την κύλιση: «Πίσω από κάθε υπόθεση, ένας άνθρωπος».
       Με animation-timeline: view() τις κινεί το CSS, εκτός κύριου νήματος. Αλλού, λίγες εγγραφές εδώ. Το κείμενο μένει ολόκληρο για αναγνώστες. */
    var css = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
    document.querySelectorAll('[data-lexeis]').forEach(function (el) {
        if (reduced) return;
        var txt = el.textContent.trim(), ws = txt.split(/\s+/), sp = [];
        el.textContent = ''; el.setAttribute('data-lexeis', ''); el.style.setProperty('--n', ws.length);
        var sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = txt; el.appendChild(sr);
        ws.forEach(function (wd, i) {
            var s = document.createElement('span'); s.className = 'lx'; s.setAttribute('aria-hidden', 'true');
            s.style.setProperty('--i', i); s.textContent = wd; el.appendChild(s); el.appendChild(document.createTextNode(' ')); sp.push(s);
        });
        if (css) return;
        var near = false;
        new IntersectionObserver(function (es) { near = es[0].isIntersecting; if (near) draw(); }, { rootMargin: '10% 0px' }).observe(el);
        var draw = function () {
            if (!near) return;
            var r = el.getBoundingClientRect(), vh = window.innerHeight, p = (vh - r.top) / (vh + r.height);
            sp.forEach(function (s, i) { s.style.setProperty('--o', Math.max(0, Math.min(1, (p - 0.08 - i / sp.length * 0.24) / 0.12)).toFixed(3)); });
        };
        window.addEventListener('scroll', frame(draw), { passive: true });
    });
    /* τα στοιχεία της μπαίνουν από δεξιά, ένα ένα */
    var bio = $('aboutPoints');
    if (bio) {
        if (reduced || !('IntersectionObserver' in window)) bio.classList.add('fly');
        else { var bo = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { bio.classList.add('fly'); bo.disconnect(); } }, { threshold: 0.15 }); bo.observe(bio); }
    }

    /* 6. Υπηρεσίες: ακορντεόν (ένα ανοιχτό τη φορά) */
    document.querySelectorAll('.svc-row').forEach(function (b) {
        b.addEventListener('click', function () {
            var item = b.closest('.svc-item'), open = !item.classList.contains('svc-open');
            document.querySelectorAll('.svc-item.svc-open').forEach(function (o) {
                o.classList.remove('svc-open'); o.querySelector('.svc-row').setAttribute('aria-expanded', 'false');
            });
            item.classList.toggle('svc-open', open);
            b.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    });

    /* 7. Πορεία: το βήμα στη μέση της οθόνης φωτίζεται */
    var js = document.querySelectorAll('.journey-step'), jn = document.querySelectorAll('.jc-n'), jb = document.querySelector('.jc-bar span');
    if (js.length && 'IntersectionObserver' in window) {
        var setStep = function (i) {
            js.forEach(function (e, k) { e.classList.toggle('on', k === i); });
            jn.forEach(function (e, k) { e.classList.toggle('on', k === i); });
            if (jb) jb.style.transform = 'scaleY(' + ((i + 1) / js.length) + ')';
        };
        var jo = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting) setStep(+e.target.getAttribute('data-i')); });
        }, { rootMargin: '-45% 0px -45% 0px' });
        js.forEach(function (e) { jo.observe(e); });
    }

    /* 8. Καρουζέλ: κινούνται μόνα τους, κάρτα κάρτα, όσο φαίνονται. Σύρονται με δάχτυλο ή ποντίκι· τότε περιμένουν και συνεχίζουν. */
    var en = root.lang === 'en';
    var kar = function (t, auto, label) {
        if (!t || t.children.length < 2) return;
        t.tabIndex = 0; t.setAttribute('aria-label', label); if (t.tagName !== 'UL') t.setAttribute('role', 'group');
        var step = 1, max = 0, dir = 1, seen = false, over = false, timer = 0, x0 = null, s0 = 0, moved = false;
        var size = function () { step = t.children[1].offsetLeft - t.children[0].offsetLeft || 1; max = t.scrollWidth - t.clientWidth; };
        /* μία κάρτα τη φορά· στην άκρη γυρίζει προς τα πίσω */
        var go = function () {
            var x = t.scrollLeft; if (max < 8) return;
            if (x >= max - 4) dir = -1; else if (x < 4) dir = 1;
            t.scrollTo({ left: (Math.round(x / step) + dir) * step, behavior: 'smooth' });
        };
        var plan = function (ms) { clearTimeout(timer); if (!reduced && auto && seen && !over && !document.hidden) timer = setTimeout(function () { go(); plan(auto); }, ms || auto); };
        var pause = function () { plan(auto + 3000); };
        ['touchstart', 'touchmove', 'touchend', 'wheel', 'keydown'].forEach(function (e) { t.addEventListener(e, pause, { passive: true }); });
        t.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { over = true; plan(); } });
        t.addEventListener('pointerleave', function () { over = false; plan(); });
        t.addEventListener('focusin', function () { if (t.matches(':focus-visible') || t.querySelector(':focus-visible')) { over = true; plan(); } });
        t.addEventListener('focusout', function () { over = false; plan(); });
        /* με το ποντίκι: κράτα και σύρε */
        t.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && e.button === 0) { x0 = e.clientX; s0 = t.scrollLeft; moved = false; } });
        window.addEventListener('pointermove', function (e) {
            if (x0 === null) return;
            if (!moved && Math.abs(e.clientX - x0) < 6) return;
            moved = true; t.classList.add('syrsimo'); t.scrollLeft = s0 - (e.clientX - x0);
        }, { passive: true });
        window.addEventListener('pointerup', function () {
            if (x0 === null) return; x0 = null; if (!moved) return;
            t.scrollTo({ left: Math.round(t.scrollLeft / step) * step, behavior: reduced ? 'auto' : 'smooth' });
            setTimeout(function () { t.classList.remove('syrsimo'); }, 450);
        });
        t.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
        t.addEventListener('dragstart', function (e) { e.preventDefault(); });
        if ('ResizeObserver' in window) new ResizeObserver(size).observe(t); size();
        if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; plan(Math.min(auto, 2500)); }, { threshold: 0.4 }).observe(t);
        document.addEventListener('visibilitychange', function () { plan(); });
    };
    kar($('netCases'), 6500, en ? 'Examples of cases' : 'Παραδείγματα υποθέσεων');
    kar(document.querySelector('.rev-track'), 4000, en ? 'Client reviews' : 'Κριτικές πελατών');
    kar($('newsGrid'), 5000, en ? 'Legal updates' : 'Νομικές εξελίξεις');
    kar($('linksTrack'), 3000, en ? 'Useful links' : 'Χρήσιμοι σύνδεσμοι');

    /* 9. Παραδείγματα: όποια κάρτα φαίνεται, το φως κατεβαίνει από ερώτηση σε ερώτηση */
    var cards = document.querySelectorAll('.net-case');
    if (reduced || !('IntersectionObserver' in window)) cards.forEach(function (c) { c.classList.add('on'); });
    else { var co = new IntersectionObserver(function (es) { es.forEach(function (e) {
        /* σβήνει μόνο αν βγει από το πλάι ή εντελώς από την οθόνη, όχι όσο διαβάζεται μισή */
        var r = e.boundingClientRect, W = window.innerWidth;
        if (e.intersectionRatio >= 0.55) e.target.classList.add('on');
        else if (!e.isIntersecting || r.left > W * 0.7 || r.right < W * 0.3) e.target.classList.remove('on');
    }); }, { threshold: [0, 0.55] }); cards.forEach(function (c) { co.observe(c); }); }

    /* 10. Συνεχείς κινήσεις σε παύση όταν η ενότητα δεν φαίνεται */
    if ('IntersectionObserver' in window) {
        var pio = new IntersectionObserver(function (es) {
            es.forEach(function (e) { e.target.classList.toggle('anim-off', !e.isIntersecting); });
        }, { rootMargin: '10% 0px' });
        document.querySelectorAll('.marquee').forEach(function (e) { pio.observe(e); });
    }
})();
