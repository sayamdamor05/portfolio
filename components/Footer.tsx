import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.banner}>
        <span className={s.stack}>
          <span className={s.stackTop}>SAYAM DAMOR,</span>
          <span className={s.stackBottom}>Full-Stack Engineer,</span>
        </span>
        <span className={s.built}>
          <span className={s.big}>BUILT</span>
          <span className={s.toBe}>
            <span>to</span>
            <span>be</span>
          </span>
          <span className={s.big}>SHIPPED.</span>
        </span>
        <span className={s.stack}>
          <span className={s.stackTop}>EVERY PROJECT,</span>
          <span className={s.stackBottom}>Since August 2025.</span>
        </span>
      </div>
      <div className={s.credits}>
        <span>Designed &amp; Built by Sayam Damor</span>
        <span className={s.red}>❦</span>
        <a href="#bill" className={s.top}>
          ☝ Back to Top
        </a>
      </div>
    </footer>
  );
}
