export const SITE = {
  name: "Orbit SoftLab",
  tagline: "Orbit Your Vision",
};

/**
 * Placeholders (team, phone, email, offices, open roles) are shown on previews only,
 * so the team can see where real details go. On the live site they are hidden
 * until the real details are filled in below.
 */
export const SHOW_PLACEHOLDERS = process.env.VERCEL_ENV !== "production";

/* ---------- Fill these in ---------- */

type Detail = { label: string; value: string | null; href?: string; hint: string };

export const contactDetails: Detail[] = [
  { label: "Email", value: null, hint: "The inbox your team reads every day" },
  { label: "Phone", value: null, hint: "With country code, and WhatsApp if you use it" },
  { label: "UAE office", value: null, hint: "Full address as clients should see it" },
  { label: "Pakistan office", value: null, hint: "Full address as clients should see it" },
];

export type Member = { role: string; about: string; name: string | null; photo: string | null; linkedin?: string };

export const team: Member[] = [
  { role: "Leadership", about: "Sets direction and stays close to every client.", name: null, photo: null },
  { role: "Engineering", about: "Builds the web, mobile and backend work.", name: null, photo: null },
  { role: "Design", about: "Shapes flows, screens and design systems.", name: null, photo: null },
  { role: "Delivery", about: "Keeps scope, dates and people in step.", name: null, photo: null },
];

export type Job = { title: string; type: string; location: string };
export const jobs: Job[] = [];

/** Real profile links only. An empty list hides the row. */
export const socials: { label: string; href: string }[] = [];

/* ---------- Services ---------- */

export type Item = { title: string; text: string };
export type QA = { q: string; a: string };
export type IconName = "code" | "pen" | "phone" | "globe" | "bot" | "lock";

export type Service = {
  slug: string;
  film: string;
  icon: IconName;
  title: string;
  short: string;
  headline: string;
  lead: string;
  includes: Item[];
  receive: string[];
  steps: Item[];
  tech: string[];
  faqs: QA[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    film: "software",
    icon: "code",
    title: "Custom Software",
    short: "Internal tools, portals, ERPs and CRMs built around the way your team already works.",
    headline: "Software shaped around your business",
    lead: "Off the shelf tools make your team work their way. We study how your people do the job, then build the system that fits, piece by piece.",
    includes: [
      { title: "Business systems", text: "ERP, CRM, stock, orders, HR and finance in one place" },
      { title: "Customer and vendor portals", text: "Orders, invoices, documents and support without phone calls" },
      { title: "Integrations", text: "Payments, accounting, maps, WhatsApp and the systems you keep" },
      { title: "Roles and permissions", text: "Each person sees what they need, and changes are recorded" },
      { title: "Live dashboards", text: "Everyone reads the same numbers at the same time" },
      { title: "Legacy upgrades", text: "Old systems rebuilt in stages while the business keeps running" },
    ],
    receive: ["The working system", "Source code and documentation", "Automated tests", "Training for your team"],
    steps: [
      { title: "Map the work", text: "We sit with the people who do the job and write down how it really happens." },
      { title: "Agree the plan", text: "You see the modules, the order we build them in and what each one costs." },
      { title: "Build in parts", text: "Each part goes into use on its own, so you get value before the end." },
      { title: "Hand over", text: "We move your data, train the team and stay close during the first weeks." },
    ],
    tech: ["TypeScript", "React", "Next.js", "Node.js", "Python", "PostgreSQL", "MongoDB", "Docker", "AWS"],
    faqs: [
      { q: "Can you work with the systems we already have?", a: "Yes. We connect to existing databases, ERPs and third party services, and can replace old parts one at a time." },
      { q: "Who owns the source code?", a: "You do. Ownership is written into the project agreement, and the code and documentation are handed to you." },
      { q: "How do you price a custom system?", a: "We break the scope into milestones and price each one, so you know what you are paying for before it starts." },
    ],
    related: ["construction-site-platform", "digital-wallet"],
  },
  {
    slug: "ui-ux-design",
    film: "design",
    icon: "pen",
    title: "UI/UX Design",
    short: "Research, flows and polished screens that people understand the first time they open them.",
    headline: "Screens that make sense at first glance",
    lead: "We start with what people are trying to get done, sketch the shortest way there, and test it before a line of code is written.",
    includes: [
      { title: "User research", text: "Interviews and usability tests with the people who will use it" },
      { title: "Flows and wireframes", text: "The structure agreed before anyone picks a color" },
      { title: "Web and mobile screens", text: "Every state designed, including empty, loading and error" },
      { title: "Clickable prototypes", text: "Something to put in front of users, investors or your board" },
      { title: "Design systems", text: "Shared components so the product stays consistent as it grows" },
      { title: "Arabic and right to left", text: "Layouts that read naturally in both directions" },
    ],
    receive: ["Organized Figma files", "A clickable prototype", "A component library", "Notes for your developers"],
    steps: [
      { title: "Listen", text: "We learn who uses the product, what they need and where they get stuck." },
      { title: "Structure", text: "Flows and wireframes settle what goes where." },
      { title: "Design", text: "We build the look, the components and every key screen." },
      { title: "Test and hand off", text: "Real people try it, we fix what confuses them, and developers get clean files." },
    ],
    tech: ["Figma", "FigJam", "Framer", "Lottie"],
    faqs: [
      { q: "Can you redesign only one part of our product?", a: "Yes. We can take a single flow, such as sign up or checkout, and match it to your current look." },
      { q: "Can you work from our existing brand?", a: "Yes. We use your logo, colors and type, and extend them where the product needs more." },
      { q: "Will our developers be able to build from it?", a: "Yes. Files include states, spacing and screen sizes, and our engineers review them before handoff." },
    ],
    related: ["ai-skincare-app", "early-learning-app"],
  },
  {
    slug: "mobile-app-development",
    film: "mobile",
    icon: "phone",
    title: "Mobile Apps",
    short: "iPhone and Android apps that open fast, work offline and feel at home on the device.",
    headline: "Apps that earn a place on the home screen",
    lead: "We plan, design and build for iPhone and Android together, with the backend, the admin panel and the store listing included.",
    includes: [
      { title: "One codebase, two stores", text: "Flutter or React Native, so both apps move together" },
      { title: "Native when it matters", text: "Swift and Kotlin for apps that push the device hard" },
      { title: "Offline and sync", text: "The app keeps working when the signal drops" },
      { title: "Payments and subscriptions", text: "Cards, wallets and in-app purchases" },
      { title: "Notifications, chat and maps", text: "Live features people expect from a modern app" },
      { title: "Bluetooth and connected devices", text: "Apps that talk to locks, chargers, wearables and sensors" },
    ],
    receive: ["iPhone and Android apps", "An admin panel", "Store listings and submission", "Source code"],
    steps: [
      { title: "Pick the core", text: "We choose the few things the first version has to do well." },
      { title: "Prototype", text: "You try the main flow on your own phone early on." },
      { title: "Build", text: "App and backend grow together, with a test build you can install as we go." },
      { title: "Launch", text: "We prepare the listings, submit to both stores and watch the first days closely." },
    ],
    tech: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Node.js"],
    faqs: [
      { q: "Should we go native or cross platform?", a: "Cross platform suits most products and costs less to maintain. We suggest native when an app leans heavily on the camera, sensors or graphics." },
      { q: "Do you handle the store submission?", a: "Yes. The apps are published on your own developer accounts, and we deal with the review questions." },
      { q: "Can you take over an app someone else started?", a: "Yes. We begin with a code review, tell you what we found, then agree what to fix first." },
    ],
    related: ["home-services-app", "ev-charging-app"],
  },
  {
    slug: "website-development",
    film: "website",
    icon: "globe",
    title: "Websites",
    short: "Company sites, online stores and web apps that load quickly and are easy to update.",
    headline: "Websites that load fast and get replies",
    lead: "Most visitors decide in seconds. We build sites that open quickly, say clearly what you do and make the next step obvious.",
    includes: [
      { title: "Company websites", text: "Designed for your business, in English, Arabic or both" },
      { title: "Online stores", text: "Shopify or custom, with local and international payments" },
      { title: "Web applications", text: "Logins, dashboards and tools that run in the browser" },
      { title: "Easy editing", text: "Your team changes pages and products without a developer" },
      { title: "Search ready", text: "Clean structure, fast pages and proper titles from day one" },
      { title: "Hosting and care", text: "Security updates, backups and small changes after launch" },
    ],
    receive: ["The live website", "An editor for your team", "Analytics set up", "Source code"],
    steps: [
      { title: "Plan the pages", text: "We agree what each page has to say and what a visitor should do next." },
      { title: "Design", text: "You see the real layout for computer and phone before we build." },
      { title: "Build", text: "We connect the editor, load the content and tune the speed." },
      { title: "Go live", text: "Old addresses are redirected, forms are tested and search engines are told." },
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Shopify", "WordPress", "Vercel"],
    faqs: [
      { q: "Can we update the site ourselves?", a: "Yes. We set up an editor for the parts you want to change and show your team how to use it." },
      { q: "Will we lose our Google ranking when we switch?", a: "We keep your page addresses where we can and redirect the rest, which protects most of what you have built up." },
      { q: "Can you move our content for us?", a: "Yes. Text, pictures and products are moved over as part of the project." },
    ],
    related: ["watch-store", "construction-site-platform"],
  },
  {
    slug: "ai-automation",
    film: "ai",
    icon: "bot",
    title: "AI and Automation",
    short: "Assistants and automations that answer customers, read documents and clear routine work.",
    headline: "Hand the routine work to AI",
    lead: "Replies, data entry, sorting, chasing. We find the task that eats the most hours, build an assistant for it and keep a person in charge of the decisions.",
    includes: [
      { title: "Customer assistants", text: "Answer questions on your website, app and WhatsApp, in English and Arabic" },
      { title: "Company knowledge", text: "Ask a question and get an answer from your own documents, with the source" },
      { title: "Document reading", text: "Invoices, receipts, contracts and forms turned into clean data" },
      { title: "Workflow automation", text: "Your tools connected, so work moves without copy and paste" },
      { title: "AI inside your product", text: "Search, suggestions and assistants added to the software you sell" },
      { title: "Human approval", text: "A person signs off anything sensitive before it goes out" },
    ],
    receive: ["A working assistant", "Clear limits on what it can do", "Quality checks you can read", "Training for your team"],
    steps: [
      { title: "Choose one task", text: "We look for work that is frequent, slow and easy to check." },
      { title: "Try it on real examples", text: "A small version runs on your own data, so you can judge the answers." },
      { title: "Connect it", text: "It joins the tools your team already uses, with permissions in place." },
      { title: "Keep it honest", text: "We measure the mistakes, fix them and widen the job when it is ready." },
    ],
    tech: ["Python", "Claude", "OpenAI", "LangChain", "n8n", "FastAPI", "PostgreSQL"],
    faqs: [
      { q: "Will our data be used to train public models?", a: "We choose providers and settings that keep business data out of model training, and we show you the terms before you decide." },
      { q: "What if the assistant gets something wrong?", a: "It will at times, so we set limits, show sources and send uncertain cases to a person." },
      { q: "Do we need a technical team to run it?", a: "No. You get simple controls, and we can look after the technical side." },
    ],
    related: ["ai-skincare-app", "home-services-app"],
  },
  {
    slug: "cybersecurity",
    film: "security",
    icon: "lock",
    title: "Cybersecurity",
    short: "Testing, fixes and safer setups for your apps, cloud accounts and data.",
    headline: "Find the gaps before anyone else does",
    lead: "We test your systems the way an attacker would, with your permission, then help you close what we find in order of risk.",
    includes: [
      { title: "Penetration testing", text: "Websites, mobile apps, APIs and networks" },
      { title: "Cloud review", text: "Access, encryption, logging and backups checked and tightened" },
      { title: "Secure code review", text: "Your code read for security flaws, including code written with AI" },
      { title: "Compliance preparation", text: "Policies and evidence for ISO 27001, SOC 2 and GDPR audits" },
      { title: "Incident planning", text: "Who does what, and how you recover, agreed before you need it" },
      { title: "Team training", text: "Practical habits for developers and office staff" },
    ],
    receive: ["A report in plain language", "Fixes in order of risk", "A retest after the fixes", "A plan for the next year"],
    steps: [
      { title: "Agree the scope", text: "Written permission, what is in, what is off limits and when we test." },
      { title: "Test", text: "We look for ways in and record exactly how we found them." },
      { title: "Fix", text: "We repair issues with your team or guide your developers." },
      { title: "Check again", text: "We retest and give you a clean final report." },
    ],
    tech: ["OWASP", "Burp Suite", "Snyk", "Cloudflare", "AWS Security Hub"],
    faqs: [
      { q: "Will testing disturb our live systems?", a: "We agree times and methods in advance and use a test copy where there is one." },
      { q: "Do you fix what you find?", a: "Yes, if you want us to. We can also work alongside your own developers." },
      { q: "How often should we test?", a: "Once a year is a good minimum, and again after any major release." },
    ],
    related: ["digital-wallet", "smart-building-app"],
  },
];

/* ---------- Work ---------- */

/**
 * These projects were built by PERI Studios and are shown by type.
 * Set WORK_LABEL to "concept" to show them as concept projects with no mention of PERI.
 */
export const WORK_LABEL: "peri" | "concept" = "peri";
export const workCredit = WORK_LABEL === "peri" ? "Built by PERI Studios" : "Concept project";

export const workFilters = ["All", "Mobile", "Web", "AI", "Connected devices"] as const;
export type WorkFilter = (typeof workFilters)[number];

export type Project = {
  slug: string;
  image: string;
  title: string;
  field: string;
  filters: Exclude<WorkFilter, "All">[];
  line: string;
  problem: string;
  built: Item[];
  tech: string[];
  services: string[];
};

export const projects: Project[] = [
  {
    slug: "digital-wallet",
    image: "pj-wallet",
    title: "Digital wallet with ID checks",
    field: "Fintech",
    filters: ["Mobile"],
    line: "Open an account, pass the ID check, then send money and pay bills from one balance.",
    problem: "People are asked for identity documents before they have seen what the app can do, so each step has to explain itself. A payment can also stop halfway, and the balance still has to be right.",
    built: [
      { title: "ID check at sign up", text: "Short steps, each with a clear result" },
      { title: "Wallet", text: "One balance and everything that changes it" },
      { title: "Transfers", text: "Money sent between users inside the app" },
      { title: "Bill payments", text: "Amount, fee and arrival time shown before confirming" },
      { title: "History", text: "Full details for every payment" },
    ],
    tech: ["Flutter", "Node.js", "ID check API"],
    services: ["mobile-app-development", "ui-ux-design"],
  },
  {
    slug: "ev-charging-app",
    image: "pj-ev",
    title: "EV charging app",
    field: "Mobility",
    filters: ["Mobile", "Connected devices"],
    line: "Find a free charger, start the session and pay, all from the phone.",
    problem: "A bay that shows as free and is not wastes a driver's time and battery. The app, the charger and the payment have to agree before anything starts, and it all happens outdoors in bright light.",
    built: [
      { title: "Station search", text: "A map and a list of places to charge" },
      { title: "Live availability", text: "Which bays are free right now" },
      { title: "Charging sessions", text: "Start, follow and stop from the phone" },
      { title: "Payments", text: "Pay for each session in the app" },
      { title: "Charger link", text: "Status comes straight from the station" },
    ],
    tech: ["Flutter", "Node.js", "IoT"],
    services: ["mobile-app-development", "ui-ux-design"],
  },
  {
    slug: "home-services-app",
    image: "pj-services",
    title: "Home services marketplace",
    field: "Booking",
    filters: ["Mobile"],
    line: "Book a visit, follow the provider on the way, then pay and leave a review.",
    problem: "Customers want to know who is coming and when. Providers want steady bookings without phone calls. Both sides need to see the same job at the same moment.",
    built: [
      { title: "Booking and scheduling", text: "Pick a service, a time and an address" },
      { title: "Live tracking", text: "See the provider on the way" },
      { title: "Chat", text: "Questions stay with the booking" },
      { title: "Payments and reviews", text: "Paid and rated in the app" },
      { title: "Provider tools", text: "Jobs, availability and earnings" },
    ],
    tech: ["Flutter", "Node.js", "Firebase"],
    services: ["mobile-app-development", "custom-software-development"],
  },
  {
    slug: "construction-site-platform",
    image: "pj-site",
    title: "Construction site platform",
    field: "Business software",
    filters: ["Web"],
    line: "Schedule, crew, tasks and budget for a building project on one screen.",
    problem: "Site teams, managers and the office often work from different lists. When the schedule moves, the people affected are the last to hear.",
    built: [
      { title: "Schedule", text: "Phases and dates on a shared timeline" },
      { title: "Crew planning", text: "Who is on site and on what task" },
      { title: "Progress", text: "Work done against work planned" },
      { title: "Budgets", text: "Spending followed as it happens" },
      { title: "Team messages", text: "Updates kept with the project" },
    ],
    tech: ["React", "Node.js", "MongoDB"],
    services: ["custom-software-development", "website-development"],
  },
  {
    slug: "ai-skincare-app",
    image: "pj-skin",
    title: "AI skincare app",
    field: "AI",
    filters: ["AI", "Mobile"],
    line: "Take a photo, read your skin in plain words and follow a simple routine.",
    problem: "Lighting and cameras vary, so the app has to help people take a usable photo first. It is a beauty tool, so the wording must never sound like a diagnosis.",
    built: [
      { title: "Skin analysis", text: "A vision model reads the photo" },
      { title: "Suggestions with reasons", text: "Products matched to the result" },
      { title: "Virtual try-on", text: "See a product on your own face" },
      { title: "Routines", text: "What to use, in which order and when" },
    ],
    tech: ["Python", "TensorFlow", "Flutter"],
    services: ["ai-automation", "mobile-app-development"],
  },
  {
    slug: "smart-building-app",
    image: "pj-building",
    title: "Smart building control",
    field: "Connected devices",
    filters: ["Mobile", "Connected devices"],
    line: "Call the elevator, open the door and set the lights from one phone.",
    problem: "Nobody wants a loading screen at their own front door. Devices restart and drop off, and residents, security and technicians each need different access.",
    built: [
      { title: "Elevator control", text: "Call it before you reach it" },
      { title: "Door access", text: "Opened directly over Bluetooth" },
      { title: "Lighting", text: "Each space controlled on its own" },
      { title: "Admin panel", text: "Roles with their own permissions" },
      { title: "Live status", text: "What is on, off or not responding" },
    ],
    tech: ["Flutter", "Node.js", "Bluetooth", "MQTT"],
    services: ["mobile-app-development", "custom-software-development"],
  },
  {
    slug: "early-learning-app",
    image: "pj-learning",
    title: "Early learning app",
    field: "Education",
    filters: ["Mobile"],
    line: "Playful lessons for young children, with progress for parents and teachers.",
    problem: "Young children cannot read instructions, so the lesson has to show them what to do. Parents and teachers need a quick view of how each child is doing.",
    built: [
      { title: "Game-like lessons", text: "Short activities with instant feedback" },
      { title: "Progress reports", text: "What a child has practiced and learned" },
      { title: "Messages", text: "Parents and teachers in one thread" },
    ],
    tech: ["React Native", "Node.js", "MongoDB"],
    services: ["mobile-app-development", "ui-ux-design"],
  },
  {
    slug: "watch-store",
    image: "pj-store",
    title: "Luxury watch store",
    field: "E-commerce",
    filters: ["Web"],
    line: "A premium catalogue with live stock and a secure checkout.",
    problem: "Buyers at this price want detail and calm, and stock is often a single piece. The store has to feel considered and never sell the same watch twice.",
    built: [
      { title: "Catalogue", text: "Large pictures and full specifications" },
      { title: "Stock management", text: "Availability that stays correct" },
      { title: "Secure checkout", text: "Card payments through Stripe" },
    ],
    tech: ["React", "Node.js", "Stripe"],
    services: ["website-development", "ui-ux-design"],
  },
];

/* ---------- Process ---------- */

/** `at` is the moment in process.mp4 when the capsule passes that gate, from 0 to 1. */
export const processSteps = [
  {
    title: "Discover",
    at: 0.16,
    text: "We learn what you are trying to change and who it affects.",
    details: "A few conversations, a look at the tools you use today and a clear statement of the problem. If software is not the answer, this is where we say so.",
    outputs: ["Goals in your own words", "Who uses it and when", "What success looks like"],
  },
  {
    title: "Plan",
    at: 0.32,
    text: "Scope, order and price are agreed before work begins.",
    details: "We turn the problem into features, put them in order and split the work into milestones. Each one has a price and something you can see at the end of it.",
    outputs: ["Feature list in order", "Technical outline", "Milestones and prices"],
  },
  {
    title: "Design",
    at: 0.47,
    text: "You click through the product before it is built.",
    details: "Flows first, then screens, then a prototype on your own phone or laptop. Changes are cheap here, so this is the time to make them.",
    outputs: ["Flows and wireframes", "Finished screens", "Clickable prototype"],
  },
  {
    title: "Build",
    at: 0.63,
    text: "Working software in short rounds, with a demo each time.",
    details: "We build in small pieces, test as we go and show you the real thing regularly. You always have a link you can open.",
    outputs: ["Regular demos", "Tested code", "A test version you can use"],
  },
  {
    title: "Launch and look after",
    at: 0.78,
    text: "We go live with you and stay for what comes next.",
    details: "Final checks, the move to live, and a close watch on the first days. After that we fix, improve and add, at the pace you choose.",
    outputs: ["Launch checklist", "Monitoring", "Support plan"],
  },
];

export const workingWithUs: Item[] = [
  { title: "You see it as it grows", text: "A working link from early on, so progress is something you can click." },
  { title: "Prices before work", text: "Every milestone is priced and agreed first. Changes are quoted before they start." },
  { title: "One team", text: "The people who plan it also design it, build it and look after it." },
  { title: "It belongs to you", text: "Code, designs and accounts are handed over and stay yours." },
];

/* ---------- FAQ ---------- */

export const faqs: QA[] = [
  { q: "How long does a project take?", a: "It depends on the scope. After the first conversations you get a plan with dates for each milestone, and we tell you early if anything moves." },
  { q: "How much does it cost?", a: "We price by milestone once the scope is clear. Tell us your budget range and we will say honestly what fits inside it." },
  { q: "Do you work with clients outside the UAE and Pakistan?", a: "Yes. We work remotely in English, with calls at a time that suits both sides." },
  { q: "Can you improve something we already have?", a: "Yes. We review the product or code first, tell you what we found and agree what is worth changing." },
  { q: "What happens after launch?", a: "We can stay on for fixes, updates and new features, or hand everything to your own team with documentation." },
];

export const budgetRanges = ["Under $5,000", "$5,000 to $15,000", "$15,000 to $50,000", "Over $50,000", "Not sure yet"];

/* ---------- About ---------- */

export const values: Item[] = [
  { title: "Craft", text: "Details people never mention but always feel: speed, spacing, wording, the empty screen." },
  { title: "Straight talk", text: "Clear prices, real progress and early warning when something slips." },
  { title: "Ownership", text: "We treat a problem in your product as ours until it is solved." },
  { title: "Partnership", text: "We share what we know, so your team is stronger when we leave." },
];

export const careersValues: Item[] = [
  { title: "Small teams", text: "You see the whole product, from the first sketch to the first user." },
  { title: "Clear writing", text: "Decisions are written down, so work does not wait on a meeting." },
  { title: "Time to focus", text: "Long blocks for real work, with calls kept short." },
  { title: "Room to learn", text: "New tools are tried on real problems, together." },
];

/* ---------- Navigation ---------- */

export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = [
  { heading: "Services", links: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Process", href: "/process" },
      { label: "Careers", href: "/careers" },
      { label: "Insights", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];
