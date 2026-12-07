// ============================================================
//  Edit this file to change everything shown on the portfolio.
//  You don't need to touch index.html, style.css or main.js.
// ============================================================

window.PORTFOLIO = {
  name: "Abdelrahman Ahmed",
  role: "Senior Laravel Developer",
  headline: "I turn complex business rules into reliable systems.",
  tagline:
    "Eight years building ERP, CRM, logistics and multi-tenant SaaS platforms for companies in Egypt and the Gulf. I own the backend from data model to production server.",
  location: "Fayoum, Egypt",
  email: "abdohassanin325@gmail.com",
  photo: "", // optional: e.g. "assets/photo.jpg" (square image works best). Initials are shown if empty.
  cv: "", // optional: e.g. "assets/cv.pdf"
  available: true,
  availableText: "Open to remote, relocation & on-site · 7-day notice",

  facts: [
    { label: "Role", value: "Senior PHP Developer, Digix Egypt" },
    { label: "Experience", value: "Since 2018" },
    { label: "Core stack", value: "Laravel 13, Vue 3, PostgreSQL" },
    { label: "Based in", value: "Fayoum, Egypt" },
    { label: "Open to", value: "Remote, relocation, on-site" },
    { label: "Notice period", value: "7 days" },
  ],

  about: [
    "Eight years, one thread: business software that has to be right. I've built accounting, inventory, HR and payroll as a sole developer, logistics platforms for Gulf shipping companies, and multi-tenant SaaS products with AI agents and pgvector.",
    "I care about the parts that are easy to get wrong: tenant isolation, money and stock that always add up, and side effects that only happen once the data is safely saved. And I run what I build, from Linux servers and Nginx to CI/CD and queues.",
  ],

  principles: [
    { title: "Isolation first", text: "Tenant scopes, policies and scoped validation, so one customer can never see another's data." },
    { title: "Numbers that add up", text: "Money as integers, transactions and row locks wherever money or stock changes." },
    { title: "Side effects after commit", text: "Jobs, events and webhooks run only once the data is saved, with retries and idempotency." },
    { title: "Own it in production", text: "Linux servers, Nginx, CI/CD, queues and monitoring are part of the job, not someone else's." },
  ],

  // Most of this is private client code, so there are no links; describe what each system does.
  projects: [
    {
      category: "AI · Multi-tenant SaaS",
      title: "Odex, AI agent platform",
      description: "A multi-tenant AI agent platform built at Digix Egypt.",
      points: [
        "Modular Laravel 13 monolith with isolated tenants",
        "Lead qualification and an assignment engine with least-loaded and seniority-based strategies",
        "I own the architecture and the production servers, with auto-deploy through Bitbucket Pipelines",
      ],
      stack: ["Laravel 13", "Vue 3", "PostgreSQL + pgvector", "Tailwind 4", "Nginx"],
    },
    {
      category: "Real estate",
      title: "CRM for a Dubai property developer",
      description:
        "Sales, reservations, installments and brokers for a property developer, later turned into a multi-tenant SaaS product.",
      points: [
        "Statements of account with late-payment breakdowns",
        "Commission and incentive calculation, broker agreements with e-signature, KYC",
        "A 9-step ownership transfer workflow and a Puppeteer PDF service for consistent Arabic rendering",
      ],
      stack: ["Laravel", "Livewire", "MySQL", "Puppeteer", "Excel reports"],
    },
    {
      category: "Logistics",
      title: "Last-mile and fulfilment platform",
      description: "Seller, last-mile and fulfilment panels for a Saudi shipping company.",
      points: [
        "Shipment lifecycle, manifests and live courier tracking",
        "Warehouse zones, pick lists, zone and weight pricing, client invoicing",
        "Salla and courier integrations; upgraded the live platform to Laravel 12 module by module",
      ],
      stack: ["Laravel", "Livewire", "Redis", "Socket.IO", "REST APIs"],
    },
    {
      category: "ERP",
      title: "DAS-ERP, built alone",
      description: "A complete ERP I designed and built as the only developer at a software agency.",
      points: [
        "Double-entry accounting, purchasing, sales and inventory",
        "HR and payroll, tasks, internal chat and reports",
        "Arabic, English and French interfaces",
      ],
      stack: ["Laravel", "CodeIgniter (HMVC)", "MySQL"],
    },
    {
      category: "Restaurants",
      title: "Multi-tenant restaurant SaaS",
      description: "Ordering, POS and loyalty for many restaurants on one platform.",
      points: [
        "Online ordering storefront with Stripe payments",
        "Loyalty stamps shared between the shop and the POS",
        "A coupons engine with discount snapshots on orders",
      ],
      stack: ["Laravel 12", "Livewire 3", "Spatie permissions", "Stripe"],
    },
    {
      category: "Transport",
      title: "Smart transport application",
      description: "The company's own product, built part-time alongside my main role.",
      points: [
        "Matches trips running in opposite directions to cut empty runs",
        "The backend and the APIs behind the app",
      ],
      stack: ["Laravel", "REST APIs"],
    },
  ],

  openSource: [
    {
      title: "Multi-tenant Ledger API",
      subtitle: "Double-entry accounting for SaaS",
      badge: "52 tests",
      url: "https://github.com/AbdelrahmamAhmed12/multi-tenant-ledger-api",
      description:
        "Many companies share one app and one database, and each sees only its own books. Chart of accounts, balanced journal entries, posting and reversal, and the standard financial reports.",
      highlights: [
        ["Tenant set before route binding", "Another tenant's record is never loaded. The request gets a 404 that reveals nothing."],
        ["Gapless numbers on posting", "A locked counter row means two entries can never get the same number."],
        ["Idempotency keys", "A retried request replays the first response instead of posting twice."],
      ],
      code: `// Runs before SubstituteBindings
$middleware->prependToPriorityList(
    before: SubstituteBindings::class,
    prepend: SetCurrentTenant::class,
);`,
    },
    {
      title: "Shipment Tracking API",
      subtitle: "Last-mile shipping",
      badge: "",
      url: "https://github.com/AbdelrahmamAhmed12/shipment-tracking-api",
      description:
        "Clients create shipments and get a price, operations move each one through its statuses, and clients hear about every change through signed webhooks.",
      highlights: [
        ["Status state machine in an enum", "One place defines the allowed moves, unit tested without a database."],
        ["Locked status change", "Two concurrent updates can't both pass the check against the same old status."],
        ["Signed webhooks from the queue", "HMAC-SHA256, retries and a delivery log, dispatched after commit."],
      ],
      code: `DB::transaction(function () use ($shipment, $to) {
    $shipment = $shipment->lockForUpdate()->find($shipment->id);
    $shipment->status->assertCanMoveTo($to);
    // update, log history, dispatch after commit
});`,
    },
  ],

  skills: {
    Backend: ["PHP", "Laravel 13", "Livewire 3", "CodeIgniter (HMVC)", "REST APIs", "Queues & jobs"],
    Frontend: ["Vue 3", "Tailwind CSS 4", "Livewire"],
    Data: ["PostgreSQL", "pgvector", "MySQL", "Redis"],
    "DevOps": ["Linux servers", "Nginx", "Bitbucket Pipelines", "CI/CD"],
    Integrations: ["Stripe", "Salla", "Socket.IO", "Puppeteer PDF", "Signed webhooks"],
  },

  // TODO: add the rest of your roles (the pasted page was cut off after the first one).
  experience: [
    {
      title: "Senior PHP Developer",
      place: "Digix Egypt",
      period: "2025 — Present",
      details:
        "Backend architecture and production servers for Odex, a multi-tenant AI agent platform, with auto-deploy through Bitbucket Pipelines.",
    },
  ],

  links: {
    github: "https://github.com/AbdelrahmamAhmed12",
    linkedin: "https://www.linkedin.com/in/abdo-hassanin-731a1b1bb",
  },
};
