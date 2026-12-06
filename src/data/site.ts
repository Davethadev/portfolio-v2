export const site = {
  name: "David Umanah",
  role: "Frontend Engineer",
  location: "Lagos, Nigeria",
  email: "davidumanah28@gmail.com",
  github: "https://github.com/Davethadev",
  linkedin: "https://www.linkedin.com/in/david-umanah-364a2924b",
  cv: "/David_Umanah_Frontend_Resume.pdf",
  url: "https://davethadev.netlify.app",
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  status: string;
  summary: string;
  stack: string[];
  image?: string;
  live?: string;
  demo?: string;
  caseStudy?: boolean;
  type: "app" | "website";
};

export const projects: Project[] = [
  {
    slug: "crestward",
    title: "Crestward",
    kind: "School management and learning platform",
    status: "Founder · Pre-launch",
    summary:
      "A multi-tenant platform for primary schools in Nigeria. Staff run attendance, gradebooks, lessons and notices; parents follow each child's day; pupils get a Daily Challenge with badges. Onboarding its first school, with a public demo anyone can try.",
    stack: ["React", "Vite", "TypeScript", "Express", "PostgreSQL", "Prisma"],
    image: "/work/crestward-attendance.webp",
    live: "https://usecrestward.com",
    demo: "https://usecrestward.com/demo",
    caseStudy: true,
    type: "app",
  },
  {
    slug: "jarful",
    title: "Jarful",
    kind: "Household food inventory app",
    status: "Founder · Live",
    summary:
      "An installable app that shows what's in your kitchen and what's running low. Alerts for low stock and use-by dates, a meal plan that only deducts stock when you confirm, a shopping list with prices, and a monthly budget. Households can be shared by invite.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "TanStack Query", "Supabase", "PWA"],
    image: "/work/jarful-home.webp",
    live: "https://pantry-tracker.davethadev.workers.dev",
    caseStudy: true,
    type: "app",
  },
  {
    slug: "upbeat-international-school",
    title: "Upbeat International School",
    kind: "School website",
    status: "Live · Client website",
    summary:
      "A website for a primary school: admissions steps and FAQs, an events calendar, a photo gallery with a lightbox, staff profiles and a contact form. School staff update the content themselves in a CMS, with no developer needed. It is also the first school I am onboarding onto Crestward.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS", "Framer Motion"],
    image: "/work/upbeat.webp",
    live: "https://www.upbeatinternationalschool.com.ng",
    type: "website",
  },
  {
    slug: "annabel-anthony",
    title: "Annabel Anthony: portfolio site",
    kind: "Client website",
    status: "Live · Freelance",
    summary:
      "A portfolio site for a Lagos-based product designer, designed and built end to end with a responsive layout and a gallery of her projects.",
    stack: ["Next.js", "Tailwind CSS"],
    image: "/work/annabelanthony.png",
    live: "https://annabelanthony.com",
    type: "website",
  },
  {
    slug: "elite-pathways",
    title: "Elite Pathways",
    kind: "Client website",
    status: "Freelance · Original design",
    summary:
      "A marketing website for an enrichment programs company serving schools and after-school centres: programs, mission and contact. This is the version I built; the owners later moved to a different design.",
    stack: ["Next.js", "Responsive design"],
    image: "/work/elitepathways.png",
    live: "https://elite-pathways.netlify.app/",
    type: "website",
  },
  {
    slug: "vic-signature",
    title: "Vic Signature",
    kind: "Beauty studio website",
    status: "Client website · Pre-launch",
    summary:
      "A booking-led site for a makeup, gele styling and nail art studio: services and prices, a filterable gallery of her work, trainings, a shop, and WhatsApp booking built into every page.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/work/vicsignature.webp",
    live: "https://vic-signature.vercel.app/",
    type: "website",
  },
];

export const experience = [
  { role: "Founder", org: "Jarful", dates: "Nov 2026 – Present", note: "Household food inventory app with alerts, meal planning, shopping and a budget. Live and in testing." },
  { role: "Founder", org: "Crestward", dates: "Sep 2026 – Present", note: "School management and learning platform, onboarding its first school." },
  { role: "Frontend Engineer (Associate)", org: "Bloocode Technology", dates: "Jul 2025 – Present", note: "Promoted from intern. Building frontend for SaaS and fintech products, including the live Resident360 platform and the Lendo Credit lending and wallet app." },
  { role: "Freelance Web Developer", org: "Self-employed", dates: "2024 – Present", note: "Client websites, including Upbeat International School, and the Vulcan Suites booking platform (Next.js, Express, MongoDB)." },
  { role: "Frontend Developer (Contract)", org: "InspectorPro", dates: "Oct 2023 – late 2024", note: "Frontend for a property inspection platform, alongside a product manager and backend developer." },
  { role: "Frontend Developer (Industrial Training)", org: "Exolve Technologies", dates: "Jun – Sep 2023", note: "HR management system with payroll, leave and analytics dashboards." },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Framer Motion", "PWAs"] },
  { group: "State and data", items: ["TanStack Query", "Redux Toolkit", "Zustand", "React Hook Form", "Zod"] },
  { group: "Product work", items: ["Role-based dashboards", "Data visualisation", "Design handoff from Figma", "Responsive design"] },
  { group: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "Firebase"] },
];
