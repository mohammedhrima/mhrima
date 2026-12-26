import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import content from "@/data/content.json";
import { featuredProjects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { site } from "@/src/config/site";

export default function HomePage() {
  const { personal, stats } = content;
  const recentRoles = experiences.slice(0, 4);

  return (
    <div className="page">
      <section className="hero">
        <p className="kicker">{personal.title}</p>
        <h1 className="display">{personal.name}</h1>
        <p className="lede">
          Full stack software engineer and compiler author. I ship production web
          products and I created Ura, a statically typed compiled language with an
          LLVM backend.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={site.resumePath} download="Mohammed-Hrima-Resume.pdf">
            <Download size={16} aria-hidden="true" />
            Download CV
          </a>
          <Link className="btn" to="/projects">View projects</Link>
          <Link className="btn" to="/contact">Contact</Link>
        </div>
        <div className="hero-social">
          <a href={site.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href={site.uranest} aria-label="Uranest on GitHub" target="_blank" rel="noopener noreferrer">Uranest</a>
          <a href={site.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href={site.x} aria-label="X" target="_blank" rel="noopener noreferrer"><FaXTwitter /></a>
        </div>
      </section>

      <section className="pane section-block">
        <p className="kicker">Selected work</p>
        <h2 className="section-title">Projects</h2>
        <div className="card-grid">
          {featuredProjects.map((project) => (
            <article key={project.id} className="pane project-tile">
              <h3>{project.title}</h3>
              <p>{project.tagline}</p>
              <div className="tile-links">
                {project.github && (
                  <a className="ds-link" href={project.github} target="_blank" rel="noopener noreferrer">
                    Source
                  </a>
                )}
                {project.docs && <Link className="ds-link" to={project.docs}>Docs</Link>}
              </div>
            </article>
          ))}
        </div>
        <p className="section-more">
          <Link className="ds-link" to="/projects">See every project</Link>
        </p>
      </section>

      <section className="section-block">
        <p className="kicker">Career</p>
        <h2 className="section-title">Experience</h2>
        <div className="stack">
          {recentRoles.map((role) => (
            <article key={role.id} className="pane role-row">
              <div>
                <h3>{role.title}</h3>
                <p className="muted">{role.company}</p>
              </div>
              <p className="muted mono">{role.date}</p>
            </article>
          ))}
        </div>
        <p className="section-more">
          <Link className="ds-link" to="/experience">Full experience</Link>
        </p>
      </section>

      <section className="section-block">
        <p className="kicker">Highlights</p>
        <dl className="card-grid">
          {stats.map((item) => (
            <div key={item.label} className="pane stat-tile">
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
              <dd className="muted">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pane section-block contact-strip">
        <div>
          <p className="kicker">Contact</p>
          <h2 className="section-title">Open to software engineering roles</h2>
          <p className="muted">Email is the fastest way to reach me.</p>
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="btn" href={site.resumePath} download="Mohammed-Hrima-Resume.pdf">Download CV</a>
        </div>
      </section>
    </div>
  );
}
