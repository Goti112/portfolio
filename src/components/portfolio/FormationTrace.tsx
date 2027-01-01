import type { PortfolioContent } from "@/content/types";

interface FormationTraceProps {
  readonly content: PortfolioContent["education"];
}

export function FormationTrace({ content }: FormationTraceProps): React.JSX.Element {
  return (
    <section id="education" className="formation-trace">
      <h2 className="section-heading" data-reveal="wipe">{content.heading}</h2>
      <ol className="formation-trace__list">
        {content.items.map((item) => (
          <li key={item.abbreviation} className="formation-trace__item" data-current={item.endYear === null}>
            <p className="formation-trace__period">
              <time dateTime={String(item.startYear)}>{item.startYear}</time>
              <span aria-hidden="true"> — </span>
              {item.endYear === null ? (
                <span className="formation-trace__current">{content.currentLabel}</span>
              ) : (
                <time dateTime={String(item.endYear)}>{item.endYear}</time>
              )}
            </p>
            <h3>{item.qualification}</h3>
            <p className="formation-trace__level">{item.abbreviation} · {item.level}</p>
            <p>{item.institution}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
