import { Link } from "react-router-dom";
import content from "@/data/content.json";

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
          © {new Date().getFullYear()} {content.personal.name}
        </p>
        <div style={{ display: "flex", gap: "1rem", fontSize: "0.9rem" }}>
          <Link className="ds-link" to="/ura">Ura</Link>
          <a className="ds-link" href="https://github.com/uranest/ura">Source</a>
          <Link className="ds-link" to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
