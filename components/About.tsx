import s from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={s.section}>
      <div className={s.masthead}>
        <div className={s.kicker}>Section III</div>
        <h2 className={s.title}>The Daily Gazette</h2>
      </div>
      <div className={s.infoBar}>
        <span>Vol. I · Nº 19</span>
        <span>Odisha, December MMXXVI</span>
        <span>Price: One Pull Request</span>
      </div>

      <h3 className={s.headline}>Full-Stack Engineer &amp; AI Builder</h3>
      <p className={s.deck}>B.Tech CSE at NIT Rourkela · CTO at Jolt Studios</p>

      <div className={s.grid}>
        <figure className={s.figure}>
          <div className={s.ovalOuter}>
            <div className={s.ovalInner}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/portrait.jpeg" alt="Portrait of Sayam Damor" className={s.portrait} />
            </div>
          </div>
          <figcaption className={s.caption}>Sayam Damor</figcaption>

          <a href="#calling-card" className={s.ad}>
            <span className={s.adAccepting}>NOW ACCEPTING</span>
            <span className={s.adInternships}>INTERNSHIPS</span>
            <span className={s.adAnd}>and</span>
            <span className={s.adFreelance}>FREELANCE</span>
            <span className={s.adProjects}>Projects.</span>
            <span className={s.adRule} />
            <span className={s.adGetIn}>GET IN</span>
            <span className={s.adTouch}>Touch ☞</span>
          </a>
        </figure>

        <div className={s.bio}>
          <p>
            <span className={s.dropCap}>S</span>I’m Sayam Damor, a full-stack engineer working on AI-driven products.
            I’m pursuing a B.Tech in Computer Science &amp; Engineering at NIT Rourkela, where I’ve studied since
            August 2025.
          </p>
          <p>
            Since November 2026 I’ve worked remotely as CTO &amp; Full-Stack Developer at <em>Jolt Studios</em>,
            where I own technical direction, architecture and delivery.
          </p>
          <p>
            I build web applications end to end — React and Next.js on the frontend, Node.js and Python on the
            backend. I’m most interested in problems where software has to reason under uncertainty, such as rover
            path planning, semantic search and voice interfaces for underserved users.
          </p>
          <p>
            My Mars-rover planner, <em>ODYSSEY</em>, placed in the Top 12 at HackInnovision 2026. I’m open to
            collaborations, internships and freelance work — feel free to reach out.
          </p>
          <p className={s.signature}>
            S. DAMOR,
            <br />
            <span>December 2026.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
