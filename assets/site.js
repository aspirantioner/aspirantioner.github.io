// Language and theme toggles, plus nav highlighting. Both choices are remembered.
const store = {
  get(k, fallback) { try { return localStorage.getItem(k) ?? fallback; } catch { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

// The two texts may contain <b> for key terms, so they are written as markup, not plain text.
function applyLang(lang) {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  for (const el of document.querySelectorAll('[data-zh]')) {
    el.innerHTML = lang === 'zh' ? el.dataset.zh : el.dataset.en;
  }
  document.getElementById('lang').textContent = lang === 'zh' ? 'EN' : '中文';
  store.set('lang', lang);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.getElementById('theme').textContent = theme === 'dark' ? 'Light' : 'Dark';
  store.set('theme', theme);
}

applyLang(store.get('lang', 'zh'));
applyTheme(store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

document.getElementById('lang').onclick = () => applyLang(document.documentElement.lang === 'zh-CN' ? 'en' : 'zh');
document.getElementById('theme').onclick = () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

// Mark the section the reader is looking at.
const links = [...document.querySelectorAll('.top nav a')];
const spy = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    for (const a of links) a.classList.toggle('on', a.getAttribute('href') === `#${e.target.id}`);
  }
}, { rootMargin: '-72px 0px -65% 0px' });
for (const s of document.querySelectorAll('main section[id]')) spy.observe(s);
