export type Project = {
  slug: string;
  title: string;
  category: string;
  role: string;
  technologies: string[];
  summary: string;
  challenge: string;
  contribution: string;
  outcome: string;
  featured: boolean;
};

export const profile = {
  name: "Tayyab Tariq",
  fullName: "Muhammad Tayyab Tariq",
  place: "Lahore, Pakistan",
  role: "Contractor and consultant",
  company: "Lumovy",
  companyRole: "Non-FTE at Microsoft",
  email: "shtayyabtariq@gmail.com",
  phone: "+92 323 4900410",
  phoneHref: "tel:+923234900410",
  linkedin: "https://www.linkedin.com/in/tayyab-tariq/",
  github: "https://github.com/shtayyabtariq",
  companyUrl: "https://octacer.com",
  education: "BS Computer Science, University of the Punjab (PUCIT), 2017",
  credential: "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
  headline: "Nine years of software that has to hold up after the demo.",
  intro:
    "I am a full-stack engineer. I take a product from the interface through the API, the data, and the release. The work is Microsoft .NET, React, and cloud systems, including AI that had to be tested against a real failure.",
  primaryAction: "Request a contract or a consultancy",
  secondaryAction: "View selected work",
  contact:
    "I am available as a contractor or as a consultant. Write with the engagement, the stack, and the dates. I will confirm whether I can take it.",
};

export const stats = [
  { value: "9 yrs", label: "Production software" },
  { value: "Full stack", label: "Interface, API, data, release" },
  { value: ".NET", label: "Web, desktop, and cloud" },
  { value: "Azure", label: "Cloud and AI apps" },
];

export const reel = [
  {
    src: "/reel/platforms.jpg",
    kicker: "Short links",
    title: "Five engineers. About ten million short links.",
  },
  {
    src: "/reel/product.jpg",
    kicker: "Web releases",
    title: "Pipelines and staged releases across four regions.",
  },
  {
    src: "/reel/automation.jpg",
    kicker: "Sales path",
    title: "A booked call, a signed contract, and a payment in one record.",
  },
  {
    src: "/reel/ai.jpg",
    kicker: "Retail assistant",
    title: "An Arabic and English assistant that can tell two kinds of order apart.",
  },
  {
    src: "/reel/stories.jpg",
    kicker: "Document checks",
    title: "The wrong file is caught while the form is still open.",
  },
  {
    src: "/reel/games.jpg",
    kicker: "Marketplace orders",
    title: "About 1,500 marketplace orders a day, into fulfillment and back.",
  },
];

export const expertise = [
  {
    title: "Full stack",
    description:
      "Contract work on the short-link platform (.NET, React, Azure), rental reservations, property installment plans, and the administration side of a vehicle-damage product.",
  },
  {
    title: "AI engineering",
    description:
      "Consulting builds: a bilingual WhatsApp assistant, document checks on an application form, a pull-request reviewer, and Copilot workflows that refuse a source they cannot read.",
  },
  {
    title: "Delivery",
    description:
      "Led five engineers on the Microsoft engagement through Lumovy. Project Manager at Octacer. At SolutionsLoft, turned client requirements into sprint work and a release.",
  },
];

export const aiEngineering = [
  {
    title: "Bilingual retail assistant",
    slug: "bilingual-retail-assistant",
    description: "Arabic and English on WhatsApp. A test caught “help me order” being treated as “where is my order.”",
  },
  {
    title: "Document checks",
    slug: "application-document-checks",
    description: "Five upload fields, four document types. A wrong or unreadable file is flagged in English and Arabic before submit.",
  },
  {
    title: "Pull-request reviewer",
    slug: "pull-request-reviewer",
    description: "An AI comment is checked against the actual diff before it is posted. The merge decision stays with the reviewer.",
  },
  {
    title: "Copilot source workflows",
    slug: "copilot-source-workflows",
    description: "Interview questions, job descriptions, and newsletters. If a SharePoint file is locked, the assistant says so instead of inventing a summary.",
  },
];

export const hobbies = [
  {
    title: "Games",
    image: "/reel/games.jpg",
    description: "I started by shipping games. I still build small interactive scenes.",
  },
  {
    title: "Visual stories",
    image: "/reel/stories.jpg",
    description: "Short sequences. The same discipline as a product: a start, a turn, and an end.",
  },
];

export const services = [
  {
    title: "AI development setup",
    description:
      "How the team writes, reviews, and ships with AI. The tools, the checks, and a named owner on every decision.",
  },
  {
    title: "Product setup",
    description: "The product around that setup. Screens, APIs, and a release the team can run.",
  },
  {
    title: "Automation setup",
    description: "CRM, payments, documents, or an assistant. One part of the build, not the whole offer.",
  },
];

export const about = [
  "Nine years of product work, from the first application I shipped to the platforms I work on now.",
  "The line of work is the same throughout. A product has to be designed, built, released, and supported. The scope grew from a single application to a team, and from a feature to the delivery of the whole product.",
];

export const aboutChapters = [
  {
    years: "2017–2018",
    title: "Applications",
    text: "Metadort. Unity and mobile applications. These were the first complete products I shipped.",
  },
  {
    years: "2018–2022",
    title: "Operating products",
    text: "Software engineer at Octacer, then independent work on commerce, property, and subscription systems. Each product had to carry a real transaction through to the record of it.",
  },
  {
    years: "2022–2023",
    title: "Senior engineering",
    text: "Tekyard, then SolutionsLoft. Inventory and marketplace integration, then automotive SaaS and background services.",
  },
  {
    years: "2023–present",
    title: "Microsoft platforms",
    text: "Contractor at Microsoft through Lumovy. Web releases and an enterprise short-link platform. I lead a team of five across APIs, search, analytics, and production support.",
  },
  {
    years: "Current",
    title: "Delivery and consulting",
    text: "Project Manager at Octacer, on contract. I am open to the next engagement as a contractor on a team, or as a consultant for AI-based development and product delivery.",
  },
];

export const experience = [
  {
    period: "June 2023 — now",
    summary: "Lumovy. Non-FTE at Microsoft. Enterprise link management and web platforms.",
  },
  {
    period: "2026",
    summary: "Project manager at Octacer. Delivery, and building the product.",
  },
  {
    period: "2022–2023",
    summary: "SolutionsLoft. Senior software engineer on automotive SaaS and background service tooling.",
  },
  { period: "2022", summary: "Tekyard. Senior software engineer on inventory and marketplace integration." },
  {
    period: "2021–2022",
    summary: "Freelance software engineer working on commerce, property and subscription systems.",
  },
  { period: "2018–2020", summary: "Octacer. Software engineer on rental systems and product features." },
  { period: "2017–2018", summary: "Metadort. Unity and mobile application development." },
];

export const projects: Project[] = [
  {
    slug: "coaching-sales-automation",
    title: "From a booked call to a paying client",
    category: "Business automation",
    role: "Automation engineer",
    technologies: ["HubSpot", "n8n Cloud", "DocuSign", "Stripe", "Gmail", "Node.js", "Playwright"],
    summary:
      "I connected a coaching firm’s sales process to contracts, billing and onboarding. The team could follow a client from a booked meeting through the next steps in one deal record.",
    challenge:
      "A meeting, a signed agreement and a payment are three different events. If the CRM treats them as interchangeable, a client can be welcomed too early or receive a second invoice. Discounts and installment plans make the handoffs harder to track.",
    contribution:
      "I used HubSpot as the central record and a main n8n workflow to route events to smaller workflows. Booking created a deal with duplicate checks. Program selection populated payment amounts while preserving negotiated discounts. DocuSign returned signature status, and Stripe events updated payment information. I also worked on Gmail notifications, onboarding and reporting.",
    outcome:
      "The team verified deal creation with a real booking and tested the amount rules against several program and discount combinations. The contract flow passed an end-to-end demonstration. Those checks made it possible to show which event caused each change to the deal.",
    featured: true,
  },
  {
    slug: "enterprise-short-links",
    title: "Managing millions of short links",
    category: "Cloud engineering",
    role: "Contract engineer and team lead",
    technologies: ["C#", ".NET", "Azure AI Search", "Redis", "Azure Functions", "React", "TypeScript", "Synapse"],
    summary:
      "I led a five-person team working on an enterprise short-link service. My work covered how people find and manage links, what happens when a visitor follows one, and how the team investigates missing analytics.",
    challenge:
      "An editor needs to find a link, understand who owns it and make a change. A visitor needs to reach the destination quickly. Treating those two activities as the same database query would make both paths harder to maintain.",
    contribution:
      "I implemented incremental indexing for roughly ten million link records, including lookup by key and short name. I worked on Redis caching and database fallback for redirects. On the management side, I added daily tenant limits and worked across the API, React interface and documentation so users could claim ownership of a link. I also built an on-demand Python and Spark job in Azure Synapse to reconcile missing telemetry by date.",
    outcome:
      "Editors gained search and ownership controls. The team could recover selected dates of analytics through a repeatable job. I coordinated design, task planning, reviews and releases alongside the implementation.",
    featured: true,
  },
  {
    slug: "bilingual-retail-assistant",
    title: "When “order” has two meanings",
    category: "Conversational AI",
    role: "AI engineer and workflow designer",
    technologies: ["n8n", "WhatsApp Cloud API", "Voiceflow", "OpenAI", "Supabase", "Airtable", "ElevenLabs"],
    summary:
      "I built and tested an Arabic and English WhatsApp assistant for fragrance shoppers. One of the most useful tests came from a customer who wanted help placing an order and was asked for an order number.",
    challenge:
      "A shopper asking “Can you help me order?” needs help choosing or buying a product. A shopper asking “Where is my order?” already has one. Routing both messages by keyword sends the first person into the wrong conversation.",
    contribution:
      "I connected messaging, product retrieval and conversation memory keyed to the customer’s phone number. I worked on Saudi Arabic phrasing, response validation and handoff rules for complaints, refunds and service hours. I tested similar messages in both languages and checked whether claims about ingredients, availability and delivery had a source.",
    outcome:
      "Testing exposed a concrete routing error and gave the team a pair of regression cases. The deployed assistant combined product guidance with a path to staff for requests that needed an individual decision.",
    featured: true,
  },
  {
    slug: "azure-release-engineering",
    title: "Releasing shared web components across regions",
    category: "Cloud engineering",
    role: "Contract software and DevOps engineer",
    technologies: ["Azure DevOps", "YAML", "Docker", "AKS", "PowerShell", "Azure Storage", ".NET Framework"],
    summary:
      "I migrated classic build and release pipelines to YAML and supported staged Kubernetes deployments across four regions. I also worked on the shared header and footer used across web properties.",
    challenge:
      "A shared component can break several sites at once. Teams needed to know which source produced a release, which assets belonged together and when to move to the next region. Older build agents and dependencies created additional maintenance work.",
    contribution:
      "For Universal Header and Footer, I brought artifacts from several repositories into a Docker build, published JavaScript and CSS to Azure Storage and upgraded .NET Framework from 4.5.1 to 4.8.1. For Store Web, I migrated pipelines, configured build and release agent pools and worked on staged AKS rollouts with approvals. I also automated cluster and scale-set upgrades and integrated CodeQL and BinSkim checks.",
    outcome:
      "Teams could review pipeline changes alongside code, produce a consistent set of shared assets and control deployment by region. On the product side, I implemented market-specific pricing for Xbox pages.",
    featured: false,
  },
  {
    slug: "application-document-checks",
    title: "Catching the wrong document during upload",
    category: "Document AI",
    role: "Octacer team case study",
    technologies: ["React", "TypeScript", "n8n", "OCR", "Azure", "Docker", "GitHub Actions"],
    summary:
      "Our team added bilingual document checks to an application for UAE farm owners. Applicants could correct a misplaced or unreadable file while they were still filling out the form.",
    challenge:
      "The final step asked for documents such as an identity card, title deed or power of attorney. An invoice in the identity field might go unnoticed until a reviewer opened the application days later. A rigid automated rejection could also prevent someone with a valid document from applying.",
    contribution:
      "The form sent each upload for text extraction and checks against the expected document type. Rules and a language model helped identify unreadable images, mismatched documents and obvious samples. The form returned a reason in English and Arabic. After repeated unsuccessful attempts, applicants could continue with a review flag. A timeout also routed the file to manual review.",
    outcome:
      "The case study records a live implementation across five fields and four document types. Reviewers could distinguish verified, overridden and skipped checks. The recorded examples include an invoice, a blurred image, a misplaced document and a correct upload.",
    featured: false,
  },
  {
    slug: "pull-request-reviewer",
    title: "Checking AI comments against the actual code change",
    category: "Developer tools",
    role: "Internal project, built and deployed",
    technologies: ["C#", ".NET 8", "GitHub Actions", "Claude Code", "JSON"],
    summary:
      "I built a shared pull-request reviewer that checks whether an AI-generated finding belongs to the proposed change before publishing a comment.",
    challenge:
      "Reviewers lose trust when an automated comment points to an unrelated line, repeats a finding or describes a different version of the code. A useful review bot needs to understand which revision it was asked to review.",
    contribution:
      "I centralized the review instructions and supported automatic and manual runs. The workflow checked out the intended revision and requested structured findings. The .NET application checked file paths and line references against the change before publishing inline comments, suggested fixes and a summary. Duplicate checks kept a repeated run from posting the same review again.",
    outcome:
      "Teams could apply a consistent review process across supported repositories. A developer could inspect the exact line and proposed fix in the pull request, with the merge decision left to the reviewer.",
    featured: false,
  },
  {
    slug: "community-lead-capture",
    title: "Turning a neighborhood enquiry into a CRM opportunity",
    category: "Business automation",
    role: "GoHighLevel implementation",
    technologies: ["GoHighLevel", "Funnels", "CRM workflows", "Custom fields", "API testing"],
    summary:
      "I built a reusable campaign page for a home-services team. A resident could choose services, enter an address and give consent. The sales team then received an opportunity tied to the right community.",
    challenge:
      "The first page worked for one neighborhood. Copying it without changing hidden values could attach new leads to the wrong campaign, use the wrong phone number or send a customer to the wrong team.",
    contribution:
      "I built and published the first page, connected the enquiry form and tested the automation through the API. The workflow applied five tags, set the community field, created a first-stage opportunity and triggered business-hours routing. I replaced fixed campaign values with settings for the phone number, community, campaign tag and service image, then used the setup for a second neighborhood.",
    outcome:
      "In the recorded end-to-end test, the opportunity appeared within five seconds. The second page showed that the underlying setup could be reused. This was a workflow test, separate from lead conversion or revenue performance.",
    featured: false,
  },
  {
    slug: "marketplace-fulfillment",
    title: "Following an order into fulfillment and back",
    category: "Commerce",
    role: "Freelance software engineer",
    technologies: ["REST APIs", "Order processing", "Marketplace integrations"],
    summary:
      "I automated order placement and tracking between retail marketplaces and wholesale suppliers. The system handled approximately 1,500 orders a day during the period recorded in my project history.",
    challenge:
      "The shopper purchased through a marketplace, but the supplier fulfilled the order elsewhere. A supplier confirmation alone left the original marketplace without the shipping information the customer expected.",
    contribution:
      "I connected the retail order flow to wholesale ordering and built the return path for tracking updates. The project connected marketplaces such as Walmart and Amazon with supplier sites including Sam’s Club and BJ’s. The important part of the integration was keeping the original order associated with its fulfillment information.",
    outcome:
      "Order placement and tracking updates could move between systems automatically. The daily figure describes the historical workload handled by the system. It does not estimate sales, profit or time saved.",
    featured: false,
  },
  {
    slug: "automotive-saas",
    title: "Building the administration side of a damage assessment platform",
    category: "SaaS",
    role: "Team lead and full-stack engineer",
    technologies: ["ASP.NET Core", "Angular", "SQL Server", "AWS", "S3"],
    summary:
      "I led development of web and API features for a vehicle damage assessment product. I worked with client stakeholders, application users and the team preparing data for machine learning.",
    challenge:
      "The platform served multiple organizations. An estimator needed to handle a job, an organization administrator needed to manage orders and users, and the engineering team needed to organize large sets of files for training work.",
    contribution:
      "I translated requirements into sprint deliverables, designed APIs and worked on the Angular administration panel. I implemented single sign-on across applications and organized files across S3 buckets for the machine learning engineers. I also supported acceptance testing, deployment and production issues.",
    outcome:
      "Organizations could manage their work through an administrative interface, and the machine learning team had an organized source of training data. The web, identity and storage work supported the broader estimation product.",
    featured: false,
  },
  {
    slug: "rental-operations",
    title: "Keeping rental rates and reservations in sync",
    category: "Commerce",
    role: "Developer and team lead",
    technologies: ["ASP.NET Core", "SQL Server", "Jira", "Webhooks", "Stripe", "Nginx"],
    summary:
      "I worked across the rental platform that staff used to maintain listings and the website guests used to search, pay and track a reservation. My work connected changing rates to the rest of the booking process.",
    challenge:
      "Property information came from multiple sources. Rates changed by season, enquiries could arrive through partner sites and some customers needed a separate quotation or payment link. Staff needed to keep those paths connected.",
    contribution:
      "I worked on scheduled rate synchronization, seasonal pricing and the admin panel. I moved long-running work into background tasks, integrated Jira for sales enquiries and helped build the customer-facing checkout, identity checks and reservation view. I led work on a separate booking flow for external enquiries and documented test cases with QA.",
    outcome:
      "The team could manage listings and rate changes, follow an enquiry in Jira and direct a customer to a quotation or booking page. Guests could review reservations and their status after checkout.",
    featured: false,
  },
  {
    slug: "due-diligence-reports",
    title: "Making every screening result traceable",
    category: "Document AI",
    role: "Octacer team case study",
    technologies: ["Passport OCR", "Identity extraction", "Screening", "PDF reporting"],
    summary:
      "Our team combined passport extraction, screening and report preparation into one review process for an Irish company-formation firm. An analyst could follow each finding back to its source before deciding how to proceed.",
    challenge:
      "Reviewers had to move between identity documents, public lists, court records and news reports. Even a plausible name match needed context. Copying findings into a document by hand made it hard to reconstruct what had been checked.",
    contribution:
      "The workflow extracted identity fields, checked the machine-readable zone and expiry, and grouped results for politically exposed persons, sanctions and litigation. Each finding included context and a source link. A case view summarized the results, and a reviewer could inspect the underlying material before approving and filing a PDF.",
    outcome:
      "The case study shows an analyst moving from a possible match to its source and then to a reviewable report. The key result was a record that could be checked again, with a person responsible for the final decision.",
    featured: false,
  },
  {
    slug: "copilot-source-workflows",
    title: "What should an assistant do when a source is locked?",
    category: "Enterprise AI",
    role: "Team implementation and testing record",
    technologies: ["Copilot Studio", "SharePoint", "Workflow automation", "Knowledge retrieval"],
    summary:
      "Our team developed assistants for interview questions, job descriptions and newsletters. The newsletter assistant started with a practical question. Could it actually read the document the user wanted it to summarize?",
    challenge:
      "A user might provide a SharePoint file, a public page or a link behind a login. A polished draft based on unavailable material would be hard to distinguish from a genuine summary. Recruiters also needed to revise the output without restarting the task.",
    contribution:
      "The workflow separated file and web requests. A flow retrieved the file and extracted text, while the link path handled accessible pages and reported restrictions. Instructions, retrieved material and company context informed the draft. Related paths generated role-specific interview questions, editable job descriptions and company summaries.",
    outcome:
      "The team tested source handling, relevance, formatting and edits in the Copilot environment and recorded walkthroughs for client review. Users received a draft they could refine or an explanation of why a source could not be read.",
    featured: false,
  },
  {
    slug: "recruitment-copilot",
    title: "From a résumé attachment to a recruiter’s questions",
    category: "Enterprise AI",
    role: "Internal project, built and deployed",
    technologies: ["n8n", "OpenAI", "PDF", "DOCX", "Structured extraction"],
    summary:
      "I built a workflow that turns PDF and Word résumés into structured candidate information. Recruiters could receive a notification, review a job-match signal and ask follow-up questions about the résumé.",
    challenge:
      "A résumé can put the same information in a table, a sidebar or a paragraph. Recruiters needed a consistent starting point for review while retaining the ability to inspect the original content.",
    contribution:
      "I connected document ingestion and text extraction to an OpenAI step in n8n. The workflow produced structured candidate data, passed it into job matching and notified recruiters. A conversational interface let a recruiter ask a question about the material instead of scanning the entire file again.",
    outcome:
      "The internal deployment connected intake, structured information, notifications and résumé questions. The matching signal served as an input to human review. I would evaluate extraction accuracy separately from the usefulness of the match score.",
    featured: false,
  },
  {
    slug: "property-sales-management",
    title: "Connecting a property enquiry to an installment plan",
    category: "SaaS",
    role: "Full-stack software engineer",
    technologies: ["Angular", "Firebase", "Firestore", "ASP.NET Core", "SQL Server"],
    summary:
      "I worked on linked sales and inventory systems for an apartment development. The work covered incoming leads, available units, customer payment plans, invoices and account reporting.",
    challenge:
      "A sales enquiry and a sold apartment describe different stages of the same relationship. Sales staff need to know who follows up next. Accounts staff need to know what was agreed, which installment is due and what has been paid.",
    contribution:
      "I worked on database design, application screens, testing and deployment support. The CRM connected Facebook enquiries to sales assignment, filters and daily follow-ups. The inventory and accounts work handled units, custom installments, transactions and invoices. Plans could span five or eight years, with reporting for balances and accounts.",
    outcome:
      "The project gave the team a way to track enquiries through sales activity and manage the financial schedule of a sold unit. A contract-specific plan could drive the invoices that followed.",
    featured: false,
  },
];

export const projectFilters: { label: string; categories: string[] }[] = [
  { label: "All", categories: [] },
  { label: "Business automation", categories: ["Business automation"] },
  { label: "AI", categories: ["Enterprise AI", "Document AI", "Conversational AI", "Developer tools"] },
  { label: "Cloud engineering", categories: ["Cloud engineering"] },
  { label: "Applications", categories: ["Commerce", "SaaS"] },
];

export const stack = [...new Set(projects.flatMap((project) => project.technologies))];

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
