// ════════════════════════════════════════════════════════════════════════
// js/data/portfolio-data.js
// ALL the content for every portfolio page lives here. The pages
// themselves (portfolios/*.html) are ~20-line shells that name which
// entry to render — so editing this file updates every page at once.
//
// Four parts:
//   1. SHARED   — identical on every portfolio page
//   2. SKILLS   — every skill, defined once. Pages pick from it.
//   3. PROJECTS — every project, defined once. Pages pick from it.
//   4. PORTFOLIOS — what's different per page: story, which skills,
//                   which projects, headings.
//
// Paths are written from the SITE ROOT ("images/..." not "../images/...").
// The renderer adds the ../ automatically.
// ════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────
// 1. SHARED — change once, every portfolio page updates
// ─────────────────────────────────────────────────────────────────────────
const PORTFOLIO_SHARED = {
    name: 'Raihansyah A. Andrian',

    // How the name breaks across lines in the big demo-reel heading.
    // One string per line; use a single entry to keep it on one line.
    nameLines: ['Raihansyah', 'A. Andrian'],

    profileImage: 'images/Profile-1.jpg',
    profileAlt:   'Raihansyah Andrian',

    // ── Demo reel ────────────────────────────────────────────────────
    // The clips every portfolio page shares. A page can override any of
    // these in its own `reel` block.
    reel: {
        clips: [
            'videos/reel/clip-1.mp4'
        ],
        poster:  null,   // e.g. 'images/reel-poster.jpg' — shown while loading
        shuffle: false,  // true randomises the order each visit
        startAt: 0,      // skip this many seconds into every clip
        maxClipSeconds: null,  // cut long clips short; null plays to the end
        holdMs: 2600     // how long a word stays before the next sweep
    },

    stats: [
        { number:'7+',  label:'Years Experience',   icon:'images/stats/experience.svg' },
        { number:'10+', label:'Projects Completed', icon:'images/stats/projects.svg' },
        { number:'3',   label:'Shipped Games',      icon:'images/stats/shipped.svg' }
    ],

    // The hero's fixed text. The specialty at the end of the eyebrow and
    // the role at the end of the name drop come from each portfolio below.
    heroIntro: {
        eyebrow: 'Indonesian Game Developer Specialized in',
        nameDropLead: 'My name is',
        nameDropName: 'Raihansyah (Dean) Andrian',
        nameHighlight: 'Dean',          // this word is picked out in blue
        cta: {
            prompt: 'Are you interested in my work?',
            label: 'Contact Me!',
            href: 'mailto:raihansyah.dean@gmail.com'
        }
    },

    quote: {
        text:   "It's not about ideas. It's about making ideas happen.",
        author: '— Dean'
    },

    allProjectsButton: null,

    // ── Footer ────────────────────────────────────────────────────────
    contact: {
        location: 'Los Angeles, California',
        email: 'raihansyah.dean@gmail.com'
    },

    // `icon` picks one of the inline icons in portfolioPage.js:
    // linkedin, itch, github, instagram.
    socials: [
        { name: 'LinkedIn',  icon: 'linkedin',  href: 'https://linkedin.com/in/raihansyah-attallah-andrian/' },
        { name: 'itch.io',   icon: 'itch',      href: 'https://raihansyah-dean.itch.io/' },
        { name: 'GitHub',    icon: 'github',    href: 'https://github.com/raihansyahdean' },
        { name: 'Instagram', icon: 'instagram', href: 'https://instagram.com/raa.dean' }
    ],

    copyright: { from: 2024, to: 2027, name: 'Raihansyah A. Andrian' },

    // Solid full-screen panels that cover the demo reel. Each inner array
    // is ONE panel, so hero + stats share a screen, skills gets its own,
    // and quote + thanks share the last. Any section not listed stays
    // see-through, with the reel playing behind it.
    solidPanels: [
        ['hero'],
        ['skills'],
        ['footer']
    ]
};


// ─────────────────────────────────────────────────────────────────────────
// 2. SKILLS — name, icon AND level, defined once here
//    Change a level here and it changes on every portfolio page at once.
//    Pages just list which keys to show, in the order to show them.
//
//    tone: 'light' for dark logos, 'dark' for light logos. Omit icon for
//    skills with no logo (they render as plain text).
// ─────────────────────────────────────────────────────────────────────────
const SKILL_LIBRARY = {
    // Engines & languages
    unity:        { name: 'Unity',              level: 10, icon: 'images/tools/Unity.svg',         tone: 'dark' },
    unreal:       { name: 'Unreal Engine',      level:  8, icon: 'images/tools/Unreal Engine.svg', tone: 'dark' },
    godot:        { name: 'Godot',              level:  9, icon: 'images/tools/Godot Engine.svg',  tone: 'light' },
    csharp:       { name: 'C#',                 level:  10, icon: 'images/tools/CSharp.svg',        tone: 'light'  },
    cpp:          { name: 'C++',                level:  9, icon: 'images/tools/CPP.svg',           tone: 'light'  },
    opengl:       { name: 'OpenGL',             level:  8, icon: 'images/tools/OpenGL.svg',        tone: 'dark' },

    // Tools
    maya:         { name: 'Maya',               level:  7, icon: 'images/tools/Maya.png',          tone: 'light'  },
    houdini:      { name: 'Houdini',            level:  7, icon: 'images/tools/houdini.png',        tone: 'light' },
    photoshop:    { name: 'Photoshop',          level:  8, icon: 'images/tools/Photoshop.png',        tone: 'light' },
    perforce:     { name: 'Perforce',           level:  8, icon: 'images/tools/Perforce.png',      tone: 'dark' },
    git:          { name: 'Git',                level:  10, icon: 'images/tools/Git.svg',           tone: 'light'  },
    wwise:        { name: 'Wwise',              level:  8, icon: 'images/tools/wwise.png',         tone: 'dark'  },
    reaper:       { name: 'Reaper',             level:  7, icon: 'images/tools/Reaper.png',        tone: 'light' },

    // Disciplines (no logo)
    producing:    { name: 'Game Producing',              level: 10 },
    design:       { name: 'Game Design',                 level:  9 },
    engineering:  { name: 'Game Engineering',            level:  8 },
    audio:        { name: 'Game Audio',                  level:  7 },
    gameArt:      { name: 'Game Art',                    level:  6 },
    narrative:    { name: 'Game Narrative',              level:  5 },
    levelDesign:  { name: 'Level Design',                level:  8 },
    systemsDesign:{ name: 'Systems & Mechanics Design',  level:  9 },
    balancing:    { name: 'Game Balancing',              level:  8 },
    techArtAnim:  { name: 'Technical Art - Animation',   level:  8 },
    techArtVFX:   { name: 'Technical Art - VFX',         level:  7 },
    jira:         { name: 'Jira & Task Tracking Tools',  level:  9 },
    scrum:        { name: 'Scrum & Agile Development',   level:  9 }
};


// ─────────────────────────────────────────────────────────────────────────
// 3. PROJECTS — define each one ONCE here
//
//    media types:
//      { type: 'image',   src: 'images/...', alt: '...' }
//      { type: 'video',   src: 'videos/...' }          (loops silently)
//      { type: 'video',   src: 'videos/...', controls: true }
//      { type: 'youtube', id: '11-char-id' }
//
//    detail: path to a detail page. Omit it and the card isn't clickable.
// ─────────────────────────────────────────────────────────────────────────
const PROJECT_LIBRARY = {
    elementary: {
        title: 'Elementary',
        studio: 'USC Games',
        page: '',
        badges: ['Unity 3D', 'Adventure', 'Roguelike', 'Windows PC'],
        media: { type: 'video', src: 'videos/Elementary/Polish - Casting.mp4', controls: true },
        desc: "As a mage who can manipulate the environment in various ways by harnessing the four elemental powers, explore an abandoned temple in order to discover it's deepest and darkest secrets.",
        // detail: 'pages-projects/elementary-producer.html'
    },

    ikSkinning: {
        title: 'IK & Skinning',
        studio: 'USC Games',
        page: '',
        badges: ['Kinematics', 'IK', 'FK', 'Skinning', 'Dual Quaternions'],
        media: { type: 'video', src: 'videos/IK Skinning/HandPose.mp4', controls: true, alt: 'Underwater Shader Cover' },
        desc: 'A C++ simulation of inverse kinematics with skinning based on object meshes and rigging. Uses various methods of skinning and IK.',
    },

    covidColony: {
        title: 'Covid Colony',
        studio: 'University of Indonesia',
        page: '',
        badges: ['Unity 2D', 'Platformer', 'Shooter', 'Educational'],
        media: { type: 'image', src: 'images/projects/Covid Colony/World Exploration.png', alt: 'Covid Colony Cover' },
        desc: 'An action based platforming game combined with side-scroller mechanics and puzzles with the intention to tell people regarding the dangers of the COVID 19 virus.'
    },

    reminiscence: {
        title: 'Reminiscence',
        studio: 'University of Indonesia',
        page: '',
        badges: ['Godot 2D', 'Puzzle', 'Story Driven', 'Multiple Endings'],
        media: { type: 'image', src: 'images/projects/Reminiscence/World Look 2.png', alt: 'Reminiscence Cover' },
        desc: 'A short, story-based puzzle game where a space explorer got lost in a distant alien planet. Players decisions in solving the puzzles will impact the outcome of the story.'
    },

    underwaterShader: {
        title: 'Underwater Shader',
        studio: 'USC Games',
        page: 'pages-projects/underwater-shader.html',
        badges: ['Unity 3D', 'C#', 'Procedural Generation', 'HLSL Shader'],
        media: { type: 'image', src: 'images/projects/Underwater Shader - Cover.png', alt: 'Underwater Shader Cover' },
        desc: 'An underwater scene shader that simulates light filtration through an aqueous medium by rendering caustics in the scene, both projected onto objects and as shafts of light filtering through the medium.',
        detail: 'pages-projects/underwater-shader.html'
    },

    lightGrows: {
        title: 'Light Grows',
        studio: 'USC Games',
        page: '',
        badges: ['Unity 2D', 'Platformer', 'Parkour', 'Hand-drawn'],
        media: { type: 'image', src: 'images/projects/Light Grows - Cover.png', alt: 'Light Grows Cover' },
        desc: 'A parkour-platformer game with various movement mechanics built in a hand-drawn visual world. Players follow Lumi, a small bunny, on the search for the cause of sudden destruction in her forest.'
    },

    pitchIt: {
        title: 'Pitch It!',
        studio: 'USC Games',
        page: '',
        badges: ['Board Game', 'Card Game', 'Social', '4 Players'],
        media: { type: 'image', src: 'images/projects/Pitch It - Cover.jpg', alt: 'Pitch It! Cover' },
        desc: 'A 4-player game where players scramble to sell the most ridiculous products they can dream up before time runs out. Each round, one player becomes the "Shark", deciding which idea actually lands.'
    },

    formulaFaceoff: {
        title: 'Formula Faceoff',
        studio: 'USC Games',
        page: '',
        badges: ['Board Game', '1v1', 'Strategy', 'Memory'],
        media: { type: 'image', src: 'images/projects/Formula FaceOff - Cover.jpg', alt: 'Formula Faceoff Cover' },
        desc: 'A 1v1 strategy and memory game where players play as rival scientists looking to steal the other half of a new monster formula, each setting up their own maze to defend their half.'
    },

    unrealLogic: {
        title: 'Unreal Logic',
        studio: 'University of Indonesia',
        page: '',
        badges: ['Godot 2D', 'Puzzle', 'Solo Developer'],
        media: { type: 'image', src: 'images/projects/Unreal Logic - Cover.png', alt: 'Unreal Logic Cover' },
        desc: 'A grid based puzzle game where you can change the foundational rules of the world. Change how the game works, repurpose things you find, and find surprising interactions.'
    },

    pulsePole: {
        title: 'Pulse & Pole',
        studio: 'PlayStation Scholars Game Jam | Ratchet It Up!',
        page: '',
        badges: ['Unreal Engine', 'Rhythm', '3D'],
        media: { type: 'image', src: 'images/projects/Pulse and Pole - Cover.png', alt: 'Pulse & Pole Cover' },
        desc: 'A rhythm-based combat game where you control two magnetic forces, one positive and one negative, defeating an enemy between them by matching your inputs to the beat of the music.'
    },

    rubeGoldberg: {
        title: 'Rube Goldberg Animation',
        studio: 'USC Games',
        page: '',
        badges: ['Maya', 'Animation', '3D Modelling', 'Cinematics'],
        media: { type: 'image', src: 'images/projects/Rube Goldberg - Cover.png', alt: 'Rube Goldberg Cover' },
        desc: 'A personalized Rube-Goldberg machine made in Maya using basic animation principles, with custom 3D models and a final cinematic clip using fundamentals of cinematography and lighting.'
    }
};


// ─────────────────────────────────────────────────────────────────────────
// 4. PORTFOLIOS — what differs per page
//
//    Both lists work the same way: name the keys you want, in the order
//    you want them. Everything else comes from the libraries above.
//
//    skills:   ['skillKey', ...]        or  { id, level } to override that
//                                           skill's level on THIS page only
//    projects: ['projectKey', ...]      or  { id, media, detail } to override
//                                           the cover or detail page here only
//
//    reel: the full-screen demo reel at the top of the page.
//          `words` rotate through the FIRST word; `suffix` never changes.
//          Omit the whole `reel` key for a page with no demo reel.
//          Any PORTFOLIO_SHARED.reel setting (clips, holdMs…) can be
//          overridden here for this page only.
//
//    Optional per page:
//      order:            ['reel','hero','stats','projects','skills','quote','thanks']
//      allProjectsButton: null            — hide the button on this page
//      extraSections:    { myKey: '<section>…</section>' }  — then put
//                        'myKey' in `order` where it should appear
// ─────────────────────────────────────────────────────────────────────────
const PORTFOLIOS = {

    producer: {
        title:    'Producer Portfolio',       // browser tab
        label: 'Game Production',
        page: 'portfolios/producer.html',
        projectRole: 'producer',                 // a Filter by Role value in projects.html
        resumeLabel: 'Game Production',              // a resume option's data-label
        subtitle: 'Game Producer',

        reel: {
            words:  ['Game', 'Technical'],
            suffix: 'Producer'
        },

        specialty: 'Game Production',

        story: [
            `Expertise in <span class="highlight-purple">understanding of multiple disciplines</span> 
            and how they need to communicate together in order to function as a single unit aiming towards the same goal. 
            Worked on a variety of game projects in both Unreal Engine and Unity with my main focus to ensure development is 
            <span class="highlight-orange">efficient</span> and able to produce <span class="highlight-orange">excellent results.</span>`,

            `Currently I am pursuing my <span class="highlight-purple">Master's in Computer Science</span> 
            of Game Development at University of Southern California (USC),  
            <span class="highlight-orange">Lead Producer</span> for a student led 
            roguelite auto-battler coordinating 50+ developers starting from ideation to a planned May 2027 release.`
        ],

        aboutMe: [
            `Game Producer with <span class="highlight-orange">7 years</span> of training in game
             development and in the use of game engines, specialized in Unreal Engine 5.`,
            `Passionate about the video game industry, Masters in CS Game Development at
             <span class="highlight">USC</span>.`,
            `I am looking for a position where I can combine my skills as a programmer and my
             knowledge as a producer in a team project.`
        ],

        latestWorks: [
            { id: 'elementary', detail: 'pages-projects/elementary-designer.html' },  
        ],

        projectsSubtitle: 'My Best Production Work',
        projects: [
            { id: 'elementary', detail: 'pages-projects/elementary-producer.html' },
            'reminiscence'
        ],

        skillGroups: [
            {
                title: 'Technical Skills',
                media: 'images/skills/technical.png',
                mediaAlt: 'Gameplay from a shipped project',
                columns: [
                    { heading: 'Software & Languages', items: [
                        'Jira & Confluence',
                        'Google Suite',
                        { label: 'Blueprints Visual Scripting & C++', icons: ['cpp'] },
                        { label: 'Unity C# (HDRP & URP)', icons: ['csharp'] },
                        'Visual Studio, Rider, VS Code',
                        'perforce',
                        'git'
                    ]},
                    { heading: 'Engines', items: [
                        'unreal',
                        'unity',
                        { label: 'Other', items: ['godot'] }
                    ]}
                ]
            },

            {
                title: 'Production Skills',
                media: 'images/skills/production.png',
                columns: [
                    { heading: 'Game Design', items: [
                        'Certified Scrum Master',
                        'Certified Product Manager',
                        'Agile Development',
                        'Full Production Cycle',
                        'Production Milestones',
                        'Cross-Functional Collaboration',
                        'Time & Scope Management'
                    ]}
                ]
            }
        ]
    },

    designer: {
        title:    'Designer Portfolio',
        label: 'Game Design',
        page: 'portfolios/designer.html',
        projectRole: 'designer',                 // a Filter by Role value in projects.html
        resumeLabel: 'Game Design',              // a resume option's data-label
        subtitle: 'Game Designer',

        reel: {
            words:  ['Game', 'Technical', 'Systems', 'Level'],
            suffix: 'Designer'
        },

        specialty: 'Game Design',

        story: [
            `Expertise in <span class="highlight-purple">gameplay and systems</span> design. 
            Since 2019, I approached game design with finding key <span class="highlight-orange">"Aha!"</span> and
            <span class="highlight-orange">jaw-dropping</span> moments that players get excited about. 
            Passionate especially how to deliver <span class="highlight-purple">fragmented storytelling</span>
             to drive players forward without a handheld experience.`,

            `Currently I am pursuing my <span class="highlight-orange">Master's in Computer Science</span> of Game Development 
            at University of Southern California (USC),  
            <span class="highlight-purple">Lead Designer</span> for a student led 
            microscopic JRPG experience coordinating with 30+ developers 
            starting from ideation to a planned May 2027 release.`
        ],

        aboutMe: [
            `Game Designer with <span class="highlight-orange">7 years</span> of training in game
             development and in the use of game engines, specialized in Unreal Engine 5.`,
            `Passionate about the video game industry, Masters in CS Game Development at
             <span class="highlight">USC</span>.`,
            `I am looking for a position where I can combine my skills as a programmer and my
             knowledge as a designer in a team project.`
        ],

        latestWorks: [
            { id: 'elementary', detail: 'pages-projects/elementary-designer.html' }, 
        ],

        projectsSubtitle: "Games I've Designed",
        projects: [
            { id: 'elementary', detail: 'pages-projects/elementary-designer.html' },
            'covidColony',
            'reminiscence'
        ],

        skillGroups: [
            {
                title: 'Technical Skills',
                media: 'images/skills/technical.png',
                mediaAlt: 'Gameplay from a shipped project',
                columns: [
                    { heading: 'Software & Languages', items: [
                        { label: 'Blueprints Visual Scripting & C++', icons: ['cpp'] },
                        { label: 'Unity C# (HDRP & URP)', icons: ['csharp'] },
                        'Visual Studio, Rider, VS Code',
                        'perforce',
                        'git'
                    ]},
                    { heading: 'Engines', items: [
                        'unreal',
                        'unity',
                        { label: 'Other', items: ['godot'] }
                    ]}
                ]
            },

            {
                title: 'Design Skills',
                media: 'images/skills/design.jpg',
                columns: [
                    { heading: 'Game Design', items: [
                        'Mechanics and gameplay design',
                        'Combat Systems',
                        'Enemy AI Design',
                        'Level design, enemy encounters and progression',
                        'Systems design and game balancing',
                        'Menu layout designs',
                        'Dialogue Systems and Cinematics',
                        'Prototyping',
                        'Detailed Documentation and Mockups',
                        'Fragmented Storytelling Design'
                    ]}
                ]
            }
        ]
    },

    'technical-artist': {
        title:    'Technical Art Portfolio',
        label: 'Technical Artist',
        page: 'portfolios/technical-artist.html',
        projectRole: 'technical-artist',                 // a Filter by Role value in projects.html
        resumeLabel: 'Technical Artist',              // a resume option's data-label
        subtitle: 'Technical Artist',

        reel: {
            words:  ['Technical', 'Shader', 'VFX'],
            suffix: 'Artist'
        },

        specialty: 'Technical Artist',

        story: [
            `Expertise in <span class="highlight-purple">simulation animations</span>. 
            Since 2022, I have been learning different methods of animation using both 
            a <span class="highlight-orange">3D software</span> such as <span class="highlight-orange">Maya</span> or 
            <span class="highlight-orange">computer generated</span> based as well. Examples are 
            <span class="highlight">motion capture interpolation, skinning, and inverse-kinematics</span> (IK).`,

            `Currently I am pursuing my <span class="highlight-purple">Master's in Computer Science</span> 
            of Game Development at University of Southern California (USC),  
            where I am a part of different student led game projects actively implementing different 
            <span class="highlight-orange">animations and VFX.</span>`
        ],

        aboutMe: [
            `Technical Artist with <span class="highlight-orange">7 years</span> of training in game
             development and in the use of game engines, specialized in Unreal Engine 5.`,
            `Passionate about the video game industry, Masters in CS Game Development at
             <span class="highlight">USC</span>.`,
            `I am looking for a position where I can combine my skills as a programmer and my
             knowledge as a technical artist in a team project.`
        ],

        latestWorks: ['elementary', 'reminiscence'],

        projectsSubtitle: 'Shaders and Animation Work',
        projects: [
            'ikSkinning',
            'underwaterShader'
        ],

        skillGroups: [
            {
                title: 'Technical Skills',
                media: 'images/skills/technical.png',
                mediaAlt: 'Gameplay from a shipped project',
                columns: [
                    { heading: 'Software & Languages', items: [
                        'maya',
                        'houdini',
                        'photoshop',
                        'opengl',
                        { label: 'Blueprints Visual Scripting & C++', icons: ['cpp'] },
                        { label: 'Unity C# (HDRP & URP)', icons: ['csharp'] },
                        'Visual Studio, Rider, VS Code',
                        'perforce',
                        'git'
                    ]},
                    { heading: 'Engines', items: [
                        'unreal',
                        'unity',
                        { label: 'Other', items: ['godot'] }
                    ]}
                ]
            },
            {
                title: 'Technical Art Skills',              // ← the custom category
                media: 'images/skills/techart.png',
                columns: [
                    { heading: 'Animation', items: [
                        'Unreal Engine Sequencer',
                        'Maya Keyframing',
                        'Motion Capture Animation',
                        'Physics Based Animation',
                        'Inverse Kinematics',
                        'Simulation Based Animation'
                    ]},

                    { heading: 'VFX', items: [
                        'Houdini',
                        'Unreal Engine Niagara System',
                        'Unity Shader Graph'
                    ]}
                ]
            }
        ]
    },

    audio: {
        title:    'Audio Portfolio',       // browser tab
        label: 'Game Audio',
        page: 'portfolios/audio.html',
        projectRole: 'audio',                 // a Filter by Role value in projects.html
        resumeLabel: 'Audio Design',              // a resume option's data-label
        subtitle: 'Audio Designer',

        reel: {
            words:  ['Audio', 'Sound'],
            suffix: 'Designer'
        },

        specialty: 'Game Audio',

        story: [
            `Expertise in <span class="highlight-purple">soundscape design and implemention</span>. 
            Focus on how audio can push the delivery of the mechanics and gameplay further for creating an
            <span class="highlight-orange">immersive experience </span>. 
            I value being able to <span class="highlight">communicate on the intended design</span> 
            as well as work directly in <span class="highlight">both engine and middleware </span>
            so it is easier to see and feel what I am actually creating.`,

            `Currently I am pursuing my <span class="highlight-purple">Master's in Computer Science</span>
             of Game Development at University of Southern California (USC), 
            collaborated with composers and sound designers on multiple student led projects 
            on creating and implementing and <span class="highlight-orange">immersive soundscapes</span> 
            as well as integrating it into engine with <span class="highlight-purple">Wwise</span> planned for a May 2027 release.`
        ],

        aboutMe: [
            `Audio Designer with <span class="highlight-orange">7 years</span> of training in game
             development and in the use of game engines, specialized in Unreal Engine 5.`,
            `Passionate about the video game industry, Masters in CS Game Development at
             <span class="highlight">USC</span>.`,
            `I am looking for a position where I can combine my skills as a programmer and my
             knowledge as an audio designer in a team project.`
        ],

        latestWorks: ['elementary', 'reminiscence'],

        projectsSubtitle: 'My Best Audio Design Work',
        projects: [
            'elementary',
            'reminiscence'
        ],

        skillGroups: [
            {
                title: 'Technical Skills',
                media: 'images/skills/technical.png',
                mediaAlt: 'Gameplay from a shipped project',
                columns: [
                    { heading: 'Software & Languages', items: [
                        'wwise',
                        'reaper',
                        { label: 'Blueprints Visual Scripting & C++', icons: ['cpp'] },
                        { label: 'Unity C# (HDRP & URP)', icons: ['csharp'] },
                        'Visual Studio, Rider, VS Code',
                        'perforce',
                        'git'
                    ]},
                    { heading: 'Engines', items: [
                        'unreal',
                        'unity',
                        { label: 'Other', items: ['godot'] }
                    ]}
                ]
            },
            {
                title: 'Audio Design Skills',              // ← the custom category
                media: 'images/skills/audio.jpg',
                columns: [
                    { heading: 'Audio Design', items: [
                        'Terrain Based Foley',
                        'Ambience Zones',
                        'Interractive and Dynamic Music',
                        'Immersive Audio World'
                    ]}
                ]
            }
        ],
    }
};
