(function () {
  const storageKey = 'pantaudana-theme';
  const saved = localStorage.getItem(storageKey);
  const applyDefault = saved || 'dark';
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    const button = document.querySelector('#theme-toggle');
    if (button) {
      button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      button.title = theme === 'dark' ? 'Gunakan mode terang' : 'Gunakan mode gelap';
    }
  };

  apply(applyDefault);

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('#theme-toggle');
    button?.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(storageKey, next);
      apply(next);
    });
  });
})();
