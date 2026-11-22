// Direction B · "הקמפיינר מספר": each screen opens with one plain sentence from the campaigner, then one action.
(function () {
  const D = window.DEMO, q = new URLSearchParams(location.search);
  const S = q.get('s') || 'home', ST = q.get('st') || 'filled';
  if (q.has('shot')) document.documentElement.classList.add('shot');
  const filled = ST !== 'empty';
  const LV = q.get('lv') || (filled ? 'running' : 'none');   // none | running | review | alert
  const OPEN = q.get('o') || '';                               // live | platforms
  const keep = `st=${ST}${q.get('lv') ? '&lv=' + LV : ''}`;
  const L = D.live, C = (id) => D.camps.find(c => c.id === id);

  // ---- brand marks (official shapes, simplified to glyph + brand colour) ----
  const logo = {
    page: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#fff"/><path fill="#0866FF" d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07"/></svg>`,
    ig: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6.5" fill="url(#igg)"/><rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="15.9" cy="8.1" r="1" fill="#fff"/></svg>`,
    wa: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><g fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(2.4 2.4) scale(.8)"><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8z"/></g><path fill="#fff" d="M9.6 8.5c.2-.4.5-.5.8-.4l.5 1.1-.5.8c.4 1 1.2 1.8 2.2 2.2l.8-.5 1.1.5c.1.3 0 .6-.4.8-.7.4-1.6.3-2.9-.7a7 7 0 0 1-1.7-1.7c-.5-.9-.4-1.6-.1-2.1z"/></svg>`,
    ads: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#0b0b0b"/><g fill="none" stroke="#d4ff00" stroke-width="1.7" stroke-linecap="round" transform="translate(4.2 4.6) scale(.65)"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/></g></svg>`,
  };
  const PF = filled ? D.platforms.filled : D.platforms.empty;
  const plat = [
    { k: 'page', name: 'עמוד פייסבוק', sub: D.page,
      why: { ok: 'המודעות יוצאות בשם העמוד הזה.', off: 'בלי עמוד אין בשם מי לפרסם.' }, act: { ok: 'להחליף עמוד', off: 'לחבר עמוד' } },
    { k: 'ads', name: 'חשבון מודעות ותשלום', sub: filled ? 'כרטיס מחובר בפייסבוק' : 'חסר אמצעי תשלום',
      why: { ok: 'את הפרסום משלמים ישירות לפייסבוק, מכאן.', warn: 'בלי אמצעי תשלום פייסבוק לא תריץ את המודעות.', off: 'בלי חשבון מודעות אי אפשר לעלות לאוויר.' },
      act: { ok: 'לחיובים בפייסבוק', warn: 'להוסיף אמצעי תשלום', off: 'לבחור חשבון' } },
    { k: 'ig', name: 'אינסטגרם', sub: 'לא מחובר',
      why: { ok: 'המודעות באינסטגרם יוצאות בשם שלכם.', off: 'בלי זה, באינסטגרם המודעות יוצגו בשם עמוד הפייסבוק.' }, act: { ok: 'להחליף', off: 'לחבר אינסטגרם' } },
    { k: 'wa', name: 'וואטסאפ של העסק', sub: filled ? D.waNumber : 'אין מספר',
      why: { ok: 'לכאן כותבים מי שלוחצים על מודעת וואטסאפ.', off: 'בלי מספר, אין לאן לכתוב לכם מהמודעה.' }, act: { ok: 'לשנות מספר', off: 'להוסיף מספר' } },
  ].map(p => ({ ...p, st: PF[p.k] }));
  const okN = plat.filter(p => p.st === 'ok').length;
  const nextP = plat.find(p => p.st === 'warn') || plat.find(p => p.st === 'off');
  const stWord = { ok: 'מחובר', warn: 'צריך טיפול', off: 'לא מחובר' };

  // ---- live model per state ----
  const live = {
    none: { word: 'לא באוויר', tone: 'idle', camps: [],
      say: 'כרגע לא רץ כלום.', now: 'אני כאן כשתרצו. קמפיין ראשון לוקח כמה דקות בשיחה.', cta: 'לפתוח קמפיין' },
    running: { word: 'באוויר', tone: 'on', camps: [[1, 'on'], [2, 'on'], [3, 'rev']],
      say: `שני קמפיינים באוויר, ו${L.lastLead.name} פנתה לפני <span class="num" data-ago="${L.lastLead.min}">${L.lastLead.min}</span> דקות.`, now: 'עכשיו אני מחכה שפייסבוק יאשרו את מודעת החנוכה.', cta: 'ללידים' },
    review: { word: 'בבדיקה', tone: 'rev', camps: [[3, 'rev']],
      say: 'המודעה אצל פייסבוק לבדיקה.', now: 'בדרך כלל זה לוקח עד 24 שעות. כשתאושר, היא תעלה לבד.', cta: '' },
    alert: { word: 'צריך אותך', tone: 'alert', camps: [[1, 'stop'], [2, 'on']],
      say: 'הקמפיין "לק ג׳ל" נעצר.', now: 'פייסבוק דחו את המודעה. אני יכול לנסח אותה מחדש ולשלוח שוב.', cta: 'לתקן בשיחה' },
  }[LV] || null;
  const showSpend = LV === 'running';
  const spent = LV === 'alert' ? 34 : L.spentToday, budget = LV === 'alert' ? 40 : L.budgetToday;
  const campWord = { on: (id) => `באוויר מ־<span class="num">${L.since[id]}</span>`, rev: (id) => `בבדיקה של פייסבוק מ־<span class="num">${L.since[id]}</span>`, stop: () => 'נעצר · המודעה נדחתה' };

  const liveBtn = (cls) => `<button type="button" class="livep ${live.tone} ${cls || ''}" data-open="live" aria-haspopup="dialog" aria-expanded="false" aria-controls="sh-live" aria-label="מה עובד עכשיו: ${live.word}. לפתוח">${live.tone === 'on' ? '<span class="pulse"></span>' : '<i class="dot"></i>'}<span>${live.word}</span></button>`;
  const platBtn = (cls) => `<button type="button" class="platp ${cls || ''}" data-open="platforms" aria-haspopup="dialog" aria-expanded="false" aria-controls="sh-platforms" aria-label="הפלטפורמות שלי: ${okN} מתוך ${plat.length} מחוברים${nextP ? `, ${nextP.name} ${stWord[nextP.st]}` : ''}. לפתוח">${plat.map(p => `<span class="pd s-${p.st}">${logo[p.k]}</span>`).join('')}</button>`;
  let i = 0; const r = (cls) => `class="rise ${cls || ''}" style="--i:${i++}"`;

  const nav = [['home', 'chat', 'שיחה'], ['leads', 'users', 'לידים'], ['campaigns', 'megaphone', 'קמפיינים'], ['media', 'image', 'מדיה']];
  const newCount = filled ? 2 : 0;
  const header = `<header class="hdr">
    <div class="hs"><a class="brand" href="?s=home&${keep}"><img src="../assets/brain-head-128.webp" alt=""><span>הקמפיינר</span></a>${liveBtn()}<span class="demo-tag">נתוני דוגמה</span></div>
    <nav class="pill" aria-label="ניווט ראשי">${nav.map(([k, icn, t]) => `<a href="?s=${k}&${keep}" class="${S === k ? 'on' : ''}" ${S === k ? 'aria-current="page"' : ''}>${ic(icn)}<span>${t}</span>${k === 'leads' && newCount ? `<b class="nb num">${newCount}</b>` : ''}</a>`).join('')}</nav>
    <div class="me">${platBtn()}<button type="button" class="mi" aria-label="נגישות">${ic('access')}</button><a class="mi" href="?s=settings&${keep}" aria-label="הגדרות">${ic('gear')}</a>
      <button type="button" class="acct" aria-haspopup="menu"><img src="${D.logo}" alt=""><span><b>${D.biz}</b><small>${D.city}</small></span>${ic('down', 'dn')}</button>
    </div>
  </header>`;
  const dock = `<nav class="dock" aria-label="ניווט ראשי">${[...nav, ['settings', 'gear', 'הגדרות']].map(([k, icn, t]) => `<a href="?s=${k}&${keep}" class="${S === k ? 'on' : ''}">${ic(icn)}<span>${t}</span>${k === 'leads' && newCount ? `<b class="nb num">${newCount}</b>` : ''}</a>`).join('')}</nav>`;
  const mhead = `<div class="mhead"><img src="${D.logo}" alt=""><div><b>${D.biz}</b>${platBtn('m')}</div>${liveBtn('m')}<span class="demo-tag">דוגמה</span><button type="button" class="mi" aria-label="נגישות">${ic('access')}</button></div>`;

  const range = (t) => `<button type="button" class="rng" aria-haspopup="listbox" aria-label="טווח: ${t}. לשנות">${t}${ic('down')}</button>`;
  const masc = (pose, alt) => `<img class="masc" src="../assets/${pose}.webp" alt="${alt}">`;
  // statement: the screen's one sentence + the campaigner beside it
  const say = (pose, alt, big, note, extra) => `<section class="say">
      <div class="say-t"><h1 ${r()}>${big}</h1>${note ? `<p class="note" ${r()}>${note}</p>` : ''}${extra || ''}</div>
      <div class="say-m" ${r()}>${masc(pose, alt)}</div>
    </section>`;
  const mk = (t) => `<mark>${t}</mark>`;

  // ---------- HOME ----------
  function home() {
    const nowLine = filled && LV !== 'none' ? `<button type="button" class="nowl ${live.tone}" data-open="live" aria-haspopup="dialog" aria-controls="sh-live">${live.tone === 'on' ? '<span class="pulse"></span>' : '<i class="dot"></i>'}<span>${live.now}</span>${ic('arrow')}</button>` : '';
    const bubble = filled
      ? `<p class="lead1">${LV === 'none' ? '<b>כרגע לא רץ כלום.</b> רוצים שנפתח קמפיין?' : `<b>${live.say}</b>`}</p>${nowLine}`
      : `<p><b>אני מחובר לדף שלכם בפייסבוק.</b></p><p>ספרו לי מה תרצו למלא, בכתב או בקול, ואני בונה את הקמפיין. אתם רק מאשרים.</p>`;
    const nudge = nextP && !(filled && LV === 'alert') ? `<div class="nudge s-${nextP.st}"><span class="nl">${logo[nextP.k]}</span><span class="ngt"><b>${nextP.st === 'warn' ? 'לפני שעולים: ' + nextP.sub : 'כדאי לחבר ' + nextP.name}</b><small>${nextP.why[nextP.st]}</small></span><button type="button" class="nb3" data-open="platforms" aria-haspopup="dialog" aria-controls="sh-platforms">${nextP.act[nextP.st]}</button></div>` : '';
    const rows = [
      ['קמפיין חדש', 'אני בונה, אתם רק מאשרים', 'הכי מבוקש', 'lead'],
      ['איך הולך?', 'תוצאות בשנייה', filled ? '37 פניות החודש' : '', ''],
      ['הלידים שלי', 'מי פנה ומה רצה', filled ? '2 חדשים' : '', filled ? 'hot' : ''],
      ['לשנות תקציב', 'להעלות או להוריד', filled ? '₪95 ליום' : '', ''],
    ];
    return `<main class="home">
      <div class="stage">
        <div class="host" ${r()}>
          <div class="bubble"><small>הקמפיינר${filled ? ' · עכשיו' : ''}</small>${bubble}${nudge}</div>
          ${masc('m-wave', 'הקמפיינר מנופף לשלום')}
        </div>
        <h1 class="hi" ${r()}>היי ${D.owner},<br>${mk('מה עושים היום?')}</h1>
        <div class="menu">
          <ul>${rows.map(([t, h, m, c]) => `<li ${r()}><button type="button" class="row ${c}"><span class="rt"><b>${t}</b><small>${h}</small></span>${m ? `<span class="rm ${c === 'hot' ? 'hot' : ''}">${c === 'hot' ? '<span class="pulse"></span>' : ''}${m}</span>` : ''}<span class="ra">${ic('arrow')}</span></button></li>`).join('')}</ul>
        </div>
      </div>
      <form class="composer" ${r()} onsubmit="return false">
        <button type="button" class="mic" aria-label="להחזיק ולדבר">${ic('mic')}</button>
        <label class="sr" for="m">הודעה לקמפיינר</label><input id="m" placeholder="לכתוב לקמפיינר, או להחזיק את המיקרופון ולדבר">
        <button type="button" class="att" aria-label="לצרף תמונה">${ic('image')}</button>
        <button class="snd" aria-label="לשלוח">${ic('send')}</button>
      </form>
    </main>`;
  }

  // ---------- LEADS ----------
  function leads() {
    if (!filled) return `<main class="page">
      ${say('m-wait', 'הקמפיינר מחכה עם קפה', `עוד אין פניות ${range('החודש')}`, 'כשמישהי ממלאת טופס במודעה שלכם, היא נכנסת לכאן לבד, ואני שולח לכם התראה.')}
      <section class="how" ${r()} aria-label="איך ליד מגיע">
        <figure class="mini ad"><div class="mh"><img src="${D.logo}" alt=""><span><b>${D.biz}</b><small>ממומן</small></span></div><img class="mimg" src="../assets/nails1.jpg" alt=""><figcaption>רואים את המודעה<small>בפייסבוק ובאינסטגרם</small></figcaption></figure>
        <span class="path" aria-hidden="true"></span>
        <figure class="mini form"><div class="ff"><i>שם</i><b>נועה</b></div><div class="ff"><i>טלפון</i><b class="num" dir="ltr">052-···-····</b></div><div class="ff"><i>מה מעניין אותך?</i><b>לק ג׳ל</b></div><figcaption>ממלאים טופס קצר<small>בלי לצאת מפייסבוק</small></figcaption></figure>
        <span class="path" aria-hidden="true"></span>
        <figure class="mini note"><div class="nt"><img src="../assets/brain-head-128.webp" alt=""><span><b>ליד חדש</b><small>נועה רוצה לק ג׳ל</small></span></div><div class="nb2">${ic('whatsapp')}וואטסאפ</div><figcaption>מגיעים אליכם<small>כאן, ובהתראה לטלפון</small></figcaption></figure>
      </section>
      <div class="one" ${r()}><button class="btn-lime" type="button">${ic('sparkle')}<span>לפתוח קמפיין לידים</span></button><p class="hint">${ic('whatsapp')}בקמפיין לוואטסאפ השיחות מגיעות ישר לוואטסאפ של העסק.</p></div>
    </main>`;
    const fresh = D.leads.filter(l => l.isNew), rest = D.leads.filter(l => !l.isNew);
    return `<main class="page">
      ${say('m-phone', 'הקמפיינר מסתכל בטלפון', `${mk('6 פניות')} ${range('החודש')}`, '<b>2 חדשות מהיום.</b> נועה פנתה לפני 18 דקות. מי שחוזרים אליה מהר, סוגרים יותר תורים.', `<div class="tools" ${r()}><button class="tbtn" type="button">${ic('refresh')}<span>עדכון</span></button><button class="tbtn" type="button">${ic('download')}<span>ייצוא לאקסל</span></button></div>`)}
      <h2 class="lbl" ${r()}><span class="pulse"></span>מחכות לכם</h2>
      <ul class="fresh">${fresh.map(l => `<li ${r('fc')}>
        <div class="fh"><b>${l.name}</b><span class="num">${l.ago}</span></div>
        <p class="want">${l.a[0][1]}<small>${l.a[1][1]}</small></p>
        <div class="fa"><a href="#" class="wa">${ic('whatsapp')}<span>לכתוב בוואטסאפ</span></a><a href="#" class="cl" aria-label="חיוג אל ${l.name}">${ic('phone')}</a></div>
        <p class="ph num" dir="ltr">${l.phone}</p>
      </li>`).join('')}</ul>
      <h2 class="lbl" ${r()}>קודמות</h2>
      <ul class="rows">${rest.map(l => `<li ${r('lr')}>
        <span class="lav" style="--h:${(l.id * 47) % 360}">${l.name[0]}</span>
        <span class="ln"><b>${l.name}</b><small class="num">${l.ago}</small></span>
        <span class="lw"><b>${l.a[0][1]}</b><small>${l.a[1][1]}</small></span>
        <span class="lx"><a href="#" class="wa sm" aria-label="וואטסאפ אל ${l.name}">${ic('whatsapp')}</a><a href="#" class="cl sm" aria-label="חיוג אל ${l.name}">${ic('phone')}</a></span>
        <span class="rel" role="group" aria-label="רלוונטי?"><button type="button" class="${l.good === 'good' ? 'on' : ''}" aria-pressed="${l.good === 'good'}" aria-label="רלוונטי">${ic('thumb')}</button><button type="button" class="dn ${l.good === 'bad' ? 'on' : ''}" aria-pressed="${l.good === 'bad'}" aria-label="לא רלוונטי">${ic('thumb')}</button></span>
      </li>`).join('')}</ul>
    </main>`;
  }

  // ---------- CAMPAIGNS ----------
  function campaigns() {
    if (!filled) return `<main class="page">
      ${say('m-mega', 'הקמפיינר עם מגפון', 'עוד אין קמפיינים.', 'פותחים קמפיין ראשון בשיחה, זה לוקח כמה דקות. אני מכין כמה מודעות, אתם בוחרים אחת ומאשרים.')}
      <section class="fan-wrap" ${r()}>
        <div class="fan" aria-hidden="true">${['nails3.jpg', 'nails1.jpg', 'nails4.jpg'].map((f, k) => `<div class="fcard f${k}"><img src="../assets/${f}" alt=""><span>${['מבצע חנוכה', 'לק ג׳ל ב־120 ₪', 'תור כבר השבוע'][k]}</span></div>`).join('')}<span class="pick">${ic('check')}זאת</span></div>
        <div class="fan-t"><h2>3 מודעות לבחירה</h2><p>אני כותב את הטקסט ומעצב תמונה לכל מודעה, עם הלוגו והצבעים שלכם. אתם רק בוחרים.</p><button class="btn-lime" type="button">${ic('sparkle')}<span>לפתוח קמפיין ראשון</span></button><p class="hint">${ic('clock')}אפשר לשנות או לעצור מתי שרוצים.</p></div>
      </section>
    </main>`;
    const st = { active: ['באוויר', 'live'], in_review: ['בבדיקה בפייסבוק', 'rev'], paused: ['מושהה', 'pz'] };
    return `<main class="page">
      ${say('m-mega', 'הקמפיינר עם מגפון', `${mk('2 באוויר.')} ₪549 ${range('החודש')}`, '<b>37 פניות</b> מ־2 קמפיינים, בערך ₪14.8 לפנייה. מודעת החנוכה מחכה לאישור של פייסבוק.', `<div class="tools" ${r()}><button class="tbtn" type="button">${ic('refresh')}<span>עדכון</span></button><button class="tbtn" type="button" aria-pressed="false">${ic('pause')}<span>גם מושהים (1)</span></button></div>`)}
      <ul class="posters">${D.camps.filter(c => c.status !== 'paused').map(c => { const pct = c.of ? Math.round(c.spend / c.of * 100) : 0; return `<li ${r('pc ' + c.status)}>
        <div class="pimg"><img src="${c.img}" alt="המודעה של ${c.name}"><span class="st ${st[c.status][1]}">${c.status === 'active' ? '<span class="pulse"></span>' : ic('clock')}${st[c.status][0]}</span>
          ${c.status === 'in_review' ? '' : `<label class="sw"><input type="checkbox" ${c.status !== 'paused' ? 'checked' : ''} aria-label="להפעיל או לעצור את ${c.name}"><span class="knob"><em>רץ</em></span></label>`}</div>
        <div class="pb"><b class="pn">${c.name}</b><small>${c.obj} · <span class="num">₪${c.budget}</span> ליום</small>
          ${c.status === 'in_review' ? `<p class="wait">פייסבוק בודקים את המודעה לפני שהיא עולה. כשתאושר, היא תתחיל לרוץ לבד.</p>` : `
          <div class="pr num"><b>${c.results}</b><span>${c.res}<small>${c.cpr} ל${c.res === 'שיחות' ? 'שיחה' : 'ליד'} · ${c.impr} חשיפות</small></span></div>
          <div class="ps"><div class="track"><i style="width:${pct}%"></i></div><small class="num">₪${c.spend} מתוך ₪${c.of} החודש</small></div>`}
          <button type="button" class="chg">${ic('chat')}<span>לבקש שינוי בשיחה</span></button>
        </div></li>`; }).join('')}</ul>
    </main>`;
  }

  // ---------- MEDIA ----------
  function media() {
    if (!filled) return `<main class="page">
      <section class="frame-stage" ${r()}>
        <div class="fs-t"><h1>תנו לי ${mk('תמונות אמיתיות')}.</h1><p class="note">אני מציע אותן כשאני מכין מודעות, אז מעלים פעם אחת. מודעה עם תמונה שלכם נראית אמינה יותר.</p>
          <button class="btn-lime" type="button">${ic('upload')}<span>להעלות תמונות</span></button><p class="hint">או לגרור אותן לתוך המסגרת</p></div>
        <div class="fs-m"><img src="../assets/m-frame.webp" alt="הקמפיינר מחזיק מסגרת ריקה"><span class="drop-in">${ic('upload')}גוררים לכאן</span></div>
      </section>
      <h2 class="lbl" ${r()}>רעיונות לתמונה ראשונה</h2>
      <ul class="ideas">${[['העסק', 'החזית או המקום מבפנים', 'image'], ['שירות', 'העבודה שלכם מקרוב, לפני ואחרי', 'sparkle'], ['מוצר', 'מה שמוכרים, על רקע נקי', 'layers'], ['לוגו', 'נכנס לכל מודעה', 'check']].map(([t, s, icn]) => `<li ${r()}><button type="button"><b>${t}</b><small>${s}</small><span>${ic('plus')}</span></button></li>`).join('')}</ul>
    </main>`;
    const counts = D.cats.map(c => [c, D.media.filter(m => m.cat === c).length]);
    return `<main class="page">
      ${say('m-frame', 'הקמפיינר מחזיק מסגרת', `${mk('8 תמונות')} שלכם.`, 'כשאני מכין מודעה, אני מציע קודם את אלה. הכי יעזור לי עוד תמונה של המקום.', `<div class="tools" ${r()}><button class="btn-ink" type="button">${ic('upload')}<span>להעלות</span></button></div>`)}
      <div class="tabs" role="tablist" ${r()}><button role="tab" aria-selected="true" class="on">הכול <span class="num">8</span></button>${counts.map(([c, n]) => `<button role="tab" aria-selected="false">${c} <span class="num">${n}</span></button>`).join('')}</div>
      <div class="board">
        <figure ${r('bt logo')}><img src="${D.logo}" alt="לוגו"><figcaption><span class="cat">לוגו</span><button type="button">להחליף</button></figcaption></figure>
        ${D.media.map((m, k) => `<figure ${r('bt' + (k === 1 || k === 3 ? ' tall' : ''))}><img src="${m.src}" alt="${m.alt}"><figcaption><span class="cat">${m.cat}</span><button type="button">להחליף</button></figcaption></figure>`).join('')}
        <button type="button" ${r('bt want')}>${ic('plus')}<b>עוד תמונה של המקום</b><small>הכי יעזור לי עכשיו</small></button>
        <button type="button" ${r('bt dropt')}>${ic('upload')}<b>גוררים לכאן</b><small>תמונות או סרטונים</small></button>
      </div>
    </main>`;
  }

  // ---------- SHEETS ----------
  const sheetHead = (id, title) => `<div class="shh"><h2 id="${id}-t">${title}</h2><span class="demo-tag">נתוני דוגמה</span><button type="button" class="shx" data-close aria-label="לסגור">${ic('x')}</button></div>`;
  function liveSheet() {
    const rows = live.camps.map(([id, t]) => { const c = C(id); return `<li class="lc ${t}"><img src="${c.img}" alt=""><span class="lt"><b>${c.name}</b><small>${campWord[t](id)}</small></span><span class="lp" aria-label="פייסבוק ואינסטגרם">${logo.page}${logo.ig}</span></li>`; }).join('');
    const body = LV === 'none'
      ? `<div class="sh-empty"><img src="../assets/m-wait.webp" alt="הקמפיינר מחכה עם קפה"><p>כשיהיה קמפיין באוויר, תראו כאן מה רץ, כמה יצא היום ומי פנתה.</p></div>`
      : `${showSpend ? `<div class="meter"><div class="mt"><span>היום</span><b class="num"><span data-tick="${spent}" data-max="${budget - 3}">₪${spent}</span> <small>מתוך ₪${budget}</small></b></div><div class="track"><i style="width:${Math.round(spent / budget * 100)}%"></i></div></div>` : ''}
         <ul class="lcs">${rows}</ul>
         ${LV === 'running' ? `<p class="feed" aria-live="polite"><span class="pulse"></span><span class="fd">ליד אחרון: <b>${D.leads[0].name}</b>, לפני <span class="num" data-ago="${L.lastLead.min}">${L.lastLead.min}</span> דק׳</span></p>` : ''}`;
    return `<div class="sheet" id="sh-live" role="dialog" aria-modal="true" aria-labelledby="sh-live-t" data-from="live" hidden>
      ${sheetHead('sh-live', 'מה עובד עכשיו')}
      <div class="shs ${live.tone}"><img src="../assets/brain-head-128.webp" alt=""><div><p class="s1">${live.say}</p><p class="s2">${live.now}</p></div></div>
      ${body}
      ${live.cta ? `<div class="sha"><button type="button" class="${LV === 'alert' || LV === 'none' ? 'btn-lime' : 'btn-ink'}">${ic(LV === 'none' ? 'sparkle' : LV === 'alert' ? 'chat' : 'users')}<span>${live.cta}</span></button></div>` : ''}
    </div>`;
  }
  function platSheet() {
    return `<div class="sheet" id="sh-platforms" role="dialog" aria-modal="true" aria-labelledby="sh-platforms-t" data-from="platforms" hidden>
      ${sheetHead('sh-platforms', 'הפלטפורמות שלי')}
      <div class="shs"><img src="../assets/brain-head-128.webp" alt=""><div><p class="s1">${nextP ? (nextP.st === 'warn' ? 'כמעט מוכנים. חסר רק אמצעי תשלום.' : `הכול מחובר חוץ מ${nextP.name}.`) : 'הכול מחובר.'}</p><p class="s2">את כל החיבורים אפשר לשנות גם בהגדרות.</p></div></div>
      <ul class="pls">${plat.map(p => `<li class="pl s-${p.st}"><span class="plg">${logo[p.k]}</span><span class="plt"><b>${p.name}</b><small>${p.why[p.st]}</small></span><span class="pls2"><em class="chip s-${p.st}">${stWord[p.st]}</em><button type="button" class="${p.st === 'ok' ? 'lnk' : p === nextP ? (p.st === 'warn' ? 'btn-ink sm lime' : 'btn-ink sm') : 'btn-ln sm'}">${p.act[p.st]}</button></span></li>`).join('')}</ul>
    </div>`;
  }

  const view = { home, leads, campaigns, media }[S] || home;
  document.getElementById('app').innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><radialGradient id="igg" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".05" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285AEB"/></radialGradient></defs></svg>${header}${mhead}<div class="main s-${S} ${filled ? 'is-filled' : 'is-empty'}">${view()}</div>${dock}<div class="scrim" data-close hidden></div>${liveSheet()}${platSheet()}`;
  document.title = `הקמפיינר · כיוון B · ${S}`;

  // ---------- behaviour ----------
  const mob = () => matchMedia('(max-width: 760px)').matches;
  const scrim = document.querySelector('.scrim');
  let cur = null, opener = null;
  function place(sh, btn) {
    if (mob() || !btn) { sh.style.cssText = ''; return; }
    const r = btn.getBoundingClientRect(), W = innerWidth, w = Math.min(440, W - 32);
    let right = W - r.right; right = Math.max(16, Math.min(right, W - w - 16));
    sh.style.top = (r.bottom + 10) + 'px'; sh.style.right = right + 'px'; sh.style.width = w + 'px';
    const left = W - right - w, ox = Math.max(16, Math.min(w - 16, r.left + r.width / 2 - left));
    sh.style.transformOrigin = `${Math.round(ox)}px top`;
  }
  function open(k, btn, instant) {
    if (cur) close(true);
    const sh = document.getElementById('sh-' + k); if (!sh) return;
    opener = btn || document.querySelector(`[data-open="${k}"]:not(.m)`) ;
    const vis = [...document.querySelectorAll(`[data-open="${k}"]`)].find(b => b.offsetParent);
    place(sh, btn && btn.offsetParent ? (btn.closest('.hdr,.mhead') ? btn : vis) : vis);
    sh.hidden = false; scrim.hidden = false; cur = sh;
    document.querySelectorAll(`[aria-controls="sh-${k}"]`).forEach(b => b.setAttribute('aria-expanded', 'true'));
    if (instant) sh.classList.add('in', 'now'), scrim.classList.add('in');
    else requestAnimationFrame(() => { sh.classList.add('in'); scrim.classList.add('in'); });
    if (!instant) sh.querySelector('.shx').focus({ preventScroll: true });
  }
  function close(instant) {
    if (!cur) return; const sh = cur; cur = null;
    document.querySelectorAll(`[aria-controls="${sh.id}"]`).forEach(b => b.setAttribute('aria-expanded', 'false'));
    sh.classList.remove('in', 'now'); scrim.classList.remove('in');
    const done = () => { sh.hidden = true; scrim.hidden = true; };
    if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) done(); else setTimeout(done, 200);
    if (opener && !instant) opener.focus({ preventScroll: true });
  }
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); const k = o.dataset.open; (cur && cur.id === 'sh-' + k) ? close() : open(k, o); return; }
    if (e.target.closest('[data-close]')) close();
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  addEventListener('resize', () => { if (cur) place(cur, [...document.querySelectorAll(`[aria-controls="${cur.id}"]`)].find(b => b.offsetParent && b.closest('.hdr,.mhead'))); });
  if (OPEN) open(OPEN, null, true);

  // ticking numbers (only when motion is allowed and not freezing for a screenshot)
  const still = q.has('shot') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still) {
    setInterval(() => document.querySelectorAll('[data-tick]').forEach(el => {
      const v = +el.dataset.tick, max = +el.dataset.max; if (v >= max) return;
      el.dataset.tick = v + 1; el.textContent = '₪' + (v + 1); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    }), 7000);
    setInterval(() => document.querySelectorAll('[data-ago]').forEach(el => { el.dataset.ago = +el.dataset.ago + 1; el.textContent = el.dataset.ago; }), 60000);
  }
})();
