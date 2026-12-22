// ════════════════════════════════════════════════════════════════════════
// js/core/siteFooter.js — the footer, shared by every portfolio page and
// every project detail page
//
//   SiteFooter.html(key)   the footer markup for one portfolio
//                          (its About Me, Latest Works, quote, and links to
//                          every OTHER portfolio)
//   SiteFooter.html(key, { compact: true })
//                          the short version used on detail pages: just
//                          location + email and the bottom bar (copyright,
//                          quote, social buttons)
//   SiteFooter.mount(el)   after the markup is on the page: lifts the
//                          floating social rail out to <body> and hides it
//                          while the footer's own buttons are on screen
//
// Needs js/data/portfolio-data.js loaded first. Styled by
// css/components/footer.css.
// ════════════════════════════════════════════════════════════════════════

window.SiteFooter = (function () {
    var ROOT = document.body.dataset.root || '';

    function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
    function url(p){
        return /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(p) ? p : ROOT + p;
    }

    // Small inline icon set, so no image files are needed for any of it.
    var ICONS = {
        pin:   '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
        mail:  '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m2.6 6.8 9.4 6.6 9.4-6.6"/>',
        linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.3v.1M12 17v-3.6a2.4 2.4 0 0 1 4.8 0V17"/>',
        github: '<path d="M9.2 20.3c-4 1.2-4-2.2-5.6-2.6m11.2 4.3v-3.3c0-.9.1-1.3-.4-1.8 2.3-.3 4.6-1.1 4.6-5a3.9 3.9 0 0 0-1.1-2.7 3.6 3.6 0 0 0-.1-2.7s-.9-.3-2.9 1.1a10 10 0 0 0-5.2 0C7.7 6.2 6.8 6.5 6.8 6.5a3.6 3.6 0 0 0-.1 2.7 3.9 3.9 0 0 0-1.1 2.8c0 3.8 2.3 4.6 4.6 4.9-.4.5-.4 1-.4 1.6v3.5"/>',
        instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>',
        itch: '<path d="M3.6 7.2 5.4 4h13.2l1.8 3.2v2A2 2 0 0 1 16.8 9a2 2 0 0 1-3.6 0 2 2 0 0 1-2.4 0 2 2 0 0 1-3.6 0 2 2 0 0 1-3.6.2z"/><path d="M5 10.4V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8.6"/><path d="M9.6 20v-4.3h4.8V20"/>'
    };

    function icon(name, cls) {
        var d = ICONS[name];
        if (!d) return '';
        return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
               'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
               d + '</svg>';
    }

    // An entry is a PROJECT_LIBRARY name ('elementary'), or that name plus
    // overrides ({ id: 'elementary', detail: 'pages-projects/…' }), or a
    // whole link of its own ({ title, href }).
    function workLink(entry) {
        var ref = (typeof entry === 'string') ? { id: entry } : (entry || {});
        var base = ref.id ? PROJECT_LIBRARY[ref.id] : {};
        if (!base) { console.warn('[portfolio] No project named "' + ref.id + '"'); return ''; }
        var e = {}, k;
        for (k in base) { if (base.hasOwnProperty(k)) e[k] = base[k]; }
        for (k in ref)  { if (ref.hasOwnProperty(k) && k !== 'id') e[k] = ref[k]; }
        var href = e.href || e.detail || e.page;
        if (!href) return '<li class="pf-link"><span>' + esc(e.title) + '</span></li>';
        return '<li class="pf-link"><a href="' + url(href) + '">' + esc(e.title) + '</a></li>';
    }

    // Every portfolio except the one being viewed, worked out from
    // PORTFOLIOS so a new portfolio appears in every other footer.
    function otherPortfolios(KEY) {
        return Object.keys(PORTFOLIOS).filter(function (k) { return k !== KEY; })
            .map(function (k) {
                var pf = PORTFOLIOS[k];
                if (!pf.page) return '';
                return '<li class="pf-link"><a href="' + url(pf.page) + '">' +
                       esc(pf.label || pf.title || k) + '</a></li>';
            }).join('');
    }

    function socialLinks(withNames) {
        return (PORTFOLIO_SHARED.socials || []).map(function (s) {
            return '<li class="pf-link"><a href="' + esc(s.href) + '" target="_blank" rel="noopener"' +
                   (withNames ? '' : ' aria-label="' + esc(s.name) + '" title="' + esc(s.name) + '"') + '>' +
                   icon(s.icon, 'pf-icon') +
                   (withNames ? '<span>' + esc(s.name) + '</span>' : '') +
                   '</a></li>';
        }).join('');
    }

    function column(title, body) {
        if (!body) return '';
        return '<div class="pf-col"><h2 class="pf-col-title">' + esc(title) + '</h2>' + body + '</div>';
    }

    function html(KEY, opts) {
        opts = opts || {};
        var data = PORTFOLIOS[KEY] || {};
        function pick(k, f) { return data[k] !== undefined ? data[k] : f; }
        var c  = PORTFOLIO_SHARED.contact || {};
        var q  = pick('quote', PORTFOLIO_SHARED.quote);
        var cp = PORTFOLIO_SHARED.copyright || {};

        var reach =
            (c.location ? '<span class="pf-reach-item">' + icon('pin', 'pf-reach-icon') +
                              '<span>' + esc(c.location) + '</span></span>' : '') +
            (c.email ? '<a class="pf-reach-item pf-reach-item--link" href="mailto:' + esc(c.email) + '">' +
                           icon('mail', 'pf-reach-icon') + '<span>' + esc(c.email) + '</span></a>' : '');

        var about = (data.aboutMe || []).map(function (t) {
            return '<p>' + t + '</p>';
        }).join('');

        var works = (data.latestWorks || []).map(workLink).join('');
        var others = otherPortfolios(KEY);

        var years = cp.from && cp.to ? esc(cp.from) + '–' + esc(cp.to)
                  : esc(cp.from || cp.to || '');

        // A copy of the social buttons that rides along the right edge of
        // the screen. It is lifted out to <body> below so nothing on the
        // page can clip it, and hides once the footer's own copy appears.
        var rail = '<aside class="pf-rail" aria-label="Social links">' +
                       '<ul class="pf-social">' + socialLinks(false) + '</ul>' +
                   '</aside>';

        return rail +
        '<footer class="pf-footer">' +
            (reach ? '<div class="pf-reach">' + reach + '</div>' : '') +

            (opts.compact ? '' :
            '<div class="pf-cols">' +
                column('About Me', about ? '<div class="pf-about">' + about + '</div>' : '') +
                column('Latest Works', works ? '<ul class="pf-links">' + works + '</ul>' : '') +
                column('Other Portfolios', others ? '<ul class="pf-links">' + others + '</ul>' : '') +
                column('Social Networks',
                       '<ul class="pf-links pf-links--named">' + socialLinks(true) + '</ul>') +
            '</div>') +

            // The quote lives in the bottom bar rather than in a strip of
            // its own: copyright, quote and socials close the page on one
            // line.
            '<div class="pf-bottom"><div class="pf-bottom-inner">' +
                '<p class="pf-copy">' +
                    '<span class="pf-copy-mark">&copy;</span>' +
                    '<span class="pf-copy-years">' + years + '</span>' +
                    '<span class="pf-copy-name">' + esc(cp.name || PORTFOLIO_SHARED.name) + '</span>' +
                '</p>' +
                (q ? '<p class="pf-quote">' +
                         '<span class="pf-quote-text">' + esc(q.text) + '</span>' +
                         (q.author ? '<span class="pf-quote-author">' + esc(q.author) + '</span>' : '') +
                     '</p>' : '') +
                '<ul class="pf-social">' + socialLinks(false) + '</ul>' +
            '</div></div>' +
        '</footer>';
    }


    function mount(container) {
        var rail = (container || document).querySelector('.pf-rail');
        // Fixed to the window, so it cannot live inside a panel.
        if (rail) document.body.appendChild(rail);

        var foot = (container || document).querySelector('.pf-footer');
        if (!rail || !foot) return;

        // Without an observer the rail simply stays put, which is still
        // usable — better than hiding it and never bringing it back.
        if (!('IntersectionObserver' in window)) return;

        // The footer carries the same buttons, so two sets on screen at
        // once would just be clutter.
        new IntersectionObserver(function (entries) {
            rail.classList.toggle('is-hidden', entries[0].isIntersecting);
        }, { threshold: 0 }).observe(foot);
    }

    return { html: html, mount: mount };
})();
