import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "AY Voice",
    description:
      "Cloud communication platform unifying 4 API integrations for bulk calls, SMS, email, and payments.",
    image: "/projects/ayvoice.webp",
    technologies: ["Next.js", "Hono", "PostgreSQL", "Docker"],
    github: "https://github.com/TheMehediHQ/ayvoice-case-study",
    liveDemo: "https://ayvoice.com",
    details:
      "Built bulk campaign management, contact lists, delivery logs, and 4 production third-party API integrations (voice call, SMS, email, and payment) using Next.js, Hono, and PostgreSQL.",
    type: "professional",
  },
  {
    id: "2",
    title: "XGari",
    description:
      "Automotive marketplace with 5 user roles (Super Admin, Admin, Garage Mechanics, Employee, Client) for verified cars and service booking.",
    image: "/projects/xgari.webp",
    technologies: ["Next.js", "TypeScript", "Hono", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/xgari-case-study",
    liveDemo: "https://xgari.com",
    details:
      "Built a full-stack automotive platform with 5-tier role-based access (Super Admin, Admin, Garage Mechanics, Employee, Client), verified car listings, inspection reports, and maintenance booking.",
    type: "professional",
  },
  {
    id: "3",
    title: "Meghpeon",
    description:
      "E-commerce gifting storefront with a custom gift builder, checkout, and order tracking across 2 districts.",
    image: "/projects/meghpeon.webp",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/meghpeon-case-study",
    liveDemo: "https://meghpeon.shop",
    details:
      "Developed an editorial gifting e-commerce experience featuring curated collections, interactive custom gift box building, cart & checkout flows, and real-time order tracking across 2 delivery districts.",
    type: "professional",
  },
  {
    id: "5",
    title: "Kashly",
    description:
      "Personal finance app to track income, expenses, budgets, and goals in real time.",
    image: "/projects/kashly.webp",
    technologies: ["Next.js", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/Kashly",
    liveDemo: "https://kashly.mehedi-hasan.me",
    details:
      "Built a full-stack financial tracking platform with secure authentication via Clerk, real-time expense monitoring, smart budgeting, categorized transaction history, and a responsive UI using Next.js, Express, and MongoDB.",
    type: "personal",
  },
];
