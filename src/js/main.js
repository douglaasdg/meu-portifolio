const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
    document.documentElement.dataset.theme = savedTheme;
    themeToggle.setAttribute('aria-checked', String(savedTheme === 'dark'));
} else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = prefersDark ? 'dark' : 'light';
    themeToggle.setAttribute('aria-checked', String(prefersDark));
}

themeToggle.addEventListener('click', () => {
    const isDark = themeToggle.getAttribute('aria-checked') === 'true';
    themeToggle.setAttribute('aria-checked', String(!isDark));
    document.documentElement.dataset.theme = isDark ? 'light' : 'dark';
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
})