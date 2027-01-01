import type { PortfolioContent } from "@/content/types";
import { PortfolioExperienceRoot } from "@/components/motion/MotionExperience";
import { ExperienceHeader } from "@/components/portfolio/ExperienceHeader";
import { ExperienceRecord } from "@/components/portfolio/ExperienceRecord";
import { FormationTrace } from "@/components/portfolio/FormationTrace";
import { ProjectEvidence } from "@/components/portfolio/ProjectEvidence";
import { ProofIntro } from "@/components/portfolio/ProofIntro";
import { ProofVerdict } from "@/components/portfolio/ProofVerdict";
import { TechnologyList } from "@/components/portfolio/TechnologyList";

interface PortfolioPageProps {
  readonly content: PortfolioContent;
}

export function PortfolioPage({ content }: PortfolioPageProps): React.JSX.Element {
  return (
    <PortfolioExperienceRoot>
      <ExperienceHeader content={content} />
      <main id="main-content" tabIndex={-1}>
        <ProofIntro content={content.intro} contact={content.contact} />
        <ProjectEvidence {...content.projects} pendingLabel={content.system.pendingLink} />
        <ExperienceRecord content={content.experience} />
        <TechnologyList method={content.method} />
        <FormationTrace content={content.education} />
        <ProofVerdict content={content.contact} pendingLabel={content.system.pendingLink} />
      </main>
    </PortfolioExperienceRoot>
  );
}
