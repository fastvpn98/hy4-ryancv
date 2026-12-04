/* hy4-ryancv — faithful RyanCV renderer (two-column CV layout) */
(function () {
  'use strict';
  const { I18N } = window;
  const { DEMOS, load, save } = window.RCData;
  let state = load();
  let t = I18N[state.settings.lang] || I18N.fa;

  function demo() { return DEMOS.find(d => d.id === state.settings.demo) || DEMOS[0]; }
  function c(path) {
    const parts = path.split('.'); let v = state.content;
    for (const p of parts) v = v && v[p];
    return (v !== undefined && v !== null && v !== '') ? v : null;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
  function L() { return state.settings.lang; }
  function cv(key, fallback) { return c(`${L()}.${key}`) || fallback; }

  function applyTheme() {
    const d = demo();
    const accent = state.settings.accent || d.accent;
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--bg1', shade(accent, 18));
    document.documentElement.style.setProperty('--bg2', shade(accent, -8));
    document.body.classList.toggle('dark', !!state.settings.dark || d.dark);
    document.documentElement.lang = t.lang;
    document.documentElement.dir = t.dir;
    document.body.setAttribute('dir', t.dir);
  }
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const cl = v => Math.max(0, Math.min(255, v + amt));
    return '#' + [cl(n >> 16), cl((n >> 8) & 255), cl(n & 255)].map(v => v.toString(16).padStart(2,'0')).join('');
  }

  function bubbles() {
    let li = '';
    for (let i = 0; i < 14; i++) {
      const s = 40 + (i * 37) % 130;
      li += `<li style="width:${s}px;height:${s}px;left:${(i*73)%100}%;animation-duration:${9+(i%7)*3}s;animation-delay:${i*1.3}s"></li>`;
    }
    return `<div class="bubbles">${li}</div>`;
  }

  function sidebar() {
    const h = t.hero, name = cv('hero.name', h.name), role = cv('hero.role', h.role);
    const loc = cv('hero.location', h.location);
    const ct = t.contact;
    const email = cv('contact.email', 'ryan@example.com');
    const phone = cv('contact.phone', '+1 234 567 8900');
    return `<aside class="side">
      <div class="avatar"><img alt="${esc(name)}" src="https://ryancv.bslthemes.com/default/wp-content/uploads/sites/29/2021/12/man5_big.jpeg" onerror="this.style.display='none';this.parentNode.textContent='${esc(name.charAt(0))}'"></div>
      <h1>${esc(name)}</h1>
      <div class="typed" id="typed"></div>
      <div class="socials">
        <a href="#" aria-label="dribbble">◉</a><a href="#" aria-label="twitter">𝕏</a>
        <a href="#" aria-label="github">⚙</a><a href="#" aria-label="spotify">♫</a>
        <a href="#" aria-label="linkedin">in</a>
      </div>
      <div class="side-actions">
        <a href="#" class="btn">↓ ${esc(h.download)}</a>
        <a href="#contact" class="btn ghost">✉ ${esc(h.contactMe)}</a>
      </div>
      <div class="side-info">
        <div class="row"><span class="ic">⌖</span><div><b>${esc(ct.address)}</b><span>${esc(loc)}</span></div></div>
        <div class="row"><span class="ic">✉</span><div><b>${esc(ct.email)}</b><span>${esc(email)}</span></div></div>
        <div class="row"><span class="ic">☎</span><div><b>${esc(ct.phone)}</b><span>${esc(phone)}</span></div></div>
        <div class="row"><span class="ic">◎</span><div><b>${esc(t.about.website)}</b><span>hy4-ryancv</span></div></div>
      </div>
    </aside>`;
  }

  function topbar() {
    const n = t.nav;
    const items = ['about','resume','works','blog','contact','products'];
    return `<div class="topbar">
      <button class="icon-btn burger" id="burger">☰</button>
      <nav class="nav" id="nav">${items.map((id,i)=>`<a href="#${id}">${esc(n[id])}</a>`).join('')}</nav>
      <div class="controls">
        <span class="lang"><button data-lang="fa" class="${t.lang==='fa'?'active':''}">FA</button><button data-lang="en" class="${t.lang==='en'?'active':''}">EN</button></span>
        <button class="icon-btn" id="themeBtn" title="Theme">${state.settings.dark?'☀':'☾'}</button>
        <button class="icon-btn" title="Cart">▣</button>
      </div>
    </div>`;
  }

  function head(no, title, accent) {
    return `<div class="sec-head"><span class="no">${no}</span><h2>${accent?'<span class="accent">'+esc(title)+'</span>':esc(title)}</h2></div>`;
  }

  function secAbout() {
    const a = t.about;
    return `<section class="sec" id="about">${head('01', a.title, true)}
      <p class="lead">${esc(cv('about.lead', a.lead))}</p>
      <p class="body">${esc(cv('about.body', a.body))}</p>
      <div class="info-grid">
        <div>${esc(a.age)}: <b>24</b></div><div>${esc(a.freedom)}: <b>100%</b></div>
        <div>${esc(a.work)}: <b>Remote</b></div><div>${esc(a.website)}: <b>hy4-ryancv</b></div>
      </div></section>`;
  }

  function secServices() {
    const s = t.services;
    const icons = ['💻','🎵','📷','🎨'];
    return `<section class="sec" id="services">${head('02', s.title)}
      <div class="grid g4">${s.items.map((it,i)=>`<div class="card"><div class="ic">${icons[i%4]}</div><h3>${esc(it.t)}</h3><p>${esc(it.d)}</p></div>`).join('')}</div></section>`;
  }

  function secPricing() {
    const p = t.pricing;
    const plans = [[22,false],[48,true],[96,false]];
    const names = ['Basic','Premium','Business'];
    return `<section class="sec" id="pricing">${head('03', p.title)}
      <div class="grid g3">${plans.map((pl,i)=>`<div class="card price-card ${pl[1]?'popular':''}">
        ${pl[1]?`<span class="badge">${esc(p.popular)}</span>`:''}<h3>${names[i]}</h3>
        <div class="amount">$${pl[0]}</div><div class="body" style="font-size:12px">/ ${esc(p.hour)}</div>
        <ul>${p.features.map(f=>`<li>✓ ${esc(f)}</li>`).join('')}</ul>
        <a href="#contact" class="btn" style="margin-top:14px">${esc(p.order)}</a></div>`).join('')}</div></section>`;
  }

  function secFacts() {
    const f = t.facts;
    const facts = [[f.albums,'80+'],[f.awards,'15'],[f.coffee,'1000+'],[f.countries,'10']];
    return `<section class="sec">${head('04', f.title)}<div class="grid g4">${facts.map(x=>`<div class="card fact center"><div class="num">${x[1]}</div><div class="lbl">${esc(x[0])}</div></div>`).join('')}</div></section>`;
  }

  function secQuote() {
    return `<section class="sec">${head('05', t.quote.title)}
      <div class="quote">“Creativity is more than just inspiration — it is hard work.”<span class="who">— ${esc(cv('hero.name', t.hero.name))}، ${esc(t.quote.by)}</span></div></section>`;
  }

  function secResume() {
    const r = t.resume;
    return `<section class="sec" id="resume">${head('06', r.title)}
      <div class="grid g2">
        <div><h3 class="accent" style="margin-bottom:16px;font-size:17px">${esc(r.experience)}</h3><div class="timeline">
          ${r.jobs.map(j=>`<div class="tl"><span class="date">${esc(j.date)}</span><h4>${esc(j.role)}</h4><div class="co">${esc(j.company)}</div><p>${esc(j.desc)}</p></div>`).join('')}</div></div>
        <div><h3 class="accent" style="margin-bottom:16px;font-size:17px">${esc(r.education)}</h3><div class="timeline">
          ${r.schools.map(j=>`<div class="tl"><span class="date">${esc(j.date)}</span><h4>${esc(j.role)}</h4><div class="co">${esc(j.company)}</div><p>${esc(j.desc)}</p></div>`).join('')}</div></div>
      </div></section>`;
  }

  function secSkills() {
    const s = t.skills;
    return `<section class="sec">${head('07', s.title)}<div class="grid g2">${s.items.map(it=>`<div class="skill"><div class="lab"><span>${esc(it.n)}</span><span>${it.v}%</span></div><div class="bar"><i style="width:${it.v}%"></i></div></div>`).join('')}</div></section>`;
  }

  function secTestimonials() {
    const r = t.testimonials;
    const items = [
      ['Creativity is more than just inspiration — it is hard work.','James Rodri'],
      ['A pleasure to work with, highly professional and skilled.','Helen Floyd'],
      ['Delivered beyond expectations, on time and with care.','Robert Chase']
    ];
    return `<section class="sec">${head('08', r.title)}<div class="grid g3">${items.map(x=>`<div class="card"><p class="body">“${esc(x[0])}”</p><div class="accent" style="font-size:12px;font-weight:600;margin-top:10px">— ${esc(x[1])}</div></div>`).join('')}</div></section>`;
  }

  function secWorks() {
    const w = t.works;
    const cats = [w.all,w.video,w.music,w.link,w.image,w.gallery];
    const works = [
      ['🎵','Music Player Design',w.music],['🎨','Designing The Perfect',w.image],
      ['🖼️','Creativity Is More',w.gallery],['🎬','A Song And Dance Act',w.video],
      ['🔗','By Spite About Do',w.link],['💼','Portfolio Redesign',w.image]
    ];
    return `<section class="sec" id="works">${head('09', w.title)}
      <div class="filters">${cats.map((c,i)=>`<button data-cat="${i}" class="${i===0?'active':''}">${esc(c)}</button>`).join('')}</div>
      <div class="grid g3">${works.map(x=>`<div class="card work"><div class="thumb">${x[0]}</div><div class="meta"><h4>${esc(x[1])}</h4><span>${esc(x[2])}</span></div></div>`).join('')}</div></section>`;
  }

  function secBlog() {
    const b = t.blog;
    const posts = ['By spite about do of allow','A Song And Dance Act','Music Player Design'];
    return `<section class="sec" id="blog">${head('10', b.title)}<div class="grid g3">${posts.map(p=>`<div class="card blog"><span class="date">28 ${L()==='fa'?'آوریل':'April'}, 2020</span><h3>${esc(p)}</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><span class="more">${esc(b.readMore)} →</span></div>`).join('')}</div></section>`;
  }

  function secContact() {
    const ct = t.contact;
    const email = cv('contact.email','ryan@example.com'), phone = cv('contact.phone','+1 234 567 8900');
    return `<section class="sec" id="contact">${head('11', ct.title, true)}
      <div class="contact-grid"><div class="cinfo">
        <div class="row"><span class="ic">⌖</span><div><b>${esc(ct.address)}</b><span>${esc(cv('contact.address', t.hero.location))}</span></div></div>
        <div class="row"><span class="ic">✉</span><div><b>${esc(ct.email)}</b><span>${esc(email)}</span></div></div>
        <div class="row"><span class="ic">☎</span><div><b>${esc(ct.phone)}</b><span>${esc(phone)}</span></div></div>
      </div><form onsubmit="event.preventDefault();this.reset();alert('${L()==='fa'?'پیام ارسال شد':'Message sent'}')">
        <div class="grid g2"><input placeholder="${esc(ct.name)}" required><input placeholder="${esc(ct.subject)}"></div>
        <textarea placeholder="${esc(ct.message)}" required></textarea>
        <button class="btn" type="submit">${esc(ct.send)}</button></form></div></section>`;
  }

  function secProducts() {
    const p = t.products;
    const items = [['👕','Hoodie with Logo','$45.00',false],['🧢','Beanie','$18.00',true],['👔','Polo','$35.00',false]];
    return `<section class="sec" id="products">${head('12', p.title)}<div class="grid g3">${items.map(x=>`<div class="card prod"><div class="thumb">${x[0]}</div><h3>${esc(x[1])}</h3><div class="price">${x[2]} ${x[3]?`<span class="accent" style="font-size:11px">${esc(p.sale)}</span>`:''}</div><a href="#contact" class="btn" style="margin-top:12px">${esc(p.addToCart)}</a></div>`).join('')}</div></section>`;
  }

  function render() {
    applyTheme();
    const roles = t.hero.role.split(/[\s&]+/).filter(x=>x.length>2);
    window._typedWords = roles.length ? roles : [t.hero.role];
    const app = document.getElementById('app');
    app.innerHTML = bubbles() + `<div class="page"><div class="frame">
      ${sidebar()}
      <div class="main">${topbar()}<div class="content">
        ${secAbout()}${secServices()}${secPricing()}${secFacts()}${secQuote()}
        ${secResume()}${secSkills()}${secTestimonials()}${secWorks()}${secBlog()}
        ${secContact()}${secProducts()}
        <div class="footer">© 2026 RyanCV. ${esc(t.footer.rights)} ${esc(t.footer.by)} <a href="#">hy4-ryancv</a></div>
      </div></div></div></div>
      <a href="/admin/" class="admin-link">⚙ ${esc(t.admin.edit)}</a>`;
    bind();
    startTyped();
  }

  function startTyped() {
    const el = document.getElementById('typed');
    if (!el || !window._typedWords) return;
    const words = window._typedWords; let wi = 0, ci = 0, del = false;
    clearTimeout(window._typedTimer);
    function step() {
      const w = words[wi];
      el.textContent = del ? w.slice(0, ci--) : w.slice(0, ++ci);
      let wait = 90;
      if (!del && ci === w.length) { del = true; wait = 1400; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; wait = 400; }
      window._typedTimer = setTimeout(step, wait);
    }
    step();
  }

  function bind() {
    document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
      state.settings.lang = b.dataset.lang; save(state); render();
    }));
    const tg = document.getElementById('themeBtn');
    if (tg) tg.addEventListener('click', () => { state.settings.dark = !state.settings.dark; save(state); render(); });
    const bg = document.getElementById('burger');
    if (bg) bg.addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
    document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
      b.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
    }));
    document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => document.getElementById('nav').classList.remove('open')));
  }

  window.addEventListener('storage', e => {
    if (e.key === window.RCData.KEY) { state = load(); t = I18N[state.settings.lang] || I18N.fa; render(); }
  });
  render();
})();
