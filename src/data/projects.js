// Every project here is live and its code is public. Screenshots are real,
// taken from the running apps (public/projects/<slug>-<n>.webp, 1600x1000).
// The copy is kept short on purpose: one project fills one laptop screen.

const shots = (slug, labels) => labels.map((label, i) => ({ src: `/projects/${slug}-${i + 1}.webp`, label }));

export const projects = [
  {
    slug: 'orvello',
    title: 'Orvello AI',
    kind: 'AI voice agent',
    category: 'AI voice agent · E-commerce',
    tagline: 'An AI agent that calls Cash on Delivery customers and confirms their orders, in Urdu or English.',
    problem:
      'Fake and unconfirmed COD orders cost stores heavily in returns and courier fees, and calling every customer by hand does not scale.',
    highlights: [
      'Talks to the customer live, then confirms, cancels or corrects the order',
      'WhatsApp reminders, automatic retries and holds for repeat cancellers',
      'Store, merchant dashboard and analytics on a Laravel API',
    ],
    stack: ['Next.js', 'Laravel', 'Python', 'FastAPI', 'LangGraph', 'PostgreSQL'],
    accent: '#10B981',
    gallery: shots('orvello', ['Storefront', 'Merchant dashboard', 'AI call panel', 'Analytics']),
    liveLink: 'https://orvello-ai.vercel.app',
    githubLink: 'https://github.com/saad-dev-1/ORVELLO-AI',
    note: 'Demo login is filled in; live calls need the voice agent.',
  },
  {
    slug: 'verbena',
    title: 'Verbena',
    kind: 'AI SaaS',
    category: 'AI SaaS · Content studio',
    tagline: 'An AI content studio where clients brief, review and approve every post.',
    problem:
      'Small businesses need a steady flow of blogs and social posts, but writing takes time and agencies are slow and costly.',
    highlights: [
      'Gemini drafts blogs, posts and emails in each client’s brand voice',
      'Review flow from draft to published, plans, invoices and payments',
      'Admin panel with revenue and reports; one-click client and admin demo',
    ],
    stack: ['Laravel', 'React', 'Inertia.js', 'TypeScript', 'PostgreSQL', 'Gemini AI'],
    accent: '#C9A24B',
    gallery: shots('verbena', ['Home page', 'Client dashboard', 'New request', 'Admin panel']),
    liveLink: 'https://verbena-three.vercel.app',
    githubLink: 'https://github.com/saad-dev-1/VERBENA',
    note: '“Try the Live Demo” signs you in as a client or admin.',
  },
  {
    slug: 'klient',
    title: 'Klient',
    kind: 'Client portal',
    category: 'SaaS · Client portal',
    tagline: 'The client portal for freelancers: clients, projects, tasks and invoices in one place.',
    problem:
      'Freelancers keep client work across spreadsheets, chats and invoice tools, and clients keep asking how far along the work is.',
    highlights: [
      'Drag-and-drop Kanban, Ctrl+K palette and a share link for clients',
      'Invoices in six currencies with PDF, email and overdue status',
      'Free, Pro and Business plans billed through Safepay',
    ],
    stack: ['React', 'Laravel', 'Tailwind CSS', 'PostgreSQL', 'Safepay'],
    accent: '#7C5CFF',
    gallery: shots('klient', ['Landing page', 'Dashboard', 'Kanban board', 'Invoice']),
    liveLink: 'https://klient-app.vercel.app',
    githubLink: 'https://github.com/saad-dev-1/KLIENT',
    note: '“Try the demo” on the login page, no sign-up needed.',
  },
  {
    slug: 'nexus',
    title: 'Nexus',
    kind: 'E-commerce',
    category: 'Full-stack e-commerce',
    tagline: 'A complete online store for tech accessories, built for how Pakistan shops.',
    problem:
      'Most small stores in Pakistan take orders on WhatsApp and get paid in cash at the door. They need a real shop, not a catalogue.',
    highlights: [
      'Search, filters, reviews, and a guest cart that follows you on login',
      'Cash on Delivery checkout, order tracking, PDF invoices and emails',
      'Admin dashboard with revenue, low-stock alerts, orders and products',
    ],
    stack: ['React', 'Laravel', 'Tailwind CSS', 'PostgreSQL', 'REST API'],
    accent: '#3B82F6',
    gallery: shots('nexus', ['Storefront', 'Shop', 'Product page', 'Admin dashboard']),
    liveLink: 'https://nexus-store-mu.vercel.app',
    githubLink: 'https://github.com/saad-dev-1/NEXUS',
    note: 'Coupon WELCOME10; admin demo on the login page.',
  },
  {
    slug: 'aangan',
    title: 'Aangan',
    kind: 'Shopify store',
    category: 'Shopify store design',
    tagline: 'A warm, premium furniture store for a fictional Pakistani brand.',
    problem:
      'Most local Shopify stores look the same: white pages and stock photos. I wanted one that feels warm, calm and rooted in Pakistan.',
    highlights: [
      'A complete brand: name, palette, typography and product writing',
      'Custom Liquid sections, then a lighter redesign on Horizon',
      'Mobile-first cart, swipeable gallery, COD and WhatsApp support',
    ],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    accent: '#C08457',
    gallery: shots('aangan', ['Home page', 'Shop by category', 'Collection', 'Product page']),
    liveLink: 'https://aangan-dev.myshopify.com',
    githubLink: 'https://github.com/saad-dev-1/AANGAN',
    note: 'Store password: aangan2026',
  },
];
