// ════════════════════════════════════════════════════════════════════════
// js/core/projectPage.js
// Builds a project / experience detail page from js/data/project-pages.js.
//
// A detail page is just a shell:
//   <body data-root="../" data-project="underwater-shader">
//       <main class="container"></main>
//
// This file is the LAYOUT for every detail page — change a section here
// and it changes on all of them. Content goes in project-pages.js.
//
// The page, top to bottom (any part whose data is missing is skipped):
//   hero           reel video, title / logo, tagline, store buttons
//   overview       key art · name, platforms, text, role quote · 2 screenshots
//   facts          Timeline · Team · Milestones + "Built with"
//   gallery        trailer + 4 images, or 8 images, in a violet band
//   contributions  up to four columns: media, bold lead, one sentence
//   deepDives      in-depth sections in any of seven formats
//   (older pages)  process / key solutions / final results / takeaways
//   footer         the short portfolio footer (js/core/siteFooter.js)
//
// Styling: css/pages/detail-hero.css and css/pages/detail-deepdives.css
// (older sections still use css/pages/detail.css).
// Images it draws carry data-zoom, which js/core/lightbox.js picks up.
// ════════════════════════════════════════════════════════════════════════

(function () {
    var body = document.body;
    var KEY  = body.dataset.project;
    var ROOT = body.dataset.root || '';
    var main = document.querySelector('main');

    if (!main) return;

    var data = (typeof PROJECT_PAGES !== 'undefined') ? PROJECT_PAGES[KEY] : null;
    if (!data) {
        main.innerHTML = '<h1 class="project-title">Project not found</h1>' +
            '<p class="project-subtitle">No entry named "' + esc(KEY || '') +
            '" in js/data/project-pages.js.</p>';
        return;
    }

    /* ── `extends` ────────────────────────────────────────────────────
       One project, several role-specific write-ups. A variant names a
       base entry and overrides only what differs:

           'elementary':          { slides, description, … }
           'elementary-producer': { extends: 'elementary', stages: [...] }

       The merge is SHALLOW: any key the variant sets replaces the base's
       outright, arrays and objects included. So a variant that wants a
       different `info` box restates the whole `info` array — it does not
       merge box by box.
       ──────────────────────────────────────────────────────────────── */
    function resolveExtends(entry, seen) {
        if (!entry || !entry.extends) return entry;

        seen = seen || {};
        if (seen[entry.extends]) {
            console.warn('[project] circular extends at "' + entry.extends + '"');
            return entry;
        }
        seen[entry.extends] = true;

        var base = resolveExtends(PROJECT_PAGES[entry.extends], seen);
        if (!base) {
            console.warn('[project] No entry named "' + entry.extends + '" to extend');
            return entry;
        }

        var out = {}, k;
        for (k in base)  { if (base.hasOwnProperty(k)) out[k] = base[k]; }
        for (k in entry) { if (entry.hasOwnProperty(k) && k !== 'extends') out[k] = entry[k]; }
        return out;
    }

    data = resolveExtends(data);

    // Section headings. Override any of them per project with `labels: {}`.
    var LABELS = {
        // new layout
        overview:       'Overview',
        availableOn:    'Available on',
        myRole:         'My Role',
        gallery:        'Gallery',
        factTimeline:   'Timeline',
        factTeam:       'Team',
        factMilestones: 'Milestones',
        builtWith:      'Built with',
        contributions:  'My Contributions',

        // older pages
        process:        'Process',
        breakdown:      'Detailed Breakdown',
        solutions:      'Key Solutions',
        stageResults:   'Stage Results',
        finalResults:   'Final Results',
        takeaways:      'Takeaways',
        takeawaysSub:   'Project Insights & Learnings'
    };

    // Takeaway leads alternate through these when no `tone` is given
    var TAKEAWAY_TONES = ['highlight', 'highlight-orange'];

    // ── Helpers ───────────────────────────────────────────────────────

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function url(path) { return ROOT + path; }

    function label(key) {
        return (data.labels && data.labels[key]) || LABELS[key];
    }

    function pad(n) { return String(n).padStart(2, '0'); }

    // Body text may contain HTML (highlight spans, links), so it isn't escaped.
    // Only attributes and short plain labels go through esc().
    function listItems(points) {
        return (points || []).map(function (p) { return '<li>' + p + '</li>'; }).join('');
    }

    // Returns the bare media element; each caller supplies its own wrapper.
    //   { type:'image',   src, alt }
    //   { type:'video',   src, controls, autoplay }   autoplay defaults to true
    //   { type:'youtube', id }
    function media(m) {
        if (!m) return '';

        if (m.type === 'youtube') {
            return '<iframe src="https://www.youtube.com/embed/' + esc(m.id) + '" ' +
                   'title="' + esc(m.alt || 'Video') + '" ' +
                   'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" ' +
                   'allowfullscreen></iframe>';
        }

        if (m.type === 'video') {
            // controls and autoplay are independent, so a clip can have both
            var autoplay = (m.autoplay !== false);
            return '<video' +
                   (m.controls ? ' controls' : '') +
                   (autoplay ? ' autoplay loop muted playsinline' : '') + '>' +
                   '<source src="' + url(m.src) + '" type="video/mp4">' +
                   'Your browser does not support the video tag.</video>';
        }

        // Images open in the lightbox (js/core/lightbox.js) unless the entry
        // says zoom:false — use that for logos, title cards and the like.
        return '<img src="' + url(m.src) + '" alt="' + esc(m.alt || '') + '"' +
               (m.zoom === false ? '' : ' data-zoom') + '>';
    }

    function section(title, inner) {
        if (!inner) return '';
        return '<section class="section">' +
                   '<h2 class="section-title">' + esc(title) + '</h2>' +
                   inner +
               '</section>';
    }

    // ══════════════════════════════════════════════════════════════════
    // THE TOP OF THE PAGE — reel hero + three-column overview
    // ══════════════════════════════════════════════════════════════════

    /* Store buttons. `stores` in project-pages.js lists only the ones a
       project is actually on, in the order they should appear:

           stores: [
               { store: 'itch',  href: 'https://dankacles.itch.io/elementary' },
               { store: 'steam', href: 'https://store.steampowered.com/app/…' }
           ]

       ICONS — put the platform logos in  images/stores/  named exactly:
           itch.svg  steam.svg  epic.svg  playstation.svg  nintendo.svg  xbox.svg
       (.png works too — it tries .svg first, then .png). They are turned
       white to match the theme, so any colour version will do. Until a
       file exists, a plain glyph stands in, so a button never breaks.
       One store needs a different file? Give it  icon: 'path/to/file.svg'. */
    var STORES = {
        itch:        { label: 'itch.io',     tint: '#fa5c5c' },
        steam:       { label: 'Steam',       tint: '#66c0f4' },
        epic:        { label: 'Epic Games',  tint: '#d6d9e0' },
        playstation: { label: 'PlayStation', tint: '#2f6fd0' },
        nintendo:    { label: 'Nintendo',    tint: '#e60012' },
        xbox:        { label: 'Xbox',        tint: '#3fb950' }
    };

    // Stand-in glyph (a simple play mark) shown until the real logo exists
    var GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" ' +
                'fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/></svg>';

    function storeInfo(s) {
        var base = STORES[s.store] || {};
        return {
            key:   s.store || 'link',
            href:  s.href || '#',
            label: s.label || base.label || s.store || 'Play',
            tint:  s.tint  || base.tint  || '#58a6ff',
            icon:  s.icon  || ('images/stores/' + (s.store || 'link') + '.svg')
        };
    }

    function storeButtons() {
        var list = data.stores || [];
        if (!list.length) return '';

        return '<div class="dp-stores">' +
               list.map(function (s) {
                   var st = storeInfo(s);
                   return '<a class="dp-store" href="' + esc(st.href) + '" target="_blank" rel="noopener" ' +
                              'style="--store-tint:' + esc(st.tint) + '">' +
                              '<span class="dp-store-icon">' +
                                  '<img src="' + url(st.icon) + '" alt="" data-store-icon>' +
                              '</span>' +
                              '<span class="dp-store-label">' + esc(st.label) + '</span>' +
                          '</a>';
               }).join('') +
               '</div>';
    }

    // The reel. `reel` can be a path, or { src, poster }. Without one the
    // first video in `slides` is used, and failing that a still image.
    function reelSource() {
        if (data.reel) return typeof data.reel === 'string' ? { src: data.reel } : data.reel;
        var v = (data.slides || []).filter(function (m) { return m.type === 'video'; })[0];
        return v ? { src: v.src } : null;
    }

    function reelStill() {
        if (data.reel && data.reel.poster) return data.reel.poster;
        var img = screenshotList()[0] || (data.keyArt && { src: keyArtSrc() });
        return img ? img.src : '';
    }

    function reel() {
        var r = reelSource(), still = reelStill();
        return '<div class="dp-reel"' + (still ? ' style="--dp-still:url(\'' + esc(url(still)) + '\')"' : '') + '>' +
                   (r ? '<video class="dp-reel-video" autoplay loop muted playsinline preload="auto"' +
                        (r.poster ? ' poster="' + esc(url(r.poster)) + '"' : '') +
                        ' src="' + esc(url(r.src)) + '"></video>' : '') +
                   '<div class="dp-reel-scrim"></div>' +
               '</div>';
    }

    // Title: the logo image if there is one, the name in the reel font if
    // not — or if the image fails to load (handled after render).
    function heroTitle() {
        var name = data.name || data.title || '';
        // Long names get a smaller size so they stay on two lines or so
        var text = '<span class="dp-title-text' + (name.length > 14 ? ' is-long' : '') + '">' + esc(name) + '</span>';
        if (!data.titleImage) return '<h1 class="dp-title">' + text + '</h1>';

        return '<h1 class="dp-title has-image" data-name="' + esc(name) + '">' +
                   '<img class="dp-title-img" src="' + url(data.titleImage) + '" alt="' + esc(name) + '">' +
               '</h1>';
    }

    function hero() {
        return '<header class="dp-hero">' +
                   reel() +
                   '<div class="dp-hero-inner">' +
                       heroTitle() +
                       (data.tagline ? '<p class="dp-tagline">' + data.tagline + '</p>' : '') +
                       storeButtons() +
                   '</div>' +
               '</header>';
    }

    // `keyArt` is a path or { src, alt }. Not zoomable — it is artwork.
    function keyArtSrc() { return typeof data.keyArt === 'string' ? data.keyArt : data.keyArt.src; }

    function keyArt() {
        if (!data.keyArt) return '';
        var alt = (data.keyArt.alt) || ((data.name || data.title || '') + ' key art');
        return '<figure class="dp-keyart">' +
                   '<div class="dp-keyart-frame"><img src="' + url(keyArtSrc()) + '" alt="' + esc(alt) + '"></div>' +
               '</figure>';
    }

    // `screenshots` (the first two are used), or failing that the images
    // already in `slides`
    var MAX_SCREENSHOTS = 2;
    function screenshotList() {
        if (data.screenshots) {
            return data.screenshots.map(function (s) { return typeof s === 'string' ? { src: s } : s; });
        }
        return (data.slides || []).filter(function (m) {
            return m.type === 'image' && m.zoom !== false && m.screenshot !== false;
        });
    }

    function screenshots() {
        var list = screenshotList().slice(0, MAX_SCREENSHOTS);
        if (!list.length) return '';

        return '<div class="dp-shots">' +
               list.map(function (s, i) {
                   return '<figure class="dp-shot" style="--i:' + i + '">' +
                              '<div class="dp-shot-frame">' +
                                  '<img src="' + url(s.src) + '" alt="' + esc(s.alt || ('Screenshot ' + (i + 1))) + '" ' +
                                  'loading="lazy" data-zoom>' +
                              '</div>' +
                          '</figure>';
               }).join('') +
               '</div>';
    }

    // "Available on itch.io · Steam" — same list as the buttons, as text
    function platformLine() {
        var list = data.stores || [];
        if (!list.length) return '';
        return '<p class="dp-platforms">' + esc(label('availableOn')) + ' ' +
               list.map(function (s) {
                   var st = storeInfo(s);
                   return '<a href="' + esc(st.href) + '" target="_blank" rel="noopener" ' +
                          'style="--store-tint:' + esc(st.tint) + '">' + esc(st.label) + '</a>';
               }).join('<span class="dp-dot" aria-hidden="true">·</span>') +
               '</p>';
    }

    // `overview` is an array of paragraphs; `description` is the fallback
    function overviewText() {
        var paras = data.overview || (data.description ? [data.description] : []);
        if (typeof paras === 'string') paras = [paras];
        return paras.map(function (p) { return '<p class="dp-ov-text">' + p + '</p>'; }).join('');
    }

    // `role`: { title: 'Producer', text: 'One sentence on what you did.' }
    // The title also fills the Role card in the facts strip.
    function roleInfo() {
        if (!data.role) return null;
        return typeof data.role === 'string' ? { text: data.role } : data.role;
    }

    function roleQuote() {
        var r = roleInfo();
        if (!r || !r.text) return '';
        return '<blockquote class="dp-role">' +
                   '<span class="dp-role-label">' + esc(label('myRole') + (r.title ? ' · ' + r.title : '')) + '</span>' +
                   '<p>' + r.text + '</p>' +
               '</blockquote>';
    }

    // ── Gallery ───────────────────────────────────────────────────────
    // 4 columns × 2 rows under the overview, in its own coloured band.
    //
    //   gallery: {
    //       trailer: { youtube: 'VIDEO_ID', thumb: 'images/…/thumb.png' },
    //       images:  [ 'path.png', { src: 'path.png', alt: 'caption' }, … ]
    //   }
    //
    // With a trailer: trailer on the left (2×2) + the first 4 images.
    // Without one: the first 8 images. `thumb` is optional — leave it
    // out and YouTube's own thumbnail for the video is used. The trailer
    // and images all open in the large viewer.
    function gallery() {
        var g = data.gallery;
        if (!g) return '';

        var trailer = g.trailer
            ? (typeof g.trailer === 'string' ? { youtube: g.trailer } : g.trailer)
            : null;
        var images = (g.images || [])
            .map(function (m) { return typeof m === 'string' ? { src: m } : m; })
            .slice(0, trailer ? 4 : 8);

        var tiles = '';
        if (trailer) {
            var thumb = trailer.thumb ? url(trailer.thumb)
                : 'https://i.ytimg.com/vi/' + encodeURIComponent(trailer.youtube) + '/maxresdefault.jpg';
            tiles += '<button type="button" class="dp-g-item is-trailer" data-zoom ' +
                         'data-youtube="' + esc(trailer.youtube) + '" ' +
                         'aria-label="Play ' + esc(trailer.label || 'trailer') + '">' +
                         '<img src="' + esc(thumb) + '" alt="">' +
                         '<span class="dp-g-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg></span>' +
                         '<span class="dp-g-tag">' + esc(trailer.label || 'Trailer') + '</span>' +
                     '</button>';
        }
        tiles += images.map(function (m, i) {
            return '<figure class="dp-g-item">' +
                       '<img src="' + url(m.src) + '" alt="' + esc(m.alt || ('Gallery image ' + (i + 1))) + '" ' +
                       'loading="lazy" data-zoom>' +
                   '</figure>';
        }).join('');

        if (!tiles) return '';

        return '<section class="dp-gallery">' +
                   '<div class="dp-gallery-inner">' +
                       '<div class="dp-g-grid">' + tiles + '</div>' +
                   '</div>' +
               '</section>';
    }

    // ── Facts strip: Timeline · Team · Milestones + Built with ─────────
    // Sits between the overview and the gallery.
    //
    //   facts: {
    //       timeline:   'Jan – Jun 2026 · 6 months',
    //       team:       '12 developers',
    //       milestones: 'Released on itch.io'     // or awards, showcases…
    //   },
    //   builtWith: [
    //       { name: 'Unity', icon: 'images/tools/Unity.svg' },
    //       { name: 'Jira' }                        // no icon → name only
    //   ]
    //
    // (Role is already in the overview quote.) Timeline falls back to
    // `subtitle`.
    // Any card left empty is simply not drawn.
    function factsStrip() {
        var f = data.facts || {};
        var cards = [
            { label: label('factTimeline'),   value: f.timeline || data.subtitle },
            { label: label('factTeam'),       value: f.team },
            { label: f.milestonesLabel || label('factMilestones'), value: f.milestones }
        ].filter(function (c) { return c.value; });

        var tools = (data.builtWith || []).map(function (t) {
            return typeof t === 'string' ? { name: t } : t;
        });

        if (!cards.length && !tools.length) return '';

        return '<section class="dp-facts">' +
                   (cards.length
                       ? '<div class="dp-fact-cards" style="--n:' + cards.length + '">' +
                         cards.map(function (c) {
                             return '<div class="dp-fact">' +
                                        '<span class="dp-fact-label">' + esc(c.label) + '</span>' +
                                        '<span class="dp-fact-value">' + c.value + '</span>' +
                                    '</div>';
                         }).join('') +
                         '</div>'
                       : '') +
                   (tools.length
                       ? '<div class="dp-built">' +
                             '<span class="dp-built-label">' + esc(label('builtWith')) + '</span>' +
                             '<ul class="dp-built-list">' +
                             tools.map(function (t) {
                                 return '<li class="dp-tool">' +
                                            (t.icon ? '<img src="' + url(t.icon) + '" alt="" ' +
                                                      'onerror="this.remove()">' : '') +
                                            '<span>' + esc(t.name) + '</span>' +
                                        '</li>';
                             }).join('') +
                             '</ul>' +
                         '</div>'
                       : '') +
               '</section>';
    }

    // ── My Contributions — up to four columns after the gallery ──────
    //   contributions: [
    //       { title: 'Combat Design', text: 'One sentence on what you did.',
    //         media: 'images/…/clip.gif' },            // image or gif
    //       { title: '…', text: '…',
    //         media: { type: 'video', src: 'videos/…/clip.mp4' } }   // looping clip
    //   ]
    // Two, three or four items — the columns adjust to the count.
    function contributions() {
        var list = (data.contributions || []).slice(0, 4);
        if (!list.length) return '';

        return '<section class="dp-contrib">' +
                   '<h2 class="dp-contrib-title">' + esc(label('contributions')) + '</h2>' +
                   '<div class="dp-contrib-grid" style="--n:' + list.length + '">' +
                   list.map(function (c, i) {
                       var m = typeof c.media === 'string' ? { type: 'image', src: c.media } : c.media;
                       var mediaHtml = '';
                       if (m) {
                           mediaHtml = m.type === 'video'
                               ? '<video src="' + url(m.src) + '" autoplay loop muted playsinline></video>'
                               : '<img src="' + url(m.src) + '" alt="' + esc(m.alt || c.title || '') + '" loading="lazy" data-zoom>';
                       }
                       return '<article class="dp-contrib-item" style="--i:' + i + '">' +
                                  (mediaHtml ? '<div class="dp-contrib-media">' + mediaHtml + '</div>' : '') +
                                  '<p class="dp-contrib-text">' +
                                      '<strong>' + esc(c.title) + ':</strong> ' + (c.text || '') +
                                  '</p>' +
                              '</article>';
                   }).join('') +
                   '</div>' +
               '</section>';
    }

    // ══════════════════════════════════════════════════════════════════
    // DEEP DIVES — the in-depth sections after My Contributions
    //
    //   deepDives: [ { format: 'list', … }, { format: 'timeline', … }, … ]
    //
    // Seven formats; mix them in any order. Every format takes:
    //   eyebrow   small label above the title           (optional)
    //   title     the section heading
    //   lead      one key sentence under the title      (optional)
    // Media anywhere below can be a path ('images/…png', '.gif', '.mp4')
    // or { src, alt, title, zoom:false }. Images open in the viewer.
    // ══════════════════════════════════════════════════════════════════

    function ddMedia(m) {
        if (!m) return '';
        if (typeof m === 'string') m = { src: m };
        var isVideo = m.type === 'video' || /\.(mp4|webm)$/i.test(m.src);
        if (isVideo) return '<video src="' + url(m.src) + '" autoplay loop muted playsinline></video>';
        return '<img src="' + url(m.src) + '" alt="' + esc(m.alt || m.title || '') + '" loading="lazy"' +
               (m.zoom === false ? '' : ' data-zoom') + '>';
    }
    function asMedia(m) { return typeof m === 'string' ? { src: m } : (m || {}); }

    function ddHead(d, center) {
        return '<header class="dd-head' + (center ? ' is-center' : '') + '">' +
                   (d.eyebrow ? '<span class="dd-eyebrow">' + esc(d.eyebrow) + '</span>' : '') +
                   '<h2 class="dd-title">' + esc(d.title || '') + '</h2>' +
                   (d.lead ? '<p class="dd-lead">' + d.lead + '</p>' : '') +
               '</header>';
    }

    function ddPoints(points) {
        return points && points.length ? '<ul class="dd-points">' + listItems(points) + '</ul>' : '';
    }

    function ddText(t) {
        if (!t) return '';
        if (typeof t === 'string') t = [t];
        return t.map(function (p) { return '<p class="dd-text">' + p + '</p>'; }).join('');
    }

    // 1 — LIST: title, paragraph and/or bullets left; media gallery right
    //   { format:'list', title, lead, quote, text, points:[…], media:[…],
    //     autoplay: 10 }
    //   More than one media item → thumbnails underneath to switch between,
    //   and it moves to the next one on its own every `autoplay` seconds
    //   (10 if not set; autoplay:false turns that off). Pointing at the
    //   gallery pauses it.
    function ddList(d) {
        var media = (d.media || []).map(asMedia);
        var auto = media.length > 1 && d.autoplay !== false ? (+d.autoplay || 10) : 0;
        var gallery = media.length
            ? '<div class="dd-list-media' + (auto ? ' is-auto' : '') + '" data-dd-switch' +
                  (auto ? ' style="--dd-auto:' + auto + 's"' : '') + '>' +
                  '<div class="dd-frame dd-stage">' +
                  media.map(function (m, i) {
                      return '<div class="dd-slide' + (i === 0 ? ' is-on' : '') + '">' + ddMedia(m) + '</div>';
                  }).join('') +
                  '</div>' +
                  (media.length > 1
                      ? '<div class="dd-thumbs">' + media.map(function (m, i) {
                            var thumb = m.thumb || m.poster || (/\.(mp4|webm)$/i.test(m.src) ? '' : m.src);
                            return '<button type="button" class="dd-thumb' + (i === 0 ? ' is-on' : '') + '" data-i="' + i + '" ' +
                                   'aria-label="Show ' + esc(m.title || m.alt || ('item ' + (i + 1))) + '">' +
                                   (thumb ? '<img src="' + url(thumb) + '" alt="">' : '<span class="dd-thumb-play">▶</span>') +
                                   (auto ? '<span class="dd-thumb-bar" aria-hidden="true"></span>' : '') +
                                   '</button>';
                        }).join('') + '</div>'
                      : '') +
              '</div>'
            : '';
        return '<section class="dd dd-list' + (d.flip ? ' is-flip' : '') + '">' +
                   '<div class="dd-list-text">' +
                       ddHead(d) +
                       (d.quote ? '<blockquote class="dd-quote">' + d.quote + '</blockquote>' : '') +
                       ddText(d.text) + ddPoints(d.points) +
                   '</div>' +
                   gallery +
               '</section>';
    }

    // 2 — PROOF OF CONCEPT: title, key sentence, paragraph, 3–4 captioned images
    //   { format:'proof', title, lead, text, images:[{ src, title }] }
    function ddProof(d) {
        var imgs = (d.images || []).map(asMedia).slice(0, 4);
        return '<section class="dd dd-proof">' +
                   ddHead(d) +
                   '<div class="dd-proof-body">' + ddText(d.text) + '</div>' +
                   '<div class="dd-proof-grid" style="--n:' + imgs.length + '">' +
                   imgs.map(function (m) {
                       return '<figure class="dd-card">' +
                                  '<div class="dd-frame">' + ddMedia(m) + '</div>' +
                                  (m.title ? '<figcaption>' + esc(m.title) + '</figcaption>' : '') +
                              '</figure>';
                   }).join('') +
                   '</div>' +
               '</section>';
    }

    // 3 — SHOWCASE: few words, big images. Title + key sentence, then the
    //   images three to a row (add as many as you like), each with a
    //   subtitle and a short paragraph.
    //   { format:'showcase', title, lead, items:[{ src, title, text }] }
    function ddShowcase(d) {
        var items = (d.items || []).map(asMedia);
        return '<section class="dd dd-showcase">' +
                   ddHead(d, true) +
                   '<div class="dd-showcase-grid">' +
                   items.map(function (m) {
                       return '<article class="dd-show">' +
                                  '<div class="dd-frame">' + ddMedia(m) + '</div>' +
                                  '<div class="dd-show-body">' +
                                      (m.title ? '<h3>' + esc(m.title) + '</h3>' : '') +
                                      (m.text ? '<p>' + m.text + '</p>' : '') +
                                  '</div>' +
                              '</article>';
                   }).join('') +
                   '</div>' +
               '</section>';
    }

    // 4 — CHALLENGE vs SOLUTION: the plan on the left, what was done on the
    //   right, one to one (any number of pairs), then a takeaway box.
    //   Pointing at either box of a pair lights up both.
    //   { format:'challenge', eyebrow, title, lead,
    //     leftTitle:'What We Planned', rightTitle:'What We Delivered',
    //     pairs:[{ plan:{ title, text }, result:{ title, text } }],
    //     takeaway:{ label:'Key Takeaway', text } }
    function ddChallenge(d) {
        var pairs = d.pairs || [];
        var rows = pairs.length + 1;
        // every cell gets an explicit row, so the tinted panels behind each
        // column can span all rows without pushing the cells around
        function cell(side, it, row) {
            it = it || {};
            return '<div class="dd-vs-item is-' + side + '" data-pair="' + row + '" style="grid-row:' + row + '">' +
                       '<h4>' + esc(it.title || '') + '</h4>' +
                       (it.text ? '<p>' + it.text + '</p>' : '') +
                   '</div>';
        }
        return '<section class="dd dd-challenge">' +
                   ddHead(d) +
                   '<div class="dd-vs" style="--rows:' + rows + '">' +
                       '<div class="dd-vs-panel is-plan" aria-hidden="true"></div>' +
                       '<div class="dd-vs-panel is-result" aria-hidden="true"></div>' +
                       '<h3 class="dd-vs-head is-plan" style="grid-row:1">' + esc(d.leftTitle || 'What We Planned') + '</h3>' +
                       '<h3 class="dd-vs-head is-result" style="grid-row:1">' + esc(d.rightTitle || 'What We Delivered') + '</h3>' +
                       pairs.map(function (p, i) {
                           var row = i + 2;
                           return cell('plan', p.plan, row) + cell('result', p.result, row);
                       }).join('') +
                   '</div>' +
                   (d.takeaway
                       ? '<div class="dd-takeaway"><p><strong>' + esc(d.takeaway.label || 'Key Takeaway') + ':</strong> ' +
                         d.takeaway.text + '</p></div>'
                       : '') +
               '</section>';
    }

    // 5 — SYSTEMS: a list of systems; pointing at one (or tapping it)
    //   swaps the media on the right.
    //   { format:'systems', eyebrow, title, lead, systems:[{ title, text, media }] }
    function ddSystems(d) {
        var list = d.systems || [];
        return '<section class="dd dd-systems">' +
                   ddHead(d, true) +
                   '<div class="dd-sys" data-dd-switch>' +
                       '<div class="dd-sys-list" role="tablist">' +
                       list.map(function (it, i) {
                           return '<button type="button" class="dd-sys-item dd-thumb' + (i === 0 ? ' is-on' : '') + '" ' +
                                  'data-i="' + i + '" role="tab" aria-selected="' + (i === 0) + '">' +
                                      '<span class="dd-sys-name">' + esc(it.title) + '</span>' +
                                      (it.text ? '<span class="dd-sys-text">' + it.text + '</span>' : '') +
                                  '</button>';
                       }).join('') +
                       '</div>' +
                       '<div class="dd-frame dd-stage dd-sys-stage">' +
                       list.map(function (it, i) {
                           return '<div class="dd-slide' + (i === 0 ? ' is-on' : '') + '">' + ddMedia(it.media) +
                                  '<span class="dd-sys-caption">' + esc(it.title) + '</span></div>';
                       }).join('') +
                       '</div>' +
                   '</div>' +
               '</section>';
    }

    // Key findings: 1–3 cards in a row. `value` is an optional big
    // highlighted figure, e.g. '50% → 100%'.
    //   findings:[{ label:'Beta Result', value:'50% → 100%', text:'…' }]
    function ddFindings(list) {
        list = list || [];
        if (!list.length) return '';
        return '<div class="dd-findings" style="--n:' + Math.min(list.length, 3) + '">' +
               list.map(function (f) {
                   return '<div class="dd-finding">' +
                              (f.label ? '<span class="dd-eyebrow">' + esc(f.label) + '</span>' : '') +
                              (f.value ? '<span class="dd-finding-value">' + f.value + '</span>' : '') +
                              (f.text ? '<p>' + f.text + '</p>' : '') +
                          '</div>';
               }).join('') +
               '</div>';
    }

    // 6 — TIMELINE: steps down the left, framed images down the right,
    //   key findings underneath.
    //   { format:'timeline', eyebrow, title, lead, text,
    //     steps:[{ label:'Level 1 · Unaware', title, text, quote:true }],
    //     images:[{ src, caption }],
    //     aside:{ label, text, quote, note },       ← optional box under the images
    //     findings:[{ label, value, text }] }       ← optional, 1–3
    function ddTimeline(d) {
        var steps = d.steps || [];
        var imgs = (d.images || []).map(asMedia);
        var a = d.aside;
        return '<section class="dd dd-timeline">' +
                   ddHead(d) +
                   (d.text ? '<div class="dd-tl-intro">' + ddText(d.text) + '</div>' : '') +
                   '<div class="dd-tl">' +
                       '<ol class="dd-steps">' +
                       steps.map(function (st) {
                           return '<li class="dd-step">' +
                                      (st.label ? '<span class="dd-step-label">' + esc(st.label) + '</span>' : '') +
                                      '<h3>' + esc(st.title || '') + '</h3>' +
                                      (st.text ? '<p' + (st.quote ? ' class="is-quote"' : '') + '>' + st.text + '</p>' : '') +
                                  '</li>';
                       }).join('') +
                       '</ol>' +
                       '<div class="dd-tl-side">' +
                       imgs.map(function (m) {
                           return '<figure class="dd-card">' +
                                      '<div class="dd-frame">' + ddMedia(m) + '</div>' +
                                      (m.caption ? '<figcaption>' + m.caption + '</figcaption>' : '') +
                                  '</figure>';
                       }).join('') +
                       (a ? '<aside class="dd-aside">' +
                                (a.label ? '<span class="dd-eyebrow">' + esc(a.label) + '</span>' : '') +
                                (a.text ? '<p>' + a.text + '</p>' : '') +
                                (a.quote ? '<p class="is-quote">' + a.quote + '</p>' : '') +
                                (a.note ? '<p class="dd-aside-note">' + a.note + '</p>' : '') +
                            '</aside>' : '') +
                       '</div>' +
                   '</div>' +
                   ddFindings(d.findings) +
               '</section>';
    }

    // 7 — FLOW: a horizontal timeline — boxes left to right with an arrow
    //   from each to the next. Any number of steps; on narrow screens it
    //   turns vertical.
    //   { format:'flow', eyebrow, title, lead,
    //     steps:[{ label:'Level 0', title, text }] }
    function ddFlow(d) {
        var steps = d.steps || [];
        return '<section class="dd dd-flow">' +
                   ddHead(d, true) +
                   '<ol class="dd-flow-list" style="--n:' + steps.length + '">' +
                   steps.map(function (st) {
                       return '<li class="dd-flow-step">' +
                                  (st.label ? '<span class="dd-eyebrow">' + esc(st.label) + '</span>' : '') +
                                  '<h3>' + esc(st.title || '') + '</h3>' +
                                  (st.text ? '<p>' + st.text + '</p>' : '') +
                              '</li>';
                   }).join('') +
                   '</ol>' +
               '</section>';
    }

    var DD_FORMATS = {
        list: ddList, proof: ddProof, showcase: ddShowcase,
        challenge: ddChallenge, systems: ddSystems, timeline: ddTimeline,
        flow: ddFlow
    };

    function deepDives() {
        var list = data.deepDives || [];
        if (!list.length) return '';
        return '<div class="dd-wrap">' + list.map(function (d) {
            var fn = DD_FORMATS[d.format];
            if (!fn) { console.warn('[project] Unknown deep-dive format "' + d.format + '"'); return ''; }
            return fn(d);
        }).join('') + '</div>';
    }

    function overview() {
        return '<section class="dp-overview' + (data.keyArt ? '' : ' no-keyart') + '">' +
                   keyArt() +
                   '<div class="dp-ov-body">' +
                       '<h2 class="dp-ov-title">' + esc(data.name || data.title || label('overview')) + '</h2>' +
                       platformLine() +
                       overviewText() +
                       roleQuote() +
                   '</div>' +
                   screenshots() +
               '</section>';
    }

    // ── Section 2: process columns + breakdown ────────────────────────

    function processColumns() {
        var steps = data.process || [];
        if (!steps.length) return '';

        return '<div class="process-columns">' +
               steps.map(function (s, i) {
                   return '<div class="process-column">' +
                              '<div class="process-number">' + esc(s.number || pad(i + 1)) + '</div>' +
                              '<h3>' + esc(s.title) + '</h3>' +
                              '<ul>' + listItems(s.points) + '</ul>' +
                          '</div>';
               }).join('') +
               '</div>';
    }

    function breakdown() {
        var items = data.breakdown || [];
        if (!items.length) return '';

        // The items sit in their own wrapper so the alternating sides count
        // from the first item rather than from the heading.
        return '<div class="process-breakdown">' +
                   '<h3 class="breakdown-heading">' + esc(label('breakdown')) + '</h3>' +
                   '<div class="breakdown-items">' +
                   items.map(function (it) {
                       return '<div class="breakdown-item">' +
                                  '<div class="breakdown-content">' +
                                      '<h4>' + esc(it.title) + '</h4>' +
                                      '<ul>' + listItems(it.points) + '</ul>' +
                                  '</div>' +
                                  (it.media ? '<div class="breakdown-image">' + media(it.media) + '</div>' : '') +
                              '</div>';
                   }).join('') +
                   '</div>' +
               '</div>';
    }

    // ── Section 3: key solutions ──────────────────────────────────────

    function feature(f) {
        var text = '<h4 class="feature-title">' + esc(f.title) + '</h4>' +
                   '<ul class="feature-points">' + listItems(f.points) + '</ul>';

        // With media the text and media sit side by side; without, it's plain
        var inner = f.media
            ? '<div class="feature-header">' +
                  '<div class="feature-text">' + text + '</div>' +
                  '<div class="feature-media">' + media(f.media) + '</div>' +
              '</div>'
            : text;

        return '<div class="feature-section">' + inner + '</div>';
    }

    function stageResults(r) {
        if (!r) return '';

        return '<div class="stage-results">' +
                   '<h4>' + esc(label('stageResults')) + '</h4>' +
                   '<div class="results-content' + (r.media ? ' with-media' : '') + '">' +
                       '<div class="results-text"><p>' + (r.text || '') + '</p></div>' +
                       (r.media ? '<div class="results-media">' + media(r.media) + '</div>' : '') +
                   '</div>' +
               '</div>';
    }

    function stage(s, i) {
        var id = s.id || ('stage' + (i + 1));

        // `number` is free text — "Algorithm 01", "Bringing it Together", …
        var number = s.number !== undefined ? s.number : ('Stage ' + pad(i + 1));

        var ideaBox = (s.problem || s.solution)
            ? '<div class="idea-box">' +
                  (s.problem
                      ? '<div class="idea-problem">' +
                            '<span class="idea-problem-label">⚠️ Problem</span>' +
                            '<p class="idea-problem-text">' + s.problem + '</p>' +
                        '</div>' : '') +
                  (s.solution
                      ? '<div>' +
                            '<span class="idea-solution-label">✓ Solution</span>' +
                            '<p class="idea-solution-text">' + s.solution + '</p>' +
                        '</div>' : '') +
              '</div>'
            : '';

        return '<div class="stage" id="' + esc(id) + '">' +
                   '<div class="stage-header">' +
                       (number ? '<div class="stage-number">' + esc(number) + '</div>' : '') +
                       '<h3 class="stage-title">' + esc(s.title) + '</h3>' +
                   '</div>' +
                   ideaBox +
                   (s.features || []).map(feature).join('') +
                   stageResults(s.results) +
               '</div>';
    }

    function solutionsSection() {
        var stages = data.stages || [];
        if (!stages.length) return '';

        var nav = '<div class="stage-navigation">' +
                  stages.map(function (s, i) {
                      var id = s.id || ('stage' + (i + 1));
                      return '<a href="#' + esc(id) + '" class="stage-nav-btn">' +
                             esc(s.navLabel || s.title) + '</a>';
                  }).join('') +
                  '</div>';

        return section(label('solutions'), nav + stages.map(stage).join(''));
    }

    // ── Section 4: final results — one paragraph, one media ───────────

    function finalSection() {
        var f = data.finalResults;
        if (!f) return '';

        return section(label('finalResults'),
            (f.text ? '<p class="final-results-desc">' + f.text + '</p>' : '') +
            (f.media ? '<div class="final-results-media">' +
                           '<div class="final-media-frame">' + media(f.media) + '</div>' +
                       '</div>' : '')
        );
    }

    // ── Section 5: takeaways ──────────────────────────────────────────

    function takeawaysSection() {
        var list = data.takeaways || [];
        if (!list.length) return '';

        var items = list.map(function (t, i) {
            if (typeof t === 'string') return '<li>' + t + '</li>';
            // Leads alternate blue / orange unless the entry names a tone
            var tone = t.tone ? ('highlight-' + t.tone).replace('-blue', '')
                              : TAKEAWAY_TONES[i % TAKEAWAY_TONES.length];
            return '<li><span class="' + tone + '">' + esc(t.lead) + '</span> ' +
                   (t.text || '') + '</li>';
        }).join('');

        return section(label('takeaways'),
            '<div class="takeaways-section">' +
                '<h3>' + esc(label('takeawaysSub')) + '</h3>' +
                '<ul class="takeaways-list">' + items + '</ul>' +
            '</div>');
    }

    // ── Render ────────────────────────────────────────────────────────

    // The footer belongs to the portfolio the visitor arrived from
    // (layout.js remembers it); someone landing here directly gets the
    // producer one, the same default the site root uses.
    function footerKey() {
        var ctx = window.PORTFOLIO_CONTEXT || {};
        return (typeof PORTFOLIOS !== 'undefined' && PORTFOLIOS[ctx.key]) ? ctx.key : 'producer';
    }

    document.title = (data.title || 'Project') + ' — Raihansyah A. Andrian';

    main.innerHTML =
        hero() +
        overview() +
        factsStrip() +
        gallery() +
        contributions() +
        deepDives() +
        // Older pages (written before deepDives) still show their
        // process / key-solutions write-up here. New pages leave those
        // keys out and this block draws nothing.
        '<div class="dp-sections">' +
            section(label('process'), processColumns() + breakdown()) +
            solutionsSection() +
            finalSection() +
            takeawaysSection() +
        '</div>' +
        // The portfolio footer's short version (js/core/siteFooter.js):
        // location + email, then copyright · quote · social buttons.
        (window.SiteFooter ? SiteFooter.html(footerKey(), { compact: true }) : '');

    if (window.SiteFooter) SiteFooter.mount(main);

    // ── After render: fallbacks and live bits ─────────────────────────

    // Title logo missing → the name in text instead
    var titleImg = main.querySelector('.dp-title-img');
    if (titleImg) {
        titleImg.addEventListener('error', function () {
            var h = titleImg.parentNode;
            h.classList.remove('has-image');
            var n = h.getAttribute('data-name') || '';
            h.innerHTML = '<span class="dp-title-text' + (n.length > 14 ? ' is-long' : '') + '">' + esc(n) + '</span>';
        });
    }

    // Store logo missing → try the .png → the stand-in glyph
    Array.prototype.forEach.call(main.querySelectorAll('[data-store-icon]'), function (img) {
        img.addEventListener('error', function () {
            var src = img.getAttribute('src');
            if (/\.svg$/i.test(src)) img.setAttribute('src', src.replace(/\.svg$/i, '.png'));
            else img.parentNode.innerHTML = GLYPH;
        });
    });

    // Reel video missing → the still behind it shows through
    var reelVideo = main.querySelector('.dp-reel-video');
    if (reelVideo) {
        reelVideo.addEventListener('error', function () { reelVideo.remove(); });
        var srcFail = function () { if (reelVideo.networkState === 3) reelVideo.remove(); };
        reelVideo.addEventListener('stalled', srcFail);
        setTimeout(srcFail, 1500);
    }

    // The back button sits under the nav when there is no room beside it,
    // so it needs to know how tall the nav is (it wraps on small screens).
    var navEl = document.querySelector('nav');
    function navHeight() {
        if (navEl) document.documentElement.style.setProperty('--nav-h', navEl.offsetHeight + 'px');
    }
    navHeight();
    window.addEventListener('resize', navHeight);

    // Deep dives: thumbnails (list format) and the systems list swap the
    // media shown beside them — on hover, on focus and on tap.
    function ddActivate(btn) {
        var box = btn.closest('[data-dd-switch]');
        if (!box) return;
        var i = +btn.getAttribute('data-i');
        Array.prototype.forEach.call(box.querySelectorAll('.dd-thumb'), function (b, n) {
            b.classList.toggle('is-on', n === i);
            if (b.hasAttribute('aria-selected')) b.setAttribute('aria-selected', n === i);
        });
        Array.prototype.forEach.call(box.querySelectorAll('.dd-slide'), function (sl, n) {
            sl.classList.toggle('is-on', n === i);
        });
    }
    // List thumbnails switch on click only (hovering a row of thumbnails
    // shouldn't flick through them); the systems list also on hover.
    ['click', 'mouseover', 'focusin'].forEach(function (ev) {
        main.addEventListener(ev, function (e) {
            var btn = e.target.closest && e.target.closest('.dd-thumb');
            if (!btn || btn.classList.contains('is-on')) return;
            if (ev === 'mouseover' && !btn.classList.contains('dd-sys-item')) return;
            ddActivate(btn);
        });
    });

    // List autoplay: the thin bar on the active thumbnail fills over
    // --dd-auto seconds; when it finishes, the next item comes up. CSS
    // pauses the bar while the gallery is pointed at, so this pauses too.
    main.addEventListener('animationend', function (e) {
        if (!e.target.classList.contains('dd-thumb-bar')) return;
        var thumb = e.target.parentNode;
        var box = thumb.closest('[data-dd-switch]');
        var all = box.querySelectorAll('.dd-thumb');
        var next = all[(+thumb.getAttribute('data-i') + 1) % all.length];
        ddActivate(next);
    });

    // Challenge vs solution: pointing at one box lights up its partner
    main.addEventListener('mouseover', function (e) {
        var item = e.target.closest && e.target.closest('.dd-vs-item');
        var vs = e.target.closest && e.target.closest('.dd-vs');
        if (!vs) return;
        var row = item ? item.getAttribute('data-pair') : null;
        Array.prototype.forEach.call(vs.querySelectorAll('.dd-vs-item'), function (it) {
            it.classList.toggle('is-pair', it.getAttribute('data-pair') === row);
        });
    });
    main.addEventListener('mouseout', function (e) {
        var vs = e.target.closest && e.target.closest('.dd-vs');
        if (vs && !vs.contains(e.relatedTarget)) {
            Array.prototype.forEach.call(vs.querySelectorAll('.is-pair'), function (it) { it.classList.remove('is-pair'); });
        }
    });

    // Key art: lift exactly its top 8% into the reel. Its height depends
    // on the text beside it, so this is measured rather than set in CSS.
    var keyArtEl = main.querySelector('.dp-keyart');
    var KEYART_LIFT = 0.08;
    function liftKeyArt() {
        if (!keyArtEl) return;
        if (!window.matchMedia('(min-width: 681px)').matches) { keyArtEl.style.marginTop = ''; return; }
        // At its normal height (--dp-ov-h) the lift is 8% of that. When the text makes
        // it stretch, lifting it also makes it taller by the same amount,
        // so solve for the lift that ends up as 8% of the final height.
        var lifted  = -parseFloat(getComputedStyle(keyArtEl).marginTop) || 0;
        var base    = keyArtEl.offsetHeight - lifted;          // height without any lift
        var natural = parseFloat(getComputedStyle(keyArtEl).minHeight) || keyArtEl.offsetWidth * 4 / 3;
        var lift = base > natural ? base * KEYART_LIFT / (1 - KEYART_LIFT)
                                  : natural * KEYART_LIFT;
        keyArtEl.style.marginTop = -Math.round(lift) + 'px';
    }
    liftKeyArt();
    window.addEventListener('resize', liftKeyArt);
    window.addEventListener('load', liftKeyArt);

    // Overview columns and lower sections ease in as they scroll into view
    var reveal = main.querySelectorAll('.dp-keyart, .dp-ov-body, .dp-shot, .dp-fact, .dp-built, .dp-g-item, .dp-contrib-item, .dd, .dp-sections > .section');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('dp-in'); io.unobserve(e.target); }
            });
        }, { rootMargin: '0px 0px -8% 0px' });
        Array.prototype.forEach.call(reveal, function (el) { el.classList.add('dp-reveal'); io.observe(el); });
    }
})();