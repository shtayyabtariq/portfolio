export type Project = {
  slug: string;
  title: string;
  category: string;
  role: string;
  /** Team work is labelled as such on the card and in the case study. */
  team: boolean;
  technologies: string[];
  summary: string;
  problem: string;
  /** What made the problem harder than it looked. Featured cases only. */
  insight?: string;
  built: string[];
  result: string;
  featured: boolean;
  /** One line that sums up the case, shown in lists and the case header. */
  highlight?: string;
  flow?: Flow;
};

export type Flow = {
  steps: { name: string; does: string }[];
  /** What the system does when something is missing, unsure or wrong. */
  safeguard: string;
};

export const profile = {
  name: "Tayyab Tariq",
  fullName: "Muhammad Tayyab Tariq",
  // TODO: set this to your real deployed domain — used for canonical URL,
  // OpenGraph/Twitter share links, sitemap host, and JSON-LD.
  siteUrl: "https://tayyabtariq.com",
  place: "Lahore, Pakistan",
  timezone: "UTC+5",
  title: "Forward Deployed Engineer",
  email: "shtayyabtariq@gmail.com",
  phone: "+92 323 4900410",
  phoneHref: "tel:+923234900410",
  whatsapp: "https://wa.me/923234900410",
  linkedin: "https://www.linkedin.com/in/tayyab-tariq/",
  github: "https://github.com/shtayyabtariq",
  resume: "/resume.pdf",
  credentials: [
    { name: "Azure AI Apps and Agents Developer Associate", from: "Microsoft Certified, AI-103" },
    { name: "Azure AI Fundamentals", from: "Microsoft Certified, AI-900" },
    { name: "MS Computer Science, award pending", from: "University of the Punjab (PUCIT)" },
    { name: "BS Computer Science, 2017", from: "University of the Punjab (PUCIT)" },
  ],
  /** Shown in the availability badge. Set to "" to hide the badge. */
  availability: "Available for new work",
  /**
   * Headshot for the About page. Drop a square image at this public path
   * (e.g. public/portrait.jpg). If the file is missing it is hidden gracefully.
   */
  headshot: "/portrait.jpg",
  headline: "I work with your team, find the real problem, and ship the system that fixes it.",
  intro:
    "I’m Tayyab Tariq, a Forward Deployed Engineer with nine years in production software. I build the application, data, integrations and AI a problem needs, then get it running in the tools your team already uses.",
  metaDescription:
    "Tayyab Tariq is a Forward Deployed Engineer, available as a contractor or consultant. Software, data, integrations and AI, from the first conversation to production.",
  primaryAction: "Discuss your project",
  secondaryAction: "See the work",
  contact:
    "Tell me what is slow, broken or missing. A few lines are enough to start, and you don’t need a finished specification.",
};

/** Skills shown in the hero panel, grouped by category. */
export const skillGroups = [
  { label: "AI engineering", skills: ["Agentic AI", "LLM apps & RAG", "Document AI"] },
  { label: "Cloud & DevOps", skills: ["Cloud computing", "DevOps", "CI/CD", "Microservices", "Scaling"] },
  { label: "Data & backend", skills: ["Data & search", "Caching", "APIs & integrations"] },
  { label: "Product & delivery", skills: ["Full-stack delivery", "Automation & CRM"] },
  { label: "Security", skills: ["Cyber security", "Auth & SSO"] },
];

export const stats = [
  { value: "9 years", label: "Across production software — front end, data and AI" },
  { value: "5 engineers", label: "Led on a Microsoft engagement, through Lumovy" },
  { value: "~10M", label: "Link records made searchable" },
  { value: "~500K", label: "Analytics records recovered with an on-demand Spark job" },
  { value: "~1,500/day", label: "Orders run through an automated fulfillment system" },
  { value: "46 engineers", label: "Ship on a deployment pipeline I built and maintain" },
];

/**
 * Logo wall — real engagements, ordered by recognizability. Each renders as a
 * styled wordmark by default. To use a real logo, drop the file in
 * public/logos/ and set `src` (e.g. "/logos/microsoft.svg"); `name` stays as
 * the alt text. Keep this list honest — only teams actually delivered for.
 */
export const clients: { name: string; src?: string; note?: string }[] = [
  // Microsoft uses the built-in four-square mark; the rest use fetched logos.
  { name: "Microsoft", note: "through Lumovy" },
  { name: "Solutions Loft", src: "/logos/solutions-loft.png" },
  { name: "Octacer", src: "/logos/octacer.png" },
  { name: "Tekyard Medical", src: "/logos/tekyard.png" },
  { name: "Metadort", src: "/logos/metadort.png" },
];

/**
 * The AI-engineering spotlight — the differentiating specialty, pulled to the
 * top of the homepage. Items link to their full case studies.
 */
export const aiEngineering = {
  title: "AI engineering, built to be trusted",
  intro:
    "I design AI systems that know their limits. They cite their sources, hand off to a person when unsure, and get checked before anything ships.",
  cert: "Microsoft Certified: Azure AI Engineer (AI-103) and Azure AI Fundamentals (AI-900).",
  items: [
    {
      slug: "pull-request-reviewer",
      title: "An AI code reviewer",
      note: "Confirms each finding against the real diff before it posts a comment. The merge stays with a person.",
      status: "Deployed",
    },
    {
      slug: "bilingual-retail-assistant",
      title: "A bilingual WhatsApp assistant",
      note: "Helps shoppers in Arabic and English, and routes complaints and refunds to staff.",
      status: "Live",
    },
    {
      slug: "application-document-checks",
      title: "Document AI with a human backstop",
      note: "Checks uploads live across five fields and four document types, then defers to a reviewer when unsure.",
      status: "Live",
    },
  ],
};

export const keySkills = [
  {
    title: "Scalable products",
    description:
      "I take a product from first version to one that holds up as data, users and teams grow: search, caching, APIs and staged releases.",
    proof: "About ten million link records, searchable",
    slug: "enterprise-short-links",
  },
  {
    title: "AI Dev Factory",
    description:
      "I design and build AI agent workflows that plan, write, review and test code, with checks at each step and a person approving the merge.",
    proof: "An AI code reviewer, built and deployed",
    slug: "pull-request-reviewer",
  },
  {
    title: "AI assistants and automation",
    description:
      "I turn manual work into assistants and workflows connected to your CRM, payments, documents and messaging, with a handoff to staff when needed.",
    proof: "A WhatsApp assistant in Arabic and English",
    slug: "bilingual-retail-assistant",
  },
  {
    title: "Customer-facing delivery",
    description:
      "I work with the people who have the problem, turn it into a clear plan, and lead the work through release and production support.",
    proof: "A vehicle damage platform, built with client stakeholders",
    slug: "automotive-saas",
  },
];

export const problems = [
  { ask: "We can’t see where each client stands", slug: "coaching-sales-automation" },
  { ask: "Customers message us in two languages", slug: "bilingual-retail-assistant" },
  { ask: "We have millions of records and can’t search them", slug: "enterprise-short-links" },
  { ask: "The wrong documents keep getting through", slug: "application-document-checks" },
];

/**
 * Hobbies carousel. Drop a photo at each `img` path (public/hobbies/…) to
 * replace the placeholder tile; missing images fall back gracefully.
 */
export const hobbies: { title: string; blurb: string; img: string; icon: "game" | "cricket" }[] = [
  { title: "Cricket", blurb: "Weekend tape-ball matches", img: "/hobbies/cricket.jpg", icon: "cricket" },
  { title: "Tekken 8", blurb: "PlayStation", img: "/hobbies/tekken.jpg", icon: "game" },
  { title: "GTA 6", blurb: "PlayStation", img: "/hobbies/gta.jpg", icon: "game" },
  { title: "PlayStation", blurb: "When the build is green", img: "/hobbies/playstation.jpg", icon: "game" },
];

export const steps = [
  {
    title: "Discover",
    description:
      "I follow the work as it happens today and find where it breaks, before proposing a tool.",
  },
  {
    title: "Build",
    description:
      "I build the smallest version that solves the real case: an app, an API, a workflow or an assistant.",
  },
  {
    title: "Integrate",
    description:
      "I connect it to the CRM, payments, documents and data your team already relies on.",
  },
  {
    title: "Deploy",
    description:
      "I test it with realistic cases, plan for failures, and release it in controlled stages.",
  },
  {
    title: "Hand over",
    description:
      "I support it in production and leave documentation, so your team can run it without me.",
  },
];

export const capabilities = [
  {
    title: "Full-stack products",
    description: "Customer-facing apps, admin panels and the APIs behind them.",
    tools: ["C# / .NET", "React", "TypeScript", "Angular", "SQL Server"],
  },
  {
    title: "AI assistants and document AI",
    description:
      "Assistants that answer from real sources, check documents, and pass to a person when they should.",
    tools: ["OpenAI", "Copilot Studio", "Voiceflow", "OCR"],
  },
  {
    title: "Automation and CRM",
    description:
      "Sales, contracts, payments and onboarding joined into one process your team can follow.",
    tools: ["n8n", "HubSpot", "GoHighLevel", "DocuSign", "Stripe"],
  },
  {
    title: "Data and search",
    description: "Search over large record sets, caching, and jobs that recover missing data.",
    tools: ["Azure AI Search", "Redis", "Synapse / Spark", "Python", "Supabase"],
  },
  {
    title: "Cloud and releases",
    description: "Build pipelines, containers and staged rollouts with approvals.",
    tools: ["Azure", "AWS", "AKS", "Docker", "Azure DevOps", "GitHub Actions"],
  },
];

export const engagements = [
  {
    title: "Contractor",
    lead: "You have a team and need a senior engineer inside it.",
    points: [
      "I join your team, tools and release process",
      "I take ownership of a product area, or lead the engineers on it",
      "Best for ongoing product, platform or integration work",
    ],
  },
  {
    title: "Consultant",
    lead: "You have a problem and need someone to own the solution.",
    points: [
      "We agree the problem, the scope and what “done” means",
      "I build it, deploy it and hand it over with documentation",
      "Best for a defined automation, AI assistant or internal tool",
    ],
  },
];

export const about = [
  "I’m a software engineer who likes being close to the problem. The request that reaches an engineer is often a summary of the real issue, so I start with the people doing the work and how they do it today.",
  "I began in 2017 with Unity and mobile apps. Since then I have worked on rental, commerce, property and automotive products, led a team of five on a Microsoft engagement, and built AI and automation systems around everyday business processes.",
  "That range is why Forward Deployed Engineering suits me. Few customer problems are only a front-end, data or AI problem, and I can carry one across all of those layers.",
];

export const principles = [
  {
    title: "Understand before building",
    text: "On a WhatsApp assistant, testing showed that “help me order” and “where is my order?” need opposite answers. Details like that decide whether people trust a system.",
  },
  {
    title: "Keep a person in charge",
    text: "When a document check is unsure, the file goes to a reviewer. When a request needs an individual decision, it goes to staff.",
  },
  {
    title: "Make it traceable",
    text: "Your team should be able to see what happened and why, whether that is a deal that moved stage or a finding in a report.",
  },
  {
    title: "Leave it reusable",
    text: "A campaign page built for one neighborhood became a setup the client could configure for the next.",
  },
];

export type Role = {
  period: string;
  company: string;
  role: string;
  summary: string;
  points: string[];
  current?: boolean;
};

export const experience: Role[] = [
  {
    period: "June 2023 – present",
    company: "Microsoft, through Lumovy",
    role: "Senior Software Engineer II and team lead, contract",
    summary: "Enterprise short-link platform and web release engineering.",
    points: [
      "Lead five engineers across design, planning, code review, releases and production support.",
      "Built incremental indexing that makes about ten million link records searchable.",
      "Proposed and built a Spark job that recovered about 500,000 missing analytics records across ten days.",
      "Moved the link management app from Angular to React, and replaced stored credentials with managed identities.",
      "Moved about 50 release pipelines to YAML and maintained staged Kubernetes rollouts across four regions.",
      "Built a shared deployment pipeline used by 46 engineers for more than 1,000 runs.",
    ],
    current: true,
  },
  {
    period: "2026 – present",
    company: "Octacer",
    role: "Project manager, contract",
    summary: "Managing delivery while staying hands-on with the product.",
    points: [],
    current: true,
  },
  {
    period: "Nov 2022 – Dec 2023",
    company: "Solutions Loft",
    role: "Senior software engineer",
    summary:
      "Vehicle damage assessment platform and background services. Part-time from June 2023.",
    points: [
      "Worked with client stakeholders to turn requirements into sprint work and releases.",
      "Led web and API development, including the administration panel and single sign-on.",
      "Organized training files for the machine learning engineers.",
      "Supported acceptance testing, deployment and production issues.",
    ],
  },
  {
    period: "May – Nov 2022",
    company: "Tekyard Medical",
    role: "Senior software engineer",
    summary: "Built an internal inventory application and connected eBay orders to it.",
    points: [],
  },
  {
    period: "Jan 2021 – Apr 2022",
    company: "Freelance",
    role: "Software engineer",
    summary: "Commerce, property and subscription systems.",
    points: [
      "Automated ordering and tracking between retail marketplaces and wholesale suppliers, at about 1,500 orders a day.",
    ],
  },
  {
    period: "Sep 2018 – Dec 2020",
    company: "Octacer",
    role: "Software engineer",
    summary: "Rental platform and product features.",
    points: [
      "Built scheduled rate updates, seasonal pricing and the staff admin panel.",
      "Helped build guest checkout, identity checks and reservation tracking.",
      "Improved bulk search with stored procedures and in-memory caching.",
    ],
  },
  {
    period: "Jun 2017 – Jul 2018",
    company: "Metadort",
    role: "Unity and mobile developer",
    summary: "Unity 3D games and mobile apps, published to the Android and iOS stores.",
    points: [],
  },
];

export const projects: Project[] = [
  {
    slug: "coaching-sales-automation",
    title: "One record from booked call to paying client",
    category: "Automation and CRM",
    role: "Automation engineer",
    team: false,
    technologies: ["HubSpot", "n8n", "DocuSign", "Stripe", "Node.js", "Playwright"],
    summary:
      "Connected a coaching firm’s bookings, contracts, payments and onboarding, so the team can follow each client in a single HubSpot deal.",
    problem:
      "Bookings, contracts and payments lived in separate tools. The team had to piece together where each client stood, and discounts and installment plans made that harder.",
    insight:
      "A meeting, a signature and a payment are three different events. Treat them as one, and a client can be welcomed too early or invoiced twice.",
    built: [
      "HubSpot as the central record, with a main n8n workflow passing each event to a smaller one",
      "Deals created from bookings, with duplicate checks",
      "Payment amounts filled in from the chosen program, keeping negotiated discounts",
      "DocuSign signature status and Stripe payment updates written back to the deal",
      "Email notifications, onboarding steps and reporting",
    ],
    result:
      "Deal creation was verified with a real booking, pricing rules were tested across program and discount combinations, and the contract flow passed end to end. The team can see which event caused each change to a deal.",
    featured: true,
    highlight: "Every client in one deal, from booking to payment",
    flow: {
      steps: [
        { name: "Booking", does: "A call is booked and checked for duplicates" },
        { name: "HubSpot deal", does: "Holds the program, price and any discount" },
        { name: "DocuSign", does: "Sends back the signature status" },
        { name: "Stripe", does: "Updates the payment on the deal" },
        { name: "Onboarding", does: "Starts from the same record" },
      ],
      safeguard:
        "Booking, signature and payment stay separate events, so no client is welcomed or invoiced too early.",
    },
  },
  {
    slug: "bilingual-retail-assistant",
    title: "A WhatsApp shopping assistant in Arabic and English",
    category: "AI assistants",
    role: "AI engineer and workflow designer",
    team: false,
    technologies: [
      "WhatsApp Cloud API",
      "OpenAI",
      "n8n",
      "Voiceflow",
      "Supabase",
      "Airtable",
      "ElevenLabs",
    ],
    summary:
      "Built and deployed an assistant that helps fragrance shoppers choose products in Arabic or English, and passes sensitive requests to staff.",
    problem:
      "Shoppers message in two languages, for product advice, orders, complaints and refunds. Each needs a different answer, and some need a person.",
    insight:
      "“Can you help me order?” and “Where is my order?” share a keyword but need opposite responses. Testing caught the assistant asking a new shopper for an order number.",
    built: [
      "WhatsApp messaging connected to product search and per-customer conversation memory",
      "Saudi Arabic phrasing and checks on each response",
      "Handoff rules for complaints, refunds and service hours",
      "Paired tests in both languages, including whether product claims had a source",
    ],
    result:
      "The assistant was deployed with product guidance and a clear route to staff. The order mix-up became a permanent pair of test cases.",
    featured: true,
    highlight: "Live in Arabic and English, with handoff to staff",
    flow: {
      steps: [
        { name: "WhatsApp", does: "A shopper writes in Arabic or English" },
        { name: "Intent", does: "Separates “help me order” from “where is my order?”" },
        { name: "Product search", does: "Uses the conversation so far" },
        { name: "Response checks", does: "Confirms claims have a source" },
        { name: "Reply", does: "Goes back in the shopper’s language" },
      ],
      safeguard: "Complaints, refunds and individual decisions go to a person.",
    },
  },
  {
    slug: "enterprise-short-links",
    title: "Search and ownership for about ten million links",
    category: "Data and search",
    role: "Contract engineer and team lead",
    team: false,
    technologies: [
      "C#",
      ".NET",
      "React",
      "TypeScript",
      "Azure AI Search",
      "Redis",
      "Azure Functions",
      "Synapse",
    ],
    summary:
      "Led five engineers on an enterprise short-link platform, covering search, redirects, link ownership and recovery of missing analytics.",
    problem:
      "Editors needed to find a link, see who owned it and change it. Visitors needed the redirect to be fast. The team also needed a way to repair gaps in analytics.",
    insight:
      "Managing links and following them are different workloads. Serving both from the same database query would make each harder to maintain.",
    built: [
      "Incremental indexing for about ten million records, searchable by key and short name",
      "Redis caching for redirects, with database fallback",
      "Ownership claims and daily tenant limits, across the API and React interface",
      "An on-demand Python and Spark job that recovered about 500,000 missing records across ten days",
    ],
    result:
      "Editors gained search and ownership controls, and the team can recover selected dates of analytics with a repeatable job. I also ran design, planning, reviews and releases.",
    featured: true,
    highlight: "About ten million records, searchable by key or name",
    flow: {
      steps: [
        { name: "Link records", does: "About ten million, always changing" },
        { name: "Incremental indexing", does: "Picks up each change" },
        { name: "Azure AI Search", does: "Looks up a key or short name" },
        { name: "Editor", does: "Finds, claims and updates the link" },
      ],
      safeguard: "Redirects run on their own path through Redis, and fall back to the database.",
    },
  },
  {
    slug: "automotive-saas",
    title: "The operations side of a vehicle damage platform",
    category: "Full-stack products",
    role: "Team lead and full-stack engineer",
    team: false,
    technologies: ["ASP.NET Core", "Angular", "SQL Server", "AWS", "S3"],
    summary:
      "Worked with client stakeholders to build the administration panel, single sign-on and file storage behind a damage assessment product.",
    problem:
      "Several organizations shared one platform. Estimators handled jobs, administrators managed orders and users, and machine learning engineers needed large sets of files.",
    insight:
      "These groups needed different views of the same work, so access and file organization mattered as much as the screens.",
    built: [
      "APIs and an Angular administration panel for orders and users",
      "Single sign-on across the applications",
      "File organization across S3 for machine learning training work",
      "Sprint plans drawn from client requirements, plus acceptance testing and production support",
    ],
    result:
      "Organizations could manage their own work, and the machine learning team had an organized source of training data.",
    featured: true,
    highlight: "One platform for several organizations",
    flow: {
      steps: [
        { name: "Client requirements", does: "Turned into sprint work" },
        { name: "Admin panel", does: "Orders, users and organizations" },
        { name: "APIs", does: "Shared by the web applications" },
        { name: "S3 storage", does: "Files organized by purpose" },
        { name: "ML engineers", does: "Get training files they can use" },
      ],
      safeguard: "Single sign-on controls access across the applications.",
    },
  },
  {
    slug: "community-lead-capture",
    title: "A lead funnel that can be reused in each neighborhood",
    category: "Automation and CRM",
    role: "GoHighLevel developer",
    team: false,
    technologies: ["GoHighLevel", "CRM workflows", "API testing"],
    summary:
      "Built a campaign page and CRM workflow for a home-services team, then made it configurable and launched it for a second neighborhood.",
    problem:
      "The team needed residents to choose services, enter an address and give consent, with each lead reaching the right community and sales team.",
    insight:
      "Copying a page also copies its hidden settings. A missed value could send new leads to the wrong campaign, phone number or team.",
    built: [
      "The campaign page and enquiry form",
      "A workflow that tags the lead, sets its community, opens an opportunity and routes it by business hours",
      "Settings for phone number, community, campaign tag and image, in place of fixed values",
      "API tests of the full path",
    ],
    result:
      "In the end-to-end test, a new enquiry appeared as a sales opportunity within five seconds. The same setup was then used for a second neighborhood.",
    featured: true,
    highlight: "Enquiry to sales opportunity in five seconds, in testing",
    flow: {
      steps: [
        { name: "Campaign page", does: "Services, address and consent" },
        { name: "CRM workflow", does: "Tags the lead and sets its community" },
        { name: "Opportunity", does: "Opens at the first sales stage" },
        { name: "Routing", does: "Follows business hours" },
        { name: "Sales team", does: "Gets the lead for its area" },
      ],
      safeguard:
        "Phone number, community and campaign are settings, so nothing hidden is copied to the next page.",
    },
  },
  {
    slug: "application-document-checks",
    title: "Catching the wrong document before it is submitted",
    category: "Document AI",
    role: "Octacer team project",
    team: true,
    technologies: ["React", "TypeScript", "n8n", "OCR", "Azure", "Docker", "GitHub Actions"],
    summary:
      "Added live document checks to an application form for UAE farm owners, with feedback in English and Arabic while they fill it in.",
    problem:
      "Applicants upload identity cards, title deeds and powers of attorney. A wrong or blurred file could go unnoticed until a reviewer opened the application days later.",
    insight:
      "Strict automatic rejection would also block people with valid documents. The check had to help applicants without having the final say.",
    built: [
      "Text extraction and document-type checks on every upload",
      "Rules and a language model to spot unreadable, mismatched or sample files",
      "A clear reason, in English and Arabic, when a file fails",
      "A route to manual review after repeated failures or a timeout",
    ],
    result:
      "The checks went live across five upload fields and four document types. Reviewers can tell verified, overridden and skipped files apart.",
    featured: true,
    highlight: "Live across five fields and four document types",
    flow: {
      steps: [
        { name: "Upload", does: "An applicant adds a file" },
        { name: "Text extraction", does: "Reads the document" },
        { name: "Type check", does: "Rules and a language model compare it" },
        { name: "Feedback", does: "Explains a problem in English or Arabic" },
        { name: "Submit", does: "The reviewer sees each file’s status" },
      ],
      safeguard: "After repeated failures or a timeout, the file goes to manual review.",
    },
  },
  {
    slug: "azure-release-engineering",
    title: "Safer releases for shared web components",
    category: "Cloud and releases",
    role: "Contract software and DevOps engineer",
    team: false,
    technologies: [
      "Azure DevOps",
      "YAML",
      "Docker",
      "AKS",
      "PowerShell",
      "Azure Storage",
      ".NET Framework",
    ],
    summary:
      "Moved about 50 classic pipelines to YAML and supported staged Kubernetes releases across four regions.",
    problem:
      "One shared component can break several sites at once. Teams needed to know what was in each release and when it was safe to move to the next region.",
    built: [
      "YAML pipelines, reviewed alongside the code",
      "A Docker build that combines assets from several repositories and publishes them together",
      "Staged AKS rollouts with approvals, and automated cluster upgrades",
      "CodeQL and BinSkim security checks, and a .NET Framework upgrade from 4.5.1 to 4.8.1",
    ],
    result:
      "Teams could review pipeline changes, ship a consistent set of assets and control each release by region.",
    featured: false,
  },
  {
    slug: "pull-request-reviewer",
    title: "An AI code reviewer that checks its own comments",
    category: "Developer tools",
    role: "Internal project, built and deployed",
    team: false,
    technologies: ["C#", ".NET 8", "GitHub Actions", "Claude Code"],
    summary:
      "Built a shared pull-request reviewer that confirms each AI finding against the real change before posting it.",
    problem:
      "Developers stop trusting an automated reviewer when it comments on unrelated lines, repeats itself or describes the wrong version of the code.",
    built: [
      "Shared review instructions, with automatic and manual runs",
      "A .NET app that checks file paths and line references against the change",
      "Inline comments, suggested fixes and a summary, without duplicates on repeat runs",
    ],
    result:
      "Supported repositories share one review process, and the merge decision stays with a person.",
    featured: false,
  },
  {
    slug: "marketplace-fulfillment",
    title: "Automated ordering between marketplaces and suppliers",
    category: "Integrations",
    role: "Freelance software engineer",
    team: false,
    technologies: ["REST APIs", "Marketplace integrations", "Order processing"],
    summary: "Automated order placement and tracking for about 1,500 orders a day.",
    problem:
      "Shoppers bought on marketplaces such as Walmart and Amazon, while suppliers such as Sam’s Club and BJ’s fulfilled the orders. Tracking details had to find their way back.",
    built: [
      "Order placement from the marketplace to the wholesale supplier",
      "Tracking updates returned to the original marketplace order",
    ],
    result: "Orders and tracking moved between systems automatically, at about 1,500 orders a day.",
    featured: false,
  },
  {
    slug: "rental-operations",
    title: "Rental rates, bookings and payments kept in sync",
    category: "Full-stack products",
    role: "Developer and team lead",
    team: false,
    technologies: ["ASP.NET Core", "SQL Server", "Jira", "Webhooks", "Stripe", "Nginx"],
    summary:
      "Worked across a rental platform, from staff rate management to guest checkout and reservation tracking.",
    problem:
      "Rates changed by season, property data came from several sources, and enquiries arrived through partner sites. Staff had to keep it all connected.",
    built: [
      "Scheduled rate updates, seasonal pricing and an admin panel",
      "Guest checkout, identity checks and a reservation view",
      "Sales enquiries sent to Jira, and a separate booking flow for external enquiries",
    ],
    result:
      "Staff could manage listings and rates and follow each enquiry. Guests could pay and track their reservations.",
    featured: false,
  },
  {
    slug: "due-diligence-reports",
    title: "Due diligence with a source behind every finding",
    category: "Document AI",
    role: "Octacer team project",
    team: true,
    technologies: ["Passport OCR", "Identity extraction", "Screening", "PDF reporting"],
    summary:
      "Combined passport checks, screening and reporting into one review process for an Irish company-formation firm.",
    problem:
      "Analysts moved between identity documents, public lists, court records and news, then copied findings by hand. It was hard to show later what had been checked.",
    built: [
      "Passport data extraction, with machine-readable zone and expiry checks",
      "Screening results grouped by political exposure, sanctions and litigation",
      "Context and a source link on each finding, with a PDF report for approval",
    ],
    result:
      "An analyst can go from a possible match to its source and then to a finished report, and makes the final decision.",
    featured: false,
  },
  {
    slug: "copilot-source-workflows",
    title: "Copilot assistants that say when they can’t read a source",
    category: "AI assistants",
    role: "Team project",
    team: true,
    technologies: ["Copilot Studio", "SharePoint", "Workflow automation"],
    summary:
      "Assistants for interview questions, job descriptions and newsletters, working from company files and web pages.",
    problem:
      "If an assistant can’t open a file, a polished but invented summary looks just like a real one.",
    built: [
      "Separate paths for SharePoint files and web links",
      "A clear message when a source is restricted",
      "Drafts that users can revise without starting again",
    ],
    result: "Users get a draft based on the source, or an explanation of why it could not be read.",
    featured: false,
  },
  {
    slug: "recruitment-copilot",
    title: "From résumé attachment to structured candidate profile",
    category: "AI assistants",
    role: "Internal project, built and deployed",
    team: false,
    technologies: ["n8n", "OpenAI", "PDF and DOCX extraction"],
    summary:
      "Turns PDF and Word résumés into structured data that recruiters can match to a job and ask questions about.",
    problem:
      "Every résumé is laid out differently, so recruiters had no consistent starting point for review.",
    built: [
      "Text extraction and structured candidate data, using OpenAI in n8n",
      "Job matching and recruiter notifications",
      "A chat interface for questions about a résumé",
    ],
    result:
      "Intake, matching, notifications and résumé questions run as one internal workflow, with recruiters making the decisions.",
    featured: false,
  },
  {
    slug: "property-sales-management",
    title: "Property sales, from first enquiry to final installment",
    category: "Full-stack products",
    role: "Full-stack software engineer",
    team: false,
    technologies: ["Angular", "Firebase", "ASP.NET Core", "SQL Server"],
    summary:
      "Linked sales and accounts systems for an apartment development, with payment plans of five or eight years.",
    problem:
      "Sales staff needed to know who to follow up with. Accounts staff needed to know what was agreed, what was due and what had been paid.",
    built: [
      "A CRM for Facebook enquiries, sales assignment and daily follow-ups",
      "Unit inventory, custom installment plans, transactions and invoices",
      "Balance and account reporting",
    ],
    result:
      "Enquiries could be tracked through to a sale, and each contract’s payment plan could drive its invoices.",
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const moreProjects = projects.filter((project) => !project.featured);

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
