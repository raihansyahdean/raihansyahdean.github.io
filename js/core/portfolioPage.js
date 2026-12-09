(function () {
    var body = document.body;
    var KEY  = body.dataset.portfolio;
    var ROOT = body.dataset.root || '';
    var main = document.querySelector('main');
    if (!main) return;

    var data = (typeof PORTFOLIOS !== 'undefined') ? PORTFOLIOS[KEY] : null;
    if (!data) {
        main.innerHTML = '<h1>Portfolio not found</h1><p class="page-lead">No entry named "' + esc(KEY || '') + '".</p>';
        return;
    }

    var DEFAULT_ORDER = ['reel', 'hero', 'projects', 'skills', 'footer'];

    function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
    // Site-relative paths get the page's root prefix; anything already
    // absolute (mailto:, https:, #anchor, /path) is left alone.
    function url(p){
        return /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(p) ? p : ROOT + p;
    }
    function pick(k,f){ return data[k]!==undefined?data[k]:f; }

    function reel() {
        var r = data.reel;
        if (!r) return '';
        var words = r.words || [], first = words[0] || '', suffix = r.suffix || '';
        // The video layer is NOT inside the hero — it is lifted out below
        // and fixed behind the whole page, so it keeps playing while the
        // sections scroll over it.
        return '<div class="reel-bg" aria-hidden="true">' +
                   '<div class="reel-media"></div>' +
                   '<div class="reel-overlay"></div>' +
               '</div>' +
        '<section class="reel-hero">' +
            '<div class="reel-content">' +
                '<h1 class="reel-name">' +
                    (PORTFOLIO_SHARED.nameLines || [PORTFOLIO_SHARED.name]).map(function (line) {
                        return '<span class="reel-name-line">' + esc(line) + '</span>';
                    }).join(' ') +
                '</h1>' +
                '<p class="reel-role">' +
                    '<span class="reel-role-word"><span class="reel-role-text">' + esc(first) + '</span></span>' +
                    (suffix ? '<span class="reel-role-static">' + esc(suffix) + '</span>' : '') +
                '</p>' +
            '</div>' +
            '<a href="#portfolio-body" class="reel-scroll" aria-label="Scroll to content">' +
                '<span class="reel-scroll-text">Scroll</span>' +
                '<span class="reel-mouse" aria-hidden="true"></span>' +
                '<span class="reel-chevron" aria-hidden="true"></span>' +
            '</a>' +
        '</section>';
    }

    function hero() {
        var h = PORTFOLIO_SHARED.heroIntro || {};
        var cta = h.cta || {};

        // Left column: one block per stat — icon, number, label.
        var stats = (PORTFOLIO_SHARED.stats || []).map(function (s) {
            var icon = s.icon
                ? '<img class="hi-stat-icon" src="' + url(s.icon) + '" alt="" aria-hidden="true">'
                : '<span class="hi-stat-dot" aria-hidden="true"></span>';
            return '<div class="hi-stat">' + icon +
                       '<div class="hi-stat-number">' + esc(s.number) + '</div>' +
                       '<div class="hi-stat-label">' + esc(s.label) + '</div>' +
                   '</div>';
        }).join('');

        // Two (or more) paragraphs. `story` may still be a single string.
        var paras = Array.isArray(data.story) ? data.story
                  : (data.story ? [data.story] : []);
        var story = paras.map(function (t) { return '<p>' + t + '</p>'; }).join('');

        // "…Specialized in" is shared; the specialty changes per page.
        var eyebrow = h.eyebrow
            ? esc(h.eyebrow) +
              (data.specialty ? ' <span class="hi-specialty">' + esc(data.specialty) + '</span>' : '')
            : '';

        // "My name is <name>, <role>"
        // `nameHighlight` picks one word out of the name to colour.
        var nameText = esc(h.nameDropName || PORTFOLIO_SHARED.name);
        if (h.nameHighlight) {
            var hl = esc(h.nameHighlight);
            nameText = nameText.split(hl).join('<span class="hi-accent">' + hl + '</span>');
        }
        var namedrop =
            (h.nameDropLead ? '<span class="hi-lead">' + esc(h.nameDropLead) + '</span> ' : '') +
            '<span class="hi-name">' + nameText + '</span>' +
            (data.subtitle ? ',<br><span class="hi-role">' + esc(data.subtitle) + '</span>' : '');

        var mail = '<svg class="hi-cta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
                   'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                   '<rect x="2" y="4" width="20" height="16" rx="2.5"/>' +
                   '<path d="m2.6 6.4 9.4 6.9 9.4-6.9"/></svg>';

        return '<div class="hero-intro">' +
            // the inner div is what runs the full screen height and carries
            // the divider line, without stretching the grid row
            '<aside class="hi-stats"><div class="hi-stats-inner">' + stats + '</div></aside>' +
            '<div class="hi-main">' +
                (eyebrow ? '<p class="hi-eyebrow">' + eyebrow + '</p>' : '') +
                '<h1 class="hi-namedrop">' + namedrop + '</h1>' +
                '<div class="hi-story">' + story + '</div>' +
                (cta.prompt ? '<p class="hi-cta-prompt">' + esc(cta.prompt) + '</p>' : '') +
                (cta.label ? '<a class="hi-cta-btn" href="' + url(cta.href || 'contact.html') + '">' +
                                 mail + '<span>' + esc(cta.label) + '</span>' +
                             '</a>' : '') +
            '</div>' +
            '<figure class="hi-portrait">' +
                '<span class="hi-portrait-frame">' +
                    '<img src="' + url(PORTFOLIO_SHARED.profileImage) + '" alt="' +
                          esc(PORTFOLIO_SHARED.profileAlt) + '">' +
                '</span>' +
            '</figure>' +
        '</div>';
    }



    function mediaBlock(m) {
        if (!m) return '<div class="featured-image"></div>';
        if (m.type === 'youtube') return '<div class="featured-image featured-image--video"><iframe src="https://www.youtube.com/embed/' + esc(m.id) + '" allowfullscreen></iframe></div>';
        if (m.type === 'video') return '<div class="featured-image"><video autoplay loop muted playsinline' + (m.controls?' controls':'') + '><source src="' + url(m.src) + '" type="video/mp4"></video></div>';
        return '<div class="featured-image"><img src="' + url(m.src) + '" alt="' + esc(m.alt || '') + '"></div>';
    }

    function projectCard(entry) {
        var ref = (typeof entry === 'string') ? { id: entry } : (entry || {});
        var base = PROJECT_LIBRARY[ref.id];
        if (!base) { console.warn('[portfolio] No project named "' + ref.id + '"'); return ''; }
        var p = { title: ref.title||base.title, badges: ref.badges||base.badges||[],
                  media: ref.media||base.media, desc: ref.desc||base.desc,
                  detail: ref.detail!==undefined?ref.detail:base.detail };
        var badges = p.badges.map(function(b){ return '<span class="featured-badge">'+esc(b)+'</span>'; }).join('');
        var inner = mediaBlock(p.media) + '<div class="featured-content">' +
            '<h3 class="featured-title">' + esc(p.title) + '</h3>' +
            '<div class="featured-meta">' + badges + '</div>' +
            '<p class="featured-desc">' + esc(p.desc) + '</p>' +
            (p.detail ? '<span class="view-project">View Project →</span>' : '') + '</div>';
        return p.detail
            ? '<a href="' + url(p.detail) + '" class="featured-card" data-referrer="portfolio">' + inner + '</a>'
            : '<div class="featured-card">' + inner + '</div>';
    }

    function projects() {
        var list = data.projects || [];
        if (!list.length) return '';
        var btn = pick('allProjectsButton', PORTFOLIO_SHARED.allProjectsButton);
        var btnHTML = btn ? '<a href="' + url(btn.href) + '" class="all-projects-btn">' + esc(btn.label) + '</a>' : '';
        return '<section class="featured-section">' +
            '<div class="section-header"><h2 class="section-title">Featured Projects</h2>' +
            '<p class="section-subtitle">' + esc(data.projectsSubtitle || '') + '</p></div>' +
            '<div class="featured-projects">' + list.map(projectCard).join('') + '</div>' + btnHTML +
        '</section>';
    }

    // One icon, by SKILL_LIBRARY key.
    function skillIcon(key) {
        var e = SKILL_LIBRARY[key];
        if (!e) { console.warn('[portfolio] No skill named "' + key + '"'); return ''; }
        if (!e.icon) return '';
        return '<img class="sk-icon sk-icon--' + (e.tone || 'dark') + '" src="' + url(e.icon) +
               '" alt="" title="' + esc(e.name) + '" aria-hidden="true">';
    }

    // One bullet. Three shapes:
    //   'Plain text'                     printed as written, no icon
    //   'unity'                          a SKILL_LIBRARY key: its name + icon
    //   { label, icons: [...], items: [...] }
    //                                    your own wording, any number of
    //                                    icons by key, and an optional
    //                                    nested sub-list
    function skillItem(entry) {
        var label = '', icons = '', subs = '';

        if (entry && typeof entry === 'object') {
            label = entry.label || '';
            icons = (entry.icons || []).map(skillIcon).join('');
            subs  = (entry.items || []).map(skillItem).join('');
        } else if (SKILL_LIBRARY[entry]) {
            label = SKILL_LIBRARY[entry].name;
            icons = skillIcon(entry);
        } else {
            label = entry;
        }

        return '<li class="sk-item">' +
                   '<span class="sk-item-head">' +
                       (icons ? '<span class="sk-icons">' + icons + '</span>' : '') +
                       '<span class="sk-item-label">' + esc(label) + '</span>' +
                   '</span>' +
                   (subs ? '<ul class="sk-sub">' + subs + '</ul>' : '') +
               '</li>';
    }

    function skillColumn(col) {
        return '<div class="sk-col">' +
               (col.heading ? '<h3 class="sk-col-title">' + esc(col.heading) + '</h3>' : '') +
               '<ul class="sk-list">' + (col.items || []).map(skillItem).join('') + '</ul>' +
               '</div>';
    }

    // Each group is one band: a picture on one side, a titled set of
    // columns on the other. Bands alternate sides down the page.
    function skillGroup(g, i) {
        var media = g.media
            ? '<figure class="sk-media"><span class="sk-media-frame">' +
                  '<img src="' + url(g.media) + '" alt="' + esc(g.mediaAlt || '') + '">' +
              '</span></figure>'
            : '';
        return '<article class="sk-group' + (i % 2 ? ' sk-group--flip' : '') +
                       (media ? '' : ' sk-group--nomedia') + '">' +
            media +
            '<div class="sk-body">' +
                '<h2 class="sk-title"><span>' + esc(g.title || '') + '</span></h2>' +
                '<div class="sk-cols" style="--sk-count:' + (g.columns || []).length + '">' +
                    (g.columns || []).map(skillColumn).join('') +
                '</div>' +
            '</div>' +
        '</article>';
    }

    function skills() {
        var groups = data.skillGroups || [];
        if (!groups.length) return '';
        return '<div class="sk-section">' +
               groups.map(skillGroup).join('') +
               '</div>';
    }

    // ── Footer ───────────────────────────────────────────────────────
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

    // "Latest works" accepts a PROJECT_LIBRARY key or an explicit
    // { title, href } pair. For a library key it reuses `detail` — the
    // same path the Featured Projects cards link to — so there is only
    // ever one place a detail page's location is written down.
    function workLink(entry) {
        var e = (typeof entry === 'string') ? PROJECT_LIBRARY[entry] : entry;
        if (!e) { console.warn('[portfolio] No project named "' + entry + '"'); return ''; }
        var href = e.href || e.detail || e.page;
        if (!href) return '<li class="pf-link"><span>' + esc(e.title) + '</span></li>';
        return '<li class="pf-link"><a href="' + url(href) + '">' + esc(e.title) + '</a></li>';
    }

    // Every portfolio except the one being viewed, worked out from
    // PORTFOLIOS so a new portfolio appears in every other footer.
    function otherPortfolios() {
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

    function footer() {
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
        var others = otherPortfolios();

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

            '<div class="pf-cols">' +
                column('About Me', about ? '<div class="pf-about">' + about + '</div>' : '') +
                column('Latest Works', works ? '<ul class="pf-links">' + works + '</ul>' : '') +
                column('Other Portfolios', others ? '<ul class="pf-links">' + others + '</ul>' : '') +
                column('Social Networks',
                       '<ul class="pf-links pf-links--named">' + socialLinks(true) + '</ul>') +
            '</div>' +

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

    var SECTIONS = { reel:reel, hero:hero, projects:projects, skills:skills, footer:footer };

    document.title = (data.title || data.subtitle || 'Portfolio') + ' — ' + PORTFOLIO_SHARED.name;

    var extras = data.extraSections || {};

    // Each entry in solidPanels is ONE solid full-screen panel covering
    // the reel, so attention shifts off the footage onto the content.
    // Sections not listed stay see-through.
    var groups = data.solidPanels || PORTFOLIO_SHARED.solidPanels || [];

    function groupOf(name) {
        for (var g = 0; g < groups.length; g++) {
            if (groups[g].indexOf(name) !== -1) return g;
        }
        return -1;
    }

    var order = data.order || DEFAULT_ORDER;
    var html = '';
    var openGroup = -1;   // which solid panel is currently being filled

    function closePanel() {
        if (openGroup === -1) return;
        html += '</div></section>';
        openGroup = -1;
    }

    order.forEach(function (name) {
        var body = SECTIONS[name] ? SECTIONS[name]() : extras[name];
        if (body === undefined) {
            console.warn('[portfolio] Unknown section "' + name + '"');
            return;
        }
        if (!body) return;

        if (name === 'reel') { closePanel(); html += body; return; }

        var g = groupOf(name);

        if (g === -1) {                       // see-through section
            closePanel();
            html += '<section class="over-section">' +
                        '<div class="over-inner">' + body + '</div>' +
                    '</section>';
            return;
        }

        if (g !== openGroup) {                // a different panel starts
            closePanel();
            html += '<section class="over-section over-solid">' +
                        '<div class="over-inner">';
            openGroup = g;
        }
        html += body;
    });
    closePanel();

    main.innerHTML = html;

    // The backdrop is fixed behind the whole page and the hero is
    // full-bleed, so neither can stay inside .container's max-width.
    // The backdrop goes first in <body> so the page background sits
    // behind it rather than over it.
    // Tell the rest of the site which filters this portfolio implies, so
    // Projects and Resume can open on the right one. See layout.js.
    if (window.PortfolioContext) {
        window.PortfolioContext.set({
            key: KEY,
            projectRole: data.projectRole || '',
            resumeLabel: data.resumeLabel || ''
        });
    }

    var reelBg = main.querySelector('.reel-bg');
    var reelEl = main.querySelector('.reel-hero');
    var rail   = main.querySelector('.pf-rail');

    // Fixed to the window, so it cannot live inside a panel.
    if (rail) document.body.appendChild(rail);

    if (reelBg) document.body.insertBefore(reelBg, document.body.firstChild);

    if (reelEl) {
        main.parentNode.insertBefore(reelEl, main);
        main.id = 'portfolio-body';   // what the scroll cue points at
    }

    // ── Hide the floating social rail once the footer arrives ───────
    // The footer carries the same buttons, so two sets on screen at once
    // would just be clutter.
    (function railVisibility() {
        var railEl = document.querySelector('.pf-rail');
        var foot = main.querySelector('.pf-footer');
        if (!railEl || !foot) return;

        // Without an observer the rail simply stays put, which is still
        // usable — better than hiding it and never bringing it back.
        if (!('IntersectionObserver' in window)) return;

        new IntersectionObserver(function (entries) {
            railEl.classList.toggle('is-hidden', entries[0].isIntersecting);
        }, { threshold: 0 }).observe(foot);
    })();

    // ── Reveal each section's content as it scrolls into view ────────
    (function revealPanels() {
        var panels = main.querySelectorAll('.over-inner');
        if (!panels.length) return;

        if (!('IntersectionObserver' in window)) return;   // leave visible

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add('is-visible');
                    io.unobserve(e.target);        // reveal once, then stop
                }
            });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

        panels.forEach(function (panel) {
            panel.setAttribute('data-reveal', '');   // only now is it hidden
            io.observe(panel);
        });
    })();

    main.querySelectorAll('[data-referrer]').forEach(function (card) {
        card.addEventListener('click', function () {
            if (typeof setProjectReferrer === 'function') setProjectReferrer(card.dataset.referrer);
        });
    });
})();