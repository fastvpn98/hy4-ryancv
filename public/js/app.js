/* hy4-ryancv — main renderer */
(function () {
  'use strict';
  const { I18N } = window;
  const { DEMOS, load, save } = window.RCData;
  let state = load();
  let t = I18N[state.settings.lang] || I18N.fa;

  function activeDemo() { return DEMOS.find(d => d.id === state.settings.demo) || DEMOS[0]; }
  function applyTheme() {
    const d = activeDemo();
    const accent = state.settings.accent || d.accent;
    document.documentElement.style.setProperty('--accent', accent);
    document.body.classList.toggle('dark', !!state.settings.dark || d.dark);
    document.documentElement.lang = t.lang;
    document.documentElement.dir = t.dir;
    document.body.setAttribute('dir', t.dir);
  }
  function c(path) {
    const parts = path.split('.'); let v = state.content;
    for (const p of parts) { v = v && v[p]; }
    return (v !== undefined && v !== null && v !== '') ? v : null;
  }
  function tr(key) {
    const parts = key.split('.'); let v = t;
    for (const p of parts) { v = v && v[p]; }
    return (v !== undefined) ? v : key;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

  function renderNav() {
    const n = t.nav;
    const items = [['about',n.about],['resume',n.resume],['works',n.works],['blog',n.blog],['contact',n.contact],['products',n.products]];
    return `<header class="site-header">
      <a href="#top" class="brand">hy<span>4</span>-ryancv</a>
      <nav class="nav" id="nav">${items.map(([id,label]) => `<a href="#${id}">${esc(label)}</a>`).join('')}
        <span class="lang-switch"><button data-lang="fa" class="${t.lang==='fa'?'active':''}">FA</button><button data-lang="en" class="${t.lang==='en'?'active':''}">EN</button></span>
      </nav>
      <a href="/admin/" class="btn ghost" style="padding:8px 14px;font-size:12px">⚙ ${esc(t.admin.edit)}</a>
      <button class="menu-toggle" id="menuToggle">☰</button>
    </header>`;
  }
  function renderHero() {
    const h = t.hero, L = state.settings.lang;
    const name = c(`${L}.hero.name`) || h.name, role = c(`${L}.hero.role`) || h.role, loc = c(`${L}.hero.location`) || h.location;
    return `<section class="hero" id="top"><div class="container hero-grid">
      <div><p class="hello">${esc(h.hello)} <span class="accent">👋</span></p>
        <h1><span class="name">${esc(name)}</span></h1><p class="role">${esc(role)}</p><p class="loc">${esc(loc)}</p>
        <div class="hero-actions"><a href="#contact" class="btn">${esc(h.contactMe)}</a><a href="#resume" class="btn ghost">${esc(h.download)}</a></div>
      </div><div class="avatar">${esc(name.charAt(0))}</div>
    </div></section>`;
  }
  function renderAbout() {
    const a = t.about, L = state.settings.lang;
    const lead = c(`${L}.about.lead`) || a.lead, body = c(`${L}.about.body`) || a.body;
    return `<section class="section alt" id="about"><div class="container">
      <h2 class="section-title">${esc(a.title)}</h2><div class="about-grid">
        <div><h3 style="font-size:24px;margin-bottom:16px">${esc(lead)}</h3><p style="color:var(--muted)">${esc(body)}</p></div>
        <div class="about-info"><div><b>${esc(a.age)}:</b> 24</div><div><b>${esc(a.freedom)}:</b> 100%</div><div><b>${esc(a.work)}:</b> Remote</div><div><b>${esc(a.website)}:</b> hy4-ryancv</div></div>
      </div></div></section>`;
  }
  function renderServices() {
    const s = t.services, icons = ['💻','🎵','📷','🎨'];
    return `<section class="section" id="services"><div class="container">
      <h2 class="section-title center">${esc(s.title)}</h2>
      <div class="grid-4">${s.items.map((it,i) => `<div class="service"><div class="ic">${icons[i%icons.length]}</div><h3>${esc(it.t)}</h3><p>${esc(it.d)}</p></div>`).join('')}</div>
    </div></section>`;
  }
  function renderPricing() {
    const p = t.pricing;
    const plans = [ {name:'Basic',price:22,popular:false},{name:'Premium',price:48,popular:true},{name:'Business',price:96,popular:false} ];
    return `<section class="section alt" id="pricing"><div class="container">
      <h2 class="section-title center">${esc(p.title)}</h2>
      <div class="grid-3">${plans.map(pl => `<div class="price-card ${pl.popular?'popular':''}">
        ${pl.popular?`<span class="badge">${esc(p.popular)}</span>`:''}
        <h3>${pl.name}</h3><div class="price">$${pl.price} <span style="font-size:14px;color:var(--muted)">/ ${esc(p.hour)}</span></div>
        <ul>${p.features.map(f=>`<li>✓ ${esc(f)}</li>`).join('')}</ul>
        <a href="#contact" class="btn" style="margin-top:18px">${esc(p.order)}</a></div>`).join('')}</div>
    </div></section>`;
  }
  function renderFacts() {
    const f = t.facts, facts = [[f.albums,'80+'],[f.awards,'15'],[f.coffee,'1000+'],[f.countries,'10']];
    return `<section class="section"><div class="container"><h2 class="section-title center">${esc(f.title)}</h2>
      <div class="facts">${facts.map(([l,n])=>`<div class="fact"><div class="num">${n}</div><div class="lbl">${esc(l)}</div></div>`).join('')}</div>
    </div></section>`;
  }
  function renderQuote() {
    const q = t.quote;
    return `<section class="section alt"><div class="container"><div class="quote">"Lorem ipsum dolor sit amet."<span class="who">— ${esc(t.hero.name)}، ${esc(q.by)}</span></div></div></section>`;
  }
  function renderResume() {
    const r = t.resume;
    return `<section class="section" id="resume"><div class="container">
      <h2 class="section-title center">${esc(r.title)}</h2><div class="grid-2">
        <div><h3 class="accent" style="margin-bottom:20px">${esc(r.experience)}</h3><div class="timeline">
          ${r.jobs.map(j=>`<div class="tl-item"><div class="date">${esc(j.date)}</div><h4>${esc(j.role)}</h4><div class="co">${esc(j.company)}</div><p>${esc(j.desc)}</p></div>`).join('')}
        </div></div>
        <div><h3 class="accent" style="margin-bottom:20px">${esc(r.education)}</h3><div class="timeline">
          ${r.schools.map(j=>`<div class="tl-item"><div class="date">${esc(j.date)}</div><h4>${esc(j.role)}</h4><div class="co">${esc(j.company)}</div><p>${esc(j.desc)}</p></div>`).join('')}
        </div></div>
      </div></div></section>`;
  }
  function renderSkills() {
    const s = t.skills;
    return `<section class="section alt" id="skills"><div class="container"><h2 class="section-title center">${esc(s.title)}</h2>
      <div class="grid-3">${s.items.map(it=>`<div class="skill"><h4>${esc(it.n)}</h4><div class="bar"><i style="width:${it.v}%"></i></div></div>`).join('')}</div>
    </div></section>`;
  }
  function renderTestimonials() {
    const trr = t.testimonials, items = [ {q:'Creativity is hard work.',w:'John Doe'},{q:'A pleasure to work with.',w:'James Rodri'},{q:'Highly professional.',w:'Ryan Adlard'} ];
    return `<section class="section"><div class="container"><h2 class="section-title center">${esc(trr.title)}</h2>
      <div class="grid-3">${items.map(x=>`<div class="testimonial"><p>"${esc(x.q)}"</p><div class="who">— ${esc(x.w)}</div></div>`).join('')}</div>
    </div></section>`;
  }
  function renderWorks() {
    const w = t.works, cats = [w.all,w.video,w.music,w.link,w.image,w.gallery];
    const works = [ {t:'Music Player Design',cat:w.music,ic:'🎵'},{t:'Designing The Perfect',cat:w.image,ic:'🎨'},{t:'Creativity Is More',cat:w.gallery,ic:'🖼️'},{t:'A Song And Dance Act',cat:w.video,ic:'🎬'},{t:'By Spite About Do',cat:w.link,ic:'🔗'},{t:'Portfolio Redesign',cat:w.image,ic:'💼'} ];
    return `<section class="section alt" id="works"><div class="container"><h2 class="section-title center">${esc(w.title)}</h2>
      <div class="work-filters">${cats.map((c,i)=>`<button data-cat="${i}" class="${i===0?'active':''}">${esc(c)}</button>`).join('')}</div>
      <div class="grid-3">${works.map(x=>`<div class="work-item"><div class="thumb">${x.ic}</div><div class="meta"><h4>${esc(x.t)}</h4><span>${esc(x.cat)}</span></div></div>`).join('')}</div>
    </div></section>`;
  }
  function renderBlog() {
    const b = t.blog, posts = [ {d:'April 28, 2020',t:'By spite about do of allow'},{d:'April 28, 2020',t:'A Song And Dance Act'},{d:'April 28, 2020',t:'Music Player Design'} ];
    return `<section class="section" id="blog"><div class="container"><h2 class="section-title center">${esc(b.title)}</h2>
      <div class="grid-3">${posts.map(p=>`<div class="blog-card"><div class="date">${esc(p.d)}</div><h3>${esc(p.t)}</h3><p>Lorem ipsum dolor sit amet.</p><span class="more">${esc(b.readMore)} →</span></div>`).join('')}</div>
    </div></section>`;
  }
  function renderContact() {
    const ct = t.contact, L = state.settings.lang;
    const email = c(`${L}.contact.email`) || 'ryan@example.com', phone = c(`${L}.contact.phone`) || '+1 234 567 8900', addr = c(`${L}.contact.address`) || ct.address;
    return `<section class="section alt" id="contact"><div class="container"><h2 class="section-title center">${esc(ct.title)}</h2>
      <div class="contact-grid"><div class="contact-info">
        <div class="row"><div class="ic">📍</div><div><b>${esc(ct.address)}</b><span>${esc(addr)}</span></div></div>
        <div class="row"><div class="ic">✉</div><div><b>${esc(ct.email)}</b><span>${esc(email)}</span></div></div>
        <div class="row"><div class="ic">☎</div><div><b>${esc(ct.phone)}</b><span>${esc(phone)}</span></div></div>
      </div>
      <form onsubmit="event.preventDefault();this.reset();alert('${t.lang==='fa'?'پیام ارسال شد':'Message sent'}')">
        <div class="form-row"><input placeholder="${esc(ct.name)}" required><input placeholder="${esc(ct.subject)}"></div>
        <textarea placeholder="${esc(ct.message)}" required></textarea><button class="btn" type="submit">${esc(ct.send)}</button>
      </form></div></div></section>`;
  }
  function renderProducts() {
    const p = t.products, items = [ {n:'Hoodie with Logo',p:'$45.00',ic:'👕',sale:false},{n:'Beanie',p:'$18.00',ic:'🧢',sale:true},{n:'Polo',p:'$35.00',ic:'👔',sale:false} ];
    return `<section class="section" id="products"><div class="container"><h2 class="section-title center">${esc(p.title)}</h2>
      <div class="grid-3">${items.map(x=>`<div class="product-card"><div class="thumb">${x.ic}</div><h3>${esc(x.n)}</h3><div class="price">${x.p} ${x.sale?`<span class="accent" style="font-size:12px">${esc(p.sale)}</span>`:''}</div><a href="#contact" class="btn" style="margin-top:12px">${esc(p.addToCart)}</a></div>`).join('')}</div>
    </div></section>`;
  }
  function renderFooter() {
    const f = t.footer;
    return `<footer class="site-footer">&copy; 2026 RyanCV. ${esc(f.rights)} ${esc(f.by)} <a href="#top">hy4-ryancv</a></footer>`;
  }
  function render() {
    applyTheme();
    const app = document.getElementById('app');
    app.innerHTML = renderNav()+renderHero()+renderAbout()+renderServices()+renderPricing()+renderFacts()+renderQuote()+renderResume()+renderSkills()+renderTestimonials()+renderWorks()+renderBlog()+renderContact()+renderProducts()+renderFooter()+`<div class="demo-badge">🎨 ${esc(activeDemo().name)} · ${t.lang.toUpperCase()}</div>`;
    bind();
  }
  function bind() {
    document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => { state.settings.lang = b.dataset.lang; save(state); render(); }));
    const mt = document.getElementById('menuToggle');
    if (mt) mt.addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
    document.querySelectorAll('.work-filters button').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.work-filters button').forEach(x => x.classList.remove('active')); b.classList.add('active');
    }));
  }
  window.addEventListener('storage', (e) => { if (e.key === window.RCData.KEY) { state = load(); t = I18N[state.settings.lang] || I18N.fa; render(); } });
  render();
})();