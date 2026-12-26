import { useEffect, useState } from "react";

const TABS = [
  { id: "tokens", label: "Tokens" },
  { id: "ast", label: "AST" },
  { id: "ucg", label: "UCG" },
];

export default function InspectPane({ slug }) {
  const [tab, setTab] = useState("tokens");
  const [text, setText] = useState("Loading compiler dump…");

  useEffect(() => {
    let gone = false;
    setText("Loading compiler dump…");
    fetch(`${import.meta.env.BASE_URL}inspect/${slug}.${tab}.txt`)
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((body) => {
        if (!gone) setText(body);
      })
      .catch(() => {
        if (!gone) setText("Dump missing for this lesson.");
      });
    return () => {
      gone = true;
    };
  }, [slug, tab]);

  return (
    <section className="pane" style={{ padding: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
        <div>
          <p className="kicker">Inspect</p>
          <p style={{ margin: "0.35rem 0 0", color: "var(--muted)", fontSize: "0.9rem" }}>
            Real output from <code>ura -tokens</code>, <code>-ast</code>, <code>-ucg</code>. The program is not run in the browser.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.4rem" }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={tab === t.id ? "btn btn-primary" : "btn"}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <pre
        className="code-block"
        style={{
          marginTop: "0.9rem",
          maxHeight: "22rem",
          overflow: "auto",
          padding: "0.9rem 1rem",
          fontFamily: "IBM Plex Mono, monospace",
          fontSize: "0.78rem",
          whiteSpace: "pre",
        }}
      >
        {text}
      </pre>
    </section>
  );
}
