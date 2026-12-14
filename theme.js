(() => {
  const key = 'ilanplast.theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let choice;
  function read() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function apply(value) {
    choice = ['light','dark'].includes(value) ? value : 'auto';
    root.dataset.theme = choice === 'auto' ? (system.matches ? 'dark' : 'light') : choice;
    document.querySelectorAll('.themes button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.value === choice));
    });
  }
  apply(read());
  system.addEventListener('change', () => apply(choice));
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) apply(read());
  });
  document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.themes');
    menu.addEventListener('toggle', () => {
      if (menu.open && document.querySelector('#nav.open')) {
        document.getElementById('nav').classList.remove('open');
        document.getElementById('burger').setAttribute('aria-expanded', 'false');
      }
    });
    apply(choice);
    menu.addEventListener('click', e => {
      const button = e.target.closest('button');
      if (!button) return;
      apply(button.value);
      try { localStorage.setItem(key, choice); } catch {}
      menu.open = false;
      menu.querySelector('summary').focus();
    });
    document.addEventListener('click', e => {
      if (!menu.contains(e.target)) menu.open = false;
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    menu.addEventListener('focusout', e => {
      if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
    });
  });
})();
