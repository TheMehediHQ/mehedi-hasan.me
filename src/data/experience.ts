import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Software Engineer – Level 1",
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

export const experiencesBn: Experience[] = [
  {
    id: "1",
    role: "সফটওয়্যার ইঞ্জিনিয়ার – লেভেল ১",
    company: "নেক্সভাইব",
    companyUrl: "https://www.nexvibe.tech",
    period: "জানুয়ারি - অক্টোবর ২০২৬",
    description:
      "১০ মাসে ক্লায়েন্টদের সাথে সরাসরি কাজ করে ৩টি প্রোডাকশন SaaS, টেলিকম ও ই-কমার্স প্ল্যাটফর্ম ডেলিভার করেছি।",
    highlights: [
      "AYVoice বাল্ক ক্যাম্পেইনের জন্য ৪টি প্রোডাকশন API পাইপলাইন (কল, SMS, ইমেইল ও পেমেন্ট) তৈরি করেছি।",
      "XGari-তে ৫-রোল ওয়ার্কফ্লো (Super Admin, Admin, Garage Mechanics, Employee, Client) এবং Meghpeon-এ ২ জেলার অর্ডার ট্র্যাকিং ডেলিভার করেছি।"
    ],
    technologies: ["Next.js", "TypeScript", "Hono", "Node.js", "PostgreSQL", "Astro"]
  },
  {
    id: "2",
    role: "ফুল স্ট্যাক ডেভেলপার ইন্টার্ন",
    company: "অ্যাপেক্সিয়ামস টেকনোলজিস",
    companyUrl: "https://www.apexiumstechnologies.com",
    period: "অক্টোবর - ডিসেম্বর ২০২৫",
    description:
      "২টি প্রোডাকশন School Management SaaS ও ক্লায়েন্ট অ্যাপ্লিকেশনে React UI এবং Node.js/PostgreSQL API তৈরি করেছি।",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "AWS"],
  },
  {
    id: "3",
    role: "স্বেচ্ছাসেবক",
    company: "কোয়ান্টাম ফাউন্ডেশন",
    companyUrl: "https://quantummethod.org",
    period: "জানুয়ারি ২০১৫ - বর্তমান",
    description:
      "১১+ বছর ধরে কমিউনিটি আউটরিচ, শিক্ষার্থী মেন্টরিং এবং রক্তদান কর্মসূচিতে কাজ করছি (৭ বারের রক্তদাতা)।",
    technologies: ["Leadership", "Mentoring", "Community Outreach"],
    type: "volunteer",
  }
];
