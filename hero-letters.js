/**
 * hero-letters.js - όνομα που ανεβαίνει γράμμα-γράμμα, και μία λάμψη στο τέλος
 * ════════════════════════════════════════════════════════════════════════════
 * Προέλευση: vaiosliapis.gr (index.html, ενσωματωμένο σενάριο + .hero-anim, 10/2026).
 *
 * ΣΗΜΑΝΣΗ
 *   <head>  (ΠΡΙΝ από το CSS — βλ. «ασφάλεια» πιο κάτω)
 *     <script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 *       document.documentElement.classList.add('hl-pre');</script>
 *   <h1 class="hl" data-letters>
 *     <span class="hl-line">ΒΑΪΟΣ</span>
 *     <span class="hl-line hl-shine">ΛΙΑΠΗΣ</span>     ← hl-shine: μία χρυσή λάμψη στο τέλος
 *   </h1>
 *   data-step="45"  ms ανάμεσα σε γράμματα (προεπιλογή 45)
 *
 * ΠΡΟΣΒΑΣΙΜΟΤΗΤΑ
 *   Όσο τρέχει, κάθε γραμμή κρατά τη λέξη ολόκληρη σε κρυφό <span class="hl-sr">
 *   και τα γράμματα είναι aria-hidden (αλλιώς ο αναγνώστης διαβάζει «Β. Α. Ϊ. Ο. Σ.»).
 *   ΟΧΙ aria-label σε σκέτο <span>, όπως το πρωτότυπο: το ARIA 1.2 το απαγορεύει σε
 *   στοιχεία χωρίς ρόλο και πολλοί αναγνώστες το αγνοούν. Τα γράμματα
 *   ζωγραφίζονται από το CSS (data-c), άρα στη σελίδα υπάρχει μία φορά το κείμενο.
 *
 * ΑΣΦΑΛΕΙΑ: η κλάση hl-pre κρύβει το όνομα πριν τρέξει το JS (αλλιώς αναβοσβήνει:
 *   ολόκληρο → κενό → γράμμα-γράμμα). Αν το JS δεν τρέξει ποτέ, το CSS το εμφανίζει
 *   μόνο του σε 2,5″. Τίποτα δεν μένει κρυφό για πάντα.
 *
 * ΚΑΘΟΛΙΚΟ: window.HeroLetters = { run(el) }
 * ════════════════════════════════════════════════════════════════════════════ */
(function () {
    'use strict';
    if (window.__PRERENDER) return;                 /* το στατικό HTML κρατά σκέτο το όνομα */
    var root = document.documentElement;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ΖΥΓΙΣΜΑ: σε χωριστά <span> χάνεται το kerning («Γε», «Νά»). Χωρίς αυτή τη διόρθωση το όνομα
       πηδά 4-6 px τη στιγμή που ξαναγίνεται σκέτο κείμενο (nakou, 18/12/2026). Μετριέται η θέση κάθε
       γράμματος στο ενιαίο κείμενο και δίνεται σε κάθε <span> η διαφορά, σε em. */
    function thesis(ln) {
        var t = ln.firstChild, out = [], i, r;
        if (!t || t.nodeType !== 3 || ln.childNodes.length > 1) return out;
        r = document.createRange();
        for (i = 0; i < t.length; i++) { r.setStart(t, i); r.setEnd(t, i + 1); out.push(r.getBoundingClientRect().left); }
        var x0 = ln.getBoundingClientRect();
        return out.map(function (v) { return v - x0.left; }).concat(x0.width);
    }
    function zygisma(ln, sp, x, fs) {
        if (x.length !== sp.length + 1) return;
        var w = sp.map(function (s) { return s.getBoundingClientRect ? parseFloat(getComputedStyle(s).width) : 0; }), at = 0;
        sp.forEach(function (s, i) { var d = x[i] - at; s.style.marginLeft = (d / fs).toFixed(4) + 'em'; at = x[i] + w[i]; });
        sp[sp.length - 1].style.marginRight = ((x[sp.length] - at) / fs).toFixed(4) + 'em';
    }

    function run(el) {
        if (!el || el.__hl) return; el.__hl = true;
        el.classList.remove('hl-run', 'hl-done');   /* αν είχαν μείνει στο προαποδομένο HTML */
        if (reduced) { el.classList.add('hl-done'); return; }
        var step = parseInt(el.getAttribute('data-step'), 10) || 45;
        var lines = el.querySelectorAll('.hl-line'); if (!lines.length) lines = [el];
        var k = 0, meta = [];
        Array.prototype.forEach.call(lines, function (ln) {
            var txt = ln.textContent;
            var x = thesis(ln), fs = parseFloat(getComputedStyle(ln).fontSize) || 1, sp = [];
            ln.setAttribute('data-hl-text', txt);
            ln.textContent = '';
            var sr = document.createElement('span'); sr.className = 'hl-sr'; sr.textContent = txt; ln.appendChild(sr);
            /* Array.from: σωστά και με συνδυασμένους χαρακτήρες (Ϊ γραμμένο ως Ι + ̈) */
            Array.from(txt.normalize('NFC')).forEach(function (ch) {
                var s = document.createElement('span');
                s.className = 'hl-ch'; s.setAttribute('aria-hidden', 'true');
                s.style.setProperty('--i', k++);
                s.setAttribute('data-c', ch === ' ' ? '\u00a0' : ch);   /* το γράμμα το ζωγραφίζει το CSS: κανένα διπλό κείμενο στη σελίδα */
                ln.appendChild(s); sp.push(s);
            });
            meta.push([ln, sp, x, fs]);
        });
        el.style.setProperty('--hl-step', step + 'ms');
        el.classList.add('hl-run');
        meta.forEach(function (m) { zygisma.apply(null, m); });
        /* τέλος = καθυστέρηση εκκίνησης + τελευταίο γράμμα + διάρκεια ενός γράμματος */
        setTimeout(function () {
            /* Τα γράμματα ΜΕΝΟΥΝ όπως είναι: κάθε εναλλαγή εδώ φαινόταν σαν τίναγμα. Σκέτο κείμενο
               ξαναγίνεται μόνο η γραμμή με λάμψη, που το χρειάζεται για το background-clip. */
            Array.prototype.forEach.call(lines, function (ln) {
                if (ln.classList.contains('hl-shine')) { ln.textContent = ln.getAttribute('data-hl-text'); ln.classList.add('hl-plain'); }
                ln.removeAttribute('data-hl-text');
            });
            el.classList.add('hl-done');
        }, 250 + k * step + 900 + 100);
    }

    function boot() {
        var els = document.querySelectorAll('[data-letters]');
        function go() { root.classList.remove('hl-pre'); Array.prototype.forEach.call(els, run); }
        /* πρώτα η γραμματοσειρά του ονόματος, μετά η κίνηση: αλλιώς αλλάζει σχέδιο στη μέση. Το πολύ 1,5″ αναμονή. */
        if (!els.length || reduced || !document.fonts || !document.fonts.load) return go();
        var c = getComputedStyle(els[0]), done = 0, once = function () { if (!done) { done = 1; go(); } };
        setTimeout(once, 1500);
        document.fonts.load(c.fontStyle + ' ' + c.fontWeight + ' 40px ' + c.fontFamily, els[0].textContent).then(once, once);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
    window.HeroLetters = { run: run };
})();
