import { Link } from "react-router-dom";
import { site } from "@/src/config/site";

export default function SiteFooter() {
  return (
    <footer
      style={{
        marginTop: "auto",
        borderTop: "1px solid var(--line)",
        background: "color-mix(in srgb, var(--bg) 78%, transparent)",
      }}
    >
      <div
        className="page"
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap",
          paddingBottom: "2rem",
        }}
      >
        <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.9rem" }}>
          © {new Date().getFullYear()} {site.name}
        </p>
        <nav aria-label="Footer" style={{ display: "flex", gap: "1rem", fontSize: "0.9rem", flexWrap: "wrap" }}>
          <Link className="ds-link" to="/resume">Resume</Link>
          <a className="ds-link" href={site.github} rel="noopener noreferrer" target="_blank">GitHub</a>
          <a className="ds-link" href={site.uranest} rel="noopener noreferrer" target="_blank">Uranest</a>
          <Link className="ds-link" to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
