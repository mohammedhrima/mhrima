import { experiences } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <div className="page">
      <p className="kicker">Career</p>
      <h1 className="display page-title">Experience</h1>
      <p className="lede">
        Eight roles, listed from the most recent to the earliest.
      </p>

      <div className="stack">
        {experiences.map((role) => (
          <article key={role.id} className="pane project-card">
            <div className="resume-item-head">
              <h2>{role.title}</h2>
              <span className="muted mono">{role.date}</span>
            </div>
            <p className="resume-org">
              {role.link ? (
                <a className="ds-link" href={role.link} target="_blank" rel="noopener noreferrer">
                  {role.company}
                </a>
              ) : (
                role.company
              )}
              {role.location ? ` · ${role.location}` : ""}
            </p>
            <p>{role.description}</p>
            <ul>
              {role.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="tag-row">
              {role.tags.map((tag) => (
                <span key={tag} className="badge">{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
