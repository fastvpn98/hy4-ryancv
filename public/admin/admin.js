/* hy4-ryancv — admin panel logic */
(function () {
  'use strict';
  const { DEMOS, load, save, reset, DEFAULT_SETTINGS, DEFAULT_CONTENT } = window.RCData;
  let state = load();
  const $ = id => document.getElementById(id);
  function toast(msg) {
    const el = $('toast'); el.textContent = msg; el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 1800);
  }
  document.querySelectorAll('.sidebar nav a[data-tab]').forEach(a => {
    a.addEventListener('click', () => {
      document.querySelectorAll('.sidebar nav a[data-tab]').forEach(x => x.classList.remove('active'));
      a.classList.add('active');
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      $('tab-' + a.dataset.tab).classList.add('active');
    });
  });
  function fillForm() {
    const s = state.settings;
    $('setLang').value = s.lang;
    $('setPass').value = s.adminPass || 'admin123';
    $('setAccent').value = s.accent || DEMOS[0].accent;
    $('setDark').value = s.dark ? '1' : '0';
    ['fa','en'].forEach(L => {
      const c = state.content[L];
      $('' + L + '_name').value = c.hero.name || '';
      $('' + L + '_role').value = c.hero.role || '';
      $('' + L + '_location').value = c.hero.location || '';
      $('' + L + '_about').value = c.about.body || '';
      $('' + L + '_email').value = c.contact.email || '';
      $('' + L + '_phone').value = c.contact.phone || '';
    });
  }
  function renderDemos() {
    $('demoGrid').innerHTML = DEMOS.map(d => `<div class="demo-card ${d.id===state.settings.demo?'active':''}" data-demo="${d.id}">
      <div class="sw" style="background:${d.accent}"></div>
      <div class="nm">${d.name}</div>
      <div class="tg">${d.dark?'🌙 Dark':'☀️ Light'}</div></div>`).join('');
    $('demoGrid').querySelectorAll('.demo-card').forEach(el => {
      el.addEventListener('click', () => {
        state.settings.demo = el.dataset.demo;
        const d = DEMOS.find(x => x.id === el.dataset.demo);
        state.settings.accent = d.accent; state.settings.dark = d.dark;
        save(state); renderDemos(); fillForm(); toast('قالب انتخاب شد: ' + d.name);
      });
    });
    const colors = [...new Set(DEMOS.map(d => d.accent))].concat(['#78cc6d','#ff5252','#2962ff']);
    $('themePicks').innerHTML = colors.map(c => `<button style="background:${c}" data-color="${c}" title="${c}"></button>`).join('');
    $('themePicks').querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => { $('setAccent').value = b.dataset.color; });
    });
  }
  $('saveBtn').addEventListener('click', () => {
    state.settings.lang = $('setLang').value;
    state.settings.adminPass = $('setPass').value || 'admin123';
    state.settings.accent = $('setAccent').value;
    state.settings.dark = $('setDark').value === '1';
    ['fa','en'].forEach(L => {
      state.content[L].hero.name = $('' + L + '_name').value;
      state.content[L].hero.role = $('' + L + '_role').value;
      state.content[L].hero.location = $('' + L + '_location').value;
      state.content[L].about.body = $('' + L + '_about').value;
      state.content[L].contact.email = $('' + L + '_email').value;
      state.content[L].contact.phone = $('' + L + '_phone').value;
    });
    save(state); toast('ذخیره شد ✅');
  });
  $('resetBtn').addEventListener('click', () => {
    reset(); state = load(); fillForm(); renderDemos(); toast('بازنشانی شد');
  });
  $('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'hy4-ryancv-data.json'; a.click(); URL.revokeObjectURL(a.href);
    toast('JSON دریافت شد');
  });
  $('importBtn').addEventListener('click', () => $('importFile').click());
  $('importFile').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const parsed = JSON.parse(r.result);
        save({ settings: Object.assign({}, DEFAULT_SETTINGS, parsed.settings || {}),
               content: Object.assign(JSON.parse(JSON.stringify(DEFAULT_CONTENT)), parsed.content || {}) });
        state = load(); fillForm(); renderDemos(); toast('واردات شد ✅');
      } catch (err) { toast('خطا در فایل JSON'); }
    };
    r.readAsText(f);
  });
  fillForm(); renderDemos();
})();