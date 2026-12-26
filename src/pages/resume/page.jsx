import { Download, Printer } from "lucide-react";
import { experiences } from "@/data/experience";
import { educationEntries } from "@/data/education";
import { skillGroups } from "@/data/skills";
import { projects } from "@/data/projects";
import content from "@/data/content.json";
import { site } from "@/src/config/site";

const resumeProjects = projects.filter((project) =>
  ["ura", "urajs", "mini-llvm", "arena-allocator", "webserv", "pharmagest"].includes(project.id)
);

export default function ResumePage() {
  return (
    <div className="page">
      <div className="resume-toolbar print-hide">
        <div>
          <p className="kicker">Resume</p>
          <h1 className="display page-title">Curriculum vitae</h1>
          <p className="lede">One click download. The PDF matches this page.</p>
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary" href={site.resumePath} download="Mohammed-Hrima-Resume.pdf">
            <Download size={16} aria-hidden="true" />
            Download CV
          </a>
          <button className="btn" type="button" onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" />
            Print
          </button>
        </div>
      </div>

      <article className="resume-sheet pane">
        <header className="resume-header">
          <h2>{site.name}</h2>
          <p className="resume-role">Software Engineer</p>
          <p className="resume-contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>{site.phone}</span>
            <a href={site.github} target="_blank" rel="noopener noreferrer">github.com/mohammedhrima</a>
            <a href={site.uranest} target="_blank" rel="noopener noreferrer">github.com/uranest</a>
          </p>
        </header>

        <section>
          <h3>Summary</h3>
          <p>
            Full stack software engineer and compiler author. I build production web
            products from spec to release, and I created Ura, a statically typed
            compiled language with an LLVM backend, plus the UraJS frontend framework.
          </p>
        </section>

        <section>
          <h3>Experience</h3>
          {experiences.map((role) => (
            <div key={role.id} className="resume-item">
              <div className="resume-item-head">
                <strong>{role.title}</strong>
                <span>{role.date}</span>
              </div>
              <p className="resume-org">{role.company}</p>
              <ul>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h3>Selected projects</h3>
          {resumeProjects.map((project) => (
            <div key={project.id} className="resume-item">
              <div className="resume-item-head">
                <strong>{project.title}</strong>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    {project.github.replace("https://", "")}
                  </a>
                )}
              </div>
              <p>{project.description}</p>
            </div>
          ))}
        </section>

        <section>
          <h3>Education</h3>
          {educationEntries.map((entry) => (
            <div key={entry.id} className="resume-item-head">
              <span>
                <strong>{entry.degree}</strong>
                {entry.institution ? `, ${entry.institution}` : ""}
              </span>
              <span>{entry.date}</span>
            </div>
          ))}
        </section>

        <section>
          <h3>Skills</h3>
          {skillGroups.map((group) => (
            <p key={group.id} className="resume-skill">
              <strong>{group.title}:</strong> {group.skills.join(", ")}
            </p>
          ))}
        </section>

        <section>
          <h3>Certifications and languages</h3>
          <p>
            <strong>Certifications:</strong> {content.certifications.join(", ")}
          </p>
          <p>
            <strong>Languages:</strong>{" "}
            {content.languages.map((item) => `${item.name} (${item.level})`).join(", ")}
          </p>
        </section>
      </article>
    </div>
  );
}
