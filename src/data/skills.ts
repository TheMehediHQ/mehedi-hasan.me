export interface SkillItem {
  name: string;
  icon: string;
  category:
    | "Backend & Languages"
    | "Databases & Caching"
    | "DevOps & Cloud"
    | "Testing & QA"
    | "Frontend"
    | "Tools & AI";
}

export const skillCategories: SkillItem["category"][] = [
  "Backend & Languages",
  "Databases & Caching",
  "DevOps & Cloud",
  "Testing & QA",
  "Frontend",
  "Tools & AI",
];

export const skills: SkillItem[] = [
  // Backend & Languages
  { name: "Go", icon: "go.svg", category: "Backend & Languages" },
  { name: "TypeScript", icon: "typescript.svg", category: "Backend & Languages" },
  { name: "JavaScript", icon: "javascript.svg", category: "Backend & Languages" },
  { name: "Python", icon: "python.svg", category: "Backend & Languages" },
  { name: "Node.js", icon: "nodejs.svg", category: "Backend & Languages" },
  { name: "Hono", icon: "hono.svg", category: "Backend & Languages" },
  { name: "Express.js", icon: "express.svg", category: "Backend & Languages" },
  { name: "FastAPI", icon: "fastapi.svg", category: "Backend & Languages" },
  { name: "REST / GraphQL", icon: "graphql.svg", category: "Backend & Languages" },

  // Databases & Caching
  { name: "PostgreSQL", icon: "postgresql.svg", category: "Databases & Caching" },
  { name: "MongoDB", icon: "mongodb.svg", category: "Databases & Caching" },
  { name: "Redis", icon: "redis.svg", category: "Databases & Caching" },
  { name: "Prisma ORM", icon: "prisma.svg", category: "Databases & Caching" },

  // DevOps & Cloud
  { name: "Docker", icon: "docker.svg", category: "DevOps & Cloud" },
  { name: "Kubernetes", icon: "kubernetes.svg", category: "DevOps & Cloud" },
  { name: "Terraform", icon: "terraform.svg", category: "DevOps & Cloud" },
  { name: "Linux", icon: "linux.svg", category: "DevOps & Cloud" },
  { name: "Nginx", icon: "nginx.svg", category: "DevOps & Cloud" },
  { name: "GitHub Actions", icon: "github-actions.svg", category: "DevOps & Cloud" },
  { name: "AWS", icon: "aws.svg", category: "DevOps & Cloud" },
  { name: "Cloudflare", icon: "cloudflare.svg", category: "DevOps & Cloud" },
  { name: "Vercel", icon: "vercel.svg", category: "DevOps & Cloud" },

  // Testing & QA
  { name: "Playwright", icon: "playwright.svg", category: "Testing & QA" },
  { name: "Cypress", icon: "cypress.svg", category: "Testing & QA" },
  { name: "Selenium", icon: "selenium.svg", category: "Testing & QA" },
  { name: "Postman", icon: "postman.svg", category: "Testing & QA" },
  { name: "API / Load Testing (k6)", icon: "k6.svg", category: "Testing & QA" },
  { name: "Jest", icon: "jest.svg", category: "Testing & QA" },
  { name: "Vitest", icon: "vitest.svg", category: "Testing & QA" },

  // Frontend (Supporting)
  { name: "React", icon: "react.svg", category: "Frontend" },
  { name: "Next.js", icon: "nextjs.svg", category: "Frontend" },
  { name: "Astro", icon: "astro.svg", category: "Frontend" },
  { name: "Tailwind CSS", icon: "tailwind.svg", category: "Frontend" },

  // Tools & AI
  { name: "Cursor", icon: "cursor.svg", category: "Tools & AI" },
  { name: "Claude", icon: "claude.svg", category: "Tools & AI" },
  { name: "Gemini", icon: "gemini.svg", category: "Tools & AI" },
  { name: "OpenAI", icon: "openai.svg", category: "Tools & AI" },
  { name: "Git", icon: "git.svg", category: "Tools & AI" },
];
