// ════════════════════════════════════════════════════════════════════════
// js/core/lightbox.js — click a screenshot to see it large
//
// Anything with data-zoom opens here: images, and the gallery trailer
// (a button with data-youtube="VIDEO_ID", which plays in the viewer).
// projectPage.js adds data-zoom to screenshots, the gallery and images in
// the lower sections; key art, the title logo and the reel are left out
// on purpose. To keep one image out, give its entry  zoom: false.
//
//   Fullscreen  — the browser's fullscreen mode
//   Zoom        — 2×; move the pointer (or drag on touch) to look around.
//                 Clicking the image does the same.
//   Close       — also Esc, or a click on the dark backdrop
//   ← / →       — previous / next image on the page
// ════════════════════════════════════════════════════════════════════════

(function () {
    var ZOOM = 2;

    // Plain line icons, drawn for this site
    var ICONS = {
        full:   '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
        unfull: '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>',
        zoomIn: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"/></svg>',
        zoomOut:'<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M7.5 10.5h6"/></svg>',
        close:  '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
        prev:   '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
        next:   '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>'
    };

    var box, stage, img, video, caption, counter, btnFull, btnZoom, btnPrev, btnNext;
    var list = [], index = 0, zoomed = false, lastFocus = null;

    function build() {
        box = document.createElement('div');
        box.className = 'lb';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', 'Image viewer');
        box.hidden = true;
        box.innerHTML =
            '<div class="lb-bar">' +
                '<span class="lb-count"></span>' +
                '<div class="lb-tools">' +
                    '<button type="button" class="lb-btn" data-act="full" aria-label="Full screen" title="Full screen">' + ICONS.full + '</button>' +
                    '<button type="button" class="lb-btn" data-act="zoom" aria-label="Zoom in" title="Zoom">' + ICONS.zoomIn + '</button>' +
                    '<button type="button" class="lb-btn lb-close" data-act="close" aria-label="Close" title="Close (Esc)">' + ICONS.close + '</button>' +
                '</div>' +
            '</div>' +
            '<button type="button" class="lb-nav lb-prev" data-act="prev" aria-label="Previous image">' + ICONS.prev + '</button>' +
            '<div class="lb-stage"><img class="lb-img" alt=""><div class="lb-video" hidden></div></div>' +
            '<button type="button" class="lb-nav lb-next" data-act="next" aria-label="Next image">' + ICONS.next + '</button>' +
            '<p class="lb-caption"></p>';
        document.body.appendChild(box);

        stage   = box.querySelector('.lb-stage');
        img     = box.querySelector('.lb-img');
        video   = box.querySelector('.lb-video');
        caption = box.querySelector('.lb-caption');
        counter = box.querySelector('.lb-count');
        btnFull = box.querySelector('[data-act="full"]');
        btnZoom = box.querySelector('[data-act="zoom"]');
        btnPrev = box.querySelector('[data-act="prev"]');
        btnNext = box.querySelector('[data-act="next"]');

        box.addEventListener('click', function (e) {
            var act = e.target.closest('[data-act]');
            if (act) {
                var a = act.getAttribute('data-act');
                if (a === 'close') close();
                else if (a === 'full') toggleFull();
                else if (a === 'zoom') setZoom(!zoomed);
                else if (a === 'prev') step(-1);
                else if (a === 'next') step(1);
                return;
            }
            if (e.target === img) { setZoom(!zoomed, e); return; }
            // anywhere else that isn't the bar = the backdrop
            if (!e.target.closest('.lb-bar')) close();
        });

        stage.addEventListener('pointermove', pan);
        document.addEventListener('fullscreenchange', syncFull);
    }

    function zoomables() {
        return Array.prototype.slice.call(document.querySelectorAll('[data-zoom]'));
    }

    function open(target) {
        if (!box) build();
        list = zoomables();
        index = Math.max(0, list.indexOf(target));
        lastFocus = document.activeElement;
        show();
        box.hidden = false;
        document.documentElement.classList.add('lb-open');
        requestAnimationFrame(function () { box.classList.add('is-on'); });
        box.querySelector('.lb-close').focus();
    }

    function show() {
        var src = list[index];
        var yt  = src.getAttribute('data-youtube');
        setZoom(false);
        stopVideo();

        if (yt) {
            // A trailer: play it here; zoom makes no sense for video
            img.hidden = true;
            video.hidden = false;
            video.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt) +
                '?autoplay=1&rel=0" title="Trailer" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" ' +
                'allowfullscreen></iframe>';
            btnZoom.hidden = true;
            var label = src.getAttribute('aria-label') || '';
            caption.textContent = label.replace(/^Play /, '');
            caption.hidden = !label;
        } else {
            img.hidden = false;
            video.hidden = true;
            btnZoom.hidden = false;
            img.src = src.currentSrc || src.src;
            img.alt = src.alt || '';
            caption.textContent = src.alt || '';
            caption.hidden = !src.alt;
        }
        counter.textContent = list.length > 1 ? (index + 1) + ' / ' + list.length : '';
        btnPrev.hidden = btnNext.hidden = list.length < 2;
    }

    function step(d) {
        if (list.length < 2) return;
        index = (index + d + list.length) % list.length;
        show();
    }

    function stopVideo() { if (video) video.innerHTML = ''; }

    function close() {
        if (!box || box.hidden) return;
        stopVideo();
        if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
        box.classList.remove('is-on');
        document.documentElement.classList.remove('lb-open');
        setTimeout(function () { box.hidden = true; img.removeAttribute('src'); }, 250);
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function setZoom(on, e) {
        zoomed = on;
        box.classList.toggle('is-zoomed', on);
        btnZoom.innerHTML = on ? ICONS.zoomOut : ICONS.zoomIn;
        btnZoom.setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in');
        if (!on) { img.style.transformOrigin = ''; img.style.transform = ''; return; }
        img.style.transform = 'scale(' + ZOOM + ')';
        if (e) pan(e);
    }

    // Zoomed in, the point under the pointer stays under the pointer
    function pan(e) {
        if (!zoomed) return;
        var r = stage.getBoundingClientRect();
        var x = Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100));
        var y = Math.min(100, Math.max(0, (e.clientY - r.top) / r.height * 100));
        img.style.transformOrigin = x + '% ' + y + '%';
    }

    function toggleFull() {
        if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
        else if (box.requestFullscreen) box.requestFullscreen().catch(function () {});
    }

    function syncFull() {
        var on = document.fullscreenElement === box;
        btnFull.innerHTML = on ? ICONS.unfull : ICONS.full;
        btnFull.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen');
    }

    // ── Wiring ────────────────────────────────────────────────────────
    document.addEventListener('click', function (e) {
        var t = e.target.closest && e.target.closest('[data-zoom]');
        if (t && !(box && box.contains(t))) { e.preventDefault(); open(t); }
    });

    // Keyboard users: zoomable images are focusable and open on Enter
    function makeFocusable() {
        zoomables().forEach(function (el) {
            if (el.tagName === 'BUTTON') return;          // already focusable
            if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
            el.setAttribute('role', 'button');
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', makeFocusable);
    else makeFocusable();

    document.addEventListener('keydown', function (e) {
        if (box && !box.hidden) {
            if (e.key === 'Escape') { e.preventDefault(); close(); }
            else if (e.key === 'ArrowLeft') step(-1);
            else if (e.key === 'ArrowRight') step(1);
            else if (e.key === 'Tab') {
                // keep focus inside the viewer
                var f = Array.prototype.filter.call(box.querySelectorAll('button'), function (b) { return !b.hidden; });
                var i = f.indexOf(document.activeElement);
                if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
                else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
            }
            return;
        }
        if (e.key === 'Enter' && e.target.matches && e.target.matches('img[data-zoom]')) open(e.target);
    });
})();
