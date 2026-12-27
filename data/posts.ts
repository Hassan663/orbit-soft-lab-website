export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  film: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  content: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "how-to-scope-an-mvp",
    film: "software",
    title: "How to Scope an MVP Without Losing What Matters",
    excerpt: "A practical framework for deciding what goes into your first release, and what can wait.",
    category: "Product Strategy",
    readTime: "6 min read",
    content: [
      { type: "p", text: "Every founder wants to launch quickly, but an MVP that is too thin fails to prove anything. The goal is not the smallest product possible. It is the smallest product that tests your most important assumption." },
      { type: "h2", text: "Start with the riskiest assumption" },
      { type: "p", text: "Write down what must be true for your business to work. Usually one assumption is both critical and uncertain. Your MVP exists to test that one thing." },
      { type: "h2", text: "Map the core journey" },
      { type: "p", text: "Identify the single path a user takes to get value. Everything on that path is in scope. Everything else is a candidate for later." },
      { type: "ul", items: ["Sign up and onboarding", "The one action that delivers value", "A way to measure success", "A simple feedback channel"] },
      { type: "quote", text: "If you are not embarrassed by some part of your first release, you probably waited too long. If you are embarrassed by the core journey, you launched too early." },
      { type: "h2", text: "Set a time box" },
      { type: "p", text: "Fix the timeline and let scope flex. Eight to twelve weeks is enough for most MVPs when the scope is focused on learning." },
    ],
  },
  {
    slug: "design-systems-that-scale",
    film: "design",
    title: "Design Systems That Actually Scale",
    excerpt: "Why most design systems stall after version one, and how to build one your team keeps using.",
    category: "Design",
    readTime: "8 min read",
    content: [
      { type: "p", text: "A design system is a product, not a project. Teams that treat it as a one time deliverable end up with a beautiful Figma file nobody trusts six months later." },
      { type: "h2", text: "Start from real screens" },
      { type: "p", text: "Audit your existing product before designing new components. The patterns you already use repeatedly are your first components." },
      { type: "h2", text: "Tokens before components" },
      { type: "p", text: "Color, spacing, typography and radius tokens create consistency faster than any button library. They also make theming and dark mode far easier." },
      { type: "ul", items: ["Name tokens by purpose, not value", "Keep the palette small", "Document when to use each component", "Version your system like code"] },
      { type: "h2", text: "Give it an owner" },
      { type: "p", text: "Someone needs to review contributions, publish updates and talk to the teams using the system. Without ownership, drift is inevitable." },
    ],
  },
  {
    slug: "practical-ai-for-operations",
    film: "ai",
    title: "Practical AI for Everyday Operations",
    excerpt: "Five places AI saves real time in business operations today, without a research team.",
    category: "AI & Automation",
    readTime: "7 min read",
    content: [
      { type: "p", text: "The most valuable AI projects are rarely the flashiest. They remove repetitive work that quietly eats hours every week." },
      { type: "h2", text: "Where AI helps most" },
      { type: "ul", items: ["Summarizing long documents and email threads", "Extracting data from invoices and forms", "Drafting first replies to support tickets", "Classifying and routing incoming requests", "Answering internal questions from your knowledge base"] },
      { type: "h2", text: "Keep a human in the loop" },
      { type: "p", text: "For anything customer facing or high value, design a review step. It builds trust, catches errors and creates data to improve the system." },
      { type: "quote", text: "Measure AI projects in hours saved and errors avoided, not in how impressive the demo looked." },
    ],
  },
  {
    slug: "nextjs-performance-checklist",
    film: "website",
    title: "A Next.js Performance Checklist for 2026",
    excerpt: "The checks worth running on a Next.js site before launch to keep Core Web Vitals green.",
    category: "Engineering",
    readTime: "5 min read",
    content: [
      { type: "p", text: "A slow site loses people before they read a word. These are the checks to run before every launch." },
      { type: "h2", text: "Rendering" },
      { type: "ul", items: ["Prefer static generation for marketing pages", "Keep client components small and leaf level", "Stream slow data with Suspense"] },
      { type: "h2", text: "Assets" },
      { type: "ul", items: ["Serve responsive, modern image formats", "Self host or preconnect to fonts", "Audit third party scripts ruthlessly"] },
      { type: "h2", text: "Measure in the field" },
      { type: "p", text: "Lab scores are a start, but real user monitoring shows what your customers actually experience on their devices and networks." },
    ],
  },
  {
    slug: "security-basics-for-startups",
    film: "security",
    title: "Security Basics Every Startup Should Cover",
    excerpt: "A short list of security practices that prevent the most common and costly incidents.",
    category: "Security",
    readTime: "6 min read",
    content: [
      { type: "p", text: "Most security incidents at early stage companies come from a handful of preventable mistakes. Covering the basics removes most of the risk." },
      { type: "h2", text: "The essentials" },
      { type: "ul", items: ["Enforce multi factor authentication everywhere", "Use a secrets manager, never commit keys", "Apply least privilege access in the cloud", "Keep dependencies updated automatically", "Back up data and test restores"] },
      { type: "h2", text: "Make it a habit" },
      { type: "p", text: "Security works best as part of everyday development: code review checklists, automated scanning in CI and a short quarterly review." },
    ],
  },
  {
    slug: "working-with-a-product-studio",
    film: "process",
    title: "What to Expect When Working With a Product Studio",
    excerpt: "How engagements are structured, what you need to prepare, and how to get the most value.",
    category: "Company",
    readTime: "4 min read",
    content: [
      { type: "p", text: "Hiring a product studio is a big decision. Knowing what to expect makes the partnership smoother from day one." },
      { type: "h2", text: "Before kickoff" },
      { type: "p", text: "Gather what you already know: goals, users, existing research and any technical constraints. Nominate one decision maker on your side." },
      { type: "h2", text: "During the project" },
      { type: "p", text: "Expect weekly check ins, regular demos and a shared board where you can see progress at any time. Give feedback early, it is always cheaper than late changes." },
      { type: "h2", text: "After launch" },
      { type: "p", text: "Launch is the beginning. Plan for a support window, measure how users respond and agree on the next set of improvements together." },
    ],
  },
];
