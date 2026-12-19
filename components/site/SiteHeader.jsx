import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/src/providers/ThemeProvider";
import content from "@/data/content.json";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/ura", label: "Ura" },
  { to: "/experience", label: "Experience" },
  { to: "/skills", label: "Skills" },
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
          height: "var(--nav-h)",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <NavLink to="/" style={{ color: "var(--fg)", textDecoration: "none", fontWeight: 650 }}>
          {content.personal.name}
        </NavLink>
        <ul
          className="nav-desktop"
          style={{ listStyle: "none", margin: "0 0 0 auto", padding: 0, gap: "0.2rem" }}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                style={({ isActive }) => ({
                  display: "block",
                  padding: "0.4rem 0.65rem",
                  color: isActive ? "var(--blue-hi)" : "var(--muted)",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                })}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={toggleMode}
          className="btn"
          style={{ marginLeft: "auto", padding: "0.4rem" }}
          aria-label={dark ? "Switch to day sky" : "Switch to night sky"}
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button
          type="button"
          className="btn nav-burger"
          style={{ padding: "0.4rem" }}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </nav>
      {open && (
        <ul style={{ listStyle: "none", margin: 0, padding: "0.5rem 1rem 1rem" }}>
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
        </ul>
      )}
    </header>
  );
}
