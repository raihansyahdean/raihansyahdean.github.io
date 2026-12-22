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
        // titleImage: a logo to show instead — if the file is missing,
        //             the name is shown as text, so this is safe to leave
        name:       'Elementary',
        tagline:    'Harness elements and <b>discover</b>',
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
            team:       '3 developers',
            milestones: 'Ideation → Vertical Slice → Alpha → Beta → Release'
            // milestonesLabel: 'Recognition'   ← rename the card if it's an award
        },

        // Icons are optional — a tool with no icon shows its name only.
        builtWith: [
            { name: 'Unity', icon: 'images/tools/Unity.svg' },
            { name: 'Perforce',   icon: 'images/tools/Perforce.png' },
            { name: 'Maya',   icon: 'images/tools/maya.svg' },
            { name: 'Wwise',   icon: 'images/tools/wwise.png' }
        ],

        // ── Overview (three columns) ─────────────────────────────────
        // keyArt:      left column; its top rises into the reel. Not zoomable.
        // overview:    middle column, one string per paragraph (two is ideal)
        // screenshots: right column, stacked. Click to view large.
        keyArt: 'images/projects/Elementary/Mage and Charges.png',

        overview: [
            `<span class="highlight-orange">Elementary</span> is a <span class="highlight-purple">discovery</span> centric 
            puzzle game built around environment manipulation using elemental magic. 
            Exploring, combining elemental interactions, and accumulating knowledge through multiple attempts 
            are the main affordances for the player.`,
             
            `An ancient power slumbers deep within the mythical Labyrinth. 
            Harness the four elements: Fire, Water, Earth, and Air, from <span class="highlight-orange">words of power</span> 
            hidden around the dungeon to explore the depths of this cryptic tomb. 
            Will the answers you seek lead to triumph, or despair?`
        ],

        // Only the first two are shown — the rest belong in the gallery
        screenshots: [
            { src: 'images/projects/Elementary/Entrance Hallway.png', alt: 'Entrance Hallway' },
            { src: 'images/projects/Elementary/Infinite Air.png', alt: 'Infinite Air' }
        ],

        // ── Gallery (the coloured band under the overview) ───────────
        // trailer + 4 images, or no trailer and 8 images.
        // youtube: the ID from the video link — youtube.com/watch?v=THIS_PART
        // thumb:   optional; leave it out to use YouTube's own thumbnail
        gallery: {
            trailer: { youtube: '-FsXnNm7X7k'},
            images: [
                { src: 'images/projects/Elementary/Infinite Earth.png', alt: 'Infinite Earth' },
                { src: 'images/projects/Elementary/Grand Staircase.png', alt: 'Grand Staircase' },
                { src: 'images/projects/Elementary/Codex.png', alt: 'Codex Entry' },
                { src: 'images/projects/Elementary/Grand Room.png', alt: 'Grand Room' }
            ]
        },
    },

    // ── Production write-up ──────────────────────────────────────────
    'elementary-producer': {
        extends: 'elementary',
        // title: 'Elementary — Production',

        // The quote in the overview, and the Role card. One sentence on
        // what YOU did.
        role: {
            title: 'Producer & Creative Director',
            text:  'Worked as a producer and creative director of a 3-person development team from ideation to launch, owning the schedule, scope and every milestone build. Managed collaboration with 2 usability members, 2 sound designers, and 3 composers throughout production.'
        },

        contributions: [
            { title: 'Full Production Cycle', media: 'images/projects/Elementary/Pedestal Room.png',
              text: 'Produced an entire game starting from ideation phase, pre-production, production, and post production process and released an hour-long game' },
            { title: 'Agile Development',  media: 'images/projects/Elementary/Infinite Water.png',
              text: 'Managed burn-down charts, prioritized tasks, and ran stand-ups using the scrum framework for each sprint throughout production' },
            { title: 'Scope Management',  media: 'images/projects/Elementary/Grand Door.png',
              text: 'Using concentric development and playtesting insights to prioritize important features and reduce unnecessary level of complexity'},
            { title: 'Project Milestones',      media: 'images/projects/Elementary/Infinite Fire.png',
              text: 'Successfully delivered vertical slice, alpha, beta, and release candidate builds on time' }
        ],
        
        // ── Deep dives — one per contribution, in any of seven formats
        deepDives: [
            // 6 · TIMELINE — steps down the left, images down the right
            {
                format:  'timeline',
                eyebrow: 'Full Production Cycle',
                title:   'Project Milestones',
                text:    'Delivering a game from ideation to finish under 6 months is no easy feat. Divided the 6 months or 15 weeks into 4 phases of production. Each phase is 3 weeks long with the exception of production phase having 6 weeks.',
                steps: [
                    { label: 'Phase 1 · Ideation', title: 'Project Goals', text: 'Created multiple small concepts in engine exploring vague ideas and a lot of brainstorming. Culminated in 3 weeks with a decided project goal for the team.' },
                    { label: 'Phase 2 · Pre-Production', title: 'Vertical Slice and Design Macro', text: 'With a project goal established, used concentric development to start developing the core gameplay mechanics in 3 weeks. Finished with a full list of a planned game design macro and vertical slice build.' },
                    { label: 'Phase 3 · Production Start', title: 'Alpha', text: 'The bulk of the project development in 4 weeks using sprints and agile development. Mainly tracked tasks using burndown chart and prioritized the must and should features to be developed first. Delivered a sequence complete Alpha build at the end with several stub content in place.'},
                    { label: 'Phase 4 · Production End', title: 'Beta', text: 'A quick 2 weeks finishing up all the established content and cut down any secondary content that is no longer relevant. Culminated in a content complete Beta build complete with menus, settings, and endings.' },
                    { label: 'Phase 5 · Post-Production', title: 'Release Candidate', text: 'The last 3 weeks of the full cycle focusing on polishing unfinished content and cleaning up all lose ends. Polished levels, menus, and multiple gameplay elements with assets, animations, lighting, and level decorations.' }
                ],
                images: [
                    { src: 'images/projects/Elementary/Vertical Slice - Beautiful Corner 2.png', caption: 'Vertical Slice | Beautiful Corner' },
                    { src: 'images/projects/Elementary/Entrance Hallway.png',    caption: 'Polish | Environment Look & Lighting' }
                ],
                aside: { label: 'Concentric Development', text: 'Developing the center core gameplay elements first and expanding towards the other parts helped the development in the long run.',
                         quote: '“Establish the full "asset footprint" early”', note: 'Playtesting with the core gameplay built even without finished assets makes it easier reaching beta.' },

                // Key findings under the timeline — 1, 2 or 3
                findings: [
                    { label: 'Playtest Finding', text: 'More levels does not really add much to the experience as multiple runs and retries already established the full player experience.' },
                    { label: 'Cutting Down',        text: 'Removed the previously plan "depths" level that was meant to be harder levels.' },
                    { label: 'Alpha Result',   value: '50% → 100%', text: 'All levels were built by the Alpha milestone without diminishing any gameplay affordances.' }
                ]
            },

            // 2 · PROOF OF CONCEPT — title, key sentence, paragraph,
            //     then 3–4 captioned images
            {
                format: 'proof',
                title:  'Progress of Milestones',
                lead:   'The progression of the core environment interaction system.',
                text:   'Elementary revolves around players figuring out <span class="highlight-orange">what element</span> can be used to interact with what <span class="highlight-purple">part of the environment.</span> This was a two step process designed for players to naturally understand what the object is and what interaction it has with specific elements. It was especially important that objects were designed such that <span class="highlight">ALL elements CANNOT</span> interact with it and vice versa.',
                images: [
                    { src: 'videos/Elementary/Prototype - Environment Interaction.mp4', title: 'Early ideation prototype' },
                    { src: 'videos/Elementary/Alpha - Mechanics Complete.mp4', title: 'Alpha build casting' },
                    { src: 'videos/Elementary/Polish - Casting.mp4', title: 'Final build casting' }
                ]
            },

            // 1 · LIST — text + bullets left, media gallery right
            //     (more than one media item → thumbnails to switch)
            {
                format:  'list',
                eyebrow: 'Scope Management',
                title:   'How I cut down scope',
                quote:   'Less content is sometimes more!',
                text:    'During the production time preceding Alpha, I found that creating the four harder "depths" levels was <span class="highlight-orange">not in our scope</span>. <span class="highlight">According to playtests</span>, players felt that our existing levels had already delivered the <span class="highlight-purple">full experience</span> of our intended design. Thus, I proposed and decided that we should focus on finishing the designed levels and fully flush out the content.',
                points:  [
                    'Undesigned levels needed for Alpha milestone to be sequence complete',
                    'Playtest data hint at harder levels will not add to the game experience as a whole',
                    'Without harder levels, the game experience is still heavily felt and on point',
                    '<span class="highlight-purple">Decision:</span> Cut the "depths" level to reach Alpha milestone on time'
                ],
                media:   [
                    { src: 'images/projects/Elementary/Pedestal Room.png', alt: 'Pedestal Room' },
                    'videos/Elementary/Showcase - Water.mp4',
                    { src: 'images/projects/Elementary/Grand Staircase.png', alt: 'Grand Staircase' }
                ],
                autoplay: 10, //  ← seconds per item (default 10); false = off
                flip: true  //   ← media on the left instead
            },

            // 5 · SYSTEMS — a list; pointing at one swaps the media
            {
                format:  'systems',
                eyebrow: 'Small but Impactful',
                title:   'Systems',
                lead:    'Intertwining Systems that Emphasizes Discovery',
                systems: [
                    { 
                        title: 'Interactive Environment',   
                        text: "Elementary's main system was built upon manipulating environments with elemental magic. Thus, interactions should be impacting not only the object but also surrounding enviroments.", 
                        media: 'videos/Elementary/Polish - Casting.mp4' },
                    { 
                        title: 'Affordances of Harnessing',   
                        text: 'Elemental harnessing is a secondary system core to gameplay. But instead of harnessing just one element at a time, a system was built to enable multiple elements to be extracted from one word. Another system that was build allows the player to choose to harness different elements from two different words in one passage of text giving the player more options to play around with.', 
                        media: 'images/projects/Elementary/Multi Element Text.png' },
                    { 
                        title: 'Diegetic Inventory', 
                        text: 'As a first person game, the diegetic inventory representing elemental charges was implemented instead of generic HUD UI to improve player immersion.', 
                        media: 'images/projects/Elementary/Infinite Earth.png' },
                    { 
                        title: 'Diegetic Codex Entry',  
                        text: 'Similar to the inventory, diegetic codex instead of menus was added. This also functions as a tutorial and hint system for the possible environmental interactions.', 
                        media: 'images/projects/Elementary/Codex Entry.png' 
                    }
                ]
            },

            // 4 · CHALLENGE vs SOLUTION — plan on the left, what was done
            //     on the right, one to one (as many pairs as you need),
            //     then a takeaway
            {
                format:     'challenge',
                eyebrow:    'Production challenges',
                title:      'Planned VS Delivered',
                leftTitle:  'What We Planned',
                rightTitle: 'What We Delivered',
                pairs: [
                    { plan:   { title: 'Four Elemental Magic', text: 'Planned to have four different elements that can interact with the environment in various ways.' },
                      result: { title: 'Four Elements Intertwined',    text: 'Delivered four elemental magic that can interact with the environment and one another in various ways.' } },
                    { plan:   { title: 'Eight Environment Objects', text: 'Planned to have at least eight different objects that can be interacted by the player.' },
                      result: { title: '20+ Environment Objects with Different States',    text: 'Created over 20 objects (counting different object states) that all intertwine with one another creating various challenges and puzzles.' } },
                    { plan:   { title: 'Tutorial and Ending', text: 'Planned to have a tutorial onboarding sequence for the main mechanics for the player and an ending involving all four elements.' },
                      result: { title: 'Tutorial Sequence and Two Endings!',    text: 'Delivered a tutorial that onboards the player quickly and a complete ending sequence with puzzles (grand room) that requires the four elements. Also added a hidden "good" ending that players can acquire.' } },
                    { plan:   { title: 'Four Harder "Depths" Levels', text: 'Planned to have four intro levels for a more linear level and four harder "depths" level that asks the players to have really good knowledge of the game to progress further.' },
                      result: { title: 'Only Four Intro Levels',    text: 'Decided to cut down the four harder levels to tighten the experience for the player better.' } }
                ],
                takeaway: { label: 'Key Takeaway', text: 'Adding levels does not always necessarily add to the experience!' }
            },

            // 3 · SHOWCASE — few words, big images, three to a row (add as
            //     many as you like), each with a subtitle and a paragraph
            {
                format: 'showcase',
                title:  'Fragmented Storytelling',
                lead:   'As discovery is the core gameplay, leaving environmental context clues is the core design pillar applied throughout multiple gameplay elements.',
                items:  [
                    { src: 'videos/Elementary/Showcase - Earth.mp4', title: 'Inacessible Zones', text: "Level layouts that slightly hint the player towards it's goal. These areas are hidden behind unique puzzles the player has to solve." },
                    { src: 'videos/Elementary/Showcase - Air Text.mp4',    title: 'Environmental Symbols', text: 'Using the same symbols placed on different objects which offers the player an understanding of how these objects can interact with each other.' },
                    { src: 'videos/Elementary/Showcase - Water.mp4',    title: 'Knowledge Accumulation', text: 'Puzzles built on the discovery aspect that encourages player to rewind and try different solutions. Levels are built with different ways to solve it in mind.' }
                ]
            }
        ]
    },

    // ── Design write-up ──────────────────────────────────────────────
    'elementary-designer': {
        extends: 'elementary',
        title: 'Elementary — Game Design',

        // The quote in the overview, and the Role card. One sentence on
        // what YOU did.
        role: {
            title: 'Creative Director',
            text:  'As the creative director, brought the ideas from concept to prototype and then designed the core pillars to bring the game to its full completion. Primarily in charge of audio design, level design and implementation in engine, as well as designing the inventory and codex systems.'
        },

        contributions: [
            { title: 'Environment Interaction System',  media: 'images/projects/Elementary/Multi Element Text.png',
              text: 'Designed and implemented the 3Cs of the core interaction and inventory systems.' },
            { title: 'Level and Puzzle Design', media: 'images/projects/Elementary/Environmental Design.png',
              text: 'Contributed to how the puzzles and environmental objects are placed around the level.' },
              { title: 'Fragmented Storytelling', media: 'images/projects/Elementary/Pressure Plate.png',
              text: 'Designed and created visual hints that helps player understand gameplay mechanics in any order.' },
            { title: 'Codex System',     media: 'images/projects/Elementary/Codex Entry.png',
              text: 'Contributed to designing a codex system as both a tutorial and a hint system to guide the player.' }
        ],

         // ── Deep dives — one per contribution, in any of seven formats
        deepDives: [
            // 7 · FLOW — a horizontal timeline: boxes left to right with an
            //     arrow from each to the next (any number of steps)
            {
                format: 'flow',
                title:  'Project Timeline',
                lead:   'Milestones for the project',
                steps: [
                    { label: 'Step 1', title: 'Ideation', text: 'Multiple core function ideas and small prototypes to establish project goals.' },
                    { label: 'Step 2', title: 'Pre-Production', text: 'Planning out the entire project scope and content with a design macro and vertical slice build.' },
                    { label: 'Step 3', title: 'Alpha', text: 'Used concentric development to prirotize all the levels and puzzle design are finished.' },
                    { label: 'Step 4', title: 'Beta', text: 'Used playtest data to adjust pacing, tutorialization, and adapting level designs.' },
                    { label: 'Step 5', title: 'Release Candidate', text: 'Polished features giving smooth 3Cs and much more easily understood levels.' }
                ]
            },

            // 2 · PROOF OF CONCEPT — title, key sentence, paragraph,
            //     then 3–4 captioned images
            {
                format: 'proof',
                title:  'Interaction System Evolution',
                lead:   'The progression of the core system throughout milestones.',
                text:   'Elementary revolves around players figuring out <span class="highlight-orange">what element</span> can be interacted with what <span class="highlight-purple">part of the environment.</span> This is a two step process for players to understand naturally what the object is and also understanding that it can be interacted with a specific element. It is especially important that objects are designed so that <span class="highlight">NOT ALL</span> elements should interact with every object and vice versa.',
                images: [
                    { src: 'videos/Elementary/Prototype - Environment Interaction.mp4', title: 'Early ideation prototype' },
                    { src: 'videos/Elementary/Alpha - Mechanics Complete.mp4', title: 'Alpha build casting' },
                    { src: 'videos/Elementary/Polish - Casting.mp4', title: 'Final build casting' }
                ]
            },

            // 5 · SYSTEMS — a list; pointing at one swaps the media
            {
                format:  'systems',
                eyebrow: 'Small but Impactful',
                title:   'Systems',
                lead:    'Intertwining Systems that Emphasizes Discovery',
                systems: [
                    { 
                        title: 'Interactive Environment',   
                        text: "Elementary's main system was built upon manipulating environments with elemental magic. Thus, interactions should be impacting not only the object but also surrounding enviroments.", 
                        media: 'videos/Elementary/Polish - Casting.mp4' },
                    { 
                        title: 'Affordances of Harnessing',   
                        text: 'Elemental harnessing is a secondary system core to gameplay. But instead of harnessing just one element at a time, a system was built to enable multiple elements to be extracted from one word. Another system that was build allows the player to choose to harness different elements from two different words in one passage of text giving the player more options to play around with.', 
                        media: 'images/projects/Elementary/Multi Element Text.png' },
                    { 
                        title: 'Diegetic Inventory', 
                        text: 'As a first person game, the diegetic inventory representing elemental charges was implemented instead of generic HUD UI to improve player immersion.', 
                        media: 'images/projects/Elementary/Infinite Earth.png' },
                    { 
                        title: 'Diegetic Codex Entry',  
                        text: 'Similar to the inventory, diegetic codex instead of menus was added. This also functions as a tutorial and hint system for the possible environmental interactions.', 
                        media: 'images/projects/Elementary/Codex Entry.png' 
                    }
                ]
            },

            // 3 · SHOWCASE — few words, big images, three to a row (add as
            //     many as you like), each with a subtitle and a paragraph
            {
                format: 'showcase',
                title:  'Fragmented Storytelling',
                lead:   'As discovery is the core gameplay, leaving environmental context clues is the core design pillar applied throughout multiple gameplay elements.',
                items:  [
                    { src: 'videos/Elementary/Showcase - Earth.mp4', title: 'Inacessible Zones', text: "Level layouts that slightly hint the player towards it's goal. These areas are hidden behind unique puzzles the player has to solve." },
                    { src: 'videos/Elementary/Showcase - Air Text.mp4',    title: 'Environmental Symbols', text: 'Using the same symbols placed on different objects which offers the player an understanding of how these objects can interact with each other.' },
                    { src: 'videos/Elementary/Showcase - Water.mp4',    title: 'Knowledge Accumulation', text: 'Puzzles built on the discovery aspect that encourages player to rewind and try different solutions. Levels are built with different ways to solve it in mind.' }
                ]
            },

            // 1 · LIST — text + bullets left, media gallery right
            //     (more than one media item → thumbnails to switch)
            {
                format:  'list',
                eyebrow: 'How I Emphasized and Reward Players Experimentation',
                title:   'Designing Discovery',
                quote:   'Less handholding gives more!',
                text:    'Around the production time nearing Alpha, I found through playtests that players often do not see the immediate goal of <span class="highlight-orange">where to go or what to do</span> in the levels. They also often do not know <span class="highlight-purple">when to rewind</span>. Thus, I adjusted the levels so that <span class="highlight">more visual guidance</span> is given leading players towards <span class="highlight">a goal</span> they should try and reach. This pushes the game so much more to the point that the harder "depths" levels are <span class="highlight-orange">no longer crucial</span> to push the experience.',
                points:  [
                    'Undesigned levels needed for Alpha milestone to be sequence complete',
                    'Playtest data hint at harder levels will not add to the game experience as a whole',
                    'Without harder levels, the game experience is still heavily felt and on point',
                    '<span class="highlight-purple">Decision:</span> Cut the "depths" level to reach Alpha milestone on time'
                ],
                media:   [
                    'videos/Elementary/Showcase - Water.mp4',
                    { src: 'images/projects/Elementary/Pressure Plate.png', alt: 'Pressure Plate' },
                    { src: 'images/projects/Elementary/Doors.png', alt: 'Doors' },
                    'videos/Elementary/Showcase - Earth.mp4',
                    { src: 'images/projects/Elementary/Grand Door.png', alt: 'Grand Door' }
                ],
                autoplay: 10, //  ← seconds per item (default 10); false = off
                flip: true  //   ← media on the left instead
            },

            // 4 · CHALLENGE vs SOLUTION — plan on the left, what was done
            //     on the right, one to one (as many pairs as you need),
            //     then a takeaway
            {
                format:     'challenge',
                eyebrow:    'Production challenges',
                title:      'Planned VS Delivered',
                leftTitle:  'What We Planned',
                rightTitle: 'What We Delivered',
                pairs: [
                    { plan:   { title: 'Four Elemental Magic', text: 'Planned to have four different elements that can interact with the environment in various ways.' },
                      result: { title: 'Four Elements Intertwined',    text: 'Delivered four elemental magic that can interact with the environment and one another in various ways.' } },
                    { plan:   { title: 'Eight Environment Objects', text: 'Planned to have at least eight different objects that can be interacted by the player.' },
                      result: { title: '20+ Environment Objects with Different States',    text: 'Created over 20 objects (counting different object states) that all intertwine with one another creating various challenges and puzzles.' } },
                    { plan:   { title: 'Tutorial and Ending', text: 'Planned to have a tutorial onboarding sequence for the main mechanics for the player and an ending involving all four elements.' },
                      result: { title: 'Tutorial Sequence and Two Endings!',    text: 'Delivered a tutorial that onboards the player quickly and a complete ending sequence with puzzles (grand room) that requires the four elements. Also added a hidden "good" ending that players can acquire.' } },
                    { plan:   { title: 'Four Harder "Depths" Levels', text: 'Planned to have four intro levels for a more linear level and four harder "depths" level that asks the players to have really good knowledge of the game to progress further.' },
                      result: { title: 'Only Four Intro Levels',    text: 'Decided to cut down the four harder levels to tighten the experience for the player better.' } }
                ],
                takeaway: { label: 'Key Takeaway', text: 'Adding levels does not always necessarily add to the experience!' }
            },
        ]
    },

    // ── TODO: Audio write-up ───────────────────────────────────────────────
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
