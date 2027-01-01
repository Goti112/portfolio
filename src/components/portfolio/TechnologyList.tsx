import type { PortfolioContent } from "@/content/types";

interface TechnologyListProps {
  readonly method: PortfolioContent["method"];
}

export function TechnologyList({ method }: TechnologyListProps): React.JSX.Element {
  return (
    <section id="capabilities" className="technology-list">
      <h2 className="section-heading" data-reveal="wipe">{method.heading}</h2>
      <dl className="technology-list__groups">
        {method.stages.map((stage) => (
          <div key={stage.id} data-method-stage={stage.id}>
            <dt>{stage.label}</dt>
            <dd>
              <ul className="tech-list">
                {stage.capabilities.map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
