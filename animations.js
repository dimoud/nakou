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
    /* 5α. «περίπλοκος» και «όχι»: χωρίζονται σε γράμματα, η κίνηση είναι CSS και τρέχει μόνο όσο φαίνονται */
    var mf = document.querySelectorAll('.mf-row strong');
    if (mf.length > 1) {
        var k = 0, MX = [.1, -.22, .3, -.16, .2, -.3, .14, -.2, .26, -.12], MY = [-.34, .3, -.18, .4, -.42, .22, -.3, .36, -.2, .28], MR = [-38, 52, -24, 70, -60, 34, -48, 26, -70, 44];
        mf.forEach(function (el) {
            var w = el.textContent, sw = document.createElement('span'); sw.className = 'sr-only'; sw.textContent = w; el.textContent = ''; el.appendChild(sw);
            w.split('').forEach(function (c, i) {
                var g = document.createElement('span'), n = i % 10; g.className = 'mf-g'; g.setAttribute('aria-hidden', 'true'); g.textContent = c;
                g.style.cssText = '--k:' + (k++) + ';--mx:' + MX[n] + 'em;--my:' + MY[n] + 'em;--mr:' + MR[n] + 'deg'; el.appendChild(g);
            });
        });
        var mt = mf[0].parentNode.parentNode;
        if (!reduced && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { mt.classList.toggle('mf-on', es[0].isIntersecting); }, { threshold: 0.2 }).observe(mt);
    }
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

    /* 8. Καρουζέλ: κινούνται μόνα τους όσο φαίνονται (κριτικές, νέα, σύνδεσμοι συνεχόμενα, παραδείγματα κάρτα κάρτα). Σύρονται με δάχτυλο ή ποντίκι· τότε περιμένουν και συνεχίζουν. */
    var en = root.lang === 'en';
    var kar = function (t, how, label) {
        if (!t || t.children.length < 2) return;
        t.tabIndex = 0; t.setAttribute('aria-label', label); if (t.tagName !== 'UL') t.setAttribute('role', 'group');
        /* how.roi = συνεχής αργή κύλιση (px/s) σε ατέλειωτη λούπα, how.dir = φορά (1 προς τα αριστερά, -1 προς τα δεξιά) · how.vima = μία κάρτα κάθε τόσα ms.
           Γράφουμε εμείς το scrollLeft: το scrollTo({behavior:'smooth'}) με scroll-snap δεν κινείται σε όλα τα κινητά.
           Με «Μείωση κίνησης» οι κάρτες αλλάζουν χωρίς ολίσθηση. */
        var roi = reduced ? 0 : how.roi || 0, vima = how.vima || 5000;
        var step = 1, max = 0, W = 0, dir = how.dir || 1, pos = 0, last = 0, raf = 0, timer = 0, seen = false, held = false, over = false, x0 = null, s0 = 0, moved = false;
        /* λούπα: οι κάρτες επαναλαμβάνονται πριν και μετά τις αρχικές και η θέση γυρίζει κατά ένα πλήρες σετ (W), χωρίς να φαίνεται */
        var N = t.children.length, set = [].slice.call(t.children);
        var copy = function (before) {
            var f = document.createDocumentFragment();
            set.forEach(function (c) {
                var k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true');
                k.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; }); f.appendChild(k);
            });
            t.insertBefore(f, before ? t.firstChild : null);
        };
        if (roi) { t.classList.add('kar-roi'); copy(true); copy(false); }
        var wrap = function () {
            if (!W) return 0;
            var a = t.scrollLeft, d = a < W * 0.5 ? W : a >= W * 1.5 ? -W : 0;
            if (d) { t.scrollLeft = a + d; pos += d; s0 += d; }
            return d;
        };
        var size = function () {
            step = t.children[1].offsetLeft - t.children[0].offsetLeft || 1;
            if (roi) {
                var w = t.children[N].offsetLeft - t.children[0].offsetLeft; if (!w) return;
                while (t.children.length * w / N < w * 1.5 + t.clientWidth) copy(false);
                if (w !== W) { var q = W ? t.scrollLeft / W : 1 + step * 0.4 / w; W = w; pos = t.scrollLeft = q * w; }
            }
            max = t.scrollWidth - t.clientWidth;
        };
        var halt = function () { cancelAnimationFrame(raf); raf = 0; clearTimeout(timer); t.classList.remove('kar-go'); };
        var free = function () { return seen && !held && !over && !document.hidden && max > 8; };
        var drift = function (now) {
            var dt = Math.min(50, now - last); last = now; pos += dir * roi * dt / 1000;
            if (pos >= W * 1.5) pos -= W; else if (pos < W * 0.5) pos += W;
            t.scrollLeft = pos; raf = requestAnimationFrame(drift);
        };
        var next = function () {
            var a = t.scrollLeft; if (a >= max - 4) dir = -1; else if (a < 4) dir = 1;
            var b = Math.max(0, Math.min(max, (Math.round(a / step) + dir) * step)), t0 = performance.now();
            if (reduced) { t.scrollLeft = b; return run(vima); }
            t.classList.add('kar-go');
            (function f(now) {
                var p = Math.max(0, Math.min(1, (now - t0) / 700)), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
                t.scrollLeft = a + (b - a) * e;
                if (p < 1) raf = requestAnimationFrame(f); else { raf = 0; t.classList.remove('kar-go'); run(vima); }
            })(t0);
        };
        var run = function (ms) {
            halt(); if (!free()) return;
            timer = setTimeout(function () {
                if (!free()) return;
                if (roi) { pos = t.scrollLeft; last = performance.now(); raf = requestAnimationFrame(drift); } else next();
            }, ms);
        };
        /* ο επισκέπτης έχει πάντα προτεραιότητα: σταματά στο άγγιγμα, συνεχίζει 2,5″ αφού ηρεμήσει */
        t.addEventListener('touchstart', function () { held = true; halt(); }, { passive: true });
        ['touchend', 'touchcancel'].forEach(function (e) { t.addEventListener(e, function () { held = false; run(2500); }, { passive: true }); });
        ['wheel', 'keydown'].forEach(function (e) { t.addEventListener(e, function () { run(2500); }, { passive: true }); });
        t.addEventListener('scroll', function () { if (roi && !raf) wrap(); if (!raf && !held) run(Math.max(2500, roi ? 0 : vima)); }, { passive: true });
        t.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { over = true; halt(); } });
        t.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { over = false; run(600); } });
        t.addEventListener('focusin', function () { if (t.querySelector(':focus-visible') || t.matches(':focus-visible')) { over = true; halt(); } });
        t.addEventListener('focusout', function () { over = false; run(1500); });
        /* με το ποντίκι: κράτα και σύρε */
        t.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && e.button === 0) { x0 = e.clientX; s0 = t.scrollLeft; moved = false; } });
        window.addEventListener('pointermove', function (e) {
            if (x0 === null) return;
            if (!moved && Math.abs(e.clientX - x0) < 6) return;
            moved = true; t.classList.add('syrsimo'); t.scrollLeft = s0 - (e.clientX - x0);
        }, { passive: true });
        window.addEventListener('pointerup', function () { if (x0 === null) return; x0 = null; t.classList.remove('syrsimo'); });
        t.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
        t.addEventListener('dragstart', function (e) { e.preventDefault(); });
        if ('ResizeObserver' in window) new ResizeObserver(size).observe(t); size(); window.addEventListener('load', size);
        var io = new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; if (seen) run(roi ? 300 : vima / 2); else halt(); }, { threshold: 0.15 }); io.observe(t);
        document.addEventListener('visibilitychange', function () { run(600); });
    };
    kar($('netCases'), { vima: 6500 }, en ? 'Examples of cases' : 'Παραδείγματα υποθέσεων');
    kar(document.querySelector('.rev-track'), { roi: 34, vima: 4000 }, en ? 'Client reviews' : 'Κριτικές πελατών');
    kar($('newsGrid'), { roi: 30, dir: -1, vima: 5000 }, en ? 'Legal updates' : 'Νομικές εξελίξεις');
    kar($('linksTrack'), { roi: 34, vima: 3000 }, en ? 'Useful links' : 'Χρήσιμοι σύνδεσμοι');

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
