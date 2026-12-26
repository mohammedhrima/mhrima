import { Link } from "react-router-dom";
import CodeBlock from "@/components/code/CodeBlock";

const CURL = "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh";
const PS = "irm https://raw.githubusercontent.com/uranest/ura/main/install.ps1 | iex";
const HELLO = `use "@/core"

fn main() i32:
    io::out("hello, ura\\n")
    return 0
`;

export default function UraHomePage() {
  return (
    <div className="page">
      <section style={{ minHeight: "62vh", display: "grid", alignContent: "center", gap: "0.8rem" }}>
        <p className="kicker">−1 ura</p>
        <h1 className="display">Ura</h1>
        <p style={{ maxWidth: "36rem", color: "var(--muted)", fontSize: "1.08rem" }}>
          A compiled, statically typed language. Indentation instead of braces.
          Native code through LLVM.
        </p>
      </section>

      <section className="pane" style={{ padding: "1.3rem" }}>
        <p className="kicker">Install</p>
        <p style={{ color: "var(--muted)" }}>Linux and macOS. Windows uses the PowerShell line.</p>
        <CodeBlock lang="bash" label="linux / macos" code={CURL} />
        <CodeBlock lang="bash" label="windows" code={PS} />
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
          The installer prefers a GitHub Release binary, then falls back to a source build.
          Scripts land in the compiler repo; until they are published, clone and <code>make install</code>.
        </p>
        <CodeBlock
          lang="bash"
          label="first program"
          code={`ura init hello && cd hello\nura install\nura run`}
        />
      </section>

      <section style={{ marginTop: "1.5rem" }}>
        <p className="kicker">A complete program</p>
        <CodeBlock label="hello.ura" code={HELLO} />
        <div className="out-block">hello, ura</div>
      </section>

      <section style={{ marginTop: "1.8rem", display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        <figure className="pane" style={{ margin: 0, padding: "0.8rem" }}>
          <img src="https://raw.githubusercontent.com/mohammedhrima/ura-donut/main/assets/ura-donut.gif" alt="Spinning ASCII donut rendered by a Ura program" style={{ width: "100%", borderRadius: 10 }} />
          <figcaption style={{ color: "var(--muted)", marginTop: "0.5rem" }}>donut</figcaption>
        </figure>
        <figure className="pane" style={{ margin: 0, padding: "0.8rem" }}>
          <img src="https://raw.githubusercontent.com/mohammedhrima/ura-raytracer/main/assets/demo.gif" alt="Path traced room rendered by a Ura raytracer" style={{ width: "100%", borderRadius: 10 }} />
          <figcaption style={{ color: "var(--muted)", marginTop: "0.5rem" }}>raytracer</figcaption>
        </figure>
      </section>

      <div style={{ display: "flex", gap: "0.7rem", marginTop: "1.6rem", flexWrap: "wrap" }}>
        <Link className="btn btn-primary" to="/ura/learn/hello">Open the book</Link>
        <Link className="btn" to="/ura/packages">Packages</Link>
        <a className="btn" href="https://github.com/uranest/ura">GitHub</a>
      </div>
    </div>
  );
}
