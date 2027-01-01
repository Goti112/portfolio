import type { PortfolioContent } from "@/content/types";
import { ProjectCaseScene } from "@/components/portfolio/ProjectCaseScene";

type ProjectEvidenceProps = PortfolioContent["projects"] & {
  readonly pendingLabel: string;
};

export function ProjectEvidence({ heading, labels, items, pendingLabel }: ProjectEvidenceProps): React.JSX.Element {
  return (
    <section id="projects" className="project-evidence" tabIndex={-1}>
      <h2 className="section-heading" data-reveal="wipe">{heading}</h2>
      <div className="project-evidence__layout">
        {items.map((project) => (
          <ProjectCaseScene key={project.id} project={project} labels={labels} pendingLabel={pendingLabel} />
        ))}
      </div>
    </section>
  );
}
