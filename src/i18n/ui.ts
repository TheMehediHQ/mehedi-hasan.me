export const ui = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.blog": "Blog",
    "nav.certificates": "Certificates",
    "nav.quotes": "Quotes",
    "nav.media": "Media",
    "nav.ask": "Ask Me",
    "nav.more": "More",
    "nav.menu": "Menu",
    "nav.close": "Close",

    // Section Titles
    "section.about": "About",
    "section.experience": "Experience",
    "section.projects": "Projects",
    "section.skills": "Tech Stack",
    "section.education": "Education",
    "section.github": "Coding Activity",
    "section.writing": "Writing",
    "section.contact": "Contact Me",

    // Contact Section
    "contact.availability": "Open to full-time remote Software Engineer roles worldwide, as well as on-site roles in Bangladesh. Feel free to get in touch.",
    "contact.email": "Email",
    "contact.location": "Location",
    "contact.locationValue": "Dhaka, Bangladesh (GMT+6)",
    "contact.whatsapp": "WhatsApp",
    "contact.scheduleCall": "Schedule a Call",
    "contact.social": "Social",
    "contact.name": "Name",
    "contact.namePlaceholder": "Your name",
    "contact.emailLabel": "Email",
    "contact.emailPlaceholder": "your@email.com",
    "contact.message": "Message",
    "contact.messagePlaceholder": "Tell me about the position or project...",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success": "Message sent successfully! I'll get back to you within 24–48 hours.",
    "contact.errorRequired": "All fields are required",
    "contact.errorEmail": "Please enter a valid email address",
    "contact.errorNetwork": "Network error. Please try again.",
    "contact.errorGeneric": "Failed to send message",

    // Blog
    "blog.title": "Blog",
    "blog.subtitle": "Writing code and sharing the journey.",
    "blog.searchPlaceholder": "Search articles...",
    "blog.all": "All",
    "blog.readTime": "min read",
    "blog.noArticles": "No articles found.",
    "blog.readArticle": "Read article",
    "blog.readMore": "Read more",
    "blog.emptyTitle": "No posts found",
    "blog.emptySubtitle": "Try a different search term or category.",

    // Footer & Misc
    "footer.copyright": "© 2026 Mehedi Hasan",
    "footer.lastVisitor": "Last visitor",
    "footer.justNow": "just now",
    "footer.minAgo": "min ago",
    "footer.hoursAgo": "h ago",
    "footer.daysAgo": "d ago",

    // 404
    "404.title": "404 — Page Not Found",
    "404.description": "The page you're looking for doesn't exist.",
    "404.notFound": "not found",
    "404.message": "The page you're looking for is no longer available.",
    "404.contactMe": "Contact me",
    "404.index": "Index",

    // Chatbot
    "chatbot.askMe": "Ask Me",
    "chatbot.title": "AI Portfolio Assistant",
    "chatbot.grounded": "Grounded in Mehedi's portfolio",
    "chatbot.welcome": "Hey there! 👋 I'm Mehedi's AI assistant. Ask me anything about his work, skills, projects, or how to get in touch — I'm here to help!",
    "chatbot.thinking": "Thinking...",
    "chatbot.placeholder": "Ask about skills, projects, experience...",
    "chatbot.groundedNote": "Answers are grounded in Mehedi's actual portfolio data.",
    "chatbot.prompt1": "What does Mehedi do?",
    "chatbot.prompt2": "What's his tech stack?",
    "chatbot.prompt3": "Show me his projects",
    "chatbot.prompt4": "Where has he worked?",
    "chatbot.prompt5": "Is he available for hire?",
    "chatbot.prompt6": "Can I book a call?",

    // Projects UI
    "project.liveDemo": "Live Demo",
    "project.github": "GitHub",
  },
} as const;

export function useTranslations(_lang?: string) {
  return function t(key: keyof (typeof ui)["en"]): string {
    return ui.en[key];
  };
}
