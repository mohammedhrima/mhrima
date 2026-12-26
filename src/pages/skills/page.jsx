import { skillGroups } from "@/data/skills";

export default function SkillsPage() {
  return (
    <div className="page">
      <p className="kicker">Toolkit</p>
      <h1 className="display page-title">Skills</h1>
      <p className="lede">
        Languages, compilers, testing, and the stack I use to ship products.
      </p>

      <div className="card-grid">
        {skillGroups.map((group) => (
          <section key={group.id} className="pane project-card">
            <h2>{group.title}</h2>
            <div className="tag-row">
              {group.skills.map((skill) => (
                <span key={skill} className="badge">{skill}</span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
