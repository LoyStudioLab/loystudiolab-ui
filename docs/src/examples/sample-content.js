// Sample content for the docs: the studio's own site copy (Website/alt-v2/src/data/content.js).
// All site copy lives here, so it can be edited without touching layout code.
// Tone rules: plain, modest, no superlatives, no stats-as-flex, no em dashes.

export const CONTACT_EMAIL = "hello@loystudiolab.com";

export const NAV = [
  { id: "what-we-do", label: "What we do" },
  { id: "how-we-work", label: "How we work" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
];

export const LAYERS = {
  loy: {
    name: "Loy",
    short: "The two of us",
    line: "Mariana and Ramón. Design, systems and code under one roof.",
  },
  studio: {
    name: "Studio",
    short: "Work with clients",
    line: "Your organization, your problem, solved properly and handed over.",
  },
  lab: {
    name: "Lab",
    short: "Our own experiments",
    line: "Tools we build for problems we hit ourselves. Still open, still changing.",
  },
};

export const HERO = {
  eyebrow: "Design and technology studio in Oslo",
  title: "We design and build the digital tools small organizations run on.",
  lead:
    "LoyStudioLab is two siblings, Mariana and Ramón Loy. We help community organizations and local businesses replace the group chat, the spreadsheet and the paper folder with websites, apps and systems that fit how they actually work.",
  primary: "Tell us what you're working on",
  secondary: "See the work",
  proof: {
    label: "In use today",
    text: "OSF HUB, the app the crew at Oslo Skatehall and SKUR13 use to run the parks.",
    slug: "osf-hub",
  },
};

export const SERVICES_INTRO = {
  title: "Four kinds of work, often in the same project.",
  lead:
    "Most projects start with one question: how does this place actually run today? What we make follows from the answer.",
};

export const SERVICES = [
  {
    key: "tools",
    title: "Operational tools",
    tagline: "From group chat to one system.",
    body:
      "Internal apps for shifts, checklists, handbooks, cash logs and the daily routines that keep a place open. Built around the people doing the work, on the phones they already carry.",
    goodFor: "Venues, associations, small teams that work in shifts.",
    example: { label: "OSF HUB", slug: "osf-hub" },
  },
  {
    key: "web",
    title: "Websites",
    tagline: "Say clearly what you do.",
    body:
      "Sites for organizations and local businesses that need to explain what they do, who it is for and how to get in touch. Accessible, quick to load and easy for you to keep up to date.",
    goodFor: "Clubs, nonprofits, shops, small studios.",
  },
  {
    key: "mapping",
    title: "Service design and mapping",
    tagline: "See the whole system first.",
    body:
      "Interviews, workshops and gigamaps that put your whole organization on one wall: people, tools, money and rules. Useful on its own, and the ground for anything we build after.",
    goodFor: "Boards and managers about to change how things work.",
  },
  {
    key: "brand",
    title: "Brand and motion",
    tagline: "Identity that holds up in use.",
    body:
      "Visual identities, small design systems and short motion pieces, such as looping animations for the screens in a shop.",
    goodFor: "Brands and venues that need to look like themselves everywhere.",
    example: { label: "Arla Foods for Coop OBS", slug: "arla-coop-obs" },
  },
];

export const AI_NOTE = {
  label: "About AI",
  text:
    "We use AI every day, as a working tool. It helps us prototype sooner and build real, working software on a small-studio budget. It does not replace talking to the people who will use what we make.",
};

export const PROCESS_INTRO = {
  title: "A clear process, adjusted to each project.",
  lead:
    "Every project is anchored in the Double Diamond: open up to understand, narrow down to decide, and then do it again for the solution. Around it we use what the project needs, from systems mapping in the tradition of Donella Meadows to service design and the human-centred principles of Don Norman.",
};

export const STEPS = [
  {
    phase: "Discover",
    title: "Map what is really there",
    body:
      "We talk to the people involved, look at the tools already in use and draw the whole system. This is often where the real problem shows up.",
  },
  {
    phase: "Define",
    title: "Agree on what matters first",
    body:
      "Together we choose the problem worth solving first and write down what done looks like, in plain words.",
  },
  {
    phase: "Develop",
    title: "Build early, test with real people",
    body:
      "We prototype quickly, with AI as part of the toolkit, and test with the people who will use it. Feedback is about something real, not a drawing.",
  },
  {
    phase: "Deliver",
    title: "Hand over something you can run",
    body:
      "You get a working tool, documentation in plain language, and us close by while it settles into daily use.",
  },
];

export const TRIAD = {
  title: "Every service has three parts. We design all three.",
  items: [
    { name: "People", body: "Everyone who uses, runs or is affected by the service." },
    { name: "Props", body: "The things involved: screens, forms, signs, the app itself." },
    { name: "Process", body: "The routines and rules that make it work on an ordinary Tuesday." },
  ],
};

export const WORK_INTRO = {
  title: "Studio work, and what we build in the Lab.",
  lead:
    "Studio is where we work on your problem. Lab is where we solved our own first, and some of what we learn there ends up in Studio work.",
};

export const CASES = [
  {
    slug: "osf-hub",
    layer: "studio",
    title: "OSF HUB",
    client: "Oslo Skateboardforening (OSF)",
    kind: "Operational tool",
    year: "2026",
    role: "Service design, UX and UI, development",
    status: "In daily use",
    summary:
      "The operating app the crew use every day to run two indoor skateparks: shifts, opening and closing routines, the handbook, cash and incident logs, in one place.",
    context:
      "Oslo Skateboardforening runs Oslo Skatehall and SKUR13, two indoor parks open to everyone, with a small staff and a rotating crew. The daily running of the parks lived in paper sheets, chat threads and people's memory. Information got lost between shifts, and new crew had to learn everything by asking.",
    did: [
      "Mapped how a shift actually runs, from unlocking the door to counting the till, together with the crew.",
      "Designed a phone-first app in Norwegian, made for use at the front desk with one free hand.",
      "Opening and closing routines that follow the park's real hours, which differ on weekdays and weekends.",
      "A handbook where every guide shows a preview of its first page, so the crew find the right one quickly.",
      "Daily cash and incident logs that reach the people responsible on the same day.",
      "An overview for admins: approvals, training and the state of each park.",
    ],
    now:
      "The crew at both parks use OSF HUB daily. A note left at the end of one shift is waiting for whoever opens the next day, and the handbook is one tap away instead of in a binder.",
    methods: ["Gigamapping", "Crew interviews", "Shadowing shifts", "Rapid prototyping", "AI-assisted development"],
  },
  {
    slug: "arla-coop-obs",
    layer: "studio",
    title: "Arla Foods for Coop OBS",
    client: "Arla Foods",
    kind: "In-store motion",
    year: "2025",
    role: "Motion design and adaptation",
    status: "Delivered",
    summary:
      "Flat brand posters for Starbucks, Cocio and Castello turned into short vertical loops for the screens in Coop OBS stores.",
    context:
      "Arla Foods needed its campaign posters to work on the vertical screens at the point of sale in Coop OBS stores. A static poster on a screen easily looks like a screen that has stopped working, and shoppers walk past.",
    did: [
      "Adapted flat 2D brand assets to the 9:16 screen format.",
      "Animated them with parallax, ambient movement and calm pacing.",
      "Built seamless loops of 6 to 10 seconds with no visible cut, so the screen never looks like it restarts.",
      "Kept the product as the focal point, with motion in a supporting role.",
    ],
    now:
      "A set of loops delivered as vertical MP4 files, ready for in-store screens, including Cocio Coconut and Starbucks Summer Escape.",
    methods: ["Motion design", "Format adaptation", "Seamless looping"],
    external: {
      label: "Full case with the loops on Mariana's portfolio",
      href: "https://mariana.loystudiolab.com/work/coop-obs-motion",
    },
  },
  {
    slug: "snapticket",
    layer: "lab",
    title: "SnapTicket",
    client: "Our own",
    kind: "Receipts and invoices",
    year: "2026",
    role: "Co-founded by Mariana and Ramón",
    status: "Live in Mexico",
    summary:
      "An app for freelancers and small businesses in Mexico. Take a photo of a receipt, and SnapTicket reads it, separates the VAT and helps you request the official invoice.",
    context:
      "For two years Mariana kept the books for a family construction company in Mexico, in spreadsheets she built herself. She learned how easily receipts go missing, and how much work it is to request, collect and check every official invoice (factura) by hand.",
    did: [
      "Capture: take a photo of a receipt, or type the expense in plain words.",
      "Review: the app reads the shop, date, total, VAT, tax ID and receipt number, and says whether it can be invoiced.",
      "Invoice: request the factura by email or through the shop's own portal, then check it against the tax authority (SAT) when it arrives.",
      "Fill in your tax details once, from your tax certificate, and export expenses for your accountant.",
    ],
    now:
      "SnapTicket is live on iPhone and the web, built for Mexico's tax rules and made in Tulum. It is also a good example of how the Lab works: a problem we lived with first, then a tool.",
    methods: ["Lived experience", "Product design", "Receipt scanning", "iPhone and web"],
    // Real screens from the app (from snapticket.loystudiolab.com). The app UI is in Spanish.
    screens: [
      {
        src: "/work/snapticket/capture.webp",
        caption: "Capture. A photo of the receipt, or one sentence typed in.",
        alt: "SnapTicket chat screen explaining the four steps, with a camera button and a field for typing an expense.",
      },
      {
        src: "/work/snapticket/expense.webp",
        caption: "Review. Shop, total and VAT, and whether it can be invoiced.",
        alt: "Expense detail for a mechanic's receipt of 2,320 pesos, marked as invoiceable, with the status of its invoice request.",
      },
      {
        src: "/work/snapticket/invoices.webp",
        caption: "Invoice. Requested, received and checked with the SAT.",
        alt: "Invoices screen listing invoices still to arrive and invoices already validated.",
      },
    ],
    external: {
      label: "Visit snapticket.loystudiolab.com",
      href: "https://snapticket.loystudiolab.com/",
    },
  },
  {
    slug: "kine-os",
    layer: "lab",
    title: "Kine OS",
    client: "Our own",
    kind: "Internal tool",
    year: "Ongoing",
    role: "Built by Ramón and Mariana",
    status: "In use internally",
    summary:
      "A tool for getting a new idea off the ground fast, with its own spending kept in check automatically.",
    context:
      "We start many small experiments. Each one needs the same groundwork before it can be tested, and each one can quietly cost money if nobody is watching.",
    did: [
      "Turned our repeated setup work into one tool that takes an idea to a first working version.",
      "Added limits that stop spending on their own when an experiment goes over its budget.",
      "Made it possible to pause an experiment and pick it up later where it stopped.",
    ],
    now:
      "We use Kine OS for our own experiments. Parts of what we learn from it shape how we set up client projects.",
    methods: ["Systems design", "Automation", "AI agents"],
  },
];

export const ABOUT = {
  title: "Two siblings, one studio.",
  lead:
    "LoyStudioLab is Mariana and Ramón Loy. One of us starts with people and systems, the other with code and infrastructure. Most of the work happens where the two meet.",
  founders: [
    {
      name: "Mariana Loy",
      focus: "Design and systems",
      bio:
        "Systemic and service designer. Master's in design from OsloMet (2025), with the thesis Reimagining SKUR13, an experience design study of an Oslo skatepark. Maps how an organization really works before anything gets drawn.",
      link: { label: "mariana.loystudiolab.com", href: "https://mariana.loystudiolab.com" },
    },
    {
      name: "Ramón Loy",
      focus: "Technology and AI",
      bio:
        "Builds the AI and technical systems underneath what we make. Before LoyStudioLab he founded Spidermonchis, a content channel about sports and extreme sports.",
      // PLACEHOLDER: Ramón's personal link is not decided yet.
      link: null,
    },
  ],
  values: [
    { name: "Functional honesty", body: "Nothing on the page that is not doing a job." },
    { name: "Accessible by default", body: "Designed for the person who never asked for design." },
    { name: "Structured playfulness", body: "Rigour in the structure, room to play inside it." },
    { name: "Systems over symptoms", body: "We look for the cause before we fix the surface." },
  ],
};

export const CONTACT = {
  title: "Tell us what you're working with.",
  lead:
    "Even if it is just \"our organization runs on a group chat and a spreadsheet\". That is a normal place to start.",
  next: [
    "We read every message ourselves and reply within a few working days.",
    "If it sounds like a fit, we suggest a short call to understand the situation.",
    "Then we send a simple proposal: what we would do, how long it takes and what it costs.",
  ],
  reasons: [
    { value: "New project", hint: "You have something you want made or fixed." },
    { value: "Collaboration", hint: "You want to work on something together." },
    { value: "General question", hint: "Anything else." },
  ],
};
