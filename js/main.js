document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const open = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', String(open));
            hamburger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
        });
        navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Ouvrir le menu');
        }));
        document.addEventListener('keydown', event => {
            if (event.key !== 'Escape') return;
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Ouvrir le menu');
        });
    }

    const themeButton = document.querySelector('.theme-toggle');
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') document.body.classList.add('dark-theme');
    const updateThemeLabel = () => {
        if (!themeButton) return;
        const dark = document.body.classList.contains('dark-theme');
        themeButton.textContent = dark ? '☀ Thème clair' : '☾ Thème sombre';
        themeButton.setAttribute('aria-pressed', String(dark));
    };
    updateThemeLabel();
    themeButton?.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        localStorage.setItem('portfolio-theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
        updateThemeLabel();
    });

    document.querySelectorAll('.project-filters').forEach(filters => {
        filters.addEventListener('click', event => {
            const button = event.target.closest('[data-filter]');
            if (!button) return;
            filters.querySelectorAll('.filter-btn').forEach(item => {
                const active = item === button;
                item.classList.toggle('active', active);
                item.setAttribute('aria-pressed', String(active));
            });
            const category = button.dataset.filter;
            document.querySelectorAll('.project-card[data-category]').forEach(card => {
                card.classList.toggle('is-hidden', category !== 'all' && card.dataset.category !== category);
            });
        });
    });

    document.querySelectorAll('[data-current-year]').forEach(el => el.textContent = new Date().getFullYear());
});
