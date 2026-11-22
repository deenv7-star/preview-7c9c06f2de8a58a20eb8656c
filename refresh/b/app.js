// Direction B · "הקמפיינר מספר": each screen opens with one plain sentence from the campaigner, then one action.
(function () {
  const D = window.DEMO, q = new URLSearchParams(location.search);
  const S = q.get('s') || 'home', ST = q.get('st') || 'filled';
  if (q.has('shot')) document.documentElement.classList.add('shot');
  const filled = ST !== 'empty';
  let i = 0; const r = (cls) => `class="rise ${cls || ''}" style="--i:${i++}"`;

  const nav = [['home', 'chat', 'שיחה'], ['leads', 'users', 'לידים'], ['campaigns', 'megaphone', 'קמפיינים'], ['media', 'image', 'מדיה']];
  const newCount = filled ? 2 : 0;
  const header = `<header class="hdr">
    <a class="brand" href="?s=home&st=${ST}"><img src="../assets/brain-head-128.webp" alt=""><span>הקמפיינר</span></a>
    <nav class="pill" aria-label="ניווט ראשי">${nav.map(([k, icn, t]) => `<a href="?s=${k}&st=${ST}" class="${S === k ? 'on' : ''}" ${S === k ? 'aria-current="page"' : ''}>${ic(icn)}<span>${t}</span>${k === 'leads' && newCount ? `<b class="nb num">${newCount}</b>` : ''}</a>`).join('')}</nav>
    <div class="me"><span class="demo-tag">נתוני דוגמה</span><button type="button" class="mi" aria-label="נגישות">${ic('access')}</button><a class="mi" href="?s=settings&st=${ST}" aria-label="הגדרות">${ic('gear')}</a>
      <button type="button" class="acct" aria-haspopup="menu"><img src="${D.logo}" alt=""><span><b>${D.biz}</b><small><i class="ok"></i>מחובר לפייסבוק</small></span>${ic('down', 'dn')}</button>
    </div>
  </header>`;
  const dock = `<nav class="dock" aria-label="ניווט ראשי">${[...nav, ['settings', 'gear', 'הגדרות']].map(([k, icn, t]) => `<a href="?s=${k}&st=${ST}" class="${S === k ? 'on' : ''}">${ic(icn)}<span>${t}</span>${k === 'leads' && newCount ? `<b class="nb num">${newCount}</b>` : ''}</a>`).join('')}</nav>`;
  const mhead = `<div class="mhead"><img src="${D.logo}" alt=""><div><b>${D.biz}</b><small><i class="ok"></i>מחובר לפייסבוק</small></div><span class="demo-tag">דוגמה</span><button type="button" class="mi" aria-label="נגישות">${ic('access')}</button></div>`;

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
    const bubble = filled
      ? `<p><b>מאז אתמול נכנסו 4 לידים</b>, 2 מהם היום.</p><p>הקמפיין "לק ג׳ל" מביא ליד ב־<span class="num">₪22.7</span>.</p><p>מודעת החנוכה עוד בבדיקה של פייסבוק.</p>`
      : `<p><b>אני מחובר לדף שלכם בפייסבוק.</b></p><p>ספרו לי מה תרצו למלא, בכתב או בקול, ואני בונה את הקמפיין. אתם רק מאשרים.</p>`;
    const rows = [
      ['קמפיין חדש', 'אני בונה, אתם רק מאשרים', 'הכי מבוקש', 'lead'],
      ['איך הולך?', 'תוצאות בשנייה', filled ? '37 פניות החודש' : '', ''],
      ['הלידים שלי', 'מי פנה ומה רצה', filled ? '2 חדשים' : '', filled ? 'hot' : ''],
      ['לשנות תקציב', 'להעלות או להוריד', filled ? '₪95 ליום' : '', ''],
    ];
    return `<main class="home">
      <div class="stage">
        <div class="host" ${r()}>
          <div class="bubble" role="status"><small>${filled ? '<span class="pulse"></span>הקמפיינר · עכשיו' : 'הקמפיינר'}</small>${bubble}</div>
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

  const view = { home, leads, campaigns, media }[S] || home;
  document.getElementById('app').innerHTML = `${header}${mhead}<div class="main s-${S} ${filled ? 'is-filled' : 'is-empty'}">${view()}</div>${dock}`;
  document.title = `הקמפיינר · כיוון B · ${S}`;
})();
