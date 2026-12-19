import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import content from "@/data/content.json";

export default function HomePage() {
  const { personal, stats } = content;

  return (
    <div className="page">
      <section style={{ minHeight: "72vh", display: "grid", alignContent: "center", gap: "1rem" }}>
        <p className="kicker">{personal.title}</p>
        <h1 className="display">{personal.name}</h1>
        <p style={{ maxWidth: "38rem", color: "var(--muted)", fontSize: "1.1rem", lineHeight: 1.6 }}>
          I build things from the ground up — a compiled language, the programs
          that prove it, and production systems for real banks.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem", marginTop: "0.6rem" }}>
          <Link className="btn btn-primary" to="/ura">Enter Ura</Link>
          <Link className="btn" to="/projects">Crazy work</Link>
          <Link className="btn" to="/ura/learn/hello">Start the book</Link>
        </div>
        <div style={{ display: "flex", gap: "1rem", marginTop: "0.8rem", color: "var(--muted)" }}>
          <a href={personal.linkedin} aria-label="LinkedIn"><FaLinkedin /></a>
          <a href={personal.github} aria-label="GitHub"><FaGithub /></a>
          <a href={`mailto:${personal.email}`} aria-label="Email"><FaEnvelope /></a>
        </div>
      </section>

      <section className="pane" style={{ padding: "1.4rem", marginTop: "1rem" }}>
        <p className="kicker">−3 programs</p>
        <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginTop: "1rem" }}>
          {[
            ["Ura", "Compiled language. Indentation. LLVM.", "/ura"],
            ["Donut", "Spinning torus, written in Ura.", "https://github.com/uranest/donut"],
            ["Raytracer", "Ura + graphics.", "https://github.com/uranest/raytracer"],
            ["UraJS", "Reactive UI framework.", "/urajs"],
          ].map(([title, body, href]) => (
            <a
              key={title}
              href={href}
              className="pane"
              style={{ padding: "1rem", textDecoration: "none", color: "inherit" }}
            >
              <strong>{title}</strong>
              <p style={{ margin: "0.4rem 0 0", color: "var(--muted)", fontSize: "0.9rem" }}>{body}</p>
            </a>
          ))}
        </div>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <p className="kicker">In production</p>
        <dl style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", marginTop: "1rem" }}>
          {stats.map((s) => (
            <div key={s.label} className="pane" style={{ padding: "1rem" }}>
              <dt style={{ fontSize: "1.5rem", fontWeight: 650 }}>{s.value}</dt>
              <dd style={{ margin: "0.2rem 0 0" }}>{s.label}</dd>
              <dd style={{ margin: "0.2rem 0 0", color: "var(--muted)", fontSize: "0.82rem" }}>{s.detail}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
