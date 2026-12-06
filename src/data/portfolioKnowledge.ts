/**
 * Structured Portfolio Knowledge Base
 * 
 * Source of truth for Mehedi Hasan's AI Portfolio Assistant.
 * Grounded strictly in actual portfolio content.
 * Does NOT expose private secrets, credentials, or confidential data.
 */

export interface KnowledgeSection {
  id: string;
  category: "personal" | "experience" | "projects" | "skills" | "education" | "contact" | "blogs" | "availability";
  title: string;
  keywords: string[];
  content: string;
  actions?: Array<{
    type: "booking" | "resume" | "email" | "whatsapp" | "link";
    label: string;
    url: string;
  }>;
}

export const PORTFOLIO_KNOWLEDGE: KnowledgeSection[] = [
  {
    id: "personal-bio",
    category: "personal",
    title: "About Mehedi Hasan & Summary",
    keywords: [
      "mehedi", "hasan", "who", "about", "bio", "title", "developer", "engineer", "fde", "forward deployed", "nestjs", "location", "bangladesh", "dhaka", "intro"
    ],
    content: `Mehedi Hasan is a Software Engineer & Forward Deployed Engineer based in Dhaka, Bangladesh.
He builds full-stack applications, scalable backends, and production-ready API integrations with TypeScript, React, Next.js, Node.js, NestJS, and PostgreSQL.
Focused on Forward Deployed Engineering (FDE) and SaaS products, he bridges business requirements and technical execution—delivering clean architecture, custom integrations, and reliable production systems through close customer collaboration.
Professional Title: "Forward Deployed Engineer".
Location: Dhaka, Bangladesh (Timezone: GMT+6).
Current Focus:
- Forward Deployed Engineering (FDE), SaaS products, and close customer collaboration
- Building full-stack applications with React, Next.js, and TypeScript
- Developing scalable backends and API integrations with Node.js, NestJS, Hono, PostgreSQL, and Golang
- Managing cloud infrastructure, Docker, and Linux environments.`,
    actions: [
      { type: "resume", label: "Read Resume", url: "/Resume_of_Mehedi_Hasan.pdf" },
      { type: "booking", label: "Schedule a Call", url: "https://cal.com/TheMehediHQ/15min" }
    ]
  },
  {
    id: "technical-skills",
    category: "skills",
    title: "Technical Skills & Technologies",
    keywords: [
      "skills", "tech", "technologies", "stack", "frontend", "backend", "database", "tools", "languages",
      "react", "next.js", "nextjs", "typescript", "javascript", "node", "nodejs", "express", "golang", "go",
      "prisma", "hono", "postgresql", "postgres", "mongodb", "docker", "aws", "git", "linux"
    ],
    content: `Mehedi's technical skills and proficiencies:
- Frontend:
  * React.js (Proficiency: 95%) - Component architecture, hooks, state management, modern UI/UX
  * Next.js (Proficiency: 92%) - App Router, Server Components, SSR/SSG, server actions, performance optimization
- Programming Languages:
  * JavaScript (Proficiency: 95%) - ES6+, asynchronous patterns, event loop, DOM manipulation
  * TypeScript (Proficiency: 90%) - Strong typing, type safety, generics, modern standards
  * Golang (Proficiency: 80%) - High-performance, concurrent backend services
- Backend & APIs:
  * Node.js (Proficiency: 90%) - Scalable server runtimes, event-driven services
  * Express.js (Proficiency: 88%) - RESTful APIs, middleware, and routing
- Databases:
  * PostgreSQL (Proficiency: 85%) - Relational data modeling, SQL queries, indexing
  * Prisma ORM (Proficiency: 85%) - Type-safe database access and schema migrations
  * MongoDB (Proficiency: 82%) - Document schemas, aggregation pipelines, NoSQL
- DevOps, Cloud & Tools:
  * Docker (Proficiency: 80%) - Containerization, dev/prod environments
  * AWS (Proficiency: 75%) - Cloud deployment, storage, serverless services
  * Linux (Proficiency: 88%) - Server administration, command line, bash scripting
  * Git (Proficiency: 92%) - Version control, code reviews, collaboration`
  },
  {
    id: "work-experience",
    category: "experience",
    title: "Work Experience & History",
    keywords: [
      "experience", "work", "career", "job", "history", "nexvibe", "apexiums", "quantum", "role", "company", "companies", "forward deployed", "fde"
    ],
    content: `Professional work experience:
1. NexVibe — Forward Deployed Engineer
   Period: January – October 2026
   Website: https://www.nexvibe.tech
   Highlights:
   - Worked with Astro, Hono, and full-stack tools on production projects including AYVoice (bulk call, SMS, and email management), Meghpeon, and XGari.
   - Delivered end-to-end features, third-party API integrations, and full-stack production deployments.
   - Tech stack: React, Next.js, TypeScript, PostgreSQL, Node.js.

2. Apexiums Technologies — Full Stack Developer Intern
   Period: October – December 2025
   Website: https://www.apexiumstechnologies.com
   Highlights:
   - Worked on a School Management SaaS and live client web applications.
   - Built React frontends and RESTful APIs with Node.js, Express, and PostgreSQL.
   - Tech stack: React, Node.js, Express, PostgreSQL, AWS.

3. Quantum Foundation — Volunteer
   Period: January 2015 – Present
   Website: https://quantummethod.org
   Highlights:
   - Active volunteer since January 2015 supporting blood donation drives, student mentoring, motivational speaking, and humanitarian community outreach.`
  },
  {
    id: "projects-professional",
    category: "projects",
    title: "Commercial Projects (AY Voice, XGari, Meghpeon, NexVibe)",
    keywords: [
      "projects", "ay voice", "ayvoice", "xgari", "meghpeon", "nexvibe", "professional", "client", "commercial", "sms", "voice", "ecommerce", "automotive", "platform", "agency"
    ],
    content: `Commercial projects built by Mehedi:
1. AY Voice (Live at https://ayvoice.com)
   Type: Commercial Software Application
   Description: A cloud-based bulk SMS and voice calling communication platform that empowers businesses to manage campaigns, contacts, and customer outreach efficiently.
   Key Features:
   - Campaign management for mass SMS and voice calls.
   - Comprehensive contact organization and delivery tracking.
   - Message and call history logs with detailed metrics.
   - Third-party telecommunication API integration.
   Tech Stack: Next.js, Hono, PostgreSQL.

2. XGari (Live at https://xgari.com | Case Study: https://github.com/TheMehediHQ/xgari-case-study)
   Type: Professional Automotive Marketplace
   Description: An automotive marketplace and vehicle inspection platform allowing users to buy and sell verified used cars with transparent pricing, consultation, and maintenance support.
   Tech Stack: Next.js, TypeScript, Hono, PostgreSQL, Tailwind CSS.

3. Meghpeon (Live at https://meghpeon.shop | Case Study: https://github.com/TheMehediHQ/meghpeon-case-study)
   Type: Professional E-Commerce Gifting Platform
   Description: A curated gifting storefront featuring collections, custom 'Build Your Gift' hamper flows, cart & checkout, and nationwide 64-district order tracking.
   Tech Stack: Next.js, TypeScript, Node.js, MongoDB, Tailwind CSS.

4. NexVibe Website (Live at https://nexvibe.tech | Case Study: https://github.com/TheMehediHQ/nexvibe-case-study)
   Type: Professional Agency Platform
   Description: A modern software and AI agency website showcasing web/mobile services, portfolio items, and business digital solutions.
   Key Features:
   - Fast, SEO-optimized business platform.
   - Clean, responsive layouts with smooth micro-interactions.
   - High Lighthouse performance scores and premium UX design.
   Tech Stack: Next.js, TypeScript, Tailwind CSS.`
  },
  {
    id: "projects-personal",
    category: "projects",
    title: "Side Projects (Kashly, Foodly)",
    keywords: [
      "kashly", "foodly", "personal", "side project", "open source", "finance", "food", "inventory", "clerk", "mongodb"
    ],
    content: `Side Projects built by Mehedi:
1. Kashly (https://kashly.mehedi-hasan.me | GitHub: https://github.com/TheMehediHQ/Kashly)
   Type: Full-Stack Side Project
   Description: A modern money management application helping users track income and expenses, set monthly budgets, and achieve financial goals with real-time dashboards.
   Features: Secure authentication via Clerk, real-time expense monitoring, smart budgeting, categorized transaction history, responsive UI.
   Tech Stack: Next.js, TypeScript, Express, MongoDB, Tailwind CSS.

2. Foodly (https://foodly.mehedi-hasan.me | GitHub: https://github.com/TheMehediHQ/Foodly)
   Type: Full-Stack Side Project
   Description: A smart food inventory tracking application that monitors expiry dates, tracks item freshness, and prevents food waste in real-time.
   Features: Clerk authentication, expiry date alerts, freshness monitoring, waste prevention metrics.
   Tech Stack: React, Express, MongoDB, Firebase, Tailwind CSS.`,
    actions: [
      { type: "link", label: "Kashly GitHub", url: "https://github.com/TheMehediHQ/Kashly" },
      { type: "link", label: "Foodly GitHub", url: "https://github.com/TheMehediHQ/Foodly" }
    ]
  },
  {
    id: "education-academics",
    category: "education",
    title: "Education & Academic Background",
    keywords: [
      "education", "degree", "university", "physics", "national university", "study", "academic", "bachelor", "college"
    ],
    content: `Academic Background:
- Degree: Bachelor of Science in Physics — B.Sc. (Hons)
- Institution: National University, Dhaka, Bangladesh
- Core Subjects: Physics, Computer Application & Programming, Numerical Analysis
- Details: Studied core physical sciences, advanced mathematics, electronics, and analytical problem-solving methodologies.`
  },
  {
    id: "availability-hiring",
    category: "availability",
    title: "Availability & Work Inquiries",
    keywords: [
      "available", "availability", "hire", "hiring", "work", "job", "contract", "freelance", "full-time", "remote", "uk", "united kingdom", "london", "opportunity", "schedule", "call", "meet", "cv", "resume"
    ],
    content: `Availability & Hiring:
- Mehedi is actively available for full-time remote Software Engineer roles worldwide (including UK, European, and global remote teams), as well as on-site roles in Bangladesh.
- Based in Dhaka, Bangladesh (GMT+6), with reliable daily working-hours overlap for UK and international remote engineering teams.
- Primary working focus: Full-Stack Development (Next.js, React, TypeScript, Node.js) and scalable backend engineering (Hono, Express, PostgreSQL, Golang).
- Interested global recruiters, founders, or engineering managers can book a direct 15-minute introductory call or email him directly.`,
    actions: [
      { type: "booking", label: "Book a 15-min Call", url: "https://cal.com/TheMehediHQ/15min" },
      { type: "email", label: "Email Mehedi", url: "mailto:hello@mehedi-hasan.me" }
    ]
  },
  {
    id: "contact-socials",
    category: "contact",
    title: "Contact Information & Social Profiles",
    keywords: [
      "contact", "email", "phone", "whatsapp", "call", "message", "social", "github", "linkedin", "twitter", "x", "hackerrank", "coding", "problem solving", "dsa", "reach"
    ],
    content: `Public Contact & Social Links:
- Email: hello@mehedi-hasan.me
- WhatsApp: +880 1747 874 773 (Direct link: https://wa.me/8801747874773)
- Schedule a Call: https://cal.com/TheMehediHQ/15min
- GitHub: https://github.com/themehedihq
- HackerRank: https://www.hackerrank.com/profile/TheMehediHQ
- LinkedIn: https://linkedin.com/in/themehedihq
- X / Twitter: https://twitter.com/themehedihq
- Location: Dhaka, Bangladesh (GMT+6)
- Resume: /Resume_of_Mehedi_Hasan.pdf`,
    actions: [
      { type: "booking", label: "Schedule Call on Cal.com", url: "https://cal.com/TheMehediHQ/15min" },
      { type: "email", label: "Send Email", url: "mailto:hello@mehedi-hasan.me" },
      { type: "whatsapp", label: "WhatsApp Message", url: "https://wa.me/8801747874773" },
      { type: "resume", label: "Download Resume", url: "/Resume_of_Mehedi_Hasan.pdf" }
    ]
  },
  {
    id: "blog-articles",
    category: "blogs",
    title: "Blog Posts & Technical Writing",
    keywords: [
      "blog", "article", "posts", "writing", "es6", "interview", "reading", "books", "meditation"
    ],
    content: `Published articles on Mehedi's portfolio blog (/blog):
1. "ES6 Interview Questions & Answers — Complete Guide"
   Category: JavaScript / Interview Prep
   A comprehensive guide covering modern ECMAScript features, arrow functions, promises, async/await, closures, and destructuring.
2. "My Journey Through Failure and Meditation"
   Category: Personal Development / Reflections
   Personal reflections on overcoming setbacks, building resilience, and mindfulness through meditation.
3. "Books That Shaped My Reading Journey"
   Category: Reading / Books
   Discussion of influential books on mindset, philosophy, and personal growth.
4. "My 2026 Reading List"
   Category: Reading
   Curated book selections and reading goals for personal and technical growth.`,
    actions: [
      { type: "link", label: "Visit Blog", url: "/blog" }
    ]
  }
];
