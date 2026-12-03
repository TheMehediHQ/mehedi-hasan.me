import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Software Engineer - Level 1",
    company: "NexVibe",
    companyUrl: "https://www.nexvibe.tech",
    period: "January 2026 - October 2026",
    description:
      "Full-stack software engineer building production SaaS, communication, and e-commerce platforms from architecture through deployment.",
    highlights: [
      "Built end-to-end features and third-party API integrations across AYVoice (bulk call, SMS & email), Meghpeon, and XGari.",
      "Engineered full-stack web modules and REST/Hono endpoints using Astro, Hono, Next.js, TypeScript, and PostgreSQL.",
      "Owned responsive UI delivery, data modeling, and release workflows across multiple client products."
    ],
    technologies: ["Astro", "Hono", "Next.js", "TypeScript", "PostgreSQL", "Node.js"]
  },
  {
    id: "2",
    role: "Full Stack Developer Intern",
    company: "Apexiums Technologies",
    companyUrl: "https://www.apexiumstechnologies.com",
    period: "October 2025 - December 2025",
    description:
      "Contributed to production client applications and the core School Management SaaS platform.",
    highlights: [
      "Developed live React interfaces and RESTful API integrations for the School Management SaaS suite.",
      "Implemented backend endpoints and database workflows using Node.js, Express, and PostgreSQL.",
      "Collaborated across product and engineering to take feature specs into live production builds."
    ],
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "AWS"],
  },
  {
    id: "3",
    role: "Volunteer",
    company: "Quantum Foundation",
    companyUrl: "https://quantummethod.org",
    period: "January 2015 - Present",
    description:
      "Long-term community volunteer supporting humanitarian outreach, student mentoring, and voluntary blood donation initiatives.",
    highlights: [
      "Actively supported regular voluntary blood donation drives and community relief activities.",
      "Mentored students and coordinated local youth outreach, leadership, and public speaking programs."
    ],
    technologies: ["Motivational Speaking", "Community Outreach", "Leadership", "Public Speaking"],
    type: "volunteer",
  }
];

export const experiencesBn: Experience[] = [
  {
    id: "1",
    role: "সফটওয়্যার ইঞ্জিনিয়ার - লেভেল ১",
    company: "নেক্সভাইব",
    companyUrl: "https://www.nexvibe.tech",
    period: "জানুয়ারি ২০২৬ - অক্টোবর ২০২৬",
    description:
      "প্রোডাকশন SaaS, কমিউনিকেশন এবং ই-কমার্স প্ল্যাটফর্মের আর্কিটেকচার থেকে ডিপ্লয়মেন্ট পর্যন্ত ফুল-স্ট্যাক ইঞ্জিনিয়ারিংয়ের কাজ করেছি।",
    highlights: [
      "AYVoice (বাল্ক কল, SMS ও ইমেইল), Meghpeon এবং XGari-তে এন্ড-টু-এন্ড ফিচার ও থার্ড-পার্টি API ইন্টিগ্রেশন তৈরি করেছি।",
      "Astro, Hono, Next.js, TypeScript ও PostgreSQL ব্যবহার করে ফুল-স্ট্যাক ওয়েব মডিউল ও API এন্ডপয়েন্ট ডেভেলপ করেছি।",
      "একাধিক ক্লায়েন্ট প্রজেক্টে রেস্পন্সিভ UI ডেলিভারি, ডেটা মডেলিং ও প্রোডাকশন রিলিজ ওয়ার্কফ্লো পরিচালনা করেছি।"
    ],
    technologies: ["Astro", "Hono", "Next.js", "TypeScript", "PostgreSQL", "Node.js"]
  },
  {
    id: "2",
    role: "ফুল স্ট্যাক ডেভেলপার ইন্টার্ন",
    company: "অ্যাপেক্সিয়ামস টেকনোলজিস",
    companyUrl: "https://www.apexiumstechnologies.com",
    period: "অক্টোবর ২০২৫ - ডিসেম্বর ২০২৫",
    description:
      "মূল School Management SaaS প্ল্যাটফর্ম এবং প্রোডাকশন ক্লায়েন্ট অ্যাপ্লিকেশনে ফুল-স্ট্যাক ডেভেলপমেন্টের কাজ করেছি।",
    highlights: [
      "School Management SaaS স্যুটের জন্য React ভিত্তিক লাইভ ইন্টারফেস ও RESTful API ইন্টিগ্রেশন তৈরি করেছি।",
      "Node.js, Express ও PostgreSQL দিয়ে ব্যাকএন্ড এন্ডপয়েন্ট ও ডেটাবেস ওয়ার্কফ্লো বাস্তবায়ন করেছি।",
      "প্রোডাক্ট স্পেসিফিকেশন থেকে লাইভ প্রোডাকশন বিল্ড পর্যন্ত টিমের সাথে সমন্বয় করে কাজ করেছি।"
    ],
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "AWS"],
  },
  {
    id: "3",
    role: "স্বেচ্ছাসেবক",
    company: "কোয়ান্টাম ফাউন্ডেশন",
    companyUrl: "https://quantummethod.org",
    period: "জানুয়ারি ২০১৫ - বর্তমান",
    description:
      "মানবিক সহায়তা, শিক্ষার্থী মেন্টরিং এবং স্বেচ্ছায় রক্তদান কর্মসূচিতে দীর্ঘদিন ধরে সক্রিয়ভাবে কাজ করছি।",
    highlights: [
      "নিয়মিত স্বেচ্ছায় রক্তদান ক্যাম্পেইন ও সামাজিক মানবিক কার্যক্রমে সক্রিয়ভাবে অংশ নিয়েছি।",
      "শিক্ষার্থীদের মেন্টরিং ও স্থানীয় যুব নেতৃত্ব এবং পাবলিক স্পিকিং প্রোগ্রাম সমন্বয়ে সহায়তা করেছি।"
    ],
    technologies: ["Motivational Speaking", "Community Outreach", "Leadership", "Public Speaking"],
    type: "volunteer",
  }
];
