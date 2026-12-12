import type { PortfolioContent } from '../data/content';

interface TrajectorySectionProps {
  content: PortfolioContent;
}

export function TrajectorySection({ content }: TrajectorySectionProps) {
  const { title, eduTitle, edu, expTitle, exp, langTitle, langs } = content.trajectory;

  return (
    <section className="lamina" id="trayectoria" aria-labelledby="tray-title">
      <div className="folio">
        <h2 className="section-title" id="tray-title">
          {title}
        </h2>
        <div className="tray-grid">
          <div className="tray-block">
            <h3 className="sub-title">{eduTitle}</h3>
            {edu.map((item) => (
              <div key={item.title} className="entry">
                {item.when ? <p className="entry-when">{item.when}</p> : null}
                <p className="entry-what">
                  <b>{item.title}</b>
                  {item.note ? <span>{item.note}</span> : null}
                </p>
              </div>
            ))}
          </div>

          <div className="tray-block">
            <h3 className="sub-title">{expTitle}</h3>
            {exp.map((item) => (
              <div key={item.title} className="entry">
                {item.when ? <p className="entry-when">{item.when}</p> : null}
                <p className="entry-what">
                  <b>{item.title}</b>
                  {item.note ? <span>{item.note}</span> : null}
                </p>
              </div>
            ))}
          </div>

          <div className="tray-block">
            <h3 className="sub-title">{langTitle}</h3>
            {langs.map((item) => (
              <div key={item.title} className="entry">
                <p className="entry-what">
                  <b>{item.title}</b>
                  {item.note ? <span>{item.note}</span> : null}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
