import { linkedTechnologies } from "@/lib/linked-technologies";
import type {
  EducationItem,
  ExperienceItem,
  ExternalDestination,
  NavigationItem,
  PortfolioContent,
  PrimaryProject,
} from "@/content/types";

function assertCondition(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

function validateDestination(destination: ExternalDestination, context: string): void {
  if (destination.status === "pending") {
    return;
  }

  assertCondition(URL.canParse(destination.url), `Invalid destination URL for ${context}: ${destination.url}`);
  const parsedUrl = new URL(destination.url);
  assertCondition(
    ["https:", "mailto:"].includes(parsedUrl.protocol),
    `Invalid destination protocol for ${context}: ${destination.url}`,
  );
}

function assertNonEmpty(value: string, context: string): void {
  assertCondition(value.trim().length > 0, `Required content is empty for ${context}`);
}

function navigationSignature(items: readonly NavigationItem[]): string {
  return items.map((item) => item.target).join(",");
}

function methodSignature(stages: PortfolioContent["method"]["stages"]): string {
  return stages.map((stage) => stage.id).join(",");
}

function methodCapabilitySignature(stages: PortfolioContent["method"]["stages"]): string {
  return stages.map((stage) => `${stage.id}:${stage.capabilities.join(",")}`).join("|");
}

function educationSignature(items: readonly EducationItem[]): string {
  return items.map((item) => `${item.abbreviation}:${item.institution}:${item.startYear}-${item.endYear}`).join("|");
}

function experienceSignature(items: readonly ExperienceItem[]): string {
  return items
    .map((item) => `${item.id}:${item.startMonth}-${item.endMonth}:${item.highlights.length}:${item.technologies.join(",")}`)
    .join("|");
}

function destinationSignature(destination: ExternalDestination): string {
  return destination.status === "pending" ? "pending" : `published:${destination.url}`;
}

function projectSignature(items: readonly PrimaryProject[]): string {
  return items
    .map((project) => `${project.id}:${project.highlights.length}:${project.technologies.join(",")}:${project.tooling.join(",")}:${project.screenshot.src}:${destinationSignature(project.repository)}:${project.demo === undefined ? "" : destinationSignature(project.demo)}`)
    .join("|");
}

function validateNarrative(content: PortfolioContent): void {
  const locale = content.locale;
  assertNonEmpty(content.intro.role, `${locale}:intro.role`);
  assertNonEmpty(content.intro.summary, `${locale}:intro.summary`);
  assertNonEmpty(content.intro.projectsLabel, `${locale}:intro.projectsLabel`);
  assertNonEmpty(content.intro.resumeLabel, `${locale}:intro.resumeLabel`);
  assertNonEmpty(content.intro.linkedinLabel, `${locale}:intro.linkedinLabel`);
  assertNonEmpty(content.method.heading, `${locale}:method.heading`);
  for (const stage of content.method.stages) {
    assertNonEmpty(stage.label, `${locale}:method.${stage.id}.label`);
    for (const capability of stage.capabilities) assertNonEmpty(capability, `${locale}:method.${stage.id}.capability`);
  }
  assertNonEmpty(content.contact.heading, `${locale}:contact.heading`);
}

function validateRequiredContent(content: PortfolioContent): void {
  const locale = content.locale;
  assertNonEmpty(content.meta.title, `${locale}:meta.title`);
  assertNonEmpty(content.meta.description, `${locale}:meta.description`);
  assertNonEmpty(content.system.pendingLink, `${locale}:system.pendingLink`);
  assertNonEmpty(content.system.languageLabel, `${locale}:system.languageLabel`);
  assertNonEmpty(content.system.header.navigationLabel, `${locale}:system.header.navigationLabel`);
  assertNonEmpty(content.system.header.skipLabel, `${locale}:system.header.skipLabel`);
  assertNonEmpty(content.system.header.languageTargetLabel, `${locale}:system.header.languageTargetLabel`);
  assertNonEmpty(content.intro.name, `${locale}:intro.name`);
  assertNonEmpty(content.intro.availability, `${locale}:intro.availability`);
  assertNonEmpty(content.projects.heading, `${locale}:projects.heading`);
  for (const [key, value] of Object.entries(content.projects.labels)) {
    assertNonEmpty(value, `${locale}:projects.labels.${key}`);
  }
  assertNonEmpty(content.education.heading, `${locale}:education.heading`);
  assertNonEmpty(content.education.currentLabel, `${locale}:education.currentLabel`);
  assertNonEmpty(content.contact.emailLabel, `${locale}:contact.emailLabel`);
  assertNonEmpty(content.contact.githubLabel, `${locale}:contact.githubLabel`);
  assertNonEmpty(content.contact.linkedinLabel, `${locale}:contact.linkedinLabel`);
  assertNonEmpty(content.contact.resumeLabel, `${locale}:contact.resumeLabel`);
  assertNonEmpty(content.contact.lead, `${locale}:contact.lead`);
  assertNonEmpty(content.contact.statusLabel, `${locale}:contact.statusLabel`);
  assertNonEmpty(content.contact.availability, `${locale}:contact.availability`);
  assertNonEmpty(content.contact.copyLabel, `${locale}:contact.copyLabel`);
  assertNonEmpty(content.contact.copiedLabel, `${locale}:contact.copiedLabel`);
  assertNonEmpty(content.contact.closing, `${locale}:contact.closing`);
  for (const detail of content.contact.details) {
    assertNonEmpty(detail.label, `${locale}:contact.details.label`);
    assertNonEmpty(detail.value, `${locale}:contact.details.${detail.label}`);
  }

  for (const item of content.navigation) {
    assertNonEmpty(item.label, `${locale}:navigation.${item.target}.label`);
  }
  for (const project of content.projects.items) {
    assertNonEmpty(project.name, `${locale}:projects.${project.id}.name`);
    assertNonEmpty(project.summary, `${locale}:projects.${project.id}.summary`);
    assertNonEmpty(project.screenshot.alt, `${locale}:projects.${project.id}.screenshot.alt`);
    assertCondition(project.highlights.length > 0, `Expected highlights for ${locale}:projects.${project.id}`);
    for (const highlight of project.highlights) {
      assertNonEmpty(highlight, `${locale}:projects.${project.id}.highlight`);
    }
    for (const technology of project.technologies) {
      assertNonEmpty(technology, `${locale}:projects.${project.id}.technology`);
    }
  }
  assertNonEmpty(content.experience.heading, `${locale}:experience.heading`);
  for (const item of content.experience.items) {
    assertNonEmpty(item.role, `${locale}:experience.${item.id}.role`);
    assertNonEmpty(item.company, `${locale}:experience.${item.id}.company`);
    assertNonEmpty(item.period, `${locale}:experience.${item.id}.period`);
    for (const highlight of item.highlights) assertNonEmpty(highlight, `${locale}:experience.${item.id}.highlight`);
  }
  for (const item of content.education.items) {
    assertNonEmpty(item.qualification, `${locale}:education.${item.abbreviation}.qualification`);
    assertNonEmpty(item.level, `${locale}:education.${item.abbreviation}.level`);
    assertNonEmpty(item.institution, `${locale}:education.${item.abbreviation}.institution`);
  }
}

export function validatePortfolioPair(spanish: PortfolioContent, english: PortfolioContent): void {
  assertCondition(spanish.locale === "es", `Expected Spanish locale, received ${spanish.locale}`);
  assertCondition(english.locale === "en", `Expected English locale, received ${english.locale}`);

  assertCondition(
    navigationSignature(spanish.navigation) === navigationSignature(english.navigation),
    "Navigation targets differ between Spanish and English content",
  );
  assertCondition(
    methodSignature(spanish.method.stages) === methodSignature(english.method.stages),
    "Method stage order differs between Spanish and English content",
  );
  assertCondition(
    methodCapabilitySignature(spanish.method.stages) === methodCapabilitySignature(english.method.stages),
    "Method capabilities differ between Spanish and English content",
  );
  assertCondition(
    educationSignature(spanish.education.items) === educationSignature(english.education.items),
    "Education sequence differs between Spanish and English content",
  );
  assertCondition(
    experienceSignature(spanish.experience.items) === experienceSignature(english.experience.items),
    "Experience differs between Spanish and English content",
  );

  assertCondition(
    projectSignature(spanish.projects.items) === projectSignature(english.projects.items),
    "Project immutable data differ between Spanish and English content",
  );
  for (const content of [spanish, english]) {
    assertCondition(content.navigation.length === 5, `Expected five navigation items for ${content.locale}`);
    assertCondition(navigationSignature(content.navigation) === "projects,experience,capabilities,education,contact", `Unexpected navigation targets for ${content.locale}`);
    assertCondition(content.projects.items.length === 4, `Expected four primary projects for ${content.locale}`);
    assertCondition(content.education.items.length === 3, `Expected three education items for ${content.locale}`);
    validateRequiredContent(content);
    validateNarrative(content);
    // The technology list only names what a published project really uses.
    const used = linkedTechnologies(content.projects.items);
    for (const capability of content.method.stages.flatMap((stage) => stage.capabilities)) {
      assertCondition(used.has(capability.toLowerCase()), `No project uses ${capability} for ${content.locale}`);
    }
    for (const project of content.projects.items) {
      validateDestination(project.repository, `${content.locale}:${project.id}`);
      if (project.demo !== undefined) validateDestination(project.demo, `${content.locale}:${project.id}:demo`);
    }
    validateDestination(content.contact.email, `${content.locale}:email`);
    validateDestination(content.contact.github, `${content.locale}:github`);
    validateDestination(content.contact.linkedin, `${content.locale}:linkedin`);
  }
}
