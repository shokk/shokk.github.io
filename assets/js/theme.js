// Theme toggle — Light / Dark / System, matching the Cockpit's three-way
// switch. Persists preference to localStorage under 'inkyline-theme'.
(function () {
  function apply(pref) {
    var resolved = pref;
    if (pref === 'system') {
      resolved = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.setAttribute('data-theme-pref', pref);
    localStorage.setItem('inkyline-theme', pref);
    document.querySelectorAll('.theme-toggle button').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.theme === pref));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var stored = localStorage.getItem('inkyline-theme') || 'system';
    document.querySelectorAll('.theme-toggle button').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.theme === stored));
      btn.addEventListener('click', function () {
        apply(btn.dataset.theme);
      });
    });

    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function () {
      if ((localStorage.getItem('inkyline-theme') || 'system') === 'system') {
        apply('system');
      }
    });
  });
})();
