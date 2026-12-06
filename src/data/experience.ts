import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Forward Deployed Engineer",
    company: "NexVibe",
    companyUrl: "https://www.nexvibe.tech",
    period: "January - October 2026",
    description:
      "Architected and deployed production SaaS, telecom, and e-commerce systems directly with clients.",
    highlights: [
      "Shipped AYVoice (bulk voice/SMS), XGari, and Meghpeon from requirements to production.",
      "Built custom API integrations and backend services with Hono, Node.js, PostgreSQL, and Next.js."
    ],
    technologies: ["Next.js", "TypeScript", "Hono", "Node.js", "PostgreSQL", "Astro"]
  },
  {
    id: "2",
    role: "Full Stack Developer Intern",
    company: "Apexiums Technologies",
    companyUrl: "https://www.apexiumstechnologies.com",
    period: "October - December 2025",
    description:
      "Built live React interfaces and Node.js/PostgreSQL APIs for a School Management SaaS platform.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "AWS"],
  },
  {
    id: "3",
    role: "Volunteer",
    company: "Quantum Foundation",
    companyUrl: "https://quantummethod.org",
    period: "January 2015 - Present",
    description:
      "Supported voluntary blood donation drives, student mentoring, and community outreach.",
    technologies: ["Leadership", "Mentoring", "Community Outreach"],
    type: "volunteer",
  }
];
