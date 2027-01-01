import { ActionLink } from "@/components/portfolio/ActionLink";
import { BroadcastHud } from "@/components/portfolio/BroadcastHud";
import { SignalScope } from "@/components/portfolio/SignalScope";
import type { PortfolioContent } from "@/content/types";

interface ProofIntroProps {
  readonly content: PortfolioContent["intro"];
  readonly contact: PortfolioContent["contact"];
}

export function ProofIntro({ content, contact }: ProofIntroProps): React.JSX.Element {
  return (
    <section id="profile" className="proof-intro" data-scene="intro">
      <span className="proof-intro__power" aria-hidden="true" />
      <SignalScope />
      <BroadcastHud />
      <div className="proof-intro__copy">
        <p className="proof-intro__availability">{content.availability}</p>
        <h1 data-text={content.name} aria-label={content.name}>{content.name}</h1>
        <p className="proof-intro__role">{content.role}</p>
        <p className="proof-intro__summary">{content.summary}</p>
        <div className="proof-intro__actions">
          <ActionLink href="#projects" variant="primary">{content.projectsLabel}</ActionLink>
          <ActionLink href={contact.resume}>{content.resumeLabel}</ActionLink>
          {contact.linkedin.status === "published" ? (
            <ActionLink href={contact.linkedin.url}>{content.linkedinLabel}</ActionLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
