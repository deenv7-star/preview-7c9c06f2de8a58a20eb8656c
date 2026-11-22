// Demo data for the refresh mockups. A made-up nail salon, clearly marked as demo in the UI.
window.DEMO = {
  owner: 'מאיה',
  biz: 'מאיה נייל סטודיו',
  page: 'מאיה נייל סטודיו',
  city: 'נהריה',
  logo: '../assets/logo.jpg',
  leads: [
    { id: 1, name: 'נועה אברהם', phone: '052-718-4430', when: 'היום 14:52', ago: 'לפני 18 דק׳', day: 'today', isNew: true, camp: 'לק ג׳ל · נהריה והסביבה',
      a: [['איזה טיפול מעניין אותך?', 'לק ג׳ל'], ['מתי נוח לך?', 'ראשון אחה״צ']] },
    { id: 2, name: 'רותם שרעבי', phone: '054-233-9017', when: 'היום 11:07', ago: 'לפני 4 שעות', day: 'today', isNew: true, camp: 'לק ג׳ל · נהריה והסביבה',
      a: [['איזה טיפול מעניין אותך?', 'בניית ציפורניים'], ['מתי נוח לך?', 'בבוקר']] },
    { id: 3, name: 'ליאת מנסור', phone: '050-861-2275', when: 'אתמול 21:40', ago: 'אתמול 21:40', day: 'yday', good: 'good', camp: 'לק ג׳ל · נהריה והסביבה',
      a: [['איזה טיפול מעניין אותך?', 'לק ג׳ל וטיפול ידיים'], ['מתי נוח לך?', 'אחרי 17:00']] },
    { id: 4, name: 'שירה דהן', phone: '053-449-0182', when: 'אתמול 09:15', ago: 'אתמול 09:15', day: 'yday', camp: 'לק ג׳ל · נהריה והסביבה',
      a: [['איזה טיפול מעניין אותך?', 'בניית ציפורניים'], ['מתי נוח לך?', 'שישי בבוקר']] },
    { id: 5, name: 'מור קליין', phone: '058-612-7734', when: 'חמישי 19.11 · 18:22', ago: 'חמישי 18:22', day: 'older', good: 'bad', camp: 'לק ג׳ל · נהריה והסביבה',
      a: [['איזה טיפול מעניין אותך?', 'לק ג׳ל'], ['מתי נוח לך?', 'לא משנה']] },
    { id: 6, name: 'עדי סויסה', phone: '052-390-5518', when: 'רביעי 18.11 · 13:30', ago: 'רביעי 13:30', day: 'older', good: 'good', camp: 'לק ג׳ל · נהריה והסביבה',
      a: [['איזה טיפול מעניין אותך?', 'טיפול ידיים'], ['מתי נוח לך?', 'בערב']] },
  ],
  camps: [
    { id: 1, name: 'לק ג׳ל · נהריה והסביבה', status: 'active', obj: 'טופס לידים', res: 'לידים', budget: 55, results: 14, impr: '9,812', spend: 318, of: 385, cpr: '₪22.7', img: '../assets/nails1.jpg' },
    { id: 2, name: 'בניית ציפורניים · וואטסאפ', status: 'active', obj: 'הודעות בוואטסאפ', res: 'שיחות', budget: 40, results: 23, impr: '6,204', spend: 231, of: 280, cpr: '₪10', img: '../assets/nails4.jpg' },
    { id: 3, name: 'מבצע חנוכה · טיפול ידיים', status: 'in_review', obj: 'טופס לידים', res: 'לידים', budget: 35, results: 0, impr: '0', spend: 0, of: 35, cpr: '—', img: '../assets/nails3.jpg' },
    { id: 4, name: 'פתיחת עונה · ספטמבר', status: 'paused', obj: 'חשיפה', res: 'אנשים', budget: 30, results: 0, impr: '0', spend: 0, of: 0, cpr: '—', img: '../assets/nails2.jpg' },
  ],
  media: [
    { cat: 'העסק', src: '../assets/salon.jpg', alt: 'הסטודיו מבפנים' },
    { cat: 'שירות', src: '../assets/nails1.jpg', alt: 'לק ג׳ל בגוון ניוד' },
    { cat: 'שירות', src: '../assets/work.jpg', alt: 'מריחת ג׳ל על הציפורניים' },
    { cat: 'שירות', src: '../assets/nails4.jpg', alt: 'בנייה בלבן חלבי' },
    { cat: 'שירות', src: '../assets/nails2.jpg', alt: 'מניקור עדין' },
    { cat: 'שירות', src: '../assets/nails3.jpg', alt: 'גוון ורוד בהיר' },
    { cat: 'מוצר', src: '../assets/polish.jpg', alt: 'בקבוקי לק ג׳ל' },
    { cat: 'גרפיקה', src: '../assets/nails.webp', alt: 'מודעה קודמת' },
  ],
  cats: ['העסק', 'שירות', 'מוצר', 'גרפיקה', 'אחר'],
  catHint: {
    'העסק': 'החזית, המקום מבפנים, אתם בעבודה',
    'שירות': 'העבודה שלכם. הכי טוב למודעות',
    'מוצר': 'מה שמוכרים, על רקע נקי',
    'גרפיקה': 'מודעות ופוסטים שכבר עשיתם',
    'אחר': 'כל מה שלא נכנס למקום אחר',
  },
  // live layer (B): what runs right now. Times are demo, Israel time.
  live: {
    spentToday: 61, budgetToday: 95,
    since: { 1: '09:12', 2: '07:30', 3: '13:40' },
    lastLead: { name: 'נועה', min: 18 },
  },
  // connections that exist in the live app (thecampaigner.co.il): Facebook page, ad account + payment, Instagram, business WhatsApp
  platforms: {
    filled: { page: 'ok', ads: 'ok', ig: 'off', wa: 'ok' },
    empty: { page: 'ok', ads: 'warn', ig: 'off', wa: 'off' },
  },
  waNumber: '052-718-0000',
};
