import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { personalInfo } from '@/data/personalInfo';
import { experiences } from '@/data/experience';
import { projects } from '@/data/projects';
import { skills } from '@/data/skills';
import { educations } from '@/data/education';
import { socials } from '@/data/socials';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL('https://mehedi-hasan.me')).origin;

  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const enPosts = posts.filter((p) => !p.id.startsWith('bn/'));
  const bnPosts = posts.filter((p) => p.id.startsWith('bn/'));

  const skillsByCategory = new Map<string, string[]>();
  for (const skill of skills) {
    const list = skillsByCategory.get(skill.category) ?? [];
    list.push(skill.name);
    skillsByCategory.set(skill.category, list);
  }

  const normalizedSocials = socials.map((s) => {
    if (s.href === 'https://twitter.com/themehedihq') {
      return { ...s, href: 'https://x.com/themehedihq' };
    }
    if (s.href === 'https://linkedin.com/in/themehedihq') {
      return { ...s, href: 'https://www.linkedin.com/in/themehedihq' };
    }
    return s;
  });

  const professionalProjects = projects.filter((p) => p.type === 'professional');
  const personalProjects = projects.filter((p) => p.type === 'personal');

  const lines: string[] = [
    `# ${personalInfo.name} — ${personalInfo.title} & Full-Stack Software Engineer`,
    '',
    `> Client-facing Software Engineer & Forward Deployed Engineer (FDE) based in Dhaka, Bangladesh (UTC+6). I turn real-world business problems into shipped, production-ready SaaS platforms, third-party API integrations, and practical AI systems (LLMs, AI Agents, RAG).`,
    '',
    '## Quick Facts for Recruiters & Hiring Managers',
    '',
    '- **Target Roles:** Forward Deployed Engineer (FDE), Full-Stack Software Engineer, AI Application Engineer, Solutions Engineer',
    '- **Availability:** Open to remote roles and high-impact engineering collaborations',
    '- **Location & Timezone:** Dhaka, Bangladesh (UTC+6) — flexible for async & global team overlap',
    '- **Track Record:** Shipped 3 production client platforms end-to-end (telecom/voice, automotive marketplace, e-commerce) plus SaaS internships and full-stack personal products',
    `- **Resume (PDF):** ${origin}${personalInfo.resume}`,
    '- **Book a 15-min Intro Call:** https://cal.com/TheMehediHQ/15min',
    '- **Direct Email:** hello@mehedi-hasan.me',
    `- **Interactive AI Q&A (Job-Fit & Stack):** ${origin}/ask/`,
    ...normalizedSocials.map((s) => `- **${s.label}:** ${s.href}`),
    '- **HackerRank:** https://www.hackerrank.com/profile/TheMehediHQ',
    '',
    '## Core Strengths',
    '',
    '- **Client-Facing Delivery (FDE Mindset):** Works directly with stakeholders to scope ambiguous business problems, integrate third-party systems, and ship production solutions quickly.',
    '- **Full-Stack Ownership:** End-to-end execution across React/Next.js frontends, Node.js/Hono/Python APIs, PostgreSQL/MongoDB data modeling, and Docker/AWS deployments.',
    '- **Practical AI Engineering:** Builds LLM-powered apps, AI agent workflows, RAG retrieval pipelines, and Vector DB-backed assistants focused on real business utility.',
    '',
    '## Professional Experience',
    '',
    ...experiences.flatMap((exp) => [
      `### ${exp.role} — ${exp.company}${exp.companyUrl ? ` (${exp.companyUrl})` : ''}`,
      `*${exp.period}*`,
      '',
      exp.description,
      ...(exp.highlights ?? []).map((h) => `- ${h}`),
      ...(exp.technologies?.length ? [`- **Technologies:** ${exp.technologies.join(', ')}`] : []),
      '',
    ]),
    '## Selected Production Work',
    '',
    ...professionalProjects.map((p) => {
      const links = [
        p.liveDemo ? `[Live](${p.liveDemo})` : null,
        p.github ? `[Case Study](${p.github})` : null,
      ]
        .filter(Boolean)
        .join(' · ');
      return `- **${p.title}:** ${p.details} **Stack:** ${p.technologies.join(', ')}.${links ? ` ${links}` : ''}`;
    }),
    '',
    ...(personalProjects.length
      ? [
          '## Personal Products',
          '',
          ...personalProjects.map((p) => {
            const links = [
              p.liveDemo ? `[Live](${p.liveDemo})` : null,
              p.github ? `[GitHub](${p.github})` : null,
            ]
              .filter(Boolean)
              .join(' · ');
            return `- **${p.title}:** ${p.details} **Stack:** ${p.technologies.join(', ')}.${links ? ` ${links}` : ''}`;
          }),
          '',
        ]
      : []),
    '## Technical Stack',
    '',
    ...Array.from(skillsByCategory.entries()).map(
      ([category, names]) => `- **${category}:** ${names.join(', ')}`
    ),
    '',
    '## Education',
    '',
    ...educations.map(
      (edu) =>
        `- **${edu.degree}** — ${edu.institution}${edu.location ? `, ${edu.location}` : ''} (${edu.period}). ${edu.description}`
    ),
    '',
    '## Portfolio Navigation',
    '',
    `- [Portfolio Home (English)](${origin}/): Overview, experience, projects, skills, education, and contact`,
    `- [Portfolio Home (Bangla)](${origin}/bn/): Localized Bangla edition`,
    `- [Ask AI About Mehedi](${origin}/ask/): Paste a job description or ask about stack, projects, and role fit`,
    `- [Technical Writing & Blog](${origin}/blog/): Articles on engineering, AI workflows, books, and personal reflections`,
    `- [Certificates](${origin}/certificates/): Verified certifications and technical coursework`,
    `- [Media & Community](${origin}/media/): Conferences, team events, and volunteer milestones`,
    `- [Quotes & Philosophy](${origin}/quotes/): Guiding principles and influential thinkers`,
    `- [RSS Feed](${origin}/rss.xml): All published English and Bangla posts`,
    `- [XML Sitemap](${origin}/sitemap-index.xml): Full crawlable site index`,
    '',
    '## Writing (English)',
    '',
    ...enPosts.map(
      (post) =>
        `- [${post.data.title}](${origin}/blog/${post.id}/): ${post.data.description}`
    ),
    '',
    '## Writing (Bangla)',
    '',
    ...bnPosts.map((post) => {
      const slug = post.id.replace(/^bn\//, '');
      return `- [${post.data.title}](${origin}/bn/blog/${slug}/): ${post.data.description}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
