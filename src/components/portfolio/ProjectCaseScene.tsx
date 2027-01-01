import { ActionLink } from "@/components/portfolio/ActionLink";
import { ProjectScreenshot } from "@/components/portfolio/ProjectScreenshot";
import type { PortfolioContent, PrimaryProject } from "@/content/types";

interface ProjectCaseSceneProps {
  readonly project: PrimaryProject;
  readonly labels: PortfolioContent["projects"]["labels"];
  readonly pendingLabel: string;
}

export function ProjectCaseScene({ project, labels, pendingLabel }: ProjectCaseSceneProps): React.JSX.Element {
  const titleId = `project-${project.id}-title`;
  const { demo, repository } = project;

  return (
    <article
      id={`project-${project.id}`}
      className="project-evidence__item"
      data-project-case={project.id}
      data-reveal="rise"
      aria-labelledby={titleId}
    >
      <div className="project-evidence__preview">
        <ProjectScreenshot screenshot={project.screenshot} enlargeLabel={labels.enlargeLabel} closeLabel={labels.closeLabel} />
      </div>
      <div className="project-evidence__text">
        <h3 id={titleId} className="project-evidence__name">{project.name}</h3>
        <p className="project-evidence__summary">{project.summary}</p>
        <div className="project-evidence__actions">
          {demo?.status === "published" ? (
            <ActionLink href={demo.url} variant="primary" accessibleName={`${labels.demoLabel}: ${project.name}`}>
              {labels.demoLabel}
            </ActionLink>
          ) : null}
          {repository.status === "published" ? (
            <ActionLink href={repository.url} accessibleName={`${labels.repositoryLabel}: ${project.name}`}>
              {labels.repositoryLabel}
            </ActionLink>
          ) : <span>{pendingLabel}</span>}
        </div>
        <h4>{labels.highlightsLabel}</h4>
        <ul className="highlight-list">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <ul className="tech-list" aria-label={labels.stackLabel}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
