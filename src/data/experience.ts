import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Forward Deployed Engineer",
    company: "NexVibe",
    companyUrl: "https://www.nexvibe.tech",
    period: "January - October 2026",
    description:
      "Shipped 3 production SaaS, telecom, and e-commerce platforms directly with clients over 10 months.",
    highlights: [
      "Built 4 production API pipelines (call, SMS, email, and payment) for AYVoice bulk campaigns.",
      "Delivered a 5-role workflow (Super Admin, Admin, Garage Mechanics, Employee, Client) for XGari and 2-district order tracking for Meghpeon."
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
      "Built React UIs and Node.js/PostgreSQL APIs across 2 production School Management SaaS and client applications.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "AWS"],
  },
  {
    id: "3",
    role: "Volunteer",
    company: "Quantum Foundation",
    companyUrl: "https://quantummethod.org",
    period: "January 2015 - Present",
    description:
      "11+ years supporting community outreach, student mentoring, and blood donation drives (7-time blood donor).",
    technologies: ["Leadership", "Mentoring", "Community Outreach"],
    type: "volunteer",
  }
];
