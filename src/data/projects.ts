import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "AY Voice",
    description:
      "A cloud-based SMS and voice platform for businesses to manage campaigns, contacts, and bulk communications efficiently.",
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
      "An automotive marketplace and vehicle inspection platform to buy and sell verified used cars with transparent pricing, consultation, and maintenance support.",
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
      "A curated e-commerce gifting storefront with collections, a custom 'Build Your Gift' builder, shopping cart, and nationwide order tracking across all 64 districts.",
    image: "/projects/meghpeon.webp",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/meghpeon-case-study",
    liveDemo: "https://meghpeon.shop",
    details:
      "Developed an editorial gifting e-commerce experience featuring curated collections, interactive custom gift box building, cart & checkout flows, and real-time order tracking.",
    type: "professional",
  },
  {
    id: "4",
    title: "NexVibe",
    description:
      "A modern software and AI agency platform showcasing web and mobile engineering services, client work, and conversion-focused interactive layouts.",
    image: "/projects/nexvibe.webp",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/nexvibe-case-study",
    liveDemo: "https://nexvibe.tech",
    details:
      "Built the flagship agency website for NexVibe with responsive interactive sections, high Lighthouse performance, clean brand storytelling, and inquiry funnels.",
    type: "professional",
  },
  {
    id: "5",
    title: "Kashly",
    description:
      "A modern money management app for tracking income, expenses, budgets, and financial goals with real-time dashboards.",
    image: "/projects/kashly.webp",
    technologies: [
      "Next.js",
      "TypeScript",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
    github: "https://github.com/TheMehediHQ/Kashly",
    liveDemo: "https://kashly.mehedi-hasan.me",
    details:
      "Built a full-stack financial tracking platform with secure authentication via Clerk, real-time expense monitoring, smart budgeting, categorized transaction history, and a responsive UI using Next.js, Express, and MongoDB.",
    type: "personal",
  },
  {
    id: "6",
    title: "Foodly",
    description:
      "Foodly is a smart food inventory app that tracks expiry dates, monitors freshness, and helps prevent food waste.",
    image: "/projects/foodly.webp",
    technologies: [
      "React",
      "Express",
      "MongoDB",
      "Firebase",
      "Tailwind CSS",
    ],
    github: "https://github.com/TheMehediHQ/Foodly",
    liveDemo: "https://foodly.mehedi-hasan.me",
    details:
      "Built a full-stack food inventory application with secure authentication via Clerk, expiry date tracking, freshness monitoring, waste prevention, and a responsive UI using React, Express, MongoDB, Firebase, and Tailwind CSS.",
    type: "personal",
  }
];
