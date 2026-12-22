/**
 * contact-form.js — φόρμα προς Google Apps Script                       — v2
 * ──────────────────────────────────────────────────────────────────────────
 *   1. Ανάπτυξη του Apps Script ως Web App (Execute as: Me, Access: Anyone).
 *   2. Η διεύθυνση /exec στο GOOGLE_SCRIPT_URL παρακάτω.
 *   3. Η φόρμα: id="clientContactForm", κρυφά _to και _key, κουμπί submit,
 *      <p id="formStatus" role="status"> για τα μηνύματα.
 *
 * Επιτυχία δηλώνεται ΜΟΝΟ όταν το Apps Script απαντήσει {"result":"success"}.
 * v2: έλεγχος πεδίων πριν την αποστολή, όριο χρόνου 15″, μηνύματα στη
 *     γλώσσα της στιγμής (όχι της φόρτωσης), συμβάν GA4 generate_lead.
 * ────────────────────────────────────────────────────────────────────────── */
(function () {
  var GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxvfZWIFzXPfzqTIKDBMjY080w6xCTgcxsQHnTk8CC5XBu7Jl8blW3sMmQ5PWrNU834vg/exec';
  var TIMEOUT_MS = 60000;   // το Apps Script στέλνει δύο email (γραφείο + αντίγραφο)· στην πρώτη κλήση μπορεί να θέλει 15–30″

  var MSG = {
    el: { sending: 'Αποστολή…', success: 'Το μήνυμά σας στάλθηκε. Θα επικοινωνήσουμε σύντομα.',
          error: 'Δεν στάλθηκε. Δοκιμάστε ξανά ή καλέστε μας στο {tel}.', network: 'Δεν στάλθηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά, ή καλέστε μας στο {tel}.',
          timeout: 'Η απάντηση άργησε. Πατήστε ξανά: αν έχει ήδη σταλεί, δεν θα σταλεί δεύτερη φορά. Ή καλέστε μας στο {tel}.', mail: 'Μήπως εννοείτε {x}; Διορθώστε το email ή πατήστε ξανά για να σταλεί όπως είναι.', invalid: 'Συμπληρώστε τα σημειωμένα πεδία.',
          notConfigured: 'Η φόρμα δεν έχει ρυθμιστεί ακόμα.',
          pickTime: 'Διαλέξτε ημέρα και ώρα για το ραντεβού.', apptHeld: 'Κρατήσαμε την ώρα και θα σας την επιβεβαιώσουμε με email:', apptSure: 'Το ραντεβού σας έκλεισε:',
          k_piasmeno: 'Η ώρα μόλις κλείστηκε. Διαλέξτε μία από τις ελεύθερες.', k_ora: 'Διαλέξτε ξανά ημέρα και ώρα.', k_stoixeia: 'Ελέγξτε όνομα, email και τηλέφωνο.',
          k_orio: 'Έχετε ήδη ενεργά ραντεβού με αυτό το τηλέφωνο ή email. Για άλλο ένα, καλέστε μας στο {tel}.', k_sygxna: 'Δοκιμάστε ξανά σε λίγο ή καλέστε μας στο {tel}.', k_apasxolimeno: 'Δοκιμάστε ξανά σε λίγα δευτερόλεπτα.',
          apptSubject: 'Αίτημα ραντεβού', weekend: 'Διαλέξτε ημέρα από Δευτέρα έως Παρασκευή.',
          apptOk: 'Λάβαμε το αίτημά σας. Θα σας απαντήσουμε για να κλείσουμε την ώρα.' },
    en: { sending: 'Sending…', success: 'Your message was sent. We will be in touch soon.',
          error: 'It was not sent. Please try again or call us on {tel}.', network: 'It was not sent. Check your connection and try again, or call us on {tel}.',
          timeout: 'The reply took too long. Press again: if it was already sent, it will not be sent twice. Or call us on {tel}.', mail: 'Did you mean {x}? Correct the email, or press again to send it as it is.', invalid: 'Please complete the highlighted fields.',
          notConfigured: 'The form is not configured yet.',
          pickTime: 'Please choose a day and time.', apptHeld: 'We are holding this time and will confirm it by email:', apptSure: 'Your appointment is booked:',
          k_piasmeno: 'That time was just taken. Please choose another.', k_ora: 'Please choose the day and time again.', k_stoixeia: 'Please check your name, email and phone.',
          k_orio: 'You already have active appointments with this phone number or email. For another one, please call us on {tel}.', k_sygxna: 'Please try again shortly or call us on {tel}.', k_apasxolimeno: 'Please try again in a few seconds.',
          apptSubject: 'Appointment request', weekend: 'Please choose a day from Monday to Friday.',
          apptOk: 'We received your request. We will reply to confirm the time.' }
  };
  function T(k, x) { var l = (document.documentElement.lang || 'el').slice(0, 2), c = (window.SITE_CONFIG || {}).contact || {}, m = (MSG[l] || MSG.el)[k]; return m && m.replace('{tel}', c.phone || '').replace('{x}', x || ''); }
  /* Συνηθισμένα λάθη στο email: το αίτημα γράφεται, αλλά ο πελάτης δεν παίρνει ποτέ επιβεβαίωση και κανείς δεν το μαθαίνει */
  function mailFix(e) {
    var m = String(e).toLowerCase().match(/^([^@]+)@(.+)$/); if (!m) return '';
    var d = m[2], n = d.replace(/\.(con|cim|vom|comm|cmo|ocm|co|om|cm|gr\.com)$/, '.com');
    n = n.replace(/^(gmial|gmai|gmil|gamil|gmal|gnail|gmaill|gmali|gemail)\.com$/, 'gmail.com').replace(/^gmail\.gr$/, 'gmail.com').replace(/^(yaho|yahho|yhoo|yahooo)\.(com|gr)$/, 'yahoo.$2').replace(/^(hotmai|hotmial|homail|hotmal|hotmil)\.(com|gr)$/, 'hotmail.$2').replace(/^(outlok|outloo|outlock)\.com(\.gr)?$/, 'outlook.com$2');
    return n !== d && /^(gmail|yahoo|hotmail|outlook|icloud|live|windowslive)\.(com|gr)$/.test(n) ? m[1] + '@' + n : '';
  }

  function setStatus(el, msg, type) {
    if (!el) return;
    el.textContent = msg;
    el.className = type === 'success' ? 'status-success' : 'status-error';
    el.style.display = 'block';
    var r = el.getBoundingClientRect(); if (r.bottom > innerHeight - 20 || r.top < 80) el.scrollIntoView({ block: 'center', behavior: 'smooth' });   // το μήνυμα να φαίνεται πάντα
  }

  function init() {
    var form   = document.getElementById('clientContactForm');
    var status = document.getElementById('formStatus');
    if (!form) return;

    /* Αίτημα ραντεβού: ανοίγει τα πεδία πού/πότε. Φεύγει ως «Αντικείμενο» στο ίδιο Apps Script,
       μέχρι να μπει η εφαρμογή ραντεβού (χαρακτηριστικό kratiseis). */
    var box = document.getElementById('apptFields'), appt = document.getElementById('f-appt');
    var day = document.getElementById('f-date'), tel = document.getElementById('f-phone'), msg = document.getElementById('f-message');
    /* Ζωντανές ώρες όταν υπάρχει config.google.api, αλλιώς ημέρα + πρωί/απόγευμα */
    var LIVE = !!(window.Rantevou && Rantevou.live), TOPOI = ['thessaloniki', 'athina', 'tilefono'], pick = null;
    var place = document.getElementById('f-place'), liveBox = document.getElementById('apptLive');
    if (LIVE && box) {
      document.getElementById('apptManual').remove(); day = null; liveBox.hidden = false;
      pick = Rantevou.picker(liveBox, { topos: function () { return TOPOI[place.selectedIndex]; } });
      place.addEventListener('change', function () { pick.reload(); });
      /* οι ώρες ζητούνται όταν η φόρμα πλησιάζει στην οθόνη, όχι όταν πατηθεί η επιλογή: ο επισκέπτης δεν περιμένει */
      if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io.disconnect(); if (!pick.loaded) { pick.loaded = true; pick.reload(); } }, { rootMargin: '700px 0px' }); io.observe(form); }
    }
    /* κινητό: η κάτω μπάρα «Κλήση | Ραντεβού» σκέπαζε τα πεδία· φεύγει όσο η φόρμα είναι στην οθόνη */
    var mcb = document.querySelector('.mcb');
    /* κρύβεται όσο φαίνεται η φόρμα ή τα τρία ίδια κουμπιά της πρώτης οθόνης */
    if (mcb && 'IntersectionObserver' in window) {
        var vis = {}, look = function (k, el, m) {
            if (el) new IntersectionObserver(function (es) { vis[k] = es[es.length - 1].isIntersecting; mcb.classList.toggle('mcb-off', !!(vis.f || vis.h)); }, { rootMargin: m }).observe(el);
        };
        look('f', form, '0px 0px -25% 0px'); look('h', document.querySelector('.hero-cta-row'), '0px');
    }
    function isAppt() { return !!(appt && appt.checked); }
    function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function sync() {
      if (!box) return;
      var on = isAppt();
      box.hidden = !on; box.disabled = !on;
      tel.required = on; msg.required = !on;
      document.getElementById('telOpt').hidden = on;
      if (LIVE) { if (on && (!pick.loaded || (!pick.value() && pick.stale()))) { pick.loaded = true; pick.reload(); } return; }
      if (on) { var t = new Date(); t.setDate(t.getDate() + 1); day.min = iso(t); }
      checkDay();
    }
    function checkDay() {   // Σάββατο και Κυριακή κλειστά
      var p = isAppt() && day.value ? day.value.split('-') : null, w = p ? new Date(+p[0], p[1] - 1, +p[2]).getDay() : 1;
      day.setCustomValidity(w === 0 || w === 6 ? T('weekend') : '');
    }
    if (box) {
      form.addEventListener('change', sync);
      if (day) day.addEventListener('input', checkDay);
      document.querySelectorAll('[data-appt]').forEach(function (a) { a.addEventListener('click', function () { appt.checked = true; sync(); }); });
      sync();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (GOOGLE_SCRIPT_URL.indexOf('YOUR_') === 0) { setStatus(status, T('notConfigured'), 'error'); return; }
      if (form.checkValidity && !form.checkValidity()) {
        setStatus(status, T('invalid'), 'error');
        if (form.reportValidity) form.reportValidity();
        return;
      }

      var ml = form.elements.email, fix = ml ? mailFix(ml.value.trim()) : '';
      if (fix && form.__mail !== ml.value) { form.__mail = ml.value; setStatus(status, T('mail', fix), 'error'); return; }
      if (LIVE && isAppt() && !pick.value()) { pick.ask(); setStatus(status, T('pickTime'), 'error'); return; }
      var btn = form.querySelector('[type="submit"]');
      var label = btn ? btn.textContent : '';
      if (btn) { btn.textContent = T('sending'); btn.disabled = true; }
      if (status) { status.textContent = ''; status.style.display = 'none'; }

      /* νέος λογαριασμός Google: JSON προς Code.gs */
      if (LIVE) {
        var v = function (n) { return (form.elements[n] && form.elements[n].value || '').trim(); }, ap = isAppt(), sel0 = ap && pick.value();
        var o = { onoma: v('name'), email: v('email'), kinito: v('phone'), minima: v('message'), _hp: v('_hp'), glossa: Rantevou.lang() };
        if (ap) { o.topos = TOPOI[place.selectedIndex]; o.imerominia = sel0.imerominia; o.ora = sel0.ora; }
        var free = function () { if (btn) { btn.textContent = label; btn.disabled = false; } };
        Rantevou.post(ap ? 'kratisi' : 'minima', o).then(function (j) {
          free();
          if (!j.ok) { setStatus(status, T('k_' + j.kod) || T('error'), 'error'); if (pick && (j.kod === 'piasmeno' || j.kod === 'ora')) pick.reload(true); return; }
          setStatus(status, ap ? (j.katastasi === 'Επιβεβαιωμένο' ? T('apptSure') : T('apptHeld')) + ' ' + Rantevou.date(o.imerominia) + ', ' + o.ora + '.' : T('success'), 'success');
          form.reset(); if (ap) { pick.loaded = false; pick.reload(true); } sync();
          if (window.ccEvent) ccEvent('generate_lead', { form_id: ap ? 'rantevou' : 'clientContactForm' });
        }, function (err) { free(); setStatus(status, T(err && err.name === 'AbortError' ? 'timeout' : err instanceof TypeError ? 'network' : 'error'), 'error'); });
        return;
      }

      var ctrl  = window.AbortController ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS) : null;
      function done() { if (timer) clearTimeout(timer); if (btn) { btn.textContent = label; btn.disabled = false; } }

      var fd = new FormData(form);
      fd.append('_lang', (document.documentElement.lang || 'el').slice(0, 2));   // γλώσσα του αντιγράφου προς τον πελάτη
      var sel = form.querySelector('select[name="subject"]');   // το κείμενο της επιλογής, όχι ο κωδικός (value="4")
      if (sel && sel.selectedIndex > 0) fd.set('subject', sel.options[sel.selectedIndex].text.trim());
      var wasAppt = isAppt();
      if (wasAppt) {
        var d = day.value.split('-');
        fd.set('subject', T('apptSubject') + ': ' + fd.get('place') + ', ' + d[2] + '/' + d[1] + '/' + d[0] + ', ' + fd.get('time'));
      }
      ['kind', 'place', 'date', 'time'].forEach(function (k) { fd.delete(k); });
      fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body: fd, signal: ctrl ? ctrl.signal : undefined })
        .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
        .then(function (json) {
          if (!(json && json.result === 'success')) throw new Error((json && json.error) || 'unexpected response');
          setStatus(status, T(wasAppt ? 'apptOk' : 'success'), 'success');
          form.reset(); sync();
          if (window.ccEvent) ccEvent('generate_lead', { form_id: 'clientContactForm' });
          done();
        })
        .catch(function (err) {
          var kind = err && err.name === 'AbortError' ? 'timeout' : (err instanceof TypeError ? 'network' : 'error');
          setStatus(status, T(kind), 'error');
          done();
        });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
