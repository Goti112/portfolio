import type { PortfolioContent } from "@/content/types";

interface ExperienceRecordProps {
  readonly content: PortfolioContent["experience"];
}

export function ExperienceRecord({ content }: ExperienceRecordProps): React.JSX.Element {
  return (
    <section id="experience" className="experience-record">
      <h2 className="section-heading" data-reveal="wipe">{content.heading}</h2>
      {content.items.map((item) => (
        <article key={item.id} className="experience-record__item" data-experience={item.id}>
          <header className="experience-record__header">
            <h3>{item.role}</h3>
            <p>{item.company}</p>
            <p className="experience-record__period">
              <time dateTime={`${item.startMonth}/${item.endMonth}`}>{item.period}</time>
            </p>
          </header>
          <div>
            <ul className="highlight-list">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <ul className="tech-list">
              {item.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
