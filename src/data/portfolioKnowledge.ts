import { certificates } from "./certificates";
import { educations } from "./education";
import { experiences } from "./experience";
import { inspirationItems } from "./inspiration";
import { mediaEvents } from "./media";
import { personalInfo } from "./personalInfo";
import { projects } from "./projects";
import { skills } from "./skills";
import { socials } from "./socials";
import { DEVTO_PROFILE_URL } from "@/lib/devto";

/**
 * Structured Portfolio Knowledge Base
 *
 * Single source of truth compiled directly from Mehedi Hasan's live portfolio
 * data modules (`src/data/*`). Guaranteed to stay synchronized with the site UI.
 */

export interface KnowledgeSection {
  id: string;
  category:
    | "personal"
    | "experience"
    | "projects"
    | "skills"
    | "education"
    | "certificates"
    | "media"
    | "quotes"
    | "contact"
    | "blogs"
    | "availability";
  title: string;
  keywords: string[];
  content: string;
  actions?: Array<{
    type: "booking" | "resume" | "email" | "whatsapp" | "link";
    label: string;
    url: string;
  }>;
}

const experienceBlock = experiences
  .map((exp, idx) => {
    const lines = [
      `${idx + 1}. ${exp.role} at ${exp.company} (${exp.period})${exp.companyUrl ? ` — ${exp.companyUrl}` : ""}`,
      `   Summary: ${exp.description}`,
    ];
    if (exp.highlights?.length) {
      lines.push(...exp.highlights.map((h) => `   - ${h}`));
    }
    if (exp.technologies?.length) {
      lines.push(`   Technologies: ${exp.technologies.join(", ")}`);
    }
    return lines.join("\n");
  })
  .join("\n\n");

const projectBlock = projects
  .map((p, idx) => {
    const label = p.type === "professional" ? "Commercial" : "Side Project";
    const links = [
      p.liveDemo ? `Live: ${p.liveDemo}` : null,
      p.github ? `Repo/Case Study: ${p.github}` : null,
    ]
      .filter(Boolean)
      .join(" | ");
    return [
      `${idx + 1}. ${p.title} (${label})${links ? ` — ${links}` : ""}`,
      `   Summary: ${p.description}`,
      `   Details: ${p.details}`,
      `   Tech Stack: ${p.technologies.join(", ")}`,
    ].join("\n");
  })
  .join("\n\n");

const skillGroups = new Map<string, string[]>();
for (const s of skills) {
  const arr = skillGroups.get(s.category) ?? [];
  arr.push(s.name);
  skillGroups.set(s.category, arr);
}

const skillsByCategoryBlock = Array.from(skillGroups.entries())
  .map(([cat, names]) => `- ${cat}: ${names.join(", ")}`)
  .join("\n");

const educationBlock = educations
  .map(
    (ed) =>
      `- ${ed.degree} (${ed.period}) — ${ed.institution}${ed.location ? `, ${ed.location}` : ""}\n  Focus: ${ed.description}\n  Subjects: ${ed.subjects?.join(", ") ?? ""}`
  )
  .join("\n");

const certificatesBlock = certificates
  .map(
    (c, idx) =>
      `${idx + 1}. ${c.name} — ${c.issuer} (${c.date}) [Tags: ${c.tags.join(", ")}] | Credential: ${c.credentialUrl}`
  )
  .join("\n");

const mediaBlock = mediaEvents
  .map(
    (ev, idx) =>
      `${idx + 1}. ${ev.title} (${ev.subtitle}) — ${ev.location}, ${ev.date}`
  )
  .join("\n");

const quoteAuthors = Array.from(
  new Set(inspirationItems.map((i) => `${i.author} (${i.sourceOrContext})`))
).join("; ");

const socialLines = socials.map((s) => `- ${s.label}: ${s.href}`).join("\n");

export const PORTFOLIO_KNOWLEDGE: KnowledgeSection[] = [
  {
    id: "personal-bio",
    category: "personal",
    title: "About Mehedi Hasan & Core Focus",
    keywords: [
      "mehedi",
      "hasan",
      "who",
      "about",
      "bio",
      "title",
      "developer",
      "engineer",
      "fde",
      "forward deployed",
      "nestjs",
      "location",
      "bangladesh",
      "dhaka",
      "intro",
      "summary",
    ],
    content: `Name: ${personalInfo.name}
Role/Title: Software Engineer & ${personalInfo.title} (FDE)
Location: Dhaka, Bangladesh (GMT+6)
Bio: ${personalInfo.bio}
Focus Areas:
${personalInfo.currentFocus.map((f) => `- ${f}`).join("\n")}`,
    actions: [
      { type: "resume", label: "View Resume (PDF)", url: personalInfo.resume },
      { type: "booking", label: "Schedule a 15-min Call", url: "https://cal.com/TheMehediHQ/15min" },
    ],
  },
  {
    id: "work-experience",
    category: "experience",
    title: "Work & Volunteer Experience",
    keywords: [
      "experience",
      "work",
      "career",
      "job",
      "history",
      "nexvibe",
      "apexiums",
      "quantum",
      "role",
      "company",
      "companies",
      "forward deployed",
      "fde",
      "intern",
      "internship",
      "volunteer",
      "2026",
      "2025",
    ],
    content: `Experience timeline (most recent first):
${experienceBlock}`,
    actions: [
      { type: "resume", label: "View Resume (PDF)", url: personalInfo.resume },
    ],
  },
  {
    id: "projects-showcase",
    category: "projects",
    title: "Production & Side Projects",
    keywords: [
      "project",
      "projects",
      "built",
      "ay voice",
      "ayvoice",
      "xgari",
      "meghpeon",
      "kashly",
      "commercial",
      "side project",
      "client",
      "sms",
      "voice",
      "ecommerce",
      "automotive",
      "finance",
      "clerk",
      "hono",
    ],
    content: `Featured portfolio projects (plus the flagship NexVibe platform at https://nexvibe.tech):
${projectBlock}`,
    actions: [
      { type: "link", label: "AY Voice", url: "https://ayvoice.com" },
      { type: "link", label: "XGari", url: "https://xgari.com" },
      { type: "link", label: "Meghpeon", url: "https://meghpeon.shop" },
      { type: "link", label: "Kashly GitHub", url: "https://github.com/TheMehediHQ/Kashly" },
    ],
  },
  {
    id: "technical-skills",
    category: "skills",
    title: "Technical Skills & Core Stack",
    keywords: [
      "skill",
      "skills",
      "tech",
      "technologies",
      "stack",
      "frontend",
      "backend",
      "database",
      "devops",
      "cloud",
      "tools",
      "languages",
      "react",
      "next.js",
      "nextjs",
      "typescript",
      "javascript",
      "node",
      "nodejs",
      "nestjs",
      "express",
      "hono",
      "astro",
      "tailwind",
      "golang",
      "go",
      "prisma",
      "postgresql",
      "postgres",
      "mongodb",
      "redis",
      "docker",
      "aws",
      "linux",
      "nginx",
      "git",
    ],
    content: `Core Tech Stack (used across production apps and listed on portfolio):
${skillsByCategoryBlock}
- Additional Frameworks & Tools used in Production: NestJS, Hono, Astro, Tailwind CSS, Clerk Auth.`,
  },
  {
    id: "education-academics",
    category: "education",
    title: "Education",
    keywords: [
      "education",
      "degree",
      "university",
      "physics",
      "national university",
      "study",
      "academic",
      "bachelor",
      "bsc",
      "college",
    ],
    content: `Academic Background:
${educationBlock}`,
  },
  {
    id: "certificates-credentials",
    category: "certificates",
    title: "Certifications & Credentials",
    keywords: [
      "certificate",
      "certificates",
      "certification",
      "certifications",
      "credential",
      "gemini",
      "google",
      "aptis",
      "british council",
      "laravel",
      "hi-tech park",
      "blood donation",
    ],
    content: `Verified Certifications & Courses (viewable at /certificates):
${certificatesBlock}`,
    actions: [
      { type: "link", label: "View Certificates", url: "/certificates" },
    ],
  },
  {
    id: "blog-articles",
    category: "blogs",
    title: "Technical Writing & DEV.to Articles",
    keywords: [
      "blog",
      "blogs",
      "article",
      "articles",
      "post",
      "posts",
      "writing",
      "dev.to",
      "devto",
      "rss",
      "read",
    ],
    content: `Mehedi publishes technical articles and career notes on DEV.to (${DEVTO_PROFILE_URL}), synced live on the portfolio's /blog page (latest 3 also featured under Writing on the home page):
- Topics include React Hook patterns, React vs Next.js, Node.js core concepts, TypeScript core concepts, Git commit structure, and resume/cover-letter engineering guides.`,
    actions: [
      { type: "link", label: "Open /blog", url: "/blog" },
      { type: "link", label: "DEV.to Profile", url: DEVTO_PROFILE_URL },
    ],
  },
  {
    id: "media-events",
    category: "media",
    title: "Events, Talks & Community Media",
    keywords: [
      "media",
      "event",
      "events",
      "devfest",
      "gdg",
      "photo",
      "photos",
      "gallery",
      "conference",
      "award",
      "awards",
      "reunion",
    ],
    content: `Community & Event Highlights (/media page):
${mediaBlock}`,
    actions: [
      { type: "link", label: "View Media Gallery", url: "/media" },
    ],
  },
  {
    id: "quotes-inspiration",
    category: "quotes",
    title: "Quotes & Philosophy",
    keywords: [
      "quote",
      "quotes",
      "inspiration",
      "philosophy",
      "book",
      "books",
      "author",
      "rumi",
      "nietzsche",
      "murakami",
      "coelho",
      "einstein",
      "steve jobs",
      "james clear",
      "dijkstra",
      "feynman",
      "marcus aurelius",
    ],
    content: `Quotes & thinkers curated on /quotes (${inspirationItems.length} entries across Books, Philosophy, Physics & Science, and Software Craft):
- Authors & works featured: ${quoteAuthors}.`,
    actions: [
      { type: "link", label: "View Quotes", url: "/quotes" },
    ],
  },
  {
    id: "availability-hiring",
    category: "availability",
    title: "Availability & Hiring",
    keywords: [
      "available",
      "availability",
      "hire",
      "hiring",
      "work",
      "job",
      "contract",
      "freelance",
      "full-time",
      "remote",
      "onsite",
      "on-site",
      "uk",
      "timezone",
      "gmt+6",
      "opportunity",
      "schedule",
      "call",
      "meet",
      "book",
    ],
    content: `Availability & Hiring:
- Open to full-time remote Software Engineer / Forward Deployed Engineer roles worldwide and on-site roles in Bangladesh.
- Based in Dhaka, Bangladesh (GMT+6), with reliable daily working-hours overlap for global remote engineering teams.
- Direct booking for a 15-minute intro call: https://cal.com/TheMehediHQ/15min`,
    actions: [
      { type: "booking", label: "Schedule a 15-min Call", url: "https://cal.com/TheMehediHQ/15min" },
      { type: "email", label: "hello@mehedi-hasan.me", url: "mailto:hello@mehedi-hasan.me" },
    ],
  },
  {
    id: "contact-socials",
    category: "contact",
    title: "Contact Information & Social Links",
    keywords: [
      "contact",
      "email",
      "phone",
      "whatsapp",
      "call",
      "message",
      "social",
      "github",
      "linkedin",
      "twitter",
      "x",
      "hackerrank",
      "devto",
      "reach",
      "resume",
      "cv",
    ],
    content: `Public Contact & Social Profiles:
- Email: hello@mehedi-hasan.me
- WhatsApp: +880 1747 874 773 (https://wa.me/8801747874773)
- Cal.com (15-min call): https://cal.com/TheMehediHQ/15min
${socialLines}
- DEV.to: ${DEVTO_PROFILE_URL}
- HackerRank: https://www.hackerrank.com/profile/TheMehediHQ
- Resume PDF: ${personalInfo.resume}
- Location: Dhaka, Bangladesh (GMT+6)`,
    actions: [
      { type: "booking", label: "Schedule Call", url: "https://cal.com/TheMehediHQ/15min" },
      { type: "email", label: "Send Email", url: "mailto:hello@mehedi-hasan.me" },
      { type: "whatsapp", label: "WhatsApp Chat", url: "https://wa.me/8801747874773" },
      { type: "resume", label: "Download Resume", url: personalInfo.resume },
    ],
  },
];

/**
 * Full canonical portfolio context passed to cloud LLMs so answers never omit
 * facts due to keyword scoring limits or follow-up ambiguity.
 */
export const FULL_PORTFOLIO_CONTEXT = PORTFOLIO_KNOWLEDGE.map(
  (section) => `### ${section.title}\n${section.content}`
).join("\n\n");
