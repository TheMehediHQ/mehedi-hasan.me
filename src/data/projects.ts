import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "AY Voice",
    description:
      "Cloud SMS and bulk voice campaign platform with contact management and telecom APIs.",
    image: "/projects/ayvoice.webp",
    technologies: ["Next.js", "Hono", "PostgreSQL", "Docker"],
    github: "https://github.com/TheMehediHQ/ayvoice-case-study",
    liveDemo: "https://ayvoice.com",
    details:
      "Developed a communication platform with campaign management, contact organization, message history, and third-party API integration for bulk SMS and voice call services.",
    type: "professional",
  },
  {
    id: "2",
    title: "XGari",
    description:
      "Automotive marketplace for verified used cars with inspection reports and service booking.",
    image: "/projects/xgari.webp",
    technologies: ["Next.js", "TypeScript", "Hono", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/xgari-case-study",
    liveDemo: "https://xgari.com",
    details:
      "Built a full-stack automotive platform featuring verified car listings, inspection reports, seller submission workflows, consultation booking, and vehicle maintenance services.",
    type: "professional",
  },
  {
    id: "3",
    title: "Meghpeon",
    description:
      "E-commerce gifting store with a custom gift builder and 64-district order tracking.",
    image: "/projects/meghpeon.webp",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/meghpeon-case-study",
    liveDemo: "https://meghpeon.shop",
    details:
      "Developed an editorial gifting e-commerce experience featuring curated collections, interactive custom gift box building, cart & checkout flows, and real-time order tracking.",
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
