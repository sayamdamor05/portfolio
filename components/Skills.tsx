import { SKILLS } from "@/lib/data";
import s from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="inventory" className={s.section}>
      <div className={s.sheet}>
        <div className={s.head}>
          <div className={s.kicker}>V · Skills &amp; Tools</div>
          <h2 className={s.title}>
            <span className={s.titleSmall}>A Collection of</span>
            <span className={s.titleBig}>SKILLS</span>
          </h2>
          <p className={s.lede}>Languages, frameworks and tools I work with.</p>
        </div>

        <div className={s.grid}>
          {SKILLS.map((g) => (
            <div key={g.n} className={`${s.cell} ${g.fullRow ? s.full : ""}`}>
              <div className={s.cellHead}>
                <span className={s.n}>{g.n}</span>
                <span className={`${s.cat} ${s[g.face]}`}>{g.cat}</span>
              </div>
              <div className={s.items}>
                {g.items.map((it) => (
                  <span key={it} className={s.item}>
                    {it}
                    <span className={s.dot}> ·</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
