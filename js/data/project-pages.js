// ════════════════════════════════════════════════════════════════════════
// js/data/project-pages.js
// Content for every project / experience DETAIL page.
// The pages themselves (pages-projects/*.html) are ~20-line shells.
//
// EVERY SECTION IS OPTIONAL. Leave a key out and that section isn't
// rendered — no empty heading, no gap. A small project can be 15 lines.
//
// Lists and paragraphs may contain HTML, so these all work:
//     <span class="highlight">blue</span>
//     <span class="highlight-orange">orange</span>
//     <span class="highlight-purple">purple</span>
//     <a href="…" class="highlight-link" target="_blank">a link</a>
//
// Media objects, usable anywhere media is allowed:
//     { type: 'image',   src: 'images/…', alt: '…' }
//     { type: 'video',   src: 'videos/…' }                   loops silently
//     { type: 'video',   src: 'videos/…', controls: true }   loops + controls
//     { type: 'video',   src: 'videos/…', controls: true, autoplay: false }
//     { type: 'youtube', id: 'dQw4w9WgXcQ' }
//
// Paths are written from the SITE ROOT ("images/…" not "../images/…").
// The renderer adds the ../ automatically.
// ════════════════════════════════════════════════════════════════════════

const PROJECT_PAGES = {

    'underwater-shader': {
        title:    'Underwater Shader',
        subtitle: 'University of Southern California | October 2025 - December 2025',

        // ── HERO ─────────────────────────────────────────────────────
        name:       'Underwater Shader',            // big title on the reel (defaults to title)
        tagline:    'Caustics. <b>Real Time</b>. God Rays.',  // ~3 words, <b> the one to stress
        reel:       'videos/Underwater Shader/Final Scene 3.mp4', // or { src, poster }

        // No Store

        // ── OVERVIEW (key art · text · screenshots) ──────────────────
        keyArt: 'images/projects/Underwater Shader/Side View.png',     // not zoomable

        overview: [
            'This project aims to render an <span class="highlight-orange">underwater scene</span> featuring both <span class="highlight-purple">water caustics and "god rays"</span> which are the beams of light coming from the water\'s surface. This project implemented god rays with <span class="highlight">ray marching</span> as a shader effect and caustics with 3-dimensional <span class="highlight">Worley noise</span>.',
            'Dive deep and view an in engine rendered result of two realistic underwater light effects that can run in real time!'
        ],
        role: {
            title: 'Technical Artist',
            text:  'I worked as <span class="highlight-orange">Technical Aritst</span> focusing on developing the algorithm design and combining finished rendered results in engine to create a singular working production scene.'
        },
        screenshots: [
            { src: 'images/projects/Underwater Shader/Godrays 2.png', alt: 'God rays side view' },
            { src: 'images/projects/Underwater Shader/Caustics Decal.png', alt: 'Caustics side view' }
        ],

        // ── FACTS STRIP ──────────────────────────────────────────────
        facts: {
            timeline:   'Oct – Dec 2025 · 3 months',
            team:       '4 developers',
            milestones: 'Research → Algorithm → Polish'
        },
        builtWith: [
            { name: 'Unity', icon: 'images/tools/Unity.svg' },
            { name: 'Git', icon: 'images/tools/Git.svg'},
            { name: 'HLSL', icon: 'images/tools/OpenGL.svg'}
        ],


        // No trailer → eight images in the gallery
        gallery: {
            images: [
                { src: 'images/projects/Underwater Shader/Side View.png',       alt: 'Complete Sideshot' },
                { src: 'images/projects/Underwater Shader/Caustics Decal.png',  alt: 'Caustics Decal' },
                { src: 'images/projects/Underwater Shader/Godrays 2.png',       alt: 'God Rays' },
                { src: 'images/projects/Underwater Shader - Cover.png',         alt: 'Polished Shot' },
                { src: 'images/projects/Underwater Shader/3D Worley.png',       alt: '3D Worley' },
                { src: 'images/projects/Underwater Shader/Godrays Theory.png',  alt: 'God Rays Algorithm' },
                { src: 'images/projects/Underwater Shader/Caustics Theory.png', alt: 'Caustics Algorithm' },
                { src: "images/projects/Underwater Shader/Beer's Law.jpg",      alt: "Beer's Law" }
            ]
        },

        // ── MY CONTRIBUTIONS (2–4) ───────────────────────────────────
        contributions: [
            {   title: 'Worley Noise', 
                text: 'Developed a custom 3D Worley Noise generation algorithm where each frame in the animation will take 1 slice of the generated noise volume.', 
                media: { type: 'video', src: 'videos/Underwater Shader/Worley 3D Early.mp4' } 
            },
            {   title: 'Volumetric Rendering', 
                text: 'Implemented a ray marching algorithm through an HLSL shader that can be customized based on camera distance, number of steps, and length of each step.', 
                media: { type: 'video', src: 'videos/Underwater Shader/God Rays.mp4' } 
            },
            {   title: 'Real Time Animation', 
                text: 'Created a real-time rendering of both alogrithms simultaneously in engine and tuning the parameters to create a fully rendered underwater scene.', 
                media: 'images/projects/Underwater Shader - Cover.png'
            }
        ],

        // ── DEEP DIVES — any number, any order, formats can repeat ───
        deepDives: [
            { format: 'list', eyebrow: 'Algorithm Deep Dive', title: 'Caustics Generation',
              quote: 'Smooth animation of real-time caustics', 
              text: 'From research and existing methods, <span class="highlight-purple">Worley noise</span> came up as the most used method for generating caustics.',
              points: [
                'Planned the caustics rendering algorithm from noise generation to scene render',
                'Map each slice of the generated noise into a plane for each frame of the animation',
                'Add decal mapping to render the caustics on top of objects on the scene'],
              media: [
                'images/projects/Underwater Shader/Caustics Theory.png',
                'videos/Underwater Shader/Water Caustics Mid.mp4',
                'images/projects/Underwater Shader/Caustics Decal.png'],
              autoplay: 10, flip: false },

            { format: 'systems', title: 'God Rays Creation', lead: 'Ray Marching Algorithm',
              systems: [
                { title: 'Double Ray March', 
                    text: 'The water is treated as a <span class="highlight-purple">single homogenous volume</span> and for each step inside the volume, sample a water density (that was assumed to be uniform). At each step of the primary ray march, a <span class="highlight">secondary ray march</span> towards the light source is performed sampling a 3D Simplex noise.',
                    media: 'images/projects/Underwater Shader/Godrays Theory.png' },
                { title: "Beer's Law", text: 'Main theory was based on volumetric rendering using the accumulated light density. Beer\'s Law</a> is then used to calculate <span class="highlight-purple">final light contribution</span> at each point in the volume. The accumulated water density was then also applied through Beer\'s Law to determine the <span class="highlight-purple">alpha</span> value of each pixel.',
                    media: "images/projects/Underwater Shader/Beer's Law.jpg" },
                { title: 'HLSL Shader', text: 'Utilizing the ray march algorithm, <span class="highlight-purple">shadow</span> value is computed using accumulated light density from the secondary ray march. The accumulated final light values, taken from each step of the primary raymarch, is then used to generate the <span class="highlight-purple">color</span> of each pixel by <span class="highlight">interpolating</span> between shadow color and god ray light color. Both interpolated color and alpha values are then passed to the fragment shader.'
                    , media: 'videos/Underwater Shader/God Rays.mp4' },
            ] },

            { format: 'challenge', title: 'Plan VS Result',
              leftTitle: 'Proposed Project', rightTitle: 'Final Result',
              pairs: [
                { plan: { title: 'Water Caustics', text: 'A rendered scene comprising of water caustics in an underwater scene' }, 
                result: { title: 'Real-time Caustics', text: 'An in engine real-time rendered representation of water caustics that maps to a decal material' }},
                { plan: { title: 'God Rays', text: 'A visually distinct represantation of underwater god rays coming from the water surface' }, 
                result: { title: 'Real-time God Rays', text: 'An in engine real-time rendered and animated god ray encompassing an underwater scene' }},
                { plan: { title: 'Decorated Underwater Scene', text: 'A fully built underwater scene to represent the possibility of a final rendered view' }, 
                result: { title: 'Models and Scene Decorations', text: 'Extra underwater models that is also rendered with both algorithms running in real-time' }}
            ],
              takeaway: { label: 'Key Takeaway', text: 'Fine-tuning of algorithm parameters are crucial to further polish real-time animation!' } }
        ]
    },

    // ═════════════════════════════════════════════════════════════════
    // ELEMENTARY — one project, three role write-ups.
    //
    // 'elementary' is the SHARED base. It is never opened directly;
    // there is no pages-projects/elementary.html. The three variants
    // below inherit from it with `extends` and override what differs.
    //
    // The merge is shallow: a key the variant sets replaces the base's
    // outright. `role`, `contributions` and `deepDives` belong to each
    // write-up; everything visual (reel, art, gallery) is shared.
    // ═════════════════════════════════════════════════════════════════
    'elementary': {
        title:    'Elementary',
        subtitle: 'University of Southern California | January 2026 - June 2026',

        // ── Hero ─────────────────────────────────────────────────────
        // name:       the big title on the reel (defaults to `title`)
        // titleImage: a logo to show instead — if the file is missing,
        //             the name is shown as text, so this is safe to leave
        // tagline:    about three words; wrap the one to stress in <b></b>
        // reel:       full-width video behind the title
        name:       'Elementary',
        titleImage: 'images/projects/Elementary/Title.png',
        tagline:    'Explore. <b>Harness</b>. Survive.',
        reel:       'videos/Elementary/Reel.mp4',

        // Only list the stores the game is actually on — each becomes a
        // button on the reel AND a link in the overview.
        //   store: 'itch' | 'steam' | 'epic' | 'playstation' | 'nintendo' | 'xbox'
        stores: [
            { store: 'itch', href: 'https://dankacles.itch.io/elementary' }
        ],

        // ── Facts strip (between the overview and the gallery) ───────
        // Role comes from each write-up's role.title. Leave a line out
        // and its card isn't drawn. Values may contain HTML.
        facts: {
            timeline:   'Jan – Jun 2026 · 6 months',
            team:       '[N] developers',
            milestones: '[e.g. Vertical Slice → Released on itch.io]'
            // milestonesLabel: 'Recognition'   ← rename the card if it's an award
        },

        // Icons are optional — a tool with no icon shows its name only.
        builtWith: [
            { name: 'Unity', icon: 'images/tools/Unity.svg' },
            { name: 'Git',   icon: 'images/tools/Git.svg' }
        ],

        // ── Overview (three columns) ─────────────────────────────────
        // keyArt:      left column; its top rises into the reel. Not zoomable.
        // overview:    middle column, one string per paragraph (two is ideal)
        // screenshots: right column, stacked. Click to view large.
        keyArt: 'images/projects/Elementary - Cover.png',

        overview: [
            `An ancient power slumbers deep within the mythical Labyrinth. Harness the four elements
             (<span class="highlight-orange">Fire, Water, Earth, and Air</span>) from "words of power"
             hidden around the dungeon, and manipulate the environment to explore the depths of this cryptic tomb.`,
            `[Second paragraph — the hook for a recruiter: team size, what shipped, one standout
             result. e.g. Built by a <span class="highlight">[N]-person student team</span> over six months
             and released on itch.io.]`
        ],

        // Only the first two are shown — the rest belong in the gallery
        screenshots: [
            { src: 'images/projects/Elementary/Screenshot 1.png', alt: 'Elementary — [caption]' },
            { src: 'images/projects/Elementary/Screenshot 2.png', alt: 'Elementary — [caption]' }
        ],

        // ── Gallery (the coloured band under the overview) ───────────
        // trailer + 4 images, or no trailer and 8 images.
        // youtube: the ID from the video link — youtube.com/watch?v=THIS_PART
        // thumb:   optional; leave it out to use YouTube's own thumbnail
        gallery: {
            trailer: { youtube: 'YOUTUBE_ID', thumb: 'images/projects/Elementary/Trailer Thumb.png' },
            images: [
                { src: 'images/projects/Elementary/Gallery 1.png', alt: 'Elementary — [caption]' },
                { src: 'images/projects/Elementary/Gallery 2.png', alt: 'Elementary — [caption]' },
                { src: 'images/projects/Elementary/Gallery 3.png', alt: 'Elementary — [caption]' },
                { src: 'images/projects/Elementary/Gallery 4.png', alt: 'Elementary — [caption]' }
            ]
        },

        slides: [
            { type: 'image', src: 'images/projects/Elementary - Cover.png', alt: 'Elementary' }
            // Add gameplay shots and clips here — they are shared by all
            // three write-ups:
            // { type: 'video', src: 'videos/Elementary/gameplay.mp4' },
            // { type: 'image', src: 'images/projects/Elementary/Dungeon.png', alt: 'Dungeon' }
        ],

        description: `
            An ancient power slumbers deep within the mythical Labyrinth. Harness the four elements
            (<span class="highlight-orange">Fire, Water, Earth, and Air</span>) from "words of power"
            hidden around the dungeon. Control your limited magical resources and manipulate the
            environment to explore the depths of this cryptic tomb.
            Will the answers you seek lead to <span class="highlight-purple">triumph, or despair?</span>
        `
    },

    // ── Production write-up ──────────────────────────────────────────
    'elementary-producer': {
        extends: 'elementary',
        title: 'Elementary — Production',

        // The quote in the overview, and the Role card. One sentence on
        // what YOU did.
        role: {
            title: 'Producer',
            text:  '[One sentence on what you did — e.g. Ran a [N]-person team from pitch to itch.io launch, owning the schedule, scope and every milestone build.]'
        },

        contributions: [
            { title: 'Scope & Schedule', media: 'images/projects/Elementary/Screenshot 1.png',
              text: '[One sentence — e.g. Broke the six-month plan into two-week sprints and kept every milestone on time.]' },
            { title: 'Team Leadership',  media: 'images/projects/Elementary/Gallery 1.png',
              text: '[One sentence — e.g. Ran stand-ups and playtests for a [N]-person team across four disciplines.]' },
            { title: 'Build & Release',  media: 'images/projects/Elementary/Gallery 2.png',
              text: '[One sentence — e.g. Owned the build pipeline and shipped the itch.io release.]' },
            { title: 'Playtesting',      media: 'images/projects/Elementary/Gallery 3.png',
              text: '[One sentence — e.g. Organised [N] playtest rounds and turned feedback into prioritised tasks.]' }
        ],
        // ── Deep dives — one per contribution, in any of seven formats
        // These seven are TEMPLATES showing every format with placeholder
        // text. Keep the ones you want, delete the rest, fill them in.
        deepDives: [

            // 1 · LIST — text + bullets left, media gallery right
            //     (more than one media item → thumbnails to switch)
            {
                format:  'list',
                eyebrow: 'Scope & Schedule',
                title:   '[Section title]',
                quote:   '[Optional one-line quote — the headline of this section.]',
                text:    '[A short paragraph on the problem and what you did about it.]',
                points:  [
                    '[Point one — a concrete action or result]',
                    '[Point two]',
                    '[Point three]'
                ],
                media:   [
                    { src: 'images/projects/Elementary/Screenshot 1.png', alt: '[caption]' },
                    'videos/Elementary/Reel.mp4',
                    { src: 'images/projects/Elementary/Gallery 1.png', alt: '[caption]' }
                ]
                // autoplay: 10   ← seconds per item (default 10); false = off
                // flip: true     ← media on the left instead
            },

            // 2 · PROOF OF CONCEPT — title, key sentence, paragraph,
            //     then 3–4 captioned images
            {
                format: 'proof',
                title:  '[Prototype title]',
                lead:   '[The one sentence that sums it up.]',
                text:   '[A paragraph of context — what you built, why, and what it proved.]',
                images: [
                    { src: 'images/projects/Elementary/Gallery 1.png', title: '[Early ideation]' },
                    { src: 'images/projects/Elementary/Gallery 2.png', title: '[First playable]' },
                    { src: 'images/projects/Elementary/Gallery 3.png', title: '[Final look]' }
                ]
            },

            // 3 · SHOWCASE — few words, big images, three to a row (add as
            //     many as you like), each with a subtitle and a paragraph
            {
                format: 'showcase',
                title:  '[Showcase title]',
                lead:   '[One key sentence.]',
                items:  [
                    { src: 'images/projects/Elementary/Screenshot 2.png', title: '[Subtitle]', text: '[One or two sentences.]' },
                    { src: 'images/projects/Elementary/Gallery 3.png',    title: '[Subtitle]', text: '[One or two sentences.]' },
                    { src: 'images/projects/Elementary/Gallery 4.png',    title: '[Subtitle]', text: '[One or two sentences.]' },
                    { src: 'images/projects/Elementary/Screenshot 1.png', title: '[Subtitle]', text: '[One or two sentences.]' },
                    { src: 'images/projects/Elementary/Gallery 1.png',    title: '[Subtitle]', text: '[One or two sentences.]' },
                    { src: 'images/projects/Elementary/Gallery 2.png',    title: '[Subtitle]', text: '[One or two sentences.]' }
                ]
            },

            // 4 · CHALLENGE vs SOLUTION — plan on the left, what was done
            //     on the right, one to one (as many pairs as you need),
            //     then a takeaway
            {
                format:     'challenge',
                eyebrow:    '[Production challenge]',
                title:      '[What we planned vs. what we delivered]',
                leftTitle:  'What We Planned',
                rightTitle: 'What We Delivered',
                pairs: [
                    { plan:   { title: '[Planned feature]', text: '[What it was meant to be.]' },
                      result: { title: '[What shipped]',    text: '[How you solved it instead.]' } },
                    { plan:   { title: '[Planned feature]', text: '[What it was meant to be.]' },
                      result: { title: '[What shipped]',    text: '[How you solved it instead.]' } },
                    { plan:   { title: '[Planned feature]', text: '[What it was meant to be.]' },
                      result: { title: '[What shipped]',    text: '[How you solved it instead.]' } },
                    { plan:   { title: '[Planned feature]', text: '[What it was meant to be.]' },
                      result: { title: '[What shipped]',    text: '[How you solved it instead.]' } }
                ],
                takeaway: { label: 'Key Takeaway', text: '[The lesson in one sentence.]' }
            },

            // 5 · SYSTEMS — a list; pointing at one swaps the media
            {
                format:  'systems',
                eyebrow: '[New this build]',
                title:   '[Systems]',
                lead:    '[One line — pick one to take a closer look.]',
                systems: [
                    { title: '[System one]',   text: '[What it does, one sentence.]', media: 'images/projects/Elementary/Screenshot 1.png' },
                    { title: '[System two]',   text: '[What it does, one sentence.]', media: 'images/projects/Elementary/Gallery 1.png' },
                    { title: '[System three]', text: '[What it does, one sentence.]', media: 'images/projects/Elementary/Gallery 2.png' },
                    { title: '[System four]',  text: '[What it does, one sentence.]', media: 'images/projects/Elementary/Gallery 4.png' }
                ]
            },

            // 6 · TIMELINE — steps down the left, images down the right
            {
                format:  'timeline',
                eyebrow: '[The process]',
                title:   '[Timeline title]',
                text:    '[A paragraph setting up the journey.]',
                steps: [
                    { label: 'Step 1 · [Phase]', title: '[Milestone]', text: '[Short description.]' },
                    { label: 'Step 2 · [Phase]', title: '[Milestone]', text: '[Short description.]' },
                    { label: 'Step 3 · [Phase]', title: '[Milestone]', text: '“[A quote, shown in italics]”', quote: true },
                    { label: 'Step 4 · [Phase]', title: '[Milestone]', text: '[Short description.]' }
                ],
                images: [
                    { src: 'images/projects/Elementary/Screenshot 2.png', caption: '[Caption for this image.]' },
                    { src: 'images/projects/Elementary/Gallery 2.png',    caption: '[Caption for this image.]' }
                ],
                aside: { label: '[Side note]', text: '[Optional box under the images.]',
                         quote: '“[An optional quote.]”', note: '[A small footnote.]' },

                // Key findings under the timeline — 1, 2 or 3
                findings: [
                    { label: '[Alpha finding]', text: '[What playtesting showed.]' },
                    { label: '[Change]',        text: '[What you changed because of it.]' },
                    { label: '[Beta result]',   value: '50% → 100%', text: '[What the numbers said after.]' }
                ]
            },

            // 7 · FLOW — a horizontal timeline: boxes left to right with an
            //     arrow from each to the next (any number of steps)
            {
                format: 'flow',
                title:  '[Flow title]',
                lead:   '[Optional key sentence.]',
                steps: [
                    { label: 'Step 0', title: '[Stage]', text: '[One or two sentences.]' },
                    { label: 'Step 1', title: '[Stage]', text: '[One or two sentences.]' },
                    { label: 'Step 2', title: '[Stage]', text: '[One or two sentences.]' },
                    { label: 'Step 3', title: '[Stage]', text: '[One or two sentences.]' },
                    { label: 'Step 4', title: '[Stage]', text: '[One or two sentences.]' }
                ]
            }
        ],

        // `info` (the old Project Details boxes) is no longer used — goals
        // and constraints go in `overview`. The placeholder `process` and
        // `takeaways` were removed with the bottom-section rework.
    },

    // ── Design write-up ──────────────────────────────────────────────
    'elementary-designer': {
        extends: 'elementary',
        title: 'Elementary — Game Design',

        // The quote in the overview, and the Role card. One sentence on
        // what YOU did.
        role: {
            title: 'Game Designer',
            text:  '[One sentence — e.g. Designed the four-element spell system and the dungeon puzzles built around it.]'
        },

        contributions: [
            { title: 'Spell System',  media: 'images/projects/Elementary/Screenshot 1.png',
              text: '[One sentence on the four-element spell system.]' },
            { title: 'Puzzle Design', media: 'images/projects/Elementary/Gallery 1.png',
              text: '[One sentence on the dungeon puzzles.]' },
            { title: 'Balancing',     media: 'images/projects/Elementary/Gallery 2.png',
              text: '[One sentence on resource balance.]' }
        ]

        // `info` (the old Project Details boxes) is no longer used — goals
        // and constraints go in `overview`. The placeholder `process` and
        // `takeaways` were removed with the bottom-section rework.
    },

    // ── Audio write-up ───────────────────────────────────────────────
    'elementary-audio': {
        extends: 'elementary',
        title: 'Elementary — Game Audio',

        // The quote in the overview, and the Role card. One sentence on
        // what YOU did.
        role: {
            title: 'Audio Designer',
            text:  '[One sentence — e.g. Created and implemented every sound in Wwise, from elemental spells to the adaptive dungeon score.]'
        },

        builtWith: [
            { name: 'Unity', icon: 'images/tools/Unity.svg' },
            { name: 'Wwise' }
        ],

        contributions: [
            { title: 'Sound Design',   media: 'images/projects/Elementary/Screenshot 1.png',
              text: '[One sentence on the elemental spell sounds.]' },
            { title: 'Implementation', media: 'images/projects/Elementary/Gallery 1.png',
              text: '[One sentence on the Wwise integration and adaptive score.]' }
        ]

        // `info` (the old Project Details boxes) is no longer used — goals
        // and constraints go in `overview`. The placeholder `process` and
        // `takeaways` were removed with the bottom-section rework.
    },


    // ═════════════════════════════════════════════════════════════════
    // TEMPLATE — every key the detail page understands, with notes.
    // Copy this entry, rename it, and delete what you don't need: every
    // section is optional and simply isn't drawn when its key is missing.
    // ═════════════════════════════════════════════════════════════════
    'template': {
        title:    '[Project Name]',              // browser tab
        subtitle: '[School / Studio] | [Dates]', // used for Timeline if facts.timeline is empty

        // ── HERO ─────────────────────────────────────────────────────
        name:       '[Project Name]',            // big title on the reel (defaults to title)
        titleImage: 'images/projects/[Project]/Title.png',   // optional logo; text if missing
        tagline:    'Word. <b>Word</b>. Word.',  // ~3 words, <b> the one to stress
        reel:       'videos/[Project]/Reel.mp4', // or { src, poster }

        // Each becomes a button on the reel and a link in the overview.
        // store: 'itch' | 'steam' | 'epic' | 'playstation' | 'nintendo' | 'xbox'
        // Icons: images/stores/<store>.svg (or .png); add icon: '…' to override.
        stores: [
            { store: 'itch',  href: 'https://[you].itch.io/[game]' },
            { store: 'steam', href: 'https://store.steampowered.com/app/[id]' }
        ],

        // ── OVERVIEW (key art · text · screenshots) ──────────────────
        keyArt: 'images/projects/[Project]/Key Art.png',     // not zoomable
        overview: [
            '[Paragraph one — what the game is.]',
            '[Paragraph two — goals, constraints, the result.]'
        ],
        role: {
            title: '[Producer]',                 // label: "My Role · Producer"
            text:  '[One sentence on what you did.]'
        },
        screenshots: [                           // first two are shown
            { src: 'images/projects/[Project]/Shot 1.png', alt: '[caption]' },
            { src: 'images/projects/[Project]/Shot 2.png', alt: '[caption]' }
        ],

        // ── FACTS STRIP ──────────────────────────────────────────────
        facts: {
            timeline:   '[Jan – Jun 2026 · 6 months]',
            team:       '[N developers]',
            milestones: '[Vertical Slice → Release]'
            // milestonesLabel: 'Recognition'
        },
        builtWith: [
            { name: 'Unity', icon: 'images/tools/Unity.svg' },
            { name: 'Jira' }                     // no icon → name only
        ],

        // ── GALLERY ──────────────────────────────────────────────────
        // trailer + 4 images, or leave out trailer for 8 images.
        gallery: {
            trailer: { youtube: '[VIDEO_ID]' /*, thumb: 'images/…png' */ },
            images: [
                'images/projects/[Project]/Gallery 1.png',
                'images/projects/[Project]/Gallery 2.png',
                'images/projects/[Project]/Gallery 3.png',
                'images/projects/[Project]/Gallery 4.png'
            ]
        },

        // ── MY CONTRIBUTIONS (2–4) ───────────────────────────────────
        contributions: [
            { title: '[Area]', text: '[One sentence.]', media: 'images/…/clip.gif' },
            { title: '[Area]', text: '[One sentence.]', media: { type: 'video', src: 'videos/…/clip.mp4' } }
        ],

        // ── DEEP DIVES — any number, any order, formats can repeat ───
        // Every format takes: eyebrow (small label), title, lead (one key
        // sentence). Media: a path ('….png', '.gif', '.mp4') or
        // { src, alt, title, zoom: false }.
        deepDives: [
            // 1 · list — text + bullets left, media right (auto-advances)
            { format: 'list', eyebrow: '[Area]', title: '[Title]',
              quote: '[Optional headline quote]', text: '[Paragraph]',
              points: ['[Point]', '[Point]'],
              media: ['images/…/a.png', 'videos/…/b.mp4'],
              autoplay: 10 /* seconds; false = off */, flip: false },

            // 2 · proof — paragraph, then 3–4 captioned images
            { format: 'proof', title: '[Title]', lead: '[Key sentence]', text: '[Paragraph]',
              images: [{ src: 'images/…/1.png', title: '[Caption]' }] },

            // 3 · showcase — big images, 3 per row, as many as you like
            { format: 'showcase', title: '[Title]', lead: '[Key sentence]',
              items: [{ src: 'images/…/1.png', title: '[Subtitle]', text: '[1–2 sentences]' }] },

            // 4 · challenge — plan vs result, one to one, + takeaway
            { format: 'challenge', title: '[Title]',
              leftTitle: 'What We Planned', rightTitle: 'What We Delivered',
              pairs: [{ plan: { title: '[…]', text: '[…]' }, result: { title: '[…]', text: '[…]' } }],
              takeaway: { label: 'Key Takeaway', text: '[One sentence]' } },

            // 5 · systems — hover a system to swap the media
            { format: 'systems', title: '[Title]', lead: '[One line]',
              systems: [{ title: '[System]', text: '[One sentence]', media: 'images/…/1.png' }] },

            // 6 · timeline — steps left, images right, findings below
            { format: 'timeline', title: '[Title]', text: '[Intro paragraph]',
              steps: [{ label: 'Step 1 · [Phase]', title: '[Milestone]', text: '[…]', quote: false }],
              images: [{ src: 'images/…/1.png', caption: '[Caption]' }],
              aside: { label: '[Side note]', text: '[…]', quote: '[…]', note: '[…]' },
              findings: [{ label: '[Result]', value: '50% → 100%', text: '[…]' }] },

            // 7 · flow — horizontal steps joined by arrows
            { format: 'flow', title: '[Title]', lead: '[Key sentence]',
              steps: [{ label: 'Step 0', title: '[Stage]', text: '[1–2 sentences]' }] }
        ]

        // Rename any heading with labels: { overview: '…', contributions: '…',
        //   factTimeline, factTeam, factMilestones, builtWith, myRole, availableOn }
    }
};
