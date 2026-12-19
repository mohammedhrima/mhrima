"use client";

import { MapPin } from "lucide-react";
import { experiences } from "@/data/experience";

const typeBadge = {
  "Full-time": "badge-green",
  "Freelance":  "badge-blue",
  "Contract":   "badge-purple",
  "Bootcamp":   "badge-purple",
  "Part-time":  "badge-blue",
};

export default function ExperiencePage() {
  return (
    <div className="page">
      <section>
          <p className="kicker">Work History</p>
          <h1 className="display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>Experience</h1>
          <p style={{ color: "var(--muted)", maxWidth: "36rem" }}>
            From aerospace engineering to software — my journey across industries.
          </p>
      </section>

      <section style={{ marginTop: "1.4rem" }}>
        <div>
            <div className="relative pl-6 border-l-2 border-border space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[1.65rem] w-3 h-3 bg-primary rounded-full border-2 border-background mt-1.5" />

                  <div className="pane p-6">
                    {/* Title + badge */}
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-foreground text-base">{exp.title}</h3>
                      <span className={`badge ${typeBadge[exp.type] || "badge-blue"}`}>{exp.type}</span>
                    </div>

                    {/* Company + date */}
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      {exp.company && (
                        exp.link ? (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline text-sm font-medium"
                          >
                            {exp.company}
                          </a>
                        ) : (
                          <span className="text-primary text-sm font-medium">{exp.company}</span>
                        )
                      )}
                      <span className="text-xs font-mono text-muted-foreground">{exp.date}</span>
                    </div>

                    {/* Location */}
                    {exp.location && (
                      <p className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                        <MapPin className="w-3 h-3 flex-shrink-0" />{exp.location}
                      </p>
                    )}

                    {/* Description */}
                    {exp.description && (
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{exp.description}</p>
                    )}

                    {/* Bullets */}
                    {exp.bullets && exp.bullets.length > 0 && (
                      <ul className="space-y-1.5">
                        {exp.bullets.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                            <span className="text-primary flex-shrink-0 mt-0.5">▸</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech tags */}
                    {exp.tags && exp.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="badge badge-blue">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
      </section>
    </div>
  );
}
