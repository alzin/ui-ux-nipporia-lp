import type { MotionCopy } from "./types";

const en: MotionCopy = {
  meta: {
    title: "Nipporia | A studio for games, AI, web, apps, marketing, drones and robots",
    description:
      "Nipporia is a studio in Japan for game development, AI agents and generative AI, web (including 3D and interactive sites), mobile apps, digital marketing, and software for drones and robots.",
  },
  nav: {
    fields: "Fields",
    works: "Works",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    cta: "Talk to us",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    motionOff: "Stop motion",
    motionOn: "Play motion",
    services: "Services",
    home: "Nipporia home",
  },
  hero: {
    eyebrow: "Games · AI · Web · Apps · Marketing · Drones · Robots",
    title: ["We make things", "people want to touch."],
    lead:
      "Nipporia is a studio in Japan working on games, AI, websites, mobile apps, digital marketing, and software for drones and robots. One small team takes your project from the first idea through launch and the improvements after it.",
    ctaPrimary: "Talk to us",
    ctaSecondary: "See our work",
    scrollHint: "Scroll through our seven fields",
  },
  stage: {
    label: "Fields",
    title: "Seven fields",
    lead: {
      kanji: "As you scroll, the particles rebuild themselves into the shape of each of the seven kinds of work.",
      map: "As you scroll, you take a walk around town. Each of its seven districts is one of our fields.",
      seal: "As you scroll, the Nipporia seal changes shape for each of our seven fields.",
    },
    hint: {
      kanji: "Touch the particles with your cursor or finger to scatter them.",
      map: "Press a district's name to travel straight there.",
      seal: "Press the seal and it will move a little.",
    },
    still: "Motion is stopped, so the seven fields are shown here as still pictures.",
    jump: "Go to",
    buildsLabel: "What we build",
    stations: [
      {
        id: "game",
        name: "Game development",
        title: "Play, built from the rules up.",
        text: "We plan, design the rules, build and launch games that run in the browser or on phones, including games for learning and for promotions.",
        builds: ["Game design and rules", "Browser games (Canvas, WebGL)", "Mobile games", "Games for learning and promotions"],
        district: "Arcade Street",
      },
      {
        id: "ai",
        name: "AI",
        title: "Hand the repetitive work to AI.",
        text: "We automate repetitive tasks, such as answering enquiries, copying data and building reports, with AI agents. We also add generative AI features like chat, search and summaries to your own products.",
        builds: ["AI agents and workflow automation", "Generative AI inside your product", "Human approval steps where they matter"],
        district: "Lab Hill",
      },
      {
        id: "web",
        name: "Web",
        title: "Sites you see, touch and understand.",
        text: "Company sites and web apps, plus 3D and interactive sites. Everything stays readable for people who reduce motion and for older devices.",
        builds: ["Corporate sites and landing pages", "Web apps and SaaS", "3D and interactive sites (WebGL)"],
        district: "Signal Tower",
      },
      {
        id: "mobile",
        name: "Mobile apps",
        title: "Apps people open every day.",
        text: "We build apps for iOS and Android from a single codebase, and handle store submission and updates after launch.",
        builds: ["iOS and Android apps (Flutter, React Native)", "Store submission and updates"],
        district: "The Pier",
      },
      {
        id: "marketing",
        name: "Digital marketing",
        title: "Get what you made to the people who need it.",
        text: "SEO, ad management and content such as blog posts bring people to your site or app. We watch the numbers and improve step by step.",
        builds: ["SEO and site improvements", "Google Ads and other ad management", "Blog and content production"],
        district: "The Square",
      },
      {
        "id": "drone",
        "name": "Drone software",
        "title": "Run the flight from the screen.",
        "text": "We build flight-control and mission apps, and ground-control dashboards for watching a flight from the ground. We also process the photos and survey data a drone collects, and simulate a flight before it happens.",
        "builds": [
          "Flight-control and mission apps",
          "Ground-control dashboards",
          "Autonomous waypoint missions",
          "Aerial data processing",
          "Simulation"
        ],
        "district": "The Launch Pad"
      },
      {
        "id": "robotics",
        "name": "Robotics software",
        "title": "Teach a robot how to move.",
        "text": "We develop robot software with ROS 2: apps to operate and monitor robots, computer vision that recognises objects from a camera, simulation before the real machine, and AI integration.",
        "builds": [
          "ROS 2 software",
          "Robot control and monitoring apps",
          "Computer vision",
          "Simulation",
          "AI integration"
        ],
        "district": "The Workshop"
      },
    ],
  },
  works: {
    label: "Works",
    title: "Selected work",
    lead: "A client site and two services we plan and run ourselves.",
    seenLabel: "What you can see on the public pages",
    visit: "Visit site",
    items: [
      {
        slug: "kanji-dash",
        name: "Kanji Dash",
        kind: "Our own service · Web game",
        url: "https://kanji.nipporia.com",
        urlLabel: "kanji.nipporia.com",
        summary:
          "A web game for learning kanji by playing. Players travel a map of Japan's five old highways, moving checkpoint by checkpoint from JLPT N5 to N2.",
        seen: ["Forest-run stages", "Falling-word puzzles", "Writing practice", "A journey map by level"],
        fields: ["game", "web"],
      },
      {
        slug: "ai-academy",
        name: "Nipporia AI Academy",
        kind: "Our own service · Video courses and LMS",
        url: "https://academy.nipporia.com/claude-code",
        urlLabel: "academy.nipporia.com",
        summary:
          "Video courses on using Claude Code safely. We built the course landing page and the learning site (LMS) where members watch the lessons.",
        seen: ["4 courses, 56 lessons", "About 30% of each course free without sign-up", "Subtitles on every lesson", "A community for questions"],
        fields: ["ai", "web"],
      },
      {
        slug: "mac-hadis",
        name: "Hadis",
        kind: "Client site · Machinery and tool buyback",
        url: "https://mac-hadis.com",
        urlLabel: "mac-hadis.com",
        summary:
          "The website of a company that buys used machinery and power tools. Visitors can check what is bought and how it works, then ask for a quote straight away.",
        seen: ["A list of items bought", "The buyback steps and FAQ", "Quote requests by phone, email or LINE"],
        fields: ["web"],
      },
    ],
  },
  now: {
    label: "Now",
    sourceLabel: "Source",
    note: "The figures are the sources' own and are not Nipporia results.",
    items: [
      {
        field: "game",
        figure: "¥2.59 trillion",
        note: "Japan's game content market in 2025 (up 8.0%)",
        text: "Game mechanics also work for learning and for building fans. We build and publish a kanji learning game ourselves.",
        source: "Famitsu Game White Paper 2026",
        url: "https://www.famitsu.com/article/202608/83758",
        date: "Aug 2026",
      },
      {
        field: "ai",
        figure: "86.4%",
        note: "Japanese companies using generative AI in some part of their work (excluding \"don't know\")",
        text: "Yet only 3.9% of companies listed \"higher sales or profit\" among the effects of adopting AI (IPA DX Trends 2026). We look for uses that lead to results, not just use.",
        source: "MIC White Paper on Information and Communications 2026",
        url: "https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd121130.html",
        date: "2026",
      },
      {
        field: "web",
        figure: "4 major browsers",
        note: "Chrome, Edge, Firefox and Safari support WebGPU",
        text: "3D in the browser can do more than before. Support still depends on the OS and version, so we also build a WebGL or still-image fallback.",
        source: "web.dev",
        url: "https://web.dev/blog/webgpu-supported-major-browsers",
        date: "Nov 2025",
      },
      {
        field: "mobile",
        figure: "91.8%",
        note: "Japanese households that own a smartphone (2025)",
        text: "In the same survey, TV ownership fell below smartphone ownership. We design every site and service for the phone first.",
        source: "MIC Communications Usage Trend Survey 2025",
        url: "https://www.soumu.go.jp/menu_news/s-news/01tsushin02_02000183.html",
        date: "May 2026",
      },
      {
        field: "marketing",
        figure: "50.2%",
        note: "Internet's share of Japan's total advertising spend in 2025",
        text: "Internet advertising passed half of all ad spend for the first time. We look at ads, SEO and content together, not as separate jobs.",
        source: "Dentsu, Advertising Expenditures in Japan 2025",
        url: "https://www.dentsu.co.jp/news/release/2026/0305-011003.html",
        date: "Mar 2026",
      },
      {
        "field": "drone",
        "figure": "¥497.3 billion",
        "note": "Estimated size of Japan's drone business market in FY2025 (up 13.8%)",
        "text": "Drones are used more and more for inspection, surveying and delivery. We build the software side: the apps and dashboards the operators use.",
        "source": "Impress Research Institute, Drone Business Report 2026",
        "url": "https://research.impress.co.jp/topics/list/drone/728",
        "date": "Mar 2026"
      },
      {
        "field": "robotics",
        "figure": "¥925.8 billion",
        "note": "Robot orders in Japan in 2025 (Japan Robot Association members, up 27.8%)",
        "text": "More machines need more software to run and watch them. We can start from ROS 2 development.",
        "source": "Japan Robot Association, FY2025 Annual Report",
        "url": "https://jara.jp/about/img/release/jigyo_hokoku/jara_jigyo_hokoku_2025.pdf",
        "date": "May 2026"
      },
    ],
  },
  studio: {
    "label": "About",
    "title": "About Nipporia",
    "paragraphs": [
      "Nipporia is a small studio set up in Saitama, Japan, in April 2024. We work in Japanese and English.",
      "One small team handles the work, from planning and design through development and launch to the improvements after it.",
      "We use AI in our own development too. What we learn goes into Nipporia AI Academy, our video course on Claude Code."
    ],
    "facts": [
      {
        "label": "Founded",
        "value": "April 2024"
      },
      {
        "label": "Based in",
        "value": "Kuki, Saitama, Japan"
      },
      {
        "label": "Languages",
        "value": "Japanese, English"
      },
      {
        "label": "Scope",
        "value": "Planning, design, development, post-launch improvement"
      }
    ],
    "more": "Company overview",
    "imageAlt": "Illustration of a workspace: desks with monitors and a laptop, a drone on a shelf and a robot arm on a workbench",
    "imageNote": "An illustration, not our actual office."
  },
  faq: {
    "label": "FAQ",
    "title": "Frequently asked questions",
    "lead": "Something else on your mind? Ask us with the form below.",
    "items": [
      {
        "q": "Can we talk about a small project, or just an idea?",
        "a": "Yes. The first consultation is free, and we can start by sorting out the idea together. If you only need small fixes to a live site, there is also Website Care, a monthly plan at US$199.",
        "link": {
          "label": "Website Care",
          "href": "/website-care"
        }
      },
      {
        "q": "How do estimates and pricing work?",
        "a": "We listen first, agree what is in and out of scope, and then send a plan, a schedule and an estimate. The price depends on the work. Price ranges and payment terms (50% at contract, 50% at delivery) are on our commercial disclosure page.",
        "link": {
          "label": "Specified Commercial Transactions Act disclosure",
          "href": "/commerce-disclosure"
        }
      },
      {
        "q": "How long does a project take?",
        "a": "A build usually takes one to three months. It depends on the size, so we give you a concrete schedule with the estimate."
      },
      {
        "q": "Can we work in English?",
        "a": "Yes. You can talk to us in Japanese or English, by email or in meetings."
      },
      {
        "q": "Will you sign an NDA?",
        "a": "Yes. We agree confidentiality terms before we get access to your code or data, and we do not share confidential code or customer data with outside AI tools without your agreement."
      },
      {
        "q": "Do you support the site after launch?",
        "a": "Yes. Our monthly plans (Basic, Growth and Enterprise) cover maintenance, analytics and suggestions for improvement; prices are on the commercial disclosure page. To cancel, tell us by the end of the month before. For small fixes only, Website Care is another option.",
        "link": {
          "label": "Specified Commercial Transactions Act disclosure",
          "href": "/commerce-disclosure"
        }
      }
    ]
  },
  process: {
    label: "Process",
    title: "How we work",
    steps: [
      { title: "Talk", text: "Tell us what you want to build, what is in the way, and your budget and timing. The first consultation is free." },
      { title: "Proposal and estimate", text: "We agree on what is in and out of scope, then send an estimate and a schedule." },
      { title: "Build", text: "We work in short cycles and show you working software as we go. AI speeds up the work; people own the design and the reviews." },
      { title: "Launch and improve", text: "After launch, we keep improving with the numbers in front of us." },
    ],
  },
  contact: {
    label: "Contact",
    title: "Tell us what you want to make.",
    lead: "An idea that is not fully formed yet is fine. We read every message, and a member of the team replies by email.",
    emailLabel: "Prefer email?",
    email: "info@nipporia.com",
    required: "Required",
    privacy: "We handle what you send in line with our privacy policy.",
  },
  services: {
    "label": "Services",
    "more": "Learn more",
    "back": "Back to all seven fields",
    "offersLabel": "What we can build",
    "worksLabel": "Related work",
    "nowLabel": "A figure from this field",
    "otherLabel": "Other fields",
    "ctaTitle": "Talk to us about this field",
    "ctaText": "An idea that is not fully formed yet is fine. Tell us what you want to make through the form or by email.",
    "pages": {
      "game": {
        "lead": "We plan, design the rules, build and launch games that run in the browser or on phones. Besides games for fun, we make games for learning and for promotions.",
        "offers": [
          {
            "title": "Game design and rules",
            "text": "We decide who the game is for and what should be fun, then settle the rules and screen flow first."
          },
          {
            "title": "Browser games",
            "text": "Games built with Canvas or WebGL that play without installing anything."
          },
          {
            "title": "Mobile games",
            "text": "Controls that suit a finger, and sessions short enough for a spare moment."
          },
          {
            "title": "Games for learning and promotions",
            "text": "What you want people to remember or hear goes into the rules of play. Our own Kanji Dash is one example."
          }
        ]
      },
      "ai": {
        "lead": "We automate repetitive work with AI agents and add generative AI features to your own products. We don't stop at installing it: we check whether the work actually got lighter.",
        "offers": [
          {
            "title": "AI agents and workflow automation",
            "text": "Hand fixed-procedure work, such as first replies to enquiries, copying data and building reports, to AI."
          },
          {
            "title": "Generative AI inside your product",
            "text": "Add chat, search and summaries to your service or app."
          },
          {
            "title": "Human approval steps",
            "text": "A person checks before anything is sent or saved, so mistakes do not go out."
          },
          {
            "title": "Try small, then grow",
            "text": "Start with one part of the work, check that the result is worth the cost, then expand."
          }
        ]
      },
      "web": {
        "lead": "Company sites and web apps, plus 3D and interactive sites. Everything stays readable for people who reduce motion and for older devices.",
        "offers": [
          {
            "title": "Corporate sites and landing pages",
            "text": "Structure and writing that explain your company or service to a first-time visitor."
          },
          {
            "title": "Web apps and SaaS",
            "text": "Booking, admin screens, member areas: the web as a tool people use every day."
          },
          {
            "title": "3D and interactive sites",
            "text": "Things people understand by looking and touching, built with WebGL and more, with a readable version for reduced motion and older devices."
          },
          {
            "title": "Updates and improvements",
            "text": "We keep improving speed and content while watching the numbers."
          }
        ]
      },
      "mobile": {
        "lead": "We build apps for iOS and Android from a single codebase, and handle store submission and updates after launch.",
        "offers": [
          {
            "title": "iOS and Android apps",
            "text": "One Flutter or React Native codebase for both platforms."
          },
          {
            "title": "Screen design",
            "text": "Controls that work one-handed, and screens that stay pleasant to open every day."
          },
          {
            "title": "Store submission",
            "text": "We submit to the App Store and Google Play and handle the review."
          },
          {
            "title": "Updates after launch",
            "text": "We keep up with OS updates and keep adding features."
          }
        ]
      },
      "marketing": {
        "lead": "SEO, ad management and content such as blog posts bring people to your site or app. We watch the numbers and improve step by step.",
        "offers": [
          {
            "title": "SEO and site improvements",
            "text": "We review page structure, content and speed so people can find you in search."
          },
          {
            "title": "Ad management",
            "text": "Google Ads and other ads set up for your goal and budget, adjusted as results come in."
          },
          {
            "title": "Blog and content production",
            "text": "Articles and materials that answer what your customers want to know."
          },
          {
            "title": "Clear reporting",
            "text": "Visits and enquiries checked in the same format every month."
          }
        ]
      },
      "drone": {
        "lead": "We build software for flying drones: from apps that put a flight together, to ground-control dashboards, to processing the data a drone collects. Flights follow legal rules, so we confirm the operating conditions with you first.",
        "offers": [
          {
            "title": "Flight-control and mission apps",
            "text": "Apps that build the instructions and flight settings sent to the aircraft."
          },
          {
            "title": "Ground-control dashboards",
            "text": "Position, altitude and battery, all on one screen on the ground."
          },
          {
            "title": "Autonomous waypoint missions",
            "text": "Plan a route on a map and fly the mission along it."
          },
          {
            "title": "Aerial data processing",
            "text": "Photos and video turned into maps, 3D models or inspection reports."
          },
          {
            "title": "Simulation",
            "text": "Check how a flight behaves on screen before the real aircraft flies."
          }
        ]
      },
      "robotics": {
        "lead": "We build the software that makes robots move: ROS 2 development, control and monitoring apps, computer vision, simulation and AI integration. Before anything runs on a real machine, we agree the safety steps first.",
        "offers": [
          {
            "title": "ROS 2 software",
            "text": "Nodes that handle sensors and motors, and the messages between them."
          },
          {
            "title": "Control and monitoring apps",
            "text": "Apps that show a robot's state and let you stop or move it."
          },
          {
            "title": "Computer vision",
            "text": "Recognising where things are and what they are from a camera feed."
          },
          {
            "title": "Simulation",
            "text": "Try the motion in a simulator before the real machine."
          },
          {
            "title": "AI integration",
            "text": "AI for spoken instructions and for parts of the decision-making."
          }
        ]
      }
    }
  },
  footer: {
    tagline: "A studio for games, AI, web, apps, marketing, drones and robots",
    explore: "Site",
    company: "Company",
    legal: "Legal",
    blog: "Blog",
    overview: "Company overview",
    privacy: "Privacy policy",
    terms: "Terms of service",
    commerce: "Commercial disclosure",
  },
  concepts: {
    "label": "Display style",
    "note": "Only the look changes; the content stays the same.",
    "names": {
      "kanji": "Particles",
      "map": "Map",
      "seal": "Seal"
    },
    "titles": {
      "kanji": "Living Particles",
      "map": "One Map",
      "seal": "Shifting Seal"
    }
  },
};

export default en;
