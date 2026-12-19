const WORK = [
  {
    title: "Ura",
    body: "Compiled language and LLVM backend, written in C.",
    href: "https://github.com/uranest/ura",
    docs: "/ura",
  },
  {
    title: "Donut",
    body: "A spinning torus. Tiny graphics program, real output.",
    href: "https://github.com/uranest/donut",
  },
  {
    title: "Raytracer",
    body: "Ura raytracer with the graphics stack.",
    href: "https://github.com/uranest/raytracer",
  },
  {
    title: "Chatroom",
    body: "TCP chat in Ura.",
    href: "https://github.com/uranest/chatroom",
  },
  {
    title: "Calc",
    body: "A calculator that lives in the language.",
    href: "https://github.com/uranest/calc",
  },
  {
    title: "UraJS",
    body: "Reactive UI framework with its own JSX runtime.",
    href: "https://github.com/mohammedhrima/UraJS",
    docs: "/urajs",
  },
];

export default function ProjectsPage() {
  return (
    <div className="page">
      <p className="kicker">−3 programs</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>Crazy work</h1>
      <p style={{ color: "var(--muted)", maxWidth: "36rem" }}>
        The projects that exist because the language exists.
      </p>
      <div style={{ display: "grid", gap: "0.9rem", marginTop: "1.3rem" }}>
        {WORK.map((item) => (
          <article key={item.title} className="pane" style={{ padding: "1.1rem" }}>
            <h2 style={{ margin: 0 }}>{item.title}</h2>
            <p style={{ color: "var(--muted)" }}>{item.body}</p>
            <div style={{ display: "flex", gap: "0.8rem" }}>
              <a className="ds-link" href={item.href}>Source</a>
              {item.docs && <a className="ds-link" href={item.docs}>Docs</a>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
