import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "AY Voice",
    description:
      "A cloud-based SMS and voice platform for businesses to manage campaigns, contacts, and bulk communications efficiently.",
    image: "/projects/ayvoice.webp",
    technologies: ["Next.js", "Hono", "PostgreSQL", "Docker"],
    github: "https://github.com/TheMehediHQ/ayvoice-case-study",
    liveDemo: "https://ayvoice.com",
    details:
      "Developed a communication platform with campaign management, contact organization, message history, and third-party API integration for bulk SMS and voice call services.",
    type: "professional",
  },
  {
    id: "2",
    title: "XGari",
    description:
      "An automotive marketplace and vehicle inspection platform to buy and sell verified used cars with transparent pricing, consultation, and maintenance support.",
    image: "/projects/xgari.webp",
    technologies: ["Next.js", "TypeScript", "Hono", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/xgari-case-study",
    liveDemo: "https://xgari.com",
    details:
      "Built a full-stack automotive platform featuring verified car listings, inspection reports, seller submission workflows, consultation booking, and vehicle maintenance services.",
    type: "professional",
  },
  {
    id: "3",
    title: "Meghpeon",
    description:
      "A curated e-commerce gifting storefront with collections, a custom 'Build Your Gift' builder, shopping cart, and nationwide order tracking across all 64 districts.",
    image: "/projects/meghpeon.webp",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/meghpeon-case-study",
    liveDemo: "https://meghpeon.shop",
    details:
      "Developed an editorial gifting e-commerce experience featuring curated collections, interactive custom gift box building, cart & checkout flows, and real-time order tracking.",
    type: "professional",
  },
  {
    id: "4",
    title: "NexVibe",
    description:
      "A modern software and AI agency platform showcasing web and mobile engineering services, client work, and conversion-focused interactive layouts.",
    image: "/projects/nexvibe.webp",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/nexvibe-case-study",
    liveDemo: "https://nexvibe.tech",
    details:
      "Built the flagship agency website for NexVibe with responsive interactive sections, high Lighthouse performance, clean brand storytelling, and inquiry funnels.",
    type: "professional",
  },
  {
    id: "5",
    title: "Kashly",
    description:
      "A modern money management app for tracking income, expenses, budgets, and financial goals with real-time dashboards.",
    image: "/projects/kashly.webp",
    technologies: [
      "Next.js",
      "TypeScript",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
    github: "https://github.com/TheMehediHQ/Kashly",
    liveDemo: "https://kashly.mehedi-hasan.me",
    details:
      "Built a full-stack financial tracking platform with secure authentication via Clerk, real-time expense monitoring, smart budgeting, categorized transaction history, and a responsive UI using Next.js, Express, and MongoDB.",
    type: "personal",
  },
  {
    id: "6",
    title: "Foodly",
    description:
      "Foodly is a smart food inventory app that tracks expiry dates, monitors freshness, and helps prevent food waste.",
    image: "/projects/foodly.webp",
    technologies: [
      "React",
      "Express",
      "MongoDB",
      "Firebase",
      "Tailwind CSS",
    ],
    github: "https://github.com/TheMehediHQ/Foodly",
    liveDemo: "https://foodly.mehedi-hasan.me",
    details:
      "Built a full-stack food inventory application with secure authentication via Clerk, expiry date tracking, freshness monitoring, waste prevention, and a responsive UI using React, Express, MongoDB, Firebase, and Tailwind CSS.",
    type: "personal",
  }
];

export const projectsBn: Project[] = [
  {
    id: "1",
    title: "AY Voice",
    description:
      "ব্যবসায়িক ক্যাম্পেইন, কনট্যাক্ট তালিকা এবং বাল্ক যোগাযোগ দক্ষভাবে পরিচালনার জন্য ক্লাউড-ভিত্তিক এসএমএস ও ভয়েস প্ল্যাটফর্ম।",
    image: "/projects/ayvoice.webp",
    technologies: ["Next.js", "Hono", "PostgreSQL", "Docker"],
    github: "https://github.com/TheMehediHQ/ayvoice-case-study",
    liveDemo: "https://ayvoice.com",
    details:
      "ক্যাম্পেইন পরিচালনা, কনট্যাক্ট ম্যানেজমেন্ট এবং বাল্ক এসএমএস ও ভয়েস কল সার্ভিসের জন্য এপিআই ইন্টিগ্রেশনসহ একটি পূর্ণাঙ্গ যোগাযোগ প্ল্যাটফর্ম তৈরি।",
    type: "professional",
  },
  {
    id: "2",
    title: "XGari",
    description:
      "যাচাইকৃত গাড়ির ইন্সপেকশন রিপোর্ট, স্বচ্ছ মূল্য এবং কনসালটেশন ও মেইনটেন্যান্স সুবিধাসহ নির্ভরযোগ্যভাবে ব্যবহৃত গাড়ি কেনাবেচার অটোমোটিভ মার্কেটপ্লেস।",
    image: "/projects/xgari.webp",
    technologies: ["Next.js", "TypeScript", "Hono", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/xgari-case-study",
    liveDemo: "https://xgari.com",
    details:
      "ভেরিফায়েড গাড়ির লিস্টিং, ইন্সপেকশন রিপোর্ট, সেল ফ্লো, কনসালটেশন বুকিং এবং মেইনটেন্যান্স সার্ভিসসহ একটি পূর্ণাঙ্গ ফুল-স্ট্যাক অটোমোটিভ প্ল্যাটফর্ম তৈরি।",
    type: "professional",
  },
  {
    id: "3",
    title: "Meghpeon",
    description:
      "কিউরেটেড গিফট কালেকশন, কাস্টম 'Build Your Gift' ফিচার, শপিং ব্যাগ এবং সারাদেশের ৬৪ জেলায় ডেলিভারি ও অর্ডার ট্র্যাকিংসহ ই-কমার্স উপহার স্টোর।",
    image: "/projects/meghpeon.webp",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/meghpeon-case-study",
    liveDemo: "https://meghpeon.shop",
    details:
      "কাস্টম গিফট হ্যাম্পার বিল্ডার, কালেকশন ব্রাউজিং, শপিং ব্যাগ চেকআউট এবং রিয়েল-টাইম অর্ডার ট্র্যাকিংসহ নান্দনিক ই-কমার্স ওয়েব অ্যাপ্লিকেশন তৈরি।",
    type: "professional",
  },
  {
    id: "4",
    title: "NexVibe",
    description:
      "ওয়েব ও মোবাইল অ্যাপ্লিকেশন ডেভেলপমেন্ট সার্ভিস, ক্লায়েন্ট প্রজেক্ট এবং ইন্টারঅ্যাক্টিভ ইউএক্স সমৃদ্ধ একটি আধুনিক সফটওয়্যার ও এআই এজেন্সি প্ল্যাটফর্ম।",
    image: "/projects/nexvibe.webp",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/TheMehediHQ/nexvibe-case-study",
    liveDemo: "https://nexvibe.tech",
    details:
      "উচ্চ পারফরম্যান্স, রেসপনসিভ লেআউট এবং স্মুথ ইন্টারঅ্যাকশনসহ নেক্সভাইব সফটওয়্যার এজেন্সির অফিশিয়াল ওয়েবসাইট নির্মাণ।",
    type: "professional",
  },
  {
    id: "5",
    title: "Kashly",
    description:
      "আয়, ব্যয়, বাজেট এবং আর্থিক লক্ষ্য রিয়েল-টাইম ড্যাশবোর্ডে ট্র্যাক করার জন্য একটি আধুনিক পার্সোনাল মানি ম্যানেজমেন্ট অ্যাপ।",
    image: "/projects/kashly.webp",
    technologies: [
      "Next.js",
      "TypeScript",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
    github: "https://github.com/TheMehediHQ/Kashly",
    liveDemo: "https://kashly.mehedi-hasan.me",
    details:
      "নিরাপদ অথেনটিকেশন, রিয়েল-টাইম খরচ ট্র্যাকিং এবং স্মার্ট বাজেট ক্যাটাগরি নিয়ে তৈরি ফুল-স্ট্যাক আর্থিক ট্র্যাকিং প্ল্যাটফর্ম।",
    type: "personal",
  },
  {
    id: "6",
    title: "Foodly",
    description:
      "খাবারের মেয়াদোত্তীর্ণ তারিখ ট্র্যাক, সতেজতা পর্যবেক্ষণ এবং খাদ্য অপচয় রোধে সহায়তাকারী একটি স্মার্ট ফুড ইনভেন্টরি অ্যাপ।",
    image: "/projects/foodly.webp",
    technologies: [
      "React",
      "Express",
      "MongoDB",
      "Firebase",
      "Tailwind CSS",
    ],
    github: "https://github.com/TheMehediHQ/Foodly",
    liveDemo: "https://foodly.mehedi-hasan.me",
    details:
      "মেয়াদোত্তীর্ণ হওয়ার তারিখ ট্র্যাকিং, স্মার্ট সতর্কতা এবং অপচয় রোধের সুবিধাসহ তৈরি ফুল-স্ট্যাক ফুড ইনভেন্টরি অ্যাপ্লিকেশন।",
    type: "personal",
  }
];
