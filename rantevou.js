/**
 * rantevou.js — ραντεβού με ελεύθερες ώρες από το Apps Script (Code.gs)
 * ────────────────────────────────────────────────────────────────────────────
 * Ρύθμιση: config.js → google { api: '<διεύθυνση /exec>', kleidi: '…' }.
 * Χωρίς api δεν κάνει τίποτα: η φόρμα κρατά το απλό «αίτημα ραντεβού».
 *   Rantevou.live                 υπάρχει σύνδεση;
 *   Rantevou.post(f, δεδομένα)    κλήση (υπόσχεση με JSON)
 *   Rantevou.picker(el, επιλογές) λωρίδα ημερών + ώρες· .value() → {imerominia, ora} ή null
 * ──────────────────────────────────────────────────────────────────────────── */
(function () {
  var G = (window.SITE_CONFIG && window.SITE_CONFIG.google) || {};
  var DAYS = { el: ['Κυρ', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
  var FULL = { el: ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
  var TX = {
    el: { load: 'Φόρτωση ελεύθερων ωρών…', day: 'Διαλέξτε ημέρα', time: 'Διαλέξτε ώρα', none: 'Δεν υπάρχουν ελεύθερες ώρες σε αυτές τις ημέρες. Δείτε τις επόμενες.', prev: 'Προηγούμενες', next: 'Επόμενες', fail: 'Οι ώρες δεν φορτώθηκαν. Δοκιμάστε ξανά ή καλέστε μας στο ', again: 'Δοκιμάστε ξανά', zone: 'Οι ώρες είναι ώρα Ελλάδας.' },
    en: { load: 'Loading available times…', day: 'Choose a day', time: 'Choose a time', none: 'No available times on these days. Try the next ones.', prev: 'Previous', next: 'Next', fail: 'Times could not be loaded. Try again or call us on ', again: 'Try again', zone: 'All times are Greek time (Athens).' }
  };
  function lang() { return (document.documentElement.lang || 'el').slice(0, 2) === 'en' ? 'en' : 'el'; }
  function d(iso) { var p = iso.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function add(iso, n) { var x = d(iso); x.setDate(x.getDate() + n); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  /* Επισκέπτης σε άλλη ζώνη ώρας (π.χ. ομογενής): να μην περάσει την ώρα για δική του */
  function xeni() { try { var n = new Date(), f = function (z) { return n.toLocaleString('en-GB', { timeZone: z, day: '2-digit', hour: '2-digit', minute: '2-digit' }); }; return f('Europe/Athens') !== f(undefined); } catch (e) { return false; } }
  function dm(iso) { var p = iso.split('-'); return +p[2] + '/' + +p[1]; }
  function timed(url, opt) {
    var c = window.AbortController ? new AbortController() : null, t = c && setTimeout(function () { c.abort(); }, 45000);
    if (c) opt.signal = c.signal;
    return fetch(url, opt).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { clearTimeout(t); return j; }, function (e) { clearTimeout(t); throw e; });
  }
  /* Η Google απαντά σε 1–2″, αλλά σπάνια μία κλήση κολλάει 20″ (μετρημένο 17/12/2026). Αν αργήσει ή αποτύχει, φεύγει δεύτερη ίδια
     και κρατιέται όποια απαντήσει πρώτη. ΜΟΝΟ για αναγνώσεις και για εγγραφές που ο διακομιστής αναγνωρίζει ως ίδιες. */
  function twice(fn, ms) {
    return new Promise(function (ok, no) {
      var trexoun = 0, defteri = false, t = setTimeout(xana, ms || 5000);
      function xana() { if (defteri) return; defteri = true; clearTimeout(t); pame(); }
      function pame() { trexoun++; fn().then(function (j) { clearTimeout(t); ok(j); }, function (e) { trexoun--; if (!defteri) setTimeout(xana, 700); else if (!trexoun) no(e); }); }
      pame();
    });
  }
  function get(q) { q.k = G.kleidi; var u = G.api + '?' + Object.keys(q).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&'); return twice(function () { return timed(u, {}); }); }
  /* Εγγραφές: η απάντηση έρχεται μόλις γραφτεί το ραντεβού (grigora). Email και ημερολόγιο ξεκινούν με δεύτερη κλήση που φεύγει
     ακόμη κι αν κλείσει η σελίδα (keepalive)· αν χαθεί κι αυτή, τα στέλνει ο ωριαίος χρονοδιακόπτης. */
  function post(f, o) {
    var read = f === 'fere' || (f === 'p' && /^(ola|wres)$/.test(o && o.fn));
    o = o || {}; o.f = f; o._key = G.kleidi; if (!read) o.grigora = 1;
    var send = function (x) { return { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(x), keepalive: !read }; };
    if (read) return twice(function () { return timed(G.api, send(o)); });
    var go = function () { return timed(G.api, send(o)); };
    return (f === 'kratisi' || (f === 'p' && o.fn === 'katastasi') ? twice(go, 9000) : go()).then(function (j) { if (j.oura) fetch(G.api, send({ f: 'oura', id: j.oura, _key: G.kleidi })).catch(function () { /* ο χρονοδιακόπτης */ }); return j; });
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function picker(root, opt) {
    var t = TX[lang()], first = '', apo = '', days = [], max = '', day = '', hour = '', req = 0, mem = {};
    var fetchDays = opt.fetch || function (topos, from) { return get({ f: 'wres', topos: topos, apo: from, imeres: 14 }); };
    root.classList.add('rv'); root.textContent = '';
    var head = el('p', 'rv-head'), strip = el('div', 'rv-days'), nav = el('div', 'rv-nav'), hours = el('div', 'rv-hours'), msg = el('p', 'rv-msg');
    var prev = el('button', 'rv-go', '‹ ' + t.prev), next = el('button', 'rv-go', t.next + ' ›');
    prev.type = next.type = 'button'; nav.appendChild(prev); nav.appendChild(next);
    msg.setAttribute('role', 'status'); hours.setAttribute('role', 'group'); hours.setAttribute('aria-label', t.time); strip.setAttribute('role', 'group'); strip.setAttribute('aria-label', t.day);
    [head, strip, nav, msg, hours].forEach(function (x) { root.appendChild(x); });
    if (xeni()) root.insertBefore(el('p', 'rv-zone', t.zone), strip);
    prev.addEventListener('click', function () { var n = add(apo, -14); load(n < first ? first : n); });
    next.addEventListener('click', function () { load(add(apo, 14)); });
    function changed() { if (opt.onChange) opt.onChange(api.value()); }
    function load(from) {
      var my = ++req; day = hour = ''; changed();
      strip.textContent = hours.textContent = ''; nav.hidden = true; head.textContent = t.day; msg.textContent = t.load;
      /* ό,τι φορτώθηκε πριν από λιγότερο από 2 λεπτά δεν ξαναζητείται (αλλαγή πόλης, προηγούμενες ημέρες) */
      var key = opt.topos() + '|' + (from || ''), m = mem[key];
      (m && Date.now() - m.t < 120000 ? Promise.resolve(m.j) : fetchDays(opt.topos(), from || '')).then(function (j) {
        if (j.ok && (!m || m.j !== j)) mem[key] = { t: Date.now(), j: j };
        if (my !== req) return;
        if (!j.ok) throw new Error(j.kod);
        days = j.imeres; max = j.max; apo = days[0].imerominia; if (!first) first = apo;
        msg.textContent = ''; nav.hidden = false; prev.disabled = apo <= first; next.disabled = add(apo, 14) > max;
        draw();
      }).catch(function () {
        if (my !== req) return;
        msg.textContent = t.fail + (((window.SITE_CONFIG || {}).contact || {}).phone || '') + '. '; var b = el('button', 'rv-go', t.again); b.type = 'button'; b.addEventListener('click', function () { load(from); }); msg.appendChild(b);
      });
    }
    function draw() {
      var open = days.filter(function (x) { return x.wres.length; });
      strip.textContent = ''; if (!open.length) { msg.textContent = t.none; return; }
      open.forEach(function (x) {
        var b = el('button', 'rv-day'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.dataset.d = x.imerominia;
        b.setAttribute('aria-label', FULL[lang()][d(x.imerominia).getDay()] + ' ' + dm(x.imerominia));
        b.appendChild(el('span', '', DAYS[lang()][d(x.imerominia).getDay()])); b.appendChild(el('b', '', dm(x.imerominia)));
        b.addEventListener('click', function () { pick(x); }); strip.appendChild(b);
      });
      pick(open[0]);
    }
    function pick(x) {
      day = x.imerominia; hour = ''; changed();
      strip.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.d === day)); });
      hours.textContent = '';
      x.wres.forEach(function (h) {
        var b = el('button', 'rv-hour', h); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () { hour = h; hours.querySelectorAll('button').forEach(function (q) { q.setAttribute('aria-pressed', String(q === b)); }); msg.textContent = ''; changed(); });
        hours.appendChild(b);
      });
    }
    var api = { value: function () { return day && hour ? { imerominia: day, ora: hour } : null; }, reload: function (nea) { if (nea) mem = {}; first = ''; load(''); }, stale: function () { var m = mem[opt.topos() + '|']; return !m || Date.now() - m.t > 300000; }, ask: function () { msg.textContent = t.time + '.'; } };
    return api;
  }
  window.Rantevou = { live: !!G.api, post: post, picker: picker, lang: lang,
    date: function (iso) { var p = iso.split('-'); return FULL[lang()][d(iso).getDay()] + ' ' + +p[2] + '/' + +p[1] + '/' + p[0]; } };
})();
