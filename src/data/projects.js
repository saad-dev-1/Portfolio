// Every project here is live or has public code. Screenshots are real, taken
// from the running apps (public/projects/).

export const projects = [
  {
    slug: 'verbena',
    title: 'Verbena',
    category: 'AI SaaS · Content studio',
    tagline: 'An AI content studio where clients brief, review and approve every post.',
    problem:
      'Small businesses need a steady flow of blogs and social posts, but writing takes time and agencies are slow and costly.',
    solution:
      'A full SaaS: a client sends a brief, Google Gemini drafts it in their brand voice, an editor refines it, and the client approves it or asks for changes. Admins run plans, payments and reports.',
    highlights: [
      'Gemini drafts guided by a brand-voice profile and an uploaded style guide',
      'Client portal and admin panel: plans, invoices, payment review, reports',
      'One-click read-only demo for both the client and the admin side',
    ],
    stack: ['Laravel', 'React', 'Inertia.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Gemini AI'],
    accent: '#C9A24B',
    images: { desktop: '/projects/verbena-desktop.webp', mobile: '/projects/verbena-mobile.webp', extra: '/projects/verbena-dashboard.webp', extraLabel: 'Client portal' },
    liveLink: 'https://verbena-three.vercel.app',
    githubLink: 'https://github.com/saad-dev-1/VERBENA',
    demoNote: 'Press "Try the Live Demo" to sign in as a client or as an admin.',
  },
  {
    slug: 'nexus',
    title: 'NEXUS',
    category: 'Full-stack e-commerce',
    tagline: 'A complete online store for tech accessories, built for how Pakistan shops.',
    problem:
      'Most small stores in Pakistan take orders on WhatsApp and get paid in cash at the door. They need a real shop, not a catalogue.',
    solution:
      'A React storefront on a Laravel REST API: accounts, cart, wishlist, coupons, Cash on Delivery checkout, order tracking and PDF invoices, with an admin panel for products and orders.',
    highlights: [
      'Cash on Delivery checkout, order tracking and PDF invoices',
      'Admin dashboard with revenue, low-stock alerts, orders and products',
      'Coupons, wishlist and a fast storefront that works on any phone',
    ],
    stack: ['React', 'Laravel', 'Tailwind CSS', 'PostgreSQL', 'REST API'],
    accent: '#2563EB',
    images: { desktop: '/projects/nexus-desktop.webp', mobile: '/projects/nexus-mobile.webp', extra: '/projects/nexus-admin.webp', extraLabel: 'Admin dashboard' },
    liveLink: 'https://nexus-store-mu.vercel.app',
    githubLink: 'https://github.com/saad-dev-1/NEXUS',
    demoNote: 'Place a test order and try the coupon WELCOME10. The admin demo is one click away.',
  },
  {
    slug: 'klient',
    title: 'Klient',
    category: 'SaaS · Client portal',
    tagline: 'The client portal for freelancers: clients, projects, tasks and invoices in one place.',
    problem:
      'Freelancers keep client work across spreadsheets, chats and invoice tools, and clients keep asking how far along the work is.',
    solution:
      'A React app on a Laravel API with a Kanban board, invoices with PDF and email, paid plans through Safepay, and a link each client can open to follow progress without an account.',
    highlights: [
      'Drag-and-drop Kanban, Ctrl+K command palette and dark mode',
      'Invoices with tax and discount, PDF, email and automatic overdue status',
      'Free, Pro and Business plans enforced by the API, billed through Safepay',
    ],
    stack: ['React', 'Laravel', 'Tailwind CSS', 'PostgreSQL', 'REST API', 'Safepay'],
    accent: '#7C5CFF',
    images: { desktop: '/projects/klient-desktop.webp', mobile: '/projects/klient-mobile.webp', extra: '/projects/klient-board.webp', extraLabel: 'Kanban board' },
    liveLink: 'https://klient-app.vercel.app',
    githubLink: 'https://github.com/saad-dev-1/KLIENT',
    demoNote: 'Press "Try the demo" on the login page: a full workspace, no sign-up.',
  },
  {
    slug: 'orvello',
    title: 'Orvello AI',
    category: 'AI voice agent · E-commerce',
    tagline: 'An AI agent that calls Cash on Delivery customers and confirms their orders.',
    problem:
      'Fake and unconfirmed COD orders cost Pakistani stores heavily in returns and courier fees, and calling every customer by hand does not scale.',
    solution:
      'A Next.js store and merchant dashboard, a Laravel API for orders, and a Python voice agent that listens, understands Urdu and English replies, and updates the order. Calls run in the browser or on WhatsApp.',
    highlights: [
      'Speech to text with Whisper; replies understood by an LLM through LangGraph',
      'Falls back from OpenAI to Groq to keyword rules, so a call never stalls',
      'Natural voice with ElevenLabs; recordings and outcomes saved on the order',
    ],
    stack: ['Next.js', 'Laravel', 'Python', 'FastAPI', 'LangGraph', 'PostgreSQL'],
    accent: '#10B981',
    images: { desktop: '/projects/orvello-desktop.webp', mobile: '/projects/orvello-mobile.webp', extra: '/projects/orvello-dashboard.webp', extraLabel: 'Merchant dashboard' },
    liveLink: 'https://orvello-ai.vercel.app',
    githubLink: 'https://github.com/saad-dev-1/ORVELLO-AI',
    demoNote: 'Place a COD order, then open the dashboard (the demo login is filled in). Live AI calls need the voice agent, which runs locally.',
  },
  {
    slug: 'aangan',
    title: 'Aangan',
    category: 'Shopify store design',
    tagline: 'A warm, premium furniture store for a fictional Pakistani brand.',
    problem:
      'Most local Shopify stores look the same: white pages and stock photos. I wanted one that feels warm, calm and rooted in Pakistan.',
    solution:
      'A custom Shopify store with its own sections, brand system and product copy. The first version is a hand-built Dawn theme; the live store runs a lighter redesign on Horizon.',
    highlights: [
      'Custom Liquid sections, category cards and a trust bar',
      'Mobile cart and product pages tuned for small phones',
      'A complete brand: name, palette, type and product writing',
    ],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    accent: '#C08457',
    images: { desktop: '/projects/aangan-desktop.webp', mobile: '/projects/aangan-mobile.webp', extra: '/projects/aangan-product.webp', extraLabel: 'Product page' },
    liveLink: 'https://aangan-dev.myshopify.com',
    githubLink: 'https://github.com/saad-dev-1/AANGAN',
    demoNote: 'The store is password protected while in development. Password: aangan2026',
  },
];
