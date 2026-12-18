// Shared behaviour: sticky header, mobile menu, active link, scroll reveal
(function () {
    const header = document.querySelector('.site-header');
    const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            const open = links.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open);
            toggle.querySelector('span').textContent = open ? 'close' : 'menu';
        });
    }

    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => {
        if (a.getAttribute('href') === decodeURIComponent(page)) a.classList.add('active');
    });

    const items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        items.forEach(el => io.observe(el));
    } else {
        items.forEach(el => el.classList.add('in'));
    }

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // ---------- Language switch (English / Hebrew) ----------
    const HE = window.I18N_HE || {};
    const root = document.documentElement;
    const textNodes = document.querySelectorAll('[data-i18n]');
    const phNodes = document.querySelectorAll('[data-i18n-ph]');
    const titleEn = document.title;
    textNodes.forEach(n => { n.dataset.en = n.innerHTML; });
    phNodes.forEach(n => { n.dataset.enPh = n.placeholder; });

    function setLang(lang) {
        const he = lang === 'he';
        root.lang = he ? 'he' : 'en';
        root.dir = he ? 'rtl' : 'ltr';
        textNodes.forEach(n => {
            const t = HE[n.dataset.i18n];
            n.innerHTML = he && t != null ? t : n.dataset.en;
        });
        phNodes.forEach(n => {
            const t = HE[n.dataset.i18nPh];
            n.placeholder = he && t != null ? t : n.dataset.enPh;
        });
        document.title = he && root.dataset.titleHe ? root.dataset.titleHe : titleEn;
        document.querySelectorAll('.lang-label').forEach(l => { l.textContent = he ? 'English' : 'עברית'; });
        try { localStorage.setItem('cq-lang', he ? 'he' : 'en'); } catch (e) { }
    }

    let saved = 'en';
    try { saved = localStorage.getItem('cq-lang') || 'en'; } catch (e) { }
    setLang(saved);

    document.querySelectorAll('.lang-toggle').forEach(b => b.addEventListener('click', () => {
        root.classList.add('lang-switching');
        setTimeout(() => {
            setLang(root.lang === 'he' ? 'en' : 'he');
            root.classList.remove('lang-switching');
        }, 180);
    }));
})();
