export const profile = {
  name: "Muhammad Tayyab Tariq",
  role: "Senior software engineer",
  place: "Lahore, Pakistan",
  email: "shtayyabtariq@gmail.com",
  phone: "+92 323 4900410",
  phoneHref: "tel:+923234900410",
  linkedin: "https://www.linkedin.com/in/tayyab-tariq",
  github: "https://github.com/shtayyabtariq",
  summary:
    "Engineer with a decade of enterprise delivery across cloud data systems, SQL platforms, and GenAI. Indexed about 10 million aka.ms links, reconciled telemetry in Azure Synapse, and led five engineers through architecture and production release.",
};

export const metrics = [
  { value: "10 million", label: "aka.ms links indexed in Azure AI Search" },
  { value: "5", label: "engineers led on architecture and release" },
  { value: "1,500", label: "Shopimo orders a day across marketplaces" },
  { value: "4", label: "Azure regions for Store web rollouts" },
];

export const roles = [
  {
    company: "Lumovy",
    title: "Senior Software Engineer II",
    when: "Jun 2023 — Present",
    where: "Microsoft contract, non-FTE",
    points: [
      "Reconciled missing aka.ms telemetry by date with Python and Apache Spark in Azure Synapse.",
      "Indexed about 10 million aka.ms links in Azure AI Search, with incremental updates and SQL-backed analysis.",
      "Led five engineers across architecture, requirements, code review, and production releases.",
      "Built .NET 8 redirect APIs with tenant limits and Redis caching, and secured Service Bus and Key Vault with managed identities.",
      "Migrated about 50 Azure DevOps pipelines to YAML and supported staged AKS rollouts across four Azure regions for Microsoft Store Web and Universal Header Footer.",
    ],
    tools: "Python · Apache Spark · Azure Synapse · Azure AI Search · .NET 8 · Redis · AKS · Azure DevOps",
  },
  {
    company: "SolutionsLoft",
    title: "Senior Software Engineer",
    when: "Nov 2022 — Dec 2023",
    where: "Lahore",
    note: "Employment confirmed 15 Nov 2022 to 31 Dec 2023.",
    points: [
      "Led Dents.co multi-tenant SaaS workflows for tenants, organizations, and orders on SQL Server.",
      "Organized AWS S3 training datasets for machine-learning teams and implemented AWS single sign-on.",
      "Built FortressGB Informer Editor integrations with SQL procedures, APIs, and background tasks.",
      "Designed and maintained enterprise apps in C#, ASP.NET, .NET Core, and MVC, including REST APIs and SQL Server performance work.",
    ],
    tools: "C# · ASP.NET Core · SQL Server · AWS S3 · Angular · REST",
  },
  {
    company: "Tekyard Medical",
    title: "Senior Software Engineer",
    when: "May 2022 — Nov 2022",
    where: "Lahore",
    points: [
      "Delivered an ASP.NET Core and Angular inventory system from requirements through release.",
      "Integrated eBay marketplace order intake with internal inventory workflows.",
    ],
    tools: "ASP.NET Core · Angular · REST · eBay",
  },
  {
    company: "Freelance",
    title: "Software Engineer",
    when: "Jan 2021 — Apr 2022",
    where: "Client work",
    points: [
      "Turned client requirements into SQL Server-backed ASP.NET Core applications, with delivery plans and milestones.",
      "Built reusable Amazon S3 upload, email, role-management, and middleware services.",
    ],
    tools: "ASP.NET Core · SQL Server · AWS S3 · Angular",
  },
  {
    company: "Octacer",
    title: "Software Engineer",
    when: "Sep 2018 — Dec 2020",
    where: "Azure-hosted products",
    points: [
      "Developed Azure-hosted ASP.NET MVC and Core applications with SQL Server in an N-tier architecture.",
      "Optimized bulk SQL through stored procedures, views, and caching.",
      "Integrated scheduled scraping, APIs, and Jira webhooks.",
    ],
    tools: "Azure · C# · ASP.NET · SQL Server · Jira",
  },
  {
    company: "Metadort",
    title: "Software Engineer",
    when: "Dec 2016 — Jul 2018",
    where: "Games and web",
    points: [
      "Developed Unity 3D mobile games and the company website.",
      "Shipped Android and iOS applications.",
    ],
    tools: "Unity · Android · iOS",
  },
];

export const studies = [
  {
    slug: "aka-ms",
    name: "aka.ms redirection",
    kicker: "Lumovy · Microsoft contract",
    when: "2023 — Present",
    problem:
      "Corporate aka.ms redirects were missing telemetry for some dates, and a catalog of about 10 million links needed search that could stay current.",
    did: [
      "Reconciled missing telemetry by date with Python and Apache Spark in Azure Synapse.",
      "Indexed about 10 million links in Azure AI Search with incremental updates and more than one lookup key.",
      "Built .NET 8 redirect APIs with transactional tenant limits, Redis caching, and managed identities for Service Bus and Key Vault.",
      "Led five engineers through architecture, reviews, and production releases.",
    ],
    result:
      "Missing telemetry could be recovered for selected dates, and the link catalog stayed searchable as it changed.",
    stack: "Python · Apache Spark · Azure Synapse · Azure AI Search · SQL · .NET 8 · Redis · Service Bus",
  },
  {
    slug: "microsoft-store",
    name: "Microsoft Store web",
    kicker: "Universal Header Footer",
    when: "2023 — Present",
    problem:
      "Store web and the shared header-footer needed safer multi-region releases. About 50 Azure DevOps pipelines were still costly to change.",
    did: [
      "Migrated about 50 pipelines to YAML, with custom agents and release gates.",
      "Supported staged AKS rollouts and automated upgrades across four Azure regions.",
      "Combined multi-repo builds, Docker packaging, and Azure Storage asset delivery.",
    ],
    result:
      "Releases moved through a YAML pipeline fleet, with staged rollouts across four regions instead of a single cutover.",
    stack: "Azure DevOps · YAML · Docker · Kubernetes · AKS · Helm · Azure Storage",
  },
  {
    slug: "shopimo",
    name: "Shopimo.co",
    kicker: "Marketplace operations",
    when: "Selected project",
    problem:
      "B2C marketplace orders and B2B retailer fulfillment had to stay in step, including tracking after the sale.",
    did: [
      "Automated order flow across integrated marketplace and retailer platforms.",
      "Connected fulfillment and tracking so retailer-side status followed the customer order.",
    ],
    result: "The operation supported about 1,500 orders a day.",
    stack: "Order automation · Marketplace integration · Fulfillment · Tracking",
  },
];

export const moreWork = [
  {
    name: "Central PR Reviewer",
    detail:
      ".NET 8 and GitHub Actions review workflow using Claude Code. Structured JSON findings, inline risks, suggested fixes, and a guard against duplicate reviews.",
  },
  {
    name: "Dents.co",
    detail: "Multi-tenant SaaS for tenants, organizations, and orders on SQL Server, delivered at SolutionsLoft.",
  },
  {
    name: "FortressGB Informer Editor",
    detail: "SQL procedures, APIs, and background tasks tying the editor into existing systems.",
  },
  {
    name: "Federated NLP prototype",
    detail:
      "Experiment with TensorFlow Hub BERT and OpenFL text classification on partitioned datasets, evaluated locally. A prototype, not a production system.",
  },
];

export const skillGroups = [
  { name: "Data", items: "Python, Apache Spark, SQL / T-SQL, Azure Synapse, Azure AI Search" },
  { name: "Cloud", items: "Azure, AKS, Redis, Cosmos DB, Blob Storage, AWS S3" },
  { name: "Delivery", items: "C#, .NET 8, ASP.NET Core, REST, Angular, TypeScript" },
  { name: "Release", items: "Azure DevOps, GitHub Actions, Docker, Kubernetes, Helm" },
];

export const education = [
  { school: "University of the Punjab, PUCIT", degree: "MS Computer Science", when: "2021 — 2022" },
  { school: "University of the Punjab, PUCIT", degree: "BS Computer Science", when: "2013 — 2017" },
];

export const certs = [
  "Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)",
  "Microsoft Certified: Azure AI Fundamentals (AI-900)",
];
