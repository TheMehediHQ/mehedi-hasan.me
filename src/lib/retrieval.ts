import { certificates } from "../data/certificates";
import { educations } from "../data/education";
import { experiences } from "../data/experience";
import { inspirationItems } from "../data/inspiration";
import { mediaEvents } from "../data/media";
import { personalInfo } from "../data/personalInfo";
import { PORTFOLIO_KNOWLEDGE, type KnowledgeSection } from "../data/portfolioKnowledge";
import { projects } from "../data/projects";
import { skills } from "../data/skills";
import { DEVTO_PROFILE_URL } from "./devto";

export interface RetrievalResult {
  sections: KnowledgeSection[];
  suggestedActions: Array<{
    type: "booking" | "resume" | "email" | "whatsapp" | "link";
    label: string;
    url: string;
  }>;
  contextText: string;
  detectedIntents: string[];
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u0980-\u09FF-]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2);
}

/**
 * Retrieve the most relevant portfolio knowledge sections and action buttons
 * based on the visitor query.
 */
export function retrievePortfolioKnowledge(query: string, maxSections = 4): RetrievalResult {
  const normalizedQuery = query.toLowerCase().trim();
  const queryTokens = tokenize(query);

  const detectedIntents: string[] = [];

  if (
    /\b(call|meeting|schedule|book|calendar|cal\.com|appointment)\b/i.test(normalizedQuery) ||
    /(কল|মিটিং|শিডিউল|বুক|সাক্ষাত|অ্যাপয়েন্টমেন্ট)/.test(query)
  ) {
    detectedIntents.push("booking");
  }
  if (
    /\b(resume|cv|pdf)\b/i.test(normalizedQuery) ||
    /(রেজুমে|সিভি|জীবনবৃত্তান্ত)/.test(query)
  ) {
    detectedIntents.push("resume");
  }
  if (
    /\b(hire|available|availability|job|jobs|role|roles|opportunity|contract|freelance|full-time|remote|onsite|on-site)\b/i.test(normalizedQuery) ||
    /\bwork with (mehedi|him|you)\b/i.test(normalizedQuery) ||
    /(কাজের জন্য|চাকরি|হায়ার|নিয়োগ|কাজে উন্মুক্ত|কাজের সুযোগ|ফ্রিলাইন্স)/.test(query)
  ) {
    detectedIntents.push("hiring");
  }
  if (
    /\b(project|projects|built|kashly|ayvoice|xgari|meghpeon|app|apps|software|product|products|portfolio)\b/i.test(normalizedQuery) ||
    /ay\s*voice/i.test(normalizedQuery) ||
    /(প্রজেক্ট|কাজগুলো|তৈরি|অ্যাপ|সফটওয়্যার)/.test(query)
  ) {
    detectedIntents.push("projects");
  }
  if (
    /\b(skill|skills|technology|technologies|tech|stack|frontend|backend|database|databases|devops|tools|languages|react|next|next\.js|nextjs|typescript|javascript|node|node\.js|nestjs|express|prisma|go|golang|hono|astro|tailwind|postgres|postgresql|mongo|mongodb|redis|docker|aws|linux|nginx|git)\b/i.test(normalizedQuery) ||
    /(দক্ষতা|প্রযুক্তি|টেক স্ট্যাক|স্ট্যাক|টুলস|ল্যাঙ্গুয়েজ)/.test(query)
  ) {
    detectedIntents.push("skills");
  }
  if (
    /\b(experience|work|worked|career|history|company|companies|intern|internship|nexvibe|apexiums|quantum|forward deployed|fde)\b/i.test(normalizedQuery) ||
    /(অভিজ্ঞতা|কর্মঅভিজ্ঞতা|কোথায় কাজ|ক্যারিয়ার|কোম্পানি|পদবি|নেক্সভাইব|অ্যাপেক্সিয়ামস)/.test(query)
  ) {
    detectedIntents.push("experience");
  }
  if (
    /\b(study|degree|university|education|physics|college|academic|bsc)\b/i.test(normalizedQuery) ||
    /(পড়াশোনা|শিক্ষা|শিক্ষাগত|ডিগ্রি|বিশ্ববিদ্যালয়|কলেজ|পদার্থবিজ্ঞান)/.test(query)
  ) {
    detectedIntents.push("education");
  }
  if (
    /\b(certificate|certificates|certification|certifications|credential|credentials|gemini|aptis|british council|laravel|hi-tech)\b/i.test(normalizedQuery) ||
    /(সার্টিফিকেট|সনদ|সার্টিফিকেশন)/.test(query)
  ) {
    detectedIntents.push("certificates");
  }
  if (
    /\b(media|event|events|devfest|gdg|photo|photos|gallery|conference|award|awards)\b/i.test(normalizedQuery) ||
    /(মিডিয়া|ইভেন্ট|ছবি|অ্যাওয়ার্ড)/.test(query)
  ) {
    detectedIntents.push("media");
  }
  if (
    /\b(quote|quotes|inspiration|philosophy|rumi|nietzsche|murakami|coelho|einstein|steve jobs|books)\b/i.test(normalizedQuery) ||
    /(উক্তি|দর্শন|বই)/.test(query)
  ) {
    detectedIntents.push("quotes");
  }
  if (
    /\b(email|contact|whatsapp|reach|message|social|socials|github|linkedin|twitter|x|hackerrank)\b/i.test(normalizedQuery) ||
    /(যোগাযোগ|ইমেইল|হোয়াটসঅ্যাপ|বার্তা|কথা বলতে)/.test(query)
  ) {
    detectedIntents.push("contact");
  }
  if (
    /\b(blog|blogs|article|articles|post|posts|writing|write|devto)\b/i.test(normalizedQuery) ||
    /dev\.to/i.test(normalizedQuery) ||
    /(ব্লগ|লেখা|আর্টিকেল)/.test(query)
  ) {
    detectedIntents.push("blogs");
  }

  const isPureGreeting =
    /^(hi|hello|hey|good\s*(morning|afternoon|evening)|howdy|greetings|sup|yo|what'?s?\s*up|assalamu\s*alaikum|salam)[!.,?\s]*$/i.test(normalizedQuery) ||
    /^(হ্যালো|হাই|সালাম|আসসালামু আলাইকুম|নমস্কার|কেমন আছেন)[!.,?\s]*$/.test(query.trim());

  if (isPureGreeting) {
    detectedIntents.push("greeting");
  }

  const isGenericOrBio =
    /\b(who|mehedi|about|tell me|summary|yourself|intro|specialize|specialization)\b/i.test(normalizedQuery) ||
    /(কে|মেহেদী|সম্পর্কে|পরিচয়|পরিচিতি|কী করেন)/.test(query);

  const scoredSections = PORTFOLIO_KNOWLEDGE.map((section) => {
    let score = 0;

    for (const keyword of section.keywords) {
      if (normalizedQuery.includes(keyword)) {
        score += 4;
      }
    }

    for (const token of queryTokens) {
      if (section.content.toLowerCase().includes(token)) {
        score += 1.5;
      }
      if (section.title.toLowerCase().includes(token)) {
        score += 3;
      }
    }

    if (detectedIntents.includes("booking") && (section.id === "availability-hiring" || section.id === "contact-socials")) {
      score += 12;
    }
    if (detectedIntents.includes("resume") && (section.id === "personal-bio" || section.id === "contact-socials")) {
      score += 10;
    }
    if (detectedIntents.includes("hiring") && section.id === "availability-hiring") {
      score += 12;
    }
    if (detectedIntents.includes("projects") && section.id === "projects-showcase") {
      score += 14;
    }
    if (detectedIntents.includes("skills") && section.id === "technical-skills") {
      score += 14;
    }
    if (detectedIntents.includes("experience") && section.id === "work-experience") {
      score += 14;
    }
    if (detectedIntents.includes("education") && section.id === "education-academics") {
      score += 14;
    }
    if (detectedIntents.includes("certificates") && section.id === "certificates-credentials") {
      score += 14;
    }
    if (detectedIntents.includes("media") && section.id === "media-events") {
      score += 14;
    }
    if (detectedIntents.includes("quotes") && section.id === "quotes-inspiration") {
      score += 14;
    }
    if (detectedIntents.includes("contact") && section.id === "contact-socials") {
      score += 14;
    }
    if (detectedIntents.includes("blogs") && section.id === "blog-articles") {
      score += 14;
    }
    if (isGenericOrBio && section.id === "personal-bio") {
      score += 10;
    }

    return { section, score };
  });

  scoredSections.sort((a, b) => b.score - a.score);

  let selected = scoredSections
    .filter((item) => item.score > 0)
    .slice(0, maxSections)
    .map((item) => item.section);

  if (isPureGreeting) {
    selected = PORTFOLIO_KNOWLEDGE.filter((s) => s.id === "personal-bio");
  }

  if (selected.length === 0) {
    selected = PORTFOLIO_KNOWLEDGE.filter(
      (s) => s.id === "personal-bio" || s.id === "work-experience" || s.id === "technical-skills"
    );
  }

  const actionsMap = new Map<string, NonNullable<KnowledgeSection["actions"]>[number]>();
  for (const s of selected) {
    if (s.actions) {
      for (const act of s.actions) {
        actionsMap.set(act.url, act);
      }
    }
  }

  const hasBengali = /[\u0980-\u09FF]/.test(query);

  if (detectedIntents.includes("booking") || detectedIntents.includes("hiring")) {
    actionsMap.set("https://cal.com/TheMehediHQ/15min", {
      type: "booking",
      label: hasBengali ? "১৫ মিনিটের কল বুক করুন" : "Schedule a 15-min Call",
      url: "https://cal.com/TheMehediHQ/15min",
    });
  }
  if (detectedIntents.includes("resume")) {
    actionsMap.set(personalInfo.resume, {
      type: "resume",
      label: hasBengali ? "Resume দেখুন (PDF)" : "View Resume (PDF)",
      url: personalInfo.resume,
    });
  }

  let suggestedActions = Array.from(actionsMap.values()).slice(0, 3);
  if (hasBengali) {
    suggestedActions = suggestedActions.map((act) => {
      if (act.type === "booking") return { ...act, label: "১৫ মিনিটের কল বুক করুন" };
      if (act.type === "resume") return { ...act, label: "Resume দেখুন (PDF)" };
      if (act.type === "email") return { ...act, label: "ইমেইল পাঠান" };
      if (act.type === "whatsapp") return { ...act, label: "হোয়াটসঅ্যাপ চ্যাট" };
      return act;
    });
  }

  const contextText = selected
    .map((s) => `### ${s.title}\n${s.content}`)
    .join("\n\n");

  return {
    sections: selected,
    suggestedActions,
    contextText,
    detectedIntents,
  };
}

/**
 * Deterministic grounded responder used when no external AI API key is configured
 * or when the upstream AI provider times out/errors. Built directly from `src/data/*`.
 */
export function generateLocalPortfolioResponse(
  query: string,
  isBn = false
): { text: string; actions: RetrievalResult["suggestedActions"] } {
  const retrieval = retrievePortfolioKnowledge(query, 3);
  const q = query.toLowerCase();
  const isBengali = isBn || /[\u0980-\u09FF]/.test(query);

  const localizeActions = (
    acts: RetrievalResult["suggestedActions"]
  ): RetrievalResult["suggestedActions"] => {
    if (!isBengali) return acts;
    return acts.map((act) => {
      if (act.type === "booking") return { ...act, label: "১৫ মিনিটের কল বুক করুন" };
      if (act.type === "resume") return { ...act, label: "Resume দেখুন (PDF)" };
      if (act.type === "email") return { ...act, label: "ইমেইল পাঠান" };
      if (act.type === "whatsapp") return { ...act, label: "হোয়াটসঅ্যাপ চ্যাট" };
      return act;
    });
  };

  // 1. Booking / Call
  if (retrieval.detectedIntents.includes("booking")) {
    return {
      text: isBengali
        ? "অবশ্যই! আপনি সরাসরি Cal.com থেকে মেহেদীর সাথে ১৫ মিনিটের একটি কল শিডিউল করতে পারেন অথবা hello@mehedi-hasan.me-তে ইমেইল পাঠাতে পারেন।"
        : "You can book a 15-minute intro call directly on Cal.com, or email Mehedi at hello@mehedi-hasan.me.",
      actions: localizeActions([
        { type: "booking", label: "Schedule a 15-min Call", url: "https://cal.com/TheMehediHQ/15min" },
        { type: "email", label: "Email Directly", url: "mailto:hello@mehedi-hasan.me" },
      ]),
    };
  }

  // 2. Resume
  if (retrieval.detectedIntents.includes("resume")) {
    return {
      text: isBengali
        ? "অবশ্যই! নিচের লিংকে মেহেদীর সম্পূর্ণ Resume (PDF) রয়েছে—এতে তাঁর Forward Deployed Engineer ও ফুল-স্ট্যাক অভিজ্ঞতা, প্রজেক্ট, স্কিল ও শিক্ষাগত যোগ্যতার বিস্তারিত পাবেন।"
        : "Here is Mehedi's Resume (PDF) covering his Forward Deployed Engineer experience, production projects, technical stack, and education.",
      actions: localizeActions([
        { type: "resume", label: "View Resume (PDF)", url: personalInfo.resume },
      ]),
    };
  }

  // 3. Single specific project lookup (when asking specifically about one project without listing multiple)
  const matchedProjects = projects.filter((p) => {
    const titleLower = p.title.toLowerCase();
    const compactTitle = titleLower.replace(/\s+/g, "");
    return q.includes(titleLower) || q.includes(compactTitle);
  });

  if (matchedProjects.length === 1 && !/\b(projects|all projects|walk me through)\b/i.test(q)) {
    const p = matchedProjects[0];
    const actions: RetrievalResult["suggestedActions"] = [];
    if (p.liveDemo) actions.push({ type: "link", label: `Visit ${p.title}`, url: p.liveDemo });
    if (p.github) actions.push({ type: "link", label: `${p.title} Repo / Case Study`, url: p.github });

    return {
      text: isBengali
        ? `**${p.title}** (${p.type === "professional" ? "কমার্শিয়াল" : "সাইড প্রজেক্ট"}): ${p.details}\n\n• **টেক স্ট্যাক:** ${p.technologies.join(", ")}${p.liveDemo ? `\n• **লাইভ:** ${p.liveDemo}` : ""}`
        : `**${p.title}** (${p.type === "professional" ? "Commercial" : "Side Project"}): ${p.details}\n\n• **Tech Stack:** ${p.technologies.join(", ")}${p.liveDemo ? `\n• **Live:** ${p.liveDemo}` : ""}`,
      actions,
    };
  }

  // 4. Certificates
  if (retrieval.detectedIntents.includes("certificates")) {
    const certList = certificates
      .map((c) => `• **${c.name}** — ${c.issuer} (${c.date})`)
      .join("\n");
    return {
      text: isBengali
        ? `মেহেদীর অর্জিত সার্টিফিকেশনসমূহ:\n\n${certList}`
        : `Mehedi's certifications & credentials:\n\n${certList}`,
      actions: [{ type: "link", label: "View Certificates", url: "/certificates" }],
    };
  }

  // 5. Media / Events
  if (retrieval.detectedIntents.includes("media")) {
    const eventList = mediaEvents
      .map((ev) => `• **${ev.title}** (${ev.subtitle}) — ${ev.location}, ${ev.date}`)
      .join("\n");
    return {
      text: isBengali
        ? `ইভেন্ট ও কমিউনিটি গ্যালারি (/media):\n\n${eventList}`
        : `Featured events & community milestones on /media:\n\n${eventList}`,
      actions: [{ type: "link", label: "View Media Gallery", url: "/media" }],
    };
  }

  // 6. Quotes
  if (retrieval.detectedIntents.includes("quotes")) {
    const authors = Array.from(new Set(inspirationItems.map((i) => i.author))).join(", ");
    return {
      text: isBengali
        ? `/quotes পাতায় মেহেদীর প্রিয় ${inspirationItems.length}টি উক্তি ও চিন্তাভাবনা সংরক্ষিত আছে (${authors})।`
        : `Mehedi curates ${inspirationItems.length} quotes on /quotes across Books, Philosophy, Science, and Software Craft—featuring ${authors}.`,
      actions: [{ type: "link", label: "Open /quotes", url: "/quotes" }],
    };
  }

  // 7. Experience (including NexVibe FDE, Apexiums, Quantum)
  if (retrieval.detectedIntents.includes("experience")) {
    const expList = experiences
      .map((exp, idx) => {
        const bullets = exp.highlights?.length ? ` (${exp.highlights.join(" ")})` : "";
        return `${idx + 1}. **${exp.role} at ${exp.company}** (${exp.period}): ${exp.description}${bullets}`;
      })
      .join("\n\n");

    return {
      text: isBengali
        ? `মেহেদীর কাজের অভিজ্ঞতা:\n\n${expList}`
        : `Mehedi's experience:\n\n${expList}`,
      actions: localizeActions([
        { type: "resume", label: "View Resume (PDF)", url: personalInfo.resume },
      ]),
    };
  }

  // 8. Projects overview
  if (retrieval.detectedIntents.includes("projects")) {
    const list = projects
      .map((p) => `• **${p.title}** (${p.type === "professional" ? "Commercial" : "Side Project"}): ${p.description} Stack: ${p.technologies.join(", ")}.`)
      .join("\n");

    return {
      text: isBengali
        ? `মেহেদীর পোর্টফোলিওর উল্লেখযোগ্য প্রজেক্টসমূহ:\n\n${list}`
        : `Here are the production & side projects featured on Mehedi's portfolio:\n\n${list}`,
      actions: [
        { type: "link", label: "AY Voice", url: "https://ayvoice.com" },
        { type: "link", label: "XGari", url: "https://xgari.com" },
        { type: "link", label: "Meghpeon", url: "https://meghpeon.shop" },
        { type: "link", label: "Kashly GitHub", url: "https://github.com/TheMehediHQ/Kashly" },
      ],
    };
  }

  // 9. Skills & Tech Stack
  if (retrieval.detectedIntents.includes("skills")) {
    const groups = new Map<string, string[]>();
    for (const s of skills) {
      const arr = groups.get(s.category) ?? [];
      arr.push(s.name);
      groups.set(s.category, arr);
    }
    const groupedText = Array.from(groups.entries())
      .map(([cat, names]) => `• **${cat}:** ${names.join(", ")}`)
      .join("\n");

    return {
      text: isBengali
        ? `মেহেদীর টেক স্ট্যাক:\n\n${groupedText}\n• **প্রোডাকশন ফ্রেমওয়ার্ক:** NestJS, Hono, Astro, Tailwind CSS`
        : `Mehedi's core tech stack:\n\n${groupedText}\n• **Production Frameworks:** NestJS, Hono, Astro, Tailwind CSS`,
      actions: localizeActions([
        { type: "resume", label: "View Resume (PDF)", url: personalInfo.resume },
      ]),
    };
  }

  // 10. Hiring / Availability
  if (retrieval.detectedIntents.includes("hiring")) {
    return {
      text: isBengali
        ? "হ্যাঁ! মেহেদী বর্তমানে বিশ্বব্যাপী ফুল-টাইম রিমোট (GMT+6 থেকে সহজেই ওভারল্যাপসহ) এবং বাংলাদেশে অন-সাইট Software Engineer / Forward Deployed Engineer (FDE) রোলের জন্য উন্মুক্ত।"
        : "Yes! Mehedi is open to full-time remote Software Engineer / Forward Deployed Engineer (FDE) roles worldwide (with strong GMT+6 overlap) and on-site roles in Bangladesh.",
      actions: localizeActions([
        { type: "booking", label: "Schedule a 15-min Call", url: "https://cal.com/TheMehediHQ/15min" },
        { type: "email", label: "hello@mehedi-hasan.me", url: "mailto:hello@mehedi-hasan.me" },
      ]),
    };
  }

  // 11. Education
  if (retrieval.detectedIntents.includes("education")) {
    const ed = educations[0];
    return {
      text: isBengali
        ? `মেহেদী **${ed.institution}** (${ed.location}) থেকে **${ed.degree}** (${ed.period}) সম্পন্ন করেছেন। বিষয়সমূহ: ${ed.subjects?.join(", ")}।`
        : `Mehedi completed a **${ed.degree}** (${ed.period}) at **${ed.institution}**, ${ed.location}, covering ${ed.subjects?.join(", ")}.`,
      actions: localizeActions([
        { type: "resume", label: "View Resume (PDF)", url: personalInfo.resume },
      ]),
    };
  }

  // 12. Contact
  if (retrieval.detectedIntents.includes("contact")) {
    return {
      text: isBengali
        ? "মেহেদীর সাথে যোগাযোগের মাধ্যম:\n\n• **Email:** hello@mehedi-hasan.me\n• **WhatsApp:** +880 1747 874 773\n• **Cal.com:** https://cal.com/TheMehediHQ/15min\n• **Location:** Dhaka, Bangladesh (GMT+6)"
        : "You can reach Mehedi via:\n\n• **Email:** hello@mehedi-hasan.me\n• **WhatsApp:** +880 1747 874 773\n• **Cal.com:** https://cal.com/TheMehediHQ/15min\n• **Location:** Dhaka, Bangladesh (GMT+6)",
      actions: localizeActions([
        { type: "booking", label: "Schedule Call", url: "https://cal.com/TheMehediHQ/15min" },
        { type: "email", label: "Send Email", url: "mailto:hello@mehedi-hasan.me" },
        { type: "whatsapp", label: "WhatsApp Chat", url: "https://wa.me/8801747874773" },
      ]),
    };
  }

  // 13. Blogs / DEV.to
  if (retrieval.detectedIntents.includes("blogs")) {
    return {
      text: isBengali
        ? `মেহেদী DEV.to (${DEVTO_PROFILE_URL})-এ React, Next.js, TypeScript, Node.js, Git ও টেক ক্যারিয়ার নিয়ে নিয়মিত আর্টিকেল লেখেন, যা /blog পাতায় লাইভ দেখানো হয়।`
        : `Mehedi writes technical articles and career guides on DEV.to (${DEVTO_PROFILE_URL}) covering React Hooks, React vs Next.js, Node.js, TypeScript, and Git—synced live on /blog.`,
      actions: [
        { type: "link", label: "Open /blog", url: "/blog" },
        { type: "link", label: "DEV.to Profile", url: DEVTO_PROFILE_URL },
      ],
    };
  }

  // 14. Pure Greeting
  if (retrieval.detectedIntents.includes("greeting")) {
    return {
      text: isBengali
        ? "হ্যালো! 👋 আমি মেহেদীর AI ভার্সন। তাঁর Forward Deployed Engineering অভিজ্ঞতা, প্রজেক্ট, টেক স্ট্যাক বা যোগাযোগ নিয়ে কী জানতে চান?"
        : "Hey there! 👋 I'm the AI version of Mehedi. Ask me about his Forward Deployed Engineering experience, production projects, tech stack, or availability.",
      actions: localizeActions([
        { type: "booking", label: "Schedule a Call", url: "https://cal.com/TheMehediHQ/15min" },
        { type: "resume", label: "View Resume (PDF)", url: personalInfo.resume },
      ]),
    };
  }

  // 15. Default grounded overview
  return {
    text: isBengali
      ? "মেহেদী হাসান ঢাকা, বাংলাদেশ ভিত্তিক একজন Software Engineer ও Forward Deployed Engineer (FDE)। তিনি TypeScript, React, Next.js, Node.js, NestJS, Hono ও PostgreSQL দিয়ে স্কেলেবল SaaS ও কাস্টম এপিআই ইন্টিগ্রেশন তৈরি করেন (যেমন AY Voice, XGari, Meghpeon)। তাঁর প্রজেক্ট, অভিজ্ঞতা বা রোল সম্পর্কে আর কী জানতে চান?"
      : "Mehedi Hasan is a Software Engineer and Forward Deployed Engineer (FDE) based in Dhaka, Bangladesh. He builds full-stack SaaS apps, scalable backends, and production APIs with TypeScript, React, Next.js, Node.js, NestJS, Hono, and PostgreSQL—shipping products like AY Voice, XGari, and Meghpeon. What would you like to explore next?",
    actions: localizeActions(retrieval.suggestedActions),
  };
}
