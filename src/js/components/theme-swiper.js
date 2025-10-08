const themeBtns = document.querySelectorAll('.theme-toggle');
const themeBtnDark = document.querySelector('.theme-toggle__dark');
const themeBtnLight = document.querySelector('.theme-toggle__light');

function setTheme(btn) {
  document.documentElement.className = btn.value;
  btn.checked = true;
}

export function initThemeSwiper() {
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme(themeBtnDark);
  } else {
    setTheme(themeBtnLight);
  }

  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', (e) => {
      if (e.matches) {
        setTheme(themeBtnDark);
      } else {
        setTheme(themeBtnLight);
      }
    });

  themeBtns.forEach((btn) => {
    btn.addEventListener('change', () => {
      setTheme(btn);
    });
  });
}
