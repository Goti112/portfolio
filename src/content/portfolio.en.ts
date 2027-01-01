import {
  contactDestinations,
  projectDemos,
  projectRepositories,
} from "@/content/destinations";
import type { PortfolioContent } from "@/content/types";

const englishNavigation = [
  { label: "Projects", target: "projects" },
  { label: "Experience", target: "experience" },
  { label: "Technologies", target: "capabilities" },
  { label: "Education", target: "education" },
  { label: "Contact", target: "contact" },
] as const;

const englishSystem = {
  pendingLink: "Repository coming soon",
  languageLabel: "Change language",
  header: {
    navigationLabel: "Main navigation",
    skipLabel: "Skip to content",
    languageTargetLabel: "Español",
  },
} as const;

const englishIntro = {
  name: "Miquel Manzano",
  role: "Application developer",
  summary: "I build complete web applications with TypeScript, React and Java: the interface, the server and the database.",
  availability: "Looking for an internship from September 2027 to 2028",
  projectsLabel: "View projects",
  resumeLabel: "Download CV",
  linkedinLabel: "LinkedIn",
} as const;

const englishMethod = {
  heading: "Technologies",
  stages: [
    { id: "languages", label: "Languages", capabilities: ["TypeScript", "Java", "SQL"] },
    { id: "web", label: "Frontend", capabilities: ["React", "Next.js", "Tailwind CSS", "Vite", "Three.js"] },
    { id: "backend", label: "Backend and data", capabilities: ["Node.js", "Spring Boot", "PostgreSQL"] },
    { id: "quality", label: "Testing and delivery", capabilities: ["Vitest", "Playwright", "Docker", "GitHub Actions", "Vercel"] },
  ],
} as const;

export const portfolioEnglish = {
  locale: "en",
  meta: {
    title: "Miquel Manzano — Full Stack Developer",
    description:
      "Portfolio of Miquel Manzano, a full stack developer in Barcelona: web applications with React, TypeScript, Next.js, Java and Spring Boot. Looking for an internship.",
  },
  navigation: englishNavigation,
  system: englishSystem,
  intro: englishIntro,
  method: englishMethod,
  projects: {
    heading: "Projects",
    labels: {
      highlightsLabel: "What I built",
      stackLabel: "Technologies",
      demoLabel: "Live demo",
      repositoryLabel: "Code",
      enlargeLabel: "Enlarge screenshot",
      closeLabel: "Close",
    },
    items: [
      {
        id: "weft",
        name: "Weft",
        summary: "Local-first collaborative text editor: several people edit the same document, even offline, and every copy ends up with the same text.",
        highlights: ["Text CRDT (Fugue) written from scratch in TypeScript and verified with property-based tests", "Sync server in Java 21 and Spring Boot over WebSocket, with PostgreSQL and idempotent retries", "Demo with three editors, a simulated network and an inspector for protocol messages and the CRDT tree"],
        technologies: ["TypeScript", "React", "Java", "Spring Boot", "PostgreSQL", "Vitest"],
        tooling: ["GitHub Actions", "Docker"],
        screenshot: { src: "/projects/weft.webp", width: 1440, height: 1018, alt: "Weft screenshot: three editors of the same document, connected and showing the same text after the guided scenario, next to the simulated network controls and the protocol inspector." },
        repository: projectRepositories["weft"],
        demo: projectDemos["weft"],
      },
      {
        id: "animelist",
        name: "Animelist",
        summary: "Anime list you update with one tap per episode, with a weekly guide and taste comparison between friends.",
        highlights: ["AniList and MyAnimeList imports that survive restarts and API rate limits", "List rules in atomic SQL: quick taps or two open tabs never lose an episode", "Unit, integration and browser tests on every pull request"],
        technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL", "Vercel", "Vitest"],
        tooling: ["GitHub Actions"],
        screenshot: { src: "/projects/animelist.webp", width: 1280, height: 800, alt: "Animelist screenshot: weekly guide with each day's episodes in columns." },
        repository: projectRepositories["animelist"],
        demo: projectDemos["animelist"],
      },
      {
        id: "github-city",
        name: "GitHub City",
        summary: "Turns any GitHub profile into a 3D city you can explore.",
        highlights: ["3D scene with React Three Fiber: every repository is a building and every language a district", "Serverless API that aggregates a profile with a single GraphQL query to GitHub", "Profile duels and share preview cards for social networks"],
        technologies: ["TypeScript", "React", "Three.js", "Vite", "Vercel", "Vitest"],
        tooling: ["GitHub Actions"],
        screenshot: { src: "/projects/github-city.webp", width: 1280, height: 720, alt: "GitHub City screenshot: 3D night city generated from a GitHub profile, with neon buildings grouped by language." },
        repository: projectRepositories["github-city"],
        demo: projectDemos["github-city"],
      },
      {
        id: "lookdiff",
        name: "lookdiff",
        summary: "Command-line tool that compares how a web app looks before and after a change and says what broke.",
        highlights: ["Runs both versions of the app and compares their pages on desktop, mobile and dark mode", "Matches the elements of both versions to explain each change in words and group it by cause", "Benchmark with 20 breakages it must find and 10 harmless changes it must ignore"],
        technologies: ["TypeScript", "Node.js", "Playwright", "Vitest"],
        tooling: ["GitHub Actions"],
        screenshot: { src: "/projects/lookdiff.webp", width: 1600, height: 1000, alt: "lookdiff screenshot: report showing a shop before and after a change, with two overlapping product names outlined in red." },
        repository: projectRepositories["lookdiff"],
      },
    ],
  },
  experience: {
    heading: "Experience",
    items: [
      {
        id: "drone-internship",
        role: "Frontend developer intern",
        company: "Drone company",
        period: "January — July 2026",
        startMonth: "2026-01",
        endMonth: "2026-07",
        highlights: ["Built a web ground control station for drones with React and TypeScript.", "Made the 2D mission map and the 3D flight view.", "Showed live telemetry in the interface, received over MAVLink."],
        technologies: ["TypeScript", "React", "MAVLink"],
      },
    ],
  },
  education: {
    heading: "Education",
    currentLabel: "In progress",
    items: [
      { qualification: "Multiplatform Application Development", level: "Higher VET diploma", abbreviation: "DAM", institution: "Institut Gabriela Mistral", startYear: 2026, endYear: null },
      { qualification: "Web Application Development", level: "Higher VET diploma", abbreviation: "DAW", institution: "Institut Bernat el Ferrer", startYear: 2024, endYear: 2026 },
      { qualification: "Microcomputer Systems and Networks", level: "Intermediate VET diploma", abbreviation: "SMX", institution: "Institut Bernat el Ferrer", startYear: 2022, endYear: 2024 },
    ],
  },
  contact: {
    heading: "Let's talk",
    emailLabel: "Email",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
    resumeLabel: "Download CV",
    lead: "I'm looking for an internship as a web and mobile application developer, from September 2027 to 2028.",
    statusLabel: "Status",
    availability: "Internship · Sept 2027",
    details: [
      { label: "Role", value: "Application developer · Web / Mobile" },
      { label: "Schedule", value: "Full-time or part-time · alongside studies" },
      { label: "Location", value: "Barcelona · On-site, hybrid or remote" },
    ],
    copyLabel: "Copy email",
    copiedLabel: "Copied",
    closing: "End of transmission // Present day, present time",
    email: contactDestinations.email,
    github: contactDestinations.github,
    linkedin: contactDestinations.linkedin,
    resume: "/cv/miquel-manzano-cv-en.pdf",
  },
} as const satisfies PortfolioContent;
