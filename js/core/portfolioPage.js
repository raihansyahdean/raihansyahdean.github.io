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

    // ── Featured project cards ───────────────────────────────────────
    // At rest: just the media playing, with the title and studio at the
    // bottom. Hover (or keyboard focus): a frosted panel rises over the
    // lower part with the tags, the description and "View Project".
    //
    // Fields come from PROJECT_LIBRARY (a portfolio can override any of
    // them per card):  title, studio, badges, desc, media, clip, detail
    //   media  the still image (or a video) that fills the card
    //   clip   optional looping .mp4 played over it; the image becomes
    //          its poster, so something shows while it loads
    function cardMedia(p) {
        var m = p.media || {};
        var still = m.type === 'image' ? url(m.src) : '';
        var clip = p.clip || (m.type === 'video' ? m.src : '');
        if (clip) {
            return '<video class="pcard-bg" autoplay loop muted playsinline preload="metadata"' +
                   (still ? ' poster="' + still + '"' : '') + ' src="' + url(clip) + '"></video>';
        }
        if (still) return '<img class="pcard-bg" src="' + still + '" alt="' + esc(m.alt || p.title) + '" loading="lazy">';
        return '<div class="pcard-bg"></div>';
    }

    function projectCard(entry) {
        var ref = (typeof entry === 'string') ? { id: entry } : (entry || {});
        var base = PROJECT_LIBRARY[ref.id];
        if (!base) { console.warn('[portfolio] No project named "' + ref.id + '"'); return ''; }
        function f(k) { return ref[k] !== undefined ? ref[k] : base[k]; }
        var p = { title: f('title'), studio: f('studio'), badges: f('badges') || [],
                  media: f('media'), clip: f('clip'), desc: f('desc'), detail: f('detail') };

        var tags = p.badges.map(function (b) { return '<span class="pcard-tag">' + esc(b) + '</span>'; }).join('');
        var inner =
            cardMedia(p) +
            '<div class="pcard-info">' +
                '<h3 class="pcard-title">' + esc(p.title) + '</h3>' +
                (p.studio ? '<p class="pcard-studio">' + esc(p.studio) + '</p>' : '') +
                '<div class="pcard-more"><div>' +
                    (tags ? '<div class="pcard-tags">' + tags + '</div>' : '') +
                    (p.desc ? '<p class="pcard-desc">' + esc(p.desc) + '</p>' : '') +
                    (p.detail ? '<span class="pcard-cta">View Project <span aria-hidden="true">→</span></span>' : '') +
                '</div></div>' +
            '</div>';

        return p.detail
            ? '<a href="' + url(p.detail) + '" class="pcard" data-referrer="portfolio">' + inner + '</a>'
            : '<div class="pcard" tabindex="0">' + inner + '</div>';
    }

    function projects() {
        var list = data.projects || [];
        if (!list.length) return '';
        var btn = pick('allProjectsButton', PORTFOLIO_SHARED.allProjectsButton);
        var btnHTML = btn ? '<a href="' + url(btn.href) + '" class="all-projects-btn">' + esc(btn.label) + '</a>' : '';
        return '<section class="featured-section">' +
            '<div class="section-header"><h2 class="section-title">Featured Projects</h2>' +
            '<p class="section-subtitle">' + esc(data.projectsSubtitle || '') + '</p></div>' +
            '<div class="pcards">' +
                list.map(projectCard).join('') +
            '</div>' + btnHTML +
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
    // Shared with the project detail pages — see js/core/siteFooter.js.
    function footer() { return SiteFooter.html(KEY); }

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
    
    // Lifts the floating social rail out to <body> and hides it while the
    // footer is on screen. See js/core/siteFooter.js.
    SiteFooter.mount(main);

    if (reelBg) document.body.insertBefore(reelBg, document.body.firstChild);

    if (reelEl) {
        main.parentNode.insertBefore(reelEl, main);
        main.id = 'portfolio-body';   // what the scroll cue points at
    }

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