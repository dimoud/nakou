/* themida.js — Ζωντανή Θέμιδα στην πρώτη οθόνη (28/12/2026)
 * Η φωτογραφία μένει αυτούσια: φορτώνει όπως πριν και δεν αλλάζει. Αφού φορτώσει η σελίδα, μπαίνουν από πάνω
 *   α) ο ζυγός και οι δύο δίσκοι, κομμένοι από την ΙΔΙΑ εικόνα, που γέρνουν ελάχιστα και ξαναβρίσκουν ισορροπία,
 *   β) ένας προβολέας που ανάβει απαλά, γυρίζει από τον ζυγό στο πρόσωπο και σβήνει (βλ. fos1, fos2).
 * Αλλάζουν μόνο transform και opacity. Παύση εκτός οθόνης. Με «μείωση κίνησης» ο ζυγός μένει ακίνητος και αλλάζει μόνο ο φωτισμός.
 * Ρυθμίσεις: KLISI (μοίρες ζυγού), AIORISI (μοίρες δίσκων), KINITO (πολλαπλασιαστής στη μικρή οθόνη), KYKLOS (ms ως την ηρεμία), PROVOLEAS (ms κύκλος φωτός). */
(function () {
    'use strict';
    if (window.__PRERENDER) return;
    var foto = document.querySelector('.hero-foto'), eikona = foto && foto.querySelector('img');
    if (!eikona || !eikona.animate || !window.IntersectionObserver || !window.Promise ||
        !(window.CSS && CSS.supports('width', '1cqw'))) return;
    var iremo = matchMedia('(prefers-reduced-motion:reduce)').matches;     /* μένει μόνο ο φωτισμός, χωρίς μετακίνηση */

    var KLISI = 1.5, AIORISI = 1.1, KYKLOS = 24000, KINITO = 1.5, PROVOLEAS = 20000, entasi = 1;
    /* αριστερά, πάνω, πλάτος, ύψος κάθε κομματιού, % της φωτογραφίας (3:2) */
    var FOTEINI = { n: 'themida-k', fonto: [8.4635, 37.9883, 38.0208, 37.1094], aristeros: [8.5286, 41.0156, 14.388, 33.9844], dexios: [32.2917, 41.0156, 14.0625, 33.9844], zygos: [14.3229, 38.0859, 26.3021, 4.2969] };
    var SKOURA = { n: 'themida-ks', fonto: [8.3036, 37.751, 38.3929, 37.751], aristeros: [8.3929, 40.9639, 14.6429, 34.4043], dexios: [32.0536, 40.9639, 14.5536, 34.2704], zygos: [14.1964, 37.8849, 26.5179, 4.6854] };
    var AXONAS = [27.41, 39.65], KRIKOI = { aristeros: [15.66, 40.75], dexios: [39.22, 40.6] };

    var vasi = new URL('.', eikona.src).href, kinito = matchMedia('(max-width:860px)');
    var kiniseis = [], orato = true, seira = 0;

    function kouti(cls, g) {
        var e = document.createElement('span'); e.className = cls;
        if (g) e.style.cssText = 'left:' + g[0] + '%;top:' + g[1] + '%;width:' + g[2] + '%;height:' + g[3] + '%';
        return e;
    }
    function fasi(t, a, b) { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); }
    function deigmata(n, f) { var k = []; for (var i = 0; i <= n; i++) k.push({ transform: f(i / n) }); return k; }
    function paixe(el, kares, ms) { var a = el.animate(kares, { duration: ms, iterations: Infinity }); if (!orato) a.pause(); kiniseis.push(a); }

    /* Ξεκινά και τελειώνει ακριβώς στη θέση της φωτογραφίας, οπότε ο κύκλος δεν έχει ραφή */
    function plati(u) { return fasi(u, 0, .13) * (1 - fasi(u, .68, 1)); }
    function zygos(u) { return entasi * KLISI * plati(u) * Math.sin(2 * Math.PI * 4 * u); }
    function diskos(u, koyklos, ystera) { return entasi * AIORISI * plati(u) * Math.sin(2 * Math.PI * koyklos * u - ystera); }

    /* Προβολέας: η ίδια φωτογραφία ξαναφωτισμένη δύο φορές. Αλλάζει μόνο η διαφάνεια, άρα δεν υπάρχει γραμμή ή άκρη.
     * fos1: ανάβει από ψηλά αριστερά, πάνω στον ζυγό. fos2: γυρίζει στο πρόσωπο, μένει, σβήνει. Μετά ηρεμία. */
    function fos1(u) { return u > .5 ? 0 : fasi(u, .02, .16); }             /* κόβεται όσο το fos2 το καλύπτει ολόκληρο */
    function fos2(u) { return fasi(u, .24, .42) * (1 - fasi(u, .58, .84)); }
    function fosZygou(u) { return fasi(u, .02, .16) * (1 - fasi(u, .24, .42)); }
    function fotise(pou, img, f) {
        var e = kouti('tz-f'), k = []; e.appendChild(img); pou.appendChild(e);
        for (var i = 0; i <= 200; i++) k.push({ opacity: f(i / 200).toFixed(4) });
        paixe(e, k, PROVOLEAS);
    }

    function stise() {
        var g = kinito.matches ? SKOURA : FOTEINI, auti = ++seira;
        entasi = iremo ? 0 : kinito.matches ? KINITO : 1;            /* ίδιες μοίρες σε μικρή εικόνα = αόρατη κίνηση */
        kiniseis.forEach(function (a) { a.cancel(); }); kiniseis = [];
        var palio = foto.querySelector('.tz'); if (palio) palio.remove();
        var eikones = {};
        Promise.all(['fonto', 'aristeros', 'dexios', 'zygos', 'fos1', 'fos2', 'aristeros-fos', 'dexios-fos', 'zygos-fos'].map(function (m) {
            var i = eikones[m] = new Image(); i.alt = ''; i.src = vasi + g.n + '-' + m + '.webp';
            return new Promise(function (ok, oxi) { i.onload = ok; i.onerror = oxi; });
        })).then(function () {
            if (auti !== seira) return;
            var tz = kouti('tz'); tz.setAttribute('aria-hidden', 'true');
            var f = kouti('tz-k', g.fonto); f.appendChild(eikones.fonto); tz.appendChild(f);
            [['fos1', fos1], ['fos2', fos2]].forEach(function (x) { fotise(tz, eikones[x[0]], x[1]); });
            var z = kouti('tz-z'); z.style.transformOrigin = AXONAS[0] + '% ' + AXONAS[1] + '%';
            ['aristeros', 'dexios'].forEach(function (m) {
                var d = kouti('tz-k', g[m]), k = KRIKOI[m];
                d.style.transformOrigin = (k[0] - g[m][0]) / g[m][2] * 100 + '% ' + (k[1] - g[m][1]) / g[m][3] * 100 + '%';
                d.appendChild(eikones[m]); fotise(d, eikones[m + '-fos'], fosZygou); z.appendChild(d);
                paixe(d, deigmata(192, function (u) {       /* ο δίσκος κρέμεται: αναιρεί την κλίση του ζυγού */
                    return 'rotate(' + (diskos(u, m === 'dexios' ? 5 : 4, m === 'dexios' ? .6 : 1) - zygos(u)).toFixed(4) + 'deg)';
                }), KYKLOS);
            });
            var zz = kouti('tz-k', g.zygos); zz.appendChild(eikones.zygos); fotise(zz, eikones['zygos-fos'], fosZygou); z.appendChild(zz); tz.appendChild(z);
            paixe(z, deigmata(192, function (u) { return 'rotate(' + zygos(u).toFixed(4) + 'deg)'; }), KYKLOS);

            foto.appendChild(tz);
            tz.animate([{ opacity: 0 }, { opacity: 1 }], 700);      /* μπαίνει όσο όλα είναι ακόμη στη θέση τους */
        }).catch(function () { /* λείπει κομμάτι: μένει η φωτογραφία */ });
    }

    new IntersectionObserver(function (es) {
        orato = es[es.length - 1].isIntersecting;
        kiniseis.forEach(function (a) { orato ? a.play() : a.pause(); });
    }).observe(foto);
    function arxi() { setTimeout(stise, 1200); if (kinito.addEventListener) kinito.addEventListener('change', stise); }
    if (document.readyState === 'complete') arxi(); else addEventListener('load', arxi);
})();
