document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const modeToggleBtn = document.getElementById('mode-toggle-btn');
    const localStorageKey = 'themeMode';
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            modeToggleBtn.innerHTML = ' الوضع الفاتح';
            modeToggleBtn.setAttribute('aria-pressed', 'true');
        } else {
            body.classList.remove('dark-mode');
            modeToggleBtn.innerHTML = ' الوضع الداكن';
            modeToggleBtn.setAttribute('aria-pressed', 'false');

        }
    };

    const savedTheme = localStorage.getItem(localStorageKey);
    
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    }

    modeToggleBtn.addEventListener('click', () => {
        const isCurrentlyDark = body.classList.contains('dark-mode');
        const newTheme = isCurrentlyDark ? 'light' : 'dark';
        applyTheme(newTheme);
        localStorage.setItem(localStorageKey, newTheme);
    });
});
