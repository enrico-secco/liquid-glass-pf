/**
 * Full CV (from EnricoSecco.pdf), served as Markdown at /cv.md.
 * Deliberately omits the phone number — this is public, crawlable text.
 */
export const cv = {
  headline: "Senior Frontend Engineer | Automated Testing",
  summary:
    "Senior Frontend professional with 6+ years of experience in software engineering and web development, expert in React and TypeScript. Key achievements include contributing to key features of Wiley's ecommerce replatform, reducing operational costs by 90% and increasing revenue by 10%, and mentoring Quality Engineers to reduce pipeline execution time by over 60%.",
  experience: [
    {
      company: "Wiley",
      companyNote: "Global Leader in Publishing, Education and Research",
      role: "Frontend Software Engineer",
      location: "Remote, Brazil",
      period: "08/2023 – Present",
      intro: undefined as string | undefined,
      bullets: [
        "Contributed to key features of Wiley's ecommerce replatform using React, Node and GraphQL, reducing operational costs by 90% and increasing revenue by 10%.",
        "Mentored Quality Engineers and refactored E2E tests using Cypress and Playwright, reducing pipeline execution time by over 60%.",
        "Streamlined development workflows by configuring local Docker environments with custom Make commands, cutting setup time from 1 hour to 20 minutes.",
        "Led the modernization of a frontend project, improving code maintainability by 20% by transitioning from JavaScript to TypeScript and increasing unit test coverage with Jest.",
        "Produced Technical Design Documents (TDD) outlining implementation strategies for 3 successful technical discoveries, enhancing the development of efficient web components and customer-facing experiences.",
        "Integrated Contentful and external API feeds into customer-facing web applications, ensuring resilient content delivery and efficient caching strategies across key purchasing journeys.",
        "Implemented event tracking and consent validation in React apps, improving data integrity and compliance and streamlining analytics integration via TypeScript and automated tests.",
        "Optimized web performance and SEO with advanced caching strategies and customer-facing defect fixes, resulting in a ~20% improvement in page load times for ecommerce applications.",
        "Collaborated with Product, Design and Marketing to deliver maintainable feature releases, integrating React components and Contentful content to streamline customer journeys.",
      ],
    },
    {
      company: "Solus Saúde",
      companyNote: undefined as string | undefined,
      role: "Fullstack Software Engineer",
      location: "Londrina, Brazil",
      period: "01/2021 – 08/2023",
      intro: undefined as string | undefined,
      bullets: [
        "Led the development of an online health plan sales platform that improved the purchase experience, resulting in a 15% increase in health plan sales.",
        "Contributed to a 20% increase in sales and a 30% drop in support tickets by refactoring a legacy web application into a modern React and TypeScript stack, improving performance, UI consistency and maintainability.",
        "Reduced payment issues by 30% by developing a new credit card processing solution.",
        "Rebuilt the reimbursement architecture, eliminating performance bottlenecks and increasing system reliability by 20%.",
        "Designed the migration from legacy Node.js APIs to Delphi.",
      ],
    },
    {
      company: "UniFil — Centro Universitário Filadélfia",
      companyNote: undefined as string | undefined,
      role: "Frontend Developer (Internship)",
      location: "Londrina, Brazil",
      period: "03/2020 – 12/2020",
      intro:
        "Academic internship at the university's IT department, building web and mobile applications for academic and institutional use.",
      bullets: [
        "Modernized a legacy electronic voting system, refactoring React Class Components to Functional Components with Hooks, improving maintainability.",
        "Improved data handling efficiency by 75% by automating the candidate import process with Spring Boot.",
      ],
    },
  ],
  skills: [
    {
      category: "Frontend",
      items:
        "JavaScript, TypeScript, React, Next.js, React Native, Redux, Zustand, GraphQL, TailwindCSS, MUI, HTML, CSS, Sass, Vite",
    },
    {
      category: "Backend",
      items: "Node.js, Delphi (API), SQL, PostgreSQL, JSON, Prisma, Firebase, REST",
    },
    {
      category: "Development & Operations",
      items:
        "Docker, Nginx, Cypress, Playwright, Jest, Git, GitHub Actions, CI/CD, Agile (Scrum), TDD, Contentful CMS",
    },
  ],
  education: [
    {
      school: "UniFil — Centro Universitário Filadélfia",
      degree: "Bachelor's Degree in Software Engineering",
      location: "Londrina, Brazil",
      period: "06/2019 – 12/2023",
    },
  ],
  languages: [
    { name: "English", level: "Proficient" },
    { name: "Portuguese", level: "Native" },
  ],
  volunteering: [
    {
      org: "Google Developers Group Londrina",
      role: "Organizer",
      period: "01/2024 – Present",
      description:
        "Supported the planning, promotion and execution of community tech meetups for the GDG Londrina chapter, fostering local developer engagement and technical knowledge sharing.",
    },
  ],
};
