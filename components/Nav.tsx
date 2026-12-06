"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/lib/data";
import { lockScroll } from "@/lib/scrollLock";
import s from "./Nav.module.css";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const unlock = lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1120px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <nav className={s.nav} aria-label="Primary">
        <div className={s.inner}>
          <a href="#bill" className={s.brand}>
            <span className={s.mono}>SD</span>
            <span className={s.brandText}>
              <span className={s.brandName}>SAYAM DAMOR</span>
              <span className={s.brandSub}>Software Engineer · Est. MMXXV</span>
            </span>
          </a>

          <div className={s.links}>
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className={s.link}>
                <span className={s.num}>{n.num}.</span>
                {n.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className={s.menuBtn}
            onClick={() => setOpen((o) => !o)}
            aria-label="Open table of contents"
            aria-expanded={open}
            aria-controls="toc-drawer"
          >
            ☰<span className={s.menuLabel}> Contents</span>
          </button>
        </div>
      </nav>

      {open && (
        <div className={s.overlay} onClick={close}>
          <div
            id="toc-drawer"
            className={s.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Table of contents"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={s.drawerHead}>
              <span className={s.index}>Index</span>
              <button type="button" className={s.close} onClick={close} aria-label="Close" autoFocus>
                ×
              </button>
            </div>
            <div className={s.tocTitle}>
              <div className={s.tocTop}>Table of</div>
              <div className={s.tocBottom}>Contents</div>
            </div>
            <div className={s.tocList}>
              {NAV.map((n) => (
                <a key={n.href} href={n.href} onClick={close} className={s.tocItem}>
                  <span className={s.tocNum}>{n.num}.</span>
                  <span className={s.tocLabel}>{n.label}</span>
                  <span className={s.tocPage}>p. {n.page}</span>
                </a>
              ))}
            </div>
            <div className={s.fleurons}>☙ ❦ ❧</div>
          </div>
        </div>
      )}
    </>
  );
}
