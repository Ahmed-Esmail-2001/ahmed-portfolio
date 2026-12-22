const themeToggle = document.querySelector('#themeToggle');
const themeKey = 'portfolio-theme';

function updateThemeToggle() {
  const isDark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
  const labelKey = isDark ? 'themeToggleLight' : 'themeToggleDark';
  const textKey = isDark ? 'themeLightMode' : 'themeDarkMode';

  themeToggle.setAttribute('aria-label', window.translateKey(labelKey));
  themeToggle.querySelector('i').className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
  themeToggle.querySelector('span').textContent = window.translateKey(textKey);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-bs-theme', theme);
  updateThemeToggle();
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(themeKey);
} catch (error) {
  console.warn('Could not read the saved theme preference.', error);
}

const systemPrefersDark = window.matchMedia
  && window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme === 'dark' || savedTheme === 'light'
  ? savedTheme
  : systemPrefersDark ? 'dark' : 'light');

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.getAttribute('data-bs-theme') === 'dark'
    ? 'light'
    : 'dark';
  applyTheme(nextTheme);

  try {
    localStorage.setItem(themeKey, nextTheme);
  } catch (error) {
    console.warn('Could not save the theme preference.', error);
  }
});

document.addEventListener('languagechange', updateThemeToggle);

const navMenu = document.querySelector('#navMenu');
navMenu.addEventListener('click', (event) => {
  if (event.target.closest('a') && window.bootstrap) {
    window.bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const reducedMotion = window.matchMedia
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('main > section').forEach((section) => {
    observer.observe(section);
    section.classList.add('reveal-pending');
  });
}
