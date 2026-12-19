import { useMemo, useState } from "react";
import { highlightBash, highlightUra } from "./highlight";

export default function CodeBlock({ code, label, lang = "ura" }) {
  const [copied, setCopied] = useState(false);
  const tokens = useMemo(
    () => (lang === "bash" ? highlightBash(code) : highlightUra(code)),
    [code, lang]
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="code-block">
      <header>
        <span>{label}</span>
        <button type="button" className="ds-link" onClick={copy}>
          {copied ? "Copied" : "Copy"}
        </button>
      </header>
      <pre>
        <code>
          {tokens.map((t, i) => (
            <span key={i} className={t.cls}>
              {t.text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
