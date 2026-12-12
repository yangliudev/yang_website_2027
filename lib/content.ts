// All site copy lives here so the layout components stay presentational.

export const profile = {
  name: "Yang Liu",
  role: "Software Engineer",
  tagline:
    "Software engineer and data science graduate building mobile and web apps — from cross-platform React Native to modern TypeScript on the web.",
  email: "yangliudeveloper@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/yangliudev" },
    { label: "LinkedIn", href: "https://linkedin.com/in/yangliu0" },
    {
      label: "Stack Overflow",
      href: "https://stackoverflow.com/users/15482494/yangcodes",
    },
  ],
} as const;

/** Home page sections, in order. Drives the header nav and the section numbering. */
export const sections = [
  { id: "work", label: "Work", title: "Experience" },
  { id: "projects", label: "Projects", title: "Projects" },
  { id: "education", label: "Education", title: "Education" },
  { id: "contact", label: "Contact", title: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

type Job = {
  role: string;
  company: string;
  href: string;
  period: string;
  /** Optional headline numbers, shown as a row of stat tiles. */
  stats?: ReadonlyArray<{ value: string; label: string }>;
  highlights: ReadonlyArray<string>;
  /** Optional tech tags shown under the highlights. */
  stack?: ReadonlyArray<string>;
};

/** Most recent first. */
export const experience: ReadonlyArray<Job> = [
  {
    role: "Software Engineer",
    company: "Alida",
    href: "https://alida.com/",
    period: "Sep 2025 — Present",
    highlights: [
      "Developed multiple new features for Alida’s Modern Report, including the ability for report duplication, upgrading report level CSV exports to a v2 version allowing users to export their report with custom filters, and adding widgets to support new question types such as Card Sort and MaxDiff. Resolved critical client reported issues and contributed to ongoing product stability.",
      "Collaborated with cross-functional teams, particularly the Data Engineering team, to define API contracts, align integration requirements, and coordinate rollout strategies. Integrated their backend services, including Query Service, Catalog Service, and Orchestrator APIs.",
      "Led technical spikes for upcoming epics, evaluating different solution approaches and documenting architectural recommendations. Presented findings to the team, created Jira tickets, and facilitated story pointing to align on implementation strategy and effort estimates.",
      "Helped develop a modern, in-house dashboard to replace Google's Looker Studio, reducing software costs while expanding functionality through new features such as enhanced multi banner support and custom data table integration.",
      "Contributed to bi-weekly production releases, supporting deployment coordination, blitz testing, and QA validation to ensure stable and reliable feature delivery.",
    ],
    stack: ["TypeScript", "React", "PostgreSQL", "Node.js"],
  },
  {
    role: "Junior Software Developer",
    company: "PhoneBox",
    href: "https://gophonebox.com/",
    period: "Mar 2021 — Sep 2022",
    stats: [
      {
        value: "~33%",
        label: "better usability after moving self-serve services to mobile",
      },
      { value: "12.6k", label: "active users on the mobile app I led" },
      { value: "30k", label: "clients across the platforms I maintained" },
    ],
    highlights: [
      "Collaborated with engineers and designers in an agile environment to build a responsive, cross-platform mobile app in React Native — improving usability by roughly 33% by migrating self-serve services to mobile.",
      "Managed and led the mobile app from start to finish, working with design and development through testing and deployment. When I left, the app had approximately 12,600 active users.",
      "Partnered with the development and design team to move our e-commerce site off a legacy framework, migrating from ASP.NET 4.5 to React with Gatsby.js and TypeScript. The beta shipped with minimal issues.",
      "Maintained and extended products used by approximately 30,000 clients — the Vue.js self-serve portal and the .NET e-commerce site — adding a new authentication system, additional payment options and UI improvements.",
      "Worked in SQL Server to resolve user data issues raised by customer service, such as required changes to a client's personal information, improving data integrity and validity.",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Gatsby.js",
      "Vue.js",
      "ASP.NET",
      "SQL Server",
    ],
  },
];

export type ProjectSlug = "doggopedia" | "ai-sight";

export const projects = [
  {
    slug: "doggopedia",
    name: "Doggopedia",
    kind: "Mobile app",
    link: {
      label: "Google Play",
      href: "https://play.google.com/store/apps/details?id=com.doggopedia",
    },
    summary:
      "A React Native app that teaches people about dog breeds, with an interactive quiz to test what they've learned.",
    description:
      "It scrapes the full list of breeds from Wikipedia to populate a dropdown, then pulls detailed information and an image for the selected breed through the MediaWiki API. The quiz shows a random dog from the Dog CEO API and scores guesses with Levenshtein distance, so small typos still count.",
    stack: ["React Native", "JS / TS", "MediaWiki API", "Dog CEO API"],
  },
  {
    slug: "ai-sight",
    name: "AI Sight",
    kind: "Mobile app",
    link: { label: "GitHub", href: "https://github.com/yangliudev/AI-Sight" },
    summary:
      "A wallpaper app that pairs spontaneous discovery with AI generation, in one seamless interface.",
    description:
      "Browse and download high-quality, randomly generated images from the Picsum Photos API — or describe what you want to see and generate a custom image with AI through the Hugging Face Inference API.",
    stack: ["React Native", "Expo", "JS / TS", "Hugging Face", "Picsum API"],
  },
] as const satisfies ReadonlyArray<{ slug: ProjectSlug } & Record<string, unknown>>;

export const education = [
  {
    credential: "BSc. in Data Science",
    school: "Simon Fraser University",
    href: "https://www.sfu.ca/",
    period: "Jan 2022 — Jan 2025",
  },
  {
    credential: "Diploma in Computer Information Technology",
    school: "BCIT",
    href: "https://www.bcit.ca/",
    period: "Jan 2019 — Jan 2021",
  },
] as const;

export const policies: Record<
  ProjectSlug,
  { app: string; effective: string; effectiveLabel: string }
> = {
  doggopedia: {
    app: "Doggopedia",
    effective: "2023-07-10",
    effectiveLabel: "July 10, 2023",
  },
  "ai-sight": {
    app: "AI Sight",
    effective: "2025-05-05",
    effectiveLabel: "May 5, 2025",
  },
};
