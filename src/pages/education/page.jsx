import { educationEntries } from "@/data/education";
import content from "@/data/content.json";

export default function EducationPage() {
  return (
    <div className="page">
      <p className="kicker">Background</p>
      <h1 className="display page-title">Education</h1>
      <p className="lede">
        Computer science at 1337, after mechanical engineering and manufacturing diplomas.
      </p>

      <div className="stack">
        {educationEntries.map((entry) => (
          <article key={entry.id} className="pane project-card">
            <div className="resume-item-head">
              <h2>{entry.degree}</h2>
              <span className="muted mono">{entry.date}</span>
            </div>
            {entry.institution && (
              entry.link ? (
                <a className="ds-link" href={entry.link} target="_blank" rel="noopener noreferrer">
                  {entry.institution}
                </a>
              ) : (
                <p className="resume-org">{entry.institution}</p>
              )
            )}
            <p className="muted">{entry.location}</p>
            <p>{entry.description}</p>
            <div className="tag-row">
              {entry.topics.map((topic) => (
                <span key={topic} className="badge">{topic}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <section className="pane section-block">
        <h2>Certifications</h2>
        <p>{content.certifications.join(", ")}</p>
        <h2>Languages</h2>
        <p>
          {content.languages.map((item) => `${item.name} (${item.level})`).join(", ")}
        </p>
      </section>
    </div>
  );
}
