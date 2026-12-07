// Apply before the stylesheet loads to avoid a flash of the default colors.
(() => {
    const themes = ["amber","mint","blue","lilac","rose","teal","olive"];
    const visitKey = 'moment-theme-visit';
    const lastKey = 'moment-theme-last';
    function read(storage, key) {
        try { return window[storage].getItem(key); } catch { return null; }
    }
    function write(storage, key, value) {
        try { window[storage].setItem(key, value); } catch { /* Storage is optional. */ }
    }
    function fromMomentPage() {
        try {
            const ref = new URL(document.referrer);
            const current = new URL(window.location.href);
            const folder = current.pathname.replace(/(?:html\/[^/]+|index\.html)$/, '');
            return ref.origin === current.origin && ref.pathname.startsWith(folder);
        } catch { return false; }
    }

    const navigation = window.performance?.getEntriesByType?.('navigation')?.[0]?.type
        ?? (window.performance?.navigation?.type === 1 ? 'reload' : 'navigate');
    const visitTheme = read('sessionStorage', visitKey);
    const keepTheme = themes.includes(visitTheme) && navigation !== 'reload'
        && (navigation === 'back_forward' || fromMomentPage());
    let selected = visitTheme;
    if (!keepTheme) {
        const lastTheme = read('localStorage', lastKey);
        const previous = navigation === 'reload' && themes.includes(visitTheme) ? visitTheme : lastTheme;
        const options = themes.filter(theme => theme !== previous);
        selected = options[Math.floor(Math.random() * options.length)];
        write('sessionStorage', visitKey, selected);
        write('localStorage', lastKey, selected);
    }
    document.documentElement.dataset.theme = selected;
})();
