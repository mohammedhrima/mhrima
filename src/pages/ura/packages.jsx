const PACKAGES = [
  ["core", "String, Array, Map, Set, io"],
  ["cstd", "C standard library"],
  ["math", "vectors, angles"],
  ["posix", "fs, net, process, time"],
  ["graphics", "SDL2, raylib, OpenGL"],
  ["http", "listen, route, respond"],
  ["db", "query builder"],
  ["sqlite", "SQLite driver"],
  ["vscode", "editor extension"],
];

export default function UraPackagesPage() {
  return (
    <div className="page">
      <p className="kicker">packages</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>uranest</h1>
      <p style={{ color: "var(--muted)" }}>
        Libraries live in their own repos. <code>ura install http</code> fetches one.
      </p>
      <div style={{ display: "grid", gap: "0.8rem", marginTop: "1.2rem" }}>
        {PACKAGES.map(([name, role]) => (
          <a
            key={name}
            className="pane"
            href={`https://github.com/uranest/${name}`}
            style={{ padding: "1rem", textDecoration: "none", color: "inherit" }}
          >
            <strong>{name}</strong>
            <span style={{ display: "block", color: "var(--muted)" }}>{role}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
