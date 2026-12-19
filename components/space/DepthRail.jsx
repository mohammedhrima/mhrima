import { Link, useLocation } from "react-router-dom";

const LAYERS = [
  { to: "/", n: "0", label: "you", match: (p) => p === "/" },
  { to: "/ura", n: "−1", label: "ura", match: (p) => p === "/ura" || p === "/ura/packages" },
  { to: "/ura/learn/hello", n: "−2", label: "compiler", match: (p) => p.startsWith("/ura/learn") },
  { to: "/projects", n: "−3", label: "programs", match: (p) => p.startsWith("/projects") },
  { to: "/contact", n: "∞", label: "contact", match: (p) => p.startsWith("/contact") },
];

export default function DepthRail() {
  const { pathname } = useLocation();
  return (
    <nav className="depth-rail" aria-label="Depth">
      {LAYERS.map((layer) => (
        <Link
          key={layer.n}
          to={layer.to}
          aria-current={layer.match(pathname) ? "true" : undefined}
        >
          <span className="n">{layer.n}</span>
          <span>{layer.label}</span>
        </Link>
      ))}
    </nav>
  );
}
