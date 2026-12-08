// Language and theme toggles, both remembered. The two texts carry <b> for key terms, so they are markup.
const store = {
  get(k, fallback) { try { return localStorage.getItem(k) ?? fallback; } catch { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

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

