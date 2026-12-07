(() => {
    function initNavbar() {
        const navbar = document.querySelector('nav.navbar');
        const navToggle = document.getElementById('navToggle');
        const navLinks = document.getElementById('navLinks');
        const community = document.getElementById('communityDropdown');
        const communityToggle = document.getElementById('communityToggle');
        if (!navbar || !navToggle || !navLinks || !community || !communityToggle) return;
        navbar.classList.add('nav-ready');
        navToggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', String(open));
        });
        communityToggle.addEventListener('click', () => {
            const open = community.classList.toggle('active');
            communityToggle.setAttribute('aria-expanded', String(open));
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
        document.addEventListener('click', event => {
            if (!community.contains(event.target)) {
                community.classList.remove('active');
                communityToggle.setAttribute('aria-expanded', 'false');
            }
        });
        document.addEventListener('keydown', event => {
            if (event.key !== 'Escape') return;
            community.classList.remove('active');
            communityToggle.setAttribute('aria-expanded', 'false');
            navLinks.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    }
    initNavbar();
})();
