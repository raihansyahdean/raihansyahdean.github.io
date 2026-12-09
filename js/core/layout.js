(function () {
    var body = document.body;
    var ROOT = body.dataset.root || '';
    var CURRENT = body.dataset.page || '';

    /* ── Which portfolio the visitor is "in" ──────────────────────────
       A recruiter is sent one portfolio link. From there the top nav
       must only ever lead back to THAT portfolio — the other portfolios
       are reachable only from the footer.

       So every portfolio page records itself here as it loads, and the
       Home button points at whatever was recorded last. Walking to
       another portfolio through the footer re-records it, and Home
       follows.

       sessionStorage, not localStorage: it is per tab and clears when
       the tab closes, so a fresh link always starts clean.
       ──────────────────────────────────────────────────────────────── */
    var STORE_KEY = 'activePortfolio';

    // The portfolio a visitor gets when we have nothing better to go on:
    // where Home points before any portfolio has been seen, and where the
    // site root sends people. Root-relative.
    var DEFAULT_PORTFOLIO = 'portfolios/producer.html';

    function readActive() {
        try {
            return JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null') || null;
        } catch (e) { return null; }
    }

    function writeActive(info) {
        try { sessionStorage.setItem(STORE_KEY, JSON.stringify(info)); } catch (e) {}
    }

    /* ── The site root sends visitors to a portfolio ──────────────────
       index.html keeps all its content and stays in the repo — it is
       simply not where a visitor is left standing. Someone who trims the
       URL back to the root, or follows an old link to it, is moved on to
       the portfolio they were last in, or to DEFAULT_PORTFOLIO if this is
       their first page.

       This runs before anything is drawn, so there is no flash of the
       index. Add ?stay to the URL to look at index.html yourself without
       being moved: index.html?stay
       ──────────────────────────────────────────────────────────────── */
    if (CURRENT === 'home' && !/[?&]stay(?:[=&]|$)/.test(location.search)) {
        var seen = readActive();
        // replace(), not assign(): the root must not go into history, or
        // Back from the portfolio would land here and bounce again.
        location.replace((seen && seen.href) || (ROOT + DEFAULT_PORTFOLIO));
        return;
    }

    // On a portfolio page, record it. The page's own URL is used rather
    // than a lookup table, so the filename can be anything.
    var pfKey = body.dataset.portfolio || '';
    if (pfKey) {
        writeActive({ key: pfKey, href: location.pathname + location.search });
    }

    /* Read by projects.js and resume.js to pre-select their filters:
         key          which portfolio
         href         where Home goes
         projectRole  a "Filter by Role" value in projects.html
         resumeLabel  a resume option's data-label in resume.html

       layout.js runs before portfolio-data.js, so it can only know the
       key and the URL here. portfolioPage.js fills the other two in
       through PortfolioContext.set() once the data has loaded — they are
       stored, so they are still there on the next page. */
    var active = readActive() || {};
    window.PORTFOLIO_CONTEXT = active;
    window.ACTIVE_PORTFOLIO = active.key || '';

    window.PortfolioContext = {
        get: function () { return window.PORTFOLIO_CONTEXT; },
        set: function (patch) {
            for (var k in patch) {
                if (Object.prototype.hasOwnProperty.call(patch, k)) active[k] = patch[k];
            }
            writeActive(active);
        }
    };

    var homeHref = active.href || (ROOT + DEFAULT_PORTFOLIO);

    /* ── The nav ──────────────────────────────────────────────────────
       No link to index.html and no Portfolios dropdown: both would hand
       a recruiter the portfolios they were not sent. Home is the only
       way back, and it goes to the portfolio they came in through.
       ──────────────────────────────────────────────────────────────── */
    var NAV_ITEMS = [
        { id:'portfolio', label:'Home', url: homeHref },
        { id:'projects', label:'Projects', href:'projects.html' },
        { id:'experience', label:'Experience', href:'experience.html' },
        { id:'resume', label:'Resume', href:'resume.html' },
        { id:'contact', label:'Contact', href:'contact.html' }
    ];

    function navLink(item){
        var a = item.id===CURRENT?' active':'';
        // `url` is already resolved; `href` is relative to the site root.
        var to = item.url || (ROOT + item.href);
        return '<li><a href="'+to+'" class="nav-link'+a+'"><span class="nav-text">'+item.label+'</span><span class="nav-hover-effect"></span></a></li>';
    }

    var background = '<div class="bg-grid"></div><div class="bg-particles" id="particlesContainer"></div>'+
      '<div class="bg-gradient-orb bg-gradient-orb-1"></div><div class="bg-gradient-orb bg-gradient-orb-2"></div><div class="bg-gradient-orb bg-gradient-orb-3"></div>';
    var nav = '<nav><div class="nav-glow"></div><ul>'+NAV_ITEMS.map(navLink).join('')+'</ul></nav>';
    body.insertAdjacentHTML('afterbegin', background + nav);
})();

function setProjectReferrer(source){
    try{ if(source==='portfolio'){sessionStorage.setItem('projectReferrerUrl',document.location.href);} sessionStorage.setItem('projectReferrer',source);}catch(e){}
}