import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import HomePage from "./pages/home/page";
import ProjectsPage from "./pages/projects/page";
import ExperiencePage from "./pages/experience/page";
import SkillsPage from "./pages/skills/page";
import EducationPage from "./pages/education/page";
import ResumePage from "./pages/resume/page";
import ContactPage from "./pages/contact/page";
import UraHomePage from "./pages/ura/page";
import UraLearnIndex from "./pages/ura/learn/page";
import UraLessonPage from "./pages/ura/learn/lesson";
import UraPackagesPage from "./pages/ura/packages";
import UraJsPage from "./pages/tutorials/urajs/page";

import SiteHeader from "../components/site/SiteHeader";
import SiteFooter from "../components/site/SiteFooter";
import SpaceCanvas from "../components/space/SpaceCanvas";
import DepthRail from "../components/space/DepthRail";
import Seo from "../components/Seo";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Shell() {
  const { pathname } = useLocation();
  const docs = pathname.startsWith("/ura/learn") || pathname.startsWith("/urajs");
  const hero = pathname === "/" || pathname === "/ura";

  return (
    <div className={`ds-root${docs ? " docs-dim" : ""}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Seo />
      <SpaceCanvas hero={hero} dim={docs} />
      <DepthRail />
      <div className="space-shell">
        <SiteHeader />
        <main id="main" style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/ura" element={<UraHomePage />} />
            <Route path="/ura/learn" element={<UraLearnIndex />} />
            <Route path="/ura/learn/:slug" element={<UraLessonPage />} />
            <Route path="/ura/packages" element={<UraPackagesPage />} />
            <Route path="/urajs" element={<UraJsPage />} />
            <Route path="/tutorials" element={<Navigate to="/ura" replace />} />
            <Route path="/tutorials/ura-lang" element={<Navigate to="/ura/learn" replace />} />
            <Route path="/tutorials/urajs" element={<Navigate to="/urajs" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <Shell />
    </BrowserRouter>
  );
}
