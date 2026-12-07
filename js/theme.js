// Apply the visit theme before CSS loads.
(() => {
    const themes = ["amber", "mint", "blue", "lilac", "rose", "teal", "olive"];
    const visitKey = 'moment-theme-visit';
    const lastKey = 'moment-theme-last';
    const linkKey = 'moment-theme-next-page';
    const current = new URL(window.location.href);
    const folder = current.pathname.replace(/(?:html\/[^/]+|index\.html)$/, '');
    const pageKey = url => url.pathname + url.search;
    const isMoment = url => url.origin === current.origin
        && (url.pathname === folder.replace(/\/$/, '') || url.pathname.startsWith(folder));

    function read(storage, key) {
        try { return window[storage].getItem(key); } catch { return null; }
    }
    function write(storage, key, value) {
        try { window[storage].setItem(key, value); } catch { /* Storage is optional. */ }
    }
    function consumeLink() {
        try {
            const pending = JSON.parse(read('sessionStorage', linkKey));
            window.sessionStorage.removeItem(linkKey);
            return pending?.target === pageKey(current) && pending.expires > Date.now();
        } catch { return false; }
    }
    function fromMomentPage() {
        try { return isMoment(new URL(document.referrer)); } catch { return false; }
    }

    const legacyType = window.performance?.navigation?.type;
    const navigation = window.performance?.getEntriesByType?.('navigation')?.[0]?.type
        ?? (legacyType === 1 ? 'reload' : legacyType === 2 ? 'back_forward' : 'navigate');
    const internalLink = consumeLink();
    const visitTheme = read('sessionStorage', visitKey);
    const lastTheme = read('localStorage', lastKey);
    const keep = navigation === 'reload' || navigation === 'back_forward' || internalLink || fromMomentPage();

    let selected = keep && themes.includes(visitTheme) ? visitTheme : keep ? lastTheme : null;
    if (!themes.includes(selected)) {
        const choices = themes.filter(theme => theme !== lastTheme && theme !== visitTheme);
        selected = choices[Math.floor(Math.random() * choices.length)];
        write('localStorage', lastKey, selected);
    }
    write('sessionStorage', visitKey, selected);
    document.documentElement.dataset.theme = selected;

    // Keep same-tab links in the current visit even if the browser omits Referer.
    document.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target?.closest?.('a[href]');
        if (!link || link.hasAttribute('download') || (link.target && link.target.toLowerCase() !== '_self')) return;
        const next = new URL(link.href);
        if (!isMoment(next) || pageKey(next) === pageKey(current)) return;
        write('sessionStorage', linkKey, JSON.stringify({target: pageKey(next), expires: Date.now() + 15000}));
    });
})();
