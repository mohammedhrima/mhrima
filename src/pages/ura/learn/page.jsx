import { Link } from "react-router-dom";
import { LESSONS } from "@/data/lessons";

export default function UraLearnIndex() {
  return (
    <div className="page">
      <p className="kicker">−2 compiler</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>The book</h1>
      <p style={{ color: "var(--muted)", maxWidth: "36rem" }}>
        Twenty programs. Each one compiles. Each one adds a single idea.
      </p>
      <ol style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.7rem", marginTop: "1.4rem" }}>
        {LESSONS.map((lesson) => (
          <li key={lesson.slug}>
            <Link
              to={`/ura/learn/${lesson.slug}`}
              className="pane"
              style={{ display: "flex", gap: "1rem", padding: "0.9rem 1rem", textDecoration: "none", color: "inherit" }}
            >
              <span style={{ fontFamily: "IBM Plex Mono, monospace", color: "var(--blue-hi)" }}>
                {String(lesson.n).padStart(2, "0")}
              </span>
              <span>
                <strong>{lesson.title}</strong>
                <span style={{ display: "block", color: "var(--muted)", fontSize: "0.9rem" }}>{lesson.idea}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
