"use client";

import { useCallback, useState, type KeyboardEvent, type MouseEvent } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import ProjectModal from "./ProjectModal";
import s from "./Exhibitions.module.css";

export default function Exhibitions() {
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="exhibitions" className={s.section}>
      <div className={s.wrap}>
        <div className={s.head}>
          <div className={s.kicker}>IV · Now Showing</div>
          <h2 className={s.title}>EXHIBITIONS</h2>
          <div className={s.acts}>
            <span className={s.actsRule} />☙ Five Acts ❧<span className={s.actsRule} />
          </div>
          <p className={s.lede}>Select a project to view the full case study.</p>
        </div>

        <div className={s.grid}>
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setActive(p)} />
          ))}
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={close} />}
    </section>
  );
}

function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: () => void }) {
  const stop = (e: MouseEvent) => e.stopPropagation();
  const onKey = (e: KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <article
      className={s.card}
      onClick={onOpen}
      onKeyDown={onKey}
      role="button"
      tabIndex={0}
      aria-label={`${p.title} — ${p.sub}: view details`}
    >
      <div className={s.cardInner}>
        <div className={s.act}>— {p.act} —</div>
        <div className={s.cardRule} />
        <h3 className={s.cardTitle}>{p.title}</h3>
        <div className={s.cardSub}>{p.sub}</div>
        <p className={s.hook}>{p.hook}</p>
        <div className={s.tags}>
          {p.tech.map((t) => (
            <span key={t} className={s.tag}>
              {t}
            </span>
          ))}
        </div>
        <div className={s.links}>
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" onClick={stop} className={s.live}>
              ☞ See it Live
            </a>
          )}
          <a href={p.src} target="_blank" rel="noopener noreferrer" onClick={stop} className={s.source}>
            ☞ Source
          </a>
          <span className={s.details}>View Details ⁂</span>
        </div>
      </div>
    </article>
  );
}
