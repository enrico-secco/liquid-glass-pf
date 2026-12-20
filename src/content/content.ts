/**
 * Single source of truth for all portfolio content (spec §13).
 * No content strings are hardcoded inside components.
 *
 * Case-study narratives are grounded in the CV facts — review the
 * wording before shipping, but no metric here is invented.
 */

export type Project = {
  id: string;
  index: string;
  title: string;
  description: string;
  role: string;
  tech: string[];
  impact: string;
  /** Visual layout variant per spec §8.3 — projects must not look identical. */
  layout: "full" | "split" | "split-reverse";
  caseStudy: {
    problem: string;
    challenge: string;
    decision: string;
    implementation: string;
    result: string;
  };
  placeholder: boolean;
};

export const site = {
  name: "Enrico Secco",
  role: "Senior Frontend Engineer",
  statement:
    "I build web interfaces, and I care how fast they load and how they feel to use.",
  email: "enricoluizsecco@gmail.com",
  // Production domain — sitemap, robots, canonical and Open Graph derive from it.
  url: "https://enricosecco.com",
  // Public CV (PDF) — linked in the footer, sitemap, llms.txt and cv.md.
  cv: "/enrico-secco-cv.pdf",
  description:
    "Senior Frontend Engineer with 6+ years of React, TypeScript and GraphQL, currently on Wiley's ecommerce replatform. Before that, health-tech platforms at Solus Saúde.",
  nav: [
    { label: "Work", href: "#work" },
    { label: "Clients", href: "#client-work" },
    { label: "Experience", href: "#experience" },
    // Hidden below `sm`: five items don't fit a 360 px phone.
    { label: "About", href: "#about", hideOnMobile: true },
    { label: "Contact", href: "#contact" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/enrico-secco" },
    { label: "GitHub", href: "https://github.com/enrico-secco" },
  ],
};

export const hero = {
  currently: "Wiley",
  location: "Brazil · Remote",
  stack: ["React", "TypeScript", "Next.js", "GraphQL"],
  stats: [
    { value: "6+", label: "years building for the web" },
    { value: "90%", label: "ops cost cut at Wiley's ecommerce" },
  ],
};

export const projects: Project[] = [
  {
    id: "wiley-replatform",
    index: "01",
    title: "Wiley ecommerce replatform",
    description:
      "Features for the new storefront of Wiley, the publishing, education and research company, built with React, Node and GraphQL.",
    role: "Frontend engineer",
    tech: ["React", "Node.js", "GraphQL"],
    impact: "90% lower operational costs and 10% revenue growth.",
    layout: "full",
    caseStudy: {
      problem:
        "Wiley's legacy ecommerce platform was expensive to operate and slow to evolve.",
      challenge:
        "Moving the purchase flows to a new platform while the global store stayed open.",
      decision:
        "A React, Node and GraphQL stack. I refactored the E2E suites in Cypress and Playwright so every step of the migration was tested.",
      implementation:
        "I shipped storefront features and mentored Quality Engineers. The E2E pipeline got over 60% faster, and Docker environments with Make commands cut local setup from 1 hour to 20 minutes.",
      result:
        "Operational costs dropped 90% and revenue grew 10%.",
    },
    placeholder: false,
  },
  {
    id: "health-plan-sales",
    index: "02",
    title: "Online health plan sales platform",
    description:
      "Buying a health plan online at Solus Saúde, from choosing the plan to paying for it.",
    role: "Led development",
    tech: ["React", "TypeScript", "Node.js"],
    impact: "15% increase in health plan sales.",
    layout: "split",
    caseStudy: {
      problem:
        "Buying a health plan meant slow, manual steps.",
      challenge:
        "Health plans are regulated, and the flow had to take card payments reliably.",
      decision:
        "A React and TypeScript front end on top of a new credit card processing service.",
      implementation:
        "I led development and built the payments integration, which cut payment issues by 30%.",
      result: "Health plan sales went up 15%, and buying one got simpler.",
    },
    placeholder: false,
  },
  {
    id: "legacy-modernization",
    index: "03",
    title: "Legacy web app modernization",
    description:
      "A legacy web app rewritten in React and TypeScript to fix its performance, its inconsistent UI and the cost of maintaining it.",
    role: "Fullstack engineer",
    tech: ["React", "TypeScript", "Node.js"],
    impact: "20% more sales and 30% fewer support tickets.",
    layout: "split-reverse",
    caseStudy: {
      problem:
        "A legacy web app was slow, its UI was inconsistent, and it generated a steady stream of support tickets.",
      challenge: "Refactoring in production while the business kept selling.",
      decision:
        "Migrate to React and TypeScript piece by piece, and rebuild the reimbursement architecture from scratch.",
      implementation:
        "The new reimbursement flow removed the performance bottlenecks and made the system 20% more reliable.",
      result: "Sales went up 20% and support tickets dropped 30%.",
    },
    placeholder: false,
  },
];

export const experience = [
  {
    company: "Wiley",
    role: "Frontend Software Engineer",
    period: "2023 — Present",
    summary:
      "Ecommerce replatform at Wiley, the publishing, education and research company. React, Node and GraphQL on the purchase flows. Remote.",
    stack: ["React", "TypeScript", "GraphQL", "Node.js"],
    highlights: [
      "Contributed key features to Wiley's ecommerce replatform (React, Node, GraphQL), cutting operational costs by 90% and increasing revenue by 10%.",
      "Mentored Quality Engineers and refactored E2E suites in Cypress and Playwright, reducing pipeline execution time by over 60%.",
      "Cut local setup from 1 hour to 20 minutes with Docker environments and custom Make commands.",
      "Led a JavaScript → TypeScript modernization, improving code maintainability by 20% and raising unit test coverage with Jest.",
      "Authored Technical Design Documents guiding the implementation of three successful technical discoveries.",
    ],
  },
  {
    company: "Solus Saúde",
    role: "Fullstack Software Engineer",
    period: "2021 — 2023",
    summary:
      "Health-tech company in Londrina that builds systems for health plan operators. I worked on the sales platform, payments and legacy modernization.",
    stack: ["React", "TypeScript", "Node.js", "Delphi"],
    highlights: [
      "Led the development of an online health plan sales platform. Sales went up 15%.",
      "Refactored a legacy web application into a modern React + TypeScript stack: 20% more sales and 30% fewer support tickets.",
      "Developed a new credit card processing solution, reducing payment issues by 30%.",
      "Rebuilt the reimbursement architecture, eliminating performance bottlenecks and increasing reliability by 20%.",
    ],
  },
  {
    company: "UniFil — Centro Universitário Filadélfia",
    role: "Frontend Developer · Internship",
    period: "2020",
    summary:
      "IT department internship building web and mobile applications for academic and institutional use in Londrina.",
    stack: ["React", "Spring Boot"],
    highlights: [
      "Moved a legacy electronic voting system from class components to function components with React Hooks, which made it easier to maintain.",
      "Increased data processing efficiency by 75% by automating the candidate import process with Spring Boot, replacing CSV uploads.",
    ],
  },
];

export const engineering = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Next.js", "React Native", "GraphQL", "TailwindCSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "PostgreSQL", "Prisma", "REST"],
  },
  {
    category: "Quality",
    items: ["Playwright", "Cypress", "Jest", "TDD"],
  },
  {
    category: "DevOps",
    items: ["Docker", "Nginx", "GitHub Actions", "CI/CD"],
  },
];

export const about = {
  lead: "I care about the part of software people actually touch.",
  body: [
    "I've spent 6+ years on React, TypeScript and GraphQL, mostly modernizing old frontends and leading the technical side of projects companies depend on.",
    "I also organize the GDG Londrina meetups and build websites for local businesses.",
  ],
  facts: [
    {
      label: "Education",
      value: "BSc Software Engineering — UniFil (2019–2023)",
    },
    { label: "Languages", value: "English (C1) · Portuguese (native)" },
    { label: "Community", value: "Organizer @ GDG Londrina (2024 — Present)" },
    { label: "Base", value: "Brazil · Remote" },
  ],
};

/**
 * Interface strings (buttons, labels, headings) — kept here so components
 * stay free of copy and every locale carries the same keys. The pt-BR
 * counterpart lives in content.pt.ts; see i18n.ts for the accessor.
 */
export const ui = {
  language: {
    /** The toggle shows the language it leads to. */
    switchTo: "PT",
    switchLabel: "Ler em português",
  },
  sections: {
    work: "Selected work",
    engineering: "Engineering",
    experience: "Experience",
    about: "About",
  },
  hero: {
    cta: "View selected work",
    contact: "Get in touch",
    currently: "Currently",
    basedIn: "Based in",
    lens: "decorative lens",
  },
  work: {
    cursor: "View project →",
    viewCaseStudy: "View case study",
    readCaseStudy: "Read case study",
    closeCaseStudy: "Close case study",
    caseStudyRows: {
      problem: "Problem",
      challenge: "Challenge",
      decision: "Decision",
      implementation: "Implementation",
      result: "Result",
    },
  },
  experience: {
    cursorOpen: "Highlights →",
    cursorClose: "Close",
    keyContributions: "Key contributions",
  },
  contact: {
    prompt: "Have a project in mind?",
    cv: "CV",
    /** Memphis closing statement, one entry per line; the middle line is accented. */
    closing: ["Let's build", "something", "great."],
  },
  variants: {
    label: "Design variant",
    glass: "Liquid Glass — dark · editorial · optical",
    memphis: "Neo-Memphis — vivid · geometric · playful",
  },
};
