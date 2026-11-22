// Direction A · "לוח חי": every screen opens with what is happening right now.
(function () {
  const D = window.DEMO, q = new URLSearchParams(location.search);
  const S = q.get('s') || 'home', ST = q.get('st') || 'filled';
  if (q.has('shot')) document.documentElement.classList.add('shot');
  const filled = ST !== 'empty';
  let i = 0; const r = () => `class="rise" style="--i:${i++}"`;
  const rr = (cls) => `class="rise ${cls}" style="--i:${i++}"`;

  // ---------- shell ----------
  const nav = [['home', 'chat', 'שיחה'], ['leads', 'users', 'לידים'], ['campaigns', 'megaphone', 'קמפיינים'], ['media', 'image', 'מדיה'], ['settings', 'gear', 'הגדרות']];
  const newCount = filled ? D.leads.filter(l => l.isNew).length : 0;
  const rail = `<nav class="rail" aria-label="ניווט ראשי">
    <a class="brand" href="?s=home&st=${ST}" aria-label="הקמפיינר"><img src="../assets/brain-head-128.webp" alt=""></a>
    ${nav.map(([k, icn, t]) => `<a href="?s=${k}&st=${ST}" class="ri ${S === k ? 'on' : ''}" ${S === k ? 'aria-current="page"' : ''}>${ic(icn)}<span>${t}</span>${k === 'leads' && newCount ? `<b class="badge num">${newCount}</b>` : ''}</a>`).join('')}
    <span class="grow"></span>
    <button class="ri sm" type="button">${ic('access')}<span>נגישות</span></button>
    <button class="ri sm" type="button">${ic('logout')}<span>יציאה</span></button>
  </nav>`;
  const tabbar = `<nav class="tabbar" aria-label="ניווט ראשי">${nav.map(([k, icn, t]) => `<a href="?s=${k}&st=${ST}" class="tb ${S === k ? 'on' : ''}">${ic(icn)}<span>${t}</span>${k === 'leads' && newCount ? `<b class="badge num">${newCount}</b>` : ''}</a>`).join('')}</nav>`;
  const acct = `<div class="acct"><img class="av" src="${D.logo}" alt=""><div><b>${D.biz}</b><small><i class="fb"></i>מחובר לפייסבוק · ${D.page}</small></div></div>`;
  const top = `<header class="top">${acct}<div class="tools"><span class="demo-tag">נתוני דוגמה</span>${S === 'home' ? `<button class="ghost-btn" type="button">${ic('list')}<span>שיחות</span></button>` : `<button class="ghost-btn icon-only m-only" type="button" aria-label="נגישות">${ic('access')}</button>`}</div></header>`;

  // ---------- pieces ----------
  const ranges = ['היום', 'השבוע', 'החודש'];
  const seg = (sel) => `<div class="seg" role="radiogroup" aria-label="טווח תאריכים">
      ${ranges.map(x => `<button role="radio" aria-checked="${x === sel}" class="${x === sel ? 'on' : ''}" type="button">${x}</button>`).join('')}
      <button class="more" type="button" aria-haspopup="menu">${ic('cal')}<span>עוד</span>${ic('down', 'dn')}</button>
    </div>`;
  const mascot = (pose, cls, alt) => `<img class="masc ${cls || ''}" src="../assets/${pose}.webp" alt="${alt || 'הקמפיינר'}">`;
  const steps = (arr) => `<ol class="steps">${arr.map(([icn, t, s], k) => `<li ${r()}><span class="sic">${ic(icn)}</span><b>${t}</b><small>${s}</small>${k < arr.length - 1 ? `<span class="join" aria-hidden="true">${ic('arrow')}</span>` : ''}</li>`).join('')}</ol>`;
  const head = (title, sub, actions) => `<div class="phead"><div ${r()}><h1>${title}</h1><p class="sub" aria-live="polite">${sub}</p></div><div class="pact" ${r()}>${actions || ''}</div></div>`;

  // ---------- HOME ----------
  function home() {
    const live = filled ? `
      <section ${rr('now')} aria-label="מה קורה עכשיו">
        <div class="now-l"><span class="pulse"></span><div><small>הקמפיינר עכשיו</small><b>עוקב אחרי 2 קמפיינים באוויר. מודעת החנוכה בבדיקה של פייסבוק.</b></div></div>
        <dl class="now-r num"><div><dt>לידים היום</dt><dd>2</dd></div><div><dt>הוצאה היום</dt><dd>₪41</dd></div><div><dt>חשיפות היום</dt><dd>2,140</dd></div></dl>
      </section>` : `
      <section ${rr('now idle')} aria-label="מה קורה עכשיו">
        <div class="now-l"><span class="dot-idle"></span><div><small>הקמפיינר עכשיו</small><b>מחובר לפייסבוק ומוכן. עוד אין קמפיינים באוויר.</b></div></div>
        <div class="now-steps"><span>מספרים מה רוצים</span>${ic('arrow')}<span>בוחרים מודעה</span>${ic('arrow')}<span>מאשרים ועולים לאוויר</span></div>
      </section>`;
    const acts = filled
      ? [['chart', 'איך הולך?', 'תוצאות בשנייה', '<span class="meta num">37 פניות החודש</span>'],
         ['users', 'הלידים שלי', 'מי פנה ומה רצה', '<span class="meta new"><span class="pulse"></span>2 חדשים</span>'],
         ['coins', 'לשנות תקציב', 'להעלות או להוריד', '<span class="meta num">₪95 ליום כרגע</span>']]
      : [['chart', 'איך הולך?', 'תוצאות בשנייה', ''], ['users', 'הלידים שלי', 'מי פנה ומה רצה', ''], ['coins', 'לשנות תקציב', 'להעלות או להוריד', '']];
    return `${top}
    <main class="home">
      <p class="eyebrow" ${r()}>הקמפיינר</p>
      <h1 class="hello" ${r()}>היי ${D.owner}, <em>מה עושים היום?</em></h1>
      ${live}
      <div class="hgrid">
        <button type="button" ${rr('hero')}>
          <span class="tag">${ic('sparkle')}הכי מבוקש</span>
          <span class="htxt"><b>קמפיין חדש</b><small>אני בונה, אתם רק מאשרים</small></span>
          
          ${mascot('m-wave', 'hm', '')}
        </button>
        <ul class="acts" ${r()}>
          ${acts.map(([icn, t, s, m]) => `<li><button type="button" class="act"><span class="aic">${ic(icn)}</span><span class="atx"><b>${t}</b><small>${s}</small></span>${m}<span class="chev">${ic('chevron')}</span></button></li>`).join('')}
        </ul>
      </div>
    </main>
    <div class="composer-wrap" ${r()}>
      ${filled ? `<div class="sugg"><button type="button">לעצור את כל הקמפיינים</button><button type="button">להעלות מבצע לחנוכה</button><button type="button">מה עם התקציב השבוע?</button></div>` : `<div class="sugg"><button type="button">אני רוצה יותר לקוחות ללק ג׳ל</button><button type="button">איך זה עובד?</button></div>`}
      <form class="composer" onsubmit="return false"><button type="button" class="cbtn" aria-label="לצרף תמונה">${ic('image')}</button><label class="sr" for="msg">הודעה לקמפיינר</label><input id="msg" placeholder="לכתוב לקמפיינר, או ללחוץ על המיקרופון ולדבר"><button type="button" class="cbtn" aria-label="להקליט">${ic('mic')}</button><button class="send" aria-label="לשלוח">${ic('send')}</button></form>
    </div>`;
  }

  // ---------- LEADS ----------
  function leads() {
    if (!filled) return `${top}<main class="page">
      ${head('לידים', '0 לידים החודש', `<button class="ghost-btn" type="button">${ic('refresh')}<span>עדכון</span></button>`)}
      <div class="bar" ${r()}>${seg('החודש')}</div>
      <section ${rr('empty')}>
        ${mascot('m-wait', 'em-m', 'הקמפיינר מחכה עם כוס קפה')}
        <div class="em-b">
          <h2>אין לידים בטווח הזה</h2>
          <p>כשמישהי ממלאת טופס במודעה שלכם, היא מופיעה כאן לבד, ותקבלו התראה.</p>
          ${steps([['megaphone', 'רואים את המודעה', 'בפייסבוק ובאינסטגרם'], ['form', 'ממלאים טופס קצר', 'שם, טלפון ומה רוצים'], ['bell', 'מופיעים כאן', 'עם כפתור לוואטסאפ']])}
          <div class="em-act"><button class="btn-ink" type="button">${ic('chat')}<span>לפתוח קמפיין לידים</span></button><span class="hint">${ic('whatsapp')}בקמפיין לוואטסאפ השיחות מגיעות ישר לוואטסאפ של העסק.</span></div>
        </div>
      </section></main>`;
    const groups = [['today', 'היום'], ['yday', 'אתמול'], ['older', 'מוקדם יותר']];
    const card = (l) => `<li ${rr('lead' + (l.isNew ? ' is-new' : ''))}>
        <div class="lh"><span class="lav" style="--h:${(l.id * 47) % 360}">${l.name[0]}</span><div class="lnm"><b>${l.name}</b><small class="num">${l.ago}</small></div>${l.isNew ? '<span class="newtag"><span class="pulse"></span>חדש</span>' : ''}</div>
        <dl class="lans">${l.a.map(([qq, a]) => `<div><dt>${qq}</dt><dd>${a}</dd></div>`).join('')}</dl>
        <div class="lfoot">
          <a class="wa" href="#" aria-label="וואטסאפ אל ${l.name}">${ic('whatsapp')}<span>וואטסאפ</span></a>
          <a class="call" href="#" aria-label="חיוג אל ${l.name}">${ic('phone')}<span class="num" dir="ltr">${l.phone}</span></a>
          <div class="rel" role="group" aria-label="רלוונטי?"><span>רלוונטי?</span><button type="button" class="${l.good === 'good' ? 'on' : ''}" aria-pressed="${l.good === 'good'}">כן</button><button type="button" class="${l.good === 'bad' ? 'on bad' : ''}" aria-pressed="${l.good === 'bad'}">לא</button></div>
        </div>
        <p class="lsrc">${ic('megaphone')}${l.camp}</p>
      </li>`;
    return `${top}<main class="page">
      ${head('לידים', '<span class="num">6</span> לידים החודש · <b class="hl">2 חדשים מהיום</b>', `<button class="ghost-btn" type="button">${ic('refresh')}<span>עדכון</span></button><button class="btn-ink sm" type="button">${ic('download')}<span>ייצוא לאקסל</span></button>`)}
      <div class="bar" ${r()}>${seg('החודש')}</div>
      ${groups.map(([k, t]) => { const ls = D.leads.filter(l => l.day === k); return ls.length ? `<h3 class="grp" ${r()}>${t}<span class="num">${ls.length}</span></h3><ul class="leads">${ls.map(card).join('')}</ul>` : ''; }).join('')}
    </main>`;
  }

  // ---------- CAMPAIGNS ----------
  function campaigns() {
    if (!filled) return `${top}<main class="page">
      ${head('קמפיינים', '0 קמפיינים', '')}
      <section ${rr('empty')}>
        ${mascot('m-mega', 'em-m', 'הקמפיינר עם מגפון')}
        <div class="em-b">
          <h2>עוד אין קמפיינים</h2>
          <p>פותחים קמפיין ראשון בשיחה, זה לוקח כמה דקות. אין טפסים ואין הגדרות.</p>
          ${steps([['chat', 'מספרים מה רוצים', 'בכתב או בקול'], ['image', 'בוחרים מודעה', 'אני מכין כמה, אתם בוחרים'], ['check', 'מאשרים', 'והקמפיין עולה לפייסבוק']])}
          <div class="em-act"><button class="btn-lime" type="button">${ic('sparkle')}<span>לפתוח קמפיין ראשון</span></button><span class="hint">${ic('clock')}אפשר לשנות או לעצור מתי שרוצים.</span></div>
        </div>
      </section></main>`;
    const st = { active: ['באוויר', 'live'], in_review: ['בבדיקה בפייסבוק', 'rev'], paused: ['מושהה', 'pz'] };
    const card = (c) => {
      const pct = c.of ? Math.round(c.spend / c.of * 100) : 0;
      return `<li ${rr('camp ' + c.status)}>
        <img class="cimg" src="${c.img}" alt="המודעה של ${c.name}">
        <div class="cb">
          <div class="ch"><div><b>${c.name}</b><small>פייסבוק ואינסטגרם · ${c.obj} · <span class="num">₪${c.budget}</span> ליום</small></div>
            <span class="st ${st[c.status][1]}">${c.status === 'active' ? '<span class="pulse"></span>' : ''}${st[c.status][0]}</span></div>
          ${c.status === 'in_review' ? `<p class="revnote">${ic('clock')}פייסבוק בודקים את המודעה לפני שהיא עולה. כשתאושר, היא תתחיל לרוץ לבד.</p>` : `
          <div class="crow"><div class="cm num"><div class="big"><b>${c.results}</b><span>${c.res}</span></div><div><b>${c.cpr}</b><span>עלות ל${c.res === 'שיחות' ? 'שיחה' : 'ליד'}</span></div><div><b>${c.impr}</b><span>חשיפות</span></div></div>
          <div class="spend"><div class="sl"><span>הוצאה החודש</span><b class="num">₪${c.spend} <small>מתוך ₪${c.of}</small></b></div><div class="track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="הוצאה מתוך התקציב"><i style="width:${pct}%"></i></div></div></div>`}
          <div class="cf">
            <label class="sw"><input type="checkbox" ${c.status !== 'paused' ? 'checked' : ''} ${c.status === 'in_review' ? 'disabled' : ''}><span class="knob"></span><span>${c.status === 'paused' ? 'מושהה' : 'רץ'}</span></label>
            <button class="txt-btn" type="button">${ic('chat')}<span>לבקש שינוי בשיחה</span></button>
          </div>
        </div></li>`;
    };
    return `${top}<main class="page">
      ${head('קמפיינים', '<span class="num">3</span> קמפיינים · 2 באוויר', `<button class="ghost-btn" type="button">${ic('refresh')}<span>עדכון</span></button>`)}
      <div class="bar" ${r()}>${seg('החודש')}<label class="chk"><input type="checkbox"><span>להציג גם מושהים (1)</span></label></div>
      <section ${rr('sum')} aria-label="סיכום החודש"><div><small>הוצאה החודש</small><b class="num">₪549</b></div><div><small>פניות</small><b class="num">37</b><em>14 לידים · 23 שיחות</em></div><div><small>עלות ממוצעת לפנייה</small><b class="num">₪14.8</b></div></section>
      <ul class="camps">${D.camps.filter(c => c.status !== 'paused').map(card).join('')}</ul>
    </main>`;
  }

  // ---------- MEDIA ----------
  function media() {
    const shelves = D.cats.map(cat => {
      const items = filled ? D.media.filter(m => m.cat === cat) : [];
      return `<section ${rr('shelf' + (items.length ? '' : ' none') + (items.length > 2 ? ' wide' : ''))}>
        <div class="sh-h"><h3>${cat} <span class="num">${items.length || ''}</span></h3><small>${D.catHint[cat]}</small></div>
        <div class="sh-row">${items.map(m => `<figure class="tile"><img src="${m.src}" alt="${m.alt}"><figcaption><button type="button">להחליף</button></figcaption></figure>`).join('')}
          <button class="add" type="button">${ic('plus')}<span>${items.length ? 'עוד' : 'להוסיף ' + (cat === 'אחר' ? 'תמונה' : cat === 'העסק' ? 'תמונה של העסק' : cat === 'שירות' ? 'תמונה של העבודה' : cat === 'מוצר' ? 'תמונת מוצר' : 'גרפיקה')}</span></button></div>
      </section>`;
    }).join('');
    return `${top}<main class="page">
      ${head('המדיה שלי', 'התמונות והסרטונים של העסק. כשאני מכין מודעות אני מציע להשתמש בהם, אז מעלים פעם אחת.', `<button class="btn-ink sm" type="button">${ic('upload')}<span>להעלות</span></button>`)}
      <div class="mtop">
        <div ${rr('logo-slot')}><img src="${D.logo}" alt="הלוגו של ${D.biz}"><div><b>לוגו</b><small>נכנס לכל מודעה</small><button class="txt-btn" type="button">להחליף</button></div></div>
        <div ${rr('drop' + (filled ? '' : ' big'))}>
          ${filled ? '' : mascot('m-frame', 'dm', 'הקמפיינר מחזיק מסגרת ריקה')}
          <div class="dtx"><b>${filled ? 'גוררים לכאן עוד תמונות או סרטונים' : 'תנו לי תמונות אמיתיות של העסק'}</b><small>${filled ? 'אני ממיין לבד לפי סוג. אפשר לתקן אחר כך.' : 'מודעה עם תמונה שלכם נראית אמינה יותר ממודעה עם תמונה כללית. גוררים לכאן או לוחצים להעלות.'}</small></div>
          <button class="btn-${filled ? 'ghost' : 'lime'}" type="button">${ic('upload')}<span>לבחור קבצים</span></button>
        </div>
      </div>
      ${filled ? `<p class="mhint" ${r()}>${ic('sparkle')}<span><b>8 תמונות.</b> בפעם הבאה שאכין מודעה, אציע קודם את אלה. עוד תמונה של המקום או שלך בעבודה תעזור.</span></p>` : ''}
      <div class="shelves ${filled ? '' : 'starter'}">${filled ? '' : `<h3 class="grp" ${r()}>מה כדאי להעלות</h3>`}${shelves}</div>
    </main>`;
  }

  const view = { home, leads, campaigns, media }[S] || home;
  document.getElementById('app').innerHTML = `${rail}<div class="main s-${S}">${view()}</div>${tabbar}`;
  document.title = `הקמפיינר · כיוון A · ${S}`;
})();
