import { Link, Navigate, useParams } from "react-router-dom";
import CodeBlock from "@/components/code/CodeBlock";
import InspectPane from "@/components/code/InspectPane";
import { lessonBySlug, lessonNeighbors } from "@/data/lessons";

export default function UraLessonPage() {
  const { slug } = useParams();
  const lesson = lessonBySlug(slug);
  if (!lesson) return <Navigate to="/ura/learn" replace />;
  const { prev, next } = lessonNeighbors(slug);

  return (
    <div className="page">
      <p className="kicker">
        {String(lesson.n).padStart(2, "0")} / 20
      </p>
      <h1 className="display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>{lesson.title}</h1>
      <p style={{ color: "var(--muted)", maxWidth: "40rem" }}>{lesson.idea}</p>

      <div style={{ marginTop: "1.2rem" }}>
        <CodeBlock label={lesson.file} code={lesson.code} />
        <div className="out-block">{lesson.output}</div>
      </div>

      <div style={{ marginTop: "1.2rem" }}>
        <InspectPane slug={lesson.slug} />
      </div>

      <nav style={{ display: "flex", justifyContent: "space-between", marginTop: "1.6rem", gap: "1rem" }}>
        {prev ? (
          <Link className="btn" to={`/ura/learn/${prev.slug}`}>← {prev.title}</Link>
        ) : (
          <Link className="btn" to="/ura/learn">← Book</Link>
        )}
        {next ? (
          <Link className="btn btn-primary" to={`/ura/learn/${next.slug}`}>{next.title} →</Link>
        ) : (
          <Link className="btn btn-primary" to="/ura/packages">Packages →</Link>
        )}
      </nav>
    </div>
  );
}
