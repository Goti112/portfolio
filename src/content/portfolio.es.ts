import {
  contactDestinations,
  projectDemos,
  projectRepositories,
} from "@/content/destinations";
import type { PortfolioContent } from "@/content/types";

const spanishNavigation = [
  { label: "Proyectos", target: "projects" },
  { label: "Experiencia", target: "experience" },
  { label: "Tecnologías", target: "capabilities" },
  { label: "Formación", target: "education" },
  { label: "Contacto", target: "contact" },
] as const;

const spanishSystem = {
  pendingLink: "Repositorio próximamente",
  languageLabel: "Cambiar idioma",
  header: {
    navigationLabel: "Navegación principal",
    skipLabel: "Saltar al contenido",
    languageTargetLabel: "English",
  },
} as const;

const spanishIntro = {
  name: "Miquel Manzano",
  role: "Desarrollador de aplicaciones",
  summary: "Hago aplicaciones web completas con TypeScript, React y Java: la interfaz, el servidor y la base de datos.",
  availability: "Busco prácticas de DAM de septiembre de 2027 a 2028",
  projectsLabel: "Ver proyectos",
  resumeLabel: "Descargar CV",
  linkedinLabel: "LinkedIn",
} as const;

const spanishMethod = {
  heading: "Tecnologías",
  stages: [
    { id: "languages", label: "Lenguajes", capabilities: ["TypeScript", "Java", "SQL"] },
    { id: "web", label: "Frontend", capabilities: ["React", "Next.js", "Tailwind CSS", "Vite", "Three.js"] },
    { id: "backend", label: "Backend y datos", capabilities: ["Node.js", "Spring Boot", "PostgreSQL"] },
    { id: "quality", label: "Pruebas y despliegue", capabilities: ["Vitest", "Playwright", "Docker", "GitHub Actions", "Vercel"] },
  ],
} as const;

export const portfolioSpanish = {
  locale: "es",
  meta: {
    title: "Miquel Manzano — Desarrollador Full Stack",
    description:
      "Portfolio de Miquel Manzano, desarrollador full stack en Barcelona: aplicaciones web con React, TypeScript, Next.js, Java y Spring Boot. Busca prácticas de DAM.",
  },
  navigation: spanishNavigation,
  system: spanishSystem,
  intro: spanishIntro,
  method: spanishMethod,
  projects: {
    heading: "Proyectos",
    labels: {
      highlightsLabel: "Qué construí",
      stackLabel: "Tecnologías",
      demoLabel: "Ver demo",
      repositoryLabel: "Código",
      enlargeLabel: "Ampliar captura",
      closeLabel: "Cerrar",
    },
    items: [
      {
        id: "weft",
        name: "Weft",
        summary: "Editor de texto colaborativo local-first: varias personas editan el mismo documento, también sin conexión, y todas las copias acaban con el mismo texto.",
        highlights: ["CRDT de texto (Fugue) escrito desde cero en TypeScript y verificado con tests de propiedades", "Servidor de sincronización en Java 21 y Spring Boot por WebSocket, con PostgreSQL y reintentos idempotentes", "Demo con tres editores, red simulada e inspector de los mensajes del protocolo y del árbol del CRDT"],
        technologies: ["TypeScript", "React", "Java", "Spring Boot", "PostgreSQL", "Vitest"],
        tooling: ["GitHub Actions", "Docker"],
        screenshot: { src: "/projects/weft.webp", width: 1440, height: 1018, alt: "Captura de Weft: tres editores del mismo documento, conectados y con el mismo texto tras el escenario guiado, junto a los controles de red simulada y el inspector del protocolo." },
        repository: projectRepositories["weft"],
        demo: projectDemos["weft"],
      },
      {
        id: "animelist",
        name: "Animelist",
        summary: "Lista de anime que se actualiza con un toque por episodio, con guía semanal y comparación de gustos entre amigos.",
        highlights: ["Importación de listas de AniList y MyAnimeList con procesos que sobreviven a reinicios y límites de la API", "Reglas de la lista en SQL atómico: varios toques seguidos o dos pestañas abiertas no pierden episodios", "Tests unitarios, de integración y de navegador en cada pull request"],
        technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL", "Vercel", "Vitest"],
        tooling: ["GitHub Actions"],
        screenshot: { src: "/projects/animelist.webp", width: 1280, height: 800, alt: "Captura de Animelist: guía de la semana con los episodios de cada día en columnas." },
        repository: projectRepositories["animelist"],
        demo: projectDemos["animelist"],
      },
      {
        id: "github-city",
        name: "GitHub City",
        summary: "Convierte cualquier perfil de GitHub en una ciudad 3D que se puede recorrer.",
        highlights: ["Escena 3D con React Three Fiber: cada repositorio es un edificio y cada lenguaje un barrio", "API serverless que agrega el perfil con una sola consulta GraphQL a GitHub", "Duelo entre perfiles y tarjetas de vista previa para compartir en redes"],
        technologies: ["TypeScript", "React", "Three.js", "Vite", "Vercel", "Vitest"],
        tooling: ["GitHub Actions"],
        screenshot: { src: "/projects/github-city.webp", width: 1280, height: 720, alt: "Captura de GitHub City: ciudad 3D de noche generada a partir de un perfil de GitHub, con edificios de neón agrupados por lenguaje." },
        repository: projectRepositories["github-city"],
        demo: projectDemos["github-city"],
      },
      {
        id: "lookdiff",
        name: "lookdiff",
        summary: "Herramienta de terminal que compara el aspecto de una web antes y después de un cambio y dice qué se ha roto.",
        highlights: ["Ejecuta las dos versiones de la app y compara sus páginas en escritorio, móvil y modo oscuro", "Empareja los elementos de ambas versiones para explicar cada cambio con palabras y agruparlo por causa", "Banco de pruebas con 20 fallos que debe detectar y 10 cambios inofensivos que debe ignorar"],
        technologies: ["TypeScript", "Node.js", "Playwright", "Vitest"],
        tooling: ["GitHub Actions"],
        screenshot: { src: "/projects/lookdiff.webp", width: 1600, height: 1000, alt: "Captura de lookdiff: informe con una tienda antes y después de un cambio y dos nombres de producto que se solapan marcados en rojo." },
        repository: projectRepositories["lookdiff"],
      },
    ],
  },
  experience: {
    heading: "Experiencia",
    items: [
      {
        id: "drone-internship",
        role: "Desarrollador frontend en prácticas",
        company: "Empresa de drones",
        period: "Enero — julio de 2026",
        startMonth: "2026-01",
        endMonth: "2026-07",
        highlights: ["Desarrollé una estación de control web para drones con React y TypeScript.", "Hice el mapa de misión en 2D y la vista 3D del vuelo.", "Mostré en la interfaz la telemetría en vivo, recibida por MAVLink."],
        technologies: ["TypeScript", "React", "MAVLink"],
      },
    ],
  },
  education: {
    heading: "Formación",
    currentLabel: "En curso",
    items: [
      { qualification: "Desarrollo de Aplicaciones Multiplataforma", level: "Grado Superior", abbreviation: "DAM", institution: "Institut Gabriela Mistral", startYear: 2026, endYear: null },
      { qualification: "Desarrollo de Aplicaciones Web", level: "Grado Superior", abbreviation: "DAW", institution: "Institut Bernat el Ferrer", startYear: 2024, endYear: 2026 },
      { qualification: "Sistemas Microinformáticos y Redes", level: "Grado Medio", abbreviation: "SMX", institution: "Institut Bernat el Ferrer", startYear: 2022, endYear: 2024 },
    ],
  },
  contact: {
    heading: "¿Hablamos?",
    emailLabel: "Correo",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
    resumeLabel: "Descargar CV",
    lead: "Busco prácticas de DAM como desarrollador de aplicaciones web y móviles, de septiembre de 2027 a 2028.",
    statusLabel: "Estado",
    availability: "Prácticas · sept 2027",
    details: [
      { label: "Rol", value: "Desarrollador de aplicaciones · Web / Mobile" },
      { label: "Jornada", value: "Completa o parcial · compatible con estudios" },
      { label: "Ubicación", value: "Barcelona · Presencial, híbrido o remoto" },
    ],
    copyLabel: "Copiar correo",
    copiedLabel: "Copiado",
    closing: "End of transmission // Present day, present time",
    email: contactDestinations.email,
    github: contactDestinations.github,
    linkedin: contactDestinations.linkedin,
    resume: "/cv/miquel-manzano-cv-es.pdf",
  },
} as const satisfies PortfolioContent;
