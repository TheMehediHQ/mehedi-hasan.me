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

  const lines: string[] = [
    `# ${personalInfo.name}`,
    '',
    `> ${personalInfo.title} based in Dhaka, Bangladesh. ${personalInfo.bio}`,
    '',
    `- Website: ${origin}/`,
    `- Bangla version: ${origin}/bn/`,
    `- Email: hello@mehedi-hasan.me`,
    `- Book a call: https://cal.com/TheMehediHQ/15min`,
    `- Resume: ${origin}${personalInfo.resume}`,
    ...socials.map((s) => `- ${s.label}: ${s.href}`),
    '- HackerRank: https://www.hackerrank.com/profile/TheMehediHQ',
    '',
    '## Current Focus',
    '',
    ...personalInfo.currentFocus.map((item) => `- ${item}`),
    '',
    '## Experience',
    '',
    ...experiences.flatMap((exp) => [
      `### ${exp.role} — ${exp.company} (${exp.period})`,
      exp.description,
      ...(exp.highlights ?? []).map((h) => `- ${h}`),
      ...(exp.technologies?.length ? [`- Tech: ${exp.technologies.join(', ')}`] : []),
      '',
    ]),
    '## Featured Projects',
    '',
    ...projects.map((p) => {
      const links = [
        p.liveDemo ? `Live: ${p.liveDemo}` : null,
        p.github ? `GitHub: ${p.github}` : null,
      ]
        .filter(Boolean)
        .join(' | ');
      return `- **${p.title}** (${p.type}) — ${p.description} Tech: ${p.technologies.join(', ')}.${links ? ` (${links})` : ''}`;
    }),
    '',
    '## Technical Skills',
    '',
    ...Array.from(skillsByCategory.entries()).map(
      ([category, names]) => `- **${category}:** ${names.join(', ')}`
    ),
    '',
    '## Education',
    '',
    ...educations.map(
      (edu) =>
        `- **${edu.degree}** — ${edu.institution}${edu.location ? `, ${edu.location}` : ''} (${edu.period}): ${edu.description}`
    ),
    '',
    '## Pages',
    '',
    `- [Home](${origin}/): Portfolio overview, experience, projects, skills, education, and contact`,
    `- [Home (Bangla)](${origin}/bn/): Bangla portfolio version`,
    `- [AI Version of Me](${origin}/ask/): Interactive AI chat to ask about Mehedi's experience, projects, stack, and availability`,
    `- [Blog](${origin}/blog/): Articles on software engineering, AI workflows, books, and personal reflections`,
    `- [Certificates](${origin}/certificates/): Professional certifications and completed courses`,
    `- [Quotes & Philosophy](${origin}/quotes/): Guiding principles and thinkers`,
    `- [Media](${origin}/media/): Events, offsites, and behind-the-scenes photos`,
    `- [RSS Feed](${origin}/rss.xml): All English and Bangla blog posts`,
    `- [Sitemap](${origin}/sitemap-index.xml): Full XML sitemap`,
    '',
    '## Blog Posts (English)',
    '',
    ...enPosts.map(
      (post) =>
        `- [${post.data.title}](${origin}/blog/${post.id}/): ${post.data.description}`
    ),
    '',
    '## Blog Posts (Bangla)',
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
