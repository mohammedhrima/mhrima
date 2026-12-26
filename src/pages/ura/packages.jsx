const PACKAGES = [
  ["core", "Arrays, strings, maps, files, and the command line"],
  ["cstd", "C standard library bindings"],
  ["graphics", "SDL2, raylib, and OpenGL"],
  ["http", "HTTP/1.1 client and server"],
  ["json", "JSON values"],
  ["db", "Database facade"],
  ["sqlite", "SQLite driver"],
  ["postgres", "PostgreSQL driver"],
  ["orm", "Table models, migrations, and rows"],
  ["llvm", "LLVM 12 bindings"],
  ["cuda", "CUDA driver bindings"],
  ["opencl", "OpenCL bindings"],
  ["vulkan", "Vulkan bindings"],
  ["test", "Unit and end to end tests"],
  ["ai", "Chat over Ollama and llama.cpp"],
];

export default function UraPackagesPage() {
  return (
    <div className="page">
      <p className="kicker">packages</p>
      <h1 className="display page-title">Uranest</h1>
      <p className="lede">
        Libraries live in their own repos. <code>ura install http</code> fetches one.
      </p>
      <div className="stack">
        {PACKAGES.map(([name, role]) => (
          <a
            key={name}
            className="pane"
            href={`https://github.com/uranest/${name}`}
            target="_blank"
            rel="noopener noreferrer"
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
