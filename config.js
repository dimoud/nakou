/**
 * config.js — ΟΛΟ το περιεχόμενο του ιστότοπου Γεωργίας Νάκου (μόνο δεδομένα)
 * ════════════════════════════════════════════════════════════════════════════
 * Φορτώνει στο <head>, ΧΩΡΙΣ defer. Το διαβάζουν: site-init.js (χτίζει τη
 * σελίδα), i18n.js (ΕΛ/ΕΝ), prerender.py (στατικό HTML + JSON-LD + sitemap).
 *
 * Αλλάζεις κείμενο ΜΟΝΟ εδώ και μετά:  python3 prerender.py <φάκελος>
 * Κάθε ορατό κείμενο έχει ζεύγος …El / …En.  '&amp;' αντί για σκέτο '&'.
 *
 * ΤΟΜΕΑΣ: nakoulaw.gr (από 17/12/2026). Αν αλλάξει: meta.domain εδώ,
 * αρχείο CNAME, canonical στο index.src.html και ξανά prerender.py.
 *
 * ΧΩΡΙΣ ΠΑΚΕΤΟ SEO (απόφαση 07/10/2026): δεν έχει ακόμα JSON-LD, sitemap,
 * robots.txt, εικόνα κοινοποίησης ούτε τίτλους για λέξεις-κλειδιά. Το
 * prerender.py βάζει JSON-LD και sitemap αυτόματα, οπότε μετά από κάθε
 * prerender τρέχει και το  python3 _xoris_seo.py  (βγάζει JSON-LD, sitemap, robots).
 * ════════════════════════════════════════════════════════════════════════════
 */
window.SITE_CONFIG = {

  meta: {
    domain: 'nakoulaw.gr',                  // ίδιος με το αρχείο CNAME
    lang: 'el',
    titleEl: 'Γεωργία Νάκου · Δικηγόρος — Αθήνα · Θεσσαλονίκη',
    titleEn: 'Georgia Nakou · Lawyer — Athens · Thessaloniki',
    descriptionEl: 'Δικηγορικό γραφείο Γεωργίας Νάκου. Ακίνητα, συμβόλαια, ιδιωτικά συμφωνητικά, συντάξεις e-ΕΦΚΑ. Αθήνα · Θεσσαλονίκη.',
    descriptionEn: 'Law office of Georgia Nakou. Real estate, contracts, private agreements, e-EFKA pensions. Athens · Thessaloniki.',
  },

  /* Σύνδεση με τον λογαριασμό Google του ιστότοπου (φόρμα, ραντεβού, πίνακας).
     api: η διεύθυνση …/exec του Apps Script. Όσο είναι κενή, η φόρμα στέλνει με το παλιό script και το ραντεβού είναι απλό αίτημα. */
  google: { api: 'https://script.google.com/macros/s/AKfycbyjVqdn4ZhjETrx89_dAmX6PiEhxr2Xp6oZkBa35yXUnE6aBGPpKaS7Q5rnFP_OssR9/exec', kleidi: 'nk_luU9cZJDvvvzmpyVXYJs5Eyg' },

  profile: {
    firstNameEl: 'Γεωργία', firstNameEn: 'Georgia',
    lastNameEl:  'Νάκου',   lastNameEn:  'Nakou',
    initials: 'ΓΝ',
    displayNameEl: 'Γεωργία Νάκου', displayNameEn: 'Georgia Nakou',
    professionEl: 'Δικηγόρος', professionEn: 'Lawyer',
    fullTitleEl: 'Δικηγόρος', fullTitleEn: 'Attorney at Law',
    locationEl: 'Αθήνα · Θεσσαλονίκη', locationEn: 'Athens · Thessaloniki',
    areaEl: 'Αθήνα · Θεσσαλονίκη', areaEn: 'Athens · Thessaloniki',
  },

  assets: {
    logo: 'nakou-monogram-200.webp',
    photo: 'georgia-nakou-b-960.webp',
    photoSmall: 'georgia-nakou-b-560.webp',
    heroSlides: [],
  },

  contact: {
    phone: '697 473 1607', phoneTel: 'tel:+306974731607',
    email: 'gnakou.law@gmail.com',
    hoursEl: 'Δευτ – Παρ · 09:00 – 21:00', hoursEn: 'Mon – Fri · 09:00 – 21:00',
  },

  hero: {
    badgeEl: 'Δικηγορικό γραφείο\nΑθήνα · Θεσσαλονίκη',
    badgeEn: 'Law office\nAthens · Thessaloniki',
    taglineEl: 'Δημόσιο δίκαιο, ακίνητα, κληρονομικά και οικογενειακά',
    taglineEn: 'Public law, property, inheritance and family matters',
  },

  marquee: [
    { el: 'Συντάξεις e-ΕΦΚΑ', en: 'e-EFKA pensions' },
    { el: 'Φορολογικές διαφορές', en: 'Tax disputes' },
    { el: 'Δημόσιο δίκαιο', en: 'Public law' },
    { el: 'Ακίνητα', en: 'Property' },
    { el: 'Κτηματολόγιο', en: 'Land Registry' },
    { el: 'Κληρονομικά', en: 'Inheritance' },
    { el: 'Οικογενειακά', en: 'Family law' },
  ],

  about: {
    headingEl: 'Πίσω από κάθε υπόθεση, ένας άνθρωπος.',
    headingEn: 'Behind every case, a person.',
    points: [
      { el: 'Δικηγόρος του Δικηγορικού Συλλόγου Αθηνών', en: 'Member of the Athens Bar Association' },
      { el: 'Πιστοποιημένη για συντάξεις e-ΕΦΚΑ', en: 'Certified for e-EFKA pension cases' },
      { el: 'Σαφής ενημέρωση σε κάθε στάδιο', en: 'Clear updates at every stage' },
    ],
  },

  /* απλό κείμενο, κίνηση μόνο στις δύο έντονες λέξεις (Δημήτρης, 18/12/2026) */
  manifesto: [
    { el: 'Ο νόμος είναι <strong>περίπλοκος</strong>.', en: 'The law is <strong>complex</strong>.' },
    { el: 'Η σχέση μας <strong>όχι</strong>.', en: 'Our relationship is <strong>not</strong>.' },
  ],

  /* Οι βασικοί τομείς της (μηνύματα 17/12/2026). Το 5ο μένει από τον παλιό κατάλογο μέχρι να απαντήσει αν το κρατά. */
  services: [
    /* Πρώτο κατά απαίτηση της Γεωργίας (22/12/2026), με τα βήματα της παλιάς ενότητας e-ΕΦΚΑ */
    { titleEl: 'Συνταξιοδοτικό, Κοινωνικοασφαλιστικό και Εργατικό Δίκαιο', titleEn: 'Pension, Social Security and Labour Law',
      textEl: 'Πιστοποιημένη για τον e-ΕΦΚΑ. Αναλαμβάνουμε κύριες και επικουρικές συντάξεις, ασφαλιστικές και εργατικές υποθέσεις.',
      textEn: 'Certified for e-EFKA. We handle main and supplementary pensions, social security and employment cases.',
      points: [
        { el: 'Καταμέτρηση ενσήμων και έλεγχος ασφαλιστικού ιστορικού', en: 'Counting your contribution stamps and reviewing your insurance history' },
        { el: 'Αναγνώριση χρόνων ασφάλισης', en: 'Recognition of insured periods' },
        { el: 'Υπολογισμός του ποσού της σύνταξης', en: 'Calculating the pension amount' },
        { el: 'Σενάρια συνταξιοδότησης: πότε και πώς σας συμφέρει', en: 'Retirement scenarios: when and how it pays to retire' },
        { el: 'Αίτηση κύριας και επικουρικής σύνταξης', en: 'Main and supplementary pension application' },
        { el: 'Διεκπεραίωση ως την απονομή', en: 'Follow-through until the pension is awarded' },
      ] },
    { titleEl: 'Δημόσιο Δίκαιο', titleEn: 'Public Law',
      textEl: 'Αναλαμβάνουμε υποθέσεις με το Δημόσιο και τους φορείς του, από την αίτηση ή την ένσταση ως το δικαστήριο.',
      textEn: 'We take on cases involving the Greek State and public bodies, from the first application or objection through to court.',
      points: [
        { el: 'Φορολογικές διαφορές: ενστάσεις, προσφυγές, ανακοπές', en: 'Tax disputes: objections, appeals, challenges to enforcement' },
        { el: 'Διοικητικές υποθέσεις', en: 'Administrative cases' },
        { el: 'Πειθαρχικές υποθέσεις', en: 'Disciplinary cases' },
      ] },
    { titleEl: 'Ακίνητα και Κτηματολόγιο', titleEn: 'Property and Land Registry',
      textEl: 'Αν θέλετε να αγοράσετε ακίνητο, αναλαμβάνουμε όλο τον έλεγχο πριν υπογράψετε: τίτλους, Κτηματολόγιο, προσημειώσεις και βάρη.',
      textEn: 'If you are buying property, we handle every check before you sign: titles, Land Registry, mortgage notices and encumbrances.',
      points: [
        { el: 'Έλεγχος ακινήτου πριν από την αγορά', en: 'Property checks before purchase' },
        { el: 'Αγοραπωλησίες, δωρεές και γονικές παροχές', en: 'Sales, donations and parental gifts' },
        { el: 'Εγγραφή και εξάλειψη προσημειώσεων', en: 'Registering and removing mortgage notices' },
        { el: 'Κάθε πράξη στο Κτηματολόγιο', en: 'All Land Registry procedures' },
      ] },
    { titleEl: 'Κληρονομικά', titleEn: 'Inheritance',
      textEl: 'Αναλαμβάνουμε την κληρονομική υπόθεση από την αρχή ως το τέλος. Αν υπάρχουν οφειλές, εξετάζουμε και τη ρύθμιση ή τον εξωδικαστικό μηχανισμό.',
      textEn: 'We handle the inheritance case from start to finish. If there are debts, we also look into a debt arrangement or an out-of-court settlement.' },
    { titleEl: 'Οικογενειακά', titleEn: 'Family Law',
      textEl: 'Αναλαμβάνουμε οικογενειακές υποθέσεις, όπως τα συναινετικά διαζύγια.',
      textEn: 'We handle family matters, such as divorce by mutual consent.' },
    { titleEl: 'Συμβάσεις και Ιδιωτικά Συμφωνητικά', titleEn: 'Contracts and Private Agreements',
      textEl: 'Συντάσσουμε και ελέγχουμε εμπορικά συμφωνητικά, μισθώσεις κατοικίας και επαγγελματικής στέγης και συμβάσεις εργασίας, με σαφείς όρους, ώστε να ξέρετε τι υπογράφετε.',
      textEn: 'We draft and review commercial agreements, residential and business leases and employment contracts, in clear terms, so you know what you are signing.' },
  ],

  /* Προσέγγιση: τι κερδίζει ο πελάτης. Οι συνεργάτες αναφέρονται ΜΙΑ φορά, στο note (απόφαση 17/12/2026).
     Χωρίς «κορυφαίοι/διακεκριμένοι» — άρθρο 40 §3 Κώδικα Δικηγόρων (προβολή, συγκρίσεις). */
  network: {
    headingEl: 'Βλέπουμε ολόκληρη την υπόθεση', headingEn: 'We look at the whole case',
    textEl: 'Εξετάζουμε κάθε πλευρά από την αρχή και μένουμε υπεύθυνοι ως το τέλος. Μια κληρονομιά μπορεί να κρύβει χρέη και ένα ακίνητο προσημειώσεις.',
    textEn: 'We examine every side from the start and stay responsible to the end. An inheritance can hide debts, and a property can hide mortgage notices.',
    /* 7 περιπτώσεις σε καρουζέλ, σειρά Γεωργίας 26/12/2026: σύνταξη, Δημόσιο, ακίνητο, οι υπόλοιπες. Τίτλος = η κατάσταση του πελάτη, σημεία = οι ερωτήσεις που απαντάμε (17/12/2026) */
    cases: [
      { titleEl: 'Ετοιμάζεστε για σύνταξη', titleEn: 'You are preparing to retire',
        parts: [
          { whatEl: 'Πόσα χρόνια ασφάλισης έχετε;', whatEn: 'How many insurance years do you have?' },
          { whatEl: 'Δικαιούστε και επικουρική;', whatEn: 'Are you entitled to a supplementary pension?' },
          { whatEl: 'Πότε συμφέρει να καταθέσετε;', whatEn: 'When is the best time to apply?' },
        ],
        gainEl: 'Ξέρετε τι δικαιούστε πριν καταθέσετε την αίτηση.', gainEn: 'You know what you are entitled to before you apply.' },
      { titleEl: 'Έχετε υποθέσεις με το Δημόσιο', titleEn: 'You have a case with the State',
        parts: [
          { whatEl: 'Σας έχει επιβληθεί πρόστιμο;', whatEn: 'Have you been fined?' },
          { whatEl: 'Πώς προσβάλλεται;', whatEn: 'How can it be challenged?' },
        ],
        gainEl: 'Ενστάσεις και δικαστική προστασία από τον πρώτο έως τον τελευταίο βαθμό.', gainEn: 'Administrative objections and court protection, from the first to the final instance.' },
      { titleEl: 'Αγοράζετε ακίνητο', titleEn: 'You are buying a property',
        parts: [
          { whatEl: 'Είναι καθαροί οι τίτλοι;', whatEn: 'Are the titles clear?' },
          { whatEl: 'Τι δείχνει το Κτηματολόγιο;', whatEn: 'What does the Land Registry show?' },
          { whatEl: 'Υπάρχουν προσημειώσεις ή βάρη;', whatEn: 'Are there mortgage notices or encumbrances?' },
        ],
        gainEl: 'Ξέρετε τι αγοράζετε πριν υπογράψετε.', gainEn: 'You know what you are buying before you sign.' },
      { titleEl: 'Κληρονομείτε περιουσία με οφειλές', titleEn: 'You are inheriting an estate with debts',
        parts: [
          { whatEl: 'Τι περιλαμβάνει η κληρονομιά;', whatEn: 'What does the estate include?' },
          { whatEl: 'Ποιες οφειλές υπάρχουν;', whatEn: 'Which debts exist?' },
          { whatEl: 'Θα χρειαστεί ρύθμιση;', whatEn: 'Will a debt arrangement be needed?' },
        ],
        gainEl: 'Αποφασίζετε γνωρίζοντας τι κληρονομείτε.', gainEn: 'You decide knowing exactly what you are inheriting.' },
      { titleEl: 'Έχετε πειθαρχική υπόθεση', titleEn: 'You are facing a disciplinary case',
        parts: [
          { whatEl: 'Τι ακριβώς σας καταλογίζεται;', whatEn: 'What exactly are you accused of?' },
          { whatEl: 'Ποιες προθεσμίες τρέχουν;', whatEn: 'Which deadlines are running?' },
          { whatEl: 'Υπάρχει και ποινικό σκέλος;', whatEn: 'Is there a criminal side as well?' },
        ],
        gainEl: 'Η υπεράσπισή σας έχει ενιαία γραμμή από την αρχή.', gainEn: 'Your defence follows one line from the start.' },
      { titleEl: 'Το ακίνητό σας έχει προσημείωση', titleEn: 'Your property has a mortgage notice',
        parts: [
          { whatEl: 'Ποιος την έχει εγγράψει και γιατί;', whatEn: 'Who registered it, and why?' },
          { whatEl: 'Έχει εξοφληθεί η οφειλή;', whatEn: 'Has the debt been paid off?' },
          { whatEl: 'Τι χρειάζεται για την εξάλειψη;', whatEn: 'What is needed to remove it?' },
        ],
        gainEl: 'Παρακολουθούμε τη διαδικασία ως την τελική εγγραφή.', gainEn: 'We follow the procedure through to the final entry.' },
      { titleEl: 'Χωρίζετε με διαζύγιο ή λύση συμφώνου συμβίωσης', titleEn: 'You are separating by divorce or by dissolving a civil partnership',
        parts: [
          { whatEl: 'Σε τι έχετε ήδη συμφωνήσει;', whatEn: 'What have you already agreed on?' },
          { whatEl: 'Τι θα ισχύει για επιμέλεια και διατροφή;', whatEn: 'What will apply to custody and maintenance?' },
          { whatEl: 'Πότε εκδίδεται το διαζύγιο;', whatEn: 'When is the divorce issued?' },
        ],
        gainEl: 'Τα σημαντικά συμφωνούνται γραπτά από την αρχή.', gainEn: 'The important points are agreed in writing from the start.' },
    ],
    noteEl: 'Διαρκής συνεργασία με δίκτυο δικηγόρων <strong>σε όλη την Ελλάδα</strong> για υποθέσεις τις οποίες δεν μπορεί να αναλάβει το γραφείο μας (διατηρώντας πάντοτε την εποπτεία της υπόθεσης και την άμεση επικοινωνία σας μαζί μας).',
    noteEn: 'Ongoing cooperation with a network of lawyers <strong>throughout Greece</strong> for cases our office cannot take on (we always keep oversight of the case, and you stay in direct contact with us).',
  },

  journey: {
    introEl: 'Αναλαμβάνουμε κάθε υπόθεση με διαφάνεια και επαγγελματισμό και ασχολούμαστε ξεχωριστά με την καθεμία.',
    introEn: 'We take on every case with transparency and professionalism, and give each one our individual attention.',
    steps: [
      { titleEl: 'Πρώτη επαφή', titleEn: 'First contact',
        textEl: 'Μας εξηγείτε τι συμβαίνει και μας δείχνετε όσα έγγραφα έχετε. Σας λέμε αν και πώς μπορούμε να βοηθήσουμε.',
        textEn: 'You tell us what is happening and show us any documents you have. We tell you whether and how we can help.' },
      { titleEl: 'Ανάλυση &amp; στρατηγική', titleEn: 'Analysis &amp; strategy',
        textEl: 'Μελετάμε τα έγγραφα και σας εξηγούμε τις επιλογές που έχετε, με τα υπέρ και τα κατά της καθεμιάς.',
        textEn: 'We study the documents and explain the options you have, with the pros and cons of each.' },
      { titleEl: 'Δράση', titleEn: 'Action',
        textEl: 'Συντάσσουμε τα έγγραφα, κάνουμε τις καταθέσεις και σας εκπροσωπούμε. Σας ενημερώνουμε για κάθε εξέλιξη.',
        textEn: 'We draft the documents, make the filings and represent you. We let you know about every development.' },
      { titleEl: 'Αποτέλεσμα', titleEn: 'Outcome',
        textEl: 'Σας εξηγούμε τι αποφασίστηκε και τι μένει να γίνει από εκεί και πέρα.',
        textEn: 'We explain what was decided and what remains to be done from there.' },
    ],
  },

  /* Κριτικές Google (αποσπάσματα από το Προφίλ της· ανανέωση 07/10/2026 — 39 από τις 43, όσες φαίνονται χωρίς σύνδεση.
     Στην αγγλική σελίδα σε μετάφραση, με σημείωση) */
  reviews: [
    { name: 'Stathis Nikolaidis', el: 'Εξαιρετική επαγγελματίας! Συνεργάστηκα με την κα. Νάκου για την αγορά ενός χώρου αποθήκης-στάθμευσης και έμεινα απόλυτα ευχαριστημένος.', en: 'An excellent professional! I worked with Ms Nakou on buying a storage and parking space and was completely satisfied.' },
    { name: 'George Danapassis', el: 'Πολύ καλή επαγγελματίας. Μπορεί να διαχειρίζεται και να διεκπεραιώνει τις υποθέσεις με σεβασμό, γνώσεις και επιμονή! Τη συστήνω ανεπιφύλακτα από πολύ πρόσφατη εμπειρία μου!', en: 'A very good professional. She handles and sees cases through with respect, knowledge and persistence! I recommend her without reservation from my very recent experience!' },
    { name: 'Κυριάκος Κοράκης', el: 'Η κ. Νάκου είναι αξιόλογη και υπεύθυνη επαγγελματίας στους τομείς ενδιαφέροντός της.', en: 'Ms Nakou is a capable and responsible professional in her fields of practice.' },
    { name: 'Olga Olgagr', el: 'Η κ. Νάκου είναι πρωτίστως ΑΝΘΡΩΠΟΣ και στη συνέχεια εξαίρετη επαγγελματίας! Την επισκέφθηκα προκειμένου να ενημερωθώ για συνταξιοδοτικά θέματα και από την πρώτη στιγμή μου ενέπνευσε εμπιστοσύνη!', en: 'Ms Nakou is first and foremost a decent HUMAN BEING, and then an excellent professional! I visited her to ask about my pension and she inspired trust from the very first moment!' },
    { name: 'Sotiris Tseronis', el: 'Σου θυμίζει ότι πίσω από το επάγγελμα υπάρχουν άνθρωποι. Από την πρώτη συνάντηση ένιωσα πως άκουγε.', en: 'She reminds you there are people behind the profession. From our first meeting I felt she was listening.' },
    { name: 'Psyrri Anthi', el: 'Εξαιρετική και σαν δικηγόρος και σαν άνθρωπος. Σε κάνει να νιώθεις ασφάλεια με τις γνώσεις και τον επαγγελματισμό της.', en: 'Excellent both as a lawyer and as a person. Her knowledge and professionalism make you feel safe.' },
    { name: 'Dimitra P.', el: 'Σπάνια συναντάς επαγγελματίες που συνδυάζουν γνώση, συνέπεια και ανθρωπιά. Η κ. Νάκου είναι μία από αυτούς!', en: 'You rarely meet professionals who combine knowledge, reliability and humanity. Ms Nakou is one of them!' },
    { name: 'Dionysis Lytras', el: 'Πολύ καταρτισμένη, ευγενική και πάντα διαθέσιμη. Έλυσα την υπόθεσή μου γρήγορα και με απόλυτη διαφάνεια.', en: 'Very knowledgeable, kind and always available. My case was resolved quickly and with complete transparency.' },
    { name: 'Georgia Xatzinikolaou', el: 'Άψογη επαγγελματίας αλλά πάνω από όλα Άνθρωπος, με ενσυναίσθηση και ηθική. Κάθε υπόθεση γίνεται προσωπική.', en: 'A flawless professional, but above all a human being, with empathy and integrity. Every case becomes personal.' },
    { name: 'Παναγιώτης Κωστόπουλος', el: 'Από την πρώτη στιγμή ενδιαφέρθηκε ειλικρινά. Μου εξήγησε τα πάντα απλά και κατανοητά.', en: 'She cared sincerely from the very first moment and explained everything simply and clearly.' },
    { name: 'mary azoykh', el: 'Εξαιρετική σαν δικηγόρος αλλά και σαν άνθρωπος. Πάντα πρόθυμη να βοηθήσει και να λύσει κάθε απορία.', en: 'Excellent as a lawyer and as a person. Always willing to help and answer every question.' },
    { name: 'Marios Zervos', el: 'Πέρα από την άρτια νομική κατάρτιση, ξεχώρισε για τον ανθρώπινο χαρακτήρα και τη στήριξή της.', en: 'Beyond her excellent legal training, she stood out for her humanity and support.' },
    { name: 'Γιάννης Χατζημήτσος', el: 'Επαγγελματίας, αξιόπιστη και αποτελεσματική! Τη συνιστώ ανεπιφύλακτα — γνώση και ήθος μαζί.', en: 'Professional, reliable and effective! I recommend her without reservation — knowledge and integrity together.' },
    { name: 'f0t', el: 'Επαγγελματίας με γνώση και αγάπη για το αντικείμενο. Η καλύτερη δικηγόρος και ένας υπέροχος άνθρωπος.', en: 'A professional with knowledge and love for her work. The best lawyer and a wonderful person.' },
    { name: 'Φωτεινή Κωστοπούλου', el: 'Είχα την τύχη να συνεργαστώ επιτέλους με έναν επαγγελματία. Ευδιάθετη, υπομονετική και πάντα διαθέσιμη.', en: 'I was lucky to finally work with a real professional. Cheerful, patient and always available.' },
    { name: 'Kostas Kechagias', el: 'Συνεργάστηκα για σοβαρή υπόθεση και έμεινα απόλυτα ικανοποιημένος. Προσέγγιση επαγγελματική, άμεση και αποτελεσματική.', en: 'I worked with her on a serious case and was completely satisfied. Professional, prompt and effective.' },
    { name: 'Γιώργος Φουρλάς', el: 'Εξαιρετική στον τομέα της. Άρτια καταρτισμένη και πάντα σε επικοινωνία για κάθε εξέλιξη.', en: 'Excellent in her field. Thoroughly trained and always in touch about every development.' },
    { name: 'Antriana Gkika', el: 'Τυπική στα ραντεβού της, πρόθυμη να σε ακούσει και να σε καθοδηγήσει με τις σωστές συμβουλές. Άψογη.', en: 'Punctual, willing to listen and to guide you with the right advice. Flawless.' },
    { name: 'eleni al', el: 'Εξαιρετική δικηγόρος, καταρτισμένη και πρόθυμη να λύσει κάθε απορία. Εν ολίγοις άψογη επαγγελματίας.', en: 'An excellent, well-trained lawyer, willing to answer every question. In short, a flawless professional.' },
    { name: 'Dimitris Giagiwtis', el: 'Άψογη δικηγόρος! Κορυφαία στον τομέα της, με υπομονή και κατανόηση και πάντα δίπλα στον πελάτη!', en: 'A flawless lawyer! Top of her field, patient and understanding, always on the client’s side!' },
    { name: 'Μαρία Μπινιάρη', el: 'Συστήνω ανεπιφύλακτα την κ. Νάκου για τον άψογο επαγγελματισμό και την κατάρτισή της σε σύνθετα νομικά ζητήματα.', en: 'I fully recommend Ms Nakou for her flawless professionalism and her expertise in complex legal matters.' },
    { name: 'Νίκος Αναστασόπουλος', el: 'Εξαιρετική επαγγελματίας με ανθρώπινη προσέγγιση και αμεσότητα.', en: 'An excellent professional with a human, direct approach.' },
    { name: 'Fofiko Fofikou', el: 'Χειρίστηκε την υπόθεσή μου με υπευθυνότητα και ειλικρίνεια. Μου ενέπνευσε εμπιστοσύνη από την πρώτη στιγμή!', en: 'She handled my case responsibly and honestly. She inspired trust from the very first moment!' },
    { name: 'Μιλτιάδης Τσαλκιτζής', el: 'Εξαιρετική και κατατοπιστική δικηγόρος. Διεκπεραίωσε αμέσως την υπόθεση που της αναθέσαμε. Ευχαριστούμε!', en: 'An excellent lawyer who explains things well. She handled our case right away. Thank you!' },
    { name: 'Θεοδώρα Κετάνη', el: 'Μου έλυσε κάθε απορία και δεν με ταλαιπώρησε καθόλου. Φανταστική εξυπηρέτηση, ευχαριστούμε πολύ!', en: 'She answered every question and spared me any hassle. Fantastic service, thank you very much!' },
    { name: 'kiki vag', el: 'Άριστη εξυπηρέτηση με πολύ επαγγελματισμό και γνώση πάνω στο αντικείμενο, και πάνω από όλα με ανθρωπιά.', en: 'Excellent service, very professional and knowledgeable, and above all humane.' },
    { name: 'A-KAPA', el: 'Εξαιρετική δικηγόρος! Άψογη στη δουλειά της και πάντα τυπική στα ραντεβού της. Υπεύθυνη και με άμεση ανταπόκριση.', en: 'An excellent lawyer! Flawless work, always punctual, responsible and quick to respond.' },
    { name: 'Eleni Stonikou', el: 'Εξαιρετική επαγγελματίας αλλά και άνθρωπος με ενσυναίσθηση.', en: 'An excellent professional and an empathetic person.' },
    { name: 'Vasilis Michopoulos', el: 'Εξαιρετική και με απίστευτο εύρος νομικών γνώσεων.', en: 'Excellent, with an incredible breadth of legal knowledge.' },
    { name: 'Georgia Rentzou', el: 'Με βοήθησε με υπευθυνότητα, συνέπεια και πραγματικό ενδιαφέρον. Από την πρώτη στιγμή έδειξε βαθιά γνώση.', en: 'She helped me responsibly, consistently and with real interest. She showed deep knowledge from the start.' },
    { name: 'Evanggelia Danapasi', el: 'Ξέρει ακριβώς πώς να σε συμβουλέψει προς τη σωστή κατεύθυνση. Αν μπορούσα θα έβαζα 10 αστέρια!', en: 'She knows exactly how to steer you in the right direction. I would give 10 stars if I could!' },
    { name: 'Mpetso Mpetso', el: 'Ευτυχώς η γειτονιά μας έχει τέτοιο δικηγόρο!', en: 'Luckily our neighbourhood has a lawyer like her!' },
    { name: 'Fay Bet', el: 'Εξαιρετική δικηγόρος, απίστευτος άνθρωπος!', en: 'An excellent lawyer and an amazing person!' },
    { name: 'Bariemai Pouzw', el: 'Καταρτισμένη, έτοιμη να σου λύσει κάθε απορία. Την συστήνω ανεπιφύλακτα!', en: 'Knowledgeable and ready to answer any question. I recommend her without reservation!' },
    { name: 'efstathia azouki', el: 'Εξαιρετική επαγγελματίας με εμπειρία!', en: 'An excellent, experienced professional!' },
    { name: 'eirini pavlidou', el: 'Άψογη επαγγελματίας! Δίπλα μας σε όλα! Ευχαριστούμε πολύ!', en: 'A flawless professional! By our side in everything! Thank you so much!' },
    { name: 'Δέσποινα Θεοφανίδου', el: 'Άμεση και άψογη εξυπηρέτηση! Το συστήνω!', en: 'Prompt, flawless service! Highly recommended!' },
    { name: 'Αθηνά Κιοσέογλου', el: 'Απίστευτη επαγγελματίας! Ξεχωρίζει για τις γνώσεις της, που με μεγάλη υπομονή κάνει κατανοητές.', en: 'An amazing professional! She stands out for her knowledge, which she explains with great patience.' },
    { name: 'Νικόλαος Αζ.', el: 'Μετά από κακή πρώτη εμπειρία με άλλον δικηγόρο, η κ. Νάκου ανέλαβε υπεύθυνα την υπόθεση αγοράς του ακινήτου μας.', en: 'After a bad first experience with another lawyer, Ms Nakou took responsible charge of our property purchase.' },
  ],

  /* Νέα: θέματα που ανάρτησε η ίδια στη σελίδα της. Σύνδεσμος στην ανάρτηση ή στην πηγή (ΔΣΑ, νομικές πύλες),
     ποτέ σε σελίδα άλλου δικηγορικού γραφείου. Τα τρία πρώτα μπήκαν 17/12/2026 από τη σελίδα της. */
  articles: [
    { url: 'https://www.capital.gr/tax/4018873/oi-rizikes-allages-sto-klironomiko-dikaio-nea-epoxi-gia-ta-xrei-ti-nomimi-moira-tis-sumbaseis-kai-tis-periousies/',
      catEl: 'Ν. 5303/2026', catEn: 'Law 5303/2026',
      titleEl: 'Νέο κληρονομικό δίκαιο', titleEn: 'New inheritance law',
      textEl: 'Για θανάτους από 16/9/2026 ο κληρονόμος κατά κανόνα δεν ευθύνεται με την προσωπική του περιουσία για τα χρέη της κληρονομίας.',
      textEn: 'For deaths from 16/9/2026, heirs are as a rule no longer liable with their own assets for the debts of the estate.' },
    { url: 'https://www.newmoney.gr/roh/palmos-oikonomias/ellada/ktimatologio-se-pies-perioches-paratinete-i-diorthosi-ton-proton-engrafon-ikanopiisi-tis-pomida/',
      catEl: 'Ν. 5363/2026', catEn: 'Law 5363/2026',
      titleEl: 'Κτηματολόγιο: παράταση διορθώσεων', titleEn: 'Land Registry: more time for corrections',
      textEl: 'Σε 31 περιοχές της Αττικής, της Αργολίδας και της Αρκαδίας η διόρθωση πρώτων εγγραφών δεν λήγει πια στις 31/12/2026.',
      textEn: 'In 31 areas of Attica, Argolis and Arcadia, the deadline to correct first entries is no longer 31/12/2026.' },
    { url: 'https://olomeleia.gr/el/content/apofasi-62026-tis-olomeleias-toy-areioy-pagoy',
      catEl: 'ΟλΑΠ 6/2026', catEn: 'Supreme Court 6/2026',
      titleEl: 'Νόμος Κατσέλη: τόκοι στη δόση', titleEn: 'Katseli law: interest on instalments',
      textEl: 'Στις ρυθμίσεις του ν. 3869/2010 ο τόκος υπολογίζεται στη μηνιαία δόση και όχι στο συνολικό κεφάλαιο της οφειλής.',
      textEn: 'In debt arrangements under Law 3869/2010, interest is calculated on the monthly instalment, not on the whole debt.' },
    { url: 'https://www.taxheaven.gr/circulars/51327/1589433-08-10-2025',
      catEl: 'e-ΕΦΚΑ · 8/10/2025', catEn: 'e-EFKA · 8/10/2025',
      titleEl: 'Παροχές αναπηρίας και κληρονόμοι', titleEn: 'Disability benefits and heirs',
      textEl: 'Νέο έγγραφο του e-ΕΦΚΑ αναγνωρίζει δικαίωμα στους κληρονόμους ασφαλισμένου που απεβίωσε πριν προλάβει να ζητήσει τις παροχές αναπηρίας.',
      textEn: 'A new e-EFKA document recognises a right for the heirs of an insured person who died before applying for disability benefits.' },
    { url: 'https://www.dsanet.gr/Epikairothta/Nomologia/%CE%A0%CE%A0%CF%81%CE%91%CE%B8%20144.2026.htm',
      catEl: 'ΠΠρΑθ 144/2026', catEn: 'Athens Court 144/2026',
      titleEl: 'Αναστολή πλειστηριασμού', titleEn: 'Suspension of an auction',
      textEl: 'Απόφαση για την αναστολή της εκτέλεσης όσο εκκρεμεί η έφεση και για την καταχρηστική άσκηση δικαιώματος ως λόγο ανακοπής.',
      textEn: 'Ruling on suspending enforcement while an appeal is pending, and on abuse of rights as a ground for objection.' },
    { url: 'https://www.e-efka.gov.gr/el/deltia-typoy/deltio-typoy-428',
      catEl: 'e-ΕΦΚΑ · 23/10/2026', catEn: 'e-EFKA · 23/10/2026',
      titleEl: 'Συντάξεις Δημοσίου ηλεκτρονικά', titleEn: 'Public sector pensions go online',
      textEl: 'Από τον Νοέμβριο του 2026 οι αιτήσεις για σύνταξη γήρατος και λόγω θανάτου ασφαλισμένου υποβάλλονται μόνο ηλεκτρονικά.',
      textEn: 'Since November 2026, applications for old-age and survivor pensions are submitted only online.' },
    { url: 'https://www.ypes.gr/wp-content/uploads/2025/11/eggr17614-20251107.pdf',
      catEl: 'Ν. 5225/2025', catEn: 'Law 5225/2025',
      titleEl: 'Νέο πειθαρχικό δίκαιο στο Δημόσιο', titleEn: 'New disciplinary rules for public servants',
      textEl: 'Από 1/1/2026 αρμόδιο είναι το νέο Πειθαρχικό Συμβούλιο Ανθρώπινου Δυναμικού Δημόσιου Τομέα στο Υπουργείο Εσωτερικών.',
      textEn: 'Since 1/1/2026, cases go to the new Disciplinary Board for public sector staff at the Ministry of the Interior.' },
    { url: 'https://www.lawspot.gr/nomika-nea/anaklese-dioiketikes-praxes-os-paranomes-entos-pentaetias-apo-ten-ekdose-tes-ste-22572025/',
      catEl: 'ΣτΕ 2257/2025', catEn: 'Council of State 2257/2025',
      titleEl: 'Ανάκληση παράνομης διοικητικής πράξης', titleEn: 'Revoking an unlawful administrative act',
      textEl: 'Η Διοίκηση μπορεί να ανακαλέσει παράνομη πράξη της μέσα σε πέντε χρόνια από την έκδοσή της.',
      textEn: 'The administration can revoke an unlawful act of its own within five years of issuing it.' },
    { url: 'https://www.facebook.com/share/p/1SgFEzHLVQ/?mibextid=wwXIfr',
      catEl: 'Ν. 5239/2025', catEn: 'Law 5239/2025',
      titleEl: 'Νέες διατάξεις για τον τ. ΟΓΑ', titleEn: 'New rules for former OGA insurance',
      textEl: 'Ο χρόνος πρόσθετης ασφάλισης του τ. ΟΓΑ αξιοποιείται πλέον και χωρίς συνέχιση της κύριας ασφάλισης από 1/1/1998.',
      textEn: 'Additional insurance time with the former OGA can now count even without continued main insurance from 1/1/1998.' },
    { url: 'https://www.facebook.com/share/1CLy9GMSBD/?mibextid=wwXIfr',
      catEl: 'Απόφαση', catEn: 'Ruling',
      titleEl: 'Διαγραφή οφειλών κληρονόμων', titleEn: 'Debts of heirs written off',
      textEl: 'Διαγραφή οφειλών που βεβαιώθηκαν σε κληρονόμους, πρώτα εξαδέλφια θανόντος οφειλέτη.',
      textEn: 'Debts assessed on heirs who were first cousins of a deceased debtor were written off.' },
  ],

  /* Χρήσιμοι σύνδεσμοι: μόνο επίσημοι φορείς */
  links: [
    { title: 'gov.gr', el: 'Κυβερνητική Πύλη', en: 'Government portal', url: 'https://www.gov.gr' },
    { title: 'e-ΕΦΚΑ', titleEn: 'e-EFKA', el: 'Ηλεκτρονικές υπηρεσίες', en: 'Online services', url: 'https://www.efka.gov.gr' },
    { title: 'Κτηματολόγιο', titleEn: 'Land Registry', el: 'Ελληνικό Κτηματολόγιο', en: 'Hellenic Cadastre', url: 'https://www.ktimatologio.gr' },
    { title: 'myAADE', el: 'Ανεξάρτητη Αρχή Δημοσίων Εσόδων', en: 'Independent Authority for Public Revenue', url: 'https://www.aade.gr' },
    { title: 'ΔΣΑ', titleEn: 'Athens Bar', el: 'Δικηγορικός Σύλλογος Αθηνών', en: 'Athens Bar Association', url: 'https://www.dsa.gr' },
    { title: 'Ολομέλεια', titleEn: 'Olomeleia', el: 'Δικηγορικοί Σύλλογοι Ελλάδος', en: 'Greek Bar Associations', url: 'https://www.olomeleia.gr' },
    { title: 'Άρειος Πάγος', titleEn: 'Areios Pagos', el: 'Ανώτατο Δικαστήριο', en: 'Supreme Civil Court', url: 'https://www.areiospagos.gr' },
    { title: 'ΣτΕ', titleEn: 'Council of State', el: 'Συμβούλιο της Επικρατείας', en: 'Supreme Administrative Court', url: 'https://www.ste.gr' },
    { title: 'Εθνικό Τυπογραφείο', titleEn: 'National Printing Office', el: 'ΦΕΚ και νομοθεσία', en: 'Government Gazette', url: 'https://www.et.gr' },
    { title: 'Μίτος', titleEn: 'Mitos', el: 'Διοικητικές διαδικασίες', en: 'Administrative procedures', url: 'https://mitos.gov.gr' },
    { title: 'EUR-Lex', el: 'Ευρωπαϊκή νομοθεσία', en: 'EU law', url: 'https://eur-lex.europa.eu' },
    { title: 'ΓΕΜΗ', titleEn: 'GEMI', el: 'Γενικό Εμπορικό Μητρώο', en: 'General Commercial Registry', url: 'https://www.businessportal.gr' },
    { title: 'Συνήγορος του Πολίτη', titleEn: 'Ombudsman', el: 'Ανεξάρτητη Αρχή', en: 'Independent authority', url: 'https://www.synigoros.gr' },
  ],

  /* στην πρώτη οθόνη (δύο γραμμές) και στο υποσέλιδο */
  footer: {
    taglineEl: 'Νομική εμπειρία. Ανθρώπινη προσέγγιση.',
    taglineEn: 'Legal expertise. A human approach.',
  },
};
