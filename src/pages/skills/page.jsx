"use client";

import ReviewOnScroll from "@/components/ReviewOnScroll";
import { skillGroups } from "@/data/skills";

export default function SkillsPage() {
  return (
    <div className="page">
      <section>
          <p className="kicker">Tech Stack</p>
          <h1 className="display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>Skills</h1>
          <p style={{ color: "var(--muted)" }}>
            Languages, frameworks, and tools I work with daily.
          </p>
      </section>

      <section style={{ marginTop: "1.4rem" }}>
        <ReviewOnScroll>
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {skillGroups.map((group) => (
                <div
                  key={group.id}
                  className="pane p-6"
                >
                  <div className="flex items-center gap-2 mb-5">
                    <span className="text-primary text-lg">{group.icon}</span>
                    <h3 className="text-sm font-bold text-foreground uppercase tracking-wide font-mono">
                      {group.title}
                    </h3>
                  </div>

                  <div className="space-y-3.5">
                    {group.skills.map((skill, si) => (
                      <div key={skill.name} style={{ transitionDelay: `${si * 80}ms` }}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-sm text-muted-foreground">{skill.name}</span>
                          <span className="text-xs font-mono text-primary">{skill.level}%</span>
                        </div>
                        <div className="skill-bar-bg">
                          <div className="skill-bar-fill" style={{ "--skill-width": `${skill.level}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ReviewOnScroll>
      </section>
    </div>
  );
}
