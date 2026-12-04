/* hy4-ryancv — demo templates catalog + content store */
(function (global) {
  'use strict';
  const DEMOS = [
    { id: 'default', name: 'Default', accent: '#78cc6d', dark: false },
    { id: 'dataops', name: 'DataOps', accent: '#4e79a7', dark: true },
    { id: 'app-developer', name: 'App Developer', accent: '#7c5cff', dark: false },
    { id: 'product-designer', name: 'Product Designer', accent: '#ff6b6b', dark: false },
    { id: 'project-manager', name: 'Project Manager', accent: '#f39c12', dark: false },
    { id: 'product-manager', name: 'Product Manager', accent: '#2ecc71', dark: false },
    { id: 'ml-engineer', name: 'ML Engineer', accent: '#00b894', dark: true },
    { id: 'game-developer', name: 'Game Developer', accent: '#e17055', dark: true },
    { id: 'system-engineer', name: 'System Engineer', accent: '#0984e3', dark: false },
    { id: 'uiux-designer', name: 'UI/UX Designer', accent: '#a29bfe', dark: false },
    { id: 'cybersecurity', name: 'Cybersecurity', accent: '#00cec9', dark: true },
    { id: 'seo-specialist', name: 'SEO Specialist', accent: '#fdcb6e', dark: false },
    { id: 'developer', name: 'Developer', accent: '#6c5ce7', dark: false },
    { id: 'business', name: 'Business Consultant', accent: '#d63031', dark: false },
    { id: 'marketing', name: 'Marketing Manager', accent: '#e84393', dark: false },
    { id: 'digital', name: 'Digital', accent: '#00b894', dark: false },
    { id: 'classic', name: 'Classic', accent: '#fd7e14', dark: false },
    { id: 'designer', name: 'Designer', accent: '#e83e8c', dark: false },
    { id: 'copywriter', name: 'Copywriter', accent: '#20c997', dark: false },
    { id: 'streamer', name: 'Content Creator', accent: '#9146ff', dark: true },
    { id: 'crypto', name: 'Cryptocurrency', accent: '#f7931a', dark: true },
    { id: 'lawyer', name: 'Lawyer', accent: '#2c3e50', dark: false }
  ];
  const DEFAULT_SETTINGS = { lang: 'fa', demo: 'default', accent: '#78cc6d', dark: false, adminPass: 'admin123' };
  const DEFAULT_CONTENT = {
    fa: {
      hero: { name: 'رایان ادلرد', role: 'طراح و توسعهدهنده وب', location: 'کالیفرنیا، آمریکا' },
      about: { lead: 'سلام! من رایان ادلرد هستم.', body: 'طراح وب از کالیفرنیا، آمریکا. تجربه گستردهای در طراحی و ساخت وبسایت دارم.' },
      contact: { address: 'کالیفرنیا، آمریکا', email: 'ryan@example.com', phone: '+1 234 567 8900' }
    },
    en: {
      hero: { name: 'Ryan Adlard', role: 'Web Designer & Developer', location: 'California, USA' },
      about: { lead: "Hello! I'm Ryan Adlard.", body: 'Web designer from USA, California. I have rich experience in web site design and building.' },
      contact: { address: 'California, USA', email: 'ryan@example.com', phone: '+1 234 567 8900' }
    }
  };
  const KEY = 'hy4-ryancv-state';
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          settings: Object.assign({}, DEFAULT_SETTINGS, parsed.settings || {}),
          content: (function () {
            const c = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
            if (parsed.content) ['fa','en'].forEach(l => { if (parsed.content[l]) c[l] = Object.assign(c[l], parsed.content[l]); });
            return c;
          })()
        };
      }
    } catch (e) {}
    return { settings: Object.assign({}, DEFAULT_SETTINGS), content: JSON.parse(JSON.stringify(DEFAULT_CONTENT)) };
  }
  function save(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }
  global.RCData = { DEMOS, DEFAULT_SETTINGS, DEFAULT_CONTENT, load, save, reset, KEY };
})(window);