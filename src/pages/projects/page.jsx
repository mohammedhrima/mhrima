import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, projects } from "@/data/projects";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("ALL");

  const visible = useMemo(() => {
    if (filter === "ALL") return projects;
    if (filter === "FEATURED") return projects.filter((project) => project.featured);
    if (filter === "URA") return projects.filter((project) => project.category === "Ura");
    if (filter === "SYSTEMS") return projects.filter((project) => project.category === "Systems");
    if (filter === "WEB") return projects.filter((project) => project.category === "Web");
    return projects;
  }, [filter]);

  return (
    <div className="page">
      <p className="kicker">Work</p>
      <h1 className="display page-title">Projects</h1>
      <p className="lede">
        Compiler work, language tooling, systems programs, and client products.
      </p>

      <div className="filter-row" role="tablist" aria-label="Project filters">
        {Object.entries(CATEGORIES).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`btn${filter === key ? " btn-primary" : ""}`}
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="stack">
        {visible.map((project) => (
          <article key={project.id} className="pane project-card">
            <p className="kicker">{project.category}{project.featured ? " · Featured" : ""}</p>
            <h2>{project.title}</h2>
            <p className="muted">{project.tagline}</p>
            <p>{project.description}</p>
            {project.highlights && (
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <div className="tag-row">
              {project.technologies.map((tech) => (
                <span key={tech} className="badge">{tech}</span>
              ))}
            </div>
            <div className="tile-links">
              {project.github && (
                <a className="ds-link" href={project.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
              {project.live && (
                <a className="ds-link" href={project.live} target="_blank" rel="noopener noreferrer">
                  Live
                </a>
              )}
              {project.docs && <Link className="ds-link" to={project.docs}>Docs</Link>}
              {project.links?.map((link) => (
                <a key={link.href} className="ds-link" href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
