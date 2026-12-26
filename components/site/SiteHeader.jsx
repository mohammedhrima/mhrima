import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { useTheme } from "@/src/providers/ThemeProvider";
import { site } from "@/src/config/site";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/education", label: "Education" },
  { to: "/skills", label: "Skills" },
  { to: "/ura", label: "Ura" },
  { to: "/resume", label: "Resume" },
  { to: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { mode, toggleMode } = useTheme();
  const dark = mode === "dark";

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        backdropFilter: "blur(14px)",
        background: "color-mix(in srgb, var(--bg) 72%, transparent)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <nav
        aria-label="Main"
        style={{
          width: "min(1120px, calc(100% - 2rem))",
          margin: "0 auto",
          minHeight: "var(--nav-h)",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <NavLink to="/" style={{ color: "var(--fg)", textDecoration: "none", fontWeight: 650 }}>
          {site.name}
        </NavLink>
        <ul
          className="nav-desktop"
          style={{ listStyle: "none", margin: "0 0 0 auto", padding: 0, gap: "0.15rem" }}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                style={({ isActive }) => ({
                  display: "block",
                  padding: "0.4rem 0.55rem",
                  color: isActive ? "var(--blue-hi)" : "var(--muted)",
                  textDecoration: "none",
                  fontSize: "0.88rem",
                })}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <a
          className="btn btn-primary nav-cv"
          href={site.resumePath}
          download="Mohammed-Hrima-Resume.pdf"
        >
          <Download size={15} aria-hidden="true" />
          Download CV
        </a>
        <button
          type="button"
          onClick={toggleMode}
          className="btn"
          style={{ padding: "0.4rem" }}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button
          type="button"
          className="btn nav-burger"
          style={{ padding: "0.4rem" }}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-nav" style={{ listStyle: "none", margin: 0, padding: "0.5rem 1rem 1rem" }}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                style={{ display: "block", padding: "0.55rem 0", color: "var(--fg)", textDecoration: "none" }}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href={site.resumePath}
              download="Mohammed-Hrima-Resume.pdf"
              onClick={() => setOpen(false)}
              style={{ display: "block", padding: "0.55rem 0", color: "var(--blue-hi)", textDecoration: "none" }}
            >
              Download CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
