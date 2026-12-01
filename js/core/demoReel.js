// ════════════════════════════════════════════════════════════════════════
// js/core/demoReel.js — the full-screen demo reel hero on portfolio pages
//
// Does two things:
//   1. Plays a list of clips back to back on loop, crossfading between
//      them. Muted and controlless — it's a background, not a player.
//   2. Swaps the first word of the role line with a light that sweeps
//      left to right, wiping the old word out and the new one in.
//
// It takes NO configuration of its own. The clip list lives in
// PORTFOLIO_SHARED.reel and the words in each portfolio's own `reel`
// entry, both in js/data/portfolio-data.js.
//
// Runs after portfolioPage.js, which builds the markup it animates.
// ════════════════════════════════════════════════════════════════════════

(function () {
    var hero = document.querySelector('.reel-hero');
    if (!hero) return;

    var body = document.body;
    var ROOT = body.dataset.root || '';
    var KEY  = body.dataset.portfolio;

    var shared = (typeof PORTFOLIO_SHARED !== 'undefined' && PORTFOLIO_SHARED.reel) || {};
    var page   = (typeof PORTFOLIOS !== 'undefined' && PORTFOLIOS[KEY] && PORTFOLIOS[KEY].reel) || {};

    // Page settings win over the shared ones
    var cfg = {
        clips:          page.clips          || shared.clips          || [],
        poster:         page.poster         || shared.poster         || null,
        shuffle:        page.shuffle        !== undefined ? page.shuffle        : shared.shuffle,
        startAt:        page.startAt        !== undefined ? page.startAt        : (shared.startAt || 0),
        maxClipSeconds: page.maxClipSeconds !== undefined ? page.maxClipSeconds : shared.maxClipSeconds,
        words:          page.words          || shared.words          || [],
        holdMs:         page.holdMs         || shared.holdMs         || 2600
    };

    var reduceMotion = window.matchMedia &&
                       window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── 0. The entrance ───────────────────────────────────────────────
    // Plays once on load, and again each time the hero is scrolled back
    // into view. Everything it does is in the .is-entering rules in
    // css/components/hero-reel.css.

    (function entrance() {
        if (reduceMotion) return;

        // Read the timing from the CSS tokens so the two stay in sync.
        // (Both are declared in ms for exactly this reason.)
        var cs   = getComputedStyle(hero);
        var dur  = parseFloat(cs.getPropertyValue('--reel-enter'))      || 1500;
        var step = parseFloat(cs.getPropertyValue('--reel-enter-step')) || 180;

        // The scroll cue is the last to start, so wait for it to finish
        var DURATION = dur + (step * 2) + 150;
        var timer = null;

        function play() {
            clearTimeout(timer);
            hero.classList.remove('is-entering');
            void hero.offsetWidth;            // restart the animations
            hero.classList.add('is-entering');
            timer = setTimeout(function () {
                hero.classList.remove('is-entering');
            }, DURATION);
        }

        play();   // on load

        if (!('IntersectionObserver' in window)) return;

        // Replay on the way back up, but only after the hero has been
        // properly out of view — otherwise it re-fires while scrolling
        // around the fold.
        var armed = false;

        new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.intersectionRatio >= 0.6) {
                    if (armed) { armed = false; play(); }
                } else if (e.intersectionRatio <= 0.05) {
                    armed = true;
                }
            });
        }, { threshold: [0, 0.05, 0.6, 1] }).observe(hero);
    })();

    // ── 1. The reel ───────────────────────────────────────────────────

    (function reel() {
        var stage = document.querySelector('.reel-media');
        if (!stage || !cfg.clips.length) return;

        var clips = cfg.clips.slice();
        if (cfg.shuffle) {
            for (var i = clips.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1));
                var t = clips[i]; clips[i] = clips[j]; clips[j] = t;
            }
        }

        // Two players so one can load while the other is on screen
        var players = [makePlayer(), makePlayer()];
        var current  = 0;
        var index    = -1;
        var failures = 0;
        var cutTimer = null;

        function makePlayer() {
            var v = document.createElement('video');
            v.className = 'reel-video';
            v.muted = true;            // required for autoplay
            v.defaultMuted = true;
            v.playsInline = true;
            v.setAttribute('muted', '');
            v.setAttribute('playsinline', '');
            v.preload = 'auto';
            v.tabIndex = -1;
            if (cfg.poster) v.poster = ROOT + cfg.poster;
            stage.appendChild(v);
            return v;
        }

        // Load a clip and resolve once it can actually play.
        // Rejects on a missing file, an unsupported codec, or a stall.
        function load(video, src) {
            return new Promise(function (resolve, reject) {
                var done = false;
                var timer = setTimeout(bad, 15000);

                function ok()  { if (!done) { done = true; cleanup(); resolve(); } }
                function bad() { if (!done) { done = true; cleanup(); reject(); } }
                function cleanup() {
                    clearTimeout(timer);
                    video.removeEventListener('loadeddata', ok);
                    video.removeEventListener('canplay', ok);
                    video.removeEventListener('error', bad);
                }

                video.addEventListener('loadeddata', ok);
                video.addEventListener('canplay', ok);
                video.addEventListener('error', bad);
                video.src = ROOT + src;
                video.load();
            });
        }

        function advance() {
            clearTimeout(cutTimer);

            index = (index + 1) % clips.length;
            var nextPlayer = players[(current + 1) % players.length];

            load(nextPlayer, clips[index]).then(function () {
                failures = 0;
                nextPlayer.currentTime = cfg.startAt || 0;
                var p = nextPlayer.play();
                if (p && p.catch) p.catch(function () { /* blocked — poster stays */ });

                players.forEach(function (v) { v.classList.toggle('is-active', v === nextPlayer); });
                stage.parentNode.classList.add('reel-playing');

                var old = players[current];
                current = (current + 1) % players.length;
                setTimeout(function () { try { old.pause(); } catch (e) {} }, 1000);

                nextPlayer.onended = advance;
                if (cfg.maxClipSeconds) {
                    cutTimer = setTimeout(advance, cfg.maxClipSeconds * 1000);
                }
            }).catch(function () {
                // A missing clip shouldn't stall the reel — skip it.
                // If every clip fails, stop and keep the gradient fallback.
                failures++;
                if (failures < clips.length) advance();
                else stage.parentNode.classList.remove('reel-playing');
            });
        }

        // Don't burn battery on a hidden tab
        document.addEventListener('visibilitychange', function () {
            var v = players[current];
            if (!v) return;
            if (document.hidden) { try { v.pause(); } catch (e) {} }
            else { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        });

        advance();
    })();

    // ── 2. The sweeping role word ─────────────────────────────────────

    (function roleSweep() {
        var box  = hero.querySelector('.reel-role-word');
        var text = hero.querySelector('.reel-role-text');
        if (!box || !text || cfg.words.length < 2) return;
        if (reduceMotion) { text.textContent = cfg.words[0]; return; }

        var halfMs = parseFloat(getComputedStyle(box).getPropertyValue('transition-duration')) * 1000 || 380;
        var sweepMs = halfMs * 2;

        var i = 0;
        var widths = [];
        var swapping = false;

        // Measures the REAL element rather than a copy, so the number is
        // exactly what will render — same font, weight and letter-spacing.
        function measure() {
            var prevText  = text.textContent;
            var prevWidth = box.style.width;
            var prevTrans = box.style.transition;

            box.style.transition = 'none';
            box.style.width = 'auto';

            widths = cfg.words.map(function (w) {
                text.textContent = w;
                // +2px so the last letter never sits on the clipped edge
                return Math.ceil(text.getBoundingClientRect().width) + 2;
            });

            text.textContent = prevText;
            box.style.width = prevWidth;
            void box.offsetWidth;
            box.style.transition = prevTrans;
        }

        function applyWidth() { box.style.width = widths[i] + 'px'; }

        // A swap is mid-flight, so re-measuring now would fight it.
        // Queue it and run as soon as the swap finishes.
        var needsRemeasure = false;
        function remeasure() {
            if (swapping) { needsRemeasure = true; return; }
            measure();
            applyWidth();
        }

        text.textContent = cfg.words[0];
        measure();
        applyWidth();

        // The webfont loads after this script runs, so the first measure
        // uses the fallback font and every word comes out the wrong width.
        // Measure again once the real font is in.
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(remeasure);
        }

        // The role text is sized in vw, so its width changes with the
        // viewport too.
        var resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(remeasure, 150);
        });

        function cycle() {
            var next = (i + 1) % cfg.words.length;
            swapping = true;
            box.classList.remove('is-sweeping');
            void box.offsetWidth;
            box.classList.add('is-sweeping');
            text.classList.add('is-out');
            box.style.width = widths[next] + 'px';
            setTimeout(function () {
                text.classList.add('is-resetting');
                text.textContent = cfg.words[next];
                text.classList.remove('is-out');
                text.classList.add('is-in');
                void text.offsetWidth;
                text.classList.remove('is-resetting');
                text.classList.remove('is-in');
                i = next;
            }, halfMs);
            setTimeout(function () {
                box.classList.remove('is-sweeping');
                swapping = false;
                if (needsRemeasure) { needsRemeasure = false; measure(); applyWidth(); }
                setTimeout(cycle, cfg.holdMs);
            }, sweepMs);
        }
        setTimeout(cycle, cfg.holdMs);
    })();
})();
