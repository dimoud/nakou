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

    /* 5. Λέξεις που σχηματίζονται με την κύλιση: δήλωση και «Πίσω από κάθε υπόθεση, ένας άνθρωπος».
       Με animation-timeline: view() τις κινεί το CSS, εκτός κύριου νήματος. Αλλού, λίγες εγγραφές εδώ. Το κείμενο μένει ολόκληρο για αναγνώστες. */
    var css = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
    document.querySelectorAll('[data-lexeis], .mf-row').forEach(function (el) {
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

    /* 8. Καρουζέλ: κυλούν με το δάχτυλο, χωρίς κώδικα. Εδώ μόνο βέλη, μέτρημα και (data-auto) αργή αλλαγή,
       που σταματά οριστικά με το πρώτο άγγιγμα, πάτημα ή εστίαση. */
    var en = root.lang === 'en';
    var kar = function (t, auto, label) {
        if (!t || t.children.length < 2) return;
        var nav = document.createElement('div'), mk = function (ch, lab) { var b = document.createElement('button'); b.type = 'button'; b.textContent = ch; b.setAttribute('aria-label', lab); return b; };
        var prev = mk('‹', en ? 'Previous' : 'Προηγούμενο'), next = mk('›', en ? 'Next' : 'Επόμενο'), num = document.createElement('span');
        nav.className = 'kar-nav'; num.className = 'kar-n'; num.setAttribute('aria-hidden', 'true');
        nav.appendChild(prev); nav.appendChild(num); nav.appendChild(next); t.parentNode.insertBefore(nav, t.nextSibling);
        t.tabIndex = 0; t.setAttribute('aria-label', label); if (t.tagName !== 'UL') t.setAttribute('role', 'group');
        var N = t.children.length, step = 1, max = 0, k = 0, stopped = reduced || !auto, seen = false, timer = 0;
        var size = function () { step = t.children[1].offsetLeft - t.children[0].offsetLeft || 1; max = t.scrollWidth - t.clientWidth; nav.style.display = max < 8 ? 'none' : ''; mark(); };
        var mark = function () {
            var x = t.scrollLeft; k = x >= max - 4 ? N - 1 : Math.round(x / step);
            num.textContent = (k + 1) + ' / ' + N; prev.disabled = x < 4; next.disabled = x >= max - 4;
        };
        var go = function (d) { var x = t.scrollLeft; t.scrollTo({ left: d > 0 && x >= max - 4 ? 0 : (Math.round(x / step) + d) * step, behavior: reduced ? 'auto' : 'smooth' }); };
        var plan = function () { clearTimeout(timer); if (seen && !stopped && !document.hidden) timer = setTimeout(function () { go(1); plan(); }, auto); };
        var stop = function () { stopped = true; clearTimeout(timer); };
        prev.addEventListener('click', function () { stop(); go(-1); }); next.addEventListener('click', function () { stop(); go(1); });
        ['touchstart', 'pointerdown', 'wheel', 'focusin'].forEach(function (e) { t.addEventListener(e, stop, { passive: true }); });
        t.addEventListener('scroll', frame(mark), { passive: true });
        if ('ResizeObserver' in window) new ResizeObserver(size).observe(t); size();
        if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; plan(); }, { threshold: 0.5 }).observe(t);
        document.addEventListener('visibilitychange', plan);
    };
    kar($('netCases'), 9000, en ? 'Examples of cases' : 'Παραδείγματα υποθέσεων');
    kar(document.querySelector('.rev-track'), 6000, en ? 'Client reviews' : 'Κριτικές πελατών');
    kar($('newsGrid'), 0, en ? 'Legal updates' : 'Νομικές εξελίξεις');
    kar($('linksTrack'), 0, en ? 'Useful links' : 'Χρήσιμοι σύνδεσμοι');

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
