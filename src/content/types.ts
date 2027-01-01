export const LOCALES = ["es", "en"] as const;

export type Locale = (typeof LOCALES)[number];
export type PrimaryProjectId = "github-city" | "weft" | "animelist" | "lookdiff";
export type FutureProjectId = "future-project-01" | "future-project-02" | "future-project-03";
export type MethodStageId = "languages" | "web" | "backend" | "quality";

export type ExternalDestination =
  | { readonly status: "pending" }
  | { readonly status: "published"; readonly url: string };

export interface NavigationItem {
  readonly label: string;
  readonly target: "projects" | "experience" | "capabilities" | "education" | "contact";
}

export interface PrimaryProject {
  readonly id: PrimaryProjectId;
  readonly name: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly technologies: readonly string[];
  readonly tooling: readonly string[];
  readonly screenshot: ProjectScreenshot;
  readonly repository: ExternalDestination;
  /** Live version anyone can open. Left out when the project has none. */
  readonly demo?: ExternalDestination;
}

export interface ProjectScreenshot {
  readonly src: `/projects/${string}`;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export interface Experiment {
  readonly id: FutureProjectId;
  readonly marker: "?";
  readonly ariaLabel: string;
}

export interface EducationItem {
  readonly qualification: string;
  readonly level: string;
  readonly abbreviation: "SMX" | "DAW" | "DAM";
  readonly institution: "Institut Bernat el Ferrer" | "Institut Gabriela Mistral";
  readonly startYear: number;
  readonly endYear: number | null;
}

export interface ExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly company: string;
  readonly period: string;
  readonly startMonth: `${number}-${number}`;
  readonly endMonth: `${number}-${number}`;
  readonly highlights: readonly string[];
  readonly technologies: readonly string[];
}

export interface MethodStage {
  readonly id: MethodStageId;
  readonly label: string;
  readonly capabilities: readonly string[];
}

export interface PortfolioContent {
  readonly locale: Locale;
  readonly meta: { readonly title: string; readonly description: string };
  readonly navigation: readonly NavigationItem[];
  readonly system: {
    readonly pendingLink: string;
    readonly languageLabel: string;
    readonly header: {
      readonly navigationLabel: string;
      readonly skipLabel: string;
      readonly languageTargetLabel: string;
    };
  };
  readonly intro: {
    readonly name: "Miquel Manzano";
    readonly role: string;
    readonly summary: string;
    readonly availability: string;
    readonly projectsLabel: string;
    readonly resumeLabel: string;
    readonly linkedinLabel: string;
  };
  readonly method: {
    readonly heading: string;
    readonly stages: readonly [MethodStage, MethodStage, MethodStage, MethodStage];
  };
  readonly projects: {
    readonly heading: string;
    readonly labels: {
      readonly highlightsLabel: string;
      readonly stackLabel: string;
      readonly demoLabel: string;
      readonly repositoryLabel: string;
      readonly enlargeLabel: string;
      readonly closeLabel: string;
    };
    readonly items: readonly PrimaryProject[];
  };
  readonly experience: {
    readonly heading: string;
    readonly items: readonly ExperienceItem[];
  };
  readonly education: {
    readonly heading: string;
    readonly currentLabel: string;
    readonly items: readonly EducationItem[];
  };
  readonly contact: {
    readonly heading: string;
    readonly emailLabel: string;
    readonly githubLabel: string;
    readonly linkedinLabel: string;
    readonly resumeLabel: string;
    readonly lead: string;
    readonly statusLabel: string;
    readonly availability: string;
    readonly details: readonly { readonly label: string; readonly value: string }[];
    readonly copyLabel: string;
    readonly copiedLabel: string;
    readonly closing: string;
    readonly email: ExternalDestination;
    readonly github: ExternalDestination;
    readonly linkedin: ExternalDestination;
    /** Path of the PDF inside the site. */
    readonly resume: `/cv/${string}.pdf`;
  };
}
