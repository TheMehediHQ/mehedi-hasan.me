import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Forward Deployed Engineer",
    company: "NexVibe",
    companyUrl: "https://www.nexvibe.tech",
    period: "January - October 2026",
    description:
      "Partnered directly with clients and product stakeholders to architect, integrate, and deploy production SaaS, communication, and e-commerce platforms.",
    highlights: [
      "Translated real-world business workflows into live production software across AYVoice (bulk call, SMS & email), XGari, and Meghpeon.",
      "Designed custom third-party API integrations, telecom/campaign pipelines, and backend services with Hono, Node.js, and PostgreSQL.",
      "Owned rapid iteration, customer troubleshooting, data modeling, and full-stack delivery from requirements through production release using Next.js, Astro, and TypeScript."
    ],
    technologies: ["Astro", "Hono", "Next.js", "TypeScript", "PostgreSQL", "Node.js"]
  },
  {
    id: "2",
    role: "Full Stack Developer Intern",
    company: "Apexiums Technologies",
    companyUrl: "https://www.apexiumstechnologies.com",
    period: "October - December 2025",
    description:
      "Contributed to production client applications and the core School Management SaaS platform.",
    highlights: [
      "Developed live React interfaces and RESTful API integrations for the School Management SaaS suite.",
      "Implemented backend endpoints and database workflows using Node.js, Express, and PostgreSQL.",
      "Collaborated across product and engineering to take feature specs into live production builds."
    ],
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "AWS"],
  },
  {
    id: "3",
    role: "Volunteer",
    company: "Quantum Foundation",
    companyUrl: "https://quantummethod.org",
    period: "January 2015 - Present",
    description:
      "Long-term community volunteer supporting humanitarian outreach, student mentoring, and voluntary blood donation initiatives.",
    highlights: [
      "Actively supported regular voluntary blood donation drives and community relief activities.",
      "Mentored students and coordinated local youth outreach, leadership, and public speaking programs."
    ],
    technologies: ["Motivational Speaking", "Community Outreach", "Leadership", "Public Speaking"],
    type: "volunteer",
  }
];
