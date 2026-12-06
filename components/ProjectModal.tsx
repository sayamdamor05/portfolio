"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/lib/data";
import { lockScroll } from "@/lib/scrollLock";
import s from "./ProjectModal.module.css";

export default function ProjectModal({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const unlock = lockScroll();
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className={s.overlay} onClick={onClose}>
      <div
        className={s.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={s.inner}>
          <button ref={closeRef} type="button" className={s.close} onClick={onClose} aria-label="Close">
            ×
          </button>

          <div className={s.head}>
            <div className={s.act}>— {p.act} · Full Details —</div>
            <h3 id="project-modal-title" className={s.title}>
              {p.title}
            </h3>
            <div className={s.sub}>{p.sub}</div>
            {p.award && <div className={s.award}>★ Top XII Runner-up · HackInnovision MMXXVI · Track A</div>}
            <div className={s.rule} />
          </div>

          <p className={s.desc}>
            <span className={s.hand}>☞ </span>
            {p.desc}
          </p>

          <div className={s.cols}>
            <div>
              <div className={s.colHead}>Key Features</div>
              {p.points.map((pt) => (
                <div key={pt} className={s.point}>
                  <span className={s.star}>✦</span>
                  <span>{pt}</span>
                </div>
              ))}
            </div>
            <div>
              <div className={`${s.colHead} ${s.colHeadTech}`}>Tech Stack</div>
              <div className={s.tags}>
                {p.tech.map((t) => (
                  <span key={t} className={s.tag}>
                    {t}
                  </span>
                ))}
              </div>
              <div className={s.repo}>Repository: {p.repo}</div>
            </div>
          </div>

          <div className={s.actions}>
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className={`${s.btn} ${s.btnRed}`}>
                <span>☞ See it Live</span>
              </a>
            )}
            <a href={p.src} target="_blank" rel="noopener noreferrer" className={`${s.btn} ${s.btnInk}`}>
              <span>☞ Source</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
