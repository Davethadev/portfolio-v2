export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  status: string;
  period: string;
  stack: string[];
  live?: string;
  demo?: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[]; gallery?: { src: string; alt: string; caption: string }[] }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "jarful",
    title: "Jarful",
    tagline: "Know what's in your kitchen, and what's running low.",
    role: "Founder and product engineer",
    status: "Live, in testing",
    period: "Nov 2026 – present",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "TanStack Query", "Supabase", "PWA"],
    live: "https://pantry-tracker.davethadev.workers.dev",
    image: "/work/jarful-home.webp",
    imageAlt: "Jarful home screen showing the monthly budget, items to buy, running low and use soon counts, and items that need attention",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Jarful is a household food inventory app that installs on your phone. You add what you stock up on, take things out as you use them, and it tells you when something is running low or about to go off. It was built first for a family member, but nothing is tied to one person's foods, units or currency.",
          "I designed the product and built it with AI-assisted development (Claude Code), directing and reviewing the implementation.",
        ],
      },
      {
        heading: "What it covers",
        bullets: [
          "Pantry: items with any unit you like, including local measures such as a derica, \"always keep on hand\" staples, use-by dates, and filters for what is running low or needs using soon.",
          "Alerts: low-stock and use-by alerts in the app and as push notifications, either once a day or as they happen, with quiet hours.",
          "Meals: your own meals with ingredients, a week plan, and a check for what you can cook now and what is missing.",
          "Shopping: suggestions from what is low or missing for the week's meals, a buying flow that puts purchases straight into the pantry with the last price filled in, saved lists, and past shops.",
          "Insights and budget: spending, what you waste, what you use, how long things last, and a monthly budget with alerts.",
          "Households: more than one household per person, invites by link, and sign-in with Google.",
        ],
      },
      {
        heading: "Screens",
        paragraphs: ["All screens show demo data for a made-up household."],
        gallery: [
          { src: "/work/jarful-pantry.webp", alt: "Pantry list with items marked running low or use soon", caption: "Pantry: what you have, what is running low and what to use soon." },
          { src: "/work/jarful-meals.webp", alt: "Week plan with meals marked ready and a card listing what is missing for the week", caption: "Meals: a week plan that tells you what is missing for the meals ahead." },
          { src: "/work/jarful-shopping.webp", alt: "Shopping list grouped by type with an estimate against the monthly budget", caption: "Shopping: a list grouped by type, with an estimate against the budget." },
          { src: "/work/jarful-insights.webp", alt: "Insights page showing spending against the monthly budget", caption: "Insights: spending against the monthly budget." },
        ],
      },
      {
        heading: "Decisions worth explaining",
        bullets: [
          "Stock only changes when you confirm. A planned meal never takes ingredients out of the pantry on a guess; you answer \"did you have this?\" first.",
          "Everything is stored in one base unit per item, with conversions such as \"1 bag = 50 cups\", so people can buy and cook in whatever units they use.",
          "Stock is taken out by one atomic database function, soonest use-by date first, instead of direct edits.",
          "No custom server: Supabase provides the database, sign-in and row-level security, so one household can never read another's data.",
        ],
      },
      {
        heading: "Status and what's next",
        paragraphs: [
          "Jarful is live and in testing. Next on the plan are receipt scanning and meal suggestions from what is in stock, both planned to run through a server function rather than the browser.",
        ],
      },
    ],
  },
  {
    slug: "crestward",
    title: "Crestward",
    tagline: "School management your staff trust, learning your pupils actually open.",
    role: "Founder and product engineer",
    status: "Pre-launch, onboarding the first school",
    period: "Sep 2026 – present",
    stack: ["React", "Vite", "TypeScript", "TanStack Query", "Express", "PostgreSQL", "Prisma", "PWA"],
    live: "https://usecrestward.com",
    demo: "https://usecrestward.com/demo",
    image: "/work/crestward-attendance.webp",
    imageAlt: "Crestward attendance summary showing a term trend chart and attendance rate for each class",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Crestward is an all-in-one school management and learning platform for primary schools in Nigeria, with a separate experience for staff, parents and pupils.",
          "I designed the product and its architecture, and built it with AI-assisted development (Claude Code), directing and reviewing the implementation.",
        ],
      },
      {
        heading: "Why Crestward",
        paragraphs: [
          "I am building Crestward first for Upbeat International School, where I served my national youth service year and whose website I also built. It is the first school I am onboarding.",
        ],
      },
      {
        heading: "What it covers",
        bullets: [
          "Teachers: attendance registers, a gradebook with result templates for each subject, quizzes, tests and exams (with Head of School approval), assignments, schemes of work, lesson plans and a timetable. Staff also get a noticeboard, a term calendar, a duty roster, leave requests and appraisals.",
          "Parents: each child's attendance, quiz results and notices in one place, pickup and drop-off requests, event reminders, alerts when a child is absent or late, and a way to play as their child.",
          "Pupils: a Daily Challenge in General, Math and English, a word of the day, badges, titles, a leaderboard, polls, a Creative Corner and personal notes.",
          "School leaders: analytics on the school population and communication reach, a weekly summary that is also emailed on Fridays, learner trends that flag who needs support, joiners, leavers and retention, and a record of teaching activity.",
          "Reports as designed PDFs: progress reports, result sheets, the weekly summary and the term calendar, with the school's own letterhead.",
          "Platform operator: an adoption and health view for each school, billing, and a clean off-boarding process.",
        ],
      },
      {
        heading: "How it works",
        bullets: [
          "Three experiences behind one sign-in: staff, parents and learners, each with a role-appropriate interface.",
          "Multi-tenant by design. Each school's data is isolated at two layers, in the application and in PostgreSQL row-level security.",
          "A granular permission model with default roles (Director, Head of School, Teacher, Parent, Learner) that a school can extend with custom roles such as Bursar.",
          "Invite-based onboarding with expiring tokens for staff and parents, and admin-managed accounts for learners.",
          "Installable PWA with web push, offline support, backups every six hours, and Sentry for error monitoring.",
        ],
      },
      {
        heading: "Screens",
        paragraphs: ["The attendance summary above and the screens below all show demo data for a fictional school. You can try them yourself in the live demo."],
        gallery: [
          { src: "/work/crestward-analytics.webp", alt: "School analytics showing learners and staff by gender and learners by class", caption: "Staff: school analytics for learners and staff." },
          { src: "/work/crestward-parent.webp", alt: "Parent home showing two children, term attendance, quiz average and recent notices", caption: "Parent: one place for each child's attendance, quizzes and school notices." },
          { src: "/work/crestward-learner.webp", alt: "Learner home with a daily challenge, word of the day and weekly progress", caption: "Learner: a daily challenge, word of the day and weekly progress." },
        ],
      },
      {
        heading: "Decisions worth explaining",
        bullets: [
          "Demo-first, not self-service sign-up. A prospective school books a demo and is then set up deliberately, rather than registering through an open form.",
          "A public demo with one-tap sign-in as Director, teacher, parent or pupil. It runs on a made-up school that never sends email to real addresses and shows a banner saying the data is invented.",
          "Re-issued invites instead of reading tokens back. If an invite email goes missing, the Director re-issues it and gets a fresh link, so raw tokens are never retrieved from storage.",
          "Learner usernames are globally unique, so pupils can sign in with a username and password and no school code to remember.",
          "Parents can start a delegated session as their child, which expires automatically.",
        ],
      },
      {
        heading: "Status and what's next",
        paragraphs: [
          "Crestward is pre-launch. The core platform is built and deployed, and I am onboarding the first school. Next is getting that school live and learning from how its staff and parents use it.",
        ],
      },
    ],
  },
];
