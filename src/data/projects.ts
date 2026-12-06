import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "AY Voice",
    description:
      "Cloud communication platform unifying 4 API integrations for bulk calls, SMS, email, and payments.",
    image: "/projects/ayvoice.webp",
    technologies: ["Next.js", "Hono", "PostgreSQL", "Docker"],
    github: "https://github.com/TheMehediHQ/ayvoice-case-study",
    liveDemo: "https://ayvoice.com",
    details:
      "Built bulk campaign management, contact lists, delivery logs, and 4 production third-party API integrations (voice call, SMS, email, and payment) using Next.js, Hono, and PostgreSQL.",
    type: "professional",
  },
  {
    id: "2",
    title: "XGari",
    description:
      "Automotive marketplace with 5 user roles (Super Admin, Admin, Garage Mechanics, Employee, Client) for verified cars and service booking.",
    image: "/projects/xgari.webp",
    technologies: ["Next.js", "TypeScript", "Hono", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/xgari-case-study",
    liveDemo: "https://xgari.com",
    details:
      "Built a full-stack automotive platform with 5-tier role-based access (Super Admin, Admin, Garage Mechanics, Employee, Client), verified car listings, inspection reports, and maintenance booking.",
    type: "professional",
  },
  {
    id: "3",
    title: "Meghpeon",
    description:
      "E-commerce gifting storefront with a custom gift builder, checkout, and order tracking across 2 districts.",
    image: "/projects/meghpeon.webp",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/meghpeon-case-study",
    liveDemo: "https://meghpeon.shop",
    details:
      "Developed an editorial gifting e-commerce experience featuring curated collections, interactive custom gift box building, cart & checkout flows, and real-time order tracking across 2 delivery districts.",
    type: "professional",
  },
  {
    id: "5",
    title: "Kashly",
    description:
      "Personal finance app to track income, expenses, budgets, and goals in real time.",
    image: "/projects/kashly.webp",
    technologies: ["Next.js", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/Kashly",
    liveDemo: "https://kashly.mehedi-hasan.me",
    details:
      "Built a full-stack financial tracking platform with secure authentication via Clerk, real-time expense monitoring, smart budgeting, categorized transaction history, and a responsive UI using Next.js, Express, and MongoDB.",
    type: "personal",
  },
];

export const projectsBn: Project[] = [
  {
    id: "1",
    title: "AY Voice",
    description:
      "বাল্ক কল, SMS, ইমেইল এবং পেমেন্টের জন্য ৪টি API ইন্টিগ্রেশন সমৃদ্ধ ক্লাউড কমিউনিকেশন প্ল্যাটফর্ম।",
    image: "/projects/ayvoice.webp",
    technologies: ["Next.js", "Hono", "PostgreSQL", "Docker"],
    github: "https://github.com/TheMehediHQ/ayvoice-case-study",
    liveDemo: "https://ayvoice.com",
    details:
      "Next.js, Hono ও PostgreSQL ব্যবহার করে বাল্ক ক্যাম্পেইন ম্যানেজমেন্ট, কনট্যাক্ট লিস্ট, ডেলিভারি লগ এবং ৪টি প্রোডাকশন থার্ড-পার্টি API ইন্টিগ্রেশন (ভয়েস কল, SMS, ইমেইল এবং পেমেন্ট) তৈরি।",
    type: "professional",
  },
  {
    id: "2",
    title: "XGari",
    description:
      "যাচাইকৃত গাড়ি ও সার্ভিস বুকিংয়ের জন্য ৫টি ইউজার রোল (Super Admin, Admin, Garage Mechanics, Employee, Client) সমৃদ্ধ অটোমোটিভ মার্কেটপ্লেস।",
    image: "/projects/xgari.webp",
    technologies: ["Next.js", "TypeScript", "Hono", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/xgari-case-study",
    liveDemo: "https://xgari.com",
    details:
      "৫-স্তরের রোল-ভিত্তিক অ্যাক্সেস (Super Admin, Admin, Garage Mechanics, Employee, Client), ভেরিফায়েড গাড়ির লিস্টিং, ইন্সপেকশন রিপোর্ট এবং মেইনটেন্যান্স বুকিংসহ পূর্ণাঙ্গ অটোমোটিভ প্ল্যাটফর্ম তৈরি।",
    type: "professional",
  },
  {
    id: "3",
    title: "Meghpeon",
    description:
      "কাস্টম গিফট বিল্ডার, চেকআউট এবং ২ জেলায় অর্ডার ট্র্যাকিংসহ ই-কমার্স উপহার স্টোর।",
    image: "/projects/meghpeon.webp",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/meghpeon-case-study",
    liveDemo: "https://meghpeon.shop",
    details:
      "কিউরেটেড গিফট কালেকশন, কাস্টম গিফট বক্স বিল্ডার, কার্ট ও চেকআউট ফ্লো এবং ২টি ডেলিভারি জেলায় রিয়েল-টাইম অর্ডার ট্র্যাকিংসহ ই-কমার্স অভিজ্ঞতা নির্মাণ।",
    type: "professional",
  },
  {
    id: "5",
    title: "Kashly",
    description:
      "আয়, ব্যয়, বাজেট এবং আর্থিক লক্ষ্য রিয়েল-টাইম ড্যাশবোর্ডে ট্র্যাক করার পার্সোনাল ফাইন্যান্স অ্যাপ।",
    image: "/projects/kashly.webp",
    technologies: ["Next.js", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/Kashly",
    liveDemo: "https://kashly.mehedi-hasan.me",
    details:
      "Clerk অথেনটিকেশন, রিয়েল-টাইম খরচ মনিটরিং, স্মার্ট বাজেটিং এবং ক্যাটাগরিভিত্তিক ট্রানজেকশন হিস্ট্রিসহ Next.js, Express ও MongoDB দিয়ে তৈরি ফাইন্যান্স ট্র্যাকিং প্ল্যাটফর্ম।",
    type: "personal",
  },
];
